// MD2b · Bạch Cốt Trảo — Địa Cốt Phong Tỏa. Logic thuần, chỉ dùng bộ nhớ.
// Một lệnh = một diễn biến khống chế trọn vẹn: địa chấn (mặt đất báo trước) → phá thổ → mở ngón → chụp → siết → thu hồi.
// Khác Cốt Thứ: không tụ lực, không phóng vật thể; sức mạnh nằm ở VỊ TRÍ và THỜI CƠ.
//  - Thanh Lang đang rình chậm cảm nhận địa chấn ngay dưới chân và nhảy né; khi đang lao chạy, dồn thế (vồ, lấy đà, choáng)
//    hoặc mang Cốt Ấn (ấn che giấu địa chấn và rút ngắn thời gian phá thổ). Vì vậy: đặt đón đầu hướng chạy,
//    hoặc bắt đúng nhịp vồ, hoặc ghim ấn trước.
//  - Cốt Ấn KHÔNG bị tiêu: trong lúc bị nắm, ấn được giữ nguyên thời gian (để Bạo Cốt kích sau này).
//    Mỗi tầng ấn nắm lâu và siết mạnh hơn; Cường Ấn thêm lồng gai (Phong Tỏa).
import {K,clamp} from './bone-rig.js';
import {TUNING,inside} from './md1-sim.js';
import {getStatus} from './cot-thu-sim.js';

const dist=(a,b)=>Math.hypot(a.x-b.x,(a.y-b.y)*K);
const alive=w=>w.state!=='dead'&&w.appear>=1;

// Điểm thi triển: chuột chỉ thẳng xuống đất là đặt đúng chỗ đó (người chơi tự đón đầu).
// Con trỏ đặt lên thân sói (hoặc không có chuột) thì tự dự đoán vị trí sói tại lúc chụp.
export function traoTarget(sim,aim){
  const h=sim.hero,w=sim.wolf,R=TUNING.tr;
  const marked=!!getStatus(w,'cotAn');
  const lead=(marked?R.tremorMarked:R.tremor)+R.rise+R.close;
  const predict=()=>{let x=w.x+(w.vxs??0)*lead,y=w.y+(w.vys??0)*lead;if(!inside(x,y)){x=w.x;y=w.y;}return {x,y,auto:true};};
  let p;
  if(aim){p={x:aim.x,y:aim.y,auto:false};if(alive(w)&&dist(p,w)<R.snap)p=predict();}
  else if(alive(w)&&dist(h,w)<R.range*1.1)p=predict();
  else{const f=h.facing<0?-1:1;p={x:h.x+f*150,y:h.y,auto:false};}
  // giới hạn tầm thần niệm
  const d=dist(h,p);if(d>R.range){const k=R.range/d;p={...p,x:h.x+(p.x-h.x)*k,y:h.y+(p.y-h.y)*k};}
  if(!inside(p.x,p.y)){p.x=h.x+(p.x-h.x)*0.6;p.y=h.y+(p.y-h.y)*0.6;}
  return p;
}

export function castTrao(sim,aim){
  const h=sim.hero,R=TUNING.tr;
  if(sim.trao||h.trCd>0)return false;
  const p=traoTarget(sim,aim),w=sim.wolf;
  const s=alive(w)&&dist(p,w)<R.catchRStrong*1.6?getStatus(w,'cotAn'):null;
  sim.trao={x:p.x,y:p.y,t:0,phase:'tremor',auto:p.auto,stacks:s?.stacks??0,strong:!!s?.strong,marked:!!s,sensed:false,tick:0,held:false,hold:0};
  sim.trao.tremor=s?R.tremorMarked:R.tremor;
  h.trCd=R.cd;
  sim.events.push({type:'trCast',x:p.x,y:p.y,hx:h.x,hy:h.y,marked:!!s,strong:!!s?.strong,tremor:sim.trao.tremor});
  return true;
}

function release(sim,tr,why){
  const w=sim.wolf;
  if(tr.held&&w.held){w.held=null;if(w.state!=='dead'){w.state='hurt';w.st=-0.12;w.hurtDir=Math.atan2(w.y-tr.y,w.x-tr.x)||0;}}
  tr.held=false;tr.phase='release';tr.pt=0;
  sim.events.push({type:'trRelease',x:tr.x,y:tr.y,why});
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
  if(tr.phase==='rise'){if(tr.pt>=R.rise){tr.phase='close';tr.pt=0;}return;}
  if(tr.phase==='close'){
    // MD2b.1: trảo quét khép từ vòng mở vào tâm. Sói đi qua vòng bắt trong nhịp chụp (nửa sau) vẫn bị móc vào,
    // nên điểm đặt đáng tin hơn với mục tiêu đang chạy; khống chế vẫn chỉ bắt đầu khi trảo khép xong.
    if(alive(w)&&tr.pt>=R.close*R.sweepFrom)tr.minD=Math.min(tr.minD??Infinity,dist(w,tr));
    if(tr.pt<R.close)return;
    // ngón khép lại: bắt nếu sói ở trong lòng bàn tay (kể cả đang vồ giữa không)
    const s=alive(w)?getStatus(w,'cotAn'):null;
    if(s){tr.stacks=Math.max(tr.stacks,s.stacks);tr.strong=tr.strong||s.strong;}
    const r=tr.strong?R.catchRStrong:tr.stacks?R.catchRMark:R.catchR;
    if(alive(w)&&Math.min(dist(w,tr),tr.minD??Infinity)<r&&!w.held){
      tr.phase='hold';tr.pt=0;tr.held=true;
      tr.hold=tr.strong?R.holdStrong:R.hold+R.holdPer*tr.stacks;
      const dmg=R.dmg+R.dmgPer*tr.stacks;
      w.hp-=dmg;w.flash=0.14;w.lunge=null;w.push=null;w.evade=null;w.slowT=0;
      w.held={by:'trao',ox:w.x-tr.x,oy:w.y-tr.y};w.state='held';w.st=0;
      sim.events.push({type:'trCatch',x:w.x,y:w.y,cx:tr.x,cy:tr.y,dmg,stacks:tr.stacks,strong:tr.strong,air:w.state==='leap'});
      if(w.hp<=0){w.state='dead';w.st=0;w.held=null;sim.kills++;sim.events.push({type:'wolfDown',x:w.x,y:w.y});release(sim,tr,'kill');}
    } else {tr.phase='miss';tr.pt=0;sim.events.push({type:'trMiss',x:tr.x,y:tr.y});}
    return;
  }
  if(tr.phase==='hold'){
    if(w.state==='dead'||!w.held){release(sim,tr,'kill');return;}
    // ghì mục tiêu về lòng bàn tay, siết theo nhịp; ấn được bảo lưu
    w.held.ox*=Math.exp(-dt*10);w.held.oy*=Math.exp(-dt*10);
    w.x=tr.x+w.held.ox;w.y=tr.y+w.held.oy;
    const s=getStatus(w,'cotAn');if(s)s.t=Math.max(s.t,Math.min(s.dur,s.t+dt));
    tr.tick+=dt;
    if(tr.tick>=R.crushEvery){tr.tick-=R.crushEvery;const d=R.crush+(tr.strong?2:0);w.hp-=d;w.flash=0.08;
      sim.events.push({type:'trCrush',x:w.x,y:w.y,dmg:d});
      if(w.hp<=0){w.state='dead';w.st=0;w.held=null;sim.kills++;sim.events.push({type:'wolfDown',x:w.x,y:w.y});release(sim,tr,'kill');return;}}
    if(tr.pt>=tr.hold)release(sim,tr,'time');
    return;
  }
  if(tr.phase==='miss'){if(tr.pt>=R.missLinger){tr.phase='release';tr.pt=0;sim.events.push({type:'trRelease',x:tr.x,y:tr.y,why:'miss'});}return;}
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
