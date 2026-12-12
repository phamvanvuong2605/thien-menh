// GP01 · Luồng A — lớp chuyển động thứ cấp đặt TRÊN đời sống V3 (Life + solve của tt3, không sửa).
// Mỗi thành phần bật/tắt riêng để đo giá trị thật của nó. KHÔNG phụ thuộc DOM. Tất định: cùng cấu hình → cùng kết quả.
// Nguyên tắc chống "rung lắc liên tục": mọi lò xo đều có cản và tự lặng; chỉ có NGUỒN chuyển động có lý do
// (thở, nhìn, va chạm, dời trọng tâm khi đứng chờ) — không có nhiễu chạy mãi.
import {Life,solve,FACE_X,GROUND,skeleton,wrap,DEG,ss} from './body.js';
const TAU=Math.PI*2,clamp=(v,a=0,b=1)=>v<a?a:v>b?b:v;
export const COMPONENTS={tho:'Hơi thở',chop:'Chớp mắt',mat:'Ánh mắt',dau:'Chuyển động đầu (trễ theo lò xo)',trongTam:'Chuyển trọng tâm khi đứng chờ',vai:'Độ trễ của khăn và vạt áo',phanLuc:'Phản lực khi va chạm'};
export const ALL_ON=Object.fromEntries(Object.keys(COMPONENTS).map(k=>[k,true]));
export const ALL_OFF=Object.fromEntries(Object.keys(COMPONENTS).map(k=>[k,false]));
export const BLENDS={crossfade:'Trộn chéo 0,28 s (V3 hiện tại)',inertial:'Quán tính (inertialization)',cut:'Cắt thẳng (không trộn)'};
// Bộ tham số "vừa phải" và bộ "quá đà" — quá đà là đối chứng âm, để thấy ranh giới giữa sống và rung.
export const TUNE={
  vuaPhai:{breathAmp:1,shift:2.2,shiftT:7.5,tailZeta:.32,flapZeta:.5,impulse:1,saccadeEvery:[1.4,3.2],saccadeAmp:.16,blinkEvery:[2.6,6.2]},
  quaDa:{breathAmp:3.2,shift:6.5,shiftT:2.4,tailZeta:.05,flapZeta:.07,impulse:3.2,saccadeEvery:[.25,.45],saccadeAmp:.55,blinkEvery:[.9,1.3]}
};
const IDLE=new Set(['quanSat','langNghe','kiemTra','nghiTay','lauMoHoi','thoiBui']);
const NUM=['px','py','tilt','s1','s2','shrug','hx','hy','ha','farX','farY','farK','lookX','lookY','tiltH','heelB','heelF','inhale','grip','chisel','hang','hangX','hangY'];
// Quán tính kiểu Bollo (GDC 2017): đa thức bậc 5 đưa độ lệch x0 (vận tốc v0) về 0 trong thời gian T, gia tốc cuối bằng 0.
export const INERTIAL_T=.32;
export function inertialPlan(x0,v0,T){if(Math.abs(x0)<1e-6)return null;const sg=Math.sign(x0),x=Math.abs(x0);let v=v0*sg;if(v>0)v=0;
  const Tt=v<0?Math.min(T,-5*x/v):T,a=Math.max(0,(-8*v*Tt-20*x)/(Tt*Tt));
  return {sg,x,v,a,T:Tt,A:-(a*Tt*Tt+6*v*Tt+12*x)/(2*Tt**5),B:(3*a*Tt*Tt+16*v*Tt+30*x)/(2*Tt**4),C:-(3*a*Tt*Tt+12*v*Tt+20*x)/(2*Tt**3)};}
export function inertialize(P,t){if(!P||t>=P.T)return 0;return P.sg*(((((P.A*t+P.B)*t+P.C)*t+P.a/2)*t+P.v)*t+P.x);}
function rng(seed){let s=seed>>>0||1;return ()=>{s^=s<<13;s>>>=0;s^=s>>>17;s^=s<<5;s>>>=0;return s/4294967296;};}
// Lò xo góc có cản, chia bước con để ổn định. Kéo bởi gia tốc điểm treo (quán tính) + xung lực.
class AngSpring{constructor({hz,zeta,len,rest=0}){Object.assign(this,{hz,zeta,len,rest,a:rest,v:0});}
  step(dt,acc,base=0){const w=TAU*this.hz,n=Math.max(1,Math.ceil(w*dt/.12)),h=dt/n;const tgt=this.rest+base;
    for(let i=0;i<n;i++){const nx=-Math.sin(this.a),ny=Math.cos(this.a),drive=-(acc.x*nx+acc.y*ny)/this.len*.35;
      this.v+=(-w*w*wrap(this.a-tgt)-2*this.zeta*w*this.v+drive)*h;this.a+=this.v*h;}return this.a;}}

export class Life2{
  constructor({on=ALL_ON,blend='crossfade',tune='vuaPhai',seed=7}={}){
    this.L=new Life({build:'A'});this.on={...on};this.blend=blend;this.T=TUNE[tune];this.r=rng(seed);
    this.time=0;this.bph=0;this.prevState=this.L.state;this.lastOut=null;this.prevOut=null;this.off=null;this.offT=0;
    this.blinkT=-1;this.nextBlink=1.5;this.blinkDouble=false;this.sacc={x:0,y:0};this.nextSacc=1;this.pupil={x:.4,y:0};
    this.recoil=[];this.tail=[new AngSpring({hz:1.6,zeta:this.T.tailZeta,len:6,rest:1.95}),new AngSpring({hz:2.1,zeta:this.T.tailZeta,len:5,rest:1.95})];
    this.flap=new AngSpring({hz:2.4,zeta:this.T.flapZeta,len:12,rest:0});this.anch={tail:null,tailV:{x:0,y:0},hip:null,hipV:{x:0,y:0}};
    this.stats={blinks:0,breaths:0};this.events=[];
  }
  // tư thế thô của V3 sau trộn theo chế độ chuyển tiếp
  basePose(dt){const L=this.L,p0=L.update(dt,{sun:.35});
    for(const e of L.events.splice(0))this.events.push(e);
    if(this.blend==='crossfade')return p0;
    const bt=L.blendT;L.blendT=1;const tgt=L.pose();
    if(this.blend==='cut'){L.blendT=bt;return tgt;}
    // quán tính: lúc đổi trạng thái, ghi độ lệch (vị trí + vận tốc) giữa đầu ra cũ và tư thế mới rồi tắt dần (lò xo tới hạn, ~0,3 s)
    const changed=L.state!==this.prevState||L.t<dt*1.5&&this.lastOut;
    if(changed&&this.lastOut){const t0=L.t;L.t=t0+1/240;const tg2=L.pose();L.t=t0;
      this.off={};for(const k of NUM){const x0=this.lastOut[k]-tgt[k],vOut=this.prevOut?(this.lastOut[k]-this.prevOut[k])/dt:0,vT=(tg2[k]-tgt[k])*240;this.off[k]=inertialPlan(x0,vOut-vT,INERTIAL_T);}this.offT=0;}
    L.blendT=bt;this.prevState=L.state;
    if(this.off){this.offT+=dt;let any=false;const o={...tgt};
      for(const k of NUM){const x=inertialize(this.off[k],this.offT);o[k]=tgt[k]+x;if(x!==0)any=true;}if(!any)this.off=null;return o;}
    return tgt;}
  step(dt){
    const L=this.L,T=this.T,on=this.on;this.time+=dt;
    let p={...this.basePose(dt)};this.prevOut=this.lastOut;this.lastOut={...p};
    const idleK=IDLE.has(L.state)?ss(0,.6,L.t)*(1-ss(L.dur-.5,L.dur,L.t)):0;
    // --- va chạm: xung lực có cản (không lặp, không rung) ---
    for(const e of this.events.splice(0))if(e.type==='impact'){this.recoil.push({t:0,k:e.heavy?1:.35});
      if(on.vai){this.flap.v+=(e.heavy?2.2:.7)*T.impulse;this.tail[0].v-=(e.heavy?3:1)*T.impulse;this.tail[1].v-=(e.heavy?2:.6)*T.impulse;}
      if(on.chop&&e.heavy&&this.blinkT<0)this.blinkT=0;}
    let rc=0;for(const r of this.recoil){r.t+=dt;const u=r.t/.07;rc+=r.k*u*Math.exp(1-u);}this.recoil=this.recoil.filter(r=>r.t<.6);
    if(on.phanLuc&&rc>0){p.s2-=rc*3.2*T.impulse;p.s1-=rc*1.2*T.impulse;p.py+=rc*1.1*T.impulse;}
    // --- chuyển trọng tâm: chỉ khi đứng chờ; dời hông chậm giữa hai chân, chân vẫn bám đất (IK của V3) ---
    if(on.trongTam&&idleK>0){const ph=Math.sin(this.time*TAU/T.shiftT);p.px+=T.shift*ph*idleK;p.py+=.5*Math.abs(ph)*idleK;p.tilt+=ph*2*idleK;}
    // --- thở: nhịp theo độ mỏi (3,6 s khi khỏe → 2,3 s khi mỏi); hít trước nhát nặng giữ từ V3 ---
    if(on.tho){const per=3.6-1.3*L.v.fatigue;const prev=this.bph;this.bph+=dt/per;if(Math.floor(this.bph)>Math.floor(prev))this.stats.breaths++;
      L.bclock=this.bph*3.6-dt; // pha của lò xo thở trong solve()
      p.shrug+=.12*T.breathAmp*Math.sin(this.bph*TAU);p.inhale*=T.breathAmp;}
    else{L.bclock=-dt;p.inhale=0;}
    if(!on.dau&&L.sp)L.sp.head.x=null; // tắt trễ đầu: đầu bám mục tiêu tức thì (như cổ máy)
    const S=solve(L,p,dt,{x0:1372,bandY:L.ctx.bandY,pos:L.v.pos});
    if(on.phanLuc&&rc>0&&L.sp)L.sp.head.v+=rc*.9*T.impulse*dt*60*.05; // gật đầu theo sau
    const sk=skeleton(S);
    // --- mắt ---
    const tip=S.tip,x0=1372,LOOK=[tip,{x:p.lookX,y:p.lookY},{x:tip.x-6,y:tip.y-70},{x:tip.x+4,y:tip.y+4},{x:x0+60,y:GROUND-20},{x:x0-40,y:GROUND-220},{x:x0-260,y:GROUND-70}];
    const Lk=LOOK[p.look|0]||tip,raw=clamp(Math.atan2(Lk.y-S.neck.y,Lk.x-S.neck.x)+p.tiltH*DEG,-1.4,1.1);
    let px=.4,py=0;
    if(on.mat){const d=wrap(raw-sk.headRot);
      if(this.time>=this.nextSacc){const a=T.saccadeAmp*(L.state==='langNghe'?1.6:1);this.sacc={x:(this.r()-.5)*2*a,y:(this.r()-.5)*a};this.nextSacc=this.time+T.saccadeEvery[0]+this.r()*(T.saccadeEvery[1]-T.saccadeEvery[0]);}
      const tx=clamp(.3+.55*Math.cos(d)+this.sacc.x,-.7,.95),ty=clamp(.9*Math.sin(d)+this.sacc.y+(L.state==='langNghe'?.25:0),-.45,.45);
      const k=1-Math.exp(-dt*45);this.pupil.x+=(tx-this.pupil.x)*k;this.pupil.y+=(ty-this.pupil.y)*k;px=this.pupil.x;py=this.pupil.y;
      // chớp kèm khi đảo mắt lớn (người thật hay chớp khi đổi điểm nhìn xa)
      if(on.chop&&Math.abs(tx-this.pupil.x)>.5&&this.blinkT<0&&this.time-(this.lastBlinkAt||0)>.8)this.blinkT=0;}
    // --- chớp mắt: khoảng ngẫu nhiên tất định; 15 % chớp đôi; khép 70 ms, giữ 30 ms, mở 120 ms ---
    let lid=0;
    if(on.chop){if(this.blinkT<0&&this.time>=this.nextBlink){this.blinkT=0;}
      if(this.blinkT>=0){const t=this.blinkT;lid=t<.07?t/.07:t<.1?1:t<.22?1-(t-.1)/.12:0;this.blinkT+=dt;
        if(this.blinkT>.22){this.blinkT=-1;this.stats.blinks++;this.lastBlinkAt=this.time;if(!this.blinkDouble&&this.r()<.15){this.blinkDouble=true;this.nextBlink=this.time+.12;}else{this.blinkDouble=false;this.nextBlink=this.time+T.blinkEvery[0]+this.r()*(T.blinkEvery[1]-T.blinkEvery[0]);}}}}
    // --- khăn và vạt áo ---
    const hr=sk.headRot,c=Math.cos(hr),s=Math.sin(hr),r=12,knot={x:S.head.x+c*(-r*1.05)-s*(-r*.35),y:S.head.y+s*(-r*1.05)+c*(-r*.35)};
    const acc=(key,pt)=>{const A=this.anch;if(!A[key]){A[key]={...pt};return {x:0,y:0};}const v={x:(pt.x-A[key].x)/dt,y:(pt.y-A[key].y)/dt},pv=A[key+'V'];const a={x:(v.x-pv.x)/dt,y:(v.y-pv.y)/dt};A[key]={...pt};A[key+'V']=v;return a;};
    const aT=acc('tail',knot),aH=acc('hip',S.hip);let tailA=[1.95+hr*.3,1.95+hr*.3],skirtAdd=0;
    if(on.vai){const a0=this.tail[0].step(dt,aT,hr*.3),a1=this.tail[1].step(dt,aT,hr*.3+(a0-this.tail[0].rest-hr*.3)*.6);tailA=[a0,a1];skirtAdd=this.flap.step(dt,aH);}
    const t1={x:knot.x+Math.cos(tailA[0])*5.5,y:knot.y+Math.sin(tailA[0])*5.5};
    // lớp phụ để vẽ (z: sau đầu = khăn, trên đầu = mắt)
    const eyeC={x:S.head.x+c*7.9-s*(-1.45),y:S.head.y+s*7.9+c*(-1.45)};
    const extra=[
      {z:4.95,spr:'tail',x:t1.x,y:t1.y,a:tailA[1]},{z:4.96,spr:'tail',x:knot.x,y:knot.y,a:tailA[0]},
      {z:5.1,spr:'eye',x:eyeC.x,y:eyeC.y,a:hr},
      {z:5.2,spr:'pupil',x:eyeC.x+c*px*1.05-s*py,y:eyeC.y+s*px*1.05+c*py,a:hr},
      {z:5.3,spr:'lid',x:eyeC.x+c*0-s*(-1.45),y:eyeC.y+s*0+c*(-1.45),a:hr,sy:clamp(.34+.66*lid,0,1)} // mí luôn hơi sụp: anh quen nheo vì mạt đá
    ];
    const hem={x:S.hip.x+Math.cos(sk.bones.pelvis.a+Math.PI+skirtAdd)*13,y:S.hip.y+Math.sin(sk.bones.pelvis.a+Math.PI+skirtAdd)*13};
    return {S,sk,p,extra,skirtAdd,lid,pupil:{x:px,y:py},track:{head:S.head,chest:S.chest,hand:S.nh,hem,tail:{x:t1.x+Math.cos(tailA[1])*7,y:t1.y+Math.sin(tailA[1])*7}},state:L.state,stateT:L.t};
  }
}

// Phép đo cho một cấu hình chạy `seconds` giây ở 60 hình/s.
// - Sống khi đứng chờ: tỷ lệ thời gian đứng chờ có ít nhất một điểm theo dõi chuyển động > 1,5 đơn vị/s (ngưỡng thấy được ở cỡ màn hình thường).
// - Rung: số lần đảo chiều vận tốc mỗi giây của khăn/vạt áo khi đứng chờ (dao động không tắt). > 1,5 lần/s = rung lắc.
// - Lặng sau va chạm: thời gian từ nhát nặng tới khi khăn và vạt áo dịu (< 0,6 rad/s liên tục 0,2 s).
// - Gia tốc đỉnh lúc chuyển trạng thái (tay cầm búa, đầu, hông) trong 0,35 s sau mỗi lần đổi — đo độ "giật" của chuyển tiếp.
export function runSecondary({on=ALL_ON,blend='crossfade',tune='vuaPhai',seconds=120,fps=60}={}){
  const X=new Life2({on,blend,tune}),dt=1/fps;let prev=null,prev2=null,imp=[],impWin=0,impMax=0,idleT=0,aliveT=0,flips=0,lastSign={},settle=[],pending=null,trans=[],lastState=null,transWin=0,transPeak=0,lastHem=null,lastTail=null;
  for(let f=0;f<seconds*fps;f++){const o=X.step(dt),t=f*dt;
    const idle=IDLE.has(o.state)&&o.stateT>.6;
    if(prev){const sp=k=>Math.hypot(o.track[k].x-prev.track[k].x,o.track[k].y-prev.track[k].y)/dt;
      if(idle){idleT+=dt;if(['head','chest','hand','hem','tail'].some(k=>sp(k)>1.5))aliveT+=dt;
        for(const k of ['hem','tail']){const vx=(o.track[k].x-prev.track[k].x)+(o.track[k].y-prev.track[k].y)*.3,sg=Math.sign(Math.round(vx*1e3));if(sg&&lastSign[k]&&sg!==lastSign[k]&&Math.abs(vx)/dt>.8)flips++;if(sg)lastSign[k]=sg;}}
      // lặng sau va chạm nặng
      const cloth=Math.max(Math.abs(X.flap.v),Math.abs(X.tail[0].v),Math.abs(X.tail[1].v));
      if(pending!==null){if(cloth<.6){pending.calm=(pending.calm||0)+dt;if(pending.calm>=.2){settle.push(t-.2-pending.t0);pending=null;}}else if(pending)pending.calm=0;}
      if(prev2&&transWin>0){const a=(k)=>Math.hypot(o.track[k].x-2*prev.track[k].x+prev2.track[k].x,o.track[k].y-2*prev.track[k].y+prev2.track[k].y)*fps*fps;transPeak=Math.max(transPeak,a('hand'),a('head'));transWin-=dt;if(transWin<=0)trans.push(transPeak);}}
    for(const e of X.L.log.slice(-1))if(e.s!==lastState){lastState=e.s;if(!['go'].includes(e.s)&&f>2){transWin=.35;transPeak=0;}}
    if(o.state==='go'&&X.recoil.some(r=>r.k===1&&r.t<=dt+1e-9)){pending={t0:t};impWin=.25;impMax=0;}
    if(impWin>0&&prev){impMax=Math.max(impMax,Math.hypot(o.track.head.x-prev.track.head.x,o.track.head.y-prev.track.head.y)/dt);impWin-=dt;if(impWin<=0)imp.push(impMax);}
    prev2=prev;prev=o;}
  const q=(a,p)=>{if(!a.length)return 0;const s=[...a].sort((x,y)=>x-y);return s[Math.min(s.length-1,Math.floor(p*s.length))];};
  return {seconds,idleSec:+idleT.toFixed(1),alivePct:+(100*aliveT/Math.max(idleT,1e-9)).toFixed(1),jitterFlipsPerSec:+(flips/Math.max(idleT,1e-9)).toFixed(2),
    settleSecMedian:+q(settle,.5).toFixed(2),settleSecMax:+(settle.length?Math.max(...settle):0).toFixed(2),heavyImpacts:settle.length,
    transitionPeakAccP50:Math.round(q(trans,.5)),transitionPeakAccP95:Math.round(q(trans,.95)),transitions:trans.length,
    headSpeedAfterHeavyImpact:+(imp.reduce((a,b)=>a+b,0)/Math.max(1,imp.length)).toFixed(1),blinksPerMin:+(X.stats.blinks/seconds*60).toFixed(1),breathsPerMin:+(X.stats.breaths/seconds*60).toFixed(1)};
}
