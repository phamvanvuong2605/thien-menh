// Tân Sinh · A market cat, three carp, and the notches of a water turn.
// This state belongs to the place, not the task ledger: no save, grants, timers
// in real time or analytics. Pausing a panel or the game pauses the animals.
import {bridge,project,streamBank} from './layout.js';
import {distance} from './movement.js';
import {villageNavigation as nav} from './forge-stage.js';
import {picture,ready} from './artwork.js';
import {phases,skies} from './climate.js';
import {pool,shadow} from './lighting.js';
import {waterStir} from '../audio.js';
const catArt=()=>picture('/assets/tan-sinh/life/tam-the.webp');
const waterArt=()=>picture('/assets/tan-sinh/life/giu-nuoc.webp');
export const lifeArt=()=>[catArt(),waterArt()];
const tau=Math.PI*2;
const clip=x=>Math.max(0,Math.min(1,x));
const smooth=x=>{const a=clip(x);return a*a*(3-2*a);};
const point=(x,y)=>({x,y});
const foot=p=>project(p.x,p.y);
const anchors={
  stall:point(8.02,15.71),square:point(9.55,13.76),bridge:point(1.55,14.76),
  eaves:point(8.33,13.75),sun:point(10.35,14.74),bank:point(4.35,14.25)
};
const perch=(name,spot=anchors[name])=>({name,spot});
const heard=new Set(); // Keep a remark once per page, even when a panel remounts the village.
const paws=[353,352,350,350,355,365,312,312];
const catCache=new WeakMap();
function fur(img,light,wet){
  if(light==='day'&&!wet)return img;
  let plates=catCache.get(img);
  if(!plates){plates=new Map();catCache.set(img,plates);}
  const key=light+(wet?'-wet':'');
  if(plates.has(key))return plates.get(key);
  const c=document.createElement('canvas');
  c.width=img.naturalWidth;c.height=img.naturalHeight;
  const b=c.getContext('2d');b.drawImage(img,0,0);
  b.globalCompositeOperation='source-atop';
  b.fillStyle=light==='night'?'#15294986':light==='dawn'?'#f0ae631e':light==='dusk'?'#db823a3d':'#46687912';
  b.fillRect(0,0,c.width,c.height);
  if(wet){b.fillStyle='#32526438';b.fillRect(0,0,c.width,c.height);}
  plates.set(key,c);return c;
}
function drawCat(ctx,c,sky){
  const img=catArt();if(!ready(img))return;
  const mat=fur(img,sky.light,skies[sky.weather].rain>0),p=phases[sky.light];
  const f=c.frame;
  const w=img.naturalWidth/2,h=img.naturalHeight/4;
  const scale=f===5?.081:f===7?.088:.083;
  const x=(f%2)*w,y=Math.floor(f/2)*h;
  const t=sky.moving?sky.t:0;
  pool(ctx,p.length*3,1.4,20,5.2,'#172526',p.shadow*(1-skies[sky.weather].cover*.58));
  shadow(ctx,f===5?10:14,3.9,.52);shadow(ctx,f===5?6.8:10,1.9,.35);
  ctx.scale(c.right?1:-1,1);
  // Keep hind paws on the contact line as the shoulders move.
  const breath=sky.moving&&f>=4?Math.sin(t*(f===7?2.1:3.4))*(f===7?.5:.3):0;
  const start=f===5?246:251;
  ctx.drawImage(mat,x,y,w,h,-start*scale,-paws[f]*scale-breath,512*scale,384*scale+breath);
}
function createCat(){
  const c={pos:anchors.square,right:true,frame:5,destination:perch('square'),path:[],
    dwell:0,wait:2.4,steps:0,cycle:0,escape:0,visitor:false,speed:0};
  function go(goal){
    const steps=nav.route(c.pos,goal.spot);
    if(!steps.length||distance(steps.at(-1),goal.spot)>.03)return false;
    c.destination=goal;c.path=steps;c.dwell=0;c.wait=0;return true;
  }
  function arrive(){
    const name=c.destination.name;
    c.dwell=0;c.speed=0;c.steps=0;c.frame=4;
    c.wait=name==='visitor'?3.35:name==='bridge'?8.8:name==='eaves'?50:
      name==='stall'?5+(c.cycle%3):name==='bank'?1.3:2.5+Math.sin(c.cycle)*.72;
    if(name==='bridge')c.right=c.pos.x<2.4;
    if(name==='visitor')c.visitor=true;
  }
  function consider(pos,pose,quiet,npcs,day,dry,dt){
    const d=distance(c.pos,pos);
    const close=d<3.05&&distance(pos,anchors.square)<3.35;
    c.escape=Math.max(0,c.escape-dt);
    if(!dry||!day&&(!close||c.visitor&&c.dwell>9.4)){
      if(c.destination.name!=='eaves')go(perch('eaves'));
      return;
    }
    if(c.destination.name==='eaves'&&day)go(perch('square'));
    if(c.destination.name==='bridge'&&!c.path.length&&d<.72&&c.dwell>.12){
      go(perch('stall'));c.escape=1.3;return;
    }
    if(d<.86&&(pose==='run'||d<.42)&&!c.escape){
      c.escape=1.8;
      if(c.pos.x<5.7)go(perch(c.pos.x<pos.x?'bridge':'stall'));
      else go(perch(pos.x>c.pos.x?'bridge':'sun'));
      return;
    }
    if(c.path.length)return;
    if(close&&!c.visitor&&quiet>1.05&&d>.85&&d<3.05&&c.dwell>.68){
      const dir=foot(pos).x<foot(c.pos).x?-1:1;
      // Settle to one side of the robe, rather than sliding under it.
      for(const sign of [dir,-dir]){
        const q=point(pos.x-.42*sign+.14,pos.y+.42*sign+.14);
        if(nav.walkable(q)&&npcs.every(n=>distance(n.pos,q)>.62)&&go(perch('visitor',q)))break;
      }
    }
    if(c.path.length||c.dwell<c.wait||!day)return;
    const from=c.destination.name;
    if(from==='visitor'||from==='sun'&&c.cycle%2===0||from==='stall'&&distance(pos,anchors.stall)<3.8){
      go(perch('bridge'));
    }else if(from==='bridge')go(perch('bank'));
    else if(from==='bank')go(perch('stall'));
    else if(from==='stall')go(perch('square'));
    else if(from==='square')go(perch('sun'));
    else go(perch('stall'));
    c.cycle++;
  }
  function update(dt,{pos,pose,quiet,npcs,light,weather}){
    if(dt<=0)return;
    const dry=weather!=='rain'&&weather!=='drizzle',day=light!=='night';
    consider(pos,pose,quiet,npcs,day,dry,dt);
    const goal=c.path[0];
    if(!goal){
      c.dwell+=dt;
      const name=c.destination.name;
      if(name==='visitor')c.right=foot(pos).x>foot(c.pos).x;
      if(c.dwell>.45)c.frame=(name==='eaves'||!day&&name==='visitor')&&c.dwell>1.4?7:name==='bridge'&&c.dwell<5.2?6:
        (name==='stall'||name==='sun')&&c.dwell>2.1?7:name==='bank'?4:5;
      return;
    }
    // Give the traveller the middle of the narrow span. Crouch before
    // crossing if there is no room, then continue rather than teleporting.
    if(c.destination.name==='bridge'&&c.pos.x>pos.x&&pos.x<3.8&&Math.abs(pos.y-bridge.y)<.66&&
        distance(c.pos,pos)<.96&&!c.escape&&pose!=='run'){
      c.frame=6;c.speed=0;c.right=false;return;
    }
    const d=distance(c.pos,goal);
    const pace=c.escape>0?2.97:c.destination.name==='visitor'?1.19:1.51;
    c.speed=Math.min(pace,c.speed+dt*6.7);
    const step=Math.min(c.speed*dt,d);
    if(d>.0001){
      const dx=(goal.x-c.pos.x)*step/d,dy=(goal.y-c.pos.y)*step/d;
      const next=nav.move(c.pos,dx,dy);
      const stride=distance(next,c.pos);
      if(Math.abs(dx-dy)>.0003)c.right=dx>dy;
      c.steps+=stride;c.pos=next;c.frame=Math.floor(c.steps/.195)%4;
    }
    if(distance(c.pos,goal)<.003)c.path.shift();
    if(!c.path.length)arrive();
  }
  return {c,update};
}

function channel(y,f){
  let i=1;
  while(i<streamBank.length-1&&streamBank[i][0]<y)i++;
  const [a,l,r]=streamBank[i-1],[b,ll,rr]=streamBank[i],u=clip((y-a)/(b-a));
  return project((l+u*(ll-l))*(1-f)+(r+u*(rr-r))*f,y);
}
// Small water-turn marker in the village. The marked stele and playable
// sluice in Thanh Trúc Lâm are still distinct, existing story objects.
const tally=channel(15.66,.073);
function turnStone(ctx,{light,t,detailed}){
  const moon=light==='night';
  ctx.save();ctx.translate(tally.x,tally.y);
  const img=waterArt();
  if(!ready(img)){ctx.restore();return;}
  const mat=fur(img,light,true),w=mat.width/2,h=mat.height/2;
  shadow(ctx,21,5,.45);
  ctx.save();ctx.globalAlpha=.18;ctx.scale(1,-.4);
  ctx.drawImage(mat,w,h,w,h,-19,-26,38,31);ctx.restore();
  ctx.drawImage(mat,w,h,w,h,-19,-26,38,31);
  ctx.strokeStyle=moon?'#899f9faa':'#d4ebcb91';ctx.lineWidth=.78;
  ctx.beginPath();ctx.ellipse(0,.1,16.2+Math.sin(t*2.1),2.1,-.075,.15,Math.PI*1.07);ctx.stroke();
  if(detailed){
    for(let i=0;i<5;i++){
      // Petals catch in the wake of the low stone before slipping past.
      const u=(t*.095+.195*i)%1,v=u<.46?u/.46*.41:u<.71?.41+.32*(u-.46):.49+(u-.71)*1.76;
      const p=channel(14.97+v*1.62,.174+.047*Math.sin(3.6*v+i)+.093*Math.sin(Math.PI*v));
      ctx.fillStyle=moon?'#bcc9cfb8':'#f3e6c7d6';
      ctx.beginPath();ctx.ellipse(p.x-tally.x,p.y-tally.y,2.3,1,.72*Math.sin(t+i),0,tau);ctx.fill();
    }
  }
  ctx.restore();
}
function carp(ctx,i,p,angle,t,a,moon,detail){
  if(a<.018)return;
  const img=waterArt();if(!ready(img))return;
  const w=img.naturalWidth/2,h=img.naturalHeight/2;
  const x=w*(i%2),y=h*Math.floor(i/2);
  const length=[27,24,21][i],d=length*.90;
  ctx.save();ctx.translate(p.x,p.y);ctx.globalAlpha=a;
  pool(ctx,1.5,1.7,length*.55,3.8,'#082638',.57);
  ctx.rotate(angle);ctx.scale(1,.82);
  const mat=fur(img,moon?'night':'day',true);
  // The spine bends most at the tail. Reuse the actual painted scale colours
  // and let the river read through the fins rather than drawing labels or icons.
  const cuts=detail?7:1,swim=t*5.2+1.8*i;
  const bend=flex=>2.5*Math.sin(swim+flex*2.4)*flex**2;
  let drift=detail?bend(1):0;
  for(let k=0;k<cuts;k++){
    // Match the slope of adjacent strips, so a moving fin does not split.
    const dx=(k/cuts-.45)*length,next=bend(1-(k+1)/cuts);
    ctx.save();ctx.transform(1,(next-drift)*cuts/length,0,1,dx,drift);
    ctx.drawImage(mat,x+k*w/cuts,y,w/cuts,h,0,-d*.5,length/cuts+.24,d);
    ctx.restore();drift=next;
  }
  ctx.restore();
}
const fishAt=(t,i,arrival,flight)=>{
  // Approach against the current; do not project across either bank.
  const a=t*.87+i*2.4;
  const y=16.9+.35*i-arrival*(1.05+.19*i)+Math.sin(a)*.15+flight*(1.27-i*.15);
  const f=.334+.13*i+.075*Math.cos(a)-.04*flight;
  return channel(y,f);
};
function belowBridge(ctx,s){
  const m=ctx.getTransform?.();
  if(m&&(m.e-375*m.a<0||m.e-722*m.a>ctx.canvas.width||m.f+325*m.d>ctx.canvas.height||m.f+534*m.d<0))return;
  const {t,light,gather,scatter,moving,weather}=s;
  const moon=light==='night',flee=motionFlight(scatter);
  const wet=weather==='rain';
  ctx.save();
  for(let i=0;i<3;i++){
    const v=moving?smooth((gather-i*.13)*1.35):.76;
    const depth=(1-flee)*(wet?.55:1)*(v*.81+.095);
    const p=fishAt(t,i,v,flee),q=fishAt(t+.048,i,clip(v+.013*(1-v)),flee);
    const rot=flee>.03?2.74:Math.atan2(q.y-p.y,q.x-p.x);
    carp(ctx,i,p,rot,t,depth,moon,s.detailed);
    if(scatter>.02&&scatter<1.3&&s.detailed){
      const center=fishAt(t-scatter,i,1,0);
      const u=smooth((scatter-i*.07)/1.14);
      ctx.strokeStyle=moon?'#c4e4f1':'#cceed9';ctx.lineWidth=.9;ctx.globalAlpha=(1-u)*.57;
      ctx.beginPath();ctx.ellipse(center.x,center.y,4+u*23,2+u*8,0,0,tau);ctx.stroke();
    }
  }
  ctx.globalAlpha=1;turnStone(ctx,s);ctx.restore();
}
const motionFlight=t=>t?smooth(t/.79):0;
export function createVillageLife(){
  const {c,update:moveCat}=createCat();
  const s={t:0,gather:0,quiet:0,scatter:0,moving:true,detailed:true,light:'day',weather:'clear',pos:null};
  let line=null;
  function remark(id,key,text){
    if(!heard.has(key))line={id,key,text,t:3.25,life:3.25};
  }
  function update({dt,pos,pose,npcs,light,weather,blocked,moving,detailed,marketBusy=false}){
    line=null;
    s.light=light;s.weather=weather;s.moving=moving;s.detailed=detailed;
    if(blocked)return;
    const walking=pose==='walk'||pose==='run'||s.pos&&distance(s.pos,pos)>.013;
    s.pos=pos;
    if(!moving){
      s.quiet=0;s.gather=0;
      c.frame=weather==='rain'||light==='night'?7:5;
      s.scatter=0;
      return;
    }
    s.t+=dt;
    s.quiet=walking?0:s.quiet+dt;
    const near=distance(bridge,pos)<1.55;
    if(near&&!walking&&s.quiet>1.05&&!s.scatter){
      s.gather=Math.min(1,s.gather+dt*.63);
    }else if(s.gather>.46&&walking&&!s.scatter){
      s.scatter=.001;waterStir();
    }else if(!s.scatter)s.gather=Math.max(0,s.gather-dt*.66);
    if(s.scatter){
      s.scatter+=dt;if(s.scatter>1.35){s.gather=0;s.scatter=0;}
    }
    moveCat(dt,{pos,pose,quiet:s.quiet,npcs,light,weather});
    const lam=npcs.find(n=>n.id==='market'),an=npcs.find(n=>n.id==='elder');
    if(!walking&&s.quiet>.65){
      if(!marketBusy&&lam&&distance(lam.pos,pos)<3.25&&c.destination.name==='bridge'&&distance(lam.pos,c.pos)<3.1&&!c.escape)
        remark('market','tail','Lại ra cầu rình cá rồi.');
      else if(an&&an.station==='board'&&an.pose==='read'&&distance(an.pos,pos)<3.45)
        remark('elder','water','Lượt nước đầu, cho ruộng mới gieo…');
    }
  }
  return {
    update,water:ctx=>belowBridge(ctx,s),
    layers:ctx=>[{p:foot(c.pos),draw:()=>drawCat(ctx,c,s)}],
    takeLine:()=>{if(!line)return null;heard.add(line.key);const l=line;line=null;return l;}
  };
}
