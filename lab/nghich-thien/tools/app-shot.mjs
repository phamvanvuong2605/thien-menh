// Chạy ứng dụng thật trong Chromium theo kịch bản: node tools/app-shot.mjs <kịch bản.mjs> [rộng] [cao] [cảm ứng]
import {createRequire} from 'node:module';import {serve} from '../../../tools/serve.js';import {pathToFileURL} from 'node:url';
const {chromium}=createRequire(import.meta.url)('playwright');
const [,,script,w='1280',h='720',touch]=process.argv,server=serve({port:0});await new Promise(r=>server.on('listening',r));
const b=await chromium.launch({args:['--autoplay-policy=no-user-gesture-required']}),c=await b.newContext({viewport:{width:+w,height:+h},hasTouch:!!touch,isMobile:!!touch}),p=await c.newPage();
p.on('pageerror',e=>console.log('LỖI',e.stack));p.on('console',m=>['error','warning'].includes(m.type())&&!/GL Driver/.test(m.text())&&console.log(m.type(),m.text()));p.on('requestfailed',r=>console.log('hỏng',r.url()));
await p.goto('http://127.0.0.1:'+server.address().port+'/lab/nghich-thien/index.html');await p.waitForSelector('body[data-ready]',{timeout:30000});
try{await (await import(pathToFileURL(script))).default(p,b);}catch(e){console.log('HỎNG',e.message);process.exitCode=1;}
await b.close();server.close();
