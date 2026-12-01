import {pool,shadow} from '../world/lighting.js';
import {drawContactSpray} from './gr3-sword-light.js';
import {groveSize} from '../../game/grove-map.js';

const depthLayers=new Map();
function depthLayer(full){
  const {width,height}=groveSize;
  const image=document.createElement('canvas');
  image.width=width/2;image.height=height/2;
  const ctx=image.getContext('2d');
  ctx.scale(.5,.5);
  const depth=ctx.createLinearGradient(0,218,0,760);
  depth.addColorStop(0,'#93c8b632');depth.addColorStop(.37,'#bbd6be0d');
  depth.addColorStop(.62,'#17392d00');depth.addColorStop(1,'#122f2749');
  ctx.fillStyle=depth;ctx.fillRect(0,0,width,height);
  if(full){
    pool(ctx,514,522,295,167,'#ffdda0',.19);
    pool(ctx,988,364,247,148,'#85b5a0',.16);
    pool(ctx,356,608,200,129,'#162b2f',.27);
    pool(ctx,931,704,268,191,'#112c25',.33);
  }
  return image;
}

export function graphicsDepth(ctx,full){
  if(!depthLayers.has(full))depthLayers.set(full,depthLayer(full));
  ctx.drawImage(depthLayers.get(full),0,0,groveSize.width,groveSize.height);
}

export function graphicsShadow(ctx,hero,full){
  const {width,depth}=hero?{width:24,depth:5.8}:{width:32,depth:6.5};
  if(full)pool(ctx,8,3,width*1.6,depth*1.65,'#1a2a28',.41);
  shadow(ctx,width,depth,.81);
  shadow(ctx,width*.64,depth*.51,.50);
}

function airfoil(ctx,x,y,heading,length,alpha){
  ctx.save();ctx.translate(x,y);ctx.rotate(heading);ctx.globalAlpha*=alpha;
  const color=ctx.createLinearGradient(-length,0,8,0);
  color.addColorStop(0,'#8bcab800');color.addColorStop(.56,'#a6d8bc71');color.addColorStop(.85,'#ade2cbe5');color.addColorStop(1,'#fff1c4');
  ctx.fillStyle=color;
  ctx.beginPath();ctx.moveTo(-length,-9);ctx.bezierCurveTo(-length*.48,-8,-6,-10,8,0);
  ctx.bezierCurveTo(-7,7,-length*.46,8,-length,11);ctx.bezierCurveTo(-length*.38,1,-length*.36,-2,-length,-9);ctx.fill();
  ctx.strokeStyle='#f0fee4';ctx.lineWidth=1.25;ctx.beginPath();ctx.moveTo(-length*.58,-3);ctx.quadraticCurveTo(-7,-4,7,0);ctx.stroke();
  ctx.restore();
}

export function graphicsProjectile(ctx,shot,{animated,full}){
  const heading=Math.atan2(shot.face.y*.72,shot.face.x);
  if(animated&&full){
    for(let i=shot.tailCount-1;i>=0;i--){
      const previous=shot.tail[(shot.tailIndex-i+shot.tail.length)%shot.tail.length];
      if(i%2===0)airfoil(ctx,previous.x,previous.y-29,heading,28,.20-i*.026);
    }
  }
  airfoil(ctx,shot.x,shot.y-29,heading,47,.94);
}

function branchRing(ctx,x,y,r,alpha,ink){
  ctx.save();ctx.translate(x,y);ctx.scale(1,.48);ctx.globalAlpha*=alpha;
  ctx.strokeStyle=ink;ctx.lineWidth=1.4;
  for(const turn of [0,Math.PI]){
    ctx.beginPath();ctx.arc(0,0,r,.35+turn,2.45+turn);ctx.stroke();
  }
  ctx.restore();
}

export function graphicsEvent(ctx,event,p,alpha,detail){
  const {animated,full}=detail,{kind,x,y}=event;
  if(kind==='slash')return true;
  if(kind==='hit'&&event.swordContact){
    if(detail.swordLight&&detail.swordLight!=='origin'){
      if(animated)drawContactSpray(ctx,event,p,detail.swordLight);
      return true;
    }
    const {x,y}=event.swordContact;
    if(!animated)return true;
    const reach=4+14*p;
    ctx.save();
    ctx.translate(x,y);
    ctx.globalAlpha*=alpha*.78;
    ctx.strokeStyle='#fff1c6';ctx.lineWidth=1.3;ctx.beginPath();
    ctx.moveTo(-reach,-reach*.16);ctx.lineTo(reach,-reach*.45);
    ctx.moveTo(-reach*.27,reach*.58);ctx.lineTo(reach*.28,-reach*.68);
    ctx.stroke();ctx.restore();
    return true;
  }
  if(kind==='hit'){
    const hue=event.guarded?'#c2e0d7':'#ffedbc', age=animated?p:0;
    const spread=7+46*age;
    branchRing(ctx,x,y-19,8+spread,.58*alpha,hue);
    if(full&&animated&&p<.28){
      ctx.save();ctx.translate(x,y-27);ctx.rotate(-.29);ctx.globalAlpha*=.75*alpha;
      ctx.fillStyle='#fff0c7';ctx.beginPath();ctx.moveTo(-22-spread,0);ctx.quadraticCurveTo(-4,-2,0,-8);
      ctx.quadraticCurveTo(4,-2,20+spread,0);ctx.quadraticCurveTo(2,3,0,7);ctx.quadraticCurveTo(-4,2,-22-spread,0);
      ctx.fill();ctx.restore();
    }
    return true;
  }
  if(kind==='flash-focus'){
    const advance=animated?p:.62;
    if(full)pool(ctx,x,y-35,28,34,'#b6fada',.18+.13*advance);
    branchRing(ctx,x,y-35,9+26*(1-advance),.54,'#c5f4d7');
    if(animated&&full)for(let i=0;i<4;i++){
      const angle=i*Math.PI/2+advance*1.25;
      const hor=Math.cos(angle)*(43-29*advance),up=Math.sin(angle)*(28-18*advance);
      ctx.save();ctx.globalAlpha*=.75;ctx.strokeStyle='#dcf7be';ctx.lineWidth=1.25;
      ctx.beginPath();ctx.moveTo(x+hor,y-35+up);ctx.lineTo(x+hor*.81,y-35+up*.81);ctx.stroke();ctx.restore();
    }
    return true;
  }
  if(kind==='path-ready'){
    branchRing(ctx,x,y-6,20+(animated?18*p:0),.8*alpha,'#f4dfa4');
    return true;
  }
  if(kind==='gale-end'){
    branchRing(ctx,x,y-27,6+(animated?17*p:7),.75*alpha,'#c8eddf');
    return true;
  }
  return false;
}

export function graphicsMomentum(ctx,marks,full){
  if(!marks)return;
  ctx.save();ctx.translate(0,5);ctx.lineWidth=1;
  for(let index=0;index<marks;index++){
    ctx.save();ctx.translate((index-(marks-1)/2)*9,(index===1?1:0));ctx.rotate(Math.PI/4);
    ctx.fillStyle=marks===3?'#e8ca8a':'#b7ddc8';ctx.strokeStyle=full?'#294d42':'#254235';
    ctx.fillRect(-2.45,-2.45,4.9,4.9);ctx.strokeRect(-2.45,-2.45,4.9,4.9);ctx.restore();
  }
  ctx.restore();
}
