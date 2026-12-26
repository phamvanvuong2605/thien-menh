import {groveSkills} from '../../game/content.js';
import {pool} from '../world/lighting.js';

export function sigil(ctx,point,radius,color,progress=1){
  const {x,y}=point;
  ctx.save();ctx.translate(x,y);ctx.scale(1,.72);
  ctx.strokeStyle=color;ctx.lineWidth=2;
  ctx.beginPath();ctx.arc(0,0,radius,0,Math.PI*2);ctx.stroke();
  ctx.beginPath();ctx.arc(0,0,radius-6,-Math.PI/2,-Math.PI/2+Math.PI*2*progress);ctx.stroke();
  for(let i=0;i<8;i++){
    ctx.rotate(Math.PI/4);
    ctx.beginPath();ctx.moveTo(radius-13,0);ctx.lineTo(radius-5,-4);ctx.lineTo(radius-2,0);ctx.lineTo(radius-5,4);ctx.closePath();ctx.stroke();
  }
  ctx.restore();
}
export function spellMarks(ctx,f,aim,{full=true,animated=true}={}){
  const a=f.hero.action;
  if(aim){
    ctx.strokeStyle='#d1eeddc6';ctx.lineWidth=1.7;
    ctx.beginPath();ctx.ellipse(aim.x,aim.y,11,6,0,0,Math.PI*2);ctx.stroke();
    ctx.beginPath();ctx.moveTo(aim.x-16,aim.y);ctx.lineTo(aim.x-8,aim.y);ctx.moveTo(aim.x+8,aim.y);ctx.lineTo(aim.x+16,aim.y);ctx.stroke();
  }
  if(!a?.point||a.resolved)return;
  const progress=Math.min(1,Math.max(.06,(f.time-a.start)/(a.impact-a.start)));
  sigil(ctx,a.point,groveSkills[a.id].radius,a.id==='frost'?'#adf2ffa8':'#e0d4ffa8',progress);
  if(!full||!animated)return;
  const {x,y}=a.point;
  if(a.id==='thunder'){
    const crawl=28+progress*18;
    ctx.save();ctx.lineWidth=1.5;ctx.strokeStyle='#d9c4ffa9';
    for(let i=0;i<4;i++){
      const a=f.time*4+i*Math.PI/2,dx=Math.cos(a)*crawl,dy=Math.sin(a)*crawl*.66;
      ctx.beginPath();ctx.moveTo(x+dx,y+dy-14);ctx.lineTo(x+dx*.68,y+dy*.63-7);
      ctx.lineTo(x+dx*.84,y+dy*.69+3);ctx.lineTo(x+dx*.34,y+dy*.35);ctx.stroke();
    }
    ctx.restore();
  }else pool(ctx,x,y,groveSkills[a.id].radius*.74,29,'#b4e7ee',.17*progress);

}
function bolt(ctx,x,y,width,height){
  ctx.beginPath();ctx.moveTo(x+width,y-height);
  ctx.lineTo(x-width*.35,y-height*.79);ctx.lineTo(x+width*.25,y-height*.56);
  ctx.lineTo(x-width*.65,y-height*.34);ctx.lineTo(x+width*.32,y-height*.23);ctx.lineTo(x,y);
  ctx.stroke();
}
export function lightning(ctx,event,progress,alpha,{full,animated}){
  const {x,y,radius}=event;
  const spread=animated?.47+progress*.53:.68;
  sigil(ctx,event,radius*spread,'#d2bcf0'+Math.round(Math.min(1,alpha)*160).toString(16).padStart(2,'0'));
  ctx.save();ctx.globalAlpha=alpha;
  if(full)pool(ctx,x,y-14,radius,38,'#d8bdff',.54);
  if(progress<.64||!animated){
    ctx.lineJoin='round';ctx.strokeStyle='#856ecd';ctx.lineWidth=9;
    bolt(ctx,x,y-4,31,164);
    ctx.strokeStyle='#f2eaff';ctx.lineWidth=3.5;bolt(ctx,x,y-4,31,164);
    if(full){
      ctx.strokeStyle='#c3b8f2';ctx.lineWidth=2;
      bolt(ctx,x-31,y-5,-19,94);bolt(ctx,x+35,y-10,22,82);
    }
  }
  ctx.restore();
}


function iceShard(ctx,x,y,w,h,alpha){
  ctx.save();ctx.globalAlpha=alpha;
  ctx.translate(x,y);
  const face=ctx.createLinearGradient(-w,0,w,-h);
  face.addColorStop(0,'#55aec8');face.addColorStop(.8,'#dafbff');face.addColorStop(1,'#f3feff');
  ctx.fillStyle=face;ctx.strokeStyle='#c4edff';ctx.lineWidth=1;
  ctx.beginPath();ctx.moveTo(-w,0);ctx.lineTo(-w*.85,-h*.58);ctx.lineTo(w*.18,-h);
  ctx.lineTo(w,-h*.44);ctx.lineTo(w*.72,0);ctx.closePath();ctx.fill();ctx.stroke();
  ctx.strokeStyle='#2a91ad';ctx.beginPath();ctx.moveTo(w*.18,-h);ctx.lineTo(-w*.07,-h*.47);ctx.lineTo(w*.30,0);ctx.stroke();
  ctx.restore();
}
export function frostBloom(ctx,event,progress,alpha,{full,animated}){
  const {x,y,radius}=event;
  if(full)pool(ctx,x,y,radius*1.11,radius*.52,'#a5ddf1',.36*alpha);
  const bloom=animated?Math.min(1,progress*5):1;
  const count=full?10:5;
  for(let i=0;i<count;i++){
    const angle=i*Math.PI*(3-Math.sqrt(5));
    const distance=radius*(.27+(i%4)*.166);
    const height=(17+(i%3)*9)*bloom;
    iceShard(ctx,x+Math.cos(angle)*distance,y+Math.sin(angle)*distance*.63,5+i%3,height,.88*alpha);
  }
}
export function rootedMarks(ctx,f,time,sample=foe=>foe){
  for(const foe of f.foes){
    if(!foe.hp)continue;
    const point=sample(foe);
    if((foe.status.slow??0)>f.time){
      for(const [dx,dy] of [[-21,0],[19,3],[-4,6]])iceShard(ctx,point.x+dx,point.y+dy,3.7,13,.76);
    }
    if((foe.status.stun??0)<=f.time)continue;
    const y=point.y-(foe.id==='wolf'?64:104);
    ctx.save();ctx.strokeStyle='#f0dcff';ctx.lineWidth=1.7;
    for(let i=0;i<3;i++){
      const angle=time*2.7+i*2.094;
      const x=point.x+22*Math.cos(angle),z=y+8*Math.sin(angle);
      ctx.beginPath();ctx.moveTo(x-3,z);ctx.lineTo(x+3,z);ctx.moveTo(x,z-3);ctx.lineTo(x,z+3);ctx.stroke();
    }
    ctx.restore();
  }
}
