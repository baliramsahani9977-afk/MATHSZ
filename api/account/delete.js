export default async function handler(req, res) {
  if (!['DELETE','POST'].includes(req.method)) return res.status(405).json({error:'DELETE requests only.',code:'method_not_allowed'});
  const token = String(req.headers?.authorization || '').replace(/^Bearer\s+/i,'');
  const base = process.env.SUPABASE_URL, serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!token) return res.status(401).json({error:'Authentication is required.',code:'unauthorized'});
  if (!base || !serviceKey) return res.status(503).json({error:'Account deletion is not configured on the server.',code:'missing_service_configuration'});
  try {
    const identity = await fetch(`${base}/auth/v1/user`, {headers:{apikey:serviceKey,authorization:`Bearer ${token}`}});
    const user = await identity.json();
    if (!identity.ok || !user.id) return res.status(401).json({error:'The session is invalid or expired.',code:'invalid_session'});
    const deleted = await fetch(`${base}/auth/v1/admin/users/${encodeURIComponent(user.id)}`, {method:'DELETE',headers:{apikey:serviceKey,authorization:`Bearer ${serviceKey}`}});
    if (!deleted.ok) return res.status(502).json({error:'Supabase could not delete the account.',code:'delete_failed'});
    return res.status(200).json({deleted:true});
  } catch (error) { console.error('[MATHSZ ACCOUNT DELETE]',error.message); return res.status(502).json({error:'Account deletion service is unavailable.',code:'delete_network_failure'}); }
}
