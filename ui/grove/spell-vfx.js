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
export function spellMarks(ctx,f,aim){
  const a=f.hero.action;
  if(aim){
    ctx.strokeStyle='#d1eeddc6';ctx.lineWidth=1.7;
    ctx.beginPath();ctx.ellipse(aim.x,aim.y,11,6,0,0,Math.PI*2);ctx.stroke();
    ctx.beginPath();ctx.moveTo(aim.x-16,aim.y);ctx.lineTo(aim.x-8,aim.y);ctx.moveTo(aim.x+8,aim.y);ctx.lineTo(aim.x+16,aim.y);ctx.stroke();
  }
  if(!a?.point||a.resolved)return;
  const progress=Math.max(.06,(f.time-a.start)/(a.impact-a.start));
  sigil(ctx,a.point,groveSkills[a.id].radius,'#e0d4ffa8',progress);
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
