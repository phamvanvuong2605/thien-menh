// Chụp một trang trong phòng thử: node tools/shot.mjs <đường dẫn> <tệp ra> [rộng] [cao] [ms chờ] [js chạy trước khi chụp]
import {createRequire} from 'node:module';import {serve} from '../../../tools/serve.js';
const {chromium}=createRequire(import.meta.url)('playwright');
const [,,path,out,w='1280',h='720',wait='500',js='']=process.argv;
const server=serve({port:0});await new Promise(r=>server.on('listening',r));
const b=await chromium.launch(),p=await b.newPage({viewport:{width:+w,height:+h}});
p.on('pageerror',e=>console.log('LỖI',e.message));p.on('console',m=>['error','warning'].includes(m.type())&&console.log(m.type(),m.text()));
await p.goto('http://127.0.0.1:'+server.address().port+'/lab/nghich-thien/'+path);await p.waitForTimeout(+wait);
if(js)console.log(JSON.stringify(await p.evaluate(js)));
await p.screenshot({path:out});await b.close();server.close();
