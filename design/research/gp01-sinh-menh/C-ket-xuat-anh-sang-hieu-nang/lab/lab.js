// GP01 · Luồng C — Phòng thử ánh sáng và hòa nhập môi trường.
// Cảnh Vách Thợ, rig V3 và mạt đá được IMPORT từ gr02 (không sửa). Mọi phần mới nằm trong thư mục Luồng C.
import {fitCanvas,loop,params} from '../../../gr02-vertical-slice/labs/shared/ui.js';
import {createVachTho} from '../../../gr02-vertical-slice/labs/shared/vachtho.js';
import {Debris,castShadow,draw3,GROUND} from '../../../gr02-vertical-slice/labs/shared/tt3.js';
import {lightFor,CONDITIONS,rgb} from '../shared/lightmodel.js';
import {testCharacter,Actor} from '../shared/char.js';
import {CharRT,drawBitmapChar,contactAO,blobShadow,charBounds} from '../shared/render2d.js';
import {GLChars} from '../shared/gl.js';

const $=id=>document.getElementById(id);const cv=$('c'),ctx=cv.getContext('2d');let size=fitCanvas(cv);addEventListener('resize',()=>size=fitCanvas(cv));
const MODES={flat:'Không chiếu sáng',bakedX:'Sẵn sáng, trục x',bakedRest:'Sẵn sáng, tư thế nghỉ',form:'Khối + sáng lúc chạy',normal:'Normal map (WebGL)'};
const st={view:params.get('view')||'scene',cond:params.get('cond')||'17h',who:params.get('who')||'bitmap',mode:params.get('mode')||'form',cast:params.get('cast')||'rtLow',
  occ:params.get('occ')||'none',anim:params.get('anim')||'loop',ao:true,key:true,rim:true,bounce:true,fog:true,deb:true};
for(const k of ['ao','key','rim','bounce','fog','deb'])if(params.has('no'+k))st[k]=false;
$('cond').innerHTML=CONDITIONS.map(c=>`<option value="${c.id}">${c.name}</option>`).join('');
for(const k of ['view','cond','who','mode','cast','occ','anim']){$(k).value=st[k];$(k).onchange=e=>{st[k]=e.target.value;if(k==='anim')reset();};}
for(const k of ['ao','key','rim','bounce','fog','deb']){$(k).setAttribute('aria-pressed',st[k]);$(k).onclick=e=>{st[k]=!st[k];e.target.setAttribute('aria-pressed',st[k]);};}

const TC=testCharacter();                       // lớp thử + atlas (sinh một lần)
const glc=new GLChars(document.createElement('canvas'));glc.setAtlas(TC.atlas);
const V=createVachTho();
let A,deb;const rts=[new CharRT(),new CharRT(),new CharRT()];
function reset(){A=new Actor({loop:st.anim==='loop'});A.step(1/60);deb=new Debris();}
reset();

const cond=()=>CONDITIONS.find(c=>c.id===st.cond)||CONDITIONS[3];
// Điều kiện sáng sau khi áp các công tắc đối chứng
function LT(minute,{depth=0,x=1372}={}){const lt=lightFor(minute,{x,depth});
  if(!st.key)lt.sun=0,lt.castK=Math.min(lt.castK,.06);if(!st.rim)lt.rimK=0;if(!st.bounce)lt.bounceK=0;if(!st.fog)lt.fog.k=0;return lt;}

// Vẽ nhân vật vào RT theo cách vẽ sáng đã chọn, rồi chiếu sáng nếu cần.
function charRT(rt,actor,lt,k,{mode=st.mode,who=st.who}={}){const S=actor.S;
  if(who==='vector'){rt.render(x=>draw3(x,actor.L,S),S,k);if(mode!=='flat')rt.light(lt,{key:st.key,rim:st.rim,bounce:st.bounce,fog:st.fog});return rt;}
  if(mode==='normal'){const b=charBounds(S),gc=glc.gl.canvas,w=Math.ceil(b.w*k),h=Math.ceil(b.h*k);if(gc.width!==w||gc.height!==h){gc.width=w;gc.height=h;}
    glc.begin();glc.addChar(actor.X,TC.parts,{variant:'albedo'});glc.draw(b,lt,{mode:'normal'});rt.render(x=>x.drawImage(gc,b.x,b.y,b.w,b.h),S,k);return rt;}
  const variant=mode==='flat'?'bakedRest':mode;rt.render(x=>drawBitmapChar(x,TC.parts,actor.X,{variant}),S,k);
  if(mode!=='flat')rt.light(lt,{key:st.key,rim:st.rim,bounce:st.bounce,fog:st.fog});return rt;}

// Toàn bộ nhân vật trong cảnh: vật che phía sau → bóng tiếp xúc → bóng đổ → nhân vật → mạt đá → vật che phía trước.
function drawCharInWorld(x,actor,lt,rt,{shadows=true,debris=true,occ=st.occ,mode=st.mode}={}){
  const k=Math.abs(x.getTransform().a);charRT(rt,actor,lt,k,{mode});const S=actor.S;
  if(occ==='behind')rock(x,lt,{cx:1336,base:GROUND-6,w:70,h:78});
  if(shadows){if(st.ao)contactAO(x,S,lt);
    if(st.cast==='blob')blobShadow(x,S,lt);else if(st.cast==='v3')castShadow(x,actor.L,S,{strength:.28});else if(st.cast!=='none')rt.cast(x,lt,{mode:st.cast});}
  rt.draw(x);
  if(debris&&st.deb)drawDebris(x,deb,lt);
  if(occ==='front')rock(x,lt,{cx:1398,base:GROUND+18,w:64,h:40});
}
// Đá thử (che khuất), nhận cùng ánh sáng với nhân vật để kiểm tra nhất quán.
function rock(x,lt,{cx,base,w,h}){const env=lt.amb.map((a,i)=>Math.min(255,a*lt.ambK*1.35+lt.sunColor[i]*lt.sun*.28)/255);
  const col=(c,m=1)=>rgb(c.map((v,i)=>v*env[i]*m));x.save();
  const g=x.createRadialGradient(cx,base+3,2,cx,base+3,w*.75);g.addColorStop(0,'rgba(6,7,6,.5)');g.addColorStop(1,'rgba(6,7,6,0)');x.fillStyle=g;x.beginPath();x.ellipse(cx,base+3,w*.75,6,0,0,7);x.fill();
  const gr=x.createLinearGradient(cx-w/2+lt.toLight.x*w*.3,base-h,cx+w/2,base);gr.addColorStop(0,col([150,166,168],1.1+lt.sun*.4));gr.addColorStop(.5,col([92,108,112]));gr.addColorStop(1,col([40,46,48]));x.fillStyle=gr;
  x.beginPath();x.moveTo(cx-w/2,base);x.quadraticCurveTo(cx-w/2-4,base-h*.6,cx-w*.2,base-h);x.quadraticCurveTo(cx+w*.15,base-h*1.08,cx+w*.4,base-h*.7);x.quadraticCurveTo(cx+w/2+3,base-h*.3,cx+w/2,base);x.closePath();x.fill();x.restore();}
// Mạt đá và bụi của rig V3, tô theo cùng nguồn sáng: mảnh bay bắt nắng, bụi chỉ sáng khi ở trong cột nắng.
function drawDebris(x,D,lt){const env=lt.amb.map((a,i)=>Math.min(255,a*lt.ambK*1.35+lt.sunColor[i]*lt.sun*.4)/255);x.save();
  const chip=rgb([196,193,178].map((v,i)=>v*env[i]));
  for(const q of D.rest){x.fillStyle=chip;x.save();x.translate(q.x,q.y);x.rotate(q.rot);x.fillRect(-q.r/2,-q.r/3,q.r,q.r*.66);x.restore();}
  for(const q of D.p){if(q.dust){const a=.35*(1-q.life/1.6)*(.35+.65*lt.sun);x.fillStyle=rgb(lt.sun>.3?lt.sunColor:[205,200,185],a);x.beginPath();x.arc(q.x,q.y,q.r*(1+q.life*1.5),0,7);x.fill();}
    else{x.fillStyle=chip;x.save();x.translate(q.x,q.y);x.rotate(q.rot);x.fillRect(-q.r/2,-q.r/3,q.r,q.r*.66);if(lt.sun>.3){x.fillStyle=rgb(lt.sunColor,.5*lt.sun);x.fillRect(-q.r/2,-q.r/3,q.r,q.r*.25);}x.restore();}}x.restore();}

// Cảnh crop quanh nhân vật (cho các ô so sánh). Kết xuất cảnh lớn hơn ô rồi cắt quanh nhân vật.
const offs=[];function off(i,w,h){const c=offs[i]||(offs[i]=document.createElement('canvas'));if(c.width!==w||c.height!==h){c.width=w;c.height=h;}return c;}
function sceneTile(i,minute,t,dt,{mode=st.mode,tw,th,hideChar=false,clean=false}){
  const OW=Math.round(tw*2.8),OH=Math.round(th*2.8),c=off(i,OW,OH),x=c.getContext('2d');let T=null;const lt=LT(minute);
  V.render(x,OW,OH,t,dt,{minute,focusX:1300,mode:'A',live:{thachTam:true},hideTT:true,ttDraw:xx=>{T=xx.getTransform();if(!hideChar)drawCharInWorld(xx,A,lt,rts[0],{mode,shadows:!clean,debris:!clean,occ:clean?'none':st.occ});}});
  const p=T.transformPoint(new DOMPoint(1395,GROUND-105));const cw=tw*1.05,ch=th*1.05;return {c,sx:Math.max(0,Math.min(OW-cw,p.x-cw/2)),sy:Math.max(0,Math.min(OH-ch,p.y-ch/2)),cw,ch,lt};}
function tile(src,dx,dy,dw,dh,label){ctx.drawImage(src.c,src.sx,src.sy,src.cw,src.ch,dx,dy,dw,dh);ctx.fillStyle='rgba(11,18,23,.78)';ctx.font=`${Math.round(12*size.dpr)}px system-ui`;
  const tw=ctx.measureText(label).width;ctx.fillRect(dx+6,dy+6,tw+12,18*size.dpr);ctx.fillStyle='#f5f1e6';ctx.fillText(label,dx+12,dy+6+13*size.dpr);}

const clock=loop((t,dt)=>{
  A.step(dt);for(const e of A.L.events.splice(0))if(e.type==='impact')deb.burst(A.S.tip,{heavy:e.heavy,power:e.power});deb.step(dt);
  const {w,h}=size,C=cond();ctx.setTransform(1,0,0,1,0,0);
  if(st.view==='scene'){const lt=LT(C.minute);
    V.render(ctx,w,h,t,dt,{minute:C.minute,focusX:1300,mode:'A',live:{thachTam:true},hideTT:true,ttDraw:x=>drawCharInWorld(x,A,lt,rts[0])});side(lt);}
  else if(st.view==='grid'){const cols=3,rows=2,tw=w/cols,th=h/rows;CONDITIONS.forEach((c,i)=>{const s=sceneTile(i,c.minute,t,i?0:dt,{tw,th});tile(s,(i%cols)*tw,Math.floor(i/cols)*th,tw,th,c.name);});side(LT(C.minute));}
  else if(st.view==='modes'){const ms=Object.keys(MODES),cols=3,rows=2,tw=w/cols,th=h/rows;ms.forEach((m,i)=>{const s=sceneTile(i,C.minute,t,i?0:dt,{mode:m,tw,th});tile(s,(i%cols)*tw,Math.floor(i/cols)*th,tw,th,MODES[m]);});
    ctx.fillStyle='#0b1217';ctx.fillRect(2*tw,th,tw,th);ctx.fillStyle='#bfcac7';ctx.font=`${Math.round(13*size.dpr)}px system-ui`;ctx.fillText(C.name,2*tw+16,th+30*size.dpr);ctx.fillText('Bóng dáng cùng tư thế, chỉ khác cách vẽ sáng.',2*tw+16,th+52*size.dpr);side(LT(C.minute));}
  else if(st.view==='neutral'){const lt=LT(C.minute),z=Math.min(w/330,h/300);ctx.fillStyle='#8b8f8a';ctx.fillRect(0,0,w,h);ctx.setTransform(z,0,0,z,w/2-1395*z,h*.8-GROUND*z);
    ctx.fillStyle='#6d716c';ctx.fillRect(1100,GROUND,700,200);drawCharInWorld(ctx,A,lt,rts[0]);side(lt);}
  else if(st.view==='depth'){const lt0=LT(C.minute),sky=lt0.amb.map(v=>v*lt0.ambK);const g=ctx.createLinearGradient(0,0,0,h);g.addColorStop(0,rgb(sky.map(v=>v*.8)));g.addColorStop(1,rgb(lt0.fog.color.map((v,i)=>v*.55+sky[i]*.3)));ctx.fillStyle=g;ctx.fillRect(0,0,w,h);
    const z0=Math.min(w/700,h/330);[[1,.5,-180],[.5,.72,-10],[0,1,170]].forEach(([d,s,dx],i)=>{const z=z0*s,gy=h*(.55+.3*s);ctx.setTransform(z,0,0,z,w/2+dx*z0-1395*z,gy-GROUND*z);
      ctx.fillStyle=rgb([84,96,98].map((v,j)=>v*(1-d*.6)+lt0.fog.color[j]*d*.6*.8));ctx.fillRect(900,GROUND,1000,60);
      drawCharInWorld(ctx,A,LT(C.minute,{depth:d}),rts[i],{debris:i===2,occ:'none'});ctx.setTransform(1,0,0,1,0,0);ctx.fillStyle='#f5f1e6';ctx.font=`${Math.round(12*size.dpr)}px system-ui`;ctx.fillText('độ sâu '+d,w/2+dx*z0-30*z0,gy+18*size.dpr);});side(lt0);}
});
function side(lt){const C=cond();$('side').style.display=(st.view==='grid'||st.view==='modes')?'none':'';$('side').innerHTML=`<b>${C.name}</b><br>Nắng chiếu vào nhân vật: ${(lt.sun*100).toFixed(0)} %<br>Góc nắng so với mặt sân: ${lt.elevDeg.toFixed(0)}°<br>Bóng đổ: độ đậm ${(lt.castK*100).toFixed(0)} %, dài ×${lt.castLen.toFixed(2)}<br>Ánh dội từ mặt đá khai: ${(lt.bounceK*100).toFixed(0)} %<br>Cách vẽ sáng: <b>${MODES[st.mode]}</b><br>Nhân vật: ${st.who==='bitmap'?'lớp bitmap thử':'proxy vector V3'}`+(st.mode==='normal'&&st.who==='vector'?'<br><span class="warn">Normal map chỉ có ở lớp bitmap.</span>':'');}

$('play').onclick=e=>{if(clock.running){clock.pause();e.target.textContent='Chạy';}else{clock.play();e.target.textContent='Tạm dừng';}};
$('fwd').onclick=()=>{clock.pause();$('play').textContent='Chạy';clock.step(1/60);};
$('spd').onchange=e=>clock.speed=+e.target.value;

// ---------------- Đo ----------------
const lum=(d,i)=>.2126*d[i]+.7152*d[i+1]+.0722*d[i+2];
// Chi tiết hội họa: trung bình |L − trung bình 3×3| trên các điểm ảnh nằm trọn trong bóng dáng.
function stats(rt){const c=rt.rt,w=c.width,h=c.height,d=c.getContext('2d').getImageData(0,0,w,h).data;let n=0,sum=0,det=0,lo=0,hi=0;
  for(let y=1;y<h-1;y++)for(let x=1;x<w-1;x++){const i=(y*w+x)*4;if(d[i+3]<250)continue;let ok=true,m=0;for(let dy=-1;dy<=1&&ok;dy++)for(let dx=-1;dx<=1;dx++){const j=((y+dy)*w+x+dx)*4;if(d[j+3]<250){ok=false;break;}m+=lum(d,j);}
    if(!ok)continue;const L=lum(d,i);n++;sum+=L;det+=Math.abs(L-m/9);if(L<6)lo++;if(L>249)hi++;}
  return {n,mean:sum/n,detail:det/n,clip:(lo+hi)/n,d,w,h};}
async function measure(){const out=[],k=3,rt=new CharRT(),ref=new CharRT();const old={...st};Object.assign(st,{key:true,rim:true,bounce:true,fog:true});
  const times=Array.from({length:16},(_,i)=>.45+i*(2.95/16));const rows=[];
  for(const C of CONDITIONS){const lt=lightFor(C.minute);
    for(const m of Object.keys(MODES)){let det=0,rel=0,clip=0,mean=0;
      for(const tt of times){const a=new Actor({loop:true});for(let t=0;t<tt+.42;t+=1/60)a.step(1/60);
        ref.render(x=>drawBitmapChar(x,TC.parts,a.X,{variant:'albedo'}),a.S,k);const r0=stats(ref);
        charRT(rt,a,lt,k,{mode:m,who:'bitmap'});const r=stats(rt);
        det+=r.detail/r0.detail;rel+=(r.detail/r.mean)/(r0.detail/r0.mean);clip+=r.clip;mean+=r.mean;}
      const n=times.length;rows.push({cond:C.id,mode:m,sun:+lt.sun.toFixed(2),detailAbs:+(det/n).toFixed(3),detailRel:+(rel/n).toFixed(3),clipPct:+(clip/n*100).toFixed(2),meanL:+(mean/n).toFixed(1)});}
    await new Promise(r=>setTimeout(r,0));}
  // tách nền (phép thử nheo mắt): chênh độ sáng giữa nhân vật và đúng phần nền phía sau nó
  const sep=[];for(const C of CONDITIONS)for(const m of ['flat','form','normal']){const tw=640,th=360;
    const w1=sceneTile(9,C.minute,clock.t,0,{mode:m,tw,th,clean:true}),d1=w1.c.getContext('2d').getImageData(0,0,w1.c.width,w1.c.height).data.slice();
    const w0=sceneTile(9,C.minute,clock.t,0,{mode:m,tw,th,hideChar:true,clean:true}),d0=w0.c.getContext('2d').getImageData(0,0,w0.c.width,w0.c.height).data;
    let n=0,a=0,b=0;for(let i=0;i<d1.length;i+=4){const l1=lum(d1,i),l0=lum(d0,i);if(Math.abs(l1-l0)>8){n++;a+=l1;b+=l0;}}
    sep.push({cond:C.id,mode:m,charL:+(a/n).toFixed(1),bgL:+(b/n).toFixed(1),diff:+((a-b)/n).toFixed(1),pass30:Math.abs(a-b)/n>=30});}
  Object.assign(st,old);const res={rows,sep,note:'Tài sản thử vẽ bằng mã; số liệu so sánh giữa các cách, không phải đánh giá thẩm mỹ.'};window.LAB.lastMeasure=res;
  const T=['Giữ chi tiết (so với albedo không chiếu sáng) · cắt sáng/tối · độ sáng trung bình','cond    mode        sun  chi tiết  chi tiết/độ sáng  cắt%   L tb'];
  for(const r of rows)T.push(`${r.cond.padEnd(7)} ${r.mode.padEnd(10)} ${String(r.sun).padStart(4)}  ${String(r.detailAbs).padStart(6)}  ${String(r.detailRel).padStart(8)}         ${String(r.clipPct).padStart(5)}  ${String(r.meanL).padStart(5)}`);
  T.push('','Tách nền (nheo mắt, ngưỡng 30/255)');for(const s of sep)T.push(`${s.cond.padEnd(7)} ${s.mode.padEnd(8)} nhân vật ${s.charL}  nền ${s.bgL}  chênh ${s.diff}  ${s.pass30?'đạt':'CHƯA'}`);
  $('out').textContent=T.join('\n');return res;}
$('measure').onclick=()=>{$('out').textContent='Đang đo…';setTimeout(measure,20);};
window.LAB=Object.assign(window.LAB||{},{set:(k,v)=>{st[k]=v;if(k==='anim')reset();},get st(){return st;},measure,TC,reset,rts,_dbg:{stats,charRT,Actor,lightFor}});
