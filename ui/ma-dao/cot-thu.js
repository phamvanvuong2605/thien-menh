// MD2a · Cốt Thứ (骨刺): hình mũi xương, ngưng tụ, đường bay, ghim, cắm đất.
// Thân xương, hồn hỏa, vệt bay và va chạm là các lớp riêng để vận động độc lập.
import {K,clamp,hash} from '../../game/ma-dao/bone-rig.js';
import {TUNING} from '../../game/ma-dao/md1-sim.js';
import {LIGHT} from './bone-paint.js';

const IV={hi:'#f7f0dc',mid:'#ddd0b0',lo:'#a49274',deep:'#5f5444',line:'rgba(40,32,22,.85)'};

// Mũi Cốt Thứ: thân thuôn, rãnh giữa, ba tầng gai ngược, chuôi khớp xương.
// (x,y) là tâm, ang là hướng mũi; spin tạo cảm giác xoay quanh trục (gai một bên ngắn lại).
export function drawSpike(ctx,x,y,ang,L,{alpha=1,spin=0,cut=1,ash=0}={}){
  if(alpha<=0.01)return;
  ctx.save();ctx.translate(x,y);ctx.rotate(ang);ctx.globalAlpha*=alpha;
  // hồ sơ: đuôi tước xơ → bụng phình ở 30% → thuôn dài tới mũi kim
  const W=L*0.06,base=-L*0.5,tip=L*0.5,start=base,end=cut; // cut<1: phần mũi đã ngập vào vật thể
  const prof=u=>W*(u<0.3?0.55+0.45*Math.sin(u/0.3*Math.PI/2):Math.pow(1-(u-0.3)/0.7,1.15));
  const rot=Math.cos(spin),lightUp=(-Math.sin(ang)*LIGHT.x+Math.cos(ang)*LIGHT.y)<0; // nắng chiếu mặt y−?
  const S=18,top=[],bot=[];
  for(let i=0;i<=S;i++){const u=i/S*end,t=base+u*L,w=prof(u);top.push([t,-w*(0.85+0.15*rot)]);bot.push([t,w*(0.85-0.15*rot)]);}
  const col=ash?['#5e5a52','#8a867d','#a8a49a']:[IV.deep,IV.mid,IV.hi];
  const grad=()=>{const g=ctx.createLinearGradient(0,lightUp?-W:W,0,lightUp?W:-W);g.addColorStop(0,col[2]);g.addColorStop(0.45,col[1]);g.addColorStop(1,col[0]);return g;};
  // gai ngược: nhỏ, đặc, vểnh về sau, so le hai bên
  const barbs=[[0.62,1,0.55],[0.47,-1,0.75],[0.36,1,0.9],[0.24,-1,0.7]].filter(([u])=>u<end-0.05);
  for(const [u,side,r] of barbs){
    const t=base+u*L,w=prof(u)*(side<0?0.85-0.15*rot:0.85+0.15*rot),len=L*0.16*r;
    ctx.beginPath();ctx.moveTo(t+L*0.03,side*w*0.6);ctx.quadraticCurveTo(t-len*0.35,side*(w+len*0.12),t-len,side*(w+len*0.42));ctx.lineTo(t-L*0.035,side*w*0.85);ctx.closePath();
    ctx.fillStyle=grad();ctx.fill();ctx.strokeStyle=IV.line;ctx.lineWidth=0.55;ctx.stroke();
  }
  // thân
  ctx.beginPath();ctx.moveTo(top[0][0],top[0][1]);for(const p of top)ctx.lineTo(p[0],p[1]);
  for(let i=bot.length-1;i>=0;i--)ctx.lineTo(bot[i][0],bot[i][1]);
  // đuôi tước xơ (răng cưa) khi không cắm
  if(cut>=0.98){const b0=bot[0],t0=top[0];for(let k=1;k<4;k++){const yy=b0[1]+(t0[1]-b0[1])*k/4;ctx.lineTo(base-(k%2?L*0.05:L*0.015),yy);}}
  ctx.closePath();ctx.fillStyle=grad();ctx.fill();ctx.strokeStyle=IV.line;ctx.lineWidth=0.7;ctx.lineJoin='round';ctx.stroke();
  // sống gờ và sáng mép, vân xương
  const ridge=lightUp?-0.25:0.25;
  ctx.beginPath();for(let i=2;i<S;i++){const p=top[i],q=bot[i];const yy=p[1]+(q[1]-p[1])*(0.5+ridge*0.6);i>2?ctx.lineTo(p[0],yy):ctx.moveTo(p[0],yy);}
  ctx.strokeStyle='rgba(255,252,240,.7)';ctx.lineWidth=0.6;ctx.stroke();
  for(let k=0;k<3;k++){const u=0.12+k*0.16;if(u>end-0.03)continue;const t=base+u*L,w=prof(u);ctx.beginPath();ctx.moveTo(t,-w*0.6);ctx.lineTo(t+L*0.03,w*0.5);ctx.strokeStyle='rgba(80,64,46,.45)';ctx.lineWidth=0.45;ctx.stroke();}
  ctx.restore();
}
// Hồn hỏa quấn thân mũi (lớp cộng, tách khỏi thân xương)
export function drawSpikeFlame(ctx,x,y,ang,L,t,k=1,seed=0){
  if(k<=0.01)return;
  ctx.save();ctx.translate(x,y);ctx.rotate(ang);ctx.globalCompositeOperation='lighter';
  for(let j=0;j<3;j++){
    ctx.beginPath();
    for(let i=0;i<=12;i++){const u=i/12,px=-L*0.7+u*L*0.95,py=Math.sin(u*9+t*22+j*2.1+seed)*L*0.06*(1-u*0.5);i?ctx.lineTo(px,py):ctx.moveTo(px,py);}
    ctx.strokeStyle=`rgba(${j?'110,245,195':'210,255,240'},${(j?0.3:0.45)*k})`;ctx.lineWidth=j?1.6:0.8;ctx.stroke();
  }
  ctx.scale(1,0.22);const g=ctx.createRadialGradient(-L*0.15,0,0,-L*0.15,0,L*0.55);g.addColorStop(0,`rgba(90,240,180,${0.2*k})`);g.addColorStop(1,'rgba(90,240,180,0)');
  ctx.fillStyle=g;ctx.beginPath();ctx.arc(-L*0.15,0,L*0.55,0,7);ctx.fill();ctx.scale(1,1/0.22);
  ctx.restore();
}

export function createCotThu({fxp,flashes,reduced,onShake,onHitstop}){
  const U=TUNING.thu,L=64,Z=U.z*0.9;
  const vis=new Map();     // id → {trail:[], start:{x,y}, spin}
  const stuck=[];          // mũi cắm đất
  let embeds=[];           // mũi ghim trên Thanh Lang (tọa độ tương đối)
  let form=null;           // ngưng tụ đang diễn ra
  let lastHand=null;
  const impacts=[];

  function onEvent(e,sim){
    switch(e.type){
      case 'thuStart':form={t0:sim.t};break;
      case 'thuFire':
        e.ids.forEach((id,i)=>{const fp=form?.slots?.[i];vis.set(id,{trail:[],start:fp?{x:fp.x,y:fp.y}:null,spin:hash(id)*6,born:sim.t});});
        form=null;
        if(!reduced)for(let i=0;i<10;i++){const a=e.ang+(hash(i+sim.t)-0.5)*1.2;fxp.add({kind:'wisp',x:e.x+Math.cos(a)*30,y:e.y+Math.sin(a)*30/K,z:60,vx:Math.cos(a)*-60,vy:Math.sin(a)*-60/K,vz:20,drag:3,life:0.4,size:1.3});}
        onShake(e.n===3?1.6:0.8);
        break;
      case 'thuHit':{
        onHitstop(e.pierce?0.025:0.04);onShake(e.pierce?1.8:1.3);
        const z=Z;
        impacts.push({x:e.bx,y:e.by*K-z,ang:e.dir,age:0,pierce:e.pierce});
        for(let i=0;i<(reduced?3:9);i++){const a=e.dir+(hash(i+e.id)-0.5)*1.4;
          fxp.add({kind:'shard',x:e.bx,y:e.by,z:z+hash(i)*14,vx:Math.cos(a)*(110+hash(i*7)*150),vy:Math.sin(a)*(110+hash(i*7)*150)/K,vz:40+hash(i*3)*90,rot:hash(i)*6,vr:(hash(i*9)-0.5)*30,life:0.7,size:2.4+hash(i*2)*2.6});}
        for(let i=0;i<(reduced?2:8);i++){const a=e.dir+(hash(i*5+e.id)-0.5)*0.9;fxp.add({kind:'wisp',x:e.bx,y:e.by,z,vx:Math.cos(a)*190,vy:Math.sin(a)*190/K,vz:(hash(i)-0.4)*60,drag:5,life:0.42,size:1.5});}
        if(e.embed){const w=e.wolfRef;embeds.push({id:e.id,ox:(e.bx-e.x)*0.6-Math.cos(e.dir)*6,oz:38+hash(e.id)*14,ang:e.dir,mir:e.mir,t:0});if(embeds.length>U.embedMax)embeds.shift();}
        vis.get(e.id)&&e.embed&&vis.delete(e.id);
        break;}
      case 'thuGround':{
        const v=vis.get(e.id);vis.delete(e.id);
        stuck.push({x:e.x,y:e.y,ang:e.dir,age:0,seed:e.id});
        for(let i=0;i<(reduced?2:6);i++)fxp.add({kind:'dirt',x:e.x,y:e.y,z:2,vx:Math.cos(e.dir)*60+(hash(i+e.id)-0.5)*80,vy:(Math.sin(e.dir)*60+(hash(i*3+e.id)-0.5)*60)/K,vz:70+hash(i)*90,rot:0,vr:8,life:0.8,size:0.8+hash(i)*1.1});
        fxp.add({kind:'dust',x:e.x,y:e.y,z:2,life:0.6,size:9});
        break;}
      case 'thuBurst':
        onHitstop(0.06);onShake(3.2);
        flashes.push({x:e.x,y:e.y,age:0,life:0.6,ring:true});
        for(let i=0;i<(reduced?6:8+e.n*6);i++){const a=hash(i*3+e.x)*Math.PI*2;fxp.add({kind:'shard',x:e.x,y:e.y,z:38,vx:Math.cos(a)*(150+hash(i)*180),vy:Math.sin(a)*(150+hash(i)*180)/K,vz:80+hash(i*5)*140,rot:hash(i)*6,vr:20,life:0.9,size:3+hash(i*2)*3});}
        for(let i=0;i<(reduced?4:16);i++){const a=hash(i*7+e.y)*Math.PI*2;fxp.add({kind:'wisp',x:e.x,y:e.y,z:40,vx:Math.cos(a)*120,vy:Math.sin(a)*120/K,vz:40+hash(i)*80,drag:2.5,life:0.8,size:1.8});}
        embeds=[];
        break;
      case 'thuShatter':embeds.shift();break;
      case 'thuFade':{const g=embeds.shift();if(g)for(let i=0;i<4;i++)fxp.add({kind:'chip',x:e.x,y:e.y,z:g.oz,vx:(hash(i+g.id)-0.5)*60,vy:0,vz:30,rot:0,vr:10,life:0.6,size:1.4});break;}
      case 'wolfDown':case 'wolfBack':embeds=[];break;
    }
  }

  // Ngưng tụ quanh tay: mảnh xương xoáy vào, mũi lớn dần theo số tầng tụ lực
  function drawForming(ctx,sim,hand,t){
    const th=sim.hero.thu;
    if(!th||th.phase!=='charge'||!hand){if(form)form.slots=form.slots??[];return;}
    form=form??{t0:sim.t};
    const n=th.tier,ang=th.ang,dx=Math.cos(ang),dy=Math.sin(ang),nx=-dy,ny=dx;
    const offs=n===1?[0]:n===2?[-0.55,0.55]:[-1,0,1];
    // thứ tự hình thành: mũi đầu ở 0,05 s, mũi thứ hai ở tier2, mũi thứ ba khi tụ đủ
    const order=n===1?[0]:n===2?[0,1]:[1,0,2],starts=[0.05,U.tier2,U.full];
    form.slots=offs.map((o,i)=>{
      const since=th.t-starts[order.indexOf(i)];
      const g=clamp(since/0.22,0,1);
      const x=hand.x+dx*60+nx*o*15,y=hand.y+dy*60*0.6+ny*o*11-2;
      // mảnh xương hội tụ
      if(g<1)for(let k=0;k<5;k++){const a=k*1.26+i+t*6,r=(1-g)*26+2;ctx.save();ctx.globalAlpha=g*0.9+0.1;ctx.translate(x+Math.cos(a)*r,y+Math.sin(a)*r*0.6);ctx.rotate(a*2);
        ctx.fillStyle=IV.mid;ctx.beginPath();ctx.moveTo(-3,0);ctx.lineTo(0,-1.3);ctx.lineTo(3.5,0);ctx.lineTo(0,1.3);ctx.closePath();ctx.fill();ctx.strokeStyle=IV.line;ctx.lineWidth=0.4;ctx.stroke();ctx.restore();}
      const shake=th.t>=U.full?Math.sin(t*70+i)*0.6:0;
      drawSpike(ctx,x+shake,y,ang,L*(0.35+0.65*g),{alpha:g,spin:t*3+i});
      return {x,y,g,ang};
    });
    lastHand=hand;
  }
  function drawFormingGlow(ctx,sim,t){
    const th=sim.hero.thu;if(!th||th.phase!=='charge'||!form?.slots)return;
    for(const s of form.slots){drawSpikeFlame(ctx,s.x,s.y,s.ang,L*(0.35+0.65*s.g),t,s.g*(0.6+0.4*Math.sin(t*14)),s.x);}
    if(th.t>=U.full){const s=form.slots[Math.floor(form.slots.length/2)];ctx.save();ctx.globalCompositeOperation='lighter';
      const r=16+Math.sin(t*20)*2;const g=ctx.createRadialGradient(s.x,s.y,0,s.x,s.y,r);g.addColorStop(0,'rgba(200,255,235,.5)');g.addColorStop(1,'rgba(80,230,170,0)');ctx.fillStyle=g;ctx.beginPath();ctx.arc(s.x,s.y,r,0,7);ctx.fill();ctx.restore();}
  }
  // Ngắm: vệt dẫn trên mặt đất và dấu khóa mục tiêu
  function drawAim(ctx,sim,t){
    const th=sim.hero.thu;if(!th||th.phase!=='charge')return;
    const h=sim.hero,x0=h.x,y0=h.y*K,ang=th.ang;
    const len=Math.min(U.range,th.lock?Math.hypot(th.tx-h.x,(th.ty-h.y)*K):U.range);
    ctx.save();ctx.globalCompositeOperation='lighter';ctx.setLineDash([6,7]);ctx.lineDashOffset=-t*40;
    ctx.strokeStyle=`rgba(120,245,195,${th.lock?0.5:0.28})`;ctx.lineWidth=1.4;
    ctx.beginPath();ctx.moveTo(x0+Math.cos(ang)*30,y0+Math.sin(ang)*30);ctx.lineTo(x0+Math.cos(ang)*len,y0+Math.sin(ang)*len);ctx.stroke();ctx.setLineDash([]);
    if(th.lock){const w=sim.wolf,cx=w.x,cy=w.y*K;ctx.translate(cx,cy);ctx.scale(1,0.45);ctx.rotate(t*1.5);
      for(let i=0;i<3;i++){ctx.rotate(Math.PI*2/3);ctx.beginPath();ctx.moveTo(30,0);ctx.quadraticCurveTo(38,8,30,16);ctx.strokeStyle='rgba(200,255,235,.75)';ctx.lineWidth=2;ctx.stroke();}
      ctx.beginPath();ctx.arc(0,0,34,0,7);ctx.strokeStyle='rgba(120,245,195,.35)';ctx.lineWidth=1;ctx.stroke();}
    ctx.restore();
  }
  // Mũi đang bay (thân xương + bóng trên đất); vệt và hồn hỏa vẽ ở lớp cộng
  function boltScreen(b,v,sim){
    const sx=b.x,sy=b.y*K-Z;
    if(v?.start){const k=clamp((sim.t-v.born)/0.07,0,1);return {x:v.start.x+(sx-v.start.x)*k,y:v.start.y+(sy-v.start.y)*k};}
    return {x:sx,y:sy};
  }
  function drawWorld(ctx,sim,t,dt){
    // mũi cắm đất: nghiêng theo hướng bay, rung nhẹ khi vừa cắm, vỡ vụn sau 1,6 s
    for(let i=stuck.length-1;i>=0;i--){const s=stuck[i];s.age+=dt;
      if(s.age>1.6){for(let k=0;k<(reduced?2:5);k++)fxp.add({kind:'chip',x:s.x,y:s.y,z:8,vx:(hash(k+s.seed)-0.5)*40,vy:(hash(k*2+s.seed)-0.5)*30/K,vz:30+hash(k)*30,rot:0,vr:10,life:0.6,size:1.4});stuck.splice(i,1);continue;}
      const wob=Math.exp(-s.age*12)*Math.sin(s.age*60)*0.12,c=Math.cos(s.ang);
      const a=(c>=0?0.62:Math.PI-0.62)+wob,fade=clamp((1.6-s.age)/0.3,0,1);
      const gx=s.x,gy=s.y*K;
      ctx.save();ctx.globalAlpha=0.3*fade;ctx.fillStyle='#141a10';ctx.beginPath();ctx.ellipse(gx-6,gy+1,14,3,0,0,7);ctx.fill();ctx.restore();
      drawSpike(ctx,gx-Math.cos(a)*L*0.22,gy-Math.sin(a)*L*0.22,a,L,{cut:0.72,alpha:fade,spin:s.seed,ash:s.age>1.2?1:0});
    }
    for(const b of sim.bolts){if(b.ct)continue;
      let v=vis.get(b.id);if(!v)vis.set(b.id,v={trail:[],start:null,spin:hash(b.id)*6,born:sim.t});
      const p=boltScreen(b,v,sim),ang=Math.atan2(b.dy,b.dx);
      v.trail.push({x:p.x,y:p.y});if(v.trail.length>12)v.trail.shift();
      ctx.save();ctx.globalAlpha=0.28;ctx.fillStyle='#141a10';ctx.translate(b.x,b.y*K);ctx.rotate(ang);ctx.beginPath();ctx.ellipse(0,0,L*0.45,2.2,0,0,7);ctx.fill();ctx.restore();
      drawSpike(ctx,p.x,p.y,ang,L,{spin:v.spin+t*14});
    }
    for(const id of [...vis.keys()])if(!sim.bolts.some(b=>b.id===id))vis.delete(id);
  }
  function drawAdd(ctx,sim,t){
    ctx.save();ctx.globalCompositeOperation='lighter';
    // va chạm: tia ngọc tỏa theo hướng xuyên, vòng xung nhỏ
    for(let i=impacts.length-1;i>=0;i--){const m=impacts[i];m.age+=1/60;const k=m.age/0.28;if(k>=1){impacts.splice(i,1);continue;}
      ctx.save();ctx.translate(m.x,m.y);ctx.rotate(m.ang);
      for(let j=0;j<7;j++){const a=(j-3)*0.32,r0=6+k*10,r1=r0+(m.pierce&&j===3?46:18+hash(j)*10)*(1-k*0.5);
        ctx.strokeStyle=`rgba(${j===3?'235,255,245':'110,245,195'},${(1-k)*0.85})`;ctx.lineWidth=j===3?2:1.2;ctx.beginPath();ctx.moveTo(Math.cos(a)*r0,Math.sin(a)*r0);ctx.lineTo(Math.cos(a)*r1,Math.sin(a)*r1);ctx.stroke();}
      ctx.scale(0.5,1);ctx.beginPath();ctx.arc(0,0,6+k*20,0,7);ctx.strokeStyle=`rgba(160,255,220,${(1-k)*0.6})`;ctx.lineWidth=1.5;ctx.stroke();
      ctx.restore();}
    for(const b of sim.bolts){if(b.ct)continue;const v=vis.get(b.id);if(!v||v.trail.length<2)continue;
      const tr=v.trail,ang=Math.atan2(b.dy,b.dx),nx=-Math.sin(ang),ny=Math.cos(ang);
      // dải hồn khí thuôn, lõi trắng
      for(const [wid,col] of [[5,'rgba(70,220,160,'],[2,'rgba(230,255,245,']]){
        ctx.beginPath();
        tr.forEach((q,i)=>{const w=wid*(i/tr.length);i?ctx.lineTo(q.x+nx*w,q.y+ny*w):ctx.moveTo(q.x,q.y);});
        for(let i=tr.length-1;i>=0;i--){const q=tr[i],w=wid*(i/tr.length);ctx.lineTo(q.x-nx*w,q.y-ny*w);}
        ctx.closePath();const g=ctx.createLinearGradient(tr[0].x,tr[0].y,tr.at(-1).x,tr.at(-1).y);g.addColorStop(0,col+'0)');g.addColorStop(1,col+(wid>3?'.45)':'.7)'));ctx.fillStyle=g;ctx.fill();
      }
      // sợi khí xoắn quanh đường bay
      ctx.beginPath();tr.forEach((q,i)=>{const o=Math.sin(i*1.3+t*30+b.id)*4*(i/tr.length);i?ctx.lineTo(q.x+nx*o,q.y+ny*o):ctx.moveTo(q.x,q.y);});
      ctx.strokeStyle='rgba(140,255,210,.35)';ctx.lineWidth=1;ctx.stroke();
      const p=tr.at(-1);drawSpikeFlame(ctx,p.x,p.y,ang,L,t,0.9,b.id);
    }
    ctx.restore();
  }
  // Mũi ghim trên Thanh Lang: vẽ sau sói, theo hướng lật của sói
  function drawEmbedded(ctx,sim,t){
    const w=sim.wolf;if(w.state==='dead'||!embeds.length)return;
    const mir=Math.cos(w.face)>0?-1:1;
    for(const g of embeds){g.t+=1/60;
      const flip=g.mir!==mir,ox=flip?-g.ox:g.ox,ang=flip?Math.PI-g.ang:g.ang;
      const x=w.x+ox,y=w.y*K-g.oz;
      drawSpike(ctx,x-Math.cos(ang)*L*0.85*0.12,y-Math.sin(ang)*L*0.85*0.12,ang,L*0.85,{cut:0.62,spin:g.id});
      ctx.save();ctx.globalCompositeOperation='lighter';const k=0.5+0.3*Math.sin(t*9+g.id);
      const gr=ctx.createRadialGradient(x,y,0,x,y,9);gr.addColorStop(0,`rgba(140,255,210,${0.5*k})`);gr.addColorStop(1,'rgba(80,230,170,0)');ctx.fillStyle=gr;ctx.beginPath();ctx.arc(x,y,9,0,7);ctx.fill();ctx.restore();
    }
  }
  return {onEvent,drawForming,drawFormingGlow,drawAim,drawWorld,drawAdd,drawEmbedded,get embeds(){return embeds;}};
}
