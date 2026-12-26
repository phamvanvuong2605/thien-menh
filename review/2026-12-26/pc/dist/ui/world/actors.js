import {drawElderProbeFrame} from './elder-probe.js';
import {clothRig} from './people-cloth.js';
import {strideFeet,travelRig} from './people-travel.js';
import {bodyShadow,rimLight,shoeShadows} from './people-light.js';
import {swordArt,swordWorldFrame} from './sword-art.js';
import {cinematic,picture,ready} from './artwork.js';
import {phases,skies} from './climate.js';
import {pool,shadow} from './lighting.js';

const heroes=['teal','ink','amber'];
const villagers=['elder','merchant','keeper','smith','hermit'];
const size={w:280,h:364};
const cycle=Math.PI*2;
const layerWidth=500,layerHeight=360;
// Pixel offsets sampled at the feet of the existing front/rear walk and run cells.
// Both outfits retain the same alpha masks.
const footOffsets={
  teal:{walk:{11:2,15:2},run:{0:-1,1:-1}},
  ink:{walk:{1:3,3:-4,5:3,7:-2,11:1,15:2},run:{1:2,5:-1,8:-1,9:-1}},
  amber:{walk:{1:1,3:1,5:2,7:1,11:1},run:{1:1,3:1,5:2}}
};
const atlas=(name,pose)=>picture('/assets/motion/'+name+'-'+pose+'.webp');
const tailored=(name,pose)=>picture('/assets/cultivator/'+name+'-'+pose+'.webp');
const heroImage=(name,pose,outfit,motion=false)=>{
  const base=motion?atlas:cinematic;
  if(outfit==='cultivator'){
    const img=tailored(name,pose);
    if(ready(img))return img;
  }
  return motion?base(name,pose):base(name+'-'+pose);
};
const first=(img)=>({img,x:0,y:0,w:img.naturalWidth,h:img.naturalHeight});
let layer;

export function combatMovementArt(style,outfit){
  if(style===0&&outfit==='swordrobe')return [swordArt('world'),swordArt('motion')];
  const name=heroes[style];
  const portraits=['idle','back','meditate'].map(pose=>
    outfit==='cultivator'?tailored(name,pose):cinematic(name+'-'+pose));
  return [...portraits,...['walk','run'].map(pose=>outfit==='cultivator'?tailored(name,pose):atlas(name,pose))];
}
export function loadActors(style,outfit){
  const name=heroes[style];
  const required=combatMovementArt(style,outfit);
  if(!(style===0&&outfit==='swordrobe')){
    for(const pose of ['idle','back','meditate','walk-a','walk-b'])heroImage(name,pose,outfit);
    for(const pose of ['walk','run','greet'])heroImage(name,pose,outfit,true);
  }
  for(const npc of villagers.slice(0,4)) {
    cinematic(npc);
    atlas(npc,'routine');
  }
  return required;
}
export function strideFrame(progress){
  const revolution=progress/cycle;
  return Math.floor((revolution-Math.floor(revolution))*8);
}
function heroFrame(name,pose,direction,progress,outfit){
  if(name==='teal'&&outfit==='swordrobe')return swordWorldFrame(pose,direction,progress);
  const rear=direction.y<0;
  const idle=heroImage(name,rear?'back':'idle',outfit);
  const front=heroImage(name,'idle',outfit);
  if(pose==='meditate'){
    const img=heroImage(name,'meditate',outfit);
    if(ready(img))return {...first(img),height:64,quiet:true};
  }
  if(pose==='talk'){
    const img=heroImage(name,'greet',outfit,true);
    if(ready(img))return {img,x:0,y:rear?size.h:0,...size,height:98};
  }
  if(pose==='walk'||pose==='run'){
    let atlasPose=pose,sheet=heroImage(name,pose,outfit,true);
    if(!ready(sheet)){atlasPose='walk';sheet=heroImage(name,atlasPose,outfit,true);}
    const frame=strideFrame(progress);
    const foot=footOffsets[name][atlasPose][frame+(rear?8:0)]??0;
    if(ready(sheet))return {img:sheet,x:frame*size.w,y:rear?size.h:0,...size,height:98,foot};
    if(!rear){
      const fallback=heroImage(name,strideFrame(progress)<4?'walk-a':'walk-b',outfit);
      if(ready(fallback))return {...first(fallback),height:96};
    }
  }
  const img=ready(idle)?idle:front;
  return ready(img)?{...first(img),height:96,quiet:pose==='idle'}:null;
}
function residentFrame(name,pose,progress){
  const img=name==='hermit'?null:atlas(name,'routine');
  const acting=pose==='work'||pose==='read'||pose==='meditate';
  if(img&&ready(img) && (pose==='walk'||acting)){
    const frame=acting?4:Math.floor(strideFrame(progress)/2);
    return {img,x:size.w*frame,y:0,...size,height:pose==='meditate'?57:75};
  }
  const fallback=cinematic(name);
  return ready(fallback)?{...first(fallback),height:74,quiet:true}:null;
}

function colorFrame(ctx,w,h,phase,weather,localLight){
  const sky=skies[weather],light=phases[phase];
  ctx.globalCompositeOperation='source-atop';
  const color=ctx.createLinearGradient(w*.20,0,w,h);
  if(phase==='night'){
    color.addColorStop(0,'#9ec5ee39');
    color.addColorStop(.48,'#2439596b');
    color.addColorStop(1,'#14203183');
  }else{
    const tint=phase==='dawn'?'28':phase==='dusk'?'43':'11';
    color.addColorStop(0,light.light+tint);
    color.addColorStop(1,'#253b4915');
  }
  ctx.fillStyle=color;ctx.fillRect(0,0,w,h);
  if(sky.cover){
    ctx.globalAlpha=sky.cover*.29;ctx.fillStyle='#42515f';ctx.fillRect(0,0,w,h);
    ctx.globalAlpha=1;
  }
  if(localLight>.03){
    const spill=ctx.createLinearGradient(w,0,0,h);
    spill.addColorStop(0,'#ffd18c');spill.addColorStop(1,'#ffd18c00');
    ctx.globalAlpha=localLight*.53;ctx.fillStyle=spill;ctx.fillRect(0,0,w,h);
    ctx.globalAlpha=1;
  }
  ctx.globalCompositeOperation='source-over';
}

function drawFrame(ctx,sprite,mirror,progress,phase,weather,localLight,inspection,village=false) {
  const {img,x,y,w,h,height,quiet,foot=0}=sprite;
  const density=Math.min(inspection?3.55:2.5,layerWidth*h/(height*w));
  const dh=Math.round(height*density),dw=Math.min(layerWidth,Math.round(dh*w/h));
  if(!layer){
    layer=document.createElement('canvas');
    layer.width=layerWidth;layer.height=layerHeight;
  }
  const c=layer.getContext('2d');
  c.clearRect(0,0,dw,dh);
  c.save();
  if(mirror){c.translate(dw,0);c.scale(-1,1);}
  if(typeof sprite.elderProbe==='number')drawElderProbeFrame(c,img,dw,dh,sprite.elderProbe);
  else if(village&&quiet&&progress){
    // One affine breath, hinged at the sole: no sliced edges in hair or sleeves.
    const breath=Math.sin(progress*1.08)+.22*Math.sin(progress*2.1);
    c.translate(dw/2,dh);
    c.transform(1,0,.0045*breath,1+.006*breath,0,0);
    c.drawImage(img,x,y,w,h,-dw/2,-dh,dw,dh);
  }else if(quiet&&progress){
    // Leave feet planted and animate the upper garment with narrow aligned strips.
    for(let i=0;i<12;i++){
      const low=i/12,offset=Math.sin(progress*1.35+low*.6)*(1-low)**1.45*1.45;
      c.drawImage(img,x,y+h*low,w,h/12,offset,dh*low,dw,dh/12+.42);
    }
  }else c.drawImage(img,x,y,w,h,0,0,dw,dh);
  c.restore();
  colorFrame(c,dw,dh,phase,weather,localLight);
  if(village)rimLight(c,dw,dh,phase,weather,localLight);
  const width=height*w/h;
  if(village)bodyShadow(ctx,layer,dw,dh,-width/2,-height+foot*height/h,width,height,phase,weather,localLight);
  ctx.drawImage(layer,0,0,dw,dh,-width/2,-height+foot*height/h,width,height);
}

let traveller;
function drawTraveller(ctx,img,name,hero,direction,progress,running,stepVec,phase,weather,localLight){
  const width=400,height=460,scale=(hero?98:75)/364,mirror=direction.x<0;
  if(!traveller){
    traveller=document.createElement('canvas');traveller.width=width;traveller.height=height;
  }
  const c=traveller.getContext('2d');
  c.clearRect(0,0,width,height);
  const feet=strideFeet(progress,stepVec,running,!hero);
  c.save();c.translate(width/2,20);if(mirror)c.scale(-1,1);c.translate(-140,0);
  if(name==='teal')travelRig(c,img,direction.y<0,progress,feet,running);
  else clothRig(c,img,name,direction.y<0,progress,feet,running);
  c.restore();
  colorFrame(c,width,height,phase,weather,localLight);
  rimLight(c,width,height,phase,weather,localLight);
  const x=-width*scale/2,y=-379*scale;
  bodyShadow(ctx,traveller,width,height,x,y,width*scale,height*scale,phase,weather,localLight);
  shoeShadows(ctx,feet,mirror,hero?1:.77);
  ctx.drawImage(traveller,x,y,width*scale,height*scale);
}
export function drawActor(ctx,style,direction,progress,pose='idle',options={}){
  const {phase='day',weather='clear',localLight=0,outfit='traveler',inspection=false}=options;
  const hero=style<heroes.length;
  const sprite=hero?heroFrame(heroes[style],pose,direction,progress,outfit):residentFrame(villagers[style-heroes.length],pose,progress);
  const light=phases[phase],coverage=skies[weather].cover;
  // Tight contact shadow plus a softer penumbra in the same direction as the trees.
  pool(ctx,hero?6*light.length:5*light.length,3,hero?33:26,hero?11:8,'#14222b',light.shadow*(1-.5*coverage));
  const moving=pose==='walk'||pose==='run';
  if(options.village&&typeof Path2D==='function'&&moving&&style<7&&!(style===0&&outfit==='swordrobe')){
    const name=hero?heroes[style]:villagers[style-heroes.length];
    const img=hero?heroImage(name,'walk',outfit,true):atlas(name,'routine');
    if(ready(img)){
      drawTraveller(ctx,img,name,hero,direction,progress,pose==='run',options.stepVec,phase,weather,localLight);
      return;
    }
  }
  shadow(ctx,hero?22:18,hero?6:5,.58);
  shadow(ctx,hero?12:9,hero?3.4:2.7,.46);
  const inspectLight=inspection&&phase==='night'?.24:0;
  if(options.village&&sprite&&!hero&&!moving)sprite.quiet=true;
  if(style===heroes.length&&pose==='idle'&&sprite&&Number.isFinite(options.elderProbe))
    sprite.elderProbe=options.elderProbe;
  if(sprite)drawFrame(ctx,sprite,direction.x<0,progress,phase,weather,Math.max(inspectLight,localLight),inspection,options.village);
}
