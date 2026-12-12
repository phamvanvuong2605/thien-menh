// Kiểm chứng Luồng B trong trình duyệt thật (Chromium không giao diện, đồng hồ tất định ?capture=1).
// Ghi: evidence/verify.json, ảnh chụp evidence/*.png, bộ tài sản thử test-assets/*.png (kể cả bộ ảnh lỗi để thử kiểm tra).
// Dùng: node design/research/gp01-sinh-menh/B-lap-rap/tools/verify.mjs
import {serve} from './serve.mjs';
import {writeFile,mkdir} from 'node:fs/promises';
import {join,dirname} from 'node:path';
import {fileURLToPath} from 'node:url';
import {createRequire} from 'node:module';
const {chromium}=createRequire(import.meta.url)('playwright');
const HERE=join(dirname(fileURLToPath(import.meta.url)),'..'),EV=join(HERE,'evidence'),TA=join(HERE,'test-assets');
await mkdir(EV,{recursive:true});await mkdir(join(TA,'loi'),{recursive:true});
const {srv,base}=await serve();const browser=await chromium.launch();const R={when:new Date().toISOString(),env:'Chromium không giao diện (Playwright), SwiftShader — KHÔNG phải điện thoại thật',errors:[]};
async function open(path,q=''){const ctx=await browser.newContext({viewport:{width:1440,height:860},deviceScaleFactor:1});const page=await ctx.newPage();
  page.on('pageerror',e=>R.errors.push(path+': '+e.message));page.on('console',m=>{if(m.type()==='error')R.errors.push(path+': '+m.text());});
  await page.goto(base+'/gp01-sinh-menh/B-lap-rap/'+path+'?capture=1'+q);await page.waitForFunction(()=>(window.LAB&&LAB.ready)||(window.XUONG&&XUONG.ready),null,{timeout:30000});return {page,ctx};}
const shot=(page,name)=>page.screenshot({path:join(EV,name+'.png')});
const hashCanvas=page=>page.evaluate(()=>{const c=document.getElementById('c'),d=c.getContext('2d').getImageData(0,0,c.width,c.height).data;let h=0;for(let i=0;i<d.length;i+=4)h=(h*31+d[i]+d[i+1]*3+d[i+2]*7)>>>0;return h;});

// 1 · Hai quy ước vẽ lớp: duỗi trục x (PRODUCTION_PACK) và theo tư thế nghỉ
R.conventions={};
for(const conv of ['axis','rest']){
  const {page,ctx}=await open('',`&test=${conv}`);
  R.conventions[conv]={qa:await page.evaluate(()=>Object.fromEntries(Object.entries(LAB.qa()).map(([k,v])=>[k,v.filter(r=>r.level!=='ok').map(r=>r.level+': '+r.msg)]).filter(([,v])=>v.length)))};
  R.conventions[conv].sweepLoop=await page.evaluate(()=>LAB.sweep({seconds:60,mode:'loop'}));
  R.conventions[conv].sweepLife=await page.evaluate(()=>LAB.sweep({seconds:120,mode:'life'}));
  await page.evaluate(()=>{LAB.setMode('loop');LAB.at(3.15);});await shot(page,`lab-${conv}-trung-tinh-nhat-nang`);
  if(conv==='axis'){
    await page.evaluate(()=>{LAB.view.bg='scene1065';LAB.at(3.15);});await shot(page,'lab-axis-canh-1745');
    await page.evaluate(()=>{LAB.view.bg='neutral';LAB.view.zoom=2.5;LAB.view.over=true;LAB.at(3.15);});await shot(page,'lab-axis-chong-lap');
    await page.evaluate(()=>{LAB.view.over=false;LAB.view.gap=true;LAB.view.piv=true;LAB.view.skel=true;LAB.at(3.15);});await shot(page,'lab-axis-khe-ho-xuong-pivot');
  }
  await ctx.close();
}
// 2 · Xuất tệp ảnh thử (quy ước axis) + bộ ảnh lỗi, rồi NẠP LẠI bằng tệp thật qua ô chọn tệp
{
  const {page,ctx}=await open('','&test=axis');
  const out=await page.evaluate(async()=>{const enc=c=>new Promise(r=>c.toBlob(b=>{const f=new FileReader();f.onload=()=>r(f.result);f.readAsDataURL(b);},'image/png'));
    const imgs={};for(const p of LAB.cfg().parts)imgs[p.image.split('/').pop()]=await enc(LAB.__src(p.image));
    // ảnh lỗi từ cẳng tay: nền đặc, quầng trắng, sai tỷ lệ (kéo ngang), mất đầu khớp
    const fa=LAB.__src(LAB.cfg().parts.find(p=>p.id==='forearm_n').image),mk=(w,h,f)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'));return c;};
    const bad={
      'tt_forearm_n@nen-dac.png':mk(fa.width,fa.height,x=>{x.fillStyle='#c9cbc4';x.fillRect(0,0,fa.width,fa.height);x.drawImage(fa,0,0);}),
      'tt_forearm_n@quang.png':mk(fa.width,fa.height,x=>{x.filter='drop-shadow(0 0 2px #fff) drop-shadow(0 0 1px #fff)';x.drawImage(fa,0,0);}),
      'tt_forearm_n@keo-meo.png':mk(Math.round(fa.width*1.35),fa.height,x=>x.drawImage(fa,0,0,fa.width*1.35,fa.height)),
      'tt_forearm_n@mat-khop.png':mk(fa.width,fa.height,x=>{x.drawImage(fa,0,0);x.clearRect(0,0,38,fa.height);})};
    const badOut={};for(const [k,c] of Object.entries(bad))badOut[k]=await enc(c);return {imgs,badOut};});
  for(const [k,v] of Object.entries(out.imgs))await writeFile(join(TA,k),Buffer.from(v.split(',')[1],'base64'));
  for(const [k,v] of Object.entries(out.badOut))await writeFile(join(TA,'loi',k),Buffer.from(v.split(',')[1],'base64'));
  await ctx.close();
  // nạp lại từ tệp: trang mới, cấu hình mặc định, chọn cả thư mục ảnh
  const b=await open('');
  const {readdir}=await import('node:fs/promises');const names=(await readdir(TA)).filter(f=>f.endsWith('.png'));
  await b.page.setInputFiles('#fImgs',names.map(n=>join(TA,n)));await b.page.waitForFunction(n=>LAB.images().length>=n,names.length);
  R.fileLoad={files:names.length,attached:await b.page.evaluate(()=>LAB.cfg().parts.filter(p=>LAB.images().some(i=>i.name===p.image)).length),
    qaFails:await b.page.evaluate(()=>Object.entries(LAB.qa()).filter(([,v])=>v.some(r=>r.level==='fail')).map(([k])=>k))};
  // ảnh lỗi: thay cẳng tay lần lượt, đọc kết quả kiểm tra
  R.faulty={};
  for(const f of (await readdir(join(TA,'loi')))){await b.page.evaluate(()=>LAB.select('forearm_n'));await b.page.setInputFiles('#fRepl',join(TA,'loi',f));
    await b.page.waitForFunction(n=>LAB.cfg().parts.find(p=>p.id==='forearm_n').image===n,f);
    R.faulty[f]=await b.page.evaluate(()=>LAB.qa().forearm_n.filter(r=>r.level!=='ok').map(r=>r.level+': '+r.msg));}
  await b.ctx.close();
}
// 3 · Xuất / nạp lại cấu hình: gói kèm ảnh phải cho cùng hình ảnh từng điểm ảnh
{
  const {page,ctx}=await open('','&test=rest');
  await page.evaluate(()=>{const c=LAB.cfg();c.parts.find(p=>p.id==='head').z=40;c.parts.find(p=>p.id==='forearm_n').pivot=[c.parts.find(p=>p.id==='forearm_n').pivot[0]+3,c.parts.find(p=>p.id==='forearm_n').pivot[1]];LAB.at(2.5);});
  const h1=await hashCanvas(page),json=await page.evaluate(()=>LAB.exportJson()),bundle=await page.evaluate(()=>LAB.exportBundle());await ctx.close();
  await writeFile(join(EV,'mau-cau-hinh.assembly.json'),json);
  const b=await open('');const ok=await b.page.evaluate(t=>LAB.importJson(t),bundle);await b.page.evaluate(()=>LAB.at(2.5));const h2=await hashCanvas(b.page);
  const same=await b.page.evaluate(j=>{const a=JSON.parse(LAB.exportJson()),b=JSON.parse(j);return JSON.stringify(a.parts)===JSON.stringify(b.parts)&&JSON.stringify(a.character)===JSON.stringify(b.character)&&Object.keys(a.images).sort().join()===Object.keys(b.images).sort().join();},json);
  R.roundTrip={imported:ok,bundleKB:+(bundle.length/1024).toFixed(0),jsonKB:+(json.length/1024).toFixed(1),partsIdentical:same,pixelIdentical:h1===h2};await b.ctx.close();
}
// 4 · Atlas + vẽ từ atlas
{
  const {page,ctx}=await open('','&test=axis');await page.evaluate(()=>LAB.at(2.5));const h1=await hashCanvas(page);
  R.atlas=await page.evaluate(()=>LAB.makeAtlas());await page.evaluate(()=>{LAB.view.useAtlas=true;LAB.at(2.6);LAB.at(2.5);});
  const diff=await page.evaluate(()=>{LAB.view.useAtlas=false;LAB.render();const c=document.getElementById('c'),a=c.getContext('2d').getImageData(0,0,c.width,c.height).data.slice();LAB.view.useAtlas=true;LAB.render();
    const b=c.getContext('2d').getImageData(0,0,c.width,c.height).data;let n=0,mx=0;for(let i=0;i<a.length;i+=4){const d=Math.abs(a[i]-b[i])+Math.abs(a[i+1]-b[i+1])+Math.abs(a[i+2]-b[i+2]);if(d>6)n++;mx=Math.max(mx,d);}return {pixelsDiff:n,maxDiff:mx};});
  R.atlas.renderVsSeparate=diff;await ctx.close();
}
// 5 · Tái dùng rig: cùng bộ lớp (tạo hình A) trên rig B và C, ba cách co giãn
R.rigReuse={};
{
  const {page,ctx}=await open('','&test=axis');
  for(const build of ['A','B','C'])for(const fit of ['length','none','stretch']){if(build==='A'&&fit!=='length')continue;
    await page.evaluate(([b,f])=>{LAB.setBuild(b);LAB.setFit(f);},[build,fit]);
    const s=await page.evaluate(()=>LAB.sweep({seconds:30,mode:'loop'}));R.rigReuse[build+'/'+fit]={maxGap:Math.max(...s.joints.map(j=>j.maxGap)),jointsWithGap:s.joints.filter(j=>j.maxGap>.01).map(j=>j.joint+' '+(j.maxGap*100).toFixed(0)+'%')};
    if(fit==='length'&&build!=='A'){await page.evaluate(()=>{LAB.setMode('loop');LAB.at(3.15);});await shot(page,`lab-tai-dung-rig-${build}`);}}
  await ctx.close();
}
// 6 · Xưởng bộ phận: model sheet thử → tách nền → cắt 8 chi tại khớp thật → sai số pivot, tỷ lệ
{
  const {page,ctx}=await open('xuong.html');
  R.xuong=await page.evaluate(()=>{XUONG.useTestSheet();XUONG.key();const J=XUONG.testJoints(),res=[];
    const list=[['upperarm_n','upperArm_n'],['forearm_n','foreArm_n'],['thigh_n','thigh_n'],['shin_n','shin_n'],['upperarm_f','upperArm_f'],['forearm_f','foreArm_f'],['thigh_f','thigh_f'],['shin_f','shin_f']];
    for(const conv of ['rest','axis'])for(const [part,bone] of list){const j=J[bone],[ax,ay]=j.from,[bx,by]=j.to,dx=bx-ax,dy=by-ay,l=Math.hypot(dx,dy),nx=-dy/l,ny=dx/l,w=44;
      XUONG.setMarks({part,conv,poly:[[ax-dx/l*w+nx*w,ay-dy/l*w+ny*w],[bx+dx/l*w+nx*w,by+dy/l*w+ny*w],[bx+dx/l*w-nx*w,by+dy/l*w-ny*w],[ax-dx/l*w-nx*w,ay-dy/l*w-ny*w]],pivot:j.from,child:j.to});
      const c=XUONG.cut();res.push({conv,part,w:c.canvas.width,h:c.canvas.height,issues:c.qa.filter(q=>q.level!=='ok').map(q=>q.level+': '+q.msg)});}
    // tự tìm pivot (không cho biết khớp thật): sai số so với khớp thật
    const auto=[];for(const [part,bone] of list.slice(0,4)){const j=J[bone],[ax,ay]=j.from,[bx,by]=j.to,dx=bx-ax,dy=by-ay,l=Math.hypot(dx,dy),nx=-dy/l,ny=dx/l,w=30;
      XUONG.setMarks({part,conv:'rest',poly:[[ax-dx/l*w+nx*w,ay-dy/l*w+ny*w],[bx+dx/l*w+nx*w,by+dy/l*w+ny*w],[bx+dx/l*w-nx*w,by+dy/l*w-ny*w],[ax-dx/l*w-nx*w,ay-dy/l*w-ny*w]],pivot:null,child:null});
      XUONG.suggest();const m=XUONG.marks();auto.push({part,pivotErrPx:m.pivot?+Math.hypot(m.pivot[0]-ax,m.pivot[1]-ay).toFixed(1):null,childErrPx:m.child?+Math.hypot(m.child[0]-bx,m.child[1]-by).toFixed(1):null,boneLenPx:+l.toFixed(1)});}
    return {cuts:res,proportion:XUONG.proportion(),autoPivot:auto};});
  await shot(page,'xuong-model-sheet-thu');await ctx.close();
}
await browser.close();srv.close();
await writeFile(join(EV,'verify.json'),JSON.stringify(R,null,1));
console.log(JSON.stringify({errors:R.errors,fileLoad:R.fileLoad,roundTrip:R.roundTrip,atlas:R.atlas,rigReuse:R.rigReuse},null,1));
