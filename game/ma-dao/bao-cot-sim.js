// MD2c · Bạo Cốt — Dẫn Cốt Bạo Phát. Logic thuần, chỉ dùng bộ nhớ.
// Cốt Ấn không còn là "bom chờ F2 chạm vào": đó là cốt lực Đạo Nhân đã gieo vào thân địch, và chỉ Đạo Nhân dẫn động được nó.
//  - NHẤN (Dẫn Bạo): dây thần niệm căng trong khoảnh khắc rồi cốt lực nổ từ bên trong thân địch.
//  - GIỮ (Khiên Cốt): giật cốt lực như dây rối — kéo địch về phía con trỏ (không có chuột: về phía Đạo Nhân).
//    Kéo làm ấn cạn nhanh; cạn trước khi buông thì dây đứt, mất ấn. Buông tay (hoặc hết sức kéo) thì nổ.
//  - CỘNG HƯỞNG: ấn đập theo nhịp kể từ lúc gieo/làm mới. Kích đúng đỉnh nhịp → Chân Bạo (nổ mạnh hơn, choáng lâu hơn).
//  - TRẢO BẠO: địch đang bị Ma Trảo nắm thì trảo đâm vào cùng lúc nổ: cộng lực, trảo vỡ theo vụ nổ.
//  - HẤP CỐT: xương vụn bay về Đạo Nhân thành Cốt Dư; lần Cốt Thứ kế tiếp được tụ sẵn (Lao, hoặc Mệnh nếu đủ cốt).
// F2 không còn tự nổ ấn ở chế độ này: chém trúng thì NÉN ẤN (+1 tầng). sim.baoMode='f2' giữ hành vi cũ để đối chiếu.
import {K,clamp} from './bone-rig.js';
import {TUNING} from './md1-sim.js';
import {getStatus,addMark,detonateMark} from './cot-thu-sim.js';

const dist=(a,b)=>Math.hypot(a.x-b.x,(a.y-b.y)*K);
const alive=w=>w&&w.state!=='dead'&&w.appear>=1;

// Pha cộng hưởng của ấn: 0 tại đỉnh nhịp (lúc gieo/làm mới và mỗi chu kỳ sau đó). Trả {phase, near, chan}.
export function markResonance(s){
  const B=TUNING.bao;if(!s)return {phase:0,near:1,chan:false};
  const age=Math.max(0,s.dur-s.t),ph=(age%B.period)/B.period,near=Math.min(ph,1-ph)*B.period;
  return {phase:ph,near,chan:near<=B.window};
}

export function baoReady(sim){
  const h=sim.hero,w=sim.wolf,B=TUNING.bao;
  if((h.baoCd??0)>0)return 'cd';
  if(!alive(w))return 'none';
  if(!getStatus(w,'cotAn'))return 'nomark';
  if(dist(h,w)>B.range)return 'far';
  return 'ok';
}

function endDrag(w){if(w.drag){w.drag=null;if(w.state==='dragged'){w.state='hurt';w.st=-0.05;}}}

function burst(sim,b){
  const h=sim.hero,w=sim.wolf,B=TUNING.bao,s=getStatus(w,'cotAn');
  endDrag(w);
  if(!alive(w)||!s){h.bao=null;return null;}
  const res=markResonance(s),chan=res.chan;
  const trao=!!(w.held&&w.held.by==='trao');
  const mult=(chan?B.chanMult:1)*(trao?B.traoMult:1)*(b.dragged?B.dragMult:1);
  const n=s.stacks,strong=s.strong;
  const ev=detonateMark(sim,w,'bao-cot',{mult,stunAdd:(chan?B.chanStun:0)+(trao?B.traoStun:0)});
  if(!ev){h.bao=null;return null;}
  Object.assign(ev,{chan,trao,dragged:!!b.dragged,near:res.near,hx:h.x,hy:h.y});
  // Chân Bạo hất địch văng ra (theo hướng từ Đạo Nhân), nổ trong tay trảo thì không văng
  if(chan&&!trao&&w.hp>0){const a=Math.atan2(w.y-h.y,w.x-h.x);w.push={vx:Math.cos(a)*B.chanKnock,vy:Math.sin(a)*B.chanKnock};}
  // Hấp Cốt: xương vụn trở về thành Cốt Dư
  const du=Math.min(3,Math.max(1,n+(chan?1:0)+(strong?1:0)));
  h.cotDu={n:du,t:B.duDur};
  sim.events.push({type:'baoReturn',x:w.x,y:w.y,hx:h.x,hy:h.y,n:du});
  if(w.hp<=0&&w.state!=='dead'){w.state='dead';w.st=0;sim.kills++;sim.events.push({type:'wolfDown',x:w.x,y:w.y});}
  h.bao=null;h.baoCd=B.cd;
  return ev;
}

export function stepBao(sim,input,dt){
  const h=sim.hero,w=sim.wolf,B=TUNING.bao;
  h.baoCd=Math.max(0,(h.baoCd??0)-dt);
  if(h.cotDu){h.cotDu.t-=dt;if(h.cotDu.t<=0){h.cotDu=null;sim.events.push({type:'baoDuFade',x:h.x,y:h.y});}}
  if(input.baoPress&&!h.bao){
    const why=baoReady(sim);
    if(why!=='ok'){sim.events.push({type:'baoFizzle',x:h.x,y:h.y,why});}
    else{h.bao={t:0,phase:'lead',released:!input.baoDown,dragged:false,dt:0};
      sim.events.push({type:'baoLead',x:w.x,y:w.y,hx:h.x,hy:h.y});}
  }
  const b=h.bao;if(!b)return;
  b.t+=dt;if(!input.baoDown)b.released=true;
  const s=getStatus(w,'cotAn');
  if(!alive(w)||!s){endDrag(w);h.bao=null;if(alive(w))sim.events.push({type:'baoSnap',x:w.x,y:w.y,hx:h.x,hy:h.y});return;}
  if(b.phase==='lead'){
    // giữ quá ngưỡng nhấn → Khiên Cốt (trừ khi địch đang bị trảo nắm: trảo giữ, chỉ nổ)
    if(!b.released&&b.t>=B.tap&&!w.held){b.phase='drag';b.dt=0;b.dragged=true;sim.events.push({type:'baoDrag',x:w.x,y:w.y,stacks:s.stacks});}
    else if(b.released&&b.t>=B.lead){burst(sim,b);}
    return;
  }
  if(b.phase==='drag'){
    b.dt+=dt;
    // kéo về con trỏ (hoặc về Đạo Nhân); sức kéo theo số tầng ấn; ấn cạn nhanh
    const to=input.aim??{x:h.x,y:h.y};
    w.drag={tx:to.x,ty:to.y,speed:B.dragSpeed[s.stacks]+(s.strong?B.dragStrong:0)};
    w.lunge=null;w.state='dragged';
    s.t-=dt*(B.dragDrain-1);
    if(s.t<=0){ // dây đứt: mất ấn, không nổ
      s.t=0;s.stacks=0;s.strong=false;endDrag(w);h.bao=null;h.baoCd=B.cd*0.5;
      sim.events.push({type:'baoSnap',x:w.x,y:w.y,hx:h.x,hy:h.y,lost:true});return;}
    if(b.released||b.dt>=B.dragMax)burst(sim,b);
  }
}

// Thanh Lang bị Khiên Cốt kéo: gọi từ stepWolf trước AI thường. Trả vận tốc hoặc null.
export function wolfBaoState(sim,w,dt){
  const d=w.drag;if(!d||w.state==='dead')return null;
  const dx=d.tx-w.x,dy=(d.ty-w.y)*K,L=Math.hypot(dx,dy);
  w.state='dragged';
  if(L<6)return {vx:0,vy:0};
  const sp=Math.min(d.speed,L*8);
  w.face=Math.atan2(-dy,-dx); // bị kéo lùi: mặt hướng ngược chiều kéo, chân cào đất
  return {vx:dx/L*sp,vy:dy/L*sp/K};
}

// F2 chém trúng mục tiêu mang ấn: chế độ MD2c nén ấn (+1 tầng, làm mới), chế độ 'f2' nổ ấn như MD2a.
export function f2OnMarkedBao(sim,e){
  if(sim.baoMode==='f2')return detonateMark(sim,e,'f2');
  const s=getStatus(e,'cotAn');if(!s)return null;
  addMark(sim,e,TUNING.bao.f2Feed);
  sim.events.push({type:'baoFeed',x:e.x,y:e.y});
  return null;
}
// Cốt Dư: lần tụ Cốt Thứ kế tiếp bắt đầu ở tầng cao (gọi khi bắt đầu tụ). Trả thời gian tụ ban đầu.
export function takeCotDu(sim){
  const h=sim.hero,C=TUNING.ct;if(!h.cotDu)return 0;
  const n=h.cotDu.n;h.cotDu=null;
  sim.events.push({type:'baoDuUse',x:h.x,y:h.y,n});
  return n>=3?C.tier3:C.tier2;
}
