// GP01 · Luồng C — Máy chủ tĩnh cho thư mục design/research (để phòng thử import được rig và cảnh của gr02 mà không sao chép).
// Dùng: node design/research/gp01-sinh-menh/C-ket-xuat-anh-sang-hieu-nang/tools/serve.mjs [cổng]
//   → mở http://127.0.0.1:5178/gp01-sinh-menh/C-ket-xuat-anh-sang-hieu-nang/
import {createServer} from 'node:http';
import {readFile} from 'node:fs/promises';
import {extname,join,resolve,dirname,sep} from 'node:path';
import {fileURLToPath} from 'node:url';
export const ROOT=resolve(dirname(fileURLToPath(import.meta.url)),'../../..');
export const BASE_PATH='/gp01-sinh-menh/C-ket-xuat-anh-sang-hieu-nang/';
const TYPES={'.html':'text/html; charset=utf-8','.js':'text/javascript','.mjs':'text/javascript','.css':'text/css','.woff2':'font/woff2','.json':'application/json','.png':'image/png','.webp':'image/webp','.md':'text/plain; charset=utf-8'};
export async function serve(port=0,host='127.0.0.1'){
  const srv=createServer(async(req,res)=>{try{let p=decodeURIComponent(new URL(req.url,'http://x').pathname);if(p.endsWith('/'))p+='index.html';
    const f=resolve(join(ROOT,p));if(!f.startsWith(ROOT+sep))throw 0;const b=await readFile(f);res.writeHead(200,{'content-type':TYPES[extname(f)]||'application/octet-stream','cache-control':'no-store'});res.end(b);}
    catch{res.writeHead(404);res.end();}});
  await new Promise(r=>srv.listen(port,host,r));return {srv,base:`http://${host}:${srv.address().port}`};
}
if(process.argv[1]===fileURLToPath(import.meta.url)){
  const host=process.argv.includes('--lan')?'0.0.0.0':'127.0.0.1';const port=+(process.argv.find(a=>/^\d+$/.test(a))||5178);
  const {base}=await serve(port,host);console.log('Luồng C: '+base+BASE_PATH+(host==='0.0.0.0'?'   (--lan: mở từ điện thoại cùng mạng bằng IP của máy này)':''));
}
