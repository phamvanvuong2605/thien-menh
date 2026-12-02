// MD1 · Trận thử Bạch Cốt Khai Sinh. Logic thuần, chỉ dùng bộ nhớ.
// Không đọc hay ghi bản lưu của Thiên Mệnh.
import {K,poseJoints,piecesFrom,createGait,stepGait,assemblyPlan,assembledPieces,SUMMON,
  createRagdoll,stepRagdoll,ragdollPieces,clamp,hash,vec} from './bone-rig.js';
import {stepTrao,wolfTraoState} from './cot-trao-sim.js';
import {stepBao,wolfBaoState,f2OnMarkedBao} from './bao-cot-sim.js';
import {stepCotThu,ctYield,stepStatus,clearStatus,f1OnMarked,f2OnMarked} from './cot-thu-sim.js';

// Vùng đi được của U Cốt Lâm (tọa độ ảnh nền) và vật cản
export const ARENA={
  walk:[[350,470],[460,415],[640,392],[860,405],[1000,392],[1120,395],[1230,430],[1345,480],[1350,600],
    [1240,650],[1080,680],[960,672],[780,690],[640,682],[520,660],[420,632],[340,585]],
  blocks:[[1085,555,18],[1175,500,16],[1305,558,16],[592,705,26],[1020,712,40]],
  fires:[[705,255,1],[918,258,1],[1135,212,1.3],[1172,276,1],[435,660,1],[592,700,1],[1020,698,1.25],[175,452,0.7]],
  lanterns:[[958,170],[1307,196]],
  ring:[720,590],
};
const toWorld=([x,y])=>({x,y:y/K});
const WALK=ARENA.walk.map(toWorld);
export function inside(x,y,poly=WALK){
  let c=false;
  for(let i=0,j=poly.length-1;i<poly.length;j=i++){
    const a=poly[i],b=poly[j];
    if((a.y>y)!==(b.y>y)&&x<(b.x-a.x)*(y-a.y)/(b.y-a.y)+a.x)c=!c;
  }
  return c;
}
function confine(e,ox,oy,r=10){
  for(const [bx,by,br] of ARENA.blocks){
    const dx=e.x-bx,dy=(e.y-by/K)*K,d=Math.hypot(dx,dy),m=br+r*0.6;
    if(d<m&&d>1e-6){e.x=bx+dx/d*m;e.y=(by+dy/d*m)/K;}
  }
  if(!inside(e.x,e.y)){
    if(inside(e.x,oy))e.y=oy;else if(inside(ox,e.y))e.x=ox;else{e.x=ox;e.y=oy;}
  }
}

export const SCALE=1.34;
export const TUNING={
  hero:{speed:150,hp:100,regen:3,castTime:0.55,cooldown:3.2,max:3},
  soldier:{hp:46,life:16,speed:78,reach:58,damage:9,windup:0.36,strike:0.11,recover:0.52},
  // F2 · Bạch Cốt Tướng: nặng, chậm, tầm xa, chém quét đánh văng, không bị ngắt đòn
  f2:{hp:260,life:26,speed:50,reach:92,arc:0.85,damage:30,windup:0.62,strike:0.16,recover:0.72,rise:3.9,cooldown:6,max:1,radius:24,knock:260},
  // MD2a · Cốt Thứ: nhấn nhanh 1 mũi ghim; giữ để kết 2–3 mũi (mũi giữa xuyên thấu)
  thu:{tapMin:0.2,tier2:0.45,full:0.85,auto:1.6,speed:980,range:560,damage:12,damageEach:9,cooldown:0.85,cooldownFull:1.5,spread:0.12,z:62,hitR:30,
    slow:1.4,slowK:0.6,embedMax:3,burst:9,release:0.32,lockCone:0.62},
  // MD2a.1 · Cốt Thứ — Hư Không Ngự Cốt. Ba tầng tiến hóa hình thái, mỗi tầng một vai trò.
  ct:{tier2:0.32,tier3:0.88,buffer:0.14,orbitR:58,orbitRate:9,z:122,zHit:46,wolfTop:100,minAim:140,range:620,
    lockCone:0.26,lockConeMove:0.7,moveCharge:0.85,moveLoose:0.7,
    tiers:[
      // Cốt Châm: nhanh, rẻ, ghim — cắt thế vồ, làm chậm, dẫn đường cho mũi sau
      {name:'Cốt Châm',len:40,speed:1500,dmg:7,windback:0,cd:0.3,hitR:24,pierce:0,knock:25,slow:1.2,pin:0.32,mark:1,home:3.2,after:1},
      // Cốt Lao: nén lực, xuyên thấu, đẩy lùi giữ khoảng cách, ấn hai tầng
      {name:'Cốt Lao',len:82,speed:1180,dmg:19,windback:0.07,cd:0.75,hitR:30,pierce:1,drag:0.85,knock:170,slow:1.5,stagger:true,stun:0.05,mark:2,after:0.45},
      // Cốt Mệnh: bạo phát, tăng tốc phá không, choáng, Cường Ấn
      {name:'Cốt Mệnh',len:120,speed0:620,speed:1900,accel:5200,dmg:32,windback:0.13,cd:1.9,hitR:38,pierce:9,drag:0.92,knock:240,slow:2,stagger:true,stun:0.55,mark:3,strong:true,after:0.28},
    ],
    mark:{dur:6,strongDur:7.5,max:3,burstPer:8,burstStrong:24,stun:[0,0.35,0.6,0.85],strongStun:1.3,f1Slow:0.9,resonance:4}},
  // MD2b · Bạch Cốt Trảo
  // MD2b.2: chụp = vươn (rise) + chụp gấp (close); bắt theo tiếp xúc móng–thân; trảo là chuỗi gốc–khớp–mũi (hệ đo mặt đất)
  tr:{range:440,cd:5.5,snap:60,tremor:0.42,tremorMarked:0.2,rise:0.22,close:0.14,senseDelay:0.1,senseR:38,senseSpeed:75,evadeSpeed:300,evadeDur:0.26,
    catchR:48,catchRMark:56,catchRStrong:68,hold:1.6,holdPer:0.35,holdStrong:3,dmg:10,dmgPer:3,crush:3,crushEvery:0.5,missLinger:0.25,release:0.95,
    shaft:104,talon:84,bury:70,rootZ:2,openBack:18,openZ:168,closePast:20,closeZ:30,k:520,zeta:0.5,kSnap:1500,kHold:520,
    bodyZ:22,bodyR:21,bodyHalf:32,markGrip:7,pressZ:12,pressDecay:4.5,crushKick:150,struggle:70,struggleEvery:0.27,struggleKick:0.7,pull:7,
    skimDmg:4,skimSlow:0.9,skimPush:170,breakAt:0.1,grav:900,sinkAt:0.42,sinkSpeed:140},
  // MD2c Bạo Cốt: nhấn = Dẫn Bạo, giữ quá `tap` = Khiên Cốt (kéo); Chân Bạo khi kích trong `window` quanh đỉnh nhịp `period`
  bao:{cd:5,range:560,tap:0.18,lead:0.08,period:1,window:0.11,chanMult:1.6,chanStun:0.35,chanKnock:220,traoMult:1.4,traoStun:0.4,dragMult:1.15,
    dragSpeed:[0,150,190,230],dragStrong:40,dragDrain:2.6,dragMax:1.5,duDur:6,f2Feed:1},
  wolf:{hp:120,speed:120,windup:0.48,leap:0.3,recover:0.55,damage:13,respawn:3.4},
};

const dist=(a,b)=>Math.hypot(a.x-b.x,(a.y-b.y)*K);
const angTo=(a,b)=>Math.atan2(b.y-a.y,b.x-a.x);
const turn=(cur,to,rate)=>{let d=((to-cur+Math.PI*3)%(Math.PI*2))-Math.PI;return cur+clamp(d,-rate,rate);};

export function createSim(seed=1){
  const hero={x:720,y:600/K,face:0,vx:0,vy:0,hp:TUNING.hero.hp,cast:null,cooldown:0,cooldown2:0,hurt:0,facing:-1,thu:null,thuCd:0,ct:null,ctCd:0,ctBuf:0,ctOrbit:null};
  // thuMode: 'md2a1' (Hư Không Ngự Cốt) hoặc 'md2a' (bản đối chiếu)
  return {t:0,seed,hero,soldiers:[],wolf:spawnWolf(1120,575),events:[],nextId:1,kills:0,summons:0,bolts:[],thuMode:'md2a1'};
}
function spawnWolf(x,y){
  return {x,y:y/K,face:Math.PI,hp:TUNING.wolf.hp,embedded:[],status:{},push:null,slowT:0,vxs:0,vys:0,state:'guard',st:0,target:null,flash:0,dead:0,appear:0,hurtDir:0,lunge:null,gait:0};
}

// Điểm triệu hồi: trước mặt Đạo Nhân, hướng về Thanh Lang
export function summonPoint(sim,kind='f1'){
  const h=sim.hero,w=sim.wolf;
  let ang=w&&w.state!=='dead'?angTo(h,w):(h.facing<0?Math.PI:0);
  const n=sim.soldiers.filter(s=>s.state!=='gone').length;
  if(kind!=='f2')ang+=[0,0.75,-0.75,0.4][n%4];
  const r=kind==='f2'?112:92;
  const p={x:h.x+Math.cos(ang)*r,y:h.y+Math.sin(ang)*r/K*0.8};
  if(!inside(p.x,p.y))return {x:h.x,y:h.y+30};
  return p;
}

export function aliveOf(sim,kind){return sim.soldiers.filter(s=>(s.kind??'f1')===kind&&!['falling','gone'].includes(s.state)).length;}
export function castSummon(sim,kind='f1'){
  const h=sim.hero,T=TUNING.hero;
  if(h.cast)return false;
  if(kind==='f2'){if(h.cooldown2>0||aliveOf(sim,'f2')>=TUNING.f2.max)return false;}
  else if(h.cooldown>0||aliveOf(sim,'f1')>=T.max)return false;
  // không chồng thi pháp: Khởi Cốt nhường chỗ bằng cách hủy/phóng Cốt Thứ đang dở
  ctYield(sim);if(h.thu?.phase==='charge')h.thu=null;
  const p=summonPoint(sim,kind);
  h.cast={t:0,at:p,kind};
  if(kind==='f2')h.cooldown2=TUNING.f2.cooldown;else h.cooldown=T.cooldown;
  sim.events.push({type:'cast',x:h.x,y:h.y,at:p,kind});
  return true;
}
export function dismissAll(sim){
  let n=0;
  for(const s of sim.soldiers)if(s.state==='fight'||s.state==='rise'){if(s.kind==='f2')fallGeneral(sim,s,'dismiss');else collapse(sim,s,vec.v(0,0,30),'dismiss');n++;}
  return n;
}

function makeSoldier(sim,p){
  const id=sim.nextId++;
  const theta=sim.wolf.state!=='dead'?angTo(p,sim.wolf):angTo(sim.hero,p);
  const s={id,kind:'f1',x:p.x,y:p.y,theta,state:'rise',age:0,hp:TUNING.soldier.hp,life:TUNING.soldier.life,
    gait:createGait(p.x,p.y,theta,SCALE),plan:assemblyPlan(p,id*7+sim.seed),attack:null,hit:0,hitDir:vec.v(),
    flare:0,pieces:null,prev:null,ragdoll:null,fade:0,vx:0,vy:0,breathe:0,set:new Set(),roar:0,
    spring:{lean:0,lv:0},seed:id};
  sim.soldiers.push(s);
  sim.summons++;
  return s;
}

function soldierPose(s,t){
  const a=s.attack;
  let hand={L:{x:-21,y:12,z:62},R:{x:20,y:16,z:58}},lean=0.2+s.spring.lean,twist=0,crouch=0.22,blade=null,jaw=0,tilt=0;
  const sw=Math.sin(s.gait.phase);
  const moving=Math.hypot(s.vx,s.vy)>8;
  if(moving){hand.L.y+=sw*8;hand.R.y-=sw*6;lean+=0.08;}
  hand.L.z+=Math.sin(t*2.1+s.id)*1.5;hand.R.z+=Math.sin(t*2.1+s.id+1)*1.2;
  if(s.state==='rise'){
    const r=clamp((s.age-SUMMON.total+0.5)/0.9,0,1),k=Math.sin(Math.PI*r);
    hand.L={x:-30,y:8,z:70+k*22};hand.R={x:28,y:6,z:72+k*20};lean=0.2-k*0.36;tilt=-k*0.55;jaw=k*0.9;crouch=0.2+k*0.08;
  }
  if(a){
    const T=TUNING.soldier;
    if(a.t<T.windup){const e=a.t/T.windup,k=e*e*(3-2*e);
      hand.R={x:22-k*4,y:15-k*28,z:60+k*40};blade={x:0,y:-0.3*k,z:1};twist=-0.5*k;lean=0.18;crouch=0.28;}
    else if(a.t<T.windup+T.strike){const e=(a.t-T.windup)/T.strike;
      hand.R={x:22-e*30,y:-13+e*48,z:100-e*52};twist=-0.5+e*1.05;lean=0.18+e*0.45;crouch=0.32;jaw=0.5;}
    else {const e=clamp((a.t-T.windup-T.strike)/T.recover,0,1),k=1-(1-e)**2;
      hand.R={x:-8+k*27,y:35-k*20,z:48+k*12};twist=0.55-k*0.55;lean=0.63-k*0.31;crouch=0.32-k*0.12;jaw=0.5*(1-k);}
  }
  if(s.hit>0){const k=s.hit/0.3;lean-=k*0.35;tilt+=-k*0.4;jaw=Math.max(jaw,k*0.6);}
  const life=s.state==='fight'?clamp(s.life/3,0,1):1;
  crouch+=(1-life)*0.2;lean+=(1-life)*0.2;
  return {x:s.x,y:s.y,theta:s.theta,s:SCALE,crouch,lean,twist,bob:s.gait.bob,feet:s.gait.feet,hand,blade:blade?bladeDir(s,blade,twist):null,
    head:{look:s.look??0,jaw,tilt},breathe:Math.sin(t*1.7+s.id)};
}
function bladeDir(s,b,twist){
  const th=s.theta+twist,f={x:Math.cos(th),y:Math.sin(th)},r={x:-f.y,y:f.x};
  return vec.v(r.x*b.x+f.x*b.y,r.y*b.x+f.y*b.y,b.z);
}

function collapse(sim,s,impulse,why){
  s.state='falling';
  s.ragdoll=createRagdoll(s.pieces,s.prev,1/120,impulse,s.seed);
  s.fade=0;
  sim.events.push({type:'collapse',id:s.id,x:s.x,y:s.y,why});
}

const DT=1/120;
export function step(sim,input={},dt=DT){
  sim.t+=dt;
  const h=sim.hero,T=TUNING;
  // ---- Đạo Nhân: lướt trên âm khí
  let mx=input.x??0,my=input.y??0;
  if(input.goto){const dx=input.goto.x-h.x,dy=(input.goto.y-h.y)*K,d=Math.hypot(dx,dy);if(d>6){mx=dx/d;my=dy/d;}}
  const m=Math.hypot(mx,my);if(m>1){mx/=m;my/=m;}
  const slow=h.cast?0.25:h.ct?(h.ct.phase==='charge'?T.ct.moveCharge:T.ct.moveLoose):h.thu?(h.thu.phase==='charge'?0.45:h.thu.rt<0.16?0.1:0.6):1;
  const tvx=mx*T.hero.speed*slow,tvy=my*T.hero.speed*slow/K;
  const acc=Math.min(1,dt*7);
  h.vx+=(tvx-h.vx)*acc;h.vy+=(tvy-h.vy)*acc;
  const ox=h.x,oy=h.y;h.x+=h.vx*dt;h.y+=h.vy*dt;confine(h,ox,oy,14);
  if(Math.abs(h.vx)>12)h.facing=h.vx<0?-1:1;
  h.cooldown=Math.max(0,h.cooldown-dt);h.cooldown2=Math.max(0,h.cooldown2-dt);
  h.hurt=Math.max(0,h.hurt-dt);
  h.hp=Math.min(T.hero.hp,h.hp+T.hero.regen*dt);
  if(h.cast){h.cast.t+=dt;if(h.cast.t>=T.hero.castTime){const s=h.cast.kind==='f2'?makeGeneral(sim,h.cast.at):makeSoldier(sim,h.cast.at);sim.events.push({type:'summon',id:s.id,x:s.x,y:s.y,kind:s.kind});h.cast=null;}}
  if(input.summon)castSummon(sim);
  if(input.summon2)castSummon(sim,'f2');
  if(input.dismiss)dismissAll(sim);
  if(sim.thuMode==='md2a')stepThu(sim,input,dt);else stepCotThu(sim,input,dt);
  stepTrao(sim,input,dt);
  stepBao(sim,input,dt);

  // ---- Cốt binh
  const w=sim.wolf;
  for(const s of sim.soldiers){
    if(s.kind==='f2'){stepGeneral(sim,s,dt);continue;}
    s.age+=dt;
    if(s.state==='gone')continue;
    if(s.state==='falling'){
      stepRagdoll(s.ragdoll,dt);
      if(s.ragdoll.settled||s.ragdoll.age>2.6)s.fade+=dt;
      if(s.fade>1.9){s.state='gone';sim.events.push({type:'gone',id:s.id});}
      s.pieces=ragdollPieces(s.ragdoll);
      continue;
    }
    s.hit=Math.max(0,s.hit-dt);
    s.spring.lv+=(-s.spring.lean*90-s.spring.lv*12)*dt;s.spring.lean+=s.spring.lv*dt;
    let vx=0,vy=0;
    if(s.state==='rise'&&s.age>=SUMMON.total+0.5){s.state='fight';}
    if(s.state==='fight'){
      s.life-=dt;
      if(s.life<=0||s.hp<=0){
        collapse(sim,s,s.hp<=0?vec.mul(s.hitDir,90):vec.v(0,0,10),s.hp<=0?'broken':'spent');continue;
      }
      const target=w.state!=='dead'&&w.appear>=1?w:null;
      if(s.attack){
        s.attack.t+=dt;
        const A=T.soldier;
        if(!s.attack.done&&s.attack.t>=A.windup+A.strike*0.4){
          s.attack.done=true;
          if(target&&dist(s,target)<A.reach+16){
            const dmg=A.damage;target.hp-=dmg;target.flash=0.16;target.hurtDir=angTo(s,target);
            if(target.state!=='leap'&&target.hp>0){target.state='hurt';target.st=0;}
            sim.events.push({type:'hit',x:target.x,y:target.y,from:s.id,dmg,dir:angTo(s,target)});
            f1OnMarked(sim,target);
            if(target.hp<=0){target.state='dead';target.st=0;sim.kills++;sim.events.push({type:'wolfDown',x:target.x,y:target.y});}
          } else sim.events.push({type:'whiff',id:s.id});
        }
        if(s.attack.t>=A.windup+A.strike+A.recover)s.attack=null;
        else if(s.attack.t>A.windup&&s.attack.t<A.windup+A.strike){vx=Math.cos(s.theta)*95;vy=Math.sin(s.theta)*95/K*0.6;}
      } else if(target){
        const d=dist(s,target),want=angTo(s,target);
        s.theta=turn(s.theta,want,dt*6);
        if(d>T.soldier.reach){vx=Math.cos(s.theta)*T.soldier.speed;vy=Math.sin(s.theta)*T.soldier.speed;}
        else if(Math.abs(((want-s.theta+Math.PI*3)%(Math.PI*2))-Math.PI)<0.4&&s.hit<=0){s.attack={t:0,done:false};sim.events.push({type:'swing',id:s.id});}
      } else {
        // không có địch: canh bên Đạo Nhân
        const guard={x:h.x+Math.cos(s.id*2.1)*55,y:h.y+Math.sin(s.id*2.1)*40/K};
        const d=dist(s,guard);
        if(d>24){const a=angTo(s,guard);s.theta=turn(s.theta,a,dt*5);vx=Math.cos(s.theta)*T.soldier.speed*0.7;vy=Math.sin(s.theta)*T.soldier.speed*0.7;}
        else s.theta=turn(s.theta,angTo(h,s)+Math.PI*0.0,dt*2);
      }
      // tách nhau
      for(const o of sim.soldiers)if(o!==s&&o.state==='fight'){const d=dist(s,o);if(d<30&&d>0.1){vx+=(s.x-o.x)/d*40;vy+=(s.y-o.y)/d*40/K;}}
    }
    s.vx+=(vx-s.vx)*Math.min(1,dt*10);s.vy+=(vy-s.vy)*Math.min(1,dt*10);
    const ox2=s.x,oy2=s.y;s.x+=s.vx*dt;s.y+=s.vy*dt;confine(s,ox2,oy2,10);
    const landed=stepGait(s.gait,s.x,s.y,s.theta,s.vx,s.vy,dt,SCALE);
    if(landed&&Math.hypot(s.vx,s.vy)>20)sim.events.push({type:'step',id:s.id,x:s.x,y:s.y});
    s.gait.phase+=Math.hypot(s.vx,s.vy)*dt*0.09;
    s.look=w&&w.state!=='dead'?clamp(((angTo(s,w)-s.theta+Math.PI*3)%(Math.PI*2))-Math.PI,-0.8,0.8):0;
    const joints=poseJoints(soldierPose(s,sim.t));
    const live=piecesFrom(joints);
    s.joints=joints;
    s.prev=s.pieces;
    if(s.state==='rise'){
      s.pieces=assembledPieces(live,s.plan,s.age);
      s.pieces.forEach((pc,i)=>{
        const key=pc.id;
        if(pc.stage==='erupt'&&!s.set.has('e'+key)){s.set.add('e'+key);sim.events.push({type:'erupt',id:s.id,piece:key,x:s.plan[i].start.x,y:s.plan[i].start.y});}
        if(pc.stage==='set'&&!s.set.has('s'+key)){s.set.add('s'+key);sim.events.push({type:'lock',id:s.id,piece:key,p:pc.pts[0]});}
      });
      if(s.age>=SUMMON.total-0.35&&!s.set.has('ignite')){s.set.add('ignite');sim.events.push({type:'ignite',id:s.id,p:joints.headTop});}
    } else s.pieces=live;
  }
  sim.soldiers=sim.soldiers.filter(s=>s.state!=='gone'||s.age<0);

  // ---- Thanh Lang
  stepWolf(sim,dt);
  return sim;
}

function stepWolf(sim,dt){
  const w=sim.wolf,T=TUNING.wolf,h=sim.hero;
  w.flash=Math.max(0,w.flash-dt);
  w.st+=dt;
  if(w.state==='dead'){
    if(w.st>T.respawn){const n=sim.kills;const spots=[[1250,560],[1240,470],[470,470],[1000,640]];const [x,y]=spots[n%spots.length];
      Object.assign(w,spawnWolf(x,y));sim.events.push({type:'wolfBack',x:w.x,y:w.y});}
    return;
  }
  w.appear=Math.min(1,w.appear+dt*1.6);
  // mục tiêu gần nhất: cốt binh đang chiến hoặc Đạo Nhân
  const cands=[...sim.soldiers.filter(s=>s.state==='fight'),h];
  if(w.state==='guard'&&sim.soldiers.some(s=>s.kind==='f2'&&s.state==='fight')){w.state='prowl';w.st=0;}
  let tg=cands[0],best=1e9;for(const c of cands){const d=dist(w,c)*(c===h?1.25:1);if(d<best){best=d;tg=c;}}
  const d=dist(w,tg),want=angTo(w,tg);
  let vx=0,vy=0;
  const tro=wolfBaoState(sim,w,dt)??wolfTraoState(sim,w,dt);
  if(tro){vx=tro.vx;vy=tro.vy;if(w.held)w.push=null;}
  else if(w.state==='guard'){
    w.face=turn(w.face,want,dt*2);
    const fighting=sim.soldiers.some(s=>s.state==='fight');
    if(fighting||dist(w,h)<170||w.hp<T.hp){w.state='prowl';w.st=0;sim.events.push({type:'growl',x:w.x,y:w.y});}
  } else if(w.state==='hurt'){if(w.st>0.26){w.state='prowl';w.st=0;}vx=Math.cos(w.hurtDir)*40;vy=Math.sin(w.hurtDir)*40;}
  else if(w.state==='prowl'){
    w.face=turn(w.face,want,dt*5);
    if(w.appear<1){}
    else if(d>80){vx=Math.cos(w.face)*T.speed;vy=Math.sin(w.face)*T.speed;}
    else if(d<55){vx=-Math.cos(w.face)*50;vy=-Math.sin(w.face)*50;}
    else{const side=Math.sin(sim.t*0.9)>0?1:-1;vx=-Math.sin(w.face)*45*side;vy=Math.cos(w.face)*45*side;}
    if(d<95&&w.st>0.8&&w.appear>=1){w.state='windup';w.st=0;w.target=tg;sim.events.push({type:'growl',x:w.x,y:w.y});}
  } else if(w.state==='windup'){
    w.face=turn(w.face,want,dt*4);
    if(w.st>=T.windup){w.state='leap';w.st=0;w.lunge={ang:w.face,hit:false};}
  } else if(w.state==='leap'){
    const sp=300*(1-w.st/T.leap*0.5);vx=Math.cos(w.lunge.ang)*sp;vy=Math.sin(w.lunge.ang)*sp;
    if(!w.lunge.hit){
      for(const c of cands){
        if(dist(w,c)<(c.kind==='f2'?TUNING.f2.radius+20:34)){
          w.lunge.hit=true;
          if(c===h){h.hp=Math.max(1,h.hp-T.damage);h.hurt=0.35;sim.events.push({type:'bite',x:h.x,y:h.y,hero:true});}
          else if(c.kind==='f2'){c.hp-=T.damage;c.hit=0.25;sim.events.push({type:'bite',x:c.x,y:c.y,id:c.id,big:true});}
          else{c.hp-=T.damage;c.hit=0.3;c.hitDir=vec.v(Math.cos(w.lunge.ang),Math.sin(w.lunge.ang),0.4);c.spring.lv-=4;c.attack=null;
            sim.events.push({type:'bite',x:c.x,y:c.y,id:c.id});}
          break;
        }
      }
    }
    if(w.st>=T.leap){w.state='recover';w.st=0;}
  } else if(w.state==='recover'){
    if(w.st>=T.recover){w.state='prowl';w.st=0;}
  }
  if(w.hp<=0&&w.state!=='dead'){w.state='dead';w.st=0;clearStatus(w);}
  if(w.held){vx=0;vy=0;}
  w.slowT=Math.max(0,(w.slowT??0)-dt);if(w.slowT>0){vx*=TUNING.thu.slowK;vy*=TUNING.thu.slowK;}
  stepStatus(sim,w,dt);
  // lực đẩy của Cốt Thứ: trượt lùi rồi tắt dần
  if(w.push){vx+=w.push.vx;vy+=w.push.vy;const d=Math.exp(-dt*9);w.push.vx*=d;w.push.vy*=d;if(Math.hypot(w.push.vx,w.push.vy)<4)w.push=null;}
  for(const e of w.embedded??[])e.t+=dt;
  if(w.embedded?.length&&w.embedded[0].t>7){w.embedded.shift();sim.events.push({type:'thuFade',x:w.x,y:w.y});}
  const ox=w.x,oy=w.y;w.x+=vx*dt;w.y+=vy*dt;confine(w,ox,oy,16);
  w.vxs=(w.x-ox)/dt;w.vys=(w.y-oy)/dt;
  w.moving=Math.hypot(vx,vy*K);
  w.gait+=w.moving*dt*0.055;
}

// ---------- F2 · Bạch Cốt Tướng ----------
function makeGeneral(sim,p){
  const id=sim.nextId++;
  const w=sim.wolf;
  const theta=w.state!=='dead'?angTo(p,w):angTo(sim.hero,p);
  const s={id,kind:'f2',x:p.x,y:p.y,theta,state:'rise',age:0,hp:TUNING.f2.hp,life:TUNING.f2.life,attack:null,hit:0,vx:0,vy:0,walk:0,fall:0,seed:id,lastStep:0};
  sim.soldiers.push(s);sim.summons++;
  return s;
}
function fallGeneral(sim,s,why){
  s.state='falling';s.fall=0;s.attack=null;
  sim.events.push({type:'collapse',id:s.id,x:s.x,y:s.y,why,kind:'f2'});
}
function stepGeneral(sim,s,dt){
  const T=TUNING.f2,h=sim.hero,w=sim.wolf;
  s.age+=dt;
  if(s.state==='gone')return;
  if(s.state==='falling'){s.fall+=dt;if(s.fall>3.4){s.state='gone';sim.events.push({type:'gone',id:s.id});}return;}
  s.hit=Math.max(0,s.hit-dt);
  if(s.state==='rise'){if(s.age>=T.rise){s.state='fight';sim.events.push({type:'f2Ready',id:s.id,x:s.x,y:s.y});}return;}
  s.life-=dt;
  if(s.life<=0||s.hp<=0){fallGeneral(sim,s,s.hp<=0?'broken':'spent');return;}
  const target=w.state!=='dead'&&w.appear>=1?w:null;
  let vx=0,vy=0;
  if(s.attack){
    const a=s.attack;a.t+=dt;
    // MD1e: sát thương đúng lúc lưỡi kiếm chạm đất (cuối pha chém), đồng bộ với hoạt ảnh
    if(!a.done&&a.t>=T.windup+T.strike){
      a.done=true;
      const ix=s.x+Math.cos(s.theta)*78,iy=s.y+Math.sin(s.theta)*78/K*0.6;
      sim.events.push({type:'slam',id:s.id,x:ix,y:iy,dir:s.theta});
      if(target){
        const d=dist(s,target),off=Math.abs(((angTo(s,target)-s.theta+Math.PI*3)%(Math.PI*2))-Math.PI);
        if(d<T.reach+30&&off<T.arc){
          target.hp-=T.damage;target.flash=0.22;target.hurtDir=angTo(s,target);
          target.knock={vx:Math.cos(target.hurtDir)*T.knock,vy:Math.sin(target.hurtDir)*T.knock/K*0.7};
          if(target.hp>0){target.state='hurt';target.st=-0.3;}
          sim.events.push({type:'hit',x:target.x,y:target.y,from:s.id,dmg:T.damage,dir:target.hurtDir,big:true});
          f2OnMarkedBao(sim,target);
          if(target.embedded?.length){const n=target.embedded.length;target.hp-=n*TUNING.thu.burst;target.embedded=[];sim.events.push({type:'thuBurst',x:target.x,y:target.y,n,dmg:n*TUNING.thu.burst});}
          if(target.hp<=0){target.state='dead';target.st=0;sim.kills++;sim.events.push({type:'wolfDown',x:target.x,y:target.y});}
        }
      }
    }
    if(a.t>T.windup&&a.t<T.windup+T.strike){vx=Math.cos(s.theta)*120;vy=Math.sin(s.theta)*120/K*0.6;}
    if(a.t>=T.windup+T.strike+T.recover)s.attack=null;
  } else if(target){
    const d=dist(s,target),want=angTo(s,target);
    s.theta=turn(s.theta,want,dt*2.6);
    if(d>T.reach){vx=Math.cos(s.theta)*T.speed;vy=Math.sin(s.theta)*T.speed;}
    else if(Math.abs(((want-s.theta+Math.PI*3)%(Math.PI*2))-Math.PI)<0.5){s.attack={t:0,done:false};sim.events.push({type:'swing',id:s.id,kind:'f2'});}
  } else {
    const guard={x:h.x-Math.cos(h.facing<0?Math.PI:0)*70,y:h.y-30};
    if(dist(s,guard)>36){s.theta=turn(s.theta,angTo(s,guard),dt*2.6);vx=Math.cos(s.theta)*T.speed*0.8;vy=Math.sin(s.theta)*T.speed*0.8;}
  }
  s.vx+=(vx-s.vx)*Math.min(1,dt*6);s.vy+=(vy-s.vy)*Math.min(1,dt*6);
  const ox=s.x,oy=s.y;s.x+=s.vx*dt;s.y+=s.vy*dt;confine(s,ox,oy,T.radius);
  const sp=Math.hypot(s.vx,s.vy*K);
  if(!s.attack){const before=Math.floor(s.walk/Math.PI);s.walk+=sp*dt*0.075;if(Math.floor(s.walk/Math.PI)!==before&&sp>12)sim.events.push({type:'stomp',id:s.id,x:s.x,y:s.y});}
}

// ---------- MD2a · Cốt Thứ ----------
// Hướng ngắm: theo điểm ngắm (chuột) nếu có; tự khóa Thanh Lang trong nón 0,62 rad và tầm, có đón đầu.
function thuAim(sim,aim){
  const h=sim.hero,w=sim.wolf,U=TUNING.thu;
  const alive=w.state!=='dead'&&w.appear>=1;
  let ang=aim?Math.atan2((aim.y-h.y)*K,aim.x-h.x):alive?Math.atan2((w.y-h.y)*K,w.x-h.x):(h.facing<0?Math.PI:0);
  let lock=false,tx=h.x+Math.cos(ang)*U.range,ty=h.y+Math.sin(ang)*U.range/K;
  if(alive){
    const d=dist(h,w),wa=Math.atan2((w.y-h.y)*K,w.x-h.x);
    const off=Math.abs(((wa-ang+Math.PI*3)%(Math.PI*2))-Math.PI);
    if(d<U.range*1.05&&off<U.lockCone){
      const tf=d/U.speed,px=w.x+(w.vxs??0)*tf,py=w.y+(w.vys??0)*tf;
      ang=Math.atan2((py-h.y)*K,px-h.x);lock=true;tx=px;ty=py;
    }
  }
  return {ang,lock,tx,ty};
}
export function thuTier(t){const U=TUNING.thu;return t>=U.full?3:t>=U.tier2?2:1;}
function stepThu(sim,input,dt){
  const h=sim.hero,U=TUNING.thu;
  h.thuCd=Math.max(0,h.thuCd-dt);
  if(input.thuDown&&!h.thu&&h.thuCd<=0&&!h.cast){h.thu={phase:'charge',t:0,rt:0,released:false};sim.events.push({type:'thuStart',x:h.x,y:h.y});}
  const th=h.thu;
  if(th){
    if(th.phase==='charge'){
      th.t+=dt;if(!input.thuDown)th.released=true;
      const a=thuAim(sim,input.aim);th.ang=a.ang;th.lock=a.lock;th.tx=a.tx;th.ty=a.ty;th.tier=thuTier(th.t);
      if(Math.cos(a.ang)!==0)h.facing=Math.cos(a.ang)<0?-1:1;
      if((th.released&&th.t>=U.tapMin)||th.t>=U.auto)fireThu(sim,th);
    } else {th.rt+=dt;if(th.rt>=U.release)h.thu=null;}
  }
  // mũi Cốt Thứ đang bay
  const w=sim.wolf;
  for(const b of sim.bolts){if(b.ct)continue;
    const sx=b.dx*U.speed*dt,sy=b.dy*U.speed*dt;
    b.x+=sx;b.y+=sy/K;b.trav+=U.speed*dt;b.age+=dt;
    if(w.state!=='dead'&&w.appear>=1&&!b.hit.has('w')){
      const d=Math.hypot(b.x-w.x,(b.y-w.y)*K);
      if(d<U.hitR){
        b.hit.add('w');
        w.hp-=b.dmg;w.flash=0.12;w.hurtDir=Math.atan2(b.dy,b.dx);w.slowT=U.slow;
        w.knock={vx:b.dx*70,vy:b.dy*70/K};
        if(w.hp>0&&w.state!=='leap'&&w.state!=='windup'){w.state='hurt';w.st=0.1;}
        if(w.state==='guard'){w.state='prowl';w.st=0;}
        const embed=!b.pierce;
        sim.events.push({type:'thuHit',id:b.id,x:w.x,y:w.y,bx:b.x,by:b.y,dir:Math.atan2(b.dy,b.dx),dmg:b.dmg,embed,pierce:b.pierce});
        if(embed){w.embedded.push({t:0,id:b.id});if(w.embedded.length>U.embedMax){w.embedded.shift();sim.events.push({type:'thuShatter',x:w.x,y:w.y});}b.done=true;}
        if(w.hp<=0){w.state='dead';w.st=0;w.embedded=[];sim.kills++;sim.events.push({type:'wolfDown',x:w.x,y:w.y});}
      }
    }
    if(!b.done&&(b.trav>U.range||!inside(b.x,b.y)||ARENA.blocks.some(([bx,by,br])=>Math.hypot(b.x-bx,b.y*K-by)<br))){
      b.done=true;sim.events.push({type:'thuGround',id:b.id,x:b.x,y:b.y,dir:Math.atan2(b.dy,b.dx)});
    }
  }
  sim.bolts=sim.bolts.filter(b=>!b.done);
}
function fireThu(sim,th){
  const h=sim.hero,U=TUNING.thu,n=thuTier(th.t);
  const offs=n===1?[0]:n===2?[-U.spread*0.55,U.spread*0.55]:[-U.spread,0,U.spread];
  const ids=[];
  offs.forEach((o,i)=>{
    const a=th.ang+o,dx=Math.cos(a),dy=Math.sin(a),id=sim.nextId++;
    sim.bolts.push({id,x:h.x+dx*30,y:h.y+dy*30/K,dx,dy,trav:30,age:0,dmg:n===1?U.damage:U.damageEach,pierce:n===3&&o===0,hit:new Set(),slot:i,n});
    ids.push(id);
  });
  th.phase='release';th.rt=0;th.n=n;
  h.thuCd=n===3?U.cooldownFull:U.cooldown;
  sim.events.push({type:'thuFire',x:h.x,y:h.y,ang:th.ang,n,ids,lock:th.lock});
}
export {DT};
