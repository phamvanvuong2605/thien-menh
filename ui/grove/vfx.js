import {metric} from '../../game/grove-map.js';
import {frostBloom,lightning} from './spell-vfx.js';
import {statusTime} from '../../game/grove-status.js';
import {pool} from '../world/lighting.js';
import {graphicsEvent,graphicsProjectile} from './gr-vfx.js';
const angle=face=>Math.atan2(face.y*.72,face.x);
export function duelFootprint(ctx,shape){
  ctx.translate(shape.point.x,shape.point.y);ctx.scale(1,.72);
  if(shape.face)ctx.rotate(Math.atan2(shape.face.y,shape.face.x));
  const r=shape.radius;
  ctx.beginPath();
  if(shape.shape==='line')ctx.roundRect(-r,-r,shape.length+r*2,r*2,r);
  else if(shape.shape==='circle')ctx.arc(0,0,r,0,Math.PI*2);
  else{
    ctx.moveTo(0,0);ctx.arc(0,0,r,-shape.half,shape.half);ctx.closePath();
  }
}

export function groundMarks(ctx,f,sample=foe=>foe){
  for(const foe of f.foes){
    if(!foe.hp)continue;
    if(f.path?.id==='body'&&f.path.until>f.time&&f.path.target===foe.id){
      const {x,y}=sample(foe),radius=foe.radius+15;
      ctx.beginPath();ctx.ellipse(x,y,radius,radius*.43,0,.15,Math.PI-.15);
      ctx.strokeStyle='#ebc486';ctx.lineWidth=2.6;ctx.stroke();
    }
    if(f.target===foe.id){
      const {x,y}=sample(foe);
      ctx.beginPath();ctx.ellipse(x,y,foe.radius+9,foe.radius*.40,0,0,Math.PI*2);
      ctx.strokeStyle='#f5d899';ctx.lineWidth=2;ctx.stroke();
    }
    if(!foe.wind)continue;
    const wind=foe.wind,{point,origin,radius,inner,shape}=wind;
    const start=wind.index?wind.start+wind.marks[wind.index-1]:wind.start;
    const progress=Math.max(0,Math.min(1,(f.time-start)/(wind.ends-start)));
    if(wind.shapes){
      for(const authored of wind.shapes){
        ctx.save();
        duelFootprint(ctx,authored);
        ctx.fillStyle='rgba(174,63,42,'+(.15+.20*progress)+')';
        ctx.strokeStyle='#ffd2a3';ctx.lineWidth=2+progress;
        ctx.fill();ctx.stroke();
        ctx.restore();
      }
      continue;
    }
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
    }else if(shape==='arc'){
      ctx.translate(point.x,point.y);ctx.scale(1,.72);
      ctx.rotate(Math.atan2(wind.face.y,wind.face.x));
      ctx.moveTo(0,0);ctx.arc(0,0,radius,-wind.half,wind.half);ctx.closePath();ctx.fill();ctx.stroke();
      ctx.strokeStyle='#fff0b0';ctx.beginPath();ctx.arc(0,0,radius-4,-wind.half,-wind.half+2*wind.half*progress);ctx.stroke();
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
function swordArc(ctx,event,p,alpha,animated,full){
  const {x,y,face,range,arc,index}=event;
  const cleave=event.kind==='cleave';
  const half=Math.acos(arc??.35);
  const phase=animated?Math.min(1,p*2):.62;
  const turn=Math.atan2(face.y,face.x);
  ctx.save();ctx.translate(x,y);ctx.scale(1,.72);ctx.rotate(turn);
  ctx.globalAlpha=.44*alpha;
  ctx.strokeStyle=cleave?'#a5d9a6':'#aedbc5';ctx.lineWidth=1.5;
  ctx.beginPath();ctx.arc(0,0,range,-half,half);ctx.stroke();
  ctx.restore();

  ctx.save();ctx.translate(x,y-(cleave?27:index===2?40:33));ctx.scale(1,.72);ctx.rotate(turn);
  const leading=-half+(2*half+.20)*phase;
  const width=range*(index===2?.93:.86);
  ctx.globalAlpha=Math.min(1,alpha*1.25);
  ctx.beginPath();ctx.arc(0,0,width,Math.max(-half,leading-1.2),leading);
  ctx.arc(0,0,width*(index===2?.70:.84),leading,Math.max(-half,leading-1.2),true);
  ctx.closePath();
  const light=ctx.createLinearGradient(width*.3,-width,width*.7,width);
  light.addColorStop(0,'#5de3b112');
  light.addColorStop(.49,index===2?'#ffe8b7':'#d8fff3');
  light.addColorStop(1,'#53997472');
  ctx.fillStyle=light;ctx.fill();
  if(cleave&&full&&animated){
    ctx.fillStyle='#bed9a2';
    for(let i=0;i<9;i++){
      const theta=-half+i*.36+phase*.38,radius=range*(.36+(i%4)*.13+p*.19);
      ctx.beginPath();ctx.ellipse(radius*Math.cos(theta),radius*Math.sin(theta),
        3+i%3,1.45,theta+p,0,Math.PI*2);ctx.fill();
    }
  }
  ctx.restore();
}
function ring(ctx,x,y,r,alpha,color){
  ctx.save();ctx.globalAlpha=alpha;ctx.strokeStyle=color;ctx.lineWidth=2;
  ctx.beginPath();ctx.ellipse(x,y,r,r*.55,0,0,Math.PI*2);ctx.stroke();ctx.restore();
}
function enemyImpact(ctx,event,p,alpha,{animated,full,restrained}){
  const {x,y,radius,impact}=event;
  if(!impact)return;
  const earth=impact==='earth',spread=animated?.30+p*.70:.75;
  if(impact!=='sweep')ring(ctx,x,y,radius*spread,.70*alpha,'#f3bd87');
  if(!full)return;
  if(earth)pool(ctx,x,y,radius*spread,radius*.48*spread,'#d19e6b',(restrained?.20:.33)*alpha);
  if(!animated)return;
  ctx.save();ctx.globalAlpha=.65*alpha;
  for(let i=0;i<(earth?12:5);i++){
    const a=i*2.399+event.part;
    const r=radius*spread*(.45+(i%4)*.16);
    const hor=Math.cos(a)*r,ver=Math.sin(a)*r*.60;
    ctx.fillStyle=i%2?'#cbae78':'#77995d';
    ctx.beginPath();ctx.ellipse(x+hor,y+ver-(5+i%5)*Math.sin(p*Math.PI),2+i%3,1.4,a,0,Math.PI*2);ctx.fill();
  }
  ctx.restore();
}
function pathMark(ctx,event,progress,alpha,animated){
  const {id,x,y}=event;
  const lift=animated?progress*10:0;
  ctx.save();
  ctx.translate(x,y-38-lift);
  ctx.globalAlpha=alpha*.9;
  ctx.strokeStyle=id==='spell'?'#c1d9ff':id==='body'?'#f1c78a':'#d2fff1';
  ctx.lineWidth=2;
  ctx.beginPath();
  if(id==='spell'){
    ctx.moveTo(-21,8);ctx.lineTo(-11,-8);ctx.lineTo(0,8);ctx.lineTo(11,-8);ctx.lineTo(21,8);
    ctx.moveTo(0,-13);ctx.lineTo(0,-6);
  }else if(id==='body'){
    ctx.moveTo(-25,-8);ctx.lineTo(-19,7);ctx.lineTo(0,17);ctx.lineTo(19,7);ctx.lineTo(25,-8);
    ctx.moveTo(-16,1);ctx.lineTo(0,10);ctx.lineTo(16,1);
  }else{
    ctx.moveTo(-25,8);ctx.quadraticCurveTo(2,8,24,-11);
    ctx.moveTo(-13,12);ctx.quadraticCurveTo(2,12,15,2);
  }
  ctx.stroke();
  ctx.restore();
}
function flashTrail(ctx,event,progress,alpha,animated){
  ctx.save();
  ctx.translate(event.x,event.y-38);
  ctx.rotate(angle(event.face));
  const charging=event.kind==='flash-focus';
  const spread=charging?(animated?18+18*progress:33):event.range;
  ctx.globalAlpha=alpha*.83;
  ctx.strokeStyle=charging?'#a9ebd6':'#fcf4cf';
  ctx.lineWidth=charging?1.6:2.7;
  ctx.beginPath();
  ctx.moveTo(10,charging?18:0);
  ctx.quadraticCurveTo(spread*.58,charging?23:-9,spread,charging?-12:0);
  ctx.stroke();
  if(!charging){
    ctx.strokeStyle='#91d4bd';ctx.lineWidth=1.1;
    for(const offset of [-1,1]){
      ctx.beginPath();
      ctx.moveTo(spread*.22,offset*9);
      ctx.lineTo(spread*.93,offset*2);
      ctx.stroke();
    }
  }
  ctx.restore();
}
export function effectDuration(kind){
  if(kind==='path-ready'||kind==='path-hit')return .49;
  if(kind==='flash-focus')return .39;
  if(kind==='flash-cut')return .36;
  if(kind==='afterimage')return .24;
  if(kind==='thunder')return .54;
  if(kind==='frost')return .74;
  if(kind==='defeat')return .92;
  if(kind==='enemy-contact')return .43;
  return ['hit','hurt'].includes(kind)?.64:.32;
}
export function combatEffects(ctx,f,events,clock,detail){
  const {animated,full,restrained,graphics}=detail;
  const h=f.hero;
  if(statusTime(h,'ward',f.time)){
    if(full){
      const glass=ctx.createRadialGradient(h.x-13,h.y-48,5,h.x,h.y-36,52);
      glass.addColorStop(0,'#8de4d01d');glass.addColorStop(.77,'#5aa89519');glass.addColorStop(1,'#b6fae396');
      ctx.fillStyle=glass;ctx.beginPath();ctx.ellipse(h.x,h.y-36,36,52,0,0,Math.PI*2);ctx.fill();
    }
    ctx.strokeStyle='#a2f4d6d0';ctx.lineWidth=2.2;
    ctx.beginPath();ctx.ellipse(h.x,h.y-34,35,48,0,-Math.PI*.9,Math.PI*.87);ctx.stroke();
  }
  for(const shot of f.projectiles){
    if(graphics){graphicsProjectile(ctx,shot,detail);continue;}
    if(full)pool(ctx,shot.x,shot.y-30,54,23,'#7bffe7',.39);
    const heading=angle(shot.face);
    if(animated&&full)for(let i=shot.tailCount-1;i>=0;i--){
      const old=shot.tail[(shot.tailIndex-i+shot.tail.length)%shot.tail.length];
      ribbon(ctx,old.x,old.y-30,heading,34-i*3,.22-i*.023);
    }
    ribbon(ctx,shot.x,shot.y-30,heading,47,.90);
    ribbon(ctx,shot.x+shot.face.x*9,shot.y-30+shot.face.y*5,heading,27,.98);
  }
  for(const event of events){
    const {kind,x,y,amount,stamp,face}=event;
    const p=(clock-stamp)/effectDuration(kind);
    const alpha=Math.max(0,1-p);
    const replaced=graphics&&graphicsEvent(ctx,event,p,alpha,detail);
    if(replaced&&kind!=='hit')continue;
    if(kind==='slash'||kind==='cleave')swordArc(ctx,event,p,alpha,animated,full);
    if(kind==='flash-focus'||kind==='flash-cut')flashTrail(ctx,event,p,alpha,animated);
    if(kind==='thunder')lightning(ctx,event,p,alpha,{full,animated});
    if(kind==='frost')frostBloom(ctx,event,p,alpha,{full,animated});
    if(kind==='gale-end'){
      ring(ctx,x,y-24,animated?10+29*p:19,.66*alpha,'#afffff');
      if(event.impact&&full)pool(ctx,x,y-28,43,28,'#c5f9ee',.30*alpha);
    }
    if(kind==='ward-hit')ring(ctx,x,y-34,animated?27+22*p:37,.85*alpha,'#defad5');
    if(kind==='ward-end')ring(ctx,x,y-17,animated?44+25*p:48,.6*alpha,'#83d8bd');
    if(kind==='defeat'&&full)ring(ctx,x,y,animated?12+44*p:28,.55*alpha,'#ffe7ae');
    if(kind==='counter')ring(ctx,x,y-17,animated?23+22*p:35,.95*alpha,'#f6d89e');
    if(kind==='opening')ring(ctx,x,y,animated?12+20*p:24,.67*alpha,'#e8d8a2');
    if(kind==='path-ready'||kind==='path-hit')pathMark(ctx,event,p,alpha,animated);
    if(kind==='interrupt')ring(ctx,x,y-35,27,.8*alpha,'#d7c5ff');
    if(kind==='phase'&&full)pool(ctx,x,y-29,80,45,'#eec789',.28*alpha);
    if(kind==='ready-hit'&&full&&event.id==='strike')ring(ctx,x,y-19,24,.37*alpha,'#f0e2b3');
    if(kind==='cast'&&full)pool(ctx,x,y-43,65,48,'#a4fce3',.50*alpha);
    if(kind==='dash'&&animated&&full)pool(ctx,x,y-4,53+34*p,10+8*p,'#e2c99a',.35*alpha);
    if(kind==='enemy-contact')enemyImpact(ctx,event,p,alpha,{animated,full,restrained});
    if(kind!=='hit'&&kind!=='hurt')continue;
    const hue=kind==='hurt'?'#ff9b7f':event.guarded?'#d2ded5':'#fbdfa1';
    if(full&&!replaced)pool(ctx,x,y-37,event.heavy?48:37,event.heavy?33:27,hue,
      (restrained?(event.heavy?.42:.28):(event.heavy?.64:.50))*alpha);
    if(event.guarded)ring(ctx,x,y-22,21,.82*alpha,'#a8c5bb');
    if(event.heavy&&!event.guarded&&!replaced)ring(ctx,x,y-6,animated?22+46*p:41,.65*alpha,'#e8d0a0');
    ctx.save();ctx.globalAlpha=Math.min(1,alpha*1.7);
    if(animated&&full&&!replaced){
      ctx.strokeStyle=hue;ctx.lineWidth=2;
      const sparks=restrained?(event.heavy?5:3):6;
      for(let index=0;index<sparks;index++){
        const a=index*Math.PI*2/sparks+p*.4;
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
