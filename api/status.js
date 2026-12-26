import {getStatus} from '../server/ai-service.js';
export default function handler(req, res) {
  if (req.method !== 'GET') return res.status(405).json({error:'GET requests only.',code:'method_not_allowed'});
  return res.status(200).json({ok:true,...getStatus()});
}
