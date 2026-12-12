// GP01 · D — Phòng thử tích hợp Sinh Mệnh.
// Chỉ ghép những giải pháp đã chứng minh giá trị ở ba luồng; mọi mã của A, B, C, rig V3 và cảnh Vách Thợ được IMPORT, không sửa.
//   A: lưới lai quanh khớp (band 0,5·r, trộn góc) + Life2 (chuyển trọng tâm, khăn/vạt, thở … bật/tắt từng thành phần)
//   B: nạp cấu hình lắp ráp JSON + ảnh (nguồn hình thứ hai, Canvas 2D)
//   C: ánh sáng theo giờ đọc từ cột nắng của cảnh, bóng tiếp xúc luôn có, bóng đổ dùng lại bóng dáng và chỉ khi có nắng
// Hai quyết định đang chờ chủ dự án chỉ được TRÌNH BÀY dưới dạng công tắc; mặc định không chọn thay.
import {fitCanvas,loop,params} from '../../../gr02-vertical-slice/labs/shared/ui.js';
import {createVachTho} from '../../../gr02-vertical-slice/labs/shared/vachtho.js';
import {Debris,GROUND} from '../../../gr02-vertical-slice/labs/shared/tt3.js';
import {buildGeometry,skeleton,solveStatic,POSES} from '../../A-hoat-anh-mem/lib/body.js';
import {Life2,COMPONENTS,ALL_ON} from '../../A-hoat-anh-mem/lib/life2.js';
import {CharRT,contactAO,charBounds} from '../../C-ket-xuat-anh-sang-hieu-nang/shared/render2d.js';
import {rgb} from '../../C-ket-xuat-anh-sang-hieu-nang/shared/lightmodel.js';
import {sceneLight,shaderLight,PAINT_RULES,SEPARATION,CONDITIONS,SEP_THRESHOLD,SEP_TUNE} from './light.js';
import {LitGL,Scene} from './glchar.js';
import {AssemblySource} from './assembly.js';

const $=id=>document.getElementById(id);
const cv=$('c'),ctx=cv.getContext('2d');let size=fitCanvas(cv);addEventListener('resize',()=>size=fitCanvas(cv));
export const PROFILE_FORMAT='thien-menh.sinh-menh-profile';
const st={view:params.get('view')||'split',paintL:params.get('paintL')||'x',paint:params.get('paint')||'live',sep:params.get('sep')||'giu',
  minute:+(params.get('minute')||(CONDITIONS.find(c=>c.id===params.get('cond'))||CONDITIONS[3]).minute),zoom:params.get('zoom')||'all',
  source:params.get('source')||'mesh',method:params.get('method')||'C',pose:params.get('pose')||'life',grid:params.has('grid'),
  ao:true,cast:true,key:true,bounce:true,rim:true,deb:true,n:Math.max(1,Math.min(4,+(params.get('n')||1)))};
for(const k of ['ao','cast','key','bounce','rim','deb'])if(params.has('no'+k))st[k]=false;
const on={...ALL_ON};for(const k of (params.get('off')||'').split(',').filter(Boolean))on[k]=false;

// ---------- giao diện ----------
const opts=o=>Object.entries(o).map(([k,v])=>`<option value="${k}">${v.name||v}</option>`).join('');
$('paintL').innerHTML=$('paint').innerHTML=opts(PAINT_RULES);$('sep').innerHTML=opts(SEPARATION);
$('cond').innerHTML='<option value="">— tự chọn —</option>'+CONDITIONS.map(c=>`<option value="${c.minute}">${c.name}</option>`).join('');
$('comps').insertAdjacentHTML('beforeend',Object.entries(COMPONENTS).map(([k,n])=>`<label><input type="checkbox" data-k="${k}"> ${n}</label>`).join(''));
function syncUI(){for(const k of ['view','paintL','paint','sep','zoom','source','method','pose'])$(k).value=st[k];$('minute').value=st.minute;
  $('cond').value=CONDITIONS.some(c=>c.minute===st.minute)?String(st.minute):'';
  $('clock').textContent=`${String(Math.floor(st.minute/60)).padStart(2,'0')}:${String(st.minute%60).padStart(2,'0')}`;
  document.querySelectorAll('#comps input').forEach(el=>el.checked=on[el.dataset.k]);
  for(const k of ['ao','cast','key','bounce','rim','deb','grid'])$(k).setAttribute('aria-pressed',st[k]);$('paintL').disabled=st.view!=='split';}
for(const k of ['view','paintL','paint','sep','zoom','source','method','pose'])$(k).onchange=e=>{st[k]=e.target.value;if(k==='pose')reset();syncUI();};
$('cond').onchange=e=>{if(e.target.value)st.minute=+e.target.value;syncUI();};
$('minute').oninput=e=>{st.minute=+e.target.value;syncUI();};
document.querySelectorAll('#comps input').forEach(el=>el.onchange=()=>{on[el.dataset.k]=el.checked;for(const a of actors)a.life.on={...on};});
for(const k of ['ao','cast','key','bounce','rim','deb','grid'])$(k).onclick=()=>{st[k]=!st[k];syncUI();};

// ---------- tài nguyên ----------
const glCanvas=document.createElement('canvas'),glr=new LitGL(glCanvas),scene=new Scene();scene.ensure();
const V=createVachTho();
const asm=new AssemblySource();const asmReady=asm.loadDefault('../B-lap-rap/test-assets/');

// ---------- nhân vật ----------
const OFFS=[0,-190,175,-330];let actors=[],frame=0;
function makeActor(i){return {i,dx:OFFS[i],life:new Life2({on,seed:7+i*13}),deb:new Debris(3+i),o:null,rt:[new CharRT(),new CharRT()]};}
function staticOut(id){const S=solveStatic(POSES[id].p);return {S,sk:skeleton(S),extra:[],skirtAdd:0,state:'tinh',stateT:0,p:S.p};}
function stepActor(A,dt){
  if(st.pose!=='life'){A.o=staticOut(st.pose);return;}
  A.o=A.life.step(dt);
  for(const r of A.life.recoil)if(r.t<=dt+1e-9)A.deb.burst(A.o.S.tip,{heavy:r.k===1,power:1});
  A.deb.step(dt);}
function reset(){actors=Array.from({length:st.n},(_,i)=>makeActor(i));frame=0;for(const A of actors)stepActor(A,1/60);}
reset();

// ---------- vẽ một nhân vật vào cảnh (ctx đang ở toạ độ thế giới) ----------
const timing={gl:0,char:0};
function renderChar(A,lt,rt,k,paint){const o=A.o,S=o.S,b=charBounds(S);const t0=performance.now();
  if(st.source==='asm'){rt.render(x=>asm.draw(x,S,{...(S.p||{}),state:o.state}),S,k);rt.light(lt,{key:st.key,rim:st.rim,bounce:st.bounce,fog:false});
    if(lt.expo<1){const x=rt.rt.getContext('2d');x.globalCompositeOperation='source-atop';x.fillStyle=`rgba(0,0,0,${1-lt.expo})`;x.fillRect(0,0,rt.rt.width,rt.rt.height);x.globalCompositeOperation='source-over';}}
  else{const w=Math.ceil(b.w*k),h=Math.ceil(b.h*k);glr.begin(w,h);
    const groups=buildGeometry(o.sk,st.method,{skin:'rot',band:.5,fold:true,skirtAdd:o.skirtAdd});
    glr.draw(scene.items(groups,o.sk,{policy:paint,glr,extra:o.extra}),{s:k,ox:-b.x*k,oy:-b.y*k},shaderLight(lt),{grid:st.grid});
    timing.gl+=performance.now()-t0;rt.render(x=>x.drawImage(glCanvas,b.x,b.y,b.w,b.h),S,k);}
  timing.char+=performance.now()-t0;return rt;}
// "Làm tối mặt đá ngay sau nhân vật" (phương án 2c): mô phỏng bằng một vùng tối mềm vẽ SAU nền, TRƯỚC nhân vật.
// Ngoài đời đây là việc sửa tranh nền, không phải hiệu ứng chạy lúc chơi.
function backdrop(x,S,lt){if(!lt.backdrop)return;const cx=S.hip.x+8,cy=S.hip.y-40,g=x.createRadialGradient(cx,cy,10,cx,cy,125),k=Math.abs(lt.backdrop),c=lt.backdrop>0?'20,22,22':'236,230,214';
  g.addColorStop(0,`rgba(${c},${k})`);g.addColorStop(.6,`rgba(${c},${k*.55})`);g.addColorStop(1,`rgba(${c},0)`);x.save();x.fillStyle=g;x.fillRect(cx-130,cy-130,260,260+GROUND-cy);x.restore();}
// Mạt đá của V3, tô theo cùng nguồn sáng (chép cách tô của Luồng C).
function drawDebris(x,D,lt){const env=lt.amb.map((a,i)=>Math.min(255,a*lt.ambK*1.35+lt.sunColor[i]*lt.sun*.4)/255);const chip=rgb([196,193,178].map((v,i)=>v*env[i]));x.save();
  for(const q of D.rest){x.fillStyle=chip;x.save();x.translate(q.x,q.y);x.rotate(q.rot);x.fillRect(-q.r/2,-q.r/3,q.r,q.r*.66);x.restore();}
  for(const q of D.p){if(q.dust){x.fillStyle=rgb(lt.sun>.3?lt.sunColor:[205,200,185],.35*(1-q.life/1.6)*(.35+.65*lt.sun));x.beginPath();x.arc(q.x,q.y,q.r*(1+q.life*1.5),0,7);x.fill();}
    else{x.fillStyle=chip;x.save();x.translate(q.x,q.y);x.rotate(q.rot);x.fillRect(-q.r/2,-q.r/3,q.r,q.r*.66);x.restore();}}x.restore();}
function drawActorInWorld(x,A,paint,slot,{clean=false,only=null}={}){
  const k=Math.abs(x.getTransform().a),lt=sceneLight(st.minute,{sep:st.sep,key:st.key,bounce:st.bounce,rim:st.rim,x:1372+A.dx});
  x.save();x.translate(A.dx,0);const S=A.o.S;
  backdrop(x,S,lt);if(only==='backdrop'){x.restore();return lt;}
  const rt=renderChar(A,lt,A.rt[slot],k,paint);
  if(!clean){if(st.ao)contactAO(x,S,lt);if(st.cast&&lt.castOn)rt.cast(x,lt,{mode:'rtLow'});}
  rt.draw(x);if(!clean&&st.deb)drawDebris(x,A.deb,lt);x.restore();return lt;}

// ---------- khung nhìn ----------
const sceneOpts=(t,dt,ttDraw)=>({minute:st.minute,focusX:1300,mode:'A',live:{thachTam:true},hideTT:true,ttDraw});
const offs=[];function off(i,w,h){const c=offs[i]||(offs[i]=document.createElement('canvas'));if(c.width!==w||c.height!==h){c.width=w;c.height=h;}return c;}
function sceneTile(i,t,dt,paint,tw,th){const OW=Math.round(tw*3),OH=Math.round(th*3),c=off(i,OW,OH),x=c.getContext('2d');let T=null;
  V.render(x,OW,OH,t,dt,sceneOpts(t,dt,xx=>{T=xx.getTransform();for(const A of actors)drawActorInWorld(xx,A,paint,i);}));
  const p=T.transformPoint(new DOMPoint(1395,GROUND-100)),cw=tw,ch=th;return {c,sx:Math.max(0,Math.min(OW-cw,p.x-cw/2)),sy:Math.max(0,Math.min(OH-ch,p.y-ch/2)),cw,ch};}
function label(x0,y0,text,col='#f5f1e6'){const d=size.dpr;ctx.font=`${Math.round(12.5*d)}px system-ui`;const w=ctx.measureText(text).width;ctx.fillStyle='rgba(11,18,23,.8)';ctx.fillRect(x0+6*d,y0+6*d,w+12*d,20*d);ctx.fillStyle=col;ctx.fillText(text,x0+12*d,y0+20*d);}
function zoomView(w,h){const S=actors[0].o.S;
  if(st.zoom==='khuyu'){const z=Math.min(w,h)/95;return {z,cx:(S.shN.x+S.armN.jx)/2,cy:(S.shN.y+S.armN.jy)/2};}
  if(st.zoom==='goi'){const z=Math.min(w,h)/100;return {z,cx:S.hip.x,cy:(S.hip.y+GROUND)/2};}
  if(st.zoom==='mat'){const z=Math.min(w,h)/48;return {z,cx:S.head.x+2,cy:S.head.y};}
  const z=Math.min(w/(st.n>1?760:300),h/290);return {z,cx:S.hip.x+(st.n>1?-60:15),cy:GROUND-120};}
function neutral(x0,w,h,paint,slot){const v=zoomView(w,h);ctx.save();ctx.beginPath();ctx.rect(x0,0,w,h);ctx.clip();ctx.fillStyle='#8b8f8a';ctx.fillRect(x0,0,w,h);
  ctx.setTransform(v.z,0,0,v.z,x0+w/2-v.cx*v.z,h/2-v.cy*v.z);ctx.fillStyle='#6d716c';ctx.fillRect(900,GROUND,1100,300);
  for(const A of actors)drawActorInWorld(ctx,A,paint,slot);ctx.restore();ctx.setTransform(1,0,0,1,0,0);}

let lastFrameMs=0;
function render(t,dt){const t0=performance.now();timing.gl=timing.char=0;const {w,h}=size;ctx.setTransform(1,0,0,1,0,0);
  if(st.view==='scene'){V.render(ctx,w,h,t,dt,sceneOpts(t,dt,x=>{for(const A of actors)drawActorInWorld(x,A,st.paint,1);}));label(0,0,ruleLabel(st.paint));}
  else if(st.view==='split'){const tw=Math.floor(w/2);
    if(st.zoom==='all'){const L=sceneTile(0,t,dt,st.paintL,tw,h),R=sceneTile(1,t,0,st.paint,tw,h);ctx.drawImage(L.c,L.sx,L.sy,L.cw,L.ch,0,0,tw,h);ctx.drawImage(R.c,R.sx,R.sy,R.cw,R.ch,tw,0,tw,h);}
    else{neutral(0,tw,h,st.paintL,0);neutral(tw,tw,h,st.paint,1);}
    ctx.fillStyle='#0b1217';ctx.fillRect(tw-1,0,2,h);label(0,0,'Trái · '+ruleLabel(st.paintL));label(tw,0,'Phải · '+ruleLabel(st.paint));}
  else{neutral(0,w,h,st.paint,1);label(0,0,ruleLabel(st.paint));}
  lastFrameMs=performance.now()-t0;hud();}

const ruleLabel=paint=>st.source==='asm'?'Lớp lắp ráp B (quy ước nằm trong tranh) · sáng ảnh ghép của C':PAINT_RULES[paint].name;
const STATE_NAMES={quanSat:'Quan sát vân',chuanBi:'Chuẩn bị',go:'Gõ',langNghe:'Lắng nghe',kiemTra:'Kiểm tra',thoiBui:'Thổi bụi',nghiTay:'Nghỉ tay',lauMoHoi:'Lau mồ hôi',doiViTri:'Đổi vị trí',phanUng:'Phản ứng',tinh:'Tư thế tĩnh'};
let ema=0,lastSep=null;
function hud(){ema=ema?ema*.93+lastFrameMs*.07:lastFrameMs;const lt=sceneLight(st.minute,{sep:st.sep,key:st.key,bounce:st.bounce,rim:st.rim});const o=actors[0].o;
  const texMB=(st.source==='asm'?asm.textureBytes():glr.textureBytes())/1048576;
  $('hud').innerHTML=`<b>${STATE_NAMES[o.state]||o.state}</b> · ${o.stateT.toFixed(2)} s · khung ${frame}<br>`+
    `Nắng lên nhân vật: <b>${Math.round(lt.sun*100)} %</b> · góc ${lt.elevDeg.toFixed(0)}°<br>`+
    `Bóng tiếp xúc: ${st.ao?'có':'tắt'} · bóng đổ: ${!st.cast?'tắt':lt.castOn?`có (${Math.round(lt.castK*100)} %)`:'không (trong bóng vách)'}<br>`+
    `Tách nền: ${SEPARATION[st.sep].name}${lt.expo<1?` · phơi sáng ×${lt.expo.toFixed(2)}`:''}${lt.backdrop?` · nền ${lt.backdrop>0?'tối':'sáng'} ${Math.round(Math.abs(lt.backdrop)*100)} %`:''}<br>`+
    (lastSep?`Đo lần cuối: chênh <b class="${lastSep.pass?'ok':'warn'}">${lastSep.diff}</b>/255 (ngưỡng ${SEP_THRESHOLD})<br>`:'')+
    `Khớp: ${st.source==='asm'?'lớp cứng chồng lấp (B)':$('method').selectedOptions[0].text} · nguồn: ${st.source==='asm'?asm.label+(asm.missing.length?` <span class="warn">(thiếu ${asm.missing.length} lớp)</span>`:''):'dải lưới thử A'}<br>`+
    `Thời gian khung (CPU, gồm cảnh): ${ema.toFixed(1)} ms · nhân vật ${timing.char.toFixed(1)} ms<br>`+
    (st.source==='mesh'?`WebGL: ${glr.stats.draws} lần vẽ, ${Math.round(glr.stats.tris)} tam giác · kết cấu ${texMB.toFixed(1)} MB`:`Ảnh lớp: ${texMB.toFixed(1)} MB (chưa nén)`)+
    `<br><span class="warn">Số đo trong trình duyệt này, không phải điện thoại thật.</span>`;}

const clock=loop((t,dt)=>{frame++;for(const A of actors)stepActor(A,dt);render(t,dt);});
$('play').onclick=e=>{if(clock.running){clock.pause();e.target.textContent='Chạy';}else{clock.play();e.target.textContent='Tạm dừng';}};
$('fwd').onclick=()=>{clock.pause();$('play').textContent='Chạy';clock.step(1/60);};
// Lùi một khung: Life2 tất định → mô phỏng lại từ đầu tới khung trước (không vẽ).
$('back').onclick=()=>{clock.pause();$('play').textContent='Chạy';const target=Math.max(1,frame-1);reset();while(frame<target){frame++;for(const A of actors)stepActor(A,1/60);}render(clock.t,0);};
$('spd').onchange=e=>clock.speed=+e.target.value;
$('reset').onclick=()=>{reset();};

// ---------- đo tách nền (phép thử nheo mắt của Luồng C, ngưỡng 30/255) ----------
const lum=(d,i)=>.2126*d[i]+.7152*d[i+1]+.0722*d[i+2];
export function measureSep({minute=st.minute,paint=st.paint,sep=st.sep,w=1366,h=620}={}){const old={minute:st.minute,sep:st.sep};st.minute=minute;st.sep=sep;
  const c1=off(8,w,h),c0=off(9,w,h),x1=c1.getContext('2d',{willReadFrequently:true}),x0=c0.getContext('2d',{willReadFrequently:true}),t=clock.t;
  V.render(x1,w,h,t,0,sceneOpts(t,0,x=>{for(const A of actors.slice(0,1))drawActorInWorld(x,A,paint,0,{clean:true});}));
  V.render(x0,w,h,t,0,sceneOpts(t,0,x=>{for(const A of actors.slice(0,1))drawActorInWorld(x,A,paint,0,{only:'backdrop'});}));
  const d1=x1.getImageData(0,0,w,h).data,d0=x0.getImageData(0,0,w,h).data;let n=0,a=0,b=0;
  for(let i=0;i<d1.length;i+=4){const l1=lum(d1,i),l0=lum(d0,i);if(Math.abs(l1-l0)>8){n++;a+=l1;b+=l0;}}
  Object.assign(st,old);const diff=n?(a-b)/n:0;return {minute,paint,sep,charL:+(a/n).toFixed(1),bgL:+(b/n).toFixed(1),diff:+diff.toFixed(1),pass:Math.abs(diff)>=SEP_THRESHOLD,px:n};}
$('sepMeasure').onclick=()=>{lastSep=measureSep();$('out').textContent=JSON.stringify(lastSep);hud();};
export function sepTable(){const rows=[];for(const C of CONDITIONS)for(const paint of ['x','live'])for(const sep of Object.keys(SEPARATION))rows.push({cond:C.id,...measureSep({minute:C.minute,paint,sep})});return rows;}

// ---------- đo chi phí khung (đồng bộ; so sánh tương đối trong cùng máy) ----------
export function cost({frames=90,...set}={}){const old={...st};Object.assign(st,set);if(set.n||set.pose)reset();clock.pause();const ms=[];
  for(let f=0;f<frames;f++){const t0=performance.now();frame++;for(const A of actors)stepActor(A,1/60);render(clock.t+f/60,1/60);ctx.getImageData(0,0,1,1);ms.push(performance.now()-t0);}
  const s=[...ms].sort((a,b)=>a-b),q=p=>+s[Math.min(s.length-1,Math.floor(p*s.length))].toFixed(2);
  const r={...set,frames,meanMs:+(ms.reduce((a,b)=>a+b,0)/ms.length).toFixed(2),p50:q(.5),p95:q(.95),charMs:+timing.char.toFixed(2),draws:st.source==='mesh'?glr.stats.draws:null,tris:st.source==='mesh'?Math.round(glr.stats.tris):null,texMB:+(glr.textureBytes()/1048576).toFixed(2)};
  Object.assign(st,old);if(set.n||set.pose)reset();syncUI();return r;}

// ---------- hồ sơ kỹ thuật: xuất / nạp ----------
// Đây KHÔNG phải cấu hình lắp ráp (định dạng của Luồng B). Đây là các lựa chọn kỹ thuật của phòng thử, để Codex biết bật gì khi tích hợp.
export function profile(){return {format:PROFILE_FORMAT,version:1,note:'Hồ sơ kỹ thuật phòng thử tích hợp GP01. Tài sản thử, không phải tranh chính thức. Hai mục pending chờ chủ dự án duyệt.',
  joints:{method:st.method,skin:'rot',band:.5,meshOnlyNearJoints:true},secondary:{tune:'vuaPhai',blend:'crossfade',on:{...on}},
  light:{model:'C/lightmodel.lightFor',minute:st.minute,paintRule:{value:st.paint,pending:true},separation:{value:st.sep,pending:true,tune:{...SEP_TUNE,threshold:SEP_THRESHOLD}}},
  shadows:{contact:st.ao,cast:st.cast?'silhouette-quarter, only when sun>0.08':'off'},renderer:st.source==='asm'?'canvas2d-assembly':'webgl2-mesh'};}
export function applyProfile(p){if(!p||p.format!==PROFILE_FORMAT)throw new Error('Không phải hồ sơ '+PROFILE_FORMAT);
  if(p.joints?.method)st.method=p.joints.method;if(p.secondary?.on)Object.assign(on,p.secondary.on);for(const A of actors)A.life.on={...on};
  if(p.light){if(p.light.minute)st.minute=p.light.minute;if(p.light.paintRule?.value)st.paint=p.light.paintRule.value;if(p.light.separation?.value)st.sep=p.light.separation.value;}
  if(p.shadows){st.ao=!!p.shadows.contact;st.cast=p.shadows.cast!=='off';}if(p.renderer)st.source=p.renderer==='canvas2d-assembly'?'asm':'mesh';syncUI();}
$('export').onclick=()=>{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(profile(),null,1)],{type:'application/json'}));a.download='sinh-menh.profile.json';a.click();};
$('load').onclick=()=>$('files').click();
$('files').onchange=async e=>{const files=[...e.target.files];e.target.value='';const out=[];
  for(const f of files.filter(f=>/\.json$/i.test(f.name))){const j=JSON.parse(await f.text());if(j.format===PROFILE_FORMAT){applyProfile(j);out.push('Đã nạp hồ sơ '+f.name);files.splice(files.indexOf(f),1);}}
  if(files.length){out.push(...await asm.loadFiles(files));st.source='asm';syncUI();out.push(`Nguồn hình: ${asm.label}. Thiếu: ${asm.missing.join(', ')||'không'}`);}
  $('out').textContent=out.join('\n');};

syncUI();
window.LAB=Object.assign(window.LAB||{},{st,on,measureSep,sepTable,cost,profile,applyProfile,asm,asmReady,reset,
  set:(k,v)=>{st[k]=v;if(k==='pose'||k==='n')reset();syncUI();},ready:true});
