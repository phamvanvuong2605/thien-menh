// GP01 · D — Phòng thử tích hợp Sinh Mệnh (sau Decision Gate 01).
// Chỉ ghép những giải pháp đã chứng minh giá trị ở ba luồng; mọi mã của A, B, C, rig V3 và cảnh Vách Thợ được IMPORT, không sửa.
//   A: lưới lai quanh khớp (band 0,5·r, trộn góc) + Life2 (thứ cấp bật/tắt từng thành phần)
//   B: nạp cấu hình lắp ráp JSON + ảnh (nguồn hình thứ hai, Canvas 2D)
//   C: ánh sáng theo giờ, bóng tiếp xúc, bóng đổ dùng lại bóng dáng (chỉ khi có nắng)
//   D: quy chuẩn layer mới (mặc định GP01) + cũ làm đối chứng, normal map cho bàn tay/búa, tương phản cục bộ,
//      bộ vẽ cảnh ba mức chất lượng, mọi đối chứng đặt cạnh nhau trái/phải.
import {fitCanvas,loop,params} from '../../../gr02-vertical-slice/labs/shared/ui.js';
import {createVachTho} from '../../../gr02-vertical-slice/labs/shared/vachtho.js';
import {Debris,GROUND,castShadow} from '../../../gr02-vertical-slice/labs/shared/tt3.js';
import {buildGeometry,skeleton,solveStatic,POSES} from '../../A-hoat-anh-mem/lib/body.js';
import {Life2,COMPONENTS,ALL_ON,ALL_OFF} from '../../A-hoat-anh-mem/lib/life2.js';
import {CharRT,contactAO,charBounds} from '../../C-ket-xuat-anh-sang-hieu-nang/shared/render2d.js';
import {rgb} from '../../C-ket-xuat-anh-sang-hieu-nang/shared/lightmodel.js';
import {sceneLight,shaderLight,PAINT_RULES,SEPARATION,CONDITIONS,SEP_THRESHOLD,SEP_TUNE} from './light.js';
import {LitGL,Scene} from './glchar.js';
import {AssemblySource} from './assembly.js';
import {createSceneRenderer,QUALITY} from './scene-opt.js';
import {paintHammerFlat,normalCanvas} from './testsprites.js';

const $=id=>document.getElementById(id);
const cv=$('c'),ctx=cv.getContext('2d');let size=fitCanvas(cv);addEventListener('resize',()=>size=fitCanvas(cv));
export const PROFILE_FORMAT='thien-menh.sinh-menh-profile';
// Đối chứng trái/phải: phải là cấu hình đang chọn ở các ô (có thể ép), trái là bản đối chứng.
const COMPARE={
  paint:{name:'Quy chuẩn ánh sáng cũ / mới',L:()=>({paint:st.paintL})},
  khop:{name:'Layer cứng / biến dạng mềm',L:()=>({method:'A'}),R:()=>({method:'C'})},
  nrm:{name:'Normal map tắt / bật (bàn tay, búa)',L:()=>({nrm:false,paint:'live'}),R:()=>({nrm:true,paint:'live'})},
  bong:{name:'Bóng đổ cũ (Lab 07) / mới',L:()=>({cast:'cu'}),R:()=>({cast:'moi'})},
  thucap:{name:'Thứ cấp tắt / bật',L:()=>({})},
  tachnen:{name:'Tách nền: gốc / phương án đang chọn',L:()=>({sep:'giu'})},
  moitruong:{name:'Môi trường: chất lượng cao / mức đang chọn',L:()=>({q:'cao'})}
};
const st={view:params.get('view')||'split',cmp:params.get('cmp')||'paint',paintL:params.get('paintL')||'x',paint:params.get('paint')||'live',sep:params.get('sep')||'giu',
  minute:+(params.get('minute')||(CONDITIONS.find(c=>c.id===params.get('cond'))||CONDITIONS[3]).minute),zoom:params.get('zoom')||'all',
  source:params.get('source')||'mesh',method:params.get('method')||'C',pose:params.get('pose')||'life',grid:params.has('grid'),nrm:!params.has('nonrm'),
  q:params.get('q')||'vua',cast:params.get('cast')||'moi',ao:true,key:true,bounce:true,rim:params.has('rim'),deb:true,n:Math.max(1,Math.min(4,+(params.get('n')||1)))};
for(const k of ['ao','key','bounce','deb'])if(params.has('no'+k))st[k]=false;
const on={...ALL_ON};for(const k of (params.get('off')||'').split(',').filter(Boolean))on[k]=false;

// ---------- giao diện ----------
const opts=o=>Object.entries(o).map(([k,v])=>`<option value="${k}">${v.name||v}</option>`).join('');
$('paintL').innerHTML=$('paint').innerHTML=opts(PAINT_RULES);$('sep').innerHTML=opts(SEPARATION);$('q').innerHTML=opts(QUALITY);$('cmp').innerHTML=opts(COMPARE);
$('cond').innerHTML='<option value="">— tự chọn —</option>'+CONDITIONS.map(c=>`<option value="${c.minute}">${c.name}</option>`).join('');
$('comps').insertAdjacentHTML('beforeend',Object.entries(COMPONENTS).map(([k,n])=>`<label><input type="checkbox" data-k="${k}"> ${n}</label>`).join('')+'<button id="allOn">Bật tất cả</button><button id="allOff">Tắt tất cả</button>');
const SELECTS=['view','cmp','paintL','paint','sep','zoom','source','method','pose','q','cast'];
function syncUI(){for(const k of SELECTS)$(k).value=st[k];$('minute').value=st.minute;
  $('cond').value=CONDITIONS.some(c=>c.minute===st.minute)?String(st.minute):'';
  $('clock').textContent=`${String(Math.floor(st.minute/60)).padStart(2,'0')}:${String(st.minute%60).padStart(2,'0')}`;
  document.querySelectorAll('#comps input').forEach(el=>el.checked=on[el.dataset.k]);
  for(const k of ['ao','key','bounce','rim','deb','grid','nrm'])$(k).setAttribute('aria-pressed',st[k]);$('cmp').disabled=st.view!=='split';$('paintL').disabled=!(st.view==='split'&&st.cmp==='paint');}
for(const k of SELECTS)$(k).onchange=e=>{st[k]=e.target.value;if(k==='pose'||k==='cmp'||k==='view')reset();syncUI();};
$('cond').onchange=e=>{if(e.target.value)st.minute=+e.target.value;syncUI();};
$('minute').oninput=e=>{st.minute=+e.target.value;syncUI();};
const setOn=v=>{for(const k in on)on[k]=v;for(const A of actors)A.life.on={...on};syncUI();};
document.querySelectorAll('#comps input').forEach(el=>el.onchange=()=>{on[el.dataset.k]=el.checked;for(const A of actors)A.life.on={...on};});
$('allOn').onclick=()=>setOn(true);$('allOff').onclick=()=>setOn(false);
for(const k of ['ao','key','bounce','rim','deb','grid','nrm'])$(k).onclick=()=>{st[k]=!st[k];syncUI();};

// ---------- tài nguyên ----------
const glCanvas=document.createElement('canvas'),glr=new LitGL(glCanvas),scene=new Scene();scene.ensure();
const hammerFlat=paintHammerFlat(),hammerNrm=normalCanvas(hammerFlat,{radius:10,detail:.15});
const V=createVachTho(),SR=createSceneRenderer(V);
const asm=new AssemblySource();const asmReady=asm.loadDefault('../B-lap-rap/test-assets/');

// ---------- nhân vật ----------
// actors: bộ chính (ô phải / ô đơn). actorsL: chỉ dùng khi so "thứ cấp tắt / bật" (cùng hạt giống, tắt mọi thành phần).
const OFFS=[0,-190,175,-330];let actors=[],actorsL=[],frame=0;
function makeActor(i,onSet){return {i,dx:OFFS[i],life:new Life2({on:onSet,seed:7+i*13}),deb:new Debris(3+i),o:null,rt:[new CharRT(),new CharRT()]};}
function staticOut(id){const S=solveStatic(POSES[id].p);return {S,sk:skeleton(S),extra:[],skirtAdd:0,state:'tinh',stateT:0,p:S.p};}
function stepActor(A,dt){
  if(st.pose!=='life'){A.o=staticOut(st.pose);return;}
  A.o=A.life.step(dt);
  for(const r of A.life.recoil)if(r.t<=dt+1e-9)A.deb.burst(A.o.S.tip,{heavy:r.k===1,power:1});
  A.deb.step(dt);}
function stepAll(dt){frame++;for(const A of actors)stepActor(A,dt);for(const A of actorsL)stepActor(A,dt);}
function reset(){actors=Array.from({length:st.n},(_,i)=>makeActor(i,on));actorsL=st.view==='split'&&st.cmp==='thucap'?Array.from({length:st.n},(_,i)=>makeActor(i,ALL_OFF)):[];frame=0;stepAll(1/60);}
reset();

// ---------- vẽ một nhân vật ----------
const timing={char:0};
function meshItems(o,paint){const groups=buildGeometry(o.sk,st.method,{skin:'rot',band:.5,fold:true,skirtAdd:o.skirtAdd});
  const items=scene.items(groups,o.sk,{policy:paint,glr,extra:o.extra});
  // Quy chuẩn mới: búa là lớp màu gốc (không có hướng sáng); normal map bật → sáng theo normal map, tắt → sáng không hướng.
  if(paint==='live')for(const it of items)if(it.sprite&&it.sprite.spr==='hammer'){it.tex=glr.texture('flat:hammer',hammerFlat.cv);it.mode=st.nrm?2:3;if(st.nrm)it.nrm=glr.texture('nrm:hammer',hammerNrm);}
  return items;}
function renderChar(A,lt,rt,k,paint){const o=A.o,S=o.S,b=charBounds(S);const t0=performance.now();
  if(st.source==='asm'){rt.render(x=>asm.draw(x,S,{...(S.p||{}),state:o.state}),S,k);rt.light(lt,{key:st.key,rim:st.rim,bounce:st.bounce,fog:false});
    if(lt.expo<1){const x=rt.rt.getContext('2d');x.globalCompositeOperation='source-atop';x.fillStyle=`rgba(0,0,0,${1-lt.expo})`;x.fillRect(0,0,rt.rt.width,rt.rt.height);x.globalCompositeOperation='source-over';}}
  else{glr.begin(Math.ceil(b.w*k),Math.ceil(b.h*k));
    glr.draw(meshItems(o,paint),{s:k,ox:-b.x*k,oy:-b.y*k},shaderLight(lt,{flatHands:paint==='live'&&!st.nrm}),{grid:st.grid});
    rt.render(x=>x.drawImage(glCanvas,b.x,b.y,b.w,b.h),S,k);}
  timing.char+=performance.now()-t0;return rt;}
// Đối chứng "nền tối / nền sáng": vùng mềm vẽ SAU nền, TRƯỚC nhân vật (ngoài đời là sửa tranh nền, không phải hiệu ứng).
function backdrop(x,S,lt){if(!lt.backdrop)return;const cx=S.hip.x+8,cy=S.hip.y-40,g=x.createRadialGradient(cx,cy,10,cx,cy,125),k=Math.abs(lt.backdrop),c=lt.backdrop>0?'20,22,22':'236,230,214';
  g.addColorStop(0,`rgba(${c},${k})`);g.addColorStop(.6,`rgba(${c},${k*.55})`);g.addColorStop(1,`rgba(${c},0)`);x.save();x.fillStyle=g;x.fillRect(cx-130,cy-130,260,260+GROUND-cy);x.restore();}
function drawDebris(x,D,lt){const env=lt.amb.map((a,i)=>Math.min(255,a*lt.ambK*1.35+lt.sunColor[i]*lt.sun*.4)/255);const chip=rgb([196,193,178].map((v,i)=>v*env[i]));x.save();
  for(const q of D.rest){x.fillStyle=chip;x.save();x.translate(q.x,q.y);x.rotate(q.rot);x.fillRect(-q.r/2,-q.r/3,q.r,q.r*.66);x.restore();}
  for(const q of D.p){if(q.dust){x.fillStyle=rgb(lt.sun>.3?lt.sunColor:[205,200,185],.35*(1-q.life/1.6)*(.35+.65*lt.sun));x.beginPath();x.arc(q.x,q.y,q.r*(1+q.life*1.5),0,7);x.fill();}
    else{x.fillStyle=chip;x.save();x.translate(q.x,q.y);x.rotate(q.rot);x.fillRect(-q.r/2,-q.r/3,q.r,q.r*.66);x.restore();}}x.restore();}
const LT=(A)=>sceneLight(st.minute,{sep:st.sep,key:st.key,bounce:st.bounce,rim:st.rim,x:1372+A.dx});
function drawActorInWorld(x,A,slot,{clean=false,only=null}={}){
  const k=Math.abs(x.getTransform().a),lt=LT(A);x.save();x.translate(A.dx,0);const S=A.o.S;
  backdrop(x,S,lt);if(only==='backdrop'){x.restore();return lt;}
  const rt=renderChar(A,lt,A.rt[slot],k,st.paint);
  if(!clean){if(st.ao)contactAO(x,S,lt);
    if(st.cast==='moi'&&lt.castOn)rt.cast(x,lt,{mode:'rtLow'});
    else if(st.cast==='cu')castShadow(x,A.life.L,S,{strength:.28});} // Lab 07: vẽ lại nhân vật (proxy V3) + lọc blur, mọi giờ
  rt.draw(x);if(!clean&&st.deb)drawDebris(x,A.deb,lt);x.restore();return lt;}

// ---------- khung nhìn ----------
const sceneOpts=ttDraw=>({minute:st.minute,focusX:1300,mode:'A',live:{thachTam:true},hideTT:true,ttDraw});
const offs=[];function off(i,w,h){const c=offs[i]||(offs[i]=document.createElement('canvas'));if(c.width!==w||c.height!==h){c.width=w;c.height=h;}return c;}
function sceneTile(i,t,dt,tw,th,set){const OW=Math.round(tw*3),OH=Math.round(th*3),c=off(i,OW,OH),x=c.getContext('2d');let T=null;
  SR.render(x,OW,OH,t,dt,sceneOpts(xx=>{T=xx.getTransform();for(const A of set)drawActorInWorld(xx,A,i);}),st.q);
  const p=T.transformPoint(new DOMPoint(1395,GROUND-100)),cw=tw,ch=th;return {c,sx:Math.max(0,Math.min(OW-cw,p.x-cw/2)),sy:Math.max(0,Math.min(OH-ch,p.y-ch/2)),cw,ch};}
function label(x0,y0,text,col='#f5f1e6'){const d=size.dpr;ctx.font=`${Math.round(12.5*d)}px system-ui`;const w=ctx.measureText(text).width;ctx.fillStyle='rgba(11,18,23,.8)';ctx.fillRect(x0+6*d,y0+6*d,w+12*d,20*d);ctx.fillStyle=col;ctx.fillText(text,x0+12*d,y0+20*d);}
function zoomView(w,h,set){const S=set[0].o.S;
  if(st.zoom==='khuyu'){const z=Math.min(w,h)/95;return {z,cx:(S.shN.x+S.armN.jx)/2,cy:(S.shN.y+S.armN.jy)/2};}
  if(st.zoom==='tay'){const z=Math.min(w,h)/70;return {z,cx:S.nh.x+6,cy:S.nh.y};}
  if(st.zoom==='goi'){const z=Math.min(w,h)/100;return {z,cx:S.hip.x,cy:(S.hip.y+GROUND)/2};}
  if(st.zoom==='mat'){const z=Math.min(w,h)/48;return {z,cx:S.head.x+2,cy:S.head.y};}
  const z=Math.min(w/(st.n>1?760:300),h/290);return {z,cx:S.hip.x+(st.n>1?-60:15),cy:GROUND-120};}
function neutral(x0,w,h,slot,set){const v=zoomView(w,h,set);ctx.save();ctx.beginPath();ctx.rect(x0,0,w,h);ctx.clip();ctx.fillStyle='#8b8f8a';ctx.fillRect(x0,0,w,h);
  ctx.setTransform(v.z,0,0,v.z,x0+w/2-v.cx*v.z,h/2-v.cy*v.z);ctx.fillStyle='#6d716c';ctx.fillRect(900,GROUND,1100,300);
  for(const A of set)drawActorInWorld(ctx,A,slot);ctx.restore();ctx.setTransform(1,0,0,1,0,0);}
// Chạy fn với st tạm thời đổi theo phía (trái/phải) của mục so sánh.
function withSide(side,fn){const C=COMPARE[st.cmp],f=side==='L'?C.L:C.R;const ov=f?f():{};const old={};for(const k in ov){old[k]=st[k];st[k]=ov[k];}
  const set=side==='L'&&st.cmp==='thucap'&&actorsL.length?actorsL:actors;try{return fn(set);}finally{Object.assign(st,old);}}
function sideLabel(side){const c=st.cmp;if(c==='paint')return PAINT_RULES[side==='L'?st.paintL:st.paint].name;
  return {khop:['Layer cứng, xoay quanh khớp','Biến dạng mềm: lưới lai quanh khớp'],nrm:['Normal map tắt (bàn tay, búa sáng không hướng)','Normal map bật (bàn tay, búa)'],
    bong:['Bóng cũ: vẽ lại nhân vật + blur, mọi giờ (Lab 07)','Bóng mới: tiếp xúc + bóng dáng ¼ khi có nắng'],thucap:['Thứ cấp tắt (V3 gốc)','Thứ cấp bật (bộ "vừa phải")'],
    tachnen:['Tách nền: gốc',SEPARATION[st.sep].name],moitruong:[QUALITY.cao.name,QUALITY[st.q].name]}[c][side==='L'?0:1];}
const ruleLabel=()=>st.source==='asm'?'Lớp lắp ráp B (quy ước nằm trong tranh) · sáng ảnh ghép của C':PAINT_RULES[st.paint].name+(st.paint==='live'?` · normal map ${st.nrm?'bật':'tắt'}`:'');

let lastFrameMs=0;
function render(t,dt){const t0=performance.now();timing.char=0;const {w,h}=size;ctx.setTransform(1,0,0,1,0,0);
  if(st.view==='scene'){SR.render(ctx,w,h,t,dt,sceneOpts(x=>{for(const A of actors)drawActorInWorld(x,A,1);}),st.q);label(0,0,ruleLabel());}
  else if(st.view==='split'){const tw=Math.floor(w/2);
    if(st.zoom==='all'){const L=withSide('L',set=>sceneTile(0,t,dt,tw,h,set)),R=withSide('R',set=>sceneTile(1,t,0,tw,h,set));ctx.drawImage(L.c,L.sx,L.sy,L.cw,L.ch,0,0,tw,h);ctx.drawImage(R.c,R.sx,R.sy,R.cw,R.ch,tw,0,tw,h);}
    else{withSide('L',set=>neutral(0,tw,h,0,set));withSide('R',set=>neutral(tw,tw,h,1,set));}
    ctx.fillStyle='#0b1217';ctx.fillRect(tw-1,0,2,h);label(0,0,'Trái · '+sideLabel('L'));label(tw,0,'Phải · '+sideLabel('R'));}
  else{neutral(0,w,h,1,actors);label(0,0,ruleLabel());}
  lastFrameMs=performance.now()-t0;hud();}

const STATE_NAMES={quanSat:'Quan sát vân',chuanBi:'Chuẩn bị',go:'Gõ',langNghe:'Lắng nghe',kiemTra:'Kiểm tra',thoiBui:'Thổi bụi',nghiTay:'Nghỉ tay',lauMoHoi:'Lau mồ hôi',doiViTri:'Đổi vị trí',phanUng:'Phản ứng',tinh:'Tư thế tĩnh'};
let ema=0,lastSep=null;
function hud(){ema=ema?ema*.93+lastFrameMs*.07:lastFrameMs;const lt=LT(actors[0]);const o=actors[0].o;
  const texMB=(st.source==='asm'?asm.textureBytes():glr.textureBytes())/1048576;
  $('hud').innerHTML=`<b>${STATE_NAMES[o.state]||o.state}</b> · ${o.stateT.toFixed(2)} s · khung ${frame}<br>`+
    `Nắng lên nhân vật: <b>${Math.round(lt.sun*100)} %</b> · góc ${lt.elevDeg.toFixed(0)}°<br>`+
    `Bóng: tiếp xúc ${st.ao?'có':'tắt'} · đổ ${st.cast==='tat'?'tắt':st.cast==='cu'?'cũ (luôn có)':lt.castOn?`mới (${Math.round(lt.castK*100)} %)`:'mới: không (trong bóng vách)'}<br>`+
    `Tách nền: ${SEPARATION[st.sep].name}<br>`+
    (lastSep?`Đo: chênh TB <b>${lastSep.diff}</b> · ở mép <b class="${lastSep.edgePass?'ok':'warn'}">${lastSep.edgeDiff}</b> (tham chiếu ${SEP_THRESHOLD}) · tương phản trong ${lastSep.inner}<br>`:'')+
    `Môi trường: ${QUALITY[st.q].name}<br>`+
    `Khung (CPU, gồm cảnh): ${ema.toFixed(1)} ms · nhân vật ${timing.char.toFixed(1)} ms<br>`+
    (st.source==='mesh'?`WebGL: ${glr.stats.draws} lần vẽ, ${Math.round(glr.stats.tris)} tam giác · kết cấu ${texMB.toFixed(1)} MB`:`Ảnh lớp: ${texMB.toFixed(1)} MB (chưa nén)`)+
    `<br><span class="warn">Số đo trong trình duyệt này, không phải điện thoại thật.</span>`;}

const clock=loop((t,dt)=>{stepAll(dt);render(t,dt);});
$('play').onclick=e=>{if(clock.running){clock.pause();e.target.textContent='Chạy';}else{clock.play();e.target.textContent='Tạm dừng';}};
$('fwd').onclick=()=>{clock.pause();$('play').textContent='Chạy';clock.step(1/60);};
// Lùi một khung: Life2 tất định → mô phỏng lại từ đầu tới khung trước (không vẽ).
$('back').onclick=()=>{clock.pause();$('play').textContent='Chạy';const target=Math.max(1,frame-1);reset();while(frame<target)stepAll(1/60);render(clock.t,0);};
$('spd').onchange=e=>clock.speed=+e.target.value;
$('reset').onclick=()=>reset();

// ---------- đo tách nền và khả năng đọc hình dáng ----------
// diff: chênh độ sáng trung bình nhân vật − nền phía sau (phép thử nheo mắt của C).
// edgeDiff: chênh tại dải 3 điểm ảnh sát mép bóng dáng (đọc hình dáng: mép có tách khỏi nền không).
// inner: độ lệch chuẩn độ sáng bên trong nhân vật (tương phản cục bộ: khối có đọc được không, hay bị bệt).
const lum=(d,i)=>.2126*d[i]+.7152*d[i+1]+.0722*d[i+2];
export function measureSep({minute=st.minute,paint=st.paint,sep=st.sep,w=1366,h=620}={}){const old={minute:st.minute,sep:st.sep,paint:st.paint};Object.assign(st,{minute,sep,paint});
  try{const c1=off(8,w,h),c0=off(9,w,h),x1=c1.getContext('2d',{willReadFrequently:true}),x0=c0.getContext('2d',{willReadFrequently:true}),t=clock.t;
  SR.render(x1,w,h,t,0,sceneOpts(x=>drawActorInWorld(x,actors[0],0,{clean:true})),'cao');
  SR.render(x0,w,h,t,0,sceneOpts(x=>drawActorInWorld(x,actors[0],0,{only:'backdrop'})),'cao');
  const d1=x1.getImageData(0,0,w,h).data,d0=x0.getImageData(0,0,w,h).data,M=new Uint8Array(w*h);let n=0,a=0,b=0,s2=0;
  for(let i=0,p=0;i<d1.length;i+=4,p++){const l1=lum(d1,i),l0=lum(d0,i);if(Math.abs(l1-l0)>8){M[p]=1;n++;a+=l1;b+=l0;s2+=l1*l1;}}
  let en=0,ea=0;const R=3;for(let y=R;y<h-R;y++)for(let x=R;x<w-R;x++){const p=y*w+x;if(!M[p])continue;let edge=false;
    for(let dy=-R;dy<=R&&!edge;dy++)for(let dx=-R;dx<=R;dx++)if(!M[p+dy*w+dx]){edge=true;break;}
    if(edge){en++;ea+=lum(d1,p*4)-lum(d0,p*4);}}
  const mean=a/n,diff=n?(a-b)/n:0,edgeDiff=en?ea/en:0;
  return {minute,paint,sep,charL:+mean.toFixed(1),bgL:+(b/n).toFixed(1),diff:+diff.toFixed(1),pass:Math.abs(diff)>=SEP_THRESHOLD,
    edgeDiff:+edgeDiff.toFixed(1),edgePass:Math.abs(edgeDiff)>=SEP_THRESHOLD,inner:+Math.sqrt(Math.max(0,s2/n-mean*mean)).toFixed(1),px:n};}
  finally{Object.assign(st,old);}}
$('sepMeasure').onclick=()=>{lastSep=measureSep();$('out').textContent=JSON.stringify(lastSep);hud();};
export function sepTable({paints=['x','live'],seps=Object.keys(SEPARATION)}={}){const rows=[];for(const C of CONDITIONS)for(const paint of paints)for(const sep of seps)rows.push({cond:C.id,...measureSep({minute:C.minute,paint,sep})});return rows;}

// ---------- so cảnh tối ưu với cảnh gốc (cùng khung): chứng minh tối ưu không đổi hình ----------
export function sceneDiff(q='vua',{w=1366,h=620}={}){const a=off(10,w,h),b=off(11,w,h),xa=a.getContext('2d',{willReadFrequently:true}),xb=b.getContext('2d',{willReadFrequently:true}),t=clock.t;
  SR.render(xa,w,h,t,0,sceneOpts(()=>{}),'cao');SR.render(xb,w,h,t,0,sceneOpts(()=>{}),q);
  const da=xa.getImageData(0,0,w,h).data,db=xb.getImageData(0,0,w,h).data;let s=0,big=0,mx=0;
  for(let i=0;i<da.length;i+=4){const d=Math.abs(lum(da,i)-lum(db,i));s+=d;if(d>8)big++;if(d>mx)mx=d;}
  return {q,meanAbs:+(s/(w*h)).toFixed(2),over8Pct:+(big/(w*h)*100).toFixed(2),max:+mx.toFixed(0)};}

// ---------- đo chi phí khung (đồng bộ; so sánh tương đối trong cùng máy) ----------
export function cost({frames=90,...set}={}){const old={...st};Object.assign(st,set);reset();clock.pause();const ms=[];
  for(let f=0;f<frames;f++){const t0=performance.now();stepAll(1/60);render(clock.t+f/60,1/60);ctx.getImageData(0,0,1,1);ms.push(performance.now()-t0);}
  const s=[...ms].sort((a,b)=>a-b),q=p=>+s[Math.min(s.length-1,Math.floor(p*s.length))].toFixed(2);
  const r={...set,frames,meanMs:+(ms.reduce((a,b)=>a+b,0)/ms.length).toFixed(2),p50:q(.5),p95:q(.95),charMs:+timing.char.toFixed(2),
    draws:st.source==='mesh'?glr.stats.draws:null,tris:st.source==='mesh'?Math.round(glr.stats.tris):null,texMB:+(glr.textureBytes()/1048576).toFixed(2)};
  Object.assign(st,old);reset();syncUI();return r;}

// ---------- hồ sơ kỹ thuật: xuất / nạp ----------
// Không phải cấu hình lắp ráp (định dạng của B). Đây là các lựa chọn kỹ thuật, để Codex biết bật gì khi tích hợp.
export function profile(){return {format:PROFILE_FORMAT,version:2,note:'Hồ sơ kỹ thuật phòng thử tích hợp GP01 (sau Decision Gate 01). Tài sản thử, không phải tranh chính thức. Quy chuẩn layer mới chỉ áp dụng trong GP01.',
  joints:{method:st.method,skin:'rot',band:.5,meshOnlyNearJoints:true},secondary:{tune:'vuaPhai',blend:'crossfade',on:{...on}},
  light:{model:'C/lightmodel.lightFor + D/light.js',minute:st.minute,paintRule:{value:st.paint,scope:'GP01'},normalMap:{on:st.nrm,parts:['hand_n','hand_f','hammer'],method:'normalFromAlpha r=10 + addDetail 0.15'},
    separation:{value:st.sep,tune:{...SEP_TUNE,threshold:SEP_THRESHOLD}},rim:st.rim},
  shadows:{contact:st.ao,cast:st.cast},environment:{quality:st.q},renderer:st.source==='asm'?'canvas2d-assembly':'webgl2-mesh'};}
export function applyProfile(p){if(!p||p.format!==PROFILE_FORMAT)throw new Error('Không phải hồ sơ '+PROFILE_FORMAT);
  if(p.joints?.method)st.method=p.joints.method;if(p.secondary?.on)Object.assign(on,p.secondary.on);for(const A of actors)A.life.on={...on};
  const L=p.light||{};if(L.minute)st.minute=L.minute;if(L.paintRule?.value)st.paint=L.paintRule.value;if(L.separation?.value&&SEPARATION[L.separation.value])st.sep=L.separation.value;
  if(L.normalMap)st.nrm=!!L.normalMap.on;if('rim' in L)st.rim=!!L.rim;
  if(p.shadows){st.ao=!!p.shadows.contact;st.cast=['moi','cu','tat'].includes(p.shadows.cast)?p.shadows.cast:'moi';}
  if(p.environment?.quality&&QUALITY[p.environment.quality])st.q=p.environment.quality;if(p.renderer)st.source=p.renderer==='canvas2d-assembly'?'asm':'mesh';syncUI();}
$('export').onclick=()=>{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(profile(),null,1)],{type:'application/json'}));a.download='sinh-menh.profile.json';a.click();};
$('load').onclick=()=>$('files').click();
$('files').onchange=async e=>{const files=[...e.target.files];e.target.value='';const out=[];
  for(const f of files.filter(f=>/\.json$/i.test(f.name))){const j=JSON.parse(await f.text());if(j.format===PROFILE_FORMAT){applyProfile(j);out.push('Đã nạp hồ sơ '+f.name);files.splice(files.indexOf(f),1);}}
  if(files.length){out.push(...await asm.loadFiles(files));st.source='asm';syncUI();out.push(`Nguồn hình: ${asm.label}. Thiếu: ${asm.missing.join(', ')||'không'}`);}
  $('out').textContent=out.join('\n');};

syncUI();
window.LAB=Object.assign(window.LAB||{},{SR,st,on,measureSep,sepTable,sceneDiff,cost,profile,applyProfile,asm,asmReady,reset,
  set:(k,v)=>{st[k]=v;if(['pose','n','cmp','view'].includes(k))reset();syncUI();},ready:true});
