// THIÊN UY research only. Fixed dedicated loopback origin and synthetic profile.
import http from 'node:http';
import { createReadStream,existsSync,statSync } from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {spawn} from 'node:child_process';
const here=path.dirname(fileURLToPath(import.meta.url));
const root=path.resolve(here,'dist'),host='127.0.0.1',port=4483;
const origin='http://'+host+':'+port+'/';
const demoURL=origin+'hao-compare.html';
const profile=path.resolve(here,'Hao-Kiep-TEST-browser-profile');
const mime={'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.mjs':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.webp':'image/webp','.png':'image/png','.svg':'image/svg+xml','.woff2':'font/woff2','.woff':'font/woff','.mp3':'audio/mpeg','.ogg':'audio/ogg','.json':'application/json'};
if(!existsSync(path.join(root,'index.html'))){console.error('Missing dist/index.html. Extract the whole ZIP.');process.exit(1);}
const server=http.createServer((req,res)=>{
 if(!['GET','HEAD'].includes(req.method)){res.writeHead(405);res.end();return;}
 try{
  const u=new URL(req.url,origin),p=path.resolve(root,'.'+decodeURIComponent(u.pathname==='/'?'/index.html':u.pathname));
  if(!p.startsWith(root+path.sep)||!existsSync(p)||!statSync(p).isFile()){res.writeHead(404);res.end('Not found');return;}
  res.writeHead(200,{'Content-Type':mime[path.extname(p).toLowerCase()]||'application/octet-stream','Cache-Control':'no-store','Content-Length':statSync(p).size,'X-Content-Type-Options':'nosniff'});
  if(req.method==='HEAD')res.end();else createReadStream(p).pipe(res);
 }catch{res.writeHead(400);res.end('Bad request');}
});
server.on('error',e=>{console.error('Could not open fixed test origin '+origin+'. Close earlier Thiên Uy launcher if already running. No automatic origin change. '+e.code);process.exitCode=1;});
server.listen(port,host,()=>{
 console.log('THIEN UY 03 - TEST ONLY: '+demoURL);
 console.log('Same starting bank: '+origin+'?hao=demo&hao-profile=so&hao-start=bridge (or change so to cao)');
 console.log('Natural world clock: '+origin);
 console.log('Do not import real player data. Keep same exact URL and test browser profile.');
 if(process.argv.includes('--no-browser')||process.platform!=='win32')return;
 const bases=[process.env.ProgramFiles,process.env['ProgramFiles(x86)'],process.env.LOCALAPPDATA].filter(Boolean);
 const browser=bases.flatMap(b=>[path.join(b,'Google','Chrome','Application','chrome.exe'),path.join(b,'Microsoft','Edge','Application','msedge.exe')]).find(existsSync);
 if(!browser){console.log('Chrome/Edge not detected. Use a NEW separate browser profile manually, then open '+demoURL);return;}
 const child=spawn(browser,['--user-data-dir='+profile,'--no-first-run','--no-default-browser-check','--new-window',demoURL],{detached:true,stdio:'ignore'});
 child.on('error',e=>console.error('Browser launch failed: '+e.message));child.unref();
});
