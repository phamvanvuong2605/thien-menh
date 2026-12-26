// Project the actual moving silhouette. Feet and garment still keep their
// painted volume; this low-res shadow never tints other scene layers.
import {phases,skies} from './climate.js';
import {pool} from './lighting.js';
let penumbra;
export function bodyShadow(ctx,source,sw,sh,x,y,w,h,phase,weather,ember=0,mirrored=false) {
  const sky=skies[weather],sun=phases[phase];
  if(!penumbra){penumbra=document.createElement('canvas');penumbra.width=80;penumbra.height=96;}
  const ink=penumbra.getContext('2d');
  ink.globalCompositeOperation='source-over';ink.clearRect(0,0,80,96);
  ink.drawImage(source,0,0,sw,sh,0,0,80,96);
  ink.globalCompositeOperation='source-in';
  ink.fillStyle=phase==='night'?'#070e21':'#18232e';ink.fillRect(0,0,80,96);
  const bounce=(sky.rain??0);
  if(bounce>.10){
    ctx.save();ctx.globalAlpha*=.17*bounce;ctx.transform(1,0,0,-.33,0,0);
    ctx.drawImage(source,0,0,sw,sh,x,y,w,h);ctx.restore();
  }
  ctx.save();ctx.globalAlpha*=sun.shadow*(1-.72*sky.cover)*.68;
  const side=mirrored?-1:1;
  ctx.transform(1,.04*side,-.46*sun.length*side,-.22*sun.length,0,0);
  ctx.drawImage(penumbra,x,y,w,h);ctx.restore();
  if(ember>.18){
    ctx.save();ctx.globalAlpha*=Math.min(.20,ember*.24);
    ctx.transform(1,0,.34*side,-.16,0,0);
    ctx.drawImage(penumbra,x,y,w,h);ctx.restore();
  }
}
export function shoeShadows(ctx,feet,mirror=false,ratio=1){
  for(const foot of feet){
    const lift=foot.lift??0;
    const x=(foot.x+2.1*ratio)*(mirror?-1:1),y=foot.groundY;
    pool(ctx,x,y,ratio*8+lift*.36,ratio*3+lift*.16,'#11191b',.55/(1+lift*.36));
    if(lift<2.4)pool(ctx,x,y,ratio*5.3,ratio*1.3,'#170f0e',.42*(1-lift/2.4));
  }
}

// Light catches the painted silhouette *inside* the cloth, with the same
// incoming angle even when the person turns. Never stroke the dark side.
let edge;
export function rimLight(ctx,w,h,phase,weather,ember=0){
  if(!edge){edge=document.createElement('canvas');edge.width=250;edge.height=256;}
  const nw=Math.ceil(w*.5),nh=Math.ceil(h*.5),c=edge.getContext('2d');
  const night=phase==='night',cover=skies[weather].cover;
  c.globalCompositeOperation='source-over';c.clearRect(0,0,nw,nh);
  c.drawImage(ctx.canvas,0,0,w,h,0,0,nw,nh);
  c.globalCompositeOperation='destination-out';
  const hearth=ember>.3;
  c.drawImage(ctx.canvas,0,0,w,h,(hearth?-1:1)*nh*.009,nh*.01,nw,nh);
  c.globalCompositeOperation='source-in';
  c.fillStyle=hearth?'#ffd07e':phases[phase].light;c.fillRect(0,0,nw,nh);
  ctx.save();ctx.globalCompositeOperation='source-atop';
  ctx.globalAlpha=((night?.54:.37)+.14*ember)*(1-.48*cover);
  ctx.drawImage(edge,0,0,nw,nh,0,0,w,h);ctx.restore();
}
