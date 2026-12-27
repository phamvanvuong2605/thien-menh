// Phát lại trong trình duyệt hành trình do người máy bấm phím, chụp ở những mốc chọn trước.
// node tools/chup-hanh-trinh.mjs <tiền tố ảnh> <rộng> <cao> <giây 1> <giây 2> …   (bỏ trống giây: in các chặng)
// HET=1: đi cả sói, ông câu, Cô Ảnh trước khi lên đỉnh. DPR=2: ảnh nét gấp đôi
import {createRequire} from 'node:module';import {chay} from './may-chu.mjs';import {diTron} from './hanh-trinh-may.mjs';
const {chromium}=createRequire(import.meta.url)('playwright'),[,,ra,W,H,...giay]=process.argv,r=diTron({seed:7,bang:true,het:!!process.env.HET});
if(!giay.length){for(const c of r.chang)console.log(c.ten,c.t.toFixed(1));process.exit(0);}
const s=await chay(),b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']}),p=await b.newPage({viewport:{width:+W,height:+H},deviceScaleFactor:+(process.env.DPR||1)});let loi=0;
p.on('pageerror',e=>{loi++;console.log('LỖI',e.message.slice(0,500));});await p.goto(`http://127.0.0.1:${s.address().port}/lab/khai-dao/index.html?tay`);await p.waitForFunction('window.ok===1',null,{timeout:40000});
await p.evaluate(async ([phim,dat])=>{const {moPhim}=await import('/lab/khai-dao/tools/nguoi-may.mjs'),{taoCoi,datY}=await import('/lab/khai-dao/game/loi.js');window.k_=0;khaiDao.batDau(taoCoi({seed:7}),true);khaiDao.bang=()=>{while(dat.length&&dat[0][0]<=k_){const [,t,y]=dat.shift();datY(khaiDao.w,t,y);}return moPhim(phim[k_++]??0);};document.querySelector('#trang').style.display=document.querySelector('#nhan-thu').style.display='none';},[r.phim,r.dat]);
let i=0;for(const g of giay.map(Number).sort((a,b)=>a-b)){const q=await p.evaluate(g=>{const n=Math.max(0,Math.round((g-1.3)*120)-k_);khaiDao.tua(n);if(n>600)khaiDao.S.hat.ds.length=0;let v=0;while(k_<g*120&&v++<60)khaiDao.tien(.05);const w=khaiDao.w;return [w.noi,w.vung,Math.round(w.h.x),Math.round(w.h.y),w.h.tt,w.canh];},g);await p.screenshot({path:`${ra}-${++i}.png`,timeout:60000});console.log(i,g,JSON.stringify(q));}
await b.close();s.close();process.exit(loi?1:0);
