// Cô Ảnh: khung xương 2D trong mặt phẳng (u sang phía mặt, v lên cao), từng chiếc lông gắn vào xương.
// Cùng một hàm vẽ thân và bóng; bóng chỉ khác ở chỗ được hỏi tư thế tại thời điểm sớm hơn (xem heronPose).
import {cells} from './atlas-cells.js';
const clamp=(n,a=0,b=1)=>Math.max(a,Math.min(b,n)),lerp=(a,b,t)=>a+(b-a)*t,smooth=(a,b,x)=>{const t=clamp((x-a)/(b-a));return t*t*(3-2*t);};
const mix=(a,b,t)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t,a[2]+(b[2]-a[2])*t];
const rnd=(i,k=0)=>{const s=Math.sin(i*127.1+k*311.7+13.7)*43758.5453;return s-Math.floor(s);};
const ASH=[.80,.86,.89],PALE=[.97,1.0,1.0],SLATE=[.30,.38,.45],INK=[.045,.055,.075],DUSK=[.17,.22,.28];

const HIP=198;
const NEUTRAL={coil:0,reach:0,tu:0,tv:0,near:0,far:0,lift:1,lean:0,sink:0,lid:0,bow:0,gaze:0,ruffle:0,flung:0,look:0};

function strike(x,wind,fast,hold=.10){ // hold: bóng giữ mỏ ở chỗ đã chốt cho tới gần lúc hình thật tới
  // x: giây so với lúc chạm; fast: thân chỉ hé ra ở 0,13 giây cuối
  const from=fast?-.14:-wind,coil=smooth(from,fast?-.06:-.12,x)*(1-smooth(-.06,-.01,x));
  const reach=x<-.075?0:x<0?Math.pow((x+.075)/.075,2.2):x<hold?1:1-smooth(hold,hold+(fast?.42:.20),x);
  return {coil,reach};
}
// lead=0: thân. lead>0: bóng. Trả về tư thế cùng điểm mổ (tọa độ mặt đầm) nếu có.
export function heronPose(w,shadow,time){
  const he=w.heron,p={...NEUTRAL,aim:null},t=w.t,a=he.act;
  p.look=he.look;p.near=he.phase>1&&!he.scene?.placed?.13:0;p.far=p.near*.8;
  if(a){
    for(let i=0;i<a.hits.length;i++){
      const hit=a.hits[i],next=a.hits[i+1],at=shadow?hit.ref:hit.at,x=t-at,sudden=a.sudden;
      if(a.kind==='sweep'||a.kind==='flick'){
        const fast=!shadow,open=smooth(fast?-.16:-hit.wind,fast?-.03:-.12,x)*(1-smooth(.16,.62,x)),throwing=smooth(-.10,.05,x);
        const size=a.kind==='flick'?.62:1;
        p.near=Math.max(p.near,open*size);p.swing=open>0?lerp(-.55,.75,throwing)*size:0;p.lean+=open*.10*(throwing-.3);p.ruffle+=open*.5;
      }else{
        const s=strike(x,Math.min(hit.wind,i?.30:9),!shadow||sudden,shadow&&!sudden?Math.max(.06,Math.min(a.lead-.16,next?next.ref-hit.ref-.30:9)):.10);
        if(s.coil>p.coil)p.coil=s.coil;
        if(s.reach>p.reach){p.reach=s.reach;p.aim=hit.locked?hit:{x:a.thread?.x??w.hero.x,z:a.thread?.z??w.hero.z};}
        else if(!p.aim)p.aim=hit.locked?hit:{x:a.thread?.x??w.hero.x,z:a.thread?.z??w.hero.z};
      }
    }
  }
  if(he.deflect&&t-he.deflect.at<1.25){const x=t-he.deflect.at,k=smooth(0,.06,x)*(1-smooth(he.deflect.last?.85:.16,he.deflect.last?1.2:.40,x));p.flung=k;p.reach*=1-smooth(0,.05,x);p.near=Math.max(p.near,k*.30);p.far=Math.max(p.far,k*.38);p.ruffle+=k;p.shake=k*Math.sin(x*34)*(1-x*.7);}
  else if(t<he.openUntil){const k=smooth(he.openUntil-1,he.openUntil-.85,t)*(1-smooth(he.openUntil-.2,he.openUntil,t));p.flung=k*.8;p.near=Math.max(p.near,k*.2);}
  if(t-he.struck<.5)p.ruffle+=(1-(t-he.struck)/.5)*.7;
  if(he.hush){const x=t-he.hush.start,k=smooth(.1,.9,x)*(1-smooth(he.hush.end-.25,he.hush.end,t));p.bow=k;p.lid=smooth(shadow?.0:.35,shadow?.35:.75,x)*(1-smooth(he.hush.end-.25,he.hush.end,t));}
  if(he.gazeAt&&t-he.gazeAt<2.6){const x=t-he.gazeAt,k=smooth(.1,.9,x)*(1-smooth(1.7,2.6,x));p.near=Math.max(p.near,k*.78);p.far=Math.max(p.far,k*.78);p.gaze=k;p.ruffle+=k*.6;p.swing=.3*k;}
  const s=he.scene;
  if(s?.id==='plant'){
    const slip=smooth(s.slip,s.slip+.35,t),down=smooth(s.foot-.32,s.foot,t),rest=smooth(s.foot+.7,s.foot+3.4,t);
    p.near=Math.max(p.near,slip*(1-rest));p.far=Math.max(p.far,slip*(1-rest));p.swing=slip*(1-rest)*(.35+.25*Math.sin(t*5.2)*(1-down));
    p.sink=16*slip*(1-down);p.lean=-.13*slip*(1-down);p.lift=1-down;p.ruffle+=slip*(1-rest);p.gaze=Math.max(slip*(1-rest),0);p.look=1;p.bow=rest*.42*(1-smooth(s.vast-.6,s.vast+.8,t));p.up=smooth(s.vast-.3,s.vast+1.2,t)*(1-smooth(s.end-2,s.end,t));
  }else if(he.lift){p.lift=smooth(0,1.6,t-he.lift);}
  if(s?.id==='cung'){p.bow=.25*smooth(s.start,s.start+2,t)*(1-smooth(s.vast-.6,s.vast+.8,t));p.up=Number.isFinite(s.vast)?smooth(s.vast-.3,s.vast+1.2,t)*(1-smooth(s.end-2,s.end,t)):0;}
  p.breath=Math.sin(time*1.05)*.5+.5;p.sway=Math.sin(time*.43)*.6+Math.sin(time*.71+2)*.4;
  return p;
}

// Lưới lông thân: tính một lần
const BODY=[];
for(let row=0;row<17;row++)for(let j=0;j<11;j++){
  const p=-.98+row/16*1.92,q=(j+(row%2)*.5)/10.5*2-1,i=BODY.length;
  BODY.push({p:p+(rnd(i)-.5)*.05,q:clamp(q+(rnd(i,1)-.5)*.06,-1,1),len:38+rnd(i,2)*13,wide:24+rnd(i,3)*7,rot:(rnd(i,4)-.5)*.22,shade:.90+rnd(i,5)*.2,kind:rnd(i,6)<.5?'contourA':'contourB',seed:i});
}
BODY.sort((a,b)=>a.p-b.p);
const NECK=[];
for(let s=0;s<34;s++)for(let j=0;j<5;j++){const i=NECK.length+900;NECK.push({s:s/33,q:(j-2)/2.1+(s%2-.5)*.22,shade:.9+rnd(i)*.2,len:.9+rnd(i,1)*.4,seed:i});}

export function drawHeron(batch,tex,pose,{x,y,scale,side,mirror=1,time,tint=[1,1,1],light=1,alpha=1,aim=null}){
  // mirror=1 vẽ thân, -1 vẽ bóng lật xuống nước
  const p=pose,T=(u,v)=>[x+u*side*scale,y-v*scale*mirror],rad=Math.PI/180;
  const lit=(c,k)=>[c[0]*k*tint[0]*light,c[1]*k*tint[1]*light,c[2]*k*tint[2]*light];
  const feather=(name,u,v,ang,len,wide,ca,cb,al=1)=>{
    const c=Math.cos(ang),s=Math.sin(ang),nx=-s*wide/2,ny=c*wide/2,ex=u+c*len,ey=v+s*len;
    const A=T(u+nx,v+ny),B=T(ex+nx,ey+ny),C=T(ex-nx,ey-ny),D=T(u-nx,v-ny);
    batch.quad(tex,cells[name],A[0],A[1],B[0],B[1],C[0],C[1],D[0],D[1],ca,cb,al*alpha);
  };
  const wind=(seed,k=1)=>Math.sin(time*1.7+seed*.37)*.035*k+Math.sin(time*7+seed*1.3)*.075*k*p.ruffle;
  const lean=p.lean+p.reach*.10+p.sway*.006-p.flung*.10+(p.shake||0)*.03,cl=Math.cos(lean),sl=Math.sin(lean),hipV=HIP-p.sink-p.reach*10;
  // xoay quanh hông
  const L=(u,v)=>{const a=u,b=v-HIP;return [a*cl+b*sl+p.sway*1.2,hipV-a*sl+b*cl];};
  const axis=22*rad-lean;
  const BC=L(-14,HIP+31),bx=Math.cos(axis),by=Math.sin(axis),puff=1+p.breath*.018+p.ruffle*.05;
  const body=(a,q)=>{const half=Math.pow(Math.max(0,1-a*a),.42)*(a>0?1:.90+a*.12)*40*puff;return [BC[0]+bx*a*90-by*q*half,BC[1]+by*a*90+bx*q*half];};
  // ————— cánh —————
  function wing(open,far){
    const o=clamp(open),dir=far?-1:1,sw=(p.swing||0)*o;
    const S=body(.42,far?.62:.40);
    const E=[lerp(S[0]-66,S[0]-34*dir+(far?-30:10),o),lerp(S[1]-34,S[1]+66,o)];
    const W=[lerp(S[0]+4,S[0]+(far?-128:92)+sw*70,o),lerp(S[1]-27,S[1]+142-Math.abs(sw)*46,o)];
    const H=[lerp(S[0]-66,W[0]+(far?-112:128)+sw*60,o),lerp(S[1]-50,W[1]+104-Math.max(0,sw)*190,o)];
    const back=190*rad-lean,shade=far?.52:1,dark=mix(INK,DUSK,.15);
    const raw=Math.atan2(H[1]-W[1],H[0]-W[0]),handAng=far&&raw<0?raw+360*rad:raw;
    const near0=handAng<120*rad?handAng+360*rad:handAng;
    const set=[];
    // thứ cấp: từ khuỷu ra cổ tay
    for(let i=0;i<13;i++){const k=i/12,bu=lerp(E[0],W[0],k),bv=lerp(E[1],W[1],k),spread=far?(lerp(212,196,k)*rad):(lerp(236,292,k)*rad);
      set.push([bu,bv,lerp(back+(k-.5)*.10,spread+sw*.5,o)+wind(i,.8),lerp(108,154,o)*(1-.06*k),lerp(23,33,o),'secondary',i]);}
    // sơ cấp: xòe từ cổ tay ra đầu cánh
    for(let i=0;i<11;i++){const k=i/10,bu=lerp(W[0],H[0],k*.92),bv=lerp(W[1],H[1],k*.92),fan=far?lerp(handAng+66*rad,handAng+6*rad,k):lerp(near0-74*rad,near0-4*rad,k);
      set.push([bu,bv,lerp(back-.06+k*.12,fan,o)+wind(i+40,1.2)*(1+k),lerp(126-k*10,212-Math.abs(k-.6)*46,o),lerp(18,27,o),'primary',i+40]);}
    const flight=o>.04?set:set.slice(0,13).concat(set.slice(13).slice(0,8));
    for(const [u,v,ang,len,wide,name,seed] of flight){
      const primary=name==='primary',base=mix(SLATE,DUSK,primary?.75:.35),k=(.72+rnd(seed)*.22)*shade;
      feather(name,u,v,ang,len,wide,lit(mix(base,ASH,.16),k),lit(dark,primary?.9*shade:1.35*shade));
    }
    // lông phủ: ba hàng
    for(let r=0;r<3;r++)for(let i=0;i<15;i++){
      const k=i/14,seg=k<.55?[E,W,k/.55]:[W,H,(k-.55)/.45*.8],bu=lerp(seg[0][0],seg[1][0],seg[2]),bv=lerp(seg[0][1],seg[1][1],seg[2]);
      const spread=far?lerp(214,handAng/rad+34,k)*rad:lerp(238,near0/rad-38,k)*rad;
      const ang=lerp(back+(k-.4)*.12,spread,o)+wind(i+r*20,.7),len=lerp(62,94,o)*(1-r*.23),c=mix(SLATE,ASH,.12+r*.20);
      feather('covert',bu+Math.cos(ang)*(-r*3),bv+(r*lerp(9,3,o)),ang,len,lerp(26,30,o),lit(mix(c,PALE,.10),(.78+rnd(i,r)*.24)*shade),lit(mix(c,DUSK,.45),(.80+rnd(i,r)*.2)*shade));
    }
  }
  // ————— chân —————
  const hip=L(2,HIP+2),tone=lit([.92,.98,1],1.02);
  const limb=(a,b,wa,wb,name='shin',c1=tone,c2=tone)=>{const d=Math.atan2(b[1]-a[1],b[0]-a[0]),nx=-Math.sin(d),ny=Math.cos(d),A=T(a[0]+nx*wa/2,a[1]+ny*wa/2),B=T(b[0]+nx*wb/2,b[1]+ny*wb/2),C=T(b[0]-nx*wb/2,b[1]-ny*wb/2),D=T(a[0]-nx*wa/2,a[1]-ny*wa/2);
    batch.quad(tex,cells[name],A[0],A[1],B[0],B[1],C[0],C[1],D[0],D[1],c1,c2,alpha);};
  const footAt=(u,v,rot,sz,al=1)=>{const [fx,fy]=T(u,v);batch.sprite(tex,cells.foot,fx,fy,sz*scale,sz*.38*scale*mirror,{ax:.353,ay:.2,rot:rot*side*mirror,flip:side<0,color:tone,alpha:alpha*al});};
  const far=()=>{ // chân co: gập dưới bụng; khi đặt xuống thì duỗi ra trước
    const k=p.lift,hp=L(12,HIP),foot=[lerp(58,-4,k),lerp(-3,142,k)+Math.sin((1-k)*Math.PI)*22],knee=[lerp(44,52,k),lerp(102,138,k)+Math.sin((1-k)*Math.PI)*14];
    limb(hp,knee,16,9);limb(knee,foot,9,7.5);const j=T(...knee);batch.sprite(tex,cells.joint,j[0],j[1],15*scale,14*scale,{color:tone,alpha});
    if(k>.25)footAt(foot[0],foot[1],1.15*k,46,1);else footAt(foot[0],foot[1]+3,1.15*k,60,.9);
  };
  const stand=()=>{const knee=[hip[0]*.4-11,102-p.sink*.6+(p.shake||0)*2],foot=[(p.shake||0)*2.6,2];
    limb(hip,knee,19,10);limb(knee,foot,10,9);const j=T(...knee);batch.sprite(tex,cells.joint,j[0],j[1],17*scale,16*scale,{color:tone,alpha});if(mirror>0)footAt(0,3,0,62,.9);};
  // ————— cổ và đầu —————
  const N0=body(.80,.42),reach=p.reach,coil=p.coil;
  let P1=[N0[0]+78,N0[1]+30],P2=[N0[0]-66+p.sway*2,N0[1]+82],H=[N0[0]+20+p.sway*3,N0[1]+(140+p.breath*2)],ha=-7*rad;
  const blend=(k,a,b,c,ang)=>{P1=[lerp(P1[0],a[0],k),lerp(P1[1],a[1],k)];P2=[lerp(P2[0],b[0],k),lerp(P2[1],b[1],k)];H=[lerp(H[0],c[0],k),lerp(H[1],c[1],k)];ha=lerp(ha,ang,k);};
  if(p.look)blend(p.look*.92,[N0[0]+84,N0[1]+14],[N0[0]-46,N0[1]+72],[N0[0]+50,N0[1]+84],-46*rad); // cúi nhìn người dưới chân
  if(p.bow)blend(p.bow,[N0[0]+66,N0[1]+30],[N0[0]+92,N0[1]-16],[N0[0]+62,N0[1]-96],-74*rad);
  if(p.up)blend(p.up,[N0[0]+44,N0[1]+36],[N0[0]-20,N0[1]+96],[N0[0]+12,N0[1]+164],42*rad);
  if(p.gaze)blend(p.gaze,[N0[0]+72,N0[1]+20],[N0[0]-34,N0[1]+84],[N0[0]+48,N0[1]+128],-16*rad);
  if(coil)blend(coil,[N0[0]+66,N0[1]-4],[N0[0]-44,N0[1]+30],[N0[0]+14,N0[1]+62],-34*rad);
  if(reach&&aim){
    const [tu,tv]=aim,d=Math.atan2(tv-(N0[1]),tu-N0[0]),bill=110,E=[tu-Math.cos(d)*bill,tv-Math.sin(d)*bill];
    blend(reach,[lerp(N0[0],E[0],.36),lerp(N0[1],E[1],.36)+16],[lerp(N0[0],E[0],.72),lerp(N0[1],E[1],.72)+9],E,d);
  }
  if(p.flung)blend(p.flung,[N0[0]+70,N0[1]+20],[N0[0]+104,N0[1]+34+(p.shake||0)*8],[N0[0]+118+(p.shake||0)*6,N0[1]-22],-58*rad);
  const bez=s=>{const i=1-s;return [i*i*i*N0[0]+3*i*i*s*P1[0]+3*i*s*s*P2[0]+s*s*s*H[0],i*i*i*N0[1]+3*i*i*s*P1[1]+3*i*s*s*P2[1]+s*s*s*H[1]];};
  // ————— thứ tự vẽ —————
  if(p.far>.03)wing(p.far,true);
  far();stand();
  for(let i=0;i<7;i++){const b=body(-.96+i*.02,-.35+i*.12);feather('secondary',b[0]+18,b[1],(196+i*2.2)*rad-lean+wind(i+70),74,22,lit(SLATE,.7),lit(INK,1.4));} // đuôi
  for(let i=0;i<9;i++){const b=L(-10+i*3.4,HIP+5-(i%3)*7);feather('contourB',b[0],b[1],(262+i*3)*rad+wind(i+90),44,25,lit(ASH,.70),lit(ASH,.50));} // lông đùi
  for(const f of BODY){
    const [u,v]=body(f.p,f.q),top=smooth(-.55,.75,f.q),back=mix(ASH,SLATE,top*.86),rim=smooth(.45,1,f.q)*.55+smooth(.3,1,f.p)*.25;
    const k=(.50+.42*smooth(-1,.65,f.q)+rim*.5)*f.shade,ang=(192-f.q*8+f.p*-12)*rad-lean+f.rot+wind(f.seed,.8);
    feather(f.kind,u+15,v+1,ang,f.len*(1+p.ruffle*.12),f.wide,lit(mix(back,PALE,.25+rim*.4),k),lit(back,k*.80));
  }
  if(p.near<=.03)wing(0,false);
  for(let i=0;i<13;i++){const b=body(-.10+(i%5)*.14,.62-(i/13)*.52);feather('plume',b[0]+20,b[1]+4,(194+i*1.5)*rad-lean+wind(i+120,1.5),118+rnd(i,9)*52,15,lit(PALE,.74),lit(ASH,.62),.82);} // lông mao lưng
  if(p.near>.03)wing(p.near,false);
  for(const f of NECK){
    const [cu,cv]=bez(f.s),[nu,nv]=bez(Math.min(1,f.s+.02)),d=Math.atan2(nv-cv,nu-cu),half=lerp(23,7.6,Math.pow(f.s,.55))*(1-reach*.22);
    const nx=-Math.sin(d),ny=Math.cos(d),u=cu+nx*f.q*half,v=cv+ny*f.q*half,front=f.q<-.25;
    const streak=front&&Math.abs(f.q)<.75&&(Math.floor(f.s*33)%3===0)&&f.s<.86&&f.s>.1;
    const k=(.60+.36*smooth(-1,.9,f.q)+(f.q>.6?.16:0))*f.shade,c=streak?mix(INK,SLATE,.25):mix(PALE,ASH,.4+.4*(1-f.s));
    const len=lerp(32,15,f.s)*f.len*(1+p.ruffle*.25);
    feather(f.seed%2?'contourA':'contourB',u+Math.cos(d)*len*.45,v+Math.sin(d)*len*.45,d+Math.PI+f.q*.24+wind(f.seed,.6),len,half*lerp(.98,1.2,f.s),lit(c,k),lit(c,k*.84));
  }
  for(let i=0;i<12;i++){const s=.02+i*.018,[u,v]=bez(s);feather('plume',u+8,v-14,(268+i*2.4-reach*24)*rad+wind(i+150,1.8),72+rnd(i,3)*44,12,lit(PALE,.76),lit(ASH,.62),.8);} // lông mao ngực
  // đầu
  const c=Math.cos(ha),s=Math.sin(ha),hs=.181,place=(px,py)=>{const a=(px-62)*hs,b=(128-py)*hs;return [H[0]+a*c-b*s,H[1]+a*s+b*c];};
  for(let i=0;i<3;i++){const b=place(44,96+i*5);feather('plume',b[0],b[1],ha+(180+7+i*5)*rad+wind(i+170,2.4),92-i*15,9,lit(INK,1.6),lit(INK,1.1));}
  const q=[place(0,0),place(660,0),place(660,230),place(0,230)].map(([u,v])=>T(u,v)),hc=lit(PALE,.98);
  batch.quad(tex,cells.head,q[0][0],q[0][1],q[1][0],q[1][1],q[2][0],q[2][1],q[3][0],q[3][1],hc,lit(PALE,.86),alpha);
  if(p.lid>.02){const e=[place(138,80),place(196,80),place(196,80+50*p.lid),place(138,80+50*p.lid)].map(([u,v])=>T(u,v));batch.quad(tex,cells.eyelid,e[0][0],e[0][1],e[1][0],e[1][1],e[2][0],e[2][1],e[3][0],e[3][1],hc,hc,alpha);}
  return {head:T(...H),eye:T(...place(166,103)),bill:T(...place(630,129)),reach:aim?reach:0,aim:aim?T(...aim):null};
}
