// MD2c · Bạo Cốt — kết xuất. Chỉ đọc trạng thái mô phỏng (sim.hero.bao, cotDu, Cốt Ấn trên sói) và sự kiện.
// Lõi vụ nổ (gai xương bung từ trong thân, Cốt Hoa khi Cường Ấn) vẫn do cot-thu-than-niem vẽ qua sự kiện ctBurst;
// lớp này thêm phần "dẫn động": nhịp cộng hưởng, dây thần niệm, kéo rối, Chân Bạo / Trảo Bạo, xương trở về thành Cốt Dư.
import {K,C,clamp,hash} from '../../game/ma-dao/bone-rig.js';
import {TUNING} from '../../game/ma-dao/md1-sim.js';
import {getStatus} from '../../game/ma-dao/cot-thu-sim.js';
import {markResonance} from '../../game/ma-dao/bao-cot-sim.js';
import {paintSpear} from './cot-thu-art.js';

const JADE='120,245,195',CORE='225,255,244';
const eOut=u=>1-(1-u)**3;
const FIZZ={nomark:'Chưa gieo Cốt Ấn',far:'Ngoài tầm dẫn',cd:'Cốt lực chưa hồi',none:'Không có mục tiêu'};

export function createBao({fxp,flashes,reduced,onShake,onHitstop,art}){
  const B=TUNING.bao;
  const labels=[],waves=[],flights=[],snaps=[];
  let retract=null; // dây co về tay sau khi nổ
  let peakWas=false;
  const add=p=>fxp.add(p);
  const handOf=h=>({x:h.x+(h.facing??-1)*20,y:h.y*K-74});
  const bodyOf=w=>({x:w.x,y:w.y*K-34});
  const label=(text,x,y,big=false)=>labels.push({text,x,y,age:0,life:big?1.1:0.8,big});

  function onEvent(e,sim){
    const h=sim.hero;
    switch(e.type){
      case 'baoFizzle':label(FIZZ[e.why]??'Không dẫn được',h.x,h.y*K-118);break;
      case 'baoLead':onHitstop(0.015);break;
      case 'baoDrag':onShake(0.8);label('Khiên Cốt',e.x,e.y*K-104);break;
      case 'baoSnap':
        if(e.lost){label('Đứt dây · mất ấn',e.x,e.y*K-104);snaps.push({x0:e.hx,y0:e.hy,x1:e.x,y1:e.y,age:0});
          for(let i=0;i<(reduced?3:10);i++){const u=i/10;add({kind:'chip',x:e.hx+(e.x-e.hx)*u,y:e.hy+(e.y-e.hy)*u,z:50,vx:(hash(i)-0.5)*60,vy:(hash(i+3)-0.5)*30,vz:20+hash(i*2)*40,rot:0,vr:12,life:0.6,size:1.2});}}
        break;
      case 'baoFeed':label('Nén ấn',e.x,e.y*K-96);waves.push({x:e.x,y:e.y,age:0,life:0.35,r0:90,r1:30,inward:true});break;
      case 'ctBurst':{
        if(e.source!=='bao-cot')break;
        const big=e.chan||e.trao;
        onHitstop(e.chan?0.17:e.trao?0.13:0.07);onShake(e.chan?5:e.trao?4:2.2);
        retract={x:e.x,y:e.y,age:0};
        waves.push({x:e.x,y:e.y,age:0,life:e.chan?0.55:0.4,r0:20,r1:e.chan?190:120});
        if(e.chan){waves.push({x:e.x,y:e.y,age:-0.06,life:0.6,r0:10,r1:260,thin:true});flashes.push({x:e.x,y:e.y,age:0,life:0.5,ring:true,big:true});}
        const tag=[e.chan&&'Chân Bạo',e.trao&&'Trảo Bạo',e.dragged&&'Khiên Cốt'].filter(Boolean).join(' · ');
        if(tag)label(tag,e.x,e.y*K-112,big);
        break;}
      case 'baoReturn':
        for(let i=0;i<e.n;i++)flights.push({x0:e.x,y0:e.y,i,n:e.n,age:-0.08-i*0.06,life:0.5,seed:i*7+(e.x|0)});
        break;
      case 'baoDuUse':for(let i=0;i<8;i++){const a=i/8*Math.PI*2;add({kind:'wisp',x:h.x+Math.cos(a)*30,y:h.y+Math.sin(a)*20,z:70,vx:-Math.cos(a)*60,vy:-Math.sin(a)*40,vz:0,drag:2,life:0.4,size:1.4});}break;
      case 'baoDuFade':for(let i=0;i<6;i++)add({kind:'chip',x:h.x,y:h.y,z:80,vx:(hash(i)-0.5)*50,vy:0,vz:20,rot:0,vr:8,life:0.5,size:1.1});break;
    }
  }
  // Vị trí quỹ đạo Cốt Dư quanh Đạo Nhân (thế giới, có độ cao)
  function orbitPos(h,i,n,t){const a=t*2.4+i/n*Math.PI*2;return {x:h.x+Math.cos(a)*58,y:h.y+Math.sin(a)*22/K,z:104+Math.sin(t*3+i)*6,ang:Math.atan2(Math.cos(a)*22*K,-Math.sin(a)*58)};}

  // ---------- Mặt đất: nhịp cộng hưởng của ấn ----------
  function drawGround(ctx,sim,t){
    const w=sim.wolf,s=w&&w.state!=='dead'?getStatus(w,'cotAn'):null;
    for(const v of waves){const u=clamp(v.age/v.life,0,1);if(v.age<0)continue;
      const r=v.inward?v.r0+(v.r1-v.r0)*eOut(u):v.r0+(v.r1-v.r0)*eOut(u);
      ctx.save();ctx.translate(v.x,v.y*K);ctx.scale(1,0.5);ctx.globalCompositeOperation='lighter';
      ctx.beginPath();ctx.arc(0,0,r,0,Math.PI*2);ctx.strokeStyle=`rgba(${v.thin?CORE:JADE},${(1-u)*(v.thin?0.5:0.8)})`;ctx.lineWidth=v.thin?1.5:4*(1-u)+1;ctx.stroke();ctx.restore();}
    if(!s)return;
    const res=markResonance(s),ready=(sim.hero.baoCd??0)<=0;
    const R=40,inWin=res.chan;
    // vòng co vào đúng đỉnh nhịp: chạm vòng ấn = thời điểm Chân Bạo
    const r=R*(1+1.25*(1-res.phase));
    const a=(ready?1:0.35)*(inWin?1:0.55);
    ctx.save();ctx.translate(w.x,w.y*K+2);ctx.scale(1,0.42);ctx.globalCompositeOperation='lighter';
    if(res.phase>0.04){ctx.beginPath();ctx.arc(0,0,r,0,Math.PI*2);ctx.strokeStyle=`rgba(${JADE},${0.42*a})`;ctx.lineWidth=1.6;ctx.stroke();}
    if(inWin){const g=ctx.createRadialGradient(0,0,R*0.6,0,0,R*1.4);g.addColorStop(0,`rgba(${CORE},0)`);g.addColorStop(0.6,`rgba(${CORE},${0.35*a})`);g.addColorStop(1,`rgba(${JADE},0)`);
      ctx.fillStyle=g;ctx.beginPath();ctx.arc(0,0,R*1.4,0,Math.PI*2);ctx.fill();
      ctx.beginPath();ctx.arc(0,0,R+2,0,Math.PI*2);ctx.strokeStyle=`rgba(${CORE},${0.85*a})`;ctx.lineWidth=2.4;ctx.stroke();}
    ctx.restore();
    // nhịp tim của ấn: mỗi đỉnh nhịp bật một gợn nhỏ
    if(inWin&&!peakWas&&ready)waves.push({x:w.x,y:w.y,age:0,life:0.3,r0:R,r1:R*1.5,thin:true});
    peakWas=inWin;
  }
  // ---------- Diễn viên: xương trở về và Cốt Dư quay quanh Đạo Nhân ----------
  function actors(ctx,sim,t){
    const h=sim.hero,out=[],S=art?.spear?.cham;
    const draw=(x,y,z,ang,alpha,glow)=>{const sy=y*K-z*C;
      if(S&&art.on)paintSpear(ctx,S,x,sy,ang,46,{alpha,van:glow,thick:1.5});
      else{ctx.save();ctx.translate(x,sy);ctx.rotate(ang);ctx.globalAlpha*=alpha;ctx.fillStyle='#e8dcc0';ctx.beginPath();ctx.moveTo(15,0);ctx.lineTo(-12,-3);ctx.lineTo(-12,3);ctx.closePath();ctx.fill();ctx.restore();}};
    for(const f of flights){if(f.age<0)continue;const u=clamp(f.age/f.life,0,1),k=eOut(u);
      const o=orbitPos(h,f.i,f.n,t),x=f.x0+(o.x-f.x0)*k,y=f.y0+(o.y-f.y0)*k,z=40+(o.z-40)*k+Math.sin(Math.PI*u)*70;
      const ang=Math.atan2((o.y-f.y0)*K-(o.z-40)*C*0.3,o.x-f.x0)+(1-u)*hash(f.seed)*6;
      out.push({y,draw:()=>draw(x,y,z,ang,1,0.9)});}
    if(h.cotDu&&!flights.length){const n=h.cotDu.n,fade=clamp(h.cotDu.t/0.6,0,1);
      for(let i=0;i<n;i++){const o=orbitPos(h,i,n,t);out.push({y:o.y,draw:()=>draw(o.x,o.y,o.z,o.ang,fade,0.45+0.3*Math.sin(t*6+i))});}}
    return out;
  }
  // ---------- Lớp cộng: dây thần niệm, sức kéo, nhãn ----------
  function thread(ctx,a,b,sag,vib,alpha,t,k){
    for(let i=0;i<3;i++){const off=(i-1)*3,ph=t*40+i*2.1;
      const mx=(a.x+b.x)/2+off+Math.sin(ph)*vib,my=(a.y+b.y)/2+sag*(1+i*0.2)+Math.cos(ph)*vib;
      const ex=a.x+(b.x-a.x)*k,ey=a.y+(b.y-a.y)*k;
      ctx.beginPath();ctx.moveTo(a.x,a.y);ctx.quadraticCurveTo(a.x+(mx-a.x)*k,a.y+(my-a.y)*k,ex,ey);
      ctx.strokeStyle=`rgba(${i===1?CORE:JADE},${alpha*(i===1?0.9:0.5)})`;ctx.lineWidth=i===1?1.4:0.9;ctx.stroke();}
  }
  function drawAdd(ctx,sim,t,dt){
    const h=sim.hero,w=sim.wolf,b=h.bao;
    ctx.save();ctx.globalCompositeOperation='lighter';
    if(b&&w){
      const a=handOf(h),c=bodyOf(w);
      if(b.phase==='lead'){const u=clamp(b.t/B.lead,0,1);thread(ctx,a,c,30*(1-u),0.5,0.4+0.6*u,t,eOut(Math.min(1,u*1.6)));}
      else{const u=clamp(b.dt/B.dragMax,0,1);thread(ctx,a,c,-4,1.5+2.5*u,1,t,1);
        // đất cào dưới chân sói bị kéo
        if(!reduced&&Math.random()<0.7)add({kind:'dirt',x:w.x+(Math.random()-0.5)*40,y:w.y+(Math.random()-0.5)*16,z:1,vx:(Math.random()-0.5)*40,vy:0,vz:30+Math.random()*50,rot:0,vr:6,life:0.4,size:0.8+Math.random()});}
      // hồn lực tụ ở tay và ở ấn
      for(const [p,r,al] of [[a,16,0.5],[c,30,0.4]]){const g=ctx.createRadialGradient(p.x,p.y,0,p.x,p.y,r);g.addColorStop(0,`rgba(${CORE},${al})`);g.addColorStop(1,`rgba(${JADE},0)`);ctx.fillStyle=g;ctx.beginPath();ctx.arc(p.x,p.y,r,0,7);ctx.fill();}
    }
    {const halo=(x,y,z,al)=>{const p={x,y:y*K-z*C},g=ctx.createRadialGradient(p.x,p.y,0,p.x,p.y,18);g.addColorStop(0,`rgba(${CORE},${0.55*al})`);g.addColorStop(1,`rgba(${JADE},0)`);ctx.fillStyle=g;ctx.beginPath();ctx.arc(p.x,p.y,18,0,7);ctx.fill();};
      for(const f of flights){if(f.age<0)continue;const u=clamp(f.age/f.life,0,1),k=eOut(u),o=orbitPos(h,f.i,f.n,t);halo(f.x0+(o.x-f.x0)*k,f.y0+(o.y-f.y0)*k,40+(o.z-40)*k+Math.sin(Math.PI*u)*70,1);}
      if(h.cotDu&&!flights.length)for(let i=0;i<h.cotDu.n;i++){const o=orbitPos(h,i,h.cotDu.n,t);halo(o.x,o.y,o.z,0.6*clamp(h.cotDu.t/0.6,0,1));}}
    if(retract){const a=handOf(h),u=clamp(retract.age/0.16,0,1),c={x:retract.x,y:retract.y*K-34};
      const s={x:c.x+(a.x-c.x)*u,y:c.y+(a.y-c.y)*u};thread(ctx,a,s,0,0,1-u,t,1);}
    for(const s of snaps){const u=clamp(s.age/0.3,0,1),a=handOf(h),c={x:s.x1,y:s.y1*K-34};
      ctx.strokeStyle=`rgba(${JADE},${0.7*(1-u)})`;ctx.lineWidth=1;
      ctx.beginPath();ctx.moveTo(a.x,a.y);ctx.lineTo(a.x+(c.x-a.x)*0.4*(1-u),a.y+(c.y-a.y)*0.4*(1-u)+u*20);ctx.stroke();
      ctx.beginPath();ctx.moveTo(c.x,c.y);ctx.lineTo(c.x+(a.x-c.x)*0.4*(1-u),c.y+(a.y-c.y)*0.4*(1-u)+u*20);ctx.stroke();}
    ctx.restore();
    // nhãn
    for(const l of labels){const u=clamp(l.age/l.life,0,1),y=l.y-eOut(u)*18;
      ctx.save();ctx.globalAlpha=1-u*u;ctx.font=`${l.big?700:600} ${l.big?20:13}px "Noto Serif", Georgia, serif`;ctx.textAlign='center';
      ctx.lineWidth=3;ctx.strokeStyle='rgba(8,14,10,.8)';ctx.strokeText(l.text,l.x,y);ctx.fillStyle=l.big?'#e9fff5':'#bfeedd';ctx.fillText(l.text,l.x,y);ctx.restore();}
    // cập nhật tuổi (theo thời gian thực đã nhân tốc độ)
    for(const L of [labels,waves,flights,snaps])for(const o of L)o.age+=dt;
    if(retract){retract.age+=dt;if(retract.age>0.2)retract=null;}
    for(const L of [labels,waves,flights,snaps]){let j=0;for(const o of L)if(o.age<(o.life??0.3))L[j++]=o;L.length=j;}
  }
  return {onEvent,drawGround,actors,drawAdd};
}
