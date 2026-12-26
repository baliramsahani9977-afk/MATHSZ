const MODES = new Set(['Learn', 'Solve', 'Hint', 'Exam', 'Explore']);
const PROVIDERS = new Set(['openai', 'gemini']);

export class AiServiceError extends Error {
  constructor(message, status = 502, code = 'provider_error', detail = '') { super(message); this.status = status; this.code = code; this.detail = detail; }
}

function configuredProvider(env = process.env) {
  const requested = String(env.AI_PROVIDER || '').trim().toLowerCase();
  const provider = requested || (env.OPENAI_API_KEY ? 'openai' : env.GEMINI_API_KEY ? 'gemini' : 'none');
  if (provider !== 'none' && !PROVIDERS.has(provider)) throw new AiServiceError('The configured AI provider is unsupported.', 500, 'unsupported_provider', `AI_PROVIDER=${requested}`);
  return provider;
}

export function getStatus(env = process.env) {
  let provider = 'none', configuration = 'missing_credentials', configurationError = '';
  try { provider = configuredProvider(env); configuration = provider === 'none' ? 'missing_credentials' : (env[provider === 'openai' ? 'OPENAI_API_KEY' : 'GEMINI_API_KEY'] ? 'configured' : 'missing_credentials'); }
  catch (error) { configuration = 'invalid_provider'; configurationError = error.message; }
  return { backend: 'operational', provider, configuration, availableProviders: [...PROVIDERS], model: provider === 'openai' ? (env.OPENAI_MODEL || 'gpt-4o-mini') : provider === 'gemini' ? (env.GEMINI_MODEL || 'gemini-3.8-flash') : null, configurationError: configurationError || undefined };
}

function validateInput(body) {
  const message = body?.message, mode = body?.mode || 'Learn';
  if (typeof message !== 'string' || message.trim().length < 2 || message.length > 8000) throw new AiServiceError('Message must be between 2 and 8000 characters.', 400, 'invalid_message');
  if (!MODES.has(mode)) throw new AiServiceError(`Unknown learning mode. Use one of: ${[...MODES].join(', ')}.`, 400, 'invalid_mode');
  const history = Array.isArray(body?.history) ? body.history.slice(-12).filter(item => item && ['user', 'assistant'].includes(item.role) && typeof item.content === 'string').map(item => ({ role: item.role, content: item.content.slice(0, 8000) })) : [];
  return { message: message.trim(), mode, history };
}

function providerError(response, data, provider) {
  const text = String(data?.error?.message || data?.error?.status || data?.message || 'Unknown provider error.').slice(0, 1000), lower = text.toLowerCase();
  const code = response.status === 401 || response.status === 403 ? 'invalid_credentials' : response.status === 429 || lower.includes('quota') || lower.includes('rate limit') ? 'quota_exceeded' : response.status === 503 || response.status >= 500 ? 'provider_unavailable' : response.status === 404 || lower.includes('model') ? 'unsupported_model' : 'provider_error';
  const message = code === 'invalid_credentials' ? `${provider} credentials were rejected.` : code === 'quota_exceeded' ? `${provider} quota or rate limit was exceeded.` : code === 'provider_unavailable' ? `${provider} is temporarily unavailable.` : code === 'unsupported_model' ? `${provider} rejected the configured model.` : `${provider} request failed.`;
  return new AiServiceError(message, code === 'quota_exceeded' ? 429 : code === 'provider_unavailable' ? 503 : code === 'invalid_credentials' ? 502 : 502, code, text);
}

function networkDetail(error) {
  const cause = error?.cause;
  const parts = [error?.name, error?.message, error?.code, cause?.code, cause?.syscall, cause?.address, cause?.port].filter(Boolean);
  return parts.join(' | ').slice(0, 1000);
}

function retryable(error) {
  const values = [error?.code, error?.cause?.code, error?.cause?.errors?.map(item => item?.code).join(',')].filter(Boolean).join(',');
  return /ETIMEDOUT|ECONNRESET|EAI_AGAIN|ENETUNREACH|EHOSTUNREACH|UND_ERR_CONNECT_TIMEOUT/i.test(values);
}

async function fetchWithRetry(url, options, label) {
  const maxAttempts = 3;
  for (let attempt = 1; attempt <= maxAttempts; attempt++) {
    try {
      const response = await fetch(url, options);
      if ((response.status === 429 || response.status >= 500) && attempt < maxAttempts) {
        await response.arrayBuffer();
        console.error(`[MATHSZ AI] ${label} provider HTTP ${response.status}; retrying ${attempt}/${maxAttempts}`);
        await new Promise(resolve => setTimeout(resolve, 250 * 2 ** (attempt - 1)));
        continue;
      }
      return response;
    }
    catch (error) {
      const detail = networkDetail(error);
      console.error(`[MATHSZ AI] ${label} network attempt ${attempt}/${maxAttempts}: ${detail}`);
      if (!retryable(error) || attempt === maxAttempts) throw new AiServiceError('The AI provider could not be reached.', 502, 'network_failure', detail);
      await new Promise(resolve => setTimeout(resolve, 250 * 2 ** (attempt - 1)));
    }
  }
  throw new AiServiceError('The AI provider could not be reached.', 502, 'network_failure');
}

async function requestProvider(provider, input, env) {
  const controller = new AbortController(), timer = setTimeout(() => controller.abort(), 30000);
  try {
    const system = `You are MATHSZ AI, a careful mathematics tutor. Learning mode: ${input.mode}. Explain reasoning accurately, use LaTeX where useful, and never invent a source or result. If uncertain, say so.`;
    let response;
    if (provider === 'openai') {
      if (!env.OPENAI_API_KEY) throw new AiServiceError('OpenAI credentials are not configured.', 503, 'missing_credentials');
      response = await fetchWithRetry('https://api.openai.com/v1/chat/completions', {method:'POST', headers:{'content-type':'application/json', authorization:`Bearer ${env.OPENAI_API_KEY}`}, signal:controller.signal, body:JSON.stringify({model:env.OPENAI_MODEL || 'gpt-4o-mini', messages:[{role:'system',content:system}, ...input.history, {role:'user',content:input.message}], temperature:.2})}, 'OpenAI');
    } else {
      if (!env.GEMINI_API_KEY) throw new AiServiceError('Gemini credentials are not configured.', 503, 'missing_credentials');
      const model = env.GEMINI_MODEL || 'gemini-3.8-flash';
      const contents = [...input.history.map(item => ({role:item.role === 'assistant' ? 'model' : 'user',parts:[{text:item.content}]})), {role:'user',parts:[{text:input.message}]}];
      response = await fetchWithRetry(`https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent`, {method:'POST', headers:{'content-type':'application/json','x-goog-api-key':env.GEMINI_API_KEY}, signal:controller.signal, body:JSON.stringify({systemInstruction:{parts:[{text:system}]},contents})}, 'Gemini');
    }
    let data; try { data = await response.json(); } catch { data = {}; }
    if (!response.ok) throw providerError(response, data, provider);
    const answer = provider === 'openai' ? data?.choices?.[0]?.message?.content : data?.candidates?.[0]?.content?.parts?.map(part => part.text || '').join('');
    if (!answer) throw new AiServiceError(`${provider} returned an empty answer.`, 502, 'empty_provider_response');
    return {answer, provider, model:provider === 'openai' ? (env.OPENAI_MODEL || 'gpt-4o-mini') : (env.GEMINI_MODEL || 'gemini-3.8-flash')};
  } catch (error) {
    if (error instanceof AiServiceError) throw error;
    if (error.name === 'AbortError') throw new AiServiceError('The AI provider timed out.', 504, 'provider_timeout', 'AbortSignal timeout after 30000ms');
    throw new AiServiceError('The AI provider could not be reached.', 502, 'network_failure', networkDetail(error));
  } finally { clearTimeout(timer); }
}

export async function chat(body, env = process.env) { const input = validateInput(body), provider = configuredProvider(env); if (provider === 'none') throw new AiServiceError('No AI provider is configured on the server.', 503, 'missing_credentials'); return requestProvider(provider, input, env); }
export function errorPayload(error) { return {error:error.message || 'AI request failed.', code:error.code || 'server_error'}; }
