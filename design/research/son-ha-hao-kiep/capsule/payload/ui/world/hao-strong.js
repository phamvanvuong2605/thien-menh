// THIEN UY III · Cường Giả, research guest; no official NPC/rank canon.
// Time and geometry deterministic; all drawing native world coordinates.
import {project} from './layout.js';
import {picture,scenery,ready} from './artwork.js';
import {shadow,pool,propImage} from './lighting.js';
const clamp=n=>Math.max(0,Math.min(1,n));
const smooth=n=>{const x=clamp(n);return x*x*(3-2*x)};
const span=(t,a,b)=>smooth((t-a)/(b-a));
const mix=(a,b,f)=>a+(b-a)*f;
const lerp=(a,b,f)=>({x:mix(a.x,b.x,f),y:mix(a.y,b.y,f)});
const GUARD={x:2.45,y:14.30};
const ROCK={x:3.70,y:14.52};
const SIDE={x:1.35,y:13.46};
const BANK={x:1.35,y:14.52};
const tOf=p=>Number.isFinite(p?.t)?p.t:(Number.isFinite(p)?p:0);
const sprite=()=>picture('/assets/hao-kiep/guard-poses.webp');
const sword=()=>picture('/assets/art/blade.webp');
export function strongArt(){return [sprite(),sword(),scenery('rock')]}
export function strongRockAt(phase){
 const t=tOf(phase),f=span(t,6.2,10.8),p=t<9.25?lerp(ROCK,BANK,span(t,6.2,9.25)):lerp(BANK,SIDE,span(t,9.25,10.8));
 return {...p,r:.43,active:true,shift:f};
}
function walkFrame(t,speed=1){return 11+(Math.floor(Math.max(0,t)*10*speed)%12)};
export function strongAt(phase){
 const t=tOf(phase),stone=strongRockAt(phase);
 let pos={x:6.15,y:13.40},pose='idle',frame=0,role='before',dir=-1;
 if(t>=1&&t<5.6){pos=lerp(pos,{x:4.19,y:14.69},span(t,1,5.6));pose='walk';frame=walkFrame(t,.7)}
 else if(t>=5.6&&t<11.4){
   const f=stone.shift;pos=t<9.25?{x:stone.x+.49,y:stone.y+.17}:lerp({x:1.84,y:14.69},{x:1.35,y:14.11},span(t,9.25,10.8));role='move-rock';pose='work';
   frame=t<6.2?1:t<7.5?2:t<9.6?3:4;
 }else if(t>=11.4&&t<13.2){pos={x:1.35,y:14.11};pose='idle';frame=4;role='rock-moved'}
 else if(t>=13.2&&t<23){const via={x:1.65,y:14.50};pos=t<16.5?lerp({x:1.35,y:14.11},via,span(t,13.2,16.5)):lerp(via,GUARD,span(t,16.5,23));dir=1;pose='walk';frame=walkFrame(t);role='approach'}
 else if(t>=23&&t<29){pos={...GUARD};pose='watch';role='sense';frame=0}
 else if(t>=29&&t<35){pos={...GUARD};pose='set-stance';role='guard';frame=t<31.4?5:6}
 else if(t>=35&&t<53){pos={...GUARD};pose='brace';role='guard';frame=t<39.3?6:t<40.8?8:t<49.5?7:6}
 else if(t>=53&&t<61){pos={...GUARD};pose='exhausted';frame=9;role='guard-exhausted'}
 else if(t>=61&&t<72){pos={...GUARD};pose='recover';frame=t<66?9:10;role='recover'}
 else if(t>=72&&t<86){const via={x:5.30,y:14.52};pos=t<80?lerp(GUARD,via,span(t,72,80)):lerp(via,{x:6.0,y:13.48},span(t,80,86));dir=1;pose='walk';frame=walkFrame(t,.8);role='return'}
 else if(t>=86){pos={x:6.0,y:13.48};dir=1;role='check-village';pose='idle';frame=0}
 const shelter=span(t,33,37)*(1-span(t,55,60));
 return {pos,pose,role,frame,dir,stone,shelter,swordPlanted:t>=30&&t<61,
  intercept:t>=36.2&&t<44,shards:t>=40,trace:t>=40,
  rank:'research-guard',name:'Kiếm khách (tạo hình Tạ Vân, đối chứng phi canon)'};
}
function rockPaint(ctx,light,p,width,rise,rotation=0,alpha=1){
 const img=scenery('rock'); const foot=project(p.x,p.y);
 return {p:foot,draw:()=>{
  ctx.save();ctx.translate(0,-deckLift(p));ctx.globalAlpha*=alpha;shadow(ctx,width*.43,width*.12,rise? .24:.68);
  ctx.translate(0,-rise);ctx.rotate(rotation);
  if(ready(img))ctx.drawImage(propImage(img,light),-width*.5,-width*img.naturalHeight/img.naturalWidth,width,width*img.naturalHeight/img.naturalWidth);
  else {ctx.fillStyle='#72796e';ctx.beginPath();ctx.moveTo(-width*.45,0);ctx.lineTo(-width*.25,-width*.65);ctx.lineTo(width*.36,-width*.61);ctx.lineTo(width*.44,0);ctx.closePath();ctx.fill()}
  ctx.restore();
 }};
}
function shardsAt(t){
 if(t<40)return [];
 const f=span(t,40,44.8),height=Math.sin(Math.PI*f)*37;
 const from={...GUARD};
 return [{p:lerp(from,{x:3.60,y:13.44},f),w:37,raise:height,rot:(1-f)*-.36+.14},
 {p:lerp(from,{x:3.67,y:15.58},f),w:28,raise:height*.8,rot:(1-f)*.48-.12}];
}
function incomingAt(t){
 if(t<36.2||t>=40)return null;
 const f=clamp((t-36.2)/3.8),p=lerp({x:1.3,y:14.48},GUARD,f);
 return {p,w:66,raise:Math.sin(Math.PI*f)*24+2,rot:f*Math.PI*.6};
}
let layer;
function tintedFrame(ctx,phase,i,light,weather){
 const img=sprite();if(!ready(img))return false;
 if(!layer){layer=document.createElement('canvas');layer.width=240;layer.height=350;}
 const c=layer.getContext('2d');c.clearRect(0,0,240,350);
 c.drawImage(img,i%6*240,Math.floor(i/6)*350,240,350,0,0,240,350);
 c.globalCompositeOperation='source-atop';
 if(light==='night'){const g=c.createLinearGradient(0,0,0,350);g.addColorStop(0,'#7da7c94a');g.addColorStop(.45,'#263d6380');g.addColorStop(1,'#101d31ae');c.fillStyle=g;c.fillRect(0,0,240,350)}
 else if(light==='dawn'||light==='dusk'){c.fillStyle=light==='dawn'?'#e6cd9126':'#d7aa7450';c.fillRect(0,0,240,350)}
 // Narrow indirect light from the local shelter, never covers face detail.
 if(phase.shelter>.01){const g=c.createLinearGradient(160,30,36,220);g.addColorStop(0,`rgba(247,212,138,${phase.shelter*.26})`);g.addColorStop(1,'#d2b07900');c.fillStyle=g;c.fillRect(0,0,240,350)}
 c.globalCompositeOperation='source-over';
 ctx.drawImage(layer,-35.3,-103,74.4,105);return true;
}
function bladeAt(ctx,frame,light,planted){
 const art=sword();if(!ready(art)||!planted)return;
 // Each hand anchor comes from the derived painterly pose. Tip remains on
 // the bridge deck (z=0); angle adjusts to grip shifts, not a magical hover.
 const anchors={5:[23,-52],6:[29,-49],7:[32,-46],8:[32,-48],9:[17,-47]};
 const [hx,hy]=anchors[frame]??[18,-47];
 const tip={x:36,y:0},dx=tip.x-hx,dy=tip.y-hy;
 const sourceDx=-172,sourceDy=225;
 const s=Math.hypot(dx,dy)/Math.hypot(sourceDx,sourceDy),rot=Math.atan2(dy,dx)-Math.atan2(sourceDy,sourceDx);
 ctx.save();ctx.translate(hx,hy);ctx.rotate(rot);ctx.scale(s,s);
 ctx.drawImage(propImage(art,light),-172,-20,210,245);ctx.restore();
}
const q=p=>project(p.x,p.y);
// Painterly bridge is raised above the ground tile plane; align visible feet
// and drag marks on deck without changing world/collision geometry.
const deckLift=p=>10*span(p.x,1.22,1.75)*(1-span(p.x,3.45,3.95))*(1-span(Math.abs(p.y-14.52),.30,.47));
const deckPoint=p=>{const q0=q(p);return {...q0,y:q0.y-deckLift(p)}};
export function drawStrongGround(ctx,phase,{light='day',time=0}={}){
 const t=tOf(phase),s=strongAt(phase),night=light==='night';
 // Heavy first stone drags a continuous track into the shoulder. No quest icon,
 // after-shift marks remain visible at the same location for the whole sequence.
 if(t>=6.2){const f=s.stone.shift,p=deckPoint(ROCK),end=deckPoint(s.stone),mid=deckPoint(BANK);ctx.save();
  ctx.strokeStyle=night?'#58656b99':'#69533a99';ctx.lineWidth=5;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(p.x,p.y);if(t>=9.25)ctx.lineTo(mid.x,mid.y);ctx.lineTo(end.x,end.y);ctx.stroke();
  ctx.strokeStyle=night?'#96aba877':'#b0a07b99';ctx.lineWidth=1.1;ctx.beginPath();ctx.moveTo(p.x,p.y-2);if(t>=9.25)ctx.lineTo(mid.x,mid.y-2);ctx.lineTo(end.x,end.y-2);ctx.stroke();ctx.restore();}
 if(s.shelter>.01){
  // The actual field's attenuated leeward wedge is x3.28..4.67 around y14.48.
  // A low wash hugs bridge planks, with two interrupted edges; it is not a full dome.
  const a=q({x:3.28,y:14.48}),b=q({x:4.67,y:14.48});ctx.save();
  ctx.globalAlpha=s.shelter*(night?.48:.26);ctx.lineWidth=1.5;ctx.strokeStyle='#e6c88a';
  for(const side of [-1,1]){const c=q({x:3.48,y:14.48+side*.42}),d=q({x:4.25,y:14.48+side*.52}),e=q({x:4.67,y:14.48+side*.65});ctx.beginPath();ctx.moveTo(a.x,a.y);ctx.quadraticCurveTo(c.x,c.y,d.x,d.y);ctx.lineTo(e.x,e.y);ctx.stroke()}
  ctx.restore();pool(ctx,(a.x+b.x)/2,(a.y+b.y)/2,37,17,'#d7bb75',.10*s.shelter);
 }
 if(t>=40){const p=q(GUARD);ctx.save();ctx.translate(p.x,p.y);ctx.lineCap='round';
  // Planted sword and bracing stance leave a notch and short drag track, not
  // a glowing decal. Rocks split towards the native banks.
  ctx.strokeStyle=night?'#3d4647':'#665541';ctx.lineWidth=2.1;ctx.beginPath();ctx.moveTo(-39,-1);ctx.lineTo(-33,1);ctx.lineTo(-27,3);ctx.stroke();
  ctx.strokeStyle=night?'#929d98':'#d1c39f';ctx.lineWidth=.65;ctx.beginPath();ctx.moveTo(-39,-2);ctx.lineTo(-31,0);ctx.stroke();ctx.restore();}
}
function shield(ctx,s,light,time){
 if(s.shelter<=.01)return;
 // Local slim counter-bearing surface at leading edge. The environmental
 // stream and fragments split on its outer edges, remaining scene unaffected.
 const k=s.shelter,night=light==='night';ctx.save();
 const gl=ctx.createLinearGradient(-44,0,-9,-64);gl.addColorStop(0,`rgba(188,142,75,${.04*k})`);gl.addColorStop(.45,`rgba(247,218,154,${.20*k})`);gl.addColorStop(1,`rgba(255,238,195,${.015*k})`);
 ctx.fillStyle=gl;ctx.beginPath();ctx.moveTo(-25,4);ctx.bezierCurveTo(-59,-24,-59,-61,-21,-86);ctx.quadraticCurveTo(-2,-86,12,-68);ctx.quadraticCurveTo(-15,-42,-9,-9);ctx.closePath();ctx.fill();
 ctx.strokeStyle=`rgba(236,204,137,${k*(night?.78:.64)})`;ctx.lineWidth=1.7;ctx.beginPath();ctx.moveTo(-25,4);ctx.bezierCurveTo(-59,-24,-59,-61,-21,-86);ctx.stroke();
 // One subordinate curved pressure line breaks before reaching the side ground.
 ctx.strokeStyle=`rgba(255,237,186,${.38*k})`;ctx.lineWidth=.7;ctx.beginPath();ctx.moveTo(-32,-2);ctx.bezierCurveTo(-59,-25,-50,-59,-28,-76);ctx.stroke();
 if(s.intercept){const f=1-Math.min(1,Math.abs(tOf(time)-40)/.45); if(f>0){ctx.globalAlpha=f*k;ctx.fillStyle='#f8d996';for(let i=0;i<5;i++){const a=-.2+i*.44;ctx.fillRect(-46+Math.cos(a)*i*4,-32+Math.sin(a)*i*5,1.4,1.4)}}}
 ctx.restore();
}
export function strongPaint(ctx,phase,{light='day',weather='clear',time=0,actorLight=()=>0}={}){
 const t=tOf(phase),s=strongAt(phase),p=q(s.pos),stones=[];
 const width=62;
 const tilt=Math.sin(Math.PI*s.stone.shift);
 stones.push(rockPaint(ctx,light,s.stone,width,tilt*7,-.17*tilt-.06*s.stone.shift));
 const incoming=incomingAt(t);if(incoming)stones.push(rockPaint(ctx,light,incoming.p,incoming.w,incoming.raise,incoming.rot));
 for(const k of shardsAt(t))stones.push(rockPaint(ctx,light,k.p,k.w,k.raise,k.rot));
 return [...stones,{p,draw:()=>{
   ctx.save();ctx.translate(0,-deckLift(s.pos));
   pool(ctx,5,3,34,12,'#14222b',.32);shadow(ctx,26,7,.67);shadow(ctx,13,3.4,.48);
   shield(ctx,s,light,phase);
   ctx.save();if(s.dir<0)ctx.scale(-1,1);
   bladeAt(ctx,s.frame,light,s.swordPlanted);tintedFrame(ctx,s,s.frame,light,weather);
   ctx.restore();ctx.restore();
 }}];
}
