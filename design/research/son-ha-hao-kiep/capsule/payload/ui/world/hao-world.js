// THIÊN UY 03 · a watershed under pressure.
// Read-only projection of the same force field used by the playable comparison.
// No storage, camera shake, atmosphere tint, input or progression access.
// Native river geometry and bridge registration are used throughout.
import {project,streamBank} from './layout.js';
import {cinematic,picture,ready,scenery} from './artwork.js';
import {riverPath} from './water.js';
import {haoStrengthAt,rawPressureAt,pressureAt,shelterAt,HAO_FIELD,HAO_GUARD,HAO_FOOTING} from './hao-pressure.js';

const clamp=n=>Math.max(0,Math.min(1,n));
const mix=(a,b,f)=>a+(b-a)*f;
const ss=n=>{n=clamp(n);return n*n*(3-2*n)};
const rise=(t,a,b)=>ss((t-a)/(b-a));
const bell=(t,a,b,c,d)=>rise(t,a,b)*(1-rise(t,c,d));
const timeOf=e=>Number.isFinite(e?.t)?e.t:-1;
const rnd=n=>{const x=Math.sin(n*12.9898+1.827)*43758.5453;return x-Math.floor(x)};
const Y0=streamBank[0][0],Y1=streamBank.at(-1)[0];
const P=(x,y)=>project(x,y);
const isNight=light=>light==='night';
const palette=light=>isNight(light)?{
  dark:'#192e36',wash:'#354c52',silt:'#596151',sand:'#929687',foam:'#c1d8d8',bright:'#d6e2dc',deep:'#203a47',water:'#527375',mud:'#373f35',wood:'#c4b38b',leaf:'#6d8059'
}:{
  dark:'#35443b',wash:'#526454',silt:'#77765e',sand:'#c2b594',foam:'#e3e8d7',bright:'#f3ede0',deep:'#2d585e',water:'#779b91',mud:'#625b43',wood:'#b59b6b',leaf:'#879251'
};
function banks(y){
  const i=Math.max(1,streamBank.findIndex(row=>row[0]>=y));
  const a=streamBank[i-1],b=streamBank[i];
  const f=clamp((y-a[0])/(b[0]-a[0]));
  return [mix(a[1],b[1],f),mix(a[2],b[2],f)];
}
function section(y,u){
  const [a,b]=banks(Math.max(Y0,Math.min(Y1,y)));
  return P(mix(a,b,u),y);
}
function shape(ctx,pts){
  ctx.beginPath();
  pts.forEach((p,i)=>i?ctx.lineTo(p.x,p.y):ctx.moveTo(p.x,p.y));
  ctx.closePath();
}
function ribbon(ctx,yFrom,yTo,left,right){
  const a=[],b=[];
  for(let y=yFrom;y<=yTo+1e-7;y+=.125){
    a.push(section(y,left(y)));b.push(section(y,right(y)));
  }
  // Exact terminal point for sub-cell fronts.
  a.push(section(yTo,left(yTo)));b.push(section(yTo,right(yTo)));
  shape(ctx,a.concat(b.reverse()));
}
function soft(ctx,p,rx,ry,color,a,rotation=0){
  if(a<.004)return;
  ctx.save();ctx.translate(p.x,p.y);ctx.rotate(rotation);ctx.scale(rx,ry);
  const g=ctx.createRadialGradient(0,0,0,0,0,1);
  g.addColorStop(0,color);g.addColorStop(.48,color);g.addColorStop(1,color+'00');
  ctx.globalAlpha*=clamp(a);ctx.fillStyle=g;ctx.fillRect(-1,-1,2,2);ctx.restore();
}
function fillPattern(ctx,name,color,alpha,bounds={x:-1000,y:0,w:1500,h:1100},shift=0){
  const img=cinematic(name);
  ctx.save();ctx.globalAlpha*=clamp(alpha);
  ctx.fillStyle=color;ctx.fillRect(bounds.x,bounds.y,bounds.w,bounds.h);
  if(ready(img)){
    const pat=ctx.createPattern(img,'repeat');
    if(pat){
      if(shift&&typeof DOMMatrix!=='undefined')pat.setTransform(new DOMMatrix().translate(shift,shift*.29));
      ctx.fillStyle=pat;ctx.fillRect(bounds.x,bounds.y,bounds.w,bounds.h);
    }
  }
  ctx.restore();
}
const prevTrace=e=>!!(e?.cycle>0&&!e.demo&&!e.test);
const currentTrace=e=>timeOf(e)>=36;
function localImpact(e,x,y){return pressureAt({x,y},e);}
function nearBridge(y){return Math.exp(-Math.pow((y-HAO_FIELD.bridgeY)/2.25,2));}
function lee(e,x,y){
  // The defender breaks the surface at one body-sized point only; no safe field.
  const t=timeOf(e),a=bell(t,34,36.8,47.8,52);
  return (1-.65*shelterAt({x,y},e))*(1-.70*a*Math.exp(-Math.pow((y-HAO_GUARD.y)/.31,2)-Math.pow((x-HAO_GUARD.x-.2)/.56,2)));
}

/** Foot-anchored tree shear. The return value is for the native prop transform. */
export function haoSway(event,o,time=timeOf(event)){
  const t=timeOf(event),x=o?.x??10,y=o?.y??12;
  const d=rawPressureAt({x:x-.80,y},event),species=o?.art==='bamboo'?1.2:o?.art==='spirit-tree'?.43:.82;
  const inhale=.082*bell(t,17,25,27,29)*Math.exp(-Math.pow((x-2.8)/5,2));
  // A broad pulse crosses the upper woodland before converging on the
  // river. Force on the player is still the separate playable stream field.
  // Different tree roots receive the front at different times.
  const arrival=24.7+(19-x)*.285+(y-3)*.14;
  const hillWave=.26*bell(t,arrival,arrival+2.4,arrival+4.0,arrival+7.5)*
     (.70+.30*Math.sin(t*1.17+y*.6));
  const gust=-(d*(.53+.13*Math.sin((t-32)*2.1+y*.67))+hillWave)*species;
  const residual=-.065*rise(t,37,45)*(1-rise(t,86,113))*Math.exp(-Math.pow((x-3.7)/3.5,2))*species;
  const damaged=1-haoPropFlatten(event,o);
  return inhale+gust+residual-damaged*.83;
}

// Two native bamboo clumps are in the spray course. Their root/footprint never
// moves; the crown folds at crest and the bent stalks remain as a world trace.
// All other props return exactly their normal height. Pure draw transform.
export function haoPropFlatten(event,o){
  if(o?.art!=='bamboo')return 1;
  const major=Math.abs(o.x-4.5)<.05&&Math.abs(o.y-19)<.05;
  const minor=Math.abs(o.x-5.9)<.05&&Math.abs(o.y-15.7)<.05;
  if(!major&&!minor)return 1;
  const t=timeOf(event),bend=rise(t,28,36)*(1-rise(t,45,57));
  const damage=t>=36?rise(t,35,49):prevTrace(event)?.92:0;
  return 1-(major?.35:.29)*damage-(major?.26:.18)*bend;
}
// A small, irregular flood footprint registered to actual east/west river banks.
// Procedural sediment spots remain at finer scale than base stone road.
const deposits=Array.from({length:84},(_,i)=>{
  const y=Y0+.7+rnd(i*4+13)*(Y1-Y0-1.1);
  const side=i%6===0?-1:1;
  const [a,b]=banks(y);
  const extent=(.23+1.2*nearBridge(y))*Math.pow(rnd(i*4+15),1.5);
  const x=side===1?b+extent:a-extent*.52;
  return {x,y,p:P(x,y),r:3+rnd(i*4+16)*9,n:rnd(i*4+14),rot:(rnd(i*4+17)-.5)*1.1};
}).filter(d=>Math.abs(d.y-HAO_FIELD.bridgeY)>.26||d.x>4.2);
const branches=[
 {x:4.15,y:12.05,scale:.74,rot:-.28},{x:4.75,y:14.89,scale:.86,rot:.2},
 {x:4.62,y:16.18,scale:1.19,rot:-.42},{x:2.16,y:17.25,scale:.8,rot:.24},
 {x:3.9,y:10.05,scale:.7,rot:.41},{x:1.38,y:11.8,scale:.72,rot:-.22},
 {x:3.94,y:18.85,scale:.66,rot:.12},{x:5.35,y:13.22,scale:.65,rot:.11}
];
function drawBranch(ctx,b,pal,wet,old){
  const p=P(b.x,b.y),s=b.scale,rot=b.rot;
  ctx.save();ctx.translate(p.x,p.y);ctx.rotate(rot);ctx.scale(s,s);
  ctx.globalAlpha*=old?.7:1;
  soft(ctx,{x:0,y:1},22,6,pal.dark,.76);
  // Torn bamboo, hollow fracture, twigs and leaf clumps. Small shoulder debris,
  // not a fake traversable tree obstacle. Warm exposed ends catch local light.
  ctx.lineCap='round';ctx.strokeStyle=pal.dark;ctx.lineWidth=5;
  ctx.beginPath();ctx.moveTo(-17,-2);ctx.quadraticCurveTo(1,-5,23,2);ctx.stroke();
  ctx.strokeStyle=wet?'#4c6842':'#777c4a';ctx.lineWidth=3.4;
  ctx.beginPath();ctx.moveTo(-17,-3);ctx.quadraticCurveTo(1,-6,23,1);ctx.stroke();
  ctx.strokeStyle='#bdad69';ctx.lineWidth=.8;
  for(let i=-10;i<=17;i+=9){ctx.beginPath();ctx.moveTo(i,-5);ctx.lineTo(i,-1);ctx.stroke();}
  ctx.fillStyle=pal.wood;ctx.beginPath();ctx.ellipse(23,1,1.8,2,.15,0,Math.PI*2);ctx.fill();
  ctx.strokeStyle=pal.leaf;ctx.lineWidth=1.2;
  for(let j=0;j<5;j++){const x=-15+j*5,y=j%2?5:-8;
    ctx.beginPath();ctx.moveTo(x,-4);ctx.lineTo(x+7,y);ctx.stroke();
    for(let k=0;k<3;k++){
      const px=x+3+k*2,py=mix(-4,y,k/3);
      ctx.fillStyle=k%2?pal.leaf:'#637347';
      ctx.beginPath();ctx.moveTo(px,py);ctx.quadraticCurveTo(px+4,py-6,px+8,py-4);ctx.quadraticCurveTo(px+4,py,px,py);ctx.fill();
    }
  }ctx.restore();
}
// The upper ridge sheds a diagonal runnel of freshly exposed mineral and
// loosened scree. It is a terrain scar at the source of the flood, not a new
// opening/collision barrier. Earth texture is the existing native cliff art.
const CHUTE=[[17.6,2.9],[15.8,3.4],[13.0,4.3],[11.0,4.92],[8.15,5.6],[5.85,6.8],[3.72,7.53]];
let slopePlate,slopeKey='';
function drawSlopeScar(ctx,event,pal,light,moving){
  const t=timeOf(event),old=prevTrace(event);
  const a=t>=29?rise(t,29,39)*(1-.30*rise(t,72,115)):old?.36:0;
  if(a<.008)return;
  const img=cinematic('cliff'),key=String(light)+ready(img),bounds={x:-400,y:130,w:1200,h:510};
  if(!slopePlate||slopeKey!==key){
    const {x,y,w,h}=bounds,plate=document.createElement('canvas');plate.width=w;plate.height=h;
    const g=plate.getContext('2d');g.translate(-x,-y);
    g.fillStyle=pal.silt;g.fillRect(x,y,w,h);
    if(ready(img)){const pat=g.createPattern(img,'repeat');pat.setTransform(new DOMMatrix().scale(.53));g.fillStyle=pat;g.fillRect(x,y,w,h);}
    g.fillStyle=pal.sand;g.globalAlpha=.21;g.fillRect(x,y,w,h);g.globalAlpha=1;
    const mask=document.createElement('canvas');mask.width=w;mask.height=h;
    const m=mask.getContext('2d');m.translate(-x,-y);
    for(let i=1;i<CHUTE.length;i++){
      const lo=CHUTE[i-1],hi=CHUTE[i];
      for(let k=0;k<9;k++){
        const u=k/9,v=i*10+k;
        const p=P(mix(lo[0],hi[0],u),mix(lo[1],hi[1],u));
        const r=(16+rnd(v+3)*15)*(i<3?1.4:1.0);
        // Broken granular slope, with a few wider rock shelves rather than a
        // uniform ribbon resembling a manmade road.
        soft(m,{x:p.x+(rnd(v+8)-.5)*13,y:p.y+(rnd(v+12)-.5)*15},r,r*.55,'#ffffff',.68+rnd(v+5)*.24,-.16);
      }
    }
    const fan=P(4.1,7.72);soft(m,fan,42,22,'#ffffff',.83,-.22);
    g.globalCompositeOperation='destination-in';g.resetTransform();g.drawImage(mask,0,0);
    slopePlate=plate;slopeKey=key;
  }
  ctx.save();ctx.globalAlpha=a*.70;ctx.drawImage(slopePlate,bounds.x,bounds.y);ctx.restore();
  // Scattered fragments roll down that same grade during the frontier arrival.
  // The chunks are miniature debris on the painted ridge, not collision props.
  const surge=bell(t,28,31,37,43);
  const stone=scenery('rock');
  if(surge&&moving&&ready(stone))for(let j=0;j<12;j++){
    const u=((t-28)*(.10+rnd(j+311)*.07)+rnd(j+315))%1;
    if(u<0)continue;
    const n=u*(CHUTE.length-1),k=Math.floor(n),l=CHUTE[k],r=CHUTE[Math.min(CHUTE.length-1,k+1)],v=n-k;
    const x=mix(l[0],r[0],v),y=mix(l[1],r[1],v)+(rnd(j+14)-.5)*.56;
    const p=P(x,y),sz=10+rnd(j+21)*12,h=sz*.7;
    ctx.save();ctx.translate(p.x,p.y);
    soft(ctx,{x:0,y:1},sz*.53,sz*.17,pal.dark,surge*.57);
    ctx.translate(0,-h*.6-Math.abs(Math.sin(u*54+j))*sz*.55);ctx.rotate(u*6+j);
    ctx.globalAlpha=surge*.85;ctx.drawImage(stone,-sz/2,-h/2,sz,h);
    ctx.restore();
  }
}

const dustPicture=()=>picture('/assets/thien-uy/hao-dust.webp');
function drawHillFront(ctx,event,light,moving){
  const t=timeOf(event),img=dustPicture();
  const surge=bell(t,23.6,26.8,33.5,44.2);
  if(!surge||!ready(img))return;
  // Open ground at the mountain foot slopes toward the actual waterfall.
  // This traveling dust sheet is a material front with a world origin, not
  // a tint/shake. It sits below the tree/object layer and leaves the eye clear.
  const along=clamp((t-23.6)/8.15);
  const at=f=>P(mix(19.8,2.7,f),mix(2.5,7.92,f)+Math.sin(Math.PI*f)*1.45);
  ctx.save();
  for(let j=0;j<7;j++){
    const local=along-.074*j;
    if(local<0)continue;
    const p=at(clamp(local));
    const a=surge*(1-j*.085)*(light==='night'?.67:.93);
    const w=330+j*15, h=w*.43;
    ctx.save();ctx.translate(p.x+(moving?Math.sin(j*2.1+t*.75)*14:0),p.y-16+j*5);
    ctx.rotate(-.16+j*.021);ctx.globalAlpha=a;ctx.drawImage(img,-w*.5,-h*.82,w,h);
    ctx.restore();
  }
  // Once it meets the stream, the front spreads down and along both shoulders.
  const wrap=bell(t,29,33,38,48.2);
  if(wrap)for(let j=0;j<5;j++){
    const y=7.9+j*1.62, p=P(j%2?4.52:1.18,y);
    const a=wrap*(.48+.11*Math.sin(j*2.8))*(light==='night'?.60:1);
    const w=150+j*12;
    ctx.save();ctx.globalAlpha=a;ctx.translate(p.x+6,p.y-9);ctx.rotate(-.15);ctx.drawImage(img,-w*.48,-w*.21,w,w*.35);ctx.restore();
  }
  ctx.restore();
}

let erosionPlate=null,erosionKey='';
function paintErosion(ctx,pal,light,alpha){
  if(alpha<.01)return;
  const img=cinematic('cliff'),key=String(light)+ready(img);
  const bounds={x:-860,y:130,w:900,h:590};
  if(!erosionPlate||key!==erosionKey){
    const {x,y,w,h}=bounds;const plate=document.createElement('canvas');
    plate.width=w;plate.height=h;const g=plate.getContext('2d');g.translate(-x,-y);
    g.fillStyle=pal.sand;g.fillRect(x,y,w,h);
    if(ready(img)){const pattern=g.createPattern(img,'repeat');pattern.setTransform(new DOMMatrix().scale(.53));g.fillStyle=pattern;g.fillRect(x,y,w,h);}
    g.globalAlpha=.18;g.fillStyle=pal.sand;g.fillRect(x,y,w,h);g.globalAlpha=1;
    const mask=document.createElement('canvas');mask.width=w;mask.height=h;
    const m=mask.getContext('2d');m.translate(-x,-y);
    for(let i=0;i<32;i++){
      const y=Y0+.8+i*(Y1-Y0-1.45)/31;
      if(Math.abs(y-HAO_FIELD.bridgeY)<.24)continue;
      const side=i%6===0?0:1,[a,b]=banks(y),base=side?b+.1:a-.1;
      const dx=(side?1:-.52)*(.12+nearBridge(y)*.45+rnd(i+927)*.72);
      const p=P(base+dx,y),rx=9+nearBridge(y)*19+rnd(i+311)*15;
      soft(m,p,rx,rx*.40,'#ffffff',.63+rnd(i+169)*.29,-.21);
    }
    // Mud fans are interrupted by the actual market/tree roots and road shoulder.
    for(const [x,y,rx,ry] of [[4.25,13.57,35,16],[4.58,14.04,33,14],[5.06,14.1,30,14],[4.74,15.02,31,17],[5.32,15.20,30,11],[4.68,16.2,30,16]]){
      soft(m,P(x,y),rx,ry,'#ffffff',.87,-.10);
    }
    g.globalCompositeOperation='destination-in';g.resetTransform();g.drawImage(mask,0,0);
    erosionPlate=plate;erosionKey=key;
  }
  ctx.save();ctx.globalAlpha=alpha;ctx.drawImage(erosionPlate,bounds.x,bounds.y);ctx.restore();
}

export function drawHaoGround(ctx,event,{light='day',moving=true}={}){
  const t=timeOf(event),f=haoStrengthAt(t),pal=palette(light),newer=currentTrace(event),older=prevTrace(event);
  drawSlopeScar(ctx,event,pal,light,moving);
  drawHillFront(ctx,event,light,moving);
  const wet=bell(t,32,39,68,103),trace=newer?rise(t,36,45)*(1-.35*rise(t,82,115)):older?.37:0;
  if(!wet&&!trace)return;
  ctx.save();
  paintErosion(ctx,pal,light,clamp(.82*trace+.14*wet));
  // Ground staining tracks the expanded water edge, not the entire scene.
  const floodWidth=y=>(.35+nearBridge(y)*1.2)*(wet*.84+trace*.6);
  const jag=y=>.035*Math.sin(y*5.1)+.022*Math.sin(y*13);
  for(const side of [0,1]){
    ctx.save();
    const inner=()=>side?1:0;
    const outer=y=>inner()+(side?1:-.55)*(floodWidth(y)+jag(y));
    ribbon(ctx,Y0+.7,Y1-.42,side?inner:outer,side?outer:inner);ctx.clip();
    fillPattern(ctx,'stone-quilt',pal.silt,.14*trace);
    ctx.globalAlpha=clamp(wet*.21+trace*.16);ctx.fillStyle=pal.mud;
    ctx.fillRect(-1000,0,1500,1000);
    ctx.restore();
  }
  // Patches of wet ochre earth, porous sand and actual small angular mineral chips.
  for(const d of deposits){
    const a=(wet*.52+trace*.5)*(.4+.6*d.n);
    soft(ctx,d.p,d.r*3.9,d.r*1.45,pal.mud,a*.52,d.rot);
    soft(ctx,{x:d.p.x+2,y:d.p.y-1},d.r*2.4,d.r*.68,pal.sand,a*.50,d.rot);
    if(d.n>.54){
      ctx.save();ctx.translate(d.p.x,d.p.y);ctx.rotate(d.rot);
      const r=d.r*.47;
      shape(ctx,[{x:-r,y:.1*r},{x:-r*.45,y:-r*.45},{x:r*.45,y:-r*.39},{x:r,y:r*.16},{x:r*.26,y:r*.37}]);
      ctx.fillStyle=pal.dark;ctx.globalAlpha=a*.85;ctx.fill();
      ctx.translate(0,-.7);ctx.fillStyle=pal.silt;ctx.globalAlpha=a;ctx.fill();
      ctx.restore();
    }
  }
  // A few long runnels distributed over the east shoulder show direction and
  // high-water marks, not a single cosmetic rock or uniform circle.
  for(let k=0;k<15;k++){
    const y=8.4+k*.71+Math.sin(k*3)*.23;
    if(Math.abs(y-14.52)<.46)continue;
    const [a,b]=banks(y),p=P(b+.1,y),q=P(b+.26+.65*nearBridge(y)+.22*rnd(k+44),y+.24);
    ctx.lineCap='round';
    ctx.beginPath();ctx.moveTo(p.x,p.y);ctx.quadraticCurveTo(mix(p.x,q.x,.61),mix(p.y,q.y,.61)+3,q.x,q.y);
    ctx.strokeStyle=pal.silt;ctx.lineWidth=2.1;ctx.globalAlpha=trace*.65;ctx.stroke();
    ctx.strokeStyle=pal.dark;ctx.lineWidth=4.6;ctx.globalAlpha=wet*.55;ctx.stroke();
  }
  ctx.globalAlpha=1;
  if(trace)for(const b of branches){ctx.save();ctx.globalAlpha*=trace;drawBranch(ctx,b,pal,wet>.4,older&&!newer);ctx.restore();}
  ctx.restore();
}

// Native water remains the base; only an original transparent periodic bitmap
// foam plate is added. The earlier solid cyan geometry and white vector
// squiggles failed visual review and are deliberately not used.
const foamPicture=()=>picture('/assets/thien-uy/hao-foam.webp');
let shallowsPlate=null, shallowsKey='';
const waterBounds={x:-870,y:135,w:770,h:485};
function exposedShallows(ctx,pal,light,suction){
  const img=cinematic('stone-quilt');
  const key=String(light)+ready(img);
  if(!shallowsPlate||shallowsKey!==key){
    const {x,y,w,h}=waterBounds;
    const layer=document.createElement('canvas');layer.width=w;layer.height=h;
    const g=layer.getContext('2d');g.translate(-x,-y);
    // Physical bed of native weathered stones. Alpha mask feathers *both*
    // irregular bands rather than laying a geometric stone border on the river.
    g.fillStyle=pal.silt;g.fillRect(x,y,w,h);
    if(ready(img)){g.fillStyle=g.createPattern(img,'repeat');g.fillRect(x,y,w,h);}
    g.fillStyle=pal.mud;g.globalAlpha=.26;g.fillRect(x,y,w,h);g.globalAlpha=1;
    const mask=document.createElement('canvas');mask.width=w;mask.height=h;
    const m=mask.getContext('2d');m.translate(-x,-y);
    riverPath(m);m.clip();
    m.filter='blur(3px)';
    const edge=y=>.16+.07*nearBridge(y)+.05*Math.sin(y*4.2)+.025*Math.sin(y*17.1);
    ribbon(m,Y0,Y1,()=>-.045,edge);m.fill();
    ribbon(m,Y0,Y1,y=>1-edge(y)*1.2,()=>1.06);m.fill();
    g.globalCompositeOperation='destination-in';g.resetTransform();g.drawImage(mask,0,0);
    shallowsPlate=layer;shallowsKey=key;
  }
  ctx.save();ctx.globalAlpha=.86*suction;
  ctx.drawImage(shallowsPlate,waterBounds.x,waterBounds.y);ctx.restore();
}
let foamLayer;
function foam(ctx,event,drawT,pal,alpha,zoom=.66,offset=0){
  const img=foamPicture();
  if(!ready(img))return;
  const {x,y,w,h}=waterBounds;
  foamLayer||=document.createElement('canvas');
  if(foamLayer.width!==w||foamLayer.height!==h){foamLayer.width=w;foamLayer.height=h;}
  const g=foamLayer.getContext('2d');
  g.resetTransform();g.globalCompositeOperation='source-over';g.globalAlpha=1;g.clearRect(0,0,w,h);g.translate(-x,-y);
  const patt=g.createPattern(img,'repeat');if(!patt)return;
  const m=new DOMMatrix()
    .translate((drawT*(-14)+offset)*zoom,(drawT*7+offset*.3)*zoom)
    .rotate(-28+offset*.04).scale(zoom);
  patt.setTransform(m);
  g.fillStyle=patt;g.fillRect(x,y,w,h);
  // The original water ends softly at the valley contours. Fade the bright
  // bitmap a little ahead of those ends, keeping the existing art beneath them.
  const p0=section(Y0,.5),p1=section(Y1,.5),fade=g.createLinearGradient(p0.x,p0.y,p1.x,p1.y);
  fade.addColorStop(0,'#ffffff00');fade.addColorStop(.075,'#fff');fade.addColorStop(.91,'#fff');fade.addColorStop(1,'#ffffff00');
  g.globalCompositeOperation='destination-in';g.fillStyle=fade;g.fillRect(x,y,w,h);
  g.globalCompositeOperation='source-over';g.resetTransform();
  ctx.save();ctx.globalAlpha*=clamp(alpha);ctx.drawImage(foamLayer,x,y);ctx.restore();
}
export function drawHaoWater(ctx,event,{light='day',moving=true}={}){
  const t=timeOf(event),f=haoStrengthAt(t),pal=palette(light),drawT=moving?t:Math.floor(t/4)*4+1.5;
  const suction=bell(t,16,23,27,30),surge=bell(t,28,34.5,50,72);
  if(!(suction||surge||f))return;
  ctx.save();
  if(suction){
    exposedShallows(ctx,pal,light,suction);
    ctx.save();riverPath(ctx);ctx.clip();
    // Withdrawal exposes shoreline as native stones, darkens deep channel by
    // broken local pools rather than a geometric filled stripe.
    for(let y=Y0+.3;y<Y1;y+=.63)soft(ctx,section(y,.5),24,13,pal.deep,.45*suction,-.26);
    ctx.restore();
  }
  const end=Math.min(Y1,Y0+Math.max(0,t-27.8)*1.83);
  if(end<=Y0){ctx.restore();return;}
  // Main water remains textured at native registration. Whitewater is clipped
  // to the surveyed bank shape. There is no polygon replacing the water tile.
  ctx.save();riverPath(ctx);ctx.clip();
  ribbon(ctx,Y0,end,()=>-.1,()=>1.1);ctx.clip();
  // Local dark troughs and pale crest shoulders follow a downstream train.
  // Their low-frequency structure makes the water mass read even from village view.
  for(let j=0;j<9;j++){
    const y=Y0+(((drawT-28)*1.75+j*(Y1-Y0)/9)%(Y1-Y0)+(Y1-Y0))%(Y1-Y0);
    if(y>end)continue;
    const a=.35*surge,p=section(y,.53),nb=nearBridge(y);
    soft(ctx,{x:p.x+5,y:p.y+8},43+nb*9,11,pal.deep,a,-.27);
    soft(ctx,{x:p.x-5,y:p.y-4},43+nb*14,9+nb*4,pal.foam,a*.60,-.13);
  }
  foam(ctx,event,drawT,pal,surge*(light==='night'?.79:.95),.73);
  foam(ctx,event,drawT*.77+4.3,pal,surge*.36,.42,63);
  // Foam concentrated at bank turbulence, physically broken and not regularly
  // spaced glyphs. A single traveling crest is reinforced around its head.
  if(end<Y1-.03){
    const head=section(end-.02,.52);
    soft(ctx,{x:head.x,y:head.y-1},60,14,pal.foam,surge*.45,-.24);
    soft(ctx,{x:head.x+6,y:head.y+16},53,10,pal.deep,surge*.52,-.24);
    ctx.save();ctx.beginPath();ctx.ellipse(head.x-2,head.y-3,63,15,-.26,0,2*Math.PI);ctx.clip();
    foam(ctx,event,drawT*1.6,pal,surge,.49,128);ctx.restore();
  }
  ctx.restore();ctx.restore();
}

// Exposed layered rock west of the bridge. The new current scours soil from
// one existing footing and reveals the geological texture; there is no token,
// orb, quest icon or collision displacement. Reachable later by either profile.
function drawExposedVein(ctx,event,pal){
  const t=timeOf(event);
  const f=t>=36?rise(t,36,43):prevTrace(event)?.45:0;
  if(!f)return;
  const p=P(HAO_FOOTING.x-.18,HAO_FOOTING.y-.89);
  ctx.save();ctx.translate(p.x,p.y);
  soft(ctx,{x:0,y:3},26,11,pal.dark,.48*f);
  ctx.globalAlpha=f;
  const slab=[{x:-24,y:1},{x:-21,y:-9},{x:-6,y:-13},{x:13,y:-9},{x:24,y:-1},{x:15,y:8},{x:-8,y:11}];
  shape(ctx,slab);
  ctx.fillStyle=pal.dark;ctx.fill();
  ctx.save();ctx.translate(0,-2);shape(ctx,slab);ctx.clip();
  const cliff=cinematic('cliff');
  ctx.fillStyle=pal.silt;ctx.fillRect(-25,-16,52,29);
  if(ready(cliff))ctx.drawImage(cliff,0,0,cliff.naturalWidth,cliff.naturalHeight,-29,-18,58,35);
  for(let j=0;j<3;j++){
    const y=-6+j*5;
    ctx.beginPath();ctx.moveTo(-27,y+1);ctx.lineTo(-11,y-2);ctx.lineTo(4,y+1);ctx.lineTo(15,y-2);ctx.lineTo(25,y+1);
    ctx.strokeStyle=j%2?pal.sand:pal.dark;ctx.lineWidth=j%2?1.35:1.8;ctx.globalAlpha=f*(j%2?.93:.50);ctx.stroke();
  }
  ctx.restore();
  ctx.fillStyle=pal.sand;ctx.globalAlpha=f*.75;
  for(let k=0;k<8;k++){const x=-24+k*6,y=10+rnd(k+211)*5;
    ctx.beginPath();ctx.ellipse(x,y,1.4+rnd(k+47)*1.3,.7,-.2,0,Math.PI*2);ctx.fill();}
  ctx.restore();
}

/** Wet bridge surface and swept shoulder. Called AFTER bridge and BEFORE actors. */
export function drawHaoFront(ctx,event,{light='day',moving=true}={}){
  const t=timeOf(event),f=haoStrengthAt(t),pal=palette(light),legacy=prevTrace(event);
  const wet=bell(t,31.5,39,67,95),tail=t>=36?.55*rise(t,36,46)*(1-.35*rise(t,85,115)):legacy?.22:0;
  if(!wet&&!tail&&!f){if(currentTrace(event)||legacy)drawExposedVein(ctx,event,pal);return;}
  ctx.save();
  drawExposedVein(ctx,event,pal);
  // A narrow irregular wash over the native stone lane deliberately preserves
  // both edges. Ripples split at the defender, never cover his body.
  for(let j=0;j<23;j++){
    const x=1.58+j*.19, y=HAO_FIELD.bridgeY+Math.sin(j*1.12)*.12;
    const p=P(x,y);
    const thin=(wet*.75+tail*.28)*lee(event,x,y),d=localImpact(event,x,y);
    soft(ctx,{x:p.x,y:p.y-2},17.5,4.3,pal.deep,thin*.78,-.15);
    if(wet){
      soft(ctx,{x:p.x-5,y:p.y-4},11.5,1.9,pal.foam,thin*(.21+.24*d),-.24);
    }
  }
  // Downwind jets skim from the bank as pressure persists. Their amplitude follows
  // pressureAt, their downstream speed comes from the same phase, independent of player.
  if(f){
    for(let j=0;j<17;j++){
      const y=HAO_FIELD.bridgeY+(j-8)*.09+(rnd(j*6+12)-.5)*.08;
      const age=moving?((t*(.42+rnd(j+37)*.31)+rnd(j+67))%1):rnd(j+67);
      const x=1.52+age*4.62;
      const deflect=(y>=HAO_GUARD.y?1:-1)*(.38*bell(t,33,37,55,60))*rise(x,HAO_GUARD.x,3.58)*(1-rise(x,4.15,4.72))*(1-clamp(Math.abs(y-HAO_GUARD.y)/.85));
      const bendY=y+deflect,p=P(x,bendY),s=localImpact(event,x,bendY);
      const a=f*s*(.35+.65*Math.sin(Math.PI*age))*lee(event,x,bendY);
      ctx.save();ctx.globalAlpha=a*.24;ctx.strokeStyle=pal.foam;ctx.lineWidth=.65+rnd(j+18)*.53;
      ctx.lineCap='round';ctx.beginPath();
      ctx.moveTo(p.x-8-s*5,p.y-3-s*4);
      ctx.quadraticCurveTo(p.x-1,p.y-5,p.x+9+s*5,p.y-1);
      ctx.stroke();ctx.restore();
    }
  }
  ctx.restore();
}
/** Contact spray, blown leaves, then clean release; always tied to world anchors. */
export function drawHaoAir(ctx,event,{light='day',moving=true}={}){
  const t=timeOf(event),pal=palette(light),f=haoStrengthAt(t);
  if(f<=.001)return;
  const pulse=bell(t,29,37,49,66);
  ctx.save();
  // At normal village composition the whitewater spray must be readable, yet the
  // guard/hero, bridge silhouette and distant eye stay visible. These fine mist
  // tufts are located at water-level, not a full-screen haze.
  // First release is visibly sourced at the original waterfall: a burst of
  // foamy water rises off its existing lower cascades and feeds the downstream front.
  const head=P(2.7,7.92),headA=bell(t,27.5,31.5,39,55);
  soft(ctx,{x:head.x+6,y:head.y-28},49,25,pal.foam,headA*.68,-.13);
  soft(ctx,{x:head.x-18,y:head.y-6},47,11,pal.foam,headA*.64,-.35);
  soft(ctx,{x:head.x+8,y:head.y+3},37,8,pal.water,headA*.48,-.06);
  for(let j=0;j<9;j++){
    const y=Y0+.65+j*1.29,x=mix(...banks(y),.77),p=P(x,y);
    const a=pulse*localImpact(event,x,y)*lee(event,x,y);
    const drift=moving?Math.sin(t*.74+j*1.66)*3.8:0;
    soft(ctx,{x:p.x+12+drift,y:p.y-17},35+nearBridge(y)*17,13+nearBridge(y)*9,pal.foam,a*.46,-.22);
    soft(ctx,{x:p.x+29+drift,y:p.y-9},33,5,pal.foam,a*.28,-.21);
  }
  // Leaf fragments have a direction of advection from the actual tree/shoreline.
  // No particles while reduced motion; the visible underlying wet trace remains.
  if(moving)for(let j=0;j<43;j++){
    const y=8.4+rnd(j*6+81)*10.4,x0=1.85+rnd(j*6+82)*1.75;
    const age=(t*(.21+rnd(j*6+83)*.22)+rnd(j*6+84))%1;
    const x=x0+age*3.75,p=P(x,y+.2*age);
    const d=localImpact(event,x,y),height=8+Math.sin(Math.PI*age)*(21+rnd(j*6+85)*20);
    const a=d*pulse*Math.sin(age*Math.PI)*lee(event,x,y);
    ctx.save();ctx.translate(p.x,p.y-height);ctx.rotate(j*.47+t*2.1);
    ctx.globalAlpha=a*.84;ctx.fillStyle=j%5===0?pal.foam:pal.leaf;
    const r=1.2+rnd(j*6+86)*1.8;
    ctx.beginPath();ctx.moveTo(-r,0);ctx.quadraticCurveTo(0,-r*.75,r,0);ctx.quadraticCurveTo(0,r*.55,-r,0);ctx.fill();ctx.restore();
  }
  ctx.restore();
}
