import {metric} from '../../game/grove-map.js';
import {frostBloom,lightning} from './spell-vfx.js';
import {statusTime} from '../../game/grove-status.js';
import {pool} from '../world/lighting.js';
const angle=face=>Math.atan2(face.y*.72,face.x);

export function groundMarks(ctx,f){
  for(const foe of f.foes){
    if(!foe.hp)continue;
    if(f.target===foe.id){
      ctx.beginPath();ctx.ellipse(foe.x,foe.y,foe.radius+9,foe.radius*.40,0,0,Math.PI*2);
      ctx.strokeStyle='#f5d899';ctx.lineWidth=2;ctx.stroke();
    }
    if(!foe.wind)continue;
    const wind=foe.wind,{point,origin,radius,inner,shape}=wind;
    const progress=Math.min(1,(f.time-wind.start)/(wind.ends-wind.start));
    ctx.save();
    ctx.fillStyle='#bf403c'+Math.round(76+progress*78).toString(16);
    ctx.strokeStyle=wind.interruptible?'#ffb39c':'#ffdb92';ctx.lineWidth=2.6;
    ctx.beginPath();
    if(shape==='line'){
      ctx.translate(origin.x,origin.y);ctx.scale(1,.72);
      ctx.rotate(Math.atan2(wind.face.y,wind.face.x));
      const length=metric(origin,point);
      ctx.roundRect(-radius,-radius,length+2*radius,2*radius,radius);
      ctx.fill();ctx.stroke();
      ctx.strokeStyle='#fff0b0';ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(length*progress,0);ctx.stroke();
    }else{
      ctx.ellipse(point.x,point.y,radius,radius*.72,0,0,Math.PI*2);
      if(inner){
        ctx.moveTo(point.x+inner,point.y);
        ctx.ellipse(point.x,point.y,inner,inner*.72,0,0,Math.PI*2);
      }
      ctx.fill('evenodd');ctx.stroke();
      ctx.strokeStyle='#fff0b0';ctx.beginPath();
      ctx.ellipse(point.x,point.y,radius-4,(radius-4)*.72,0,-Math.PI/2,Math.PI*2*progress-Math.PI/2);
      ctx.stroke();
    }
    ctx.restore();
  }
}
function ribbon(ctx,x,y,a,wide,alpha){
  ctx.save();ctx.translate(x,y);ctx.rotate(a);ctx.globalAlpha=alpha;
  ctx.beginPath();ctx.moveTo(-wide,-wide*.34);ctx.quadraticCurveTo(wide*.70,-wide*.55,wide*.76,wide*.30);
  ctx.quadraticCurveTo(wide*.10,-wide*.24,-wide,-wide*.34);
  ctx.fillStyle='#b5ffec';ctx.fill();ctx.restore();
}
function swordArc(ctx,event,p,alpha,animated){
  const {x,y,face,range,index}=event;
  const width=range*.62,heading=angle(face);
  const angles=[[-1.16,.83],[-1.64,1.55],[-.77,1.35]][index??0];
  const phase=animated?p*.58:0;
  ctx.save();ctx.translate(x+face.x*24,y-25+face.y*15);
  ctx.rotate(heading+(index===2?-.54:index===1?.07:.24));
  ctx.scale(1,index===2?.86:.61);
  ctx.globalAlpha=alpha;
  ctx.beginPath();
  ctx.arc(0,0,width,angles[0]+phase,angles[1]+phase);
  ctx.arc(0,0,width*(index===2?.72:.83),angles[1]+phase,angles[0]+phase,true);
  ctx.closePath();
  const light=ctx.createLinearGradient(width*.3,-width,width*.7,width);
  light.addColorStop(0,'#5de3b116');light.addColorStop(.52,index===2?'#ffe8b7':'#d2fff0');light.addColorStop(1,'#4fcfa077');
  ctx.fillStyle=light;ctx.fill();ctx.restore();
}
function ring(ctx,x,y,r,alpha,color){
  ctx.save();ctx.globalAlpha=alpha;ctx.strokeStyle=color;ctx.lineWidth=2;
  ctx.beginPath();ctx.ellipse(x,y,r,r*.55,0,0,Math.PI*2);ctx.stroke();ctx.restore();
}
export function effectDuration(kind){
  if(kind==='afterimage')return .24;
  if(kind==='thunder')return .54;
  if(kind==='frost')return .74;
  return ['hit','hurt','defeat'].includes(kind)?.64:.32;
}
export function combatEffects(ctx,f,events,clock,{animated,full}){
  const h=f.hero;
  if(statusTime(h,'ward',f.time)){
    if(full)pool(ctx,h.x,h.y-37,55,65,'#7bf6d8',.26);
    ctx.strokeStyle='#a2f4d6d0';ctx.lineWidth=2.4;
    ctx.beginPath();ctx.ellipse(h.x,h.y-34,35,48,0,-Math.PI*.9,Math.PI*.87);ctx.stroke();
  }
  for(const shot of f.projectiles){
    if(full)pool(ctx,shot.x,shot.y-30,57,29,'#7bffe7',.46);
    if(animated&&full)shot.tail?.forEach((old,i)=>ribbon(ctx,old.x,old.y-30,angle(shot.face),34-i*3,.21-i*.024));
    ribbon(ctx,shot.x,shot.y-30,angle(shot.face),51,.95);
  }
  for(const event of events){
    const {kind,x,y,amount,stamp,face}=event;
    const p=(clock-stamp)/effectDuration(kind);
    const alpha=Math.max(0,1-p);
    if(kind==='slash')swordArc(ctx,event,p,alpha,animated);
    if(kind==='cleave'){
      swordArc(ctx,{...event,index:1,range:event.range*1.22},p,alpha,animated);
      if(full)ring(ctx,x+face.x*39,y+face.y*25,animated?35+69*p:74,.5*alpha,'#b0ecca');
    }
    if(kind==='thunder')lightning(ctx,event,p,alpha,{full,animated});
    if(kind==='frost')frostBloom(ctx,event,p,alpha,{full,animated});
    if(kind==='gale-end')ring(ctx,x,y-24,animated?10+29*p:19,.66*alpha,'#afffff');
    if(kind==='ward-hit')ring(ctx,x,y-34,animated?27+22*p:37,.85*alpha,'#defad5');
    if(kind==='ward-end')ring(ctx,x,y-17,animated?44+25*p:48,.6*alpha,'#83d8bd');
    if(kind==='defeat'&&full)ring(ctx,x,y,animated?12+44*p:28,.55*alpha,'#ffe7ae');
    if(kind==='counter')ring(ctx,x,y-17,animated?23+22*p:35,.95*alpha,'#f6d89e');
    if(kind==='interrupt')ring(ctx,x,y-35,27,.8*alpha,'#d7c5ff');
    if(kind==='phase'&&full)pool(ctx,x,y-29,80,45,'#eec789',.28*alpha);
    if(kind==='ready-hit'&&full&&event.id==='strike')ring(ctx,x,y-19,24,.37*alpha,'#f0e2b3');
    if(kind==='cast'&&full)pool(ctx,x,y-43,65,48,'#a4fce3',.50*alpha);
    if(kind==='dash'&&animated&&full)pool(ctx,x,y-4,53+34*p,10+8*p,'#e2c99a',.35*alpha);
    if(kind==='enemy-swipe'&&full)pool(ctx,x,y,event.heavy?80:53,event.heavy?57:33,'#f18b64',.52*alpha);
    if(kind!=='hit'&&kind!=='hurt')continue;
    const hue=kind==='hurt'?'#ff9b7f':'#fbdfa1';
    if(full)pool(ctx,x,y-37,37,27,hue,.55*alpha);
    ctx.save();ctx.globalAlpha=Math.min(1,alpha*1.7);
    if(animated&&full){
      ctx.strokeStyle=hue;ctx.lineWidth=2;
      for(let index=0;index<6;index++){
        const a=index*Math.PI/3+p*.4;
        const px=Math.cos(a),py=Math.sin(a);
        ctx.beginPath();ctx.moveTo(x+px*(12+p*20),y-38+py*(8+p*13));
        ctx.lineTo(x+px*(25+p*29),y-38+py*(18+p*23));ctx.stroke();
      }
    }
    ctx.font='800 24px system-ui';ctx.textAlign='center';ctx.strokeStyle='#211c18';ctx.lineWidth=4;ctx.fillStyle=hue;
    const elevation=y-55-(animated?p*32:0);
    ctx.strokeText(String(amount),x+15,elevation);ctx.fillText(String(amount),x+15,elevation);
    ctx.restore();
  }
}
