// Sample positions along the same surveyed banks used by collision.
import {bridge,project,props,streamBank} from './layout.js';
import {cinematic,ready,scenery} from './artwork.js';

const tau=2*Math.PI;
const first=streamBank[0][0], last=streamBank.at(-1)[0];
const riverBounds={x:-810,y:210,w:655,h:345};
const palettes={
  dawn:{sky:'#edc68b',glint:'#ffe6ae',mist:.12,light:.63},
  day:{sky:'#75bda8',glint:'#daf8ed',mist:0,light:.51},
  dusk:{sky:'#d8a26d',glint:'#ffcc83',mist:.018,light:.78},
  night:{sky:'#759ab0',glint:'#c9dfec',mist:.035,light:.56}
};
const conditions={
  clear:{current:1,softness:1,rain:0,wind:1,mist:0},
  cloudy:{current:1.08,softness:.53,rain:0,wind:1.35,mist:.018},
  drizzle:{current:1.18,softness:.42,rain:23,wind:1.65,mist:.032},
  rain:{current:1.5,softness:.29,rain:49,wind:2.3,mist:.044},
  fog:{current:.75,softness:.34,rain:0,wind:.48,mist:.16}
};
function hash(n){
  const value=Math.sin(n*27.31+4.72)*32514.71;
  return value-Math.floor(value);
}
function pointAt(y,u){
  const i=streamBank.findIndex(row=>row[0]>=y);
  const hi=streamBank[i<0?streamBank.length-1:i];
  const lo=streamBank[Math.max(0,(i<0?streamBank.length-1:i)-1)];
  const t=lo===hi?0:(Math.min(y,last)-lo[0])/(hi[0]-lo[0]);
  const left=lo[1]+(hi[1]-lo[1])*t, right=lo[2]+(hi[2]-lo[2])*t;
  return project(left+(right-left)*u,y);
}
// Small erosions stay inside the margin of a footstep. Larger landmarks and
// the bridge still follow the surveyed coordinates exactly.
const bankEdge=[[],[]];
for(let i=0;i<=174;i++){
  const y=first+(last-first)*i/174;
  for(let side=0;side<2;side++){
    const rough=Math.sin(y*4.63+side)*.021+Math.sin(y*13.28+side)*.012+(hash(i+side*.34)-.5)*.04;
    bankEdge[side].push(pointAt(y,side+rough));
  }
}
export function riverPath(ctx){
  ctx.beginPath();ctx.moveTo(bankEdge[0][0].x,bankEdge[0][0].y);
  for(const p of bankEdge[0])ctx.lineTo(p.x,p.y);
  for(let i=bankEdge[1].length-1;i>=0;i--){
    const p=bankEdge[1][i];ctx.lineTo(p.x,p.y);
  }
  ctx.closePath();
}
function ribbon(ctx,left,right){
  ctx.beginPath();
  for(const [i,[y]] of streamBank.entries()){
    const p=pointAt(y,left);
    if(!i)ctx.moveTo(p.x,p.y);
    else ctx.lineTo(p.x,p.y);
  }
  for(let i=streamBank.length-1;i>=0;i--){
    const p=pointAt(streamBank[i][0],right);
    ctx.lineTo(p.x,p.y);
  }
  ctx.closePath();
}
const stones=Array.from({length:245},(_,i)=>{
  const y=first+(last-first)*hash(i+.25);
  const cluster=.5+.5*Math.sin(y*4.1);
  const margin=hash(i+34.3)*.23*(.2+.8*cluster);
  const u=(i%2?1-margin:margin)+(hash(i+5.17)-.5)*.07;
  return {...pointAt(y,u),size:.5+hash(i+62.4)**2*3.6,hue:hash(i+6.1)};
});
const reeds=Array.from({length:53},(_,i)=>{
  const y=first+.5+(last-first-.85)*hash(i+20.14);
  const u=i%2?1.008:-.025;
  return {...pointAt(y,u),yTile:y,h:3.8+hash(i+.57)*7,phase:hash(i+19.3)*tau};
}).filter(r=>Math.abs(r.yTile-bridge.y)>.7);
export function drawRiverBed(ctx){
  // A bed of submerged stones and silt shows through the shallow margins.
  ctx.save();
  riverPath(ctx);ctx.clip();
  for(let i=0;i<12;i++){
    ribbon(ctx,i*.026,1-i*.026);
    ctx.fillStyle='rgba(8,52,63,.045)';
    ctx.fill();
  }
  for(let i=0;i<10;i++){
    const v=.28*(1-i/10);
    ctx.fillStyle='rgba(163,164,111,.037)';
    ribbon(ctx,0,v);ctx.fill();
    ribbon(ctx,1-v,1);ctx.fill();
  }
  ctx.restore();
  for(const s of stones){
    ctx.beginPath();ctx.ellipse(s.x+.6,s.y+1,s.size*1.18,s.size*.57,-.16,0,tau);
    ctx.fillStyle='#263e38a6';ctx.fill();
    const r=s.size;
    ctx.beginPath();ctx.moveTo(s.x-r,s.y+r*.08);
    ctx.lineTo(s.x-r*.54,s.y-r*.39);ctx.lineTo(s.x+r*.32,s.y-r*(.31+s.hue*.2));
    ctx.lineTo(s.x+r,s.y-r*.04);ctx.lineTo(s.x+r*.56,s.y+r*.28);ctx.lineTo(s.x-r*.42,s.y+r*.3);ctx.closePath();
    ctx.fillStyle=s.hue<.43?'#627363':s.hue>.78?'#838777':'#596c63';ctx.fill();
    if(r>2.45){
      ctx.beginPath();ctx.moveTo(s.x-r*.77,s.y-r*.09);ctx.lineTo(s.x-r*.48,s.y-r*.34);ctx.lineTo(s.x+r*.28,s.y-r*.33);
      ctx.strokeStyle='#b1b59788';ctx.lineWidth=.6;ctx.stroke();
    }
  }
}
// Project the mirrored silhouettes of the actual trees, rock shelf and stall.
// Slice this small reusable plate while drawing to refract its reflection.
const reflectors=props.filter(o=>o.x<8&&['pine','bamboo','market','waterfall','rock'].includes(o.art));
let reflection,reflectionMask=-1;
function getReflection(){
  const mask=reflectors.reduce((bits,o,i)=>bits+(ready(scenery(o.art))?2**i:0),0);
  if(reflection&&mask===reflectionMask)return reflection;
  reflectionMask=mask;
  reflection||=document.createElement('canvas');
  const {x,y,w,h}=riverBounds;
  reflection.width=w;reflection.height=h;
  const g=reflection.getContext('2d');
  g.translate(-x,-y);
  // A reflected object falls away from its foot toward the near bank.
  for(const o of reflectors){
    const img=scenery(o.art);
    if(!ready(img))continue;
    const p=project(o.x,o.y),height=o.width*img.naturalHeight/img.naturalWidth;
    g.save();g.translate(p.x,p.y-2);g.transform(1,0,.33,-.47,0,0);
    g.drawImage(img,-o.width/2,-height,o.width,height);g.restore();
  }
  return reflection;
}
let glass;
function waterGlass(){
  const img=cinematic('water-quilt');
  if(!ready(img))return null;
  if(glass)return glass;
  const {x,y,w,h}=riverBounds;
  glass=document.createElement('canvas');
  glass.width=w+12;glass.height=h+12;
  const g=glass.getContext('2d');g.translate(-x+6,-y+6);
  g.fillStyle=g.createPattern(img,'repeat');g.fillRect(x-6,y-6,w+12,h+12);
  return glass;
}
const flows=Array.from({length:74},(_,i)=>({
  start:hash(i+4),u:.04+hash(i+41.8)*.9,length:2+hash(i+1.4)*8,period:4.4+hash(i+2)*9
}));
const drops=Array.from({length:49},(_,i)=>({
  ...pointAt(first+.22+hash(i+8.22)*(last-first-.55),hash(i+.193)),phase:hash(i+2.6),speed:.58+hash(i+.25)*.62
}));
const reflectedLamp=pointAt(13.4,.82);
function glints(ctx,t,palette,condition,phase,low){
  for(let i=0;i<flows.length;i+=low?3:1){
    const f=flows[i],s=(f.start+t*condition.current/f.period)%1;
    const y=first+(last-first)*s, p=pointAt(y,f.u+.018*Math.sin(t*.64+i));
    const channel=phase==='dusk'?.7:phase==='night'?.37:.24;
    const beam=Math.max(0,1-Math.abs(f.u-channel)*2.8);
    const shimmer=.65+.35*Math.sin(i+t*1.32);
    const a=(.035+beam**2*palette.light*.52)*shimmer*condition.softness;
    ctx.globalAlpha=a;
    ctx.strokeStyle=palette.glint;ctx.lineWidth=.7+beam*.5;
    ctx.beginPath();ctx.moveTo(p.x-f.length,p.y);
    ctx.quadraticCurveTo(p.x,p.y-1.35,p.x+f.length*.7,p.y-.5);ctx.stroke();
  }
  if(phase==='night'||phase==='dusk'){
    // Broken amber vertical reflections below the merchant's lantern.
    ctx.fillStyle='#ffb968';
    for(let i=0;i<14;i++){
      const y=i*2.3,shift=Math.sin(t*1.9+i*1.43)*3;
      ctx.globalAlpha=(1-i/15)*.32*condition.softness;
      ctx.beginPath();ctx.ellipse(reflectedLamp.x+shift,reflectedLamp.y+y,1.6+i*.34,.7,0,0,tau);ctx.fill();
    }
  }
  ctx.globalAlpha=1;
}
function drawFish(ctx,t){
  for(let i=0;i<3;i++){
    const a=t*.1+i*.7;
    const y=11.1+i*.31+Math.sin(a)*1.2;
    const u=.4+.08*i+.085*Math.sin(a*2);
    const p=pointAt(y,u),q=pointAt(y+.012*Math.cos(a),u+.0017*Math.cos(a*2));
    ctx.save();ctx.translate(p.x,p.y);
    ctx.rotate(Math.atan2(q.y-p.y,q.x-p.x));ctx.scale(1,.62);
    const tail=Math.sin(t*4+i)*1.65;
    ctx.beginPath();ctx.moveTo(4.1,0);ctx.quadraticCurveTo(2.5,-2.8,-2.4,-1);
    ctx.lineTo(-5.6,tail-1.55);ctx.lineTo(-5.8,tail+1.55);ctx.lineTo(-2.4,.8);
    ctx.quadraticCurveTo(1.8,2.8,4.1,0);ctx.fillStyle='#203d3ab8';ctx.fill();ctx.restore();
  }
}
function outletFoam(ctx,t,condition,low){
  const impact=pointAt(8.1,.57);
  for(let i=0;i<(low?8:21);i++){
    const f=(t*.28*condition.current+hash(i+.31))%1;
    const x=impact.x+10*Math.sin(i*4.25)-f*22,y=impact.y+f*14+hash(i+16)*4;
    ctx.strokeStyle='rgba(216,238,222,'+(.43*(1-f))+')';
    ctx.lineWidth=1.25-f*.53;
    ctx.beginPath();ctx.ellipse(x,y,1+f*6,.6+f*1.8,-.12,.14,4.85);ctx.stroke();
  }
}
function drawBanks(ctx,t,condition,low){
  for(let i=0;i<reeds.length;i+=low?2:1){
    const r=reeds[i],sway=Math.sin(t*1.05+r.phase)*r.h*.11*condition.wind;
    for(let j=0;j<3;j++){
      const side=j-1;
      ctx.strokeStyle=j===1?'#8a915d':'#586844';
      ctx.lineWidth=j===1?1.35:.94;
      ctx.beginPath();ctx.moveTo(r.x,r.y);
      ctx.quadraticCurveTo(r.x+side*r.h*.19,r.y-r.h*.53,r.x+side*r.h*.51+sway,r.y-r.h*(1-Math.abs(side)*.24));
      ctx.stroke();
    }
  }
}
export function drawWater(ctx,time,phase='day',weather='clear',animated=true,low=false){
  const t=animated?time:0,palette=palettes[phase]||palettes.day,condition=conditions[weather]||conditions.clear;
  const {x,y,w,h}=riverBounds;
  const matrix=ctx.getTransform();
  if((x+w+75)*matrix.a+matrix.e<0 || (x-75)*matrix.a+matrix.e>ctx.canvas.width ||
     (y+h+25)*matrix.d+matrix.f<0 || (y-28)*matrix.d+matrix.f>ctx.canvas.height)return;
  ctx.save();riverPath(ctx);ctx.clip();
  ctx.fillStyle=palette.sky;ctx.globalAlpha=phase==='night'?.12:phase==='day'?.12:.08;ctx.fillRect(x,y,w,h);
  const plate=getReflection(),bed=waterGlass(),band=low?22:10;
  const alpha=(phase==='night'?.31:.39)*(.6+.4*condition.softness);
  for(let row=0;row<h;row+=band){
    const height=Math.min(band,h-row);
    const bend=Math.sin(row*.079+t*1.76)*1.7+Math.sin(row*.036-t*.77)*.95;
    if(bed&&!low){
      ctx.globalAlpha=.23;
      ctx.drawImage(bed,6+bend,6+row+Math.sin(row*.031+t*condition.current)*1.65,w,height,x,y+row,w,height);
    }
    ctx.globalAlpha=alpha;
    ctx.drawImage(plate,0,row,w,height,x+bend,y+row,w,height);
  }
  ctx.globalAlpha=1;
  if(!low&&(phase==='dawn'||phase==='day')&&condition.rain===0)drawFish(ctx,t);
  glints(ctx,t,palette,condition,phase,low);
  outletFoam(ctx,t,condition,low);
  for(let i=0;i<condition.rain;i+=low?3:1){
    const d=drops[i],s=(t*d.speed+d.phase)%1;
    ctx.strokeStyle='rgba(211,228,222,'+((1-s)*.45)+')';ctx.lineWidth=.72;
    ctx.beginPath();ctx.ellipse(d.x,d.y,1+s*6,.5+s*2.35,-.1,0,tau);ctx.stroke();
  }
  ctx.restore();
  drawBanks(ctx,t,condition,low);
  if(palette.mist+condition.mist>.015){
    ctx.save();
    for(let j=0;j<(low?2:4);j++){
      const p=pointAt(9.2+j*2.3,.52);
      ctx.save();ctx.translate(p.x+Math.sin(t*.13+j)*7,p.y-5);ctx.scale(1,.15);
      const fog=ctx.createRadialGradient(0,0,0,0,0,86);
      fog.addColorStop(0,'rgba(210,228,216,'+(palette.mist+condition.mist)+')');fog.addColorStop(1,'rgba(210,228,216,0)');
      ctx.fillStyle=fog;ctx.fillRect(-86,-86,172,172);ctx.restore();
    }
    ctx.restore();
  }
}
