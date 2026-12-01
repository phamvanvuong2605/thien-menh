// MD1 · Khung xương Bạch Cốt Binh. Không phụ thuộc DOM.
// Thế giới: x (px nền), y (px nền / K), z (độ cao). Màn hình: (x, y*K - z*C).
// Cốt binh là tập "mảnh xương" (piece), mỗi mảnh có 2–3 điểm 3D. Tư thế sống,
// lắp ghép (Ngưng Cốt) và tan rã (Tán Cốt) đều chỉ thay đổi các điểm này, nên
// bộ vẽ dùng chung một đường cho mọi giai đoạn.

export const K=0.62, C=0.9;
export const project=p=>({x:p.x,y:p.y*K-p.z*C,d:p.y});

const v=(x=0,y=0,z=0)=>({x,y,z});
const add=(a,b)=>v(a.x+b.x,a.y+b.y,a.z+b.z);
const sub=(a,b)=>v(a.x-b.x,a.y-b.y,a.z-b.z);
const mul=(a,s)=>v(a.x*s,a.y*s,a.z*s);
const len=a=>Math.hypot(a.x,a.y,a.z);
const norm=a=>{const l=len(a)||1;return mul(a,1/l);};
const lerp3=(a,b,t)=>v(a.x+(b.x-a.x)*t,a.y+(b.y-a.y)*t,a.z+(b.z-a.z)*t);
const dot=(a,b)=>a.x*b.x+a.y*b.y+a.z*b.z;
const cross=(a,b)=>v(a.y*b.z-a.z*b.y,a.z*b.x-a.x*b.z,a.x*b.y-a.y*b.x);
export const vec={v,add,sub,mul,len,norm,lerp3,dot,cross};

const clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
const smooth=t=>{t=clamp(t,0,1);return t*t*(3-2*t);};
const easeOutBack=t=>{t=clamp(t,0,1);const c=1.9;return 1+(c+1)*(t-1)**3+c*(t-1)**2;};

// Kích thước (đơn vị thế giới, trước tỉ lệ s)
export const BONES={thigh:33,shin:33,upper:24,fore:23,hand:9,foot:10,torso:34,neck:11,skull:20,blade:50};

// IK hai đoạn. bend: hướng gối/khuỷu ưu tiên.
export function solveLimb(root,target,l1,l2,bend){
  let d=sub(target,root),dist=len(d);
  const reach=l1+l2-0.01;
  if(dist>reach){d=mul(norm(d),reach);dist=reach;target=add(root,d);}
  dist=Math.max(dist,Math.abs(l1-l2)+0.01);
  const dir=norm(d);
  const a=(l1*l1-l2*l2+dist*dist)/(2*dist);
  const h=Math.sqrt(Math.max(0,l1*l1-a*a));
  let n=sub(bend,mul(dir,dot(bend,dir)));
  if(len(n)<1e-4)n=v(0,0,1);
  n=norm(n);
  return {mid:add(add(root,mul(dir,a)),mul(n,h)),end:add(root,mul(dir,dist))};
}

// Khung thân từ vị trí gốc và góc hướng mặt
export function frame(theta){
  const f=v(Math.cos(theta),Math.sin(theta),0);
  const r=v(-f.y,f.x,0);
  return {f,r,u:v(0,0,1)};
}

// pose: {x,y,theta,s,crouch,lean,twist,feet:[{x,y,z}],hand:{L,R} (local offsets), head:{look,jaw}, breathe}
export function poseJoints(p){
  const s=p.s??1, {f,r,u}=frame(p.theta);
  const at=(lx,ly,lz)=>v(p.x+r.x*lx*s+f.x*ly*s,p.y+r.y*lx*s+f.y*ly*s,lz*s);
  const crouch=p.crouch??0.12, lean=p.lean??0.25, twist=p.twist??0;
  const pelvisZ=(64-crouch*16)+(p.bob??0);
  const pelvis=at(0,-2,pelvisZ);
  // trục thân nghiêng về trước, xoắn nhẹ theo đòn
  const tf=v(Math.cos(p.theta+twist),Math.sin(p.theta+twist),0), tr=v(-tf.y,tf.x,0);
  const torsoUp=norm(add(mul(u,Math.cos(lean)),mul(tf,Math.sin(lean))));
  const chest=add(pelvis,mul(torsoUp,BONES.torso*s*(1+(p.breathe??0)*0.015)));
  const headLean=lean*0.6+0.08+(p.head?.tilt??0);
  const neckDir=norm(add(mul(u,Math.cos(headLean)),mul(tf,Math.sin(headLean))));
  const neck=add(chest,mul(neckDir,BONES.neck*s));
  const hf=v(Math.cos(p.theta+(p.head?.look??0)),Math.sin(p.theta+(p.head?.look??0)),0), hr=v(-hf.y,hf.x,0);
  const headTop=add(neck,mul(norm(add(neckDir,mul(hf,0.12))),BONES.skull*s));
  const shoulderSpan=16.5*s;
  const shL=add(add(chest,mul(tr,-shoulderSpan)),mul(torsoUp,-3*s));
  const shR=add(add(chest,mul(tr,shoulderSpan)),mul(torsoUp,-3*s));
  const hipL=add(add(pelvis,mul(r,-8*s)),v(0,0,-3*s));
  const hipR=add(add(pelvis,mul(r,8*s)),v(0,0,-3*s));
  const feet=p.feet??[at(-9,2,0),at(9,2,0)];
  const legBend=add(mul(f,1),mul(u,0.1));
  const legL=solveLimb(hipL,add(feet[0],v(0,0,4*s)),BONES.thigh*s,BONES.shin*s,add(legBend,mul(r,-0.25)));
  const legR=solveLimb(hipR,add(feet[1],v(0,0,4*s)),BONES.thigh*s,BONES.shin*s,add(legBend,mul(r,0.25)));
  const toe=(ank,foot)=>add(ank,add(mul(f,BONES.foot*s),v(0,0,-3.5*s+(foot.z>0?-foot.z*0.15:0))));
  const handL=p.hand?.L??v(-20,12,62), handR=p.hand?.R??v(20,16,64);
  const tw=(o)=>v(p.x+tr.x*o.x*s+tf.x*o.y*s,p.y+tr.y*o.x*s+tf.y*o.y*s,o.z*s);
  const armBendL=add(add(mul(tf,-0.8),mul(tr,-0.7)),mul(u,-0.25));
  const armBendR=add(add(mul(tf,-0.8),mul(tr,0.7)),mul(u,-0.25));
  const armL=solveLimb(shL,tw(handL),BONES.upper*s,BONES.fore*s,armBendL);
  const armR=solveLimb(shR,tw(handR),BONES.upper*s,BONES.fore*s,armBendR);
  const fingerL=add(armL.end,mul(norm(add(sub(armL.end,armL.mid),mul(u,-0.4))),BONES.hand*s));
  const bladeDir=norm(p.blade??add(sub(armR.end,armR.mid),mul(tf,0.6)));
  const fingerR=add(armR.end,mul(bladeDir,4*s));
  const bladeTip=add(armR.end,mul(bladeDir,BONES.blade*s));
  return {pelvis,chest,neck,headTop,shL,shR,hipL,hipR,
    kneeL:legL.mid,ankL:legL.end,toeL:toe(legL.end,feet[0]),kneeR:legR.mid,ankR:legR.end,toeR:toe(legR.end,feet[1]),
    elL:armL.mid,wrL:armL.end,fgL:fingerL,elR:armR.mid,wrR:armR.end,fgR:fingerR,bladeTip,
    torsoUp,tr,tf,hr,hf,s,jaw:p.head?.jaw??0};
}

// Các mảnh xương. order: thứ tự lắp ghép (nhỏ = lắp trước)
export const PIECES=[
  {id:'footL',kind:'foot',pts:['ankL','toeL'],order:0},
  {id:'footR',kind:'foot',pts:['ankR','toeR'],order:0.3},
  {id:'tibL',kind:'long',pts:['kneeL','ankL'],w:[5.2,4.2],order:1},
  {id:'tibR',kind:'long',pts:['kneeR','ankR'],w:[5.2,4.2],order:1.3},
  {id:'femL',kind:'long',pts:['hipL','kneeL'],w:[6.2,5.4],order:2},
  {id:'femR',kind:'long',pts:['hipR','kneeR'],w:[6.2,5.4],order:2.3},
  {id:'pelvis',kind:'pelvis',pts:['pelvis','hipL','hipR'],order:3},
  {id:'spine',kind:'spine',pts:['pelvis','chest'],order:4},
  {id:'ribs',kind:'ribs',pts:['chest','pelvis','shR'],order:5},
  {id:'humL',kind:'long',pts:['shL','elL'],w:[5.4,4.4],order:6},
  {id:'humR',kind:'long',pts:['shR','elR'],w:[5.4,4.4],order:6.3},
  {id:'forL',kind:'fore',pts:['elL','wrL'],w:[3.6,3.2],order:7},
  {id:'forR',kind:'fore',pts:['elR','wrR'],w:[3.6,3.2],order:7.3},
  {id:'handL',kind:'hand',pts:['wrL','fgL'],order:8},
  {id:'handR',kind:'hand',pts:['wrR','fgR'],order:8.3},
  {id:'blade',kind:'blade',pts:['wrR','bladeTip'],order:9},
  {id:'neck',kind:'neck',pts:['chest','neck'],order:9.5},
  {id:'skull',kind:'skull',pts:['neck','headTop','chest'],order:11},
];
// Khớp nối giữa các mảnh để làm ragdoll: [mảnh A, điểm, mảnh B, điểm]
export const LINKS=[
  ['footL',0,'tibL',1],['footR',0,'tibR',1],['tibL',0,'femL',1],['tibR',0,'femR',1],
  ['femL',0,'pelvis',1],['femR',0,'pelvis',2],['pelvis',0,'spine',0],['spine',1,'ribs',0],['ribs',1,'pelvis',0],
  ['humL',0,'ribs',0],['humR',0,'ribs',2],['humL',1,'forL',0],['humR',1,'forR',0],
  ['forL',1,'handL',0],['forR',1,'handR',0],['handR',0,'blade',0],['neck',0,'ribs',0],['neck',1,'skull',0],
];

export function piecesFrom(j){
  return PIECES.map(def=>({id:def.id,kind:def.kind,w:def.w,order:def.order,pts:def.pts.map(k=>({...j[k]})),alpha:1}));
}

// ---------- Bước đi: đặt chân có trọng lượng ----------
export function createGait(x,y,theta,s=1){
  const {f,r}=frame(theta);
  const foot=side=>({x:x+r.x*side*9*s+f.x*2*s,y:y+r.y*side*9*s+f.y*2*s,z:0,from:null,to:null,t:1});
  return {feet:[foot(-1),foot(1)],phase:0,bob:0,swingIndex:-1};
}
// Cập nhật chân. speed: tốc độ thân. Chân chỉ nhấc khi chân kia đang chạm đất.
export function stepGait(g,x,y,theta,vx,vy,dt,s=1){
  const {f,r}=frame(theta);
  const speed=Math.hypot(vx,vy);
  const swingDur=clamp(0.34-speed*0.0012,0.2,0.34);
  const lead=clamp(speed*0.16,0,15)*s;
  const home=side=>({x:x+r.x*side*9*s+f.x*2*s+(vx/(speed||1))*lead,y:y+r.y*side*9*s+f.y*2*s+(vy/(speed||1))*lead});
  let landed=false;
  g.feet.forEach((ft,i)=>{
    if(ft.t<1){
      ft.t=Math.min(1,ft.t+dt/ft.dur);
      const e=smooth(ft.t);
      ft.x=ft.from.x+(ft.to.x-ft.from.x)*e;
      ft.y=ft.from.y+(ft.to.y-ft.from.y)*e;
      ft.z=Math.sin(Math.PI*ft.t)*(5+speed*0.05)*s;
      if(ft.t>=1){ft.z=0;landed=true;}
    }
  });
  if(g.feet.every(ft=>ft.t>=1)){
    let worst=-1,far=0;
    g.feet.forEach((ft,i)=>{const h=home(i?1:-1),d=Math.hypot(ft.x-h.x,ft.y-h.y);if(d>far){far=d;worst=i;}});
    const threshold=(speed>4?7:4.5)*s;
    if(worst>=0&&far>threshold&&(worst!==g.swingIndex||speed>4||far>threshold*1.6)){
      const ft=g.feet[worst],h=home(worst?1:-1);
      ft.from={x:ft.x,y:ft.y};ft.to={x:h.x+vx*swingDur*0.5,y:h.y+vy*swingDur*0.5};ft.t=0;ft.dur=swingDur;g.swingIndex=worst;
    }
  }
  // thân nhún: thấp khi hai chân xa nhau, nâng khi chân đang bước qua
  const sep=Math.hypot(g.feet[0].x-g.feet[1].x,g.feet[0].y-g.feet[1].y)/s;
  const target=-clamp((sep-18)*0.22,0,4)+g.feet.reduce((a,ft)=>a+ft.z,0)*0.12/s;
  g.bob+=(target-g.bob)*Math.min(1,dt*14);
  return landed;
}

// ---------- Lắp ghép (Khởi Cốt / Ngưng Cốt) ----------
export const SUMMON={gather:0.6,erupt:0.45,converge:0.4,stagger:0.065,ignite:0.16,total:2.55};
const hash=n=>{const x=Math.sin(n*127.1+311.7)*43758.5453;return x-Math.floor(x);};

export function assemblyPlan(center,seed=1){
  return PIECES.map((def,i)=>{
    const a=hash(seed*31+i*7)*Math.PI*2, rad=10+hash(seed*17+i*3)*26;
    const fa=a+0.6+hash(seed+i)*0.8, frad=16+hash(seed*5+i*11)*30;
    return {id:def.id,
      start:v(center.x+Math.cos(a)*rad,center.y+Math.sin(a)*rad,-28-hash(i+seed)*10),
      float:v(center.x+Math.cos(fa)*frad,center.y+Math.sin(fa)*frad,24+hash(seed*3+i*13)*60),
      spin:v((hash(i*3+seed)-0.5)*9,(hash(i*5+seed)-0.5)*9,(hash(i*7+seed)-0.5)*12),
      eruptAt:SUMMON.gather+def.order*0.028+hash(i*19+seed)*0.06,
      convergeAt:SUMMON.gather+SUMMON.erupt+def.order*SUMMON.stagger};
  });
}
// Xoay một điểm quanh tâm bằng ba góc (đủ cho mảnh xương bay xoáy)
function spinAround(p,c,ang){
  let x=p.x-c.x,y=p.y-c.y,z=p.z-c.z,t;
  const [ax,ay,az]=[ang.x,ang.y,ang.z];
  t=y*Math.cos(ax)-z*Math.sin(ax);z=y*Math.sin(ax)+z*Math.cos(ax);y=t;
  t=x*Math.cos(ay)+z*Math.sin(ay);z=-x*Math.sin(ay)+z*Math.cos(ay);x=t;
  t=x*Math.cos(az)-y*Math.sin(az);y=x*Math.sin(az)+y*Math.cos(az);x=t;
  return v(c.x+x,c.y+y,c.z+z);
}
// Trả về mảnh xương ở thời điểm age, cùng sự kiện (mảnh vừa trồi, vừa khớp)
export function assembledPieces(target,plan,age){
  return target.map((pc,i)=>{
    const pl=plan[i];
    const n=pc.pts.length;
    const cen=pc.pts.reduce((a,p)=>add(a,mul(p,1/n)),v());
    const te=(age-pl.eruptAt)/SUMMON.erupt, tc=(age-pl.convergeAt)/SUMMON.converge;
    let pos,spinAmt,alpha=1,stage;
    if(te<0){pos=pl.start;spinAmt=1;stage='buried';alpha=0;}
    else if(tc<0){const e=1-(1-clamp(te,0,1))**3;pos=lerp3(pl.start,pl.float,e);
      pos=add(pos,v(0,0,Math.sin(age*3+i)*2*clamp(te-1,0,1)));spinAmt=1;stage='erupt';alpha=clamp((pos.z+10)/10,0,1);}
    else {const e=easeOutBack(tc);pos=lerp3(pl.float,cen,e);spinAmt=clamp(1-smooth(tc*1.15),0,1);stage=tc>=1?'set':'converge';}
    const ang=mul(pl.spin,spinAmt*(1+age*0.6));
    const pts=pc.pts.map(p=>spinAround(add(pos,sub(p,cen)),pos,ang));
    return {...pc,pts,alpha,stage,te,tc};
  });
}

// ---------- Tán Cốt: ragdoll Verlet ----------
// prev: mảnh xương ở khung trước (để giữ quán tính). impulse: lực đánh văng.
export function createRagdoll(pieces,prev,dt,impulse=v(),seed=1){
  const parts=pieces.map((pc,i)=>{
    const pp=prev?.[i];
    const pts=pc.pts.map((p,k)=>{
      const old=pp?pp.pts[k]:p;
      let vel=mul(sub(p,old),1/dt);
      vel=add(vel,add(impulse,v((hash(i*9+k+seed)-0.5)*30,(hash(i*13+k+seed)-0.5)*30,hash(i+k*3+seed)*25)));
      return {p:{...p},o:sub(p,mul(vel,dt))};
    });
    const rigid=[];
    for(let a=0;a<pts.length;a++)for(let b=a+1;b<pts.length;b++)rigid.push([a,b,len(sub(pts[a].p,pts[b].p))]);
    return {id:pc.id,kind:pc.kind,w:pc.w,order:pc.order,pts,rigid,alpha:1,roll:0,rest:0};
  });
  const index=Object.fromEntries(parts.map((p,i)=>[p.id,i]));
  const links=LINKS.map(([a,ia,b,ib],k)=>({a:index[a],ia,b:index[b],ib,
    rest:len(sub(parts[index[a]].pts[ia].p,parts[index[b]].pts[ib].p)),
    // khớp chân giữ lâu (sụp như rối đứt dây), tay và sọ rời sớm
    breakAt:0.32+hash(k*7+seed)*0.55+(a.startsWith('foot')||a.startsWith('tib')?0.35:0)+(b==='skull'?-0.1:0),alive:true}));
  return {parts,links,age:0,settled:false};
}
const GRAV=720;
export function stepRagdoll(rd,dt){
  rd.age+=dt;
  const radius=pc=>pc.kind==='skull'?7:pc.kind==='ribs'?6:pc.kind==='pelvis'?4:2.2;
  for(const pc of rd.parts)for(const q of pc.pts){
    const vel=sub(q.p,q.o);
    const grounded=q.p.z<=radius(pc)+0.5;
    const damp=grounded?0.86:0.995;
    q.o={...q.p};
    q.p=add(q.p,v(vel.x*damp,vel.y*damp,vel.z*0.995-GRAV*dt*dt));
  }
  for(const l of rd.links)if(l.alive&&rd.age>l.breakAt)l.alive=false;
  for(let it=0;it<6;it++){
    for(const pc of rd.parts)for(const [a,b,rest] of pc.rigid){
      const A=pc.pts[a].p,B=pc.pts[b].p,d=sub(B,A),l=len(d)||1e-6,k=(l-rest)/l*0.5;
      pc.pts[a].p=add(A,mul(d,k));pc.pts[b].p=sub(B,mul(d,k));
    }
    for(const lk of rd.links){if(!lk.alive)continue;
      const P=rd.parts[lk.a].pts[lk.ia],Q=rd.parts[lk.b].pts[lk.ib];
      const d=sub(Q.p,P.p),l=len(d)||1e-6,m=mul(d,(l-lk.rest)/l*0.5);P.p=add(P.p,m);Q.p=sub(Q.p,m);}
    for(const pc of rd.parts){const r=radius(pc);for(const q of pc.pts)if(q.p.z<r){
      const vz=q.p.z-q.o.z;q.p.z=r;if(vz<-1.2)q.o.z=r+vz*0.32;}}
  }
  let energy=0;
  for(const pc of rd.parts){
    const c0=pc.pts[0].p;
    const vel=sub(c0,pc.pts[0].o);
    energy+=len(vel)/dt;
    if(pc.kind==='skull')pc.roll+=(vel.x+vel.y)*0.09;
  }
  rd.energy=energy/rd.parts.length;
  if(rd.age>1.6&&rd.energy<6)rd.settled=true;
  return rd;
}
export function ragdollPieces(rd){
  return rd.parts.map(pc=>({id:pc.id,kind:pc.kind,w:pc.w,order:pc.order,pts:pc.pts.map(q=>({...q.p})),alpha:pc.alpha,roll:pc.roll}));
}
export {clamp,smooth,easeOutBack,hash};
