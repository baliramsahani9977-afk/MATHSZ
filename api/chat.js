import {chat, AiServiceError, errorPayload} from '../server/ai-service.js';
export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({error:'POST requests only.',code:'method_not_allowed'});
  try { return res.status(200).json(await chat(req.body || {})); } catch (error) { const e = error instanceof AiServiceError ? error : new AiServiceError('AI server execution failed.',500,'server_error',error.message); console.error('[MATHSZ AI]',e.code,e.detail || e.message); return res.status(e.status).json(errorPayload(e)); }
}
