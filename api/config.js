export default function handler(req, res) {
  if (req.method !== 'GET') return res.status(405).json({error:'GET requests only.',code:'method_not_allowed'});
  return res.status(200).json({supabaseUrl:process.env.SUPABASE_URL || '', supabaseAnonKey:process.env.SUPABASE_ANON_KEY || '', configured:Boolean(process.env.SUPABASE_URL && process.env.SUPABASE_ANON_KEY)});
}
