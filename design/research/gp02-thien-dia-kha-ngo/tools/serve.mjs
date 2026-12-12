// Phục vụ thư mục design/research để mở Master Lab (ES modules cần http).
// Dùng: node design/research/gp02-thien-dia-kha-ngo/tools/serve.mjs  → http://127.0.0.1:5188/gp02-thien-dia-kha-ngo/lab/
import {createServer} from 'node:http';
import {readFile} from 'node:fs/promises';
import {extname,join,resolve,dirname} from 'node:path';
import {fileURLToPath} from 'node:url';
export const ROOT=resolve(dirname(fileURLToPath(import.meta.url)),'..','..');
const TYPES={'.html':'text/html; charset=utf-8','.js':'text/javascript','.mjs':'text/javascript','.css':'text/css','.woff2':'font/woff2','.json':'application/json','.png':'image/png'};
export async function serve(port=0){
  const srv=createServer(async(req,res)=>{try{let p=decodeURIComponent(new URL(req.url,'http://x').pathname);if(p.endsWith('/'))p+='index.html';
    const f=resolve(join(ROOT,p));if(!f.startsWith(ROOT))throw 0;const b=await readFile(f);res.writeHead(200,{'content-type':TYPES[extname(p)]||'application/octet-stream'});res.end(b);}catch{res.writeHead(404);res.end();}});
  await new Promise(r=>srv.listen(port,'127.0.0.1',r));return {srv,base:'http://127.0.0.1:'+srv.address().port};
}
if(process.argv[1]===fileURLToPath(import.meta.url)){const {base}=await serve(5188);console.log('Master Lab: '+base+'/gp02-thien-dia-kha-ngo/lab/  (Ctrl+C để dừng)');}
