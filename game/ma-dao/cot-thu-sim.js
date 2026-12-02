// MD2a.1 · Cốt Thứ — Hư Không Ngự Cốt. Logic thuần, chỉ dùng bộ nhớ.
// Đạo Nhân không đổi tư thế: mũi xương ngưng tụ từ hư không tại "ngự vị" lơ lửng cạnh thân,
// xoay quanh người theo hướng ngắm và tiến hóa theo thời gian tụ lực: Cốt Châm → Cốt Lao → Cốt Mệnh.
// Mọi vị trí hiển thị (ngự vị, mũi bay, điểm chạm) đều lấy từ đây để hình ảnh, va chạm và sát thương trùng nhau.
import {K,clamp} from './bone-rig.js';
import {TUNING,ARENA,inside} from './md1-sim.js';
import {takeCotDu} from './bao-cot-sim.js';

const TAU=Math.PI*2;
const wrap=a=>((a+Math.PI*3)%TAU)-Math.PI;
const dist=(a,b)=>Math.hypot(a.x-b.x,(a.y-b.y)*K);

export function ctTier(t){const C=TUNING.ct;return t>=C.tier3?3:t>=C.tier2?2:1;}
export function ctSpec(n){return TUNING.ct.tiers[n-1];}

// ---------- Trạng thái trên mục tiêu (mở rộng được cho Bạch Cốt Trảo, Cốt Giáp…) ----------
// target.status[key] = {stacks, strong, t (còn lại), dur}. Chỉ có Cốt Ấn trong MD2a.1.
export function getStatus(e,key){const s=e.status?.[key];return s&&s.t>0?s:null;}
export function addMark(sim,e,stacks,strong=false){
  const M=TUNING.ct.mark;e.status??={};
  const s=e.status.cotAn??={stacks:0,strong:false,t:0,dur:M.dur};
  const was=s.t>0?s.stacks:0;
  s.stacks=Math.min(M.max,(s.t>0?s.stacks:0)+stacks);s.strong=(s.t>0&&s.strong)||strong;
  s.dur=s.strong?M.strongDur:M.dur;s.t=s.dur;
  sim.events.push({type:'ctMark',x:e.x,y:e.y,stacks:s.stacks,strong:s.strong,gained:s.stacks-was});
  return s;
}
export function stepStatus(sim,e,dt){
  for(const [key,s] of Object.entries(e.status??{})){
    if(s.t<=0)continue;s.t-=dt;
    if(s.t<=0){s.stacks=0;s.strong=false;sim.events.push({type:'ctMarkEnd',key,x:e.x,y:e.y});}
  }
}
export function clearStatus(e){if(e.status)for(const s of Object.values(e.status)){s.t=0;s.stacks=0;s.strong=false;}}

// F1 chém mục tiêu mang Cốt Ấn: giữ ấn (làm mới thời gian) và ghìm chân. Không tiêu ấn.
export function f1OnMarked(sim,e){
  const s=getStatus(e,'cotAn');if(!s)return;
  s.t=s.dur;e.slowT=Math.max(e.slowT??0,TUNING.ct.mark.f1Slow);
  sim.events.push({type:'ctMarkKeep',x:e.x,y:e.y,stacks:s.stacks,strong:s.strong});
}
// F2 chém mục tiêu mang Cốt Ấn: Nổ Cốt. Ấn càng sâu càng choáng lâu; Cường Ấn thành Cốt Hoa.
export function f2OnMarked(sim,e){return detonateMark(sim,e,'f2');}
// Kích nổ Cốt Ấn (MD2b chuẩn bị cho Bạo Cốt): mọi nguồn chủ động đi qua đây; source ghi vào sự kiện.
export function detonateMark(sim,e,source='f2',{mult=1,stunAdd=0}={}){
  const s=getStatus(e,'cotAn');if(!s)return null;
  const M=TUNING.ct.mark,n=s.stacks,strong=s.strong;
  const dmg=Math.round((n*M.burstPer+(strong?M.burstStrong:0))*mult),stun=(strong?M.strongStun:M.stun[n])+stunAdd;
  e.hp-=dmg;e.flash=0.3;
  if(e.hp>0){e.state='hurt';e.st=-stun;e.lunge=null;e.drag=null;}
  s.t=0;s.stacks=0;s.strong=false;
  if(e.held)e.held=null; // nổ ấn phá vỡ tay đang nắm
  const ev={type:'ctBurst',x:e.x,y:e.y,stacks:n,strong,dmg,stun,source};
  sim.events.push(ev);
  return ev;
}

// ---------- Ngắm: hướng của người chơi trước, tự khóa chỉ hỗ trợ ----------
// aim: điểm trên mặt đất dưới con trỏ (chuột). Có chuột thì chỉ khóa khi Thanh Lang nằm trong nón hẹp quanh hướng ngắm.
// Không có chuột: đang lướt thì ngắm theo hướng lướt (nón rộng hơn), đứng yên thì nhắm Thanh Lang trong tầm.
function ctAim(sim,input,from){
  const h=sim.hero,w=sim.wolf,C=TUNING.ct;
  const alive=w.state!=='dead'&&w.appear>=1;
  let ang,cone,src;
  if(input.aim){ang=Math.atan2((input.aim.y-from.y)*K,input.aim.x-from.x);cone=C.lockCone;src='chuột';}
  else if(Math.hypot(input.x??0,input.y??0)>0.2){ang=Math.atan2(input.y??0,input.x??0);cone=C.lockConeMove;src='lướt';}
  else if(alive&&dist(h,w)<C.range){ang=Math.atan2((w.y-from.y)*K,w.x-from.x);cone=C.lockConeMove;src='tự';}
  else{ang=h.facing<0?Math.PI:0;cone=0;src='mặt';}
  let lock=false,tx=from.x+Math.cos(ang)*C.range,ty=from.y+Math.sin(ang)*C.range/K;
  if(input.aim){const d=Math.hypot(input.aim.x-from.x,(input.aim.y-from.y)*K);if(d>40){tx=input.aim.x;ty=input.aim.y;}}
  if(alive&&cone>0){
    const d=dist(from,w),wa=Math.atan2((w.y-from.y)*K,w.x-from.x);
    if(d<C.range*1.05&&Math.abs(wrap(wa-ang))<cone){
      // đón đầu theo vận tốc sói và tốc độ của tầng đang tụ
      const sp=ctSpec(sim.hero.ct?.tier??1).speed,tf=d/sp;
      const px=w.x+(w.vxs??0)*tf,py=w.y+(w.vys??0)*tf;
      ang=Math.atan2((py-from.y)*K,px-from.x);lock=true;tx=px;ty=py;
    }
  }
  return {ang,lock,tx,ty,src};
}

// Ngự vị: khe hư không lơ lửng ngang vai, lệch về hướng ngắm; mũi xương mọc ra từ đây về phía trước. Góc ngự vị bám theo hướng ngắm có độ trễ để mũi xương "lượn" quanh Đạo Nhân.
function anchorOf(h,orbit){const C=TUNING.ct;return {x:h.x+Math.cos(orbit)*C.orbitR,y:h.y+Math.sin(orbit)*C.orbitR*0.55/K};}

export function ctBusy(h){return !!h.ct;}
// Khởi Cốt được ưu tiên: hủy mũi đang tụ (tan về hư không), mũi đang phóng thì phóng ngay.
export function ctYield(sim){
  const th=sim.hero.ct;if(!th)return;
  if(th.phase==='charge'){sim.events.push({type:'ctCancel',x:th.ax,y:th.ay,tier:th.tier});sim.hero.ct=null;}
  else if(th.phase==='loose')launch(sim,th);
}

export function stepCotThu(sim,input,dt){
  const h=sim.hero,C=TUNING.ct;
  const was=h.ctCd;
  h.ctCd=Math.max(0,h.ctCd-dt);
  // Lệnh nhấn: chỉ đệm khi hồi chiêu sắp xong; nhấn sớm hơn bị bỏ, không tự phóng về sau.
  if(input.ctPress){
    if(h.cast||h.ct)h.ctBuf=0;
    else if(h.ctCd<=C.buffer)h.ctBuf=C.buffer+dt;
    else h.ctBuf=0;
  }
  h.ctBuf=Math.max(0,(h.ctBuf??0)-dt);
  const start=!h.ct&&!h.cast&&h.ctCd<=0&&(input.ctPress||h.ctBuf>0||(input.ctDown&&was>0));
  if(start){
    const a=ctAim(sim,input,h);
    h.ctOrbit=a.ang;
    const pre=takeCotDu(sim);
    h.ct={phase:'charge',t:pre,tier:ctTier(pre),ang:a.ang,lock:a.lock,tx:a.tx,ty:a.ty,src:a.src,released:!input.ctDown,lt:0};
    h.ctBuf=0;
    const p=anchorOf(h,h.ctOrbit);h.ct.ax=p.x;h.ct.ay=p.y;
    sim.events.push({type:'ctForm',x:p.x,y:p.y,ang:a.ang});
  }
  const th=h.ct;
  if(th){
    // ngự vị bám thân và lượn theo hướng ngắm (hướng tính từ thân Đạo Nhân để mục tiêu áp sát không bị ngắm ngược)
    const a=ctAim(sim,input,h);
    if(th.phase==='charge'){
      th.ang=a.ang;th.lock=a.lock;th.tx=a.tx;th.ty=a.ty;th.src=a.src;
      th.t+=dt;if(!input.ctDown)th.released=true;
      const n=ctTier(th.t);if(n!==th.tier){th.tier=n;sim.events.push({type:'ctTier',tier:n,x:th.ax,y:th.ay});}
    }
    h.ctOrbit+=clamp(wrap(th.ang-h.ctOrbit),-C.orbitRate*dt,C.orbitRate*dt);
    const p=anchorOf(h,h.ctOrbit);th.ax=p.x;th.ay=p.y;
    if(Math.abs(Math.cos(th.ang))>0.15)h.facing=Math.cos(th.ang)<0?-1:1;
    if(th.phase==='charge'&&th.released){
      // nhả: Cốt Châm phóng ngay; Lao và Mệnh co về sau (nén lực) rồi mới phóng
      const S=ctSpec(th.tier);
      if(S.windback>0){th.phase='loose';th.lt=0;sim.events.push({type:'ctLoose',tier:th.tier,x:th.ax,y:th.ay,ang:th.ang});}
      else launch(sim,th);
    } else if(th.phase==='loose'){th.lt+=dt;if(th.lt>=ctSpec(th.tier).windback)launch(sim,th);}
  }
  stepBolts(sim,dt);
}

function launch(sim,th){
  const h=sim.hero,C=TUNING.ct,n=th.tier,S=ctSpec(n);
  // hướng bay: từ ngự vị tới điểm ngắm (khớp vệt dẫn); mục tiêu quá gần ngự vị thì giữ hướng từ thân
  const dT=Math.hypot(th.tx-th.ax,(th.ty-th.ay)*K);
  const ang=dT>C.orbitR*1.5?Math.atan2((th.ty-th.ay)*K,th.tx-th.ax):th.ang;th.ang=ang;
  const dx=Math.cos(ang),dy=Math.sin(ang),id=sim.nextId++;
  // cao độ: từ ngự vị hạ dần tới tầm thân mục tiêu ở điểm ngắm, quá điểm ngắm thì cắm xuống đất
  const aimD=clamp(Math.hypot(th.tx-th.ax,(th.ty-th.ay)*K),C.minAim,C.range);
  sim.bolts.push({id,ct:true,n,x:th.ax+dx*S.len,y:th.ay+dy*S.len/K,dx,dy,z:C.z,aimD,trav:S.len,age:0,
    speed:S.speed0??S.speed,dmg:S.dmg,hits:new Set(),pierced:0,lock:th.lock,from:{x:h.x,y:h.y}});
  h.ct=null;
  h.ctCd=S.cd;
  sim.events.push({type:'ctFire',id,tier:n,x:th.ax,y:th.ay,ang:th.ang,lock:th.lock,src:th.src});
}

// Cao độ mũi bay theo quãng đã đi (đường hạ tuyến tính, không trọng lực để quỹ đạo dễ đọc)
// Quá điểm ngắm: mũi nặng (Lao, Mệnh) giữ cao độ lâu hơn nên xuyên thấu rồi mới cắm đất ở xa phía sau.
export function boltZ(b){const C=TUNING.ct,sl=(C.z-C.zHit)/b.aimD;
  return b.trav<=b.aimD?C.z-sl*b.trav:C.zHit-sl*(b.trav-b.aimD)*ctSpec(b.n).after;}

function stepBolts(sim,dt){
  const C=TUNING.ct,w=sim.wolf;
  for(const b of sim.bolts){
    if(!b.ct)continue;
    const S=ctSpec(b.n);
    if(S.accel)b.speed=Math.min(S.speed,b.speed+S.accel*dt);
    // Ấn dẫn cốt: Cốt Châm bẻ hướng nhẹ về mục tiêu đang mang Cốt Ấn
    if(S.home&&getStatus(w,'cotAn')&&w.state!=='dead'&&!b.hits.has('w')){
      const want=Math.atan2((w.y-b.y)*K,w.x-b.x),cur=Math.atan2(b.dy,b.dx),d=wrap(want-cur);
      if(Math.abs(d)<0.6){const na=cur+clamp(d,-S.home*dt,S.home*dt);b.dx=Math.cos(na);b.dy=Math.sin(na);}
    }
    // lúc vừa phóng: quét cả đoạn từ thân Đạo Nhân tới đầu mũi, để mục tiêu áp sát (gần hơn chiều dài mũi) vẫn trúng
    if(b.from){const f=b.from;b.from=null;
      if(w.state!=='dead'&&w.appear>=1){const L=Math.hypot(b.x-f.x,(b.y-f.y)*K),n=Math.ceil(L/8);
        for(let i=0;i<=n;i++){const u=i/n,px=f.x+(b.x-f.x)*u,py=f.y+(b.y-f.y)*u;
          if(Math.hypot(px-w.x,(py-w.y)*K)<S.hitR){const ox=b.x,oy=b.y;b.x=px;b.y=py;hitWolf(sim,b,S);if(!b.done){b.x=ox;b.y=oy;}break;}}}}
    // quét theo đoạn để mũi nhanh không xuyên qua thân sói giữa hai bước
    const step=b.speed*dt,subs=Math.max(1,Math.ceil(step/10));
    for(let k=0;k<subs&&!b.done;k++){
      const ds=step/subs;
      b.x+=b.dx*ds;b.y+=b.dy*ds/K;b.trav+=ds;b.z=boltZ(b);
      if(w.state!=='dead'&&w.appear>=1&&!b.hits.has('w')&&b.z>4&&b.z<C.wolfTop){
        const d=Math.hypot(b.x-w.x,(b.y-w.y)*K);
        if(d<S.hitR)hitWolf(sim,b,S);
      }
      if(b.z<=0||b.trav>C.range+S.len||!inside(b.x,b.y)||ARENA.blocks.some(([bx,by,br])=>b.z<br*2.2&&Math.hypot(b.x-bx,b.y*K-by)<br)){
        b.done=true;b.z=Math.max(0,b.z);
        sim.events.push({type:'ctGround',id:b.id,tier:b.n,x:b.x,y:b.y,z:b.z,dir:Math.atan2(b.dy,b.dx),pierced:b.pierced});
      }
    }
    b.age+=dt;
  }
  if(sim.bolts.some(b=>b.done))sim.bolts=sim.bolts.filter(b=>!b.done);
}

function hitWolf(sim,b,S){
  const w=sim.wolf,M=TUNING.ct.mark;
  b.hits.add('w');
  const prior=getStatus(w,'cotAn');
  // Cốt Mệnh cộng hưởng với ấn có sẵn
  const bonus=b.n===3&&prior?prior.stacks*M.resonance:0;
  const dmg=b.dmg+bonus,dir=Math.atan2(b.dy,b.dx);
  w.hp-=dmg;w.flash=0.04+b.n*0.03;w.hurtDir=dir;
  w.slowT=Math.max(w.slowT??0,S.slow);
  w.push={vx:b.dx*S.knock,vy:b.dy*S.knock/K,lift:0};
  // Cốt Châm ghim: cắt ngang thế vồ của Thanh Lang (phản đòn); Lao, Mệnh làm giật/choáng
  let interrupt=false;
  if(w.hp>0){
    if(w.state==='windup'){w.state='hurt';w.st=-(S.pin??S.stun??0);w.lunge=null;interrupt=true;}
    else if(S.stagger&&w.state!=='leap'){w.st=w.state==='hurt'?Math.min(w.st,-(S.stun??0)):-(S.stun??0);w.state='hurt';}
    else if(w.state==='guard'){w.state='prowl';w.st=0;}
  }
  const ev={type:'ctHit',id:b.id,tier:b.n,x:w.x,y:w.y,bx:b.x,by:b.y,bz:b.z,dir,dmg,interrupt,pierce:S.pierce>0,bonus};
  sim.events.push(ev);
  if(S.pierce>0)b.pierced++;else b.done=true;
  if(S.pierce>0&&b.speed>0)b.speed*=S.drag??1;
  addMark(sim,w,S.mark,!!S.strong);
  if(w.hp<=0&&w.state!=='dead'){w.state='dead';w.st=0;clearStatus(w);sim.kills++;sim.events.push({type:'wolfDown',x:w.x,y:w.y});}
}
