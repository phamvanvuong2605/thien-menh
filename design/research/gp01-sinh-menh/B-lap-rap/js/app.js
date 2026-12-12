// Character Assembly Lab — giao diện. Logic dữ liệu nằm ở format.js / runtime.js / imgqa.js / atlas.js (thuần, có kiểm thử node).
import {Life,solve,draw3,contactShadow,BUILDS,GROUND} from '../../../gr02-vertical-slice/labs/shared/tt3.js';
import {createVachTho} from '../../../gr02-vertical-slice/labs/shared/vachtho.js';
import {defaultConfig,validate,normalize,serialize,parse,matchPart,PALETTE,V3_BONES} from './format.js';
import {bonesFromV3,JOINTS} from './bones.js';
import {drawAssembly,partMatrix,effective,isShown} from './runtime.js';
import {checkPart,suggestJoints,lightDirection} from './imgqa.js';
import {pack,renderAtlas} from './atlas.js';
import {paintSet} from './testparts.js';
import * as store from './store.js';

const $=id=>document.getElementById(id);
const params=new URLSearchParams(location.search),CAPTURE=params.has('capture');
const cv=$('c'),ctx=cv.getContext('2d');
let W=0,H=0,DPR=1;function fit(){DPR=Math.min(2,devicePixelRatio||1);const r=cv.getBoundingClientRect();cv.width=W=Math.max(1,Math.round(r.width*DPR));cv.height=H=Math.max(1,Math.round(r.height*DPR));}
fit();addEventListener('resize',fit);

// ---------------- trạng thái ----------------
let cfg=defaultConfig({build:'A'});
const IM=new Map(); // tên ảnh → {src: canvas, w, h, data: ImageData, bytes, type, blob, test, light}
const QA=new Map(); // id bộ phận → kết quả checkPart
let selId='forearm_n',atlas=null,atlasCanvas=null;
const view={mode:params.get('mode')||'loop',bg:params.get('bg')||'neutral',zoom:+(params.get('zoom')||1),speed:1,playing:!CAPTURE,
  skel:params.has('skel'),piv:params.has('piv'),ghost:params.has('ghost'),over:params.has('over'),gap:params.has('gap'),useAtlas:false,panX:0,panY:0};
const log=(...a)=>{const el=$('log');el.textContent=(a.join(' ')+'\n'+el.textContent).slice(0,6000);};

// ---------------- mô phỏng rig V3 (không sửa rig) ----------------
let L,S,simT=0,restAngles={};
function newSim(mode=view.mode){L=new Life({build:cfg.character.build});simT=0;
  if(mode==='loop'){L.v.fatigue=0;L.setState('chuanBi','chế độ chỉ gõ');}
  else if(mode.startsWith('hold:'))L.setState(mode.slice(5),'giữ trạng thái để xem');
  stepSim(1/60,L,mode);}
function stepSim(dt,Lx=L,mode=view.mode){
  if(mode==='loop'){if(!['go','langNghe','chuanBi'].includes(Lx.state))Lx.setState('chuanBi','chế độ chỉ gõ');Lx.v.fatigue=Math.min(Lx.v.fatigue,.2);Lx.v.dust=0;Lx.v.sweat=0;}
  else if(mode.startsWith('hold:')){const h=mode.slice(5);if(Lx.state!==h)Lx.setState(h,'giữ trạng thái để xem');}
  const p=Lx.update(dt,{sun:.35}),s=solve(Lx,p,dt,{x0:1372,bandY:Lx.ctx.bandY,pos:Lx.v.pos});
  if(Lx===L){S=s;simT+=dt;}return s;}
function simTo(t){newSim();while(simT+1e-9<t)stepSim(1/60);}
function computeRest(){const l=new Life({build:cfg.character.build});const p=l.update(1/60,{sun:.35});const b=bonesFromV3(solve(l,p,1/60,{x0:1372,bandY:l.ctx.bandY,pos:0}));
  restAngles=Object.fromEntries(Object.entries(b).map(([k,v])=>[k,v.a]));}
const poseOf=(Lx,s)=>({...s.p,state:Lx.state});

// ---------------- ảnh ----------------
function getImage(name){
  if(view.useAtlas&&atlasCanvas&&atlas&&atlas.frames[name]){const f=atlas.frames[name];return {src:atlasCanvas,sx:f.x,sy:f.y,sw:f.w,sh:f.h};}
  const m=IM.get(name);return m?{src:m.src,sx:0,sy:0,sw:m.w,sh:m.h}:null;}
function toCanvas(bmp){const c=document.createElement('canvas');c.width=bmp.width;c.height=bmp.height;c.getContext('2d').drawImage(bmp,0,0);return c;}
function register(name,canvas,{bytes=null,type='image/png',blob=null,test=false}={}){
  const data=canvas.getContext('2d',{willReadFrequently:true}).getImageData(0,0,canvas.width,canvas.height);
  IM.set(name,{src:canvas,w:canvas.width,h:canvas.height,data,bytes,type,blob,test,light:lightDirection(data)});
  cfg.images[name]={...(cfg.images[name]||{}),w:canvas.width,h:canvas.height,bytes,type,test};
}
async function loadFile(file){const bmp=await createImageBitmap(file);const c=toCanvas(bmp);register(file.name,c,{bytes:file.size,type:file.type,blob:file});return file.name;}
const unmatched=[];
function attach(part,variantName,name){
  const im=IM.get(name),sp=part.spec;let target=part;
  if(variantName){let v=part.variants.find(v=>v.name===variantName);if(!v){v={name:variantName,label:variantName};part.variants.push(v);}target=v;}
  target.image=name;
  if(sp&&im.w===sp.w&&im.h===sp.h){target.pivot=[...sp.pivot];target.child=sp.child?[...sp.child]:null;}
  else{ // khác cỡ chuẩn: thử tìm hai đầu khớp theo trục hình; không được thì co giãn pivot chuẩn theo khung
    const g=part.child?suggestJoints(im.data):null;
    if(g&&g.elong>1.5){target.pivot=g.pivot;target.child=g.child;log(`${name}: khác cỡ chuẩn → tự tìm pivot theo trục hình (${g.axisDeg}°). Kiểm lại bằng mắt.`);}
    else if(sp){const kx=im.w/sp.w,ky=im.h/sp.h;target.pivot=[sp.pivot[0]*kx,sp.pivot[1]*ky];target.child=sp.child?[sp.child[0]*kx,sp.child[1]*ky]:null;}
  }
  runQA(part);
}
async function addFiles(files){
  let n=0;for(const f of files){
    if(/json$/i.test(f.type)||/\.json$/i.test(f.name)){await importJson(await f.text());continue;}
    if(!/image\/(png|webp)/.test(f.type)){log('Bỏ qua (không phải PNG/WebP): '+f.name);continue;}
    const name=await loadFile(f);n++;
    // ảnh trùng tên đã có trong cấu hình (ví dụ sau khi nạp lại JSON) → chỉ cần thay dữ liệu
    const users=cfg.parts.filter(p=>p.image===name||p.variants.some(v=>v.image===name));
    if(users.length){users.forEach(runQA);continue;}
    const m=matchPart(cfg,name);
    if(m){attach(m.part,m.variant,name);log(`Gắn ${name} → ${m.part.id}${m.variant?' @'+m.variant:''}`);}
    else{unmatched.push(name);log('Chưa gắn được (tên không khớp bảng): '+name);}
  }
  refreshAll();save();return n;
}

// ---------------- kiểm tra ----------------
function runQA(part){
  const e=effective(part,null),im=IM.get(e.image);if(!im){QA.delete(part.id);return;}
  const rest=((restAngles[part.bone]||0)*180/Math.PI)+(part.offset?.rot||0);
  QA.set(part.id,checkPart(im.data,{...part,pivot:e.pivot,child:e.child,axisDeg:e.axisDeg},{palette:PALETTE,conv:cfg.lightConvention,restDeg:rest,ppu:cfg.pxPerUnit,
    ...caps(part)}));
}
// đầu khớp cần đặc trong bán kính 55 % của chi MẢNH hơn trong cặp khớp (giống phép đo khe hở)
function caps(part){const hw=id=>cfg.parts.find(p=>p.id===id)?.spec.halfW,asChild=JOINTS.find(j=>j[2]===part.id),asParent=JOINTS.find(j=>j[1]===part.id&&j[3]!==part.bone&&part.id!=='chest');
  return {pivotCap:!!asChild,childCap:!!asParent,capR:[asChild?Math.min(.55*Math.min(part.spec.halfW,hw(asChild[1])),.9*Math.min(...part.spec.pivot)/cfg.pxPerUnit):0,asParent?.55*Math.min(part.spec.halfW,hw(asParent[2])):0]};}
const worst=r=>!r?'':r.some(x=>x.level==='fail')?'fail':r.some(x=>x.level==='warn')?'warn':'ok';

// ---------------- đo khe hở tại khớp ----------------
const mc=document.createElement('canvas');mc.width=mc.height=72;const mx=mc.getContext('2d',{willReadFrequently:true});
const K=4; // px mỗi đơn vị thế giới khi đo
function coverage(id,bones,pose,c){mx.setTransform(1,0,0,1,0,0);mx.clearRect(0,0,72,72);mx.setTransform(K,0,0,K,36-c.x*K,36-c.y*K);
  const n=drawAssembly(mx,cfg,bones,pose,getImage,{only:new Set([id]),noShade:true});return n?mx.getImageData(0,0,72,72).data:null;}
export function measureJoints(bones,pose){
  const out=[];for(const [name,pa,ch,boneC] of JOINTS){
    const P=cfg.parts.find(p=>p.id===pa),C=cfg.parts.find(p=>p.id===ch);if(!P||!C||!isShown(P,pose)||!isShown(C,pose))continue;
    const b=bones[boneC],c={x:b.x,y:b.y},r=.6*Math.min(P.spec.halfW,C.spec.halfW)*K;
    const a=coverage(pa,bones,pose,c),bb=coverage(ch,bones,pose,c);if(!a||!bb)continue;
    let n=0,gap=0,ov=0;for(let y=0;y<72;y++)for(let x=0;x<72;x++){if((x+.5-36)**2+(y+.5-36)**2>r*r)continue;n++;const i=(y*72+x)*4+3,pA=a[i]>=128,pB=bb[i]>=128;if(!pA&&!pB)gap++;if(pA&&pB)ov++;}
    out.push({name,x:c.x,y:c.y,r:r/K,gap:gap/n,overlap:ov/n});}
  return out;
}
// Độ lệch giữa hướng sáng vẽ sẵn trong ảnh (sau khi xoay theo xương) và nguồn sáng của cảnh (trên trái, −125°).
function lightDev(part,bones,pose){
  if(part.spec?.material==='mixed')return null; // nhiều chất liệu: ước lượng hướng sáng không tin được
  const e=effective(part,pose),im=IM.get(e.image);if(!im||!im.light||im.light.strength<.15)return null;const b=bones[part.bone];if(!b)return null;
  const m=partMatrix(part,b,cfg,pose),rot=Math.atan2(m[1],m[0])*180/Math.PI;return Math.abs(((im.light.deg+rot+125)%360+540)%360-180);}

// ---------------- vẽ ----------------
const V=createVachTho();let worldM=null;
const HUES={};cfg.parts.forEach((p,i)=>HUES[p.id]=(i*137)%360);
const off=document.createElement('canvas'),ox=off.getContext('2d');
function anyImages(){return cfg.parts.some(p=>IM.has(p.image));}
function drawCharacter(x){
  const bones=bonesFromV3(S),pose=poseOf(L,S),has=anyImages();
  contactShadow(x,S);
  if(!has||view.ghost)draw3(x,L,S,{ghost:has});
  if(has){
    if(view.over){ // mỗi lớp một màu, cộng sáng: chỗ sáng hơn = chồng lấp, chỗ trống = khe hở
      const m=x.getTransform();off.width=W;off.height=H;
      for(const p of cfg.parts){ox.setTransform(1,0,0,1,0,0);ox.clearRect(0,0,W,H);ox.setTransform(m);if(!drawAssembly(ox,cfg,bones,pose,getImage,{only:new Set([p.id]),noShade:true}))continue;
        ox.setTransform(1,0,0,1,0,0);ox.globalCompositeOperation='source-in';ox.fillStyle=`hsla(${HUES[p.id]},80%,55%,.55)`;ox.fillRect(0,0,W,H);ox.globalCompositeOperation='source-over';
        x.save();x.setTransform(1,0,0,1,0,0);x.globalCompositeOperation='lighter';x.drawImage(off,0,0);x.restore();}
    }else drawAssembly(x,cfg,bones,pose,getImage);
  }
  if(view.skel){x.save();x.lineWidth=1/((x.getTransform().a)||1)*1.5;for(const [k,b] of Object.entries(bones)){x.strokeStyle=k.endsWith('_f')?'#7fb0ff':'#ffd166';x.beginPath();x.moveTo(b.x,b.y);x.lineTo(b.x+Math.cos(b.a)*b.len,b.y+Math.sin(b.a)*b.len);x.stroke();}x.restore();}
  if(view.piv){const s=1/(x.getTransform().a||1);for(const p of cfg.parts){const b=bones[p.bone],e=effective(p,pose);if(!b||!IM.has(e.image)||!isShown(p,pose))continue;const m=partMatrix(p,b,cfg,pose);
    const P=(q)=>({x:m[0]*q[0]+m[2]*q[1]+m[4],y:m[1]*q[0]+m[3]*q[1]+m[5]});const a=P(e.pivot);x.fillStyle=p.id===selId?'#7fe0a0':'rgba(127,224,160,.6)';x.beginPath();x.arc(a.x,a.y,3*s*DPR,0,7);x.fill();
    if(e.child){const c=P(e.child);x.fillStyle='rgba(255,176,103,.8)';x.beginPath();x.arc(c.x,c.y,2.4*s*DPR,0,7);x.fill();}}}
  if(view.gap&&has){const s=1/(x.getTransform().a||1);for(const j of measureJoints(bones,pose)){x.strokeStyle=j.gap<.01?'#6fbf8b':j.gap<.05?'#e3c387':'#ff5a4a';x.lineWidth=1.5*s*DPR;x.beginPath();x.arc(j.x,j.y,j.r,0,7);x.stroke();
    if(j.gap>=.01){x.fillStyle='#ff9a8f';x.font=`${11*s*DPR}px system-ui`;x.fillText((j.gap*100).toFixed(0)+'%',j.x+j.r+1,j.y);}}}
  if(selId&&!view.over&&has){const p=cfg.parts.find(p=>p.id===selId),b=p&&bones[p.bone],e=p&&effective(p,pose),im=e&&getImage(e.image);
    if(im&&isShown(p,pose)){const m=partMatrix(p,b,cfg,pose),q=[[0,0],[im.sw,0],[im.sw,im.sh],[0,im.sh]].map(([u,v])=>[m[0]*u+m[2]*v+m[4],m[1]*u+m[3]*v+m[5]]);
      x.save();x.strokeStyle='rgba(227,195,135,.85)';x.lineWidth=DPR/(x.getTransform().a||1);x.beginPath();q.forEach(([X,Y],i)=>i?x.lineTo(X,Y):x.moveTo(X,Y));x.closePath();x.stroke();x.restore();}}
}
let lastMs=0;
function render(){
  const t0=performance.now();ctx.setTransform(1,0,0,1,0,0);
  if(view.bg.startsWith('scene')){
    V.render(ctx,W,H,simT,1/60,{minute:+view.bg.slice(5),focusX:1250,mode:'A',live:{thachTam:true},hideTT:true,ttDraw:x=>{worldM=x.getTransform();drawCharacter(x);}});
  }else{
    ctx.fillStyle='#8b8f8a';ctx.fillRect(0,0,W,H);const z=Math.min(W/330,H/300)*view.zoom;
    const fx=view.zoom>1?1392:1405,fy=view.zoom>1?GROUND-95:GROUND-110;
    ctx.setTransform(z,0,0,z,W/2-(fx+view.panX)*z,H*(view.zoom>1?.5:.62)-(fy+view.panY)*z);worldM=ctx.getTransform();
    ctx.fillStyle='#6d716c';ctx.fillRect(1100,GROUND,700,200);ctx.fillStyle='#9ea39d';ctx.fillRect(1452,1020,190,GROUND-1020);
    drawCharacter(ctx);
  }
  lastMs=performance.now()-t0;hud();
}
function hud(){const pose=S?.p,vs=cfg.parts.filter(p=>p.variants.length).map(p=>p.id.split('_')[0]+':'+(effective(p,{...pose,state:L.state}).variant||'—')).join(' ');
  $('hud').textContent=`t ${simT.toFixed(2)} s · ${L.state} · vẽ ${lastMs.toFixed(1)} ms · rig ${cfg.character.build}${anyImages()?'':' · CHƯA CÓ ẢNH: đang hiện khối dựng tạm V3'}\n${vs}`;
  $('warn').classList.toggle('on',cfg.parts.some(p=>IM.get(p.image)?.test));}

// ---------------- vòng lặp ----------------
let last=null;
function tick(ts){if(last!==null&&view.playing){const dt=Math.min(.05,(ts-last)/1000)*view.speed;let acc=dt;while(acc>1e-6){const h=Math.min(1/60,acc);stepSim(h);acc-=h;}}last=ts;render();requestAnimationFrame(tick);}
window.LAB={at(t){if(t<simT)simTo(t);else while(simT+1e-9<t)stepSim(1/60);render();return simT;},step(){stepSim(1/60);render();},
  cfg:()=>cfg,setCfg:c=>{cfg=normalize(c);refreshAll();},measureJoints:()=>measureJoints(bonesFromV3(S),poseOf(L,S)),sweep:o=>sweep(o),
  loadTest:c=>loadTestSet(c),view,render,qa:()=>Object.fromEntries(QA),exportJson:()=>serialize(cfg),exportBundle:()=>bundleText(),importJson:t=>importJson(t),
  addFiles,makeAtlas:()=>makeAtlas(),setBuild:b=>{$('build').value=b;$('build').onchange({target:{value:b}});},setFit:f=>{cfg.parts.forEach(p=>{if(p.child)p.fit=f;});},
  select:id=>{selId=id;refreshAll();},__src:n=>IM.get(n)?.src,setMode:m=>{view.mode=m;$('mode').value=m;newSim();},images:()=>[...IM.entries()].map(([k,v])=>({name:k,w:v.w,h:v.h,bytes:v.bytes,test:v.test,light:v.light}))};

// ---------------- danh sách bộ phận và trình sửa ----------------
const sorted=()=>[...cfg.parts].sort((a,b)=>b.z-a.z);
function refreshList(){
  const ul=$('parts');ul.innerHTML='';
  for(const p of sorted()){const li=document.createElement('li');li.className=p.id===selId?'sel':'';
    const cb=document.createElement('input');cb.type='checkbox';cb.checked=p.visible;cb.title='hiện / ẩn';cb.onclick=e=>{e.stopPropagation();p.visible=cb.checked;save();};
    const th=document.createElement('canvas');th.width=80;th.height=44;const im=IM.get(p.image);if(im){const k=Math.min(80/im.w,44/im.h);th.getContext('2d').drawImage(im.src,(80-im.w*k)/2,(44-im.h*k)/2,im.w*k,im.h*k);}
    const nm=document.createElement('div');nm.className='nm';nm.innerHTML=`<span class="dot ${worst(QA.get(p.id))}"></span>${p.name.split(' (')[0]}<small>${p.bone} · ${im?p.image.split('/').pop():'chưa có ảnh'}</small>`;
    const ud=document.createElement('span');ud.className='updn';const up=document.createElement('button'),dn=document.createElement('button');up.textContent='▲';dn.textContent='▼';up.title='đưa lên (gần hơn)';dn.title='đưa xuống (xa hơn)';
    up.onclick=e=>{e.stopPropagation();moveZ(p,1);};dn.onclick=e=>{e.stopPropagation();moveZ(p,-1);};ud.append(up,dn);
    li.append(cb,th,nm,ud);li.onclick=()=>{selId=p.id;refreshList();refreshEditor();};ul.append(li);}
  $('unm').innerHTML=unmatched.length?`<div class="unmatched">Ảnh chưa gắn: ${unmatched.map(n=>`<button data-n="${n}">${n} → bộ phận đang chọn</button>`).join(' ')}</div>`:'';
  $('unm').querySelectorAll('button').forEach(b=>b.onclick=()=>{const p=cur();attach(p,null,b.dataset.n);unmatched.splice(unmatched.indexOf(b.dataset.n),1);refreshAll();save();});
}
function moveZ(p,dir){const s=[...cfg.parts].sort((a,b)=>a.z-b.z),i=s.indexOf(p),j=i+dir;if(j<0||j>=s.length)return;[s[i].z,s[j].z]=[s[j].z,s[i].z];refreshList();save();}
const cur=()=>cfg.parts.find(p=>p.id===selId);
function target(p){const v=p.variantLock&&p.variant?p.variants.find(v=>v.name===p.variant):null;return v&&v.image?v:p;}
$('bone').innerHTML=V3_BONES.map(b=>`<option>${b}</option>`).join('');
function refreshEditor(){
  const p=cur();if(!p)return;const t=target(p);$('edT').textContent=p.name+(t!==p?' @'+t.name:'');
  $('pvx').value=t.pivot[0];$('pvy').value=t.pivot[1];$('chx').value=t.child?t.child[0]:'';$('chy').value=t.child?t.child[1]:'';$('chx').disabled=$('chy').disabled=!t.child;
  $('bone').value=p.bone;$('z').value=p.z;$('fit').value=p.fit;$('scale').value=p.scale;$('scaleV').textContent=p.scale.toFixed(2);
  $('ofx').value=p.offset.x;$('ofy').value=p.offset.y;$('ofr').value=p.offset.rot;$('axis').value=t.axisDeg??p.axisDeg;$('axis').disabled=!!t.child;$('shade').value=p.shade;
  $('varRow').style.display=p.variants.length?'':'none';
  $('variant').innerHTML=`<option value="">(tự động theo trạng thái)</option>`+p.variants.map(v=>`<option value="${v.name}">${v.label||v.name}${v.image?'':' — chưa có ảnh'}</option>`).join('');
  $('variant').value=p.variantLock?p.variant||'':'';$('vlock').checked=!!p.variantLock;
  const q=QA.get(p.id);$('qa').innerHTML=q?q.map(r=>`<div class="${r.level}">${r.level==='ok'?'✓':r.level==='warn'?'!':'✗'} ${r.msg}</div>`).join(''):'<div class="sub">Chưa có ảnh cho bộ phận này.</div>';
  drawPrev();
}
const num=id=>+$(id).value;
const bind=(id,fn)=>$(id).addEventListener('input',()=>{const p=cur();fn(p,target(p));runQA(p);save();if(id!=='scale')refreshList();refreshEditorLite();});
bind('pvx',(p,t)=>t.pivot=[num('pvx'),t.pivot[1]]);bind('pvy',(p,t)=>t.pivot=[t.pivot[0],num('pvy')]);
bind('chx',(p,t)=>t.child&&(t.child=[num('chx'),t.child[1]]));bind('chy',(p,t)=>t.child&&(t.child=[t.child[0],num('chy')]));
bind('bone',p=>p.bone=$('bone').value);bind('z',p=>p.z=num('z'));bind('fit',p=>p.fit=$('fit').value);bind('scale',p=>{p.scale=num('scale');$('scaleV').textContent=p.scale.toFixed(2);});
bind('ofx',p=>p.offset.x=num('ofx'));bind('ofy',p=>p.offset.y=num('ofy'));bind('ofr',p=>p.offset.rot=num('ofr'));bind('axis',(p,t)=>t.axisDeg=num('axis'));bind('shade',p=>p.shade=num('shade'));
$('variant').onchange=()=>{const p=cur();p.variant=$('variant').value||null;p.variantLock=!!p.variant;refreshEditor();save();};
$('vlock').onchange=()=>{const p=cur();p.variantLock=$('vlock').checked;if(p.variantLock&&!p.variant)p.variant=p.variants[0]?.name;refreshEditor();save();};
function refreshEditorLite(){const q=QA.get(selId);$('qa').innerHTML=q?q.map(r=>`<div class="${r.level}">${r.level==='ok'?'✓':r.level==='warn'?'!':'✗'} ${r.msg}</div>`).join(''):'';drawPrev();}
$('autoPv').onclick=()=>{const p=cur(),t=target(p),im=IM.get(t.image);if(!im)return;const g=suggestJoints(im.data,{hint:{pivot:t.pivot}});if(!g)return;
  t.pivot=g.pivot;if(t.child)t.child=g.child;log(`${p.id}: pivot gợi ý (${g.pivot}) · khớp con (${g.child}) · trục ${g.axisDeg}° · độ thuôn ${g.elong}`);runQA(p);refreshAll();save();};
$('specPv').onclick=()=>{const p=cur(),t=target(p),im=IM.get(t.image),sp=p.spec;const kx=im?im.w/sp.w:1,ky=im?im.h/sp.h:1;t.pivot=[sp.pivot[0]*kx,sp.pivot[1]*ky];t.child=sp.child?[sp.child[0]*kx,sp.child[1]*ky]:null;runQA(p);refreshAll();save();};
$('repl').onclick=()=>$('fRepl').click();
$('fRepl').onchange=async e=>{const f=e.target.files[0];if(!f)return;const name=await loadFile(f);const p=cur();attach(p,p.variantLock?p.variant:null,name);refreshAll();save();e.target.value='';};

// xem trước ảnh: kéo pivot / khớp con, phím mũi tên dời pivot (Shift: khớp con), Alt: 0,25 px
const pv=$('prev'),px=pv.getContext('2d');let pvT=null,drag=null;
function drawPrev(){
  const r=pv.getBoundingClientRect();pv.width=r.width*DPR;pv.height=r.height*DPR;px.clearRect(0,0,pv.width,pv.height);
  const p=cur(),t=target(p),im=IM.get(t.image);if(!im){px.fillStyle='#ddd';px.font=`${12*DPR}px system-ui`;px.fillText('Chưa có ảnh — dùng "Thay ảnh…" hoặc tab Tệp',10*DPR,24*DPR);pvT=null;return;}
  const k=Math.min((pv.width-20)/im.w,(pv.height-20)/im.h),ox=(pv.width-im.w*k)/2,oy=(pv.height-im.h*k)/2;pvT={k,ox,oy};
  px.imageSmoothingEnabled=k<2;px.drawImage(im.src,ox,oy,im.w*k,im.h*k);px.strokeStyle='rgba(255,255,255,.25)';px.strokeRect(ox,oy,im.w*k,im.h*k);
  const sp=p.spec,rr=Math.max(3,sp.halfW*.6*(t.child?Math.hypot(t.child[0]-t.pivot[0],t.child[1]-t.pivot[1])/sp.len:im.w/(sp.len+2*sp.halfW))*k);
  const dot=(q,c)=>{const X=ox+q[0]*k,Y=oy+q[1]*k;px.strokeStyle=c;px.lineWidth=1.5*DPR;px.beginPath();px.arc(X,Y,rr,0,7);px.stroke();px.fillStyle=c;px.beginPath();px.arc(X,Y,4*DPR,0,7);px.fill();};
  if(t.child){px.strokeStyle='rgba(255,255,255,.5)';px.setLineDash([4,4]);px.beginPath();px.moveTo(ox+t.pivot[0]*k,oy+t.pivot[1]*k);px.lineTo(ox+t.child[0]*k,oy+t.child[1]*k);px.stroke();px.setLineDash([]);dot(t.child,'#ffb067');}
  dot(t.pivot,'#7fe0a0');
}
const toImg=e=>{const r=pv.getBoundingClientRect();return [((e.clientX-r.left)*DPR-pvT.ox)/pvT.k,((e.clientY-r.top)*DPR-pvT.oy)/pvT.k];};
pv.addEventListener('pointerdown',e=>{if(!pvT)return;const t=target(cur()),q=toImg(e),d=a=>a?Math.hypot(a[0]-q[0],a[1]-q[1])*pvT.k:1e9;drag=d(t.child)<d(t.pivot)?'child':'pivot';pv.setPointerCapture(e.pointerId);});
pv.addEventListener('pointermove',e=>{if(!drag||!pvT)return;const p=cur(),t=target(p),q=toImg(e).map(v=>Math.round(v*2)/2);t[drag]=q;refreshEditorLite();$('pvx').value=t.pivot[0];$('pvy').value=t.pivot[1];if(t.child){$('chx').value=t.child[0];$('chy').value=t.child[1];}});
pv.addEventListener('pointerup',()=>{if(drag){const p=cur();runQA(p);refreshAll();save();}drag=null;});
pv.addEventListener('keydown',e=>{const m={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[e.key];if(!m)return;e.preventDefault();const p=cur(),t=target(p),k=e.altKey?.25:1,f=e.shiftKey&&t.child?'child':'pivot';
  t[f]=[t[f][0]+m[0]*k,t[f][1]+m[1]*k];runQA(p);refreshEditor();save();});

// nhấp lên nhân vật để chọn bộ phận; kéo để dời khung nhìn (nền trung tính)
let pan=null;
cv.addEventListener('pointerdown',e=>{pan={x:e.clientX,y:e.clientY,px:view.panX,py:view.panY,moved:false};cv.setPointerCapture(e.pointerId);});
cv.addEventListener('pointermove',e=>{if(!pan||view.bg!=='neutral')return;const z=worldM.a/DPR,dx=(e.clientX-pan.x),dy=(e.clientY-pan.y);if(Math.hypot(dx,dy)>3)pan.moved=true;view.panX=pan.px-dx/z;view.panY=pan.py-dy/z;});
cv.addEventListener('pointerup',e=>{if(pan&&!pan.moved)pick(e);pan=null;});
function pick(e){if(!worldM||!S)return;const r=cv.getBoundingClientRect(),w=worldM.inverse().transformPoint(new DOMPoint((e.clientX-r.left)*DPR,(e.clientY-r.top)*DPR));
  const bones=bonesFromV3(S),pose=poseOf(L,S);
  for(const p of sorted()){if(!isShown(p,pose))continue;const b=bones[p.bone],e2=effective(p,pose),im=IM.get(e2.image);if(!b||!im)continue;
    const q=new DOMMatrix(partMatrix(p,b,cfg,pose)).inverse().transformPoint(new DOMPoint(w.x,w.y)),X=Math.floor(q.x),Y=Math.floor(q.y);
    if(X>=0&&Y>=0&&X<im.w&&Y<im.h&&im.data.data[(Y*im.w+X)*4+3]>40){selId=p.id;refreshList();refreshEditor();return;}}}

// ---------------- bộ tài sản thử ----------------
function loadTestSet(conv){
  computeRest();const B=BUILDS[cfg.character.build];const set=paintSet(cfg,B,{conv,restAngles});
  for(const p of cfg.parts){const r=set[p.id],name=`thu-${conv}/${p.image}`;register(name,r.canvas,{test:true});p.image=name;p.pivot=r.pivot;p.child=r.child;p.axisDeg=r.axisDeg;}
  cfg.lightConvention=conv;cfg.parts.forEach(runQA);log(`Đã nạp bộ tài sản THỬ (${conv==='axis'?'vẽ duỗi theo trục x':'vẽ theo tư thế nghỉ'}). Không phải tranh Thạch Tam chính thức.`);refreshAll();save();
}
$('testAxis').onclick=()=>loadTestSet('axis');$('testRest').onclick=()=>loadTestSet('rest');
$('clearImgs').onclick=()=>{for(const p of cfg.parts){p.image=p.spec?`tt_${p.id}.png`:p.image;p.pivot=[...p.spec.pivot];p.child=p.spec.child?[...p.spec.child]:null;p.axisDeg=0;p.variants.forEach(v=>{delete v.image;delete v.pivot;delete v.child;});}
  IM.clear();cfg.images={};QA.clear();refreshAll();save();};

// ---------------- tệp: xuất / nạp ----------------
function download(name,data,type='application/json'){const b=data instanceof Blob?data:new Blob([data],{type});const a=document.createElement('a');a.href=URL.createObjectURL(b);a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),2000);}
const blobToURL=b=>new Promise(r=>{const f=new FileReader();f.onload=()=>r(f.result);f.readAsDataURL(b);});
async function bundleText(){const c=JSON.parse(serialize(cfg));for(const [k,v] of IM){if(!c.images[k])continue;c.images[k].src=v.blob?await blobToURL(v.blob):v.src.toDataURL('image/png');}return JSON.stringify(c);}
$('expJson').onclick=()=>{download('thach-tam.assembly.json',serialize(cfg));log('Đã xuất JSON (không kèm ảnh). Nạp lại: Nạp JSON rồi thả các ảnh cùng tên.');};
$('expBundle').onclick=async()=>{download('thach-tam.assembly.bundle.json',await bundleText());log('Đã xuất gói kèm ảnh (tự đủ).');};
$('impJson').onclick=()=>$('fJson').click();$('fJson').onchange=async e=>{const f=e.target.files[0];if(f)await importJson(await f.text());e.target.value='';};
async function importJson(text){
  let r;try{r=parse(text);}catch(err){log('JSON hỏng: '+err.message);return false;}
  if(!r.check.ok){log('Không nạp được:\n- '+r.check.errors.join('\n- '));return false;}
  const prevBuild=cfg.character.build;cfg=r.cfg;IM.clear();QA.clear();
  for(const [k,v] of Object.entries(cfg.images)){if(!v.src)continue;const blob=await (await fetch(v.src)).blob();const c=toCanvas(await createImageBitmap(blob));register(k,c,{bytes:blob.size,type:blob.type,blob,test:!!v.test});delete cfg.images[k].src;}
  cfg.parts.forEach(runQA);if(r.check.warnings.length)log('Cảnh báo:\n- '+r.check.warnings.join('\n- '));
  const missing=cfg.parts.filter(p=>!IM.has(p.image)).map(p=>p.image);log(`Đã nạp cấu hình (${cfg.parts.length} bộ phận).`+(missing.length?` Thiếu ${missing.length} ảnh — thả các tệp cùng tên vào khung nhân vật.`:''));
  $('build').value=cfg.character.build;if(prevBuild!==cfg.character.build){computeRest();newSim();}refreshAll();save();return true;
}
$('reset').onclick=()=>{const b=cfg.character.build;cfg=defaultConfig({build:b});IM.clear();QA.clear();refreshAll();save();};

// ---------------- atlas ----------------
async function makeAtlas(){
  const names=[...new Set(cfg.parts.flatMap(p=>[p.image,...p.variants.map(v=>v.image)]).filter(n=>n&&IM.has(n)))];if(!names.length){$('atlasOut').textContent='Chưa có ảnh.';return null;}
  const lay=pack(names.map(n=>({name:n,w:IM.get(n).w,h:IM.get(n).h})));atlasCanvas=renderAtlas(lay,n=>IM.get(n).src);atlas={image:'tt_atlas.webp',width:lay.width,height:lay.height,frames:lay.frames};
  const enc=(c,t,q)=>new Promise(r=>c.toBlob(r,t,q));const png=await enc(atlasCanvas,'image/png'),webp=await enc(atlasCanvas,'image/webp',.9);
  let sep=0;for(const n of names){const m=IM.get(n);sep+=m.bytes??(await enc(m.src,'image/png')).size;}
  const pr=$('atlasPrev');pr.style.display='block';pr.width=lay.width;pr.height=lay.height;pr.getContext('2d').drawImage(atlasCanvas,0,0);
  const stats={frames:names.length,width:lay.width,height:lay.height,fill:lay.fill,pngBytes:png.size,webpBytes:webp?.type==='image/webp'?webp.size:null,separateBytes:sep};
  $('atlasOut').innerHTML=`${names.length} khung · ${lay.width}×${lay.height} · lấp đầy ${(lay.fill*100).toFixed(0)} %<br>PNG ${(png.size/1024).toFixed(0)} KB · WebP q0,9 ${stats.webpBytes?(stats.webpBytes/1024).toFixed(0)+' KB':'trình duyệt không mã hóa được'} · ảnh lẻ cộng lại ${(sep/1024).toFixed(0)} KB
   <div class="row"><button id="dlA1">Tải atlas.png</button><button id="dlA2">Tải atlas.webp</button><button id="dlA3">Tải khung (JSON)</button></div>`;
  $('dlA1').onclick=()=>download('tt_atlas.png',png);$('dlA2').onclick=()=>webp&&download('tt_atlas.webp',webp);$('dlA3').onclick=()=>download('tt_atlas.json',JSON.stringify(atlas,null,1));
  cfg.atlas=atlas;save();return stats;
}
$('mkAtlas').onclick=makeAtlas;$('useAtlas').onchange=e=>{view.useAtlas=e.target.checked;if(view.useAtlas&&!atlasCanvas)makeAtlas();};

// ---------------- quét khe hở + ánh sáng ----------------
async function sweep({seconds=60,mode=$('sweepMode').value,every=4}={}){
  $('sweepOut').textContent='Đang quét…';const l=new Life({build:cfg.character.build});if(mode==='loop'){l.v.fatigue=0;l.setState('chuanBi','quét');}
  const J={},Ld={};let t=0,frames=0;
  for(let f=0;f<seconds*60;f++){const s=stepSim(1/60,l,mode);t+=1/60;if(f%every)continue;frames++;
    const bones=bonesFromV3(s),pose=poseOf(l,s);
    for(const j of measureJoints(bones,pose)){const o=J[j.name]=J[j.name]||{max:0,sum:0,n:0,at:0,ov:0,over1:0};o.sum+=j.gap;o.n++;o.ov+=j.overlap;if(j.gap>.01)o.over1++;if(j.gap>o.max){o.max=j.gap;o.at=t;}}
    for(const p of cfg.parts){const d=lightDev(p,bones,pose);if(d==null)continue;(Ld[p.id]=Ld[p.id]||[]).push(d);}
    if(frames%40===0)await new Promise(r=>setTimeout(r));}
  const pct=v=>(v*100).toFixed(1)+' %';
  const jr=Object.entries(J).map(([k,o])=>({joint:k,maxGap:+o.max.toFixed(4),meanGap:+(o.sum/o.n).toFixed(4),framesWithGap:+(o.over1/o.n).toFixed(3),meanOverlap:+(o.ov/o.n).toFixed(3),worstAt:+o.at.toFixed(2)}));
  const lr=Object.entries(Ld).map(([k,a])=>{a.sort((x,y)=>x-y);return {part:k,meanDeg:+(a.reduce((s,v)=>s+v,0)/a.length).toFixed(1),p95Deg:+a[Math.floor(a.length*.95)].toFixed(1),over45:+(a.filter(v=>v>45).length/a.length).toFixed(3)};});
  const res={mode,seconds,samples:frames,build:cfg.character.build,lightConvention:cfg.lightConvention,joints:jr,light:lr};
  $('sweepOut').innerHTML=`<b>${seconds} s, ${frames} mẫu, rig ${res.build}, quy ước sáng "${res.lightConvention}"</b>
   <table><tr><th>Khớp</th><th>khe tối đa</th><th>khung có khe</th><th>chồng lấp</th></tr>${jr.map(r=>`<tr class="jump" data-t="${r.worstAt}"><td>${r.joint}</td><td>${pct(r.maxGap)}</td><td>${pct(r.framesWithGap)}</td><td>${pct(r.meanOverlap)}</td></tr>`).join('')}</table>
   <p class="sub">Khe = phần đĩa khớp (bán kính 60 % chi mảnh hơn) không lớp nào phủ. Nhấp dòng để nhảy tới khung tệ nhất.</p>
   <table><tr><th>Lớp</th><th>lệch sáng TB</th><th>p95</th><th>&gt;45°</th></tr>${lr.map(r=>`<tr><td>${r.part}</td><td>${r.meanDeg}°</td><td>${r.p95Deg}°</td><td>${pct(r.over45)}</td></tr>`).join('')}</table>
   <p class="sub">Lệch sáng = góc giữa hướng sáng vẽ sẵn trong ảnh (sau khi xoay theo xương) và nguồn sáng cảnh (trên trái).</p>`;
  $('sweepOut').querySelectorAll('tr.jump').forEach(tr=>tr.onclick=()=>{view.mode=mode;$('mode').value=mode;simTo(+tr.dataset.t);view.playing=false;$('play').textContent='Chạy';view.gap=true;$('tGap').setAttribute('aria-pressed',true);});
  return res;
}
$('sweep').onclick=()=>sweep();

// ---------------- thanh điều khiển ----------------
$('mode').value=view.mode;$('bg').value=view.bg;$('zoom').value=String(view.zoom);
$('mode').onchange=e=>{view.mode=e.target.value;newSim();};
$('build').onchange=e=>{cfg.character.build=e.target.value;computeRest();newSim();cfg.parts.forEach(runQA);refreshAll();save();};
$('bg').onchange=e=>view.bg=e.target.value;$('zoom').onchange=e=>{view.zoom=+e.target.value;view.panX=view.panY=0;};
$('spd').onchange=e=>view.speed=+e.target.value;
const setPlay=v=>{view.playing=v;$('play').textContent=v?'Tạm dừng':'Chạy';};
$('play').onclick=()=>setPlay(!view.playing);
$('fwd').onclick=()=>{setPlay(false);stepSim(1/60);};
$('back').onclick=()=>{setPlay(false);simTo(Math.max(0,simT-1/60));};
addEventListener('keydown',e=>{if(/INPUT|SELECT|TEXTAREA/.test(document.activeElement.tagName)||document.activeElement===pv)return;
  if(e.key===' '){e.preventDefault();setPlay(!view.playing);}if(e.key==='.')$('fwd').click();if(e.key===',')$('back').click();});
for(const [id,k] of [['tSkel','skel'],['tPiv','piv'],['tGhost','ghost'],['tOver','over'],['tGap','gap']]){$(id).setAttribute('aria-pressed',view[k]);$(id).onclick=()=>{view[k]=!view[k];$(id).setAttribute('aria-pressed',view[k]);};}
document.querySelectorAll('.tabs button').forEach(b=>b.onclick=()=>{document.querySelectorAll('.tabs button').forEach(x=>x.setAttribute('aria-selected',x===b));document.querySelectorAll('.pane').forEach(p=>p.classList.toggle('on',p.id===b.dataset.p));
  if(b.dataset.p==='pQA')refreshQAAll();if(b.dataset.p==='pParts')drawPrev();});
function refreshQAAll(){$('qaAll').innerHTML='<table><tr><th>Bộ phận</th><th>Kết quả</th></tr>'+cfg.parts.map(p=>{const q=QA.get(p.id);return `<tr><td><span class="dot ${worst(q)}"></span>${p.id}</td><td>${q?q.filter(r=>r.level!=='ok').map(r=>r.msg).join('<br>')||'đạt':'chưa có ảnh'}</td></tr>`;}).join('')+'</table>';}
$('openImgs').onclick=()=>$('fImgs').click();$('fImgs').onchange=async e=>{await addFiles([...e.target.files]);e.target.value='';};
const stage=$('stage');let dd=0;
stage.addEventListener('dragenter',e=>{e.preventDefault();dd++;$('drop').classList.add('on');});stage.addEventListener('dragover',e=>e.preventDefault());
stage.addEventListener('dragleave',()=>{if(--dd<=0){dd=0;$('drop').classList.remove('on');}});
stage.addEventListener('drop',async e=>{e.preventDefault();dd=0;$('drop').classList.remove('on');await addFiles([...e.dataTransfer.files]);});
function refreshAll(){refreshList();refreshEditor();if($('pQA').classList.contains('on'))refreshQAAll();}

// ---------------- tự lưu (IndexedDB riêng) + nhận bộ phận từ Xưởng ----------------
let saveT=null;function save(){if(CAPTURE)return;clearTimeout(saveT);saveT=setTimeout(async()=>{await store.put('cfg',serialize(cfg));
  const ks=new Set(await store.keys());for(const [k,v] of IM){if(ks.has('img:'+k))continue;const b=v.blob||await new Promise(r=>v.src.toBlob(r,'image/png'));await store.put('img:'+k,{blob:b,test:v.test,type:b.type});}
  for(const k of ks)if(k.startsWith('img:')&&!IM.has(k.slice(4)))await store.del(k);},800);}
async function restore(){if(CAPTURE)return false;const t=await store.get('cfg');if(!t)return false;try{const r=parse(t);if(!r.check.ok)return false;cfg=r.cfg;}catch{return false;}
  for(const k of await store.keys()){if(!k.startsWith('img:'))continue;const v=await store.get(k);try{register(k.slice(4),toCanvas(await createImageBitmap(v.blob)),{bytes:v.test?null:v.blob.size,type:v.type,blob:v.test?null:v.blob,test:v.test});}catch{}}
  return true;}
const ch=store.channel();ch.onmessage=async e=>{if(e.data?.type!=='part')return;const {name,blob,partId,pivot,child}=e.data;
  const c=toCanvas(await createImageBitmap(blob));register(name,c,{bytes:blob.size,type:blob.type,blob});const p=cfg.parts.find(p=>p.id===partId);
  if(p){p.image=name;p.pivot=pivot;p.child=child;runQA(p);selId=p.id;log(`Nhận ${name} từ Xưởng bộ phận → ${partId}`);}refreshAll();save();};

// ---------------- khởi động ----------------
(async()=>{
  const restored=await restore();$('build').value=cfg.character.build;computeRest();newSim();
  if(params.get('test'))loadTestSet(params.get('test'));
  cfg.parts.forEach(runQA);refreshAll();
  log(restored?'Đã khôi phục phiên trước (IndexedDB riêng của lab).':'Bắt đầu: tab Tệp → "Bộ thử" để xem ngay, hoặc thả ảnh PNG/WebP của bạn vào khung nhân vật.');
  window.LAB.ready=true;requestAnimationFrame(tick);
})();
