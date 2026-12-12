// Phục vụ design/research/ (để phòng thử nhập được rig V3 của gr02 mà không sao chép). Không chạm game hay bản lưu.
// Dùng: node design/research/gp01-sinh-menh/A-hoat-anh-mem/tools/serve.mjs  → mở đường dẫn in ra.
import {createServer} from 'node:http';
import {readFile} from 'node:fs/promises';
import {extname,join,resolve,dirname} from 'node:path';
import {fileURLToPath} from 'node:url';
export const ROOT=resolve(dirname(fileURLToPath(import.meta.url)),'../../..');
const TYPES={'.html':'text/html; charset=utf-8','.js':'text/javascript','.mjs':'text/javascript','.css':'text/css','.woff2':'font/woff2','.json':'application/json','.png':'image/png','.webp':'image/webp'};
export async function serve(port=0){
  const srv=createServer(async(req,res)=>{try{let p=decodeURIComponent(new URL(req.url,'http://x').pathname);if(p.endsWith('/'))p+='index.html';const f=resolve(join(ROOT,p));if(!f.startsWith(ROOT))throw 0;
    const b=await readFile(f);res.writeHead(200,{'content-type':TYPES[extname(p)]||'application/octet-stream','cache-control':'no-store'});res.end(b);}catch{res.writeHead(404);res.end();}});
  await new Promise(r=>srv.listen(port,'127.0.0.1',r));return {srv,base:'http://127.0.0.1:'+srv.address().port};
}
if(process.argv[1]===fileURLToPath(import.meta.url)){const {base}=await serve(+(process.argv[2]||5188));console.log('Phòng thử Luồng A: '+base+'/gp01-sinh-menh/A-hoat-anh-mem/labs/  (Ctrl+C để dừng)');}
