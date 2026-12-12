// GP01 · D — Kiểm chứng phòng thử tích hợp bằng Chromium thật (Playwright, không giao diện) và ghi bằng chứng vào evidence/.
//   node design/research/gp01-sinh-menh/D-tich-hop/tools/verify.mjs [all|shots|sep|perf]   (all: khoảng 7–8 phút)
// Môi trường: máy chủ đám mây, KHÔNG có GPU thật (WebGL qua SwiftShader, Canvas 2D raster bằng CPU).
// Hồ sơ "phone-emu" chỉ là mô phỏng khung nhìn + DPR + hạ CPU 4×. KHÔNG phải điện thoại thật.
import {serve,BASE_PATH} from './serve.mjs';
import {mkdir,writeFile} from 'node:fs/promises';
import {join,dirname} from 'node:path';
import {fileURLToPath} from 'node:url';
import {createRequire} from 'node:module';
const require=createRequire(import.meta.url);
let chromium;try{({chromium}=require('playwright'));}catch{({chromium}=require('/opt/npm-tools/node_modules/playwright-core'));}
const HERE=dirname(dirname(fileURLToPath(import.meta.url))),EV=join(HERE,'evidence');await mkdir(EV,{recursive:true});
const PROFILES={'desktop-1366':{viewport:{width:1366,height:768},deviceScaleFactor:1},'desktop-1920':{viewport:{width:1920,height:1080},deviceScaleFactor:1},
  'phone-emu':{viewport:{width:844,height:390},deviceScaleFactor:3,isMobile:true,hasTouch:true,cpu:4}};
const {srv,base}=await serve(0);
const b=await chromium.launch({args:['--enable-precise-memory-info','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
const out={environment:'Chromium headless trên máy chủ đám mây, không GPU thật (SwiftShader). Mọi thời gian chỉ để so sánh tương đối.',when:new Date().toISOString(),errors:[],shots:[]};
async function open(q='',prof='desktop-1366'){const {cpu,...o}=PROFILES[prof];const ctx=await b.newContext(o);const page=await ctx.newPage();
  page.on('pageerror',e=>out.errors.push(q+': '+e.message));page.on('console',m=>{if(m.type()==='error')out.errors.push(q+': '+m.text());});
  if(cpu){const s=await ctx.newCDPSession(page);await s.send('Emulation.setCPUThrottlingRate',{rate:cpu});}
  await page.goto(base+BASE_PATH+(q?'?'+q:''));await page.waitForFunction(()=>window.LAB&&window.LAB.ready);await page.evaluate(()=>window.LAB.asmReady);return {ctx,page};}
const t0=Date.now();const ONLY=process.argv[2]||'all';const prev=ONLY==='all'?{}:JSON.parse(await (await import('node:fs/promises')).readFile(join(EV,'verify.json'),'utf8'));if(ONLY!=='all')Object.assign(out,prev,{errors:[]});
// 1) Ảnh: cùng khung, tất định (đồng hồ lab tạm dừng rồi bước).
async function shot(q,name,at=4){const {ctx,page}=await open(q+'&capture');await page.evaluate(at=>window.LAB.at(at),at);await page.screenshot({path:join(EV,name+'.png')});out.shots.push({name,q,at});await ctx.close();}
const SH=[
  ['cmp=paint&cond=17h','doi-chung-quy-chuan-sang-17h05'],['cmp=paint&cond=15h','doi-chung-quy-chuan-sang-15h00'],['cmp=paint&cond=17h45','doi-chung-quy-chuan-sang-17h45'],
  ['cmp=paint&cond=17h&pose=nangBua&zoom=tay','doi-chung-quy-chuan-sang-tay-bua'],
  ['cmp=khop&cond=17h&pose=goNang&zoom=khuyu&grid','doi-chung-khop-cung-mem-go-nang'],['cmp=khop&cond=17h&pose=dung&zoom=goi&grid','doi-chung-khop-cung-mem-goi'],
  ['cmp=nrm&cond=17h&pose=nangBua&zoom=tay','doi-chung-normal-map-17h05'],['cmp=nrm&cond=17h45&pose=goNang&zoom=tay','doi-chung-normal-map-17h45'],
  ['cmp=bong&cond=17h','doi-chung-bong-17h05'],['cmp=bong&cond=15h','doi-chung-bong-15h00'],
  ['cmp=thucap&cond=15h&zoom=all','doi-chung-thu-cap'],
  ['cmp=tachnen&sep=tuongPhan&cond=17h','doi-chung-tach-nen-tuong-phan-17h05'],['cmp=tachnen&sep=tuongPhan&cond=17h45','doi-chung-tach-nen-tuong-phan-17h45'],
  ['cmp=moitruong&q=vua&cond=17h','doi-chung-moi-truong-cao-vua'],
  ['view=scene&cond=17h45','toan-canh-17h45'],['view=neutral&source=asm&cond=15h','nguon-B-lap-rap-trung-tinh'],['view=neutral&zoom=mat&cond=15h','can-mat-15h']];
if(ONLY==='all'||ONLY==='shots'){out.shots=[];for(const [q,n] of SH)await shot(q,n,q.includes('thucap')?7:4);}
console.log('ảnh xong',Math.round((Date.now()-t0)/1000)+'s');
// 2) Tách nền: 6 giờ × 2 quy tắc × 3 phương án.
if(ONLY==='all'||ONLY==='sep'){const {ctx,page}=await open('view=scene&capture');await page.evaluate(()=>window.LAB.at(3));
  out.separation=await page.evaluate(()=>window.LAB.sepTable());
  await page.evaluate(()=>window.LAB.set('source','asm'));
  out.separationAsm=await page.evaluate(()=>[['17h',1025],['17h45',1065],['15h',900]].flatMap(([id,m])=>['giu','phoiSang','nenToi','nenSang'].map(sep=>({cond:id,...window.LAB.measureSep({minute:m,sep})}))));
  await page.evaluate(()=>window.LAB.set('source','mesh'));
  out.sceneDiff=await page.evaluate(()=>[window.LAB.sceneDiff('vua'),window.LAB.sceneDiff('thap')]);
  out.profileRoundTrip=await page.evaluate(()=>{const a=JSON.stringify(window.LAB.profile());window.LAB.set('method','A');window.LAB.set('sep','nenToi');window.LAB.set('nrm',false);window.LAB.applyProfile(JSON.parse(a));return {same:JSON.stringify(window.LAB.profile())===a,profile:JSON.parse(a)};});
  out.asm={label:await page.evaluate(()=>window.LAB.asm.label),missing:await page.evaluate(()=>window.LAB.asm.missing)};
  out.sceneParts=await page.evaluate(()=>{const r={};for(const q of ['vua','thap']){window.LAB.SR.profile=true;window.LAB.SR.parts={};window.LAB.set('q',q);window.LAB.set('view','scene');for(let i=0;i<40;i++)window.LAB.step(1/60);
    r[q]=Object.fromEntries(Object.entries(window.LAB.SR.parts).map(([k,v])=>[k,+(v/40).toFixed(2)]));window.LAB.SR.profile=false;}return r;});
  await ctx.close();}
console.log('tách nền xong',Math.round((Date.now()-t0)/1000)+'s');
// 4) Chi phí khung (đồng bộ, đã ép vẽ xong): tách phần nhân vật khỏi phần cảnh.
const COST=[{view:'scene',q:'cao'},{view:'scene',q:'vua'},{view:'scene',q:'thap'},{view:'scene',q:'vua',cast:'cu'},{view:'scene',q:'vua',cast:'tat'},
  {view:'scene',q:'vua',n:4},{view:'scene',q:'cao',n:4},{view:'neutral',q:'vua'},{view:'neutral',q:'vua',source:'asm'},{view:'neutral',q:'vua',method:'A'},{view:'neutral',q:'vua',paint:'x'},{view:'neutral',q:'vua',nrm:false}];
if(ONLY==='all'||ONLY==='perf'){out.cost={};
for(const prof of Object.keys(PROFILES)){const {ctx,page}=await open('capture',prof);await page.evaluate(()=>window.LAB.at(2));const rows=[];
  for(const c of (prof==='desktop-1366'?COST:COST.filter(c=>c.view==='scene'&&!c.cast)))rows.push(await page.evaluate(c=>window.LAB.cost({frames:60,...c}),c));
  out.cost[prof]=rows;await ctx.close();console.log('chi phí',prof,Math.round((Date.now()-t0)/1000)+'s');}
// 5) FPS thụ động bằng requestAnimationFrame (giống probe của Luồng C) ở hai khung nhìn.
out.fps=[];
for(const [prof,q] of [['desktop-1366','view=scene&q=cao'],['desktop-1366','view=scene&q=vua'],['desktop-1920','view=scene&q=cao'],['desktop-1920','view=scene&q=vua'],['desktop-1366','view=neutral'],['desktop-1366','view=split'],['phone-emu','view=scene&q=cao'],['phone-emu','view=scene&q=vua']]){
  const {ctx,page}=await open(q,prof);await page.waitForTimeout(1500);
  const r=await page.evaluate(sec=>new Promise(res=>{const iv=[];let last=null;const end=performance.now()+sec*1000;
    const tick=ts=>{if(last!==null)iv.push(ts-last);last=ts;if(performance.now()<end)requestAnimationFrame(tick);else{const s=[...iv].sort((a,b)=>a-b),p=x=>+s[Math.min(s.length-1,Math.floor(x*s.length))].toFixed(1);
      res({fps:+(1000*iv.length/iv.reduce((a,b)=>a+b,0)).toFixed(1),p50:p(.5),p95:p(.95),heapMB:performance.memory?+(performance.memory.usedJSHeapSize/1048576).toFixed(1):null});}};requestAnimationFrame(tick);}),6);
  out.fps.push({profile:prof,q,...r});await ctx.close();}}
out.wallS=Math.round((Date.now()-t0)/1000);
await writeFile(join(EV,'verify.json'),JSON.stringify(out,null,1));
await b.close();srv.close();
console.log('lỗi console:',out.errors.length,out.errors.slice(0,5));console.log('xong',out.wallS+'s');
