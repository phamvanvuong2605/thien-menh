// Chụp nhiều khung trong một lần mở trang: node tools/chup.mjs <trang?query> <thư mục/tiền tố ra> <rộng> <cao> "<js 1>" "<js 2>" …  (js trả về giá trị sẽ in ra; ảnh lưu <tiền tố>-1.png …)
import {createRequire} from 'node:module';import {chay} from './may-chu.mjs';
const {chromium}=createRequire(import.meta.url)('playwright');const [,,trang,ra,w,h,...js]=process.argv;
const s=await chay(),b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']}),p=await b.newPage({viewport:{width:+w,height:+h}});let loi=0;
p.on('pageerror',e=>{loi++;console.log('LỖI',e.message.slice(0,900));});p.on('console',m=>{if(['error','warning'].includes(m.type())&&!/GPU stall|swiftshader|GroupMarker/i.test(m.text())){loi++;console.log(m.type(),m.text().slice(0,1800));}});
await p.goto('http://127.0.0.1:'+s.address().port+'/lab/khai-dao-3d/'+trang);await p.waitForFunction('window.ok===1',{timeout:40000}).catch(()=>{console.log('trang không báo ok');js.length=0;});
let i=0;for(const j of js){const t=Date.now(),r=await p.evaluate(j).catch(e=>'LỖI '+e.message.slice(0,600));await p.screenshot({path:`${ra}-${++i}.png`});console.log(i,JSON.stringify(r)?.slice(0,900),(Date.now()-t)+'ms');}
await b.close();s.close();process.exit(loi?1:0);
