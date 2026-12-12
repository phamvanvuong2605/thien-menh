// GP02 · Kiểm chứng Master Lab trên Chromium không giao diện: kịch bản tất định (?capture=1), ảnh, lỗi console,
// chuột / cảm ứng / bàn phím, tắt âm, điện thoại, chi phí khung. Kết quả: evidence/kiem-chung.json + evidence/*.png
// Dùng: node design/research/gp02-thien-dia-kha-ngo/tools/kiem-chung.mjs
import {createRequire} from 'node:module';
import {mkdirSync,writeFileSync,rmSync} from 'node:fs';
import {join} from 'node:path';
import {spawnSync} from 'node:child_process';
import {serve,ROOT} from './serve.mjs';
const require=createRequire(import.meta.url);
const {chromium}=require('/opt/npm-tools/node_modules/playwright-core');
const EV=join(ROOT,'gp02-thien-dia-kha-ngo','evidence');mkdirSync(EV,{recursive:true});
const {srv,base}=await serve();
const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--use-gl=swiftshader','--enable-unsafe-swiftshader']});
const out={kichBan:{},dauVao:{},dienThoai:{},khung:{},loi:[]};
async function open(q,{w=1600,h=900,dpr=1,touch=false}={}){
  const ctx=await b.newContext({viewport:{width:w,height:h},deviceScaleFactor:dpr,hasTouch:touch,isMobile:touch});const page=await ctx.newPage();
  page.on('pageerror',e=>out.loi.push(q+': '+e.message));page.on('console',m=>{if(m.type()==='error'&&!/404/.test(m.text()))out.loi.push(q+' console: '+m.text());});
  await page.goto(base+'/gp02-thien-dia-kha-ngo/lab/?capture=1&'+q);await page.waitForFunction(()=>window.LAB&&window.LAB.api);return {page,ctx};
}
const at=(p,t)=>p.evaluate(t=>window.LAB.at(t),t);
const shot=(p,name)=>p.screenshot({path:join(EV,name+'.png')});
const log=p=>p.evaluate(()=>window.LAB.api.S.log);
const caps=p=>p.evaluate(()=>[...document.querySelectorAll('.cap')].map(c=>c.textContent));

// ---- Kịch bản 1: quan sát (không làm gì) ----
{const {page,ctx}=await open('pa=master');await at(page,8.1);await shot(page,'01-quan-sat-t8');
  const L=await log(page);out.kichBan.quanSat={tiengVe:L.filter(e=>e.ev==='ve').map(e=>e.id+'@'+e.t),hopCuaNguoiChoi:L.filter(e=>e.ev==='hop'&&e.pp).length};await ctx.close();}
// ---- Kịch bản 2: lần hợp đầu tiên bằng cách dời đá (MAT xuống dưới giọt G2) → khoảnh khắc lĩnh ngộ ----
{const {page,ctx}=await open('pa=master');await at(page,2);await page.evaluate(()=>window.LAB.api.move('MAT',6));
  const frames=[7.9,8.02,8.3,9,10.5,12];for(const t of frames){await at(page,t);await shot(page,'02-hop-dau-tien-t'+String(t).replace('.','_'));}
  const L=await log(page);out.kichBan.hopDauTien={hop:L.filter(e=>e.ev==='hop'&&e.pp),linhNgo:L.find(e=>e.ev==='linhNgo'),npc:L.filter(e=>e.ev==='npc'&&e.who==='LacNhi').slice(0,3)};
  await at(page,28);const L2=await log(page);out.kichBan.hopDauTien.lacNhiSauDo=L2.filter(e=>e.ev==='hop'&&/SOI|TAIMEO/.test(e.stones)).map(e=>e.stones+'@'+e.t);
  // video ngắn của khoảnh khắc (7,4 → 11,4 s), 30 khung/giây
  const dir=join(EV,'_khung');rmSync(dir,{recursive:true,force:true});mkdirSync(dir,{recursive:true});
  const v=await open('pa=master');await at(v.page,2);await v.page.evaluate(()=>window.LAB.api.move('MAT',6));let i=0;
  for(let t=7.4;t<=11.4;t+=1/30){await at(v.page,t);await v.page.screenshot({path:join(dir,String(i++).padStart(4,'0')+'.jpg'),type:'jpeg',quality:80});}
  spawnSync('ffmpeg',['-y','-loglevel','error','-framerate','30','-i',join(dir,'%04d.jpg'),'-c:v','libx264','-preset','veryfast','-crf','24','-pix_fmt','yuv420p',join(EV,'02-hop-dau-tien.mp4')]);
  rmSync(dir,{recursive:true,force:true});await v.ctx.close();await ctx.close();}
// ---- Kịch bản 3: hợp ba tiếng bằng lời (Thính) → Đèn tai, đọc được lời Lạc Nhi còn nằm trong đá ----
{const {page,ctx}=await open('pa=master');
  for(const [id,t] of [['BAC',20],['MAT',21],['VAN',23]]){await at(page,t);await page.evaluate(id=>window.LAB.api.say(id),id);}
  await at(page,25.95);await shot(page,'03-thinh-t25_95');await at(page,26.4);await shot(page,'03-thinh-t26_4');await at(page,27);await shot(page,'03-den-tai-t27');
  const L=await log(page);out.kichBan.thinh={hop:L.filter(e=>e.ev==='hop'&&e.pp),pho:await page.evaluate(()=>window.LAB.api.S.pho.map(p=>p.txt))};await ctx.close();}
// ---- Kịch bản 4: gửi ngắn trước (sai thứ tự) → ba tiếng rời, không có gì xảy ra, không có thông báo lỗi ----
{const {page,ctx}=await open('pa=master');
  for(const [id,t] of [['VAN',20],['MAT',21],['BAC',22]]){await at(page,t);await page.evaluate(id=>window.LAB.api.say(id),id);}
  await at(page,29);const L=await log(page);out.kichBan.saiThuTu={ve:L.filter(e=>e.ev==='ve'&&['VAN','MAT','BAC'].includes(e.id)).map(e=>e.id+'@'+e.t),hop:L.filter(e=>e.ev==='hop'&&e.pp).length};
  await shot(page,'04-sai-thu-tu-t29');await ctx.close();}
// ---- Kịch bản 5: Khiếu — hét vào Đá vân (tách) và vào Đá mắt (nứt) ----
{const {page,ctx}=await open('pa=master');await at(page,10);await page.evaluate(()=>window.LAB.api.say('VAN',undefined,true));await at(page,10.6);await shot(page,'05-khieu-tach-t10_6');
  await at(page,12);await page.evaluate(()=>window.LAB.api.say('MAT',undefined,true));await at(page,12.5);await shot(page,'05-khieu-nut-t12_5');
  const L=await log(page);out.kichBan.khieu={npc:L.filter(e=>e.ev==='npc'),daNut:await page.evaluate(()=>Object.values(window.LAB.api.S.W.stones).filter(s=>s.cracked).map(s=>s.id)),manh:await page.evaluate(()=>Object.keys(window.LAB.api.S.W.stones).filter(k=>k.includes('·')))};await ctx.close();}
// ---- Kịch bản 6: tiếng chuyền — hợp ở hốc 4/6 lọt sang Gốc sung ở hốc 5, rồi hợp tiếp ----
{const {page,ctx}=await open('pa=master');await at(page,2);await page.evaluate(()=>{window.LAB.api.move('MAT',6);window.LAB.api.move('GOC',5);});
  await at(page,8.1);await shot(page,'06-chuyen-t8_1');await at(page,16.1);await shot(page,'06-chuyen-t16_1');
  const L=await log(page);out.kichBan.chuyen=L.filter(e=>e.ev==='hop'&&e.pp).map(e=>e.stones+'@'+e.t+' '+e.kind);await ctx.close();}
// ---- Kịch bản 7: đối chứng GR02 — lời giải duy nhất VT1 → VT2 → VT3 ----
{const {page,ctx}=await open('pa=doichung&iris=luon');for(const [id,t] of [['VT1',10],['VT2',13],['VT3',15]]){await at(page,t);await page.evaluate(id=>window.LAB.api.say(id),id);}
  await at(page,17.5);await shot(page,'07-doi-chung-t17_5');await at(page,18.1);await shot(page,'07-doi-chung-t18_1');
  out.kichBan.doiChung=(await log(page)).filter(e=>e.ev==='hop'&&e.pp);await ctx.close();}
// ---- Kịch bản 8: tắt âm (mọi thông tin có kênh hình + phụ đề) ----
{const {page,ctx}=await open('pa=master&muted');await at(page,2);await page.evaluate(()=>window.LAB.api.move('MAT',6));await at(page,8.3);
  out.kichBan.tatAm={phuDe:await caps(page),fx:await page.evaluate(()=>[...new Set(window.LAB.api.S.fx.map(f=>f.k))])};await shot(page,'08-tat-am-t8_3');await ctx.close();}
// ---- Kịch bản 9: mỗi phương án ở t = 14 (ảnh so sánh) ----
for(const pa of ['A','B','C']){const {page,ctx}=await open('pa='+pa+'&iris=luon');await at(page,14);await shot(page,'09-phuong-an-'+pa);await ctx.close();}
{const {page,ctx}=await open('pa=master&mist');await at(page,12);await shot(page,'09-master-suong');await ctx.close();}

// ---- Đầu vào thật: chuột (chạm nhanh = khẽ, giữ 1,3 s = khiếu, kéo = dời), bàn phím, cảm ứng ----
{const {page,ctx}=await open('pa=master');await at(page,3);
  let p=await page.evaluate(()=>window.LAB.api.screenOf('MAT'));await page.mouse.move(p.x,p.y);await page.mouse.down();await at(page,3.15);await page.mouse.up();
  p=await page.evaluate(()=>window.LAB.api.screenOf('BAC'));await page.mouse.move(p.x,p.y);await page.mouse.down();await at(page,4.5);await page.mouse.up();
  p=await page.evaluate(()=>window.LAB.api.screenOf('GOC'));const to=await page.evaluate(()=>window.LAB.api.screenOfSlot(3));
  await page.mouse.move(p.x,p.y);await page.mouse.down();await page.mouse.move(p.x+20,p.y,{steps:3});await page.mouse.move(to.x,to.y,{steps:6});await page.mouse.up();await at(page,5);
  await page.focus('#c');for(let i=0;i<6;i++)await page.keyboard.press('ArrowRight');await page.keyboard.down('Enter');await at(page,5.2);await page.keyboard.up('Enter');
  await page.keyboard.press('ArrowLeft');await page.keyboard.press('KeyM');await page.keyboard.press('ArrowLeft');await page.keyboard.press('ArrowLeft');await page.keyboard.press('KeyM');await at(page,5.5);
  await page.keyboard.down('Space');await at(page,6);const nghe=await page.evaluate(()=>window.LAB.api.S.listen);await shot(page,'10-nghe-ban-phim');await page.keyboard.up('Space');
  out.dauVao.chuotVaBanPhim={log:(await log(page)).filter(e=>['noi','doi'].includes(e.ev)),ngheKhiGiuSpace:nghe};await ctx.close();}
{const {page,ctx}=await open('pa=master',{w:390,h:844,dpr:3,touch:true});await at(page,3);
  const p=await page.evaluate(()=>window.LAB.api.screenOf('LUNG'));await page.touchscreen.tap(p.x,p.y);await at(page,3.3);
  const s2=await page.evaluate(()=>window.LAB.api.screenOfSlot(2)),s3=await page.evaluate(()=>window.LAB.api.screenOfSlot(3));
  out.dienThoai={khoangHocPxCss:+(s3.x-s2.x).toFixed(1),log:(await log(page)).filter(e=>e.ev==='noi')};
  await at(page,8.2);await shot(page,'11-dien-thoai-390');await ctx.close();}
// ---- Chi phí khung (vẽ + luật), đo trong trang ----
for(const [name,o] of [['desktop1600',{}],['dienThoai390x3',{w:390,h:844,dpr:3,touch:true}]]){const {page,ctx}=await open('pa=master',o);await at(page,2);
  out.khung[name]=await page.evaluate(()=>{const xs=[];for(let i=0;i<240;i++){const t=performance.now();window.LAB.step(1/60);xs.push(performance.now()-t);}xs.sort((a,b)=>a-b);
    return {tb:+(xs.reduce((a,b)=>a+b,0)/xs.length).toFixed(2),trungVi:+xs[120].toFixed(2),max:+xs[239].toFixed(1),p95:+xs[Math.floor(xs.length*.95)].toFixed(2),ghiChu:'ms mỗi khung, Chromium không giao diện + SwiftShader (máy chủ 2 lõi, không GPU)'};});await ctx.close();}

await b.close();srv.close();
writeFileSync(join(EV,'kiem-chung.json'),JSON.stringify(out,null,1));
console.log(JSON.stringify(out,null,1).slice(0,6000));
