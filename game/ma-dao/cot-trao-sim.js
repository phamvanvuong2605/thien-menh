// MD2b.2 · Linh Cốt Ma Trảo — logic thuần, chỉ dùng bộ nhớ, bước cố định.
// Kế thừa cách làm của Cốt Binh F1: cùng cấu kiện xuyên suốt, tư thế theo nhịp, điểm tựa, quán tính và phân rã.
// Hai đại trảo chéo trước–sau. Mỗi trảo là chuỗi 3 điểm: GỐC (cắm đất, cố định) → KHỚP → MŨI.
//  - Mũi bám theo tư thế từng nhịp bằng lò xo có quán tính (vươt quá đích, dội lại), khớp dựng bằng IK hai đoạn (solveLimb của F1).
//  - Bắt bằng TIẾP XÚC THẬT: đoạn móng (khớp → mũi) phải quẹt vào thân sói (khối trụ theo hướng mặt và độ cao nhảy).
//    Hai móng cùng chạm → khóa (kìm). Một móng chạm → quẹt trượt (sát thương nhẹ, sói chậm và giật lùi), không khóa.
//  - Khi giữ: mũi móc vào điểm bám trên lưng sói, sói vùng vẫy (có Cốt Ấn thì yếu dần), trảo căng theo; mỗi nhịp siết
//    mũi ấn xuống và dội lại (phản lực). Sói luôn sát đất.
//  - Thả: điểm bám rời, trảo đổ theo quán tính (Verlet như Tán Cốt), gãy khỏi gốc rồi chìm.
// Pha logic giữ tên cũ (tremor → rise → close → hold|miss → release) để renderer đối chiếu MD2b/MD2b.1 vẫn đọc được.
// Cốt Ấn KHÔNG bị tiêu; ấn được giữ nguyên thời gian trong lúc nắm (để Bạo Cốt kích sau này).
import {K,clamp,solveLimb,vec} from './bone-rig.js';
import {TUNING,inside} from './md1-sim.js';
import {getStatus} from './cot-thu-sim.js';

const {v,add,sub,mul,len,norm}=vec;
const dist=(a,b)=>Math.hypot(a.x-b.x,(a.y-b.y)*K);
const alive=w=>w.state!=='dead'&&w.appear>=1;
// Hệ đo mặt đất: X = x, Y = y·K (để khoảng cách đúng như trên màn hình), Z = độ cao.
const G=(p)=>v(p.x,p.y*K,p.z??0);
// Bố cục hai trảo quanh tâm (hệ đo mặt đất). Trảo 0: sau–trái. Trảo 1: trước–phải.
export const CLAW_LAYOUT=[{dx:-50,dy:-22},{dx:52,dy:20}];

// Lift của sói lúc nhảy, cùng công thức renderer dùng
export function wolfLift(w){
  const T=TUNING.wolf,R=TUNING.tr;
  return w.state==='leap'?Math.sin(Math.PI*clamp(w.st/T.leap,0,1))*26:w.state==='evade'?Math.sin(Math.PI*clamp(w.st/R.evadeDur,0,1))*18:0;
}
// Thân sói: đoạn thẳng theo hướng mặt ở độ cao lưng, bán kính dày thân (hệ đo mặt đất)
export function wolfBody(w){
  const R=TUNING.tr,f=v(Math.cos(w.face),Math.sin(w.face)*K,0),c=v(w.x,w.y*K,R.bodyZ+wolfLift(w));
  return {a:add(c,mul(f,-R.bodyHalf)),b:add(c,mul(f,R.bodyHalf)),r:R.bodyR,c};
}
function segPoint(p,a,b){const ab=sub(b,a),t=clamp(((p.x-a.x)*ab.x+(p.y-a.y)*ab.y+(p.z-a.z)*ab.z)/(ab.x*ab.x+ab.y*ab.y+ab.z*ab.z||1),0,1);return len(sub(p,add(a,mul(ab,t))));}
// Khoảng cách gần nhất giữa đoạn móng và trục thân (lấy mẫu dọc móng)
export function talonDist(cl,body){let m=1e9;for(let i=0;i<=6;i++){const p=vec.lerp3(cl.j,cl.tip,i/6);m=Math.min(m,segPoint(p,body.a,body.b));}return m;}

// Điểm thi triển: chuột chỉ thẳng xuống đất là đặt đúng chỗ đó (người chơi tự đón đầu).
// Con trỏ đặt lên thân sói (hoặc không có chuột) thì tự dự đoán vị trí sói tại lúc chụp.
export function traoTarget(sim,aim){
  const h=sim.hero,w=sim.wolf,R=TUNING.tr;
  const marked=!!getStatus(w,'cotAn');
  const lead=(marked?R.tremorMarked:R.tremor)+R.rise+R.close*0.7;
  const predict=()=>{let x=w.x+(w.vxs??0)*lead,y=w.y+(w.vys??0)*lead;if(!inside(x,y)){x=w.x;y=w.y;}return {x,y,auto:true};};
  let p;
  if(aim){p={x:aim.x,y:aim.y,auto:false};if(alive(w)&&dist(p,w)<R.snap)p=predict();}
  else if(alive(w)&&dist(h,w)<R.range*1.1)p=predict();
  else{const f=h.facing<0?-1:1;p={x:h.x+f*150,y:h.y,auto:false};}
  const d=dist(h,p);if(d>R.range){const k=R.range/d;p={...p,x:h.x+(p.x-h.x)*k,y:h.y+(p.y-h.y)*k};}
  if(!inside(p.x,p.y)){p.x=h.x+(p.x-h.x)*0.6;p.y=h.y+(p.y-h.y)*0.6;}
  return p;
}

function makeClaws(tr){
  const R=TUNING.tr,c=v(tr.x,tr.y*K,0);
  return CLAW_LAYOUT.map((L,i)=>{
    const root=v(c.x+L.dx,c.y+L.dy,-R.bury);
    const u=norm(v(c.x-root.x,c.y-root.y,0));
    const tip=add(root,v(u.x*6,u.y*6,-30));
    return {i,root,u,tip,vel:v(),j:{...root},contact:false,touch:0,grip:null,rag:null,alpha:1};
  });
}
// Đích của mũi theo nhịp (hệ đo mặt đất). k: tham số trong nhịp.
function tipGoal(tr,cl,phase,k,w){
  const R=TUNING.tr,c=v(tr.x,tr.y*K,0),u=cl.u,o=cl.root;
  if(phase==='rise'){ // vươn: bật khỏi đất, ngả ra ngoài, lên cao (thế chuẩn bị)
    const e=1-(1-clamp(k*1.5,0,1))**2;return add(o,v(-u.x*R.openBack*e,-u.y*R.openBack*e,-20+(R.openZ+20)*e));}
  if(phase==='close'){ // chụp: quét qua đỉnh lưng sói, vượt qua tâm và ấn xuống
    return add(c,v(u.x*R.closePast,u.y*R.closePast,R.closeZ));}
  if(phase==='hold'&&cl.grip&&w){ // móc vào điểm bám trên lưng sói
    const b=G(w);return v(b.x+cl.grip.x,b.y+cl.grip.y,R.bodyZ+R.bodyR*0.55-tr.press*R.pressZ);}
  if(phase==='miss')return add(c,v(u.x*R.closePast*1.6,u.y*R.closePast*1.6,8));
  return cl.tip;
}
function stepClaw(tr,cl,goal,dt,stiff){
  const R=TUNING.tr,k=stiff??R.k,c=2*Math.sqrt(k)*R.zeta;
  const a=sub(mul(sub(goal,cl.tip),k),mul(cl.vel,c));
  cl.vel=add(cl.vel,mul(a,dt));cl.tip=add(cl.tip,mul(cl.vel,dt));
  // gốc trồi khỏi đất trong nhịp vươn rồi cố định
  if(tr.phase==='rise')cl.root.z=-R.bury+(R.bury-R.rootZ)*Math.min(1,tr.pt/(R.rise*0.45));
  const L1=R.shaft,L2=R.talon;
  // không cho mũi chui xuống đất (trừ lúc còn trong đất)
  if(tr.phase!=='rise'&&cl.tip.z<2){cl.tip.z=2;if(cl.vel.z<0)cl.vel.z*=-0.25;}
  // khớp: IK hai đoạn, gối khớp ngả ra ngoài và lên trên như ngón đang quặp
  // lưng ngón luôn ở cùng một phía của đường gốc→mũi (vuông góc trong mặt phẳng u–z), nên khớp không lật khi trảo ngả ra ngoài
  const d=sub(cl.tip,cl.root),du=d.x*cl.u.x+d.y*cl.u.y;
  const bend=add(mul(v(cl.u.x,cl.u.y,0),-d.z),v(0,0,du+8));
  let s=solveLimb(cl.root,cl.tip,L1,L2,bend);
  // khi mũi còn dưới đất hoặc ngả quá xa, khớp có thể rơi xuống đất: lật phía gập để khớp luôn trên mặt đất
  if(s.mid.z<6&&cl.tip.z>-10)s=solveLimb(cl.root,cl.tip,L1,L2,mul(bend,-1));
  cl.j=s.mid;
  // mũi bị giới hạn bởi tầm với: kéo về đầu chuỗi, triệt vận tốc theo hướng căng
  const over=sub(cl.tip,s.end);if(len(over)>0.01){cl.tip=s.end;const n=norm(over),vn=vec.dot(cl.vel,n);if(vn>0)cl.vel=sub(cl.vel,mul(n,vn*1.6));}
}
// Phân rã: 3 điểm Verlet (gốc, khớp, mũi) nối cứng, gốc gãy khỏi đất, đổ theo quán tính rồi chìm
function makeRag(cl,dt){
  const pts=[cl.root,cl.j,cl.tip].map((p,k)=>{const vel=k===2?cl.vel:k===1?mul(cl.vel,0.55):v();return {p:{...p},o:sub(p,mul(vel,dt))};});
  return {pts,rest:[len(sub(cl.j,cl.root)),len(sub(cl.tip,cl.j)),len(sub(cl.tip,cl.root))],age:0};
}
function stepRag(rg,dt){
  const R=TUNING.tr;rg.age+=dt;
  const sinkV=rg.age>R.sinkAt?R.sinkSpeed*(rg.age-R.sinkAt):0;
  for(const q of rg.pts){const vel=sub(q.p,q.o);q.o={...q.p};const g=q.p.z<=1?0.8:0.995;
    q.p=add(q.p,v(vel.x*g,vel.y*g,vel.z*0.995-R.grav*dt*dt));}
  const pairs=[[0,1,0],[1,2,1],[0,2,2]];
  for(let it=0;it<4;it++){
    for(const [a,b,r] of pairs){const A=rg.pts[a].p,B=rg.pts[b].p,d=sub(B,A),l=len(d)||1e-6,m=mul(d,(l-rg.rest[r])/l*0.5);rg.pts[a].p=add(A,m);rg.pts[b].p=sub(B,m);}
    const floor=-sinkV;for(const q of rg.pts)if(q.p.z<floor){const vz=q.p.z-q.o.z;q.p.z=floor;if(vz<-1)q.o.z=floor+vz*0.3;}
  }
}

export function castTrao(sim,aim){
  const h=sim.hero,R=TUNING.tr;
  if(sim.trao||h.trCd>0)return false;
  const p=traoTarget(sim,aim),w=sim.wolf;
  const s=alive(w)&&dist(p,w)<R.catchRStrong*1.6?getStatus(w,'cotAn'):null;
  sim.trao={x:p.x,y:p.y,t:0,phase:'tremor',auto:p.auto,stacks:s?.stacks??0,strong:!!s?.strong,marked:!!s,sensed:false,tick:0,held:false,hold:0,
    pt:0,press:0,struggle:v(),strT:0,contacts:0};
  sim.trao.tremor=s?R.tremorMarked:R.tremor;
  sim.trao.claws=makeClaws(sim.trao);
  h.trCd=R.cd;
  sim.events.push({type:'trCast',x:p.x,y:p.y,hx:h.x,hy:h.y,marked:!!s,strong:!!s?.strong,tremor:sim.trao.tremor});
  return true;
}

function release(sim,tr,why){
  const w=sim.wolf;
  if(tr.held&&w.held){w.held=null;if(w.state!=='dead'){w.state='hurt';w.st=-0.12;w.hurtDir=Math.atan2(w.y-tr.y,w.x-tr.x)||0;}}
  tr.held=false;tr.phase='release';tr.pt=0;
  // điểm bám rời; mũi bật lên theo phản lực rồi cả trảo đổ
  const kick=why==='burst'?2.6:1;
  for(const cl of tr.claws){cl.grip=null;cl.vel=add(cl.vel,v(-cl.u.x*35*kick,-cl.u.y*35*kick,(why==='miss'?30:85)*kick));}
  sim.events.push({type:'trRelease',x:tr.x,y:tr.y,why});
}

function lock(sim,tr,w){
  const R=TUNING.tr;
  tr.phase='hold';tr.pt=0;tr.held=true;
  tr.hold=tr.strong?R.holdStrong:R.hold+R.holdPer*tr.stacks;
  const dmg=R.dmg+R.dmgPer*tr.stacks;
  const air=w.state==='leap';
  w.hp-=dmg;w.flash=0.14;w.lunge=null;w.push=null;w.evade=null;w.slowT=0;
  // điểm bám: nơi mũi đang chạm, quy về tương đối với thân sói (hệ đo mặt đất)
  const b=G(w);
  for(const cl of tr.claws){const g=sub(cl.tip,b);cl.grip=v(clamp(g.x,-R.bodyHalf,R.bodyHalf),clamp(g.y,-R.bodyR,R.bodyR),0);
    cl.vel=mul(cl.vel,0.25);}
  // sói bị ghì về giữa hai móng nhưng không rời đất; vị trí đích là trung điểm hai điểm bám hiện tại
  w.held={by:'trao',ox:w.x-tr.x,oy:w.y-tr.y};w.state='held';w.st=0;
  sim.events.push({type:'trCatch',x:w.x,y:w.y,cx:tr.x,cy:tr.y,dmg,stacks:tr.stacks,strong:tr.strong,air,contacts:tr.contacts});
  if(w.hp<=0){w.state='dead';w.st=0;w.held=null;sim.kills++;sim.events.push({type:'wolfDown',x:w.x,y:w.y});release(sim,tr,'kill');}
}

export function stepTrao(sim,input,dt){
  const h=sim.hero,R=TUNING.tr,w=sim.wolf;
  h.trCd=Math.max(0,(h.trCd??0)-dt);
  if(input.traoPress)castTrao(sim,input.aim);
  const tr=sim.trao;if(!tr)return;
  tr.t+=dt;
  if(tr.phase==='tremor'){
    // sói cảm nhận địa chấn ngay dưới chân (không mang ấn, không đang dồn thế) → nhảy né ra ngoài
    if(!tr.marked&&!tr.sensed&&alive(w)&&tr.t>=R.senseDelay&&tr.t<=tr.tremor-0.05&&(w.state==='prowl'||w.state==='guard')&&Math.hypot(w.vxs??0,(w.vys??0)*K)<R.senseSpeed&&dist(w,tr)<R.senseR){
      tr.sensed=true;
      let a=Math.atan2((w.y-tr.y)*K,w.x-tr.x);if(dist(w,tr)<4)a=w.face+Math.PI/2;
      w.state='evade';w.st=0;w.evade={vx:Math.cos(a)*R.evadeSpeed,vy:Math.sin(a)*R.evadeSpeed/K};
      sim.events.push({type:'trSense',x:w.x,y:w.y,ang:a});
    }
    if(tr.t>=tr.tremor){tr.phase='rise';tr.pt=0;sim.events.push({type:'trErupt',x:tr.x,y:tr.y,strong:tr.strong});}
    return;
  }
  tr.pt+=dt;
  tr.press=Math.max(0,tr.press-dt*R.pressDecay);
  // ---- chuyển động trảo (mô phỏng, renderer chỉ đọc) ----
  if(tr.phase==='release'){for(const cl of tr.claws){if(!cl.rag&&tr.pt>=R.breakAt)cl.rag=makeRag(cl,dt);
      if(cl.rag)stepRag(cl.rag,dt);else stepClaw(tr,cl,add(cl.root,v(-cl.u.x*30,-cl.u.y*30,R.openZ*0.6)),dt,R.k*0.5);}}
  else {
    const k=tr.phase==='rise'?tr.pt/R.rise:tr.phase==='close'?tr.pt/R.close:0;
    // độ cứng từng nhịp: vươn mềm (có quán tính), chụp rất cứng (gấp), giữ theo độ bám của ấn
    const stiff=tr.phase==='close'?R.kSnap:tr.phase==='hold'?R.kHold*(1+0.35*tr.stacks+(tr.strong?0.5:0)):R.k;
    for(const cl of tr.claws)stepClaw(tr,cl,tipGoal(tr,cl,tr.phase,k,w),dt,stiff);
  }
  if(tr.phase==='rise'){if(tr.pt>=R.rise){tr.phase='close';tr.pt=0;sim.events.push({type:'trSnap',x:tr.x,y:tr.y});}return;}
  if(tr.phase==='close'){
    // tiếp xúc thật: móng quẹt vào thân sói
    if(alive(w)&&!w.held){const body=wolfBody(w),s=getStatus(w,'cotAn');
      const reach=R.bodyR+(s?R.markGrip:0);
      for(const cl of tr.claws)if(!cl.contact&&talonDist(cl,body)<reach){cl.contact=true;cl.touch=tr.pt;
        sim.events.push({type:'trTouch',x:w.x,y:w.y,claw:cl.i});}
      if(s){tr.stacks=Math.max(tr.stacks,s.stacks);tr.strong=tr.strong||s.strong;}
      tr.contacts=tr.claws.filter(c=>c.contact).length;
      if(tr.contacts===2){lock(sim,tr,w);return;}}
    if(tr.pt<R.close)return;
    if(tr.contacts===1&&alive(w)&&!w.held){
      // quẹt trượt: một móng chạm, không đủ kìm
      w.hp-=R.skimDmg;w.flash=0.1;w.slowT=Math.max(w.slowT??0,R.skimSlow);
      const a=Math.atan2(w.y-tr.y,w.x-tr.x);w.push={vx:Math.cos(a)*R.skimPush,vy:Math.sin(a)*R.skimPush};
      sim.events.push({type:'trSkim',x:w.x,y:w.y,dmg:R.skimDmg});
      if(w.hp<=0){w.state='dead';w.st=0;sim.kills++;sim.events.push({type:'wolfDown',x:w.x,y:w.y});}
    }
    tr.phase='miss';tr.pt=0;sim.events.push({type:'trMiss',x:tr.x,y:tr.y,skim:tr.contacts===1});
    return;
  }
  if(tr.phase==='hold'){
    if(w.state==='dead'||!w.held){release(sim,tr,w.state==='dead'?'kill':'burst');return;}
    // sói vùng vẫy (ấn làm yếu dần), bị ghì về giữa hai điểm bám; luôn sát đất
    tr.strT-=dt;
    const amp=R.struggle*Math.max(0.2,1-0.25*tr.stacks-(tr.strong?0.3:0))*(1-0.5*clamp(tr.pt/tr.hold,0,1));
    if(tr.strT<=0){tr.strT=R.struggleEvery*(0.7+0.6*((tr.t*97)%1));const a=(tr.t*7.3)%(Math.PI*2);tr.struggle=v(Math.cos(a)*amp,Math.sin(a)*amp*0.7,0);
      for(const cl of tr.claws)cl.vel=add(cl.vel,mul(tr.struggle,R.struggleKick));}
    w.held.ox+=(-w.held.ox*R.pull+tr.struggle.x)*dt;w.held.oy+=(-w.held.oy*R.pull+tr.struggle.y/K)*dt;
    w.x=tr.x+w.held.ox;w.y=tr.y+w.held.oy;
    const s=getStatus(w,'cotAn');if(s)s.t=Math.max(s.t,Math.min(s.dur,s.t+dt));
    tr.tick+=dt;
    if(tr.tick>=R.crushEvery){tr.tick-=R.crushEvery;const d=R.crush+(tr.strong?2:0)+(tr.stacks?1:0);w.hp-=d;w.flash=0.08;
      // siết: mũi ấn xuống rồi dội lại (phản lực lên trảo)
      tr.press=1;for(const cl of tr.claws)cl.vel=add(cl.vel,v(cl.u.x*40,cl.u.y*40,-R.crushKick));
      sim.events.push({type:'trCrush',x:w.x,y:w.y,dmg:d});
      if(w.hp<=0){w.state='dead';w.st=0;w.held=null;sim.kills++;sim.events.push({type:'wolfDown',x:w.x,y:w.y});release(sim,tr,'kill');return;}}
    if(tr.pt>=tr.hold)release(sim,tr,'time');
    return;
  }
  if(tr.phase==='miss'){if(tr.pt>=R.missLinger)release(sim,tr,'miss');return;}
  if(tr.phase==='release'&&tr.pt>=R.release){sim.trao=null;sim.events.push({type:'trEnd',x:tr.x,y:tr.y});}
}

// Thanh Lang bị nắm / đang né: gọi từ stepWolf. Trả về true nếu đã xử lý (bỏ qua AI thường).
export function wolfTraoState(sim,w,dt){
  if(w.held&&w.state!=='dead'){w.state='held';return {vx:0,vy:0};}
  if(w.state==='evade'&&w.evade){
    const k=Math.max(0,1-w.st/TUNING.tr.evadeDur);
    if(w.st>=TUNING.tr.evadeDur){w.state='prowl';w.st=0.5;w.evade=null;return {vx:0,vy:0};}
    return {vx:w.evade.vx*k,vy:w.evade.vy*k};
  }
  return null;
}
