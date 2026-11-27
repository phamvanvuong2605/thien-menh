import {createServer} from 'node:http';
import {readFile} from 'node:fs/promises';
import {resolve,extname,sep} from 'node:path';
import {fileURLToPath} from 'node:url';
const root=fileURLToPath(new URL('../',import.meta.url));
const MIME={'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.webp':'image/webp','.png':'image/png','.svg':'image/svg+xml','.woff2':'font/woff2'};
const option=name=>{const i=process.argv.indexOf(name);return i<0?undefined:process.argv[i+1];};
const port=Number(process.env.PORT || option('--port') || 4173);
createServer(async(req,res)=>{
  try {
    const path=decodeURIComponent(new URL(req.url,'http://localhost').pathname);
    const file=resolve(root,'.'+(path==='/'?'/index.html':path));
    if (!file.startsWith(root.endsWith(sep)?root:root+sep) || !MIME[extname(file)]) throw Error();
    const data=await readFile(file);
    res.writeHead(200,{'Content-Type':MIME[extname(file)],'Cache-Control':'no-cache','X-Content-Type-Options':'nosniff'});
    res.end(data);
  } catch {
    res.writeHead(404);
    res.end('Không tìm thấy tệp.');
  }
}).listen(port,process.env.HOST || option('--host') || '127.0.0.1',()=>console.log('Thiên Mệnh • http://localhost:'+port));
