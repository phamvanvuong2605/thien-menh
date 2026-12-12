// Máy chủ tĩnh cho Lab lắp ráp (ES modules cần http). Gốc = design/research/ để lab đọc được rig V3 ở gr02 mà không sao chép.
// Dùng: node design/research/gp01-sinh-menh/B-lap-rap/tools/serve.mjs [cổng]  → mở http://127.0.0.1:5178/gp01-sinh-menh/B-lap-rap/
import {createServer} from 'node:http';
import {readFile} from 'node:fs/promises';
import {extname,join,resolve,dirname,normalize} from 'node:path';
import {fileURLToPath} from 'node:url';
export const ROOT=resolve(dirname(fileURLToPath(import.meta.url)),'../../..');
const TYPES={'.html':'text/html; charset=utf-8','.js':'text/javascript','.mjs':'text/javascript','.css':'text/css','.woff2':'font/woff2','.json':'application/json','.png':'image/png','.webp':'image/webp','.md':'text/plain; charset=utf-8'};
export async function serve(port=0){
  const srv=createServer(async(req,res)=>{try{let p=normalize(decodeURIComponent(new URL(req.url,'http://x').pathname));if(p.includes('..'))throw 0;if(p.endsWith('/'))p+='index.html';
    const b=await readFile(join(ROOT,p));res.writeHead(200,{'content-type':TYPES[extname(p)]||'application/octet-stream','cache-control':'no-store'});res.end(b);}catch{res.writeHead(404);res.end();}});
  await new Promise(r=>srv.listen(port,'127.0.0.1',r));return {srv,base:'http://127.0.0.1:'+srv.address().port};
}
if(process.argv[1]===fileURLToPath(import.meta.url)){
  const {base}=await serve(+(process.argv[2]||5178));
  console.log('Character Assembly Lab: '+base+'/gp01-sinh-menh/B-lap-rap/   (Ctrl+C để dừng)');
}
