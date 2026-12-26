import http from 'node:http';
import {readFile} from 'node:fs/promises';
import {resolve, normalize, extname} from 'node:path';
import {fileURLToPath} from 'node:url';
import chatHandler from '../api/chat.js';
import statusHandler from '../api/status.js';
import configHandler from '../api/config.js';
import deleteAccountHandler from '../api/account/delete.js';

const root = resolve(fileURLToPath(new URL('..', import.meta.url)));
const port = Number(process.env.PORT || 8000);
const types = {'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.jpeg':'image/jpeg','.jpg':'image/jpeg','.png':'image/png','.svg':'image/svg+xml'};
function cors(res){res.setHeader('access-control-allow-origin','*');res.setHeader('access-control-allow-methods','GET, POST, DELETE, OPTIONS');res.setHeader('access-control-allow-headers','content-type, authorization');}
function responseFor(res,method,path){return{status(code){res.statusCode=code;return this;},json(body){cors(res);res.setHeader('content-type','application/json; charset=utf-8');res.end(JSON.stringify(body));console.log(`[MATHSZ HTTP] ${method} ${path} -> ${res.statusCode}`);}};}
async function invoke(handler,req,res,body){cors(res);await handler({method:req.method,body,headers:req.headers},responseFor(res,req.method,req.url));}
const server=http.createServer(async(req,res)=>{const path=(req.url||'/').split('?')[0];try{
  if(path.startsWith('/api/')){if(req.method==='OPTIONS'){cors(res);res.statusCode=204;return res.end();}if(path==='/api/status'){await invoke(statusHandler,req,res,null);return;}if(path==='/api/config'){await invoke(configHandler,req,res,null);return;}if(path==='/api/account/delete'){await invoke(deleteAccountHandler,req,res,null);return;}if(path==='/api/chat'||path==='/api/ai'){let raw='';for await(const chunk of req)raw+=chunk;let body={};try{body=raw?JSON.parse(raw):{};}catch{cors(res);res.statusCode=400;res.setHeader('content-type','application/json');return res.end(JSON.stringify({error:'Request body must be valid JSON.',code:'invalid_json'}));}await invoke(chatHandler,req,res,body);return;}}
  if(req.method!=='GET'&&req.method!=='HEAD'){res.statusCode=405;return res.end('Method not allowed');}
  const requested=decodeURIComponent(path),relative=requested==='/'?'index.html':requested.replace(/^\/+/,''),file=normalize(resolve(root,relative));if(!file.startsWith(root)){res.statusCode=403;return res.end('Forbidden');}const data=await readFile(extname(file)?file:((await readFile(file).catch(()=>null))?file:resolve(root,'index.html')));res.statusCode=200;res.setHeader('content-type',types[extname(file)]||'text/html; charset=utf-8');if(req.method==='HEAD')return res.end();res.end(data);
}catch(error){res.statusCode=error.code==='ENOENT'?404:500;console.error(`[MATHSZ HTTP] ${req.method} ${path} -> ${res.statusCode}`,error.message);res.end(error.code==='ENOENT'?'Not found':'Server error');}});
server.listen(port,()=>console.log(`MATHSZ running at http://localhost:${port}`));
