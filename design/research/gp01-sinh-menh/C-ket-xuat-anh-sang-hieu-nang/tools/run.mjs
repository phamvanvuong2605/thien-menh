// GP01 · Luồng C — Chạy đo bằng Chromium thật (Playwright) và ghi bằng chứng vào evidence/.
//   node tools/run.mjs bench [hồ-sơ…]   bộ đo kết xuất theo các hồ sơ màn hình (mặc định: tất cả)
//   node tools/run.mjs lab               ảnh so sánh ánh sáng + phép đo giữ chi tiết / tách nền
//   node tools/run.mjs probe <đường-dẫn> [giây] [hồ-sơ]   đo FPS thụ động của BẤT KỲ trang nào dưới design/research
//                                         (dùng lại cho phòng thử của Luồng A, B và phòng thử tích hợp)
// Mô phỏng di động = khung nhìn + DPR + cảm ứng + hạ CPU bằng CDP. KHÔNG phải đo trên điện thoại thật.
import {serve,BASE_PATH,ROOT} from './serve.mjs';
import {mkdir,writeFile} from 'node:fs/promises';
import {join,dirname} from 'node:path';
import {fileURLToPath} from 'node:url';
import {createRequire} from 'node:module';
const require=createRequire(import.meta.url);
let chromium;try{({chromium}=require('playwright'));}catch{({chromium}=require('/opt/npm-tools/node_modules/playwright-core'));}
const HERE=dirname(dirname(fileURLToPath(import.meta.url))),EV=join(HERE,'evidence');
export const PROFILES={
  'desktop-1366':{viewport:{width:1366,height:768},deviceScaleFactor:1},
  'desktop-1920':{viewport:{width:1920,height:1080},deviceScaleFactor:1},
  'desktop-2560':{viewport:{width:2560,height:1440},deviceScaleFactor:1},
  'tablet-emu':{viewport:{width:820,height:1180},deviceScaleFactor:2,isMobile:true,hasTouch:true,cpu:2},
  'phone-emu':{viewport:{width:390,height:844},deviceScaleFactor:3,isMobile:true,hasTouch:true,cpu:4}
};
async function open(b,path,prof,{query=''}={}){const {cpu,...o}=PROFILES[prof];const ctx=await b.newContext(o);const page=await ctx.newPage();const errors=[];
  page.on('pageerror',e=>errors.push(e.message));page.on('console',m=>{if(m.type()==='error')errors.push(m.text());});
  if(cpu){const s=await ctx.newCDPSession(page);await s.send('Emulation.setCPUThrottlingRate',{rate:cpu});}
  const {base}=globalThis.__srv;await page.goto(base+path+(query?(path.includes('?')?'&':'?')+query:''),{waitUntil:'load'});return {ctx,page,errors};}
const launch=()=>chromium.launch({args:['--enable-precise-memory-info','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
const machine=async page=>page.evaluate(()=>({ua:navigator.userAgent,cores:navigator.hardwareConcurrency}));

async function bench(profiles){const b=await launch();const all={};
  for(const prof of profiles){const {ctx,page,errors}=await open(b,BASE_PATH+'bench/',prof);await page.waitForFunction(()=>window.BENCH&&window.BENCH.ready,null,{timeout:120000});
    const t=Date.now();const full=prof==='desktop-1366';
    const rows=[];const sc=await page.evaluate(f=>window.BENCH.scenarios({quick:!f}),full);
    for(const s of sc)rows.push(await page.evaluate(s=>window.BENCH.run(s,{mode:'cost',frames:60}),s));
    for(const s of sc.filter(s=>s.n===8&&(s.r!=='c2d-atlas'||s.sh==='ao')))rows.push(await page.evaluate(s=>window.BENCH.run(s,{mode:'raf',seconds:3}),s));
    const res={profile:prof,emulation:PROFILES[prof],environment:'Chromium headless trên máy chủ đám mây, không có GPU thật (WebGL qua SwiftShader, Canvas 2D raster bằng CPU). '+(PROFILES[prof].cpu?`Mô phỏng thiết bị: CPU hạ ${PROFILES[prof].cpu}×, KHÔNG phải điện thoại thật.`:''),
      env:await page.evaluate(()=>window.BENCH.env()),assets:await page.evaluate(()=>window.BENCH.assets()),rows,errors,wallS:Math.round((Date.now()-t)/1000)};
    await page.screenshot({path:join(EV,`bench-${prof}.png`)});await writeFile(join(EV,`bench-${prof}.json`),JSON.stringify(res,null,1));all[prof]=res;await ctx.close();console.log(prof,'xong',res.wallS+'s',errors.length?errors:'');}
  await b.close();return all;}

async function lab(){const b=await launch();const out={};const shot=async(q,name,t=2.6,prof='desktop-1366')=>{const {ctx,page,errors}=await open(b,BASE_PATH+'lab/',prof,{query:'capture=1&'+q});
    await page.waitForFunction(()=>window.LAB&&window.LAB.at,null,{timeout:60000});await page.evaluate(t=>window.LAB.at(t),t);await mkdir(join(EV,'lab'),{recursive:true});
    await page.screenshot({path:join(EV,'lab',name+'.png')});if(errors.length)out['errors:'+name]=errors;return {ctx,page};};
  for(const [q,n,t] of [['view=grid','6-dieu-kien-sang',2.6],['view=grid&anim=loop','6-dieu-kien-sang-luc-cham',2.92],['view=modes&cond=17h','5-cach-ve-sang-17h05',3.3],['view=modes&cond=15h','5-cach-ve-sang-15h',3.3],
    ['view=neutral&cond=17h&mode=form','trung-tinh-17h05-form',3.3],['view=neutral&cond=17h&mode=normal','trung-tinh-17h05-normal',3.3],['view=neutral&cond=17h&mode=bakedX','trung-tinh-17h05-bakedX',3.3],
    ['view=depth&cond=15h','suong-chieu-sau-15h',2.6],['view=scene&cond=17h&occ=front','che-khuat-truoc',2.6],['view=scene&cond=17h45','canh-17h45',2.9],['view=neutral&cond=17h&cast=v3&mode=flat','doi-chung-lab07-bong-ve-lai',2.6],
    ['view=neutral&cond=15h&mode=flat&cast=v3','doi-chung-lab07-trong-bong-vach',2.6],['view=neutral&cond=15h&mode=form','trung-tinh-15h-form',2.6]]){const {ctx}=await shot(q,n,t);await ctx.close();}
  const {ctx,page}=await shot('view=neutral','_measure');out.measure=await page.evaluate(()=>window.LAB.measure());await ctx.close();
  await writeFile(join(EV,'lab-measure.json'),JSON.stringify({note:'Đo trên Chromium headless. Tài sản thử. Chi tiết = trung bình |L − trung bình 3×3| trong bóng dáng, so với albedo không chiếu sáng; tách nền = chênh độ sáng nhân vật với đúng phần nền phía sau (ngưỡng 30/255 theo PRODUCTION_PACK).',...out},null,1));
  await b.close();console.log('lab xong');}

async function probe(path,seconds=8,prof='desktop-1366'){const b=await launch();const {ctx,page,errors}=await open(b,path,prof);await page.waitForTimeout(1500);
  const r=await page.evaluate(sec=>new Promise(res=>{const iv=[];let last=null;const end=performance.now()+sec*1000;const lt=[];
    try{new PerformanceObserver(l=>{for(const e of l.getEntries())lt.push(e.duration);}).observe({type:'longtask',buffered:false});}catch{}
    const tick=ts=>{if(last!==null)iv.push(ts-last);last=ts;if(performance.now()<end)requestAnimationFrame(tick);else{const s=[...iv].sort((a,b)=>a-b),p=q=>s[Math.min(s.length-1,Math.floor(q*s.length))];
      res({frames:iv.length,fps:+(1000*iv.length/iv.reduce((a,b)=>a+b,0)).toFixed(1),p50:+p(.5).toFixed(1),p95:+p(.95).toFixed(1),p99:+p(.99).toFixed(1),over20Pct:+(iv.filter(v=>v>20).length/iv.length*100).toFixed(1),longTasks:lt.length,heapMB:performance.memory?+(performance.memory.usedJSHeapSize/1048576).toFixed(1):null});}};requestAnimationFrame(tick);}),seconds);
  await ctx.close();await b.close();return {path,profile:prof,seconds,...r,errors};}

if(process.argv[1]===fileURLToPath(import.meta.url)){
  const [cmd,...rest]=process.argv.slice(2);globalThis.__srv=await serve();await mkdir(EV,{recursive:true});
  if(cmd==='bench')await bench(rest.length?rest:Object.keys(PROFILES));
  else if(cmd==='lab')await lab();
  else if(cmd==='probe'){const r=await probe(rest[0],+(rest[1]||8),rest[2]||'desktop-1366');console.log(JSON.stringify(r));}
  else console.log('Dùng: node tools/run.mjs bench|lab|probe <đường-dẫn> [giây] [hồ-sơ]');
  globalThis.__srv.srv.close();
}
