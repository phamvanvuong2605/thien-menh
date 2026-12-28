// Sơn Hà Cảm Ứng · native world consequence. Pure phase state, no save/progress access.
// The boulders fall on the east bridge approach, not the bridge itself.
import {project} from './layout.js';
import {scenery,ready} from './artwork.js';
import {propImage,shadow,pool} from './lighting.js';

const H=Object.freeze({x:5.15,y:14.45,r:.82});
const IMPACT=36, REOPEN=85;
let t=0,past=false;
export function setSonhaPhase(phase){
  const seconds=typeof phase==='object'&&phase?phase.t:phase;
  t=Number.isFinite(seconds)?Math.max(0,Math.min(239.999,seconds)):0;
  // Historical weathered scar derived from the same immutable UTC epoch,
  // never from login/task events or writes to the save. Demo/test begin clean.
  past=!!(phase&&typeof phase==='object'&&phase.cycle>0&&!phase.demo&&!phase.test);
}
const clearing=()=>Math.max(0,Math.min(1,(t-76)/9));
export function hazardAt(){
  const f=clearing(), ease=f*f*(3-2*f);
  return {x:H.x+(5.55-H.x)*ease,y:H.y+(15.52-H.y)*ease,r:H.r*(1-.45*ease),t,
    originX:H.x,originY:H.y,active:t>=IMPACT&&t<REOPEN,trace:past||t>=IMPACT,oldTrace:past,newTrace:t>=IMPACT,cleared:t>=REOPEN};
}
const radius=(p,h)=>Math.hypot(p.x-h.x,p.y-h.y);
export function hazardBlocked(p){
  const h=hazardAt();return !!p&&h.active&&radius(p,h)<h.r;
}
export function hazardAllows(from,to){
  if(!hazardBlocked(to))return true;
  // A resident/hero already within the marked spill may always move outwards.
  // New ingress is blocked; no teleports and no damage to an occupied tile.
  const h=hazardAt();return hazardBlocked(from)&&radius(to,h)>radius(from,h)+1e-7;
}
const mix=(a,b,f)=>a+(b-a)*f;
const rnd=i=>{const x=Math.sin((i+1)*12.9898+6.357)*43758.5453;return x-Math.floor(x)};
const rockImage=()=>scenery('rock');
// Render-time treatment of the existing painted rock (same source silhouette).
// The dry exposed mineral face is distinguishable from green mossy props; no
// extra asset, outline, screen-space highlight or new collision footprint.
const dryRockByPhase=new WeakMap();
function dryRock(image,light){
  const source=propImage(image,light);
  if(dryRockByPhase.has(source))return dryRockByPhase.get(source);
  const plate=document.createElement('canvas');plate.width=image.naturalWidth;plate.height=image.naturalHeight;
  const p=plate.getContext('2d'),w=plate.width,h=plate.height,night=light==='night';
  p.filter=night?'saturate(.32) contrast(1.12) brightness(1.13)':'saturate(.24) contrast(1.13) brightness(1.19)';
  p.drawImage(source,0,0,w,h);
  // Large front cleft and two smaller freshly cut faces. Clip only color
  // treatment to the original facets: the underlying raster brushwork stays.
  for(const face of [
    [[.36,.26],[.51,.33],[.43,.54],[.35,.66],[.23,.68],[.29,.51]],
    [[.55,.37],[.68,.32],[.76,.56],[.65,.69],[.56,.62]],
    [[.18,.64],[.31,.61],[.37,.76],[.22,.82],[.10,.78]]
  ]){
    p.save();p.beginPath();face.forEach(([x,y],i)=>i?p.lineTo(x*w,y*h):p.moveTo(x*w,y*h));p.closePath();p.clip();
    p.filter=night?'saturate(.18) contrast(1.09) brightness(1.35)':'saturate(.08) contrast(1.10) brightness(1.36)';
    p.drawImage(source,0,0,w,h);p.restore();
  }
  p.filter='none';p.globalCompositeOperation='source-atop';
  const g=p.createLinearGradient(0,h*.15,w*.9,h*.8);
  g.addColorStop(0,night?'#ced7d11c':'#f0ddaf24');g.addColorStop(.65,'#d9c6a000');g.addColorStop(1,night?'#29373320':'#56534617');
  p.fillStyle=g;p.fillRect(0,0,w,h);
  dryRockByPhase.set(source,plate);return plate;
}
export function drawSonhaHazard(ctx,light='day',time=0){
  const h=hazardAt();
  if(!h.trace)return;
  const p=project(H.x,H.y), night=light==='night';
  ctx.save();ctx.translate(p.x,p.y);
  // Native stone road scar: grey-brown fresh mineral dust, small fissures,
  // scattered planar chips, left after the central pile is moved off the road.
  const age=h.oldTrace&&!h.newTrace ? .50 : h.cleared ? .74 : 1;
  ctx.globalAlpha*=age;
  pool(ctx,0,0,57,20,night?'#222d2a':'#73654e',h.cleared?.50:.70);
  ctx.lineCap='round';ctx.lineJoin='round';
  ctx.strokeStyle=night?'rgba(45,52,45,.8)':'rgba(78,68,52,.76)';ctx.lineWidth=1.3;
  ctx.beginPath();ctx.moveTo(-48,-5);ctx.lineTo(-23,-9);ctx.lineTo(-14,1);ctx.lineTo(6,4);ctx.lineTo(18,11);ctx.lineTo(47,12);ctx.stroke();
  ctx.beginPath();ctx.moveTo(-14,1);ctx.lineTo(-8,-8);ctx.lineTo(23,-16);ctx.stroke();
  for(let i=0;i<15;i++){
    const ang=rnd(i*3)*Math.PI*2,rad=31+rnd(i*3+1)*22;
    const x=Math.cos(ang)*rad,y=Math.sin(ang)*rad*.40;
    const a=1.5+rnd(i*3+2)*3;
    ctx.save();ctx.translate(x,y);ctx.rotate(ang*.2);
    ctx.fillStyle=night?'#52605c':i%2?'#9e9a81':'#847d65';
    ctx.strokeStyle=night?'#303937':'#635b4a';ctx.lineWidth=.7;
    ctx.beginPath();ctx.moveTo(-a,-a*.18);ctx.lineTo(-a*.25,-a*.65);ctx.lineTo(a*.8,-a*.22);ctx.lineTo(a,a*.45);ctx.lineTo(-a*.4,a*.54);ctx.closePath();ctx.fill();ctx.stroke();
    ctx.restore();
  }
  ctx.restore();
  // Physical evidence reaches beyond the occluding canopy: the white mineral
  // dust rides along the actual west-approach road (not a screen-space marker).
  // Larger flat chips are not barriers; the actual pile above alone is collidable.
  ctx.save();ctx.globalAlpha=age;
  const trail=[[4.0,14.49],[4.42,14.46],[5.15,14.45],[5.88,14.42],[6.52,14.18],[7.14,13.98],[7.76,13.67],[8.40,13.46],[8.96,13.22],[9.45,13.01]];
  for(let i=0;i<trail.length;i++){
    const q=project(...trail[i]),fade=Math.max(0,1-Math.abs(i-2)/8);
    pool(ctx,q.x,q.y,16+fade*15,5+fade*5,night?'#727a73':'#c7bca0',(.14+.34*fade)*(h.cleared?.7:1));
  }
  // Broad pale mineral deposit at the exposed market-to-square section of
  // the actual road: discontinuous fan, broken paving and low flat chips.
  // It is not another barrier; black/pale tones read disturbed earth, not UI.
  const fans=[
    {at:[8.48,13.43],w:74,h:25,rot:-.25,n:17},
    {at:[9.06,13.17],w:91,h:32,rot:-.17,n:19},
    {at:[9.48,12.99],w:52,h:19,rot:.12,n:13}
  ];
  for(let k=0;k<fans.length;k++){
    const {at,w,h,rot,n}=fans[k],q=project(...at);ctx.save();ctx.translate(q.x,q.y);ctx.rotate(rot);
    const shape=(rad)=>{
      ctx.beginPath();
      for(let i=0;i<n;i++){
        const a=i/n*Math.PI*2,f=.79+.20*rnd(200+k*31+i),x=Math.cos(a)*w*.5*f*rad,y=Math.sin(a)*h*.5*f*rad;
        i?ctx.lineTo(x,y):ctx.moveTo(x,y);
      }
      ctx.closePath();
    };
    pool(ctx,0,0,w*.57,h*.74,night?'#26302f':'#625846',.65);
    // Jagged pale drift with grain and softly lost edges, not a perfect ellipse.
    shape(1);ctx.fillStyle=night?'rgba(141,146,127,.55)':'rgba(187,174,139,.75)';ctx.fill();
    shape(.77);ctx.fillStyle=night?'rgba(162,165,146,.55)':'rgba(224,214,183,.70)';ctx.fill();
    for(let i=0;i<65;i++){
      const a=rnd(300+k*320+i*3)*Math.PI*2,rad=Math.sqrt(rnd(301+k*320+i*3));
      const x=Math.cos(a)*w*.5*.84*rad,y=Math.sin(a)*h*.5*.8*rad;
      const size=.45+rnd(302+k*320+i*3)*1.6;
      ctx.fillStyle=night?(i%4?'#b4b9a5':'#777f6f'):(i%4?'#e7dabb':'#8b8268');
      ctx.globalAlpha=age*(.32+.45*rnd(i+930));ctx.fillRect(x,y,size*1.6,size);
    }
    ctx.globalAlpha=age;ctx.restore();
  }
  // Flat, shadowed fresh shards at the side of the exposed road. Their small
  // height / irregular grouping makes them readable as sediment, not a wall.
  for(const [gx,gy,w,rot] of [[8.30,13.72,14,-.37],[8.58,13.28,11,.1],[8.83,13.40,18,.55],[9.18,12.98,16,-.2],[9.44,13.10,9,.18],[9.60,12.76,8,-.4]]){
    const q=project(gx,gy);ctx.save();ctx.translate(q.x,q.y);ctx.rotate(rot);
    shadow(ctx,w*.65,w*.20,.52);
    ctx.fillStyle=night?'#88988d':'#a8a08a';
    ctx.beginPath();ctx.moveTo(-w*.5,0);ctx.lineTo(-w*.34,-w*.27);ctx.lineTo(w*.12,-w*.41);ctx.lineTo(w*.52,-w*.03);ctx.lineTo(w*.31,w*.18);ctx.closePath();ctx.fill();
    ctx.fillStyle=night?'#c2c9b4':'#e7dabb';
    ctx.beginPath();ctx.moveTo(-w*.34,-w*.27);ctx.lineTo(w*.12,-w*.41);ctx.lineTo(w*.18,-w*.14);ctx.lineTo(-w*.40,-w*.04);ctx.closePath();ctx.fill();
    ctx.strokeStyle=night?'#505b51':'#86765d';ctx.lineWidth=.7;ctx.stroke();
    ctx.restore();
  }
  // Broken rifts run from the central spill into the road shoulder; no arbitrary
  // fissure across the village. Highlights are pale freshly-exposed stone faces.
  const fissures=[[[4.18,14.48],[4.51,14.55],[4.73,14.38],[5.02,14.55],[5.42,14.39],[5.73,14.51],[6.12,14.33]],
    [[5.02,14.55],[5.18,14.77],[5.38,14.82],[5.67,14.65]],[[5.42,14.39],[5.64,14.20],[5.89,14.13],[6.13,14.18]]];
  for(const line of fissures){
    const points=line.map(([x,y])=>project(x,y));
    ctx.lineJoin='round';ctx.lineCap='round';
    ctx.beginPath();points.forEach((q,i)=>i?ctx.lineTo(q.x,q.y):ctx.moveTo(q.x,q.y));
    ctx.strokeStyle=night?'#313c38':'#4d4e43';ctx.lineWidth=2.2;ctx.stroke();
    ctx.translate(0,-1.2);ctx.strokeStyle=night?'#728178':'#bab39b';ctx.lineWidth=.8;ctx.stroke();ctx.translate(0,1.2);
  }
  for(const [gx,gy,w,rot] of [[4.2,14.40,12,-.2],[6.36,14.08,10,.4],[7.72,13.65,8,-.35],[8.98,13.19,6,.2]]){
    const q=project(gx,gy);ctx.save();ctx.translate(q.x,q.y);ctx.rotate(rot);
    shadow(ctx,w*.6,w*.17,.48);
    ctx.fillStyle=night?'#7a8a80':'#a7a18b';ctx.strokeStyle=night?'#414e46':'#665e4e';ctx.lineWidth=.75;
    ctx.beginPath();ctx.moveTo(-w*.48,0);ctx.lineTo(-w*.32,-w*.23);ctx.lineTo(w*.18,-w*.32);ctx.lineTo(w*.55,-w*.10);ctx.lineTo(w*.28,w*.13);ctx.closePath();ctx.fill();ctx.stroke();
    ctx.beginPath();ctx.moveTo(-w*.31,-w*.22);ctx.lineTo(w*.19,-w*.30);ctx.lineTo(w*.11,-w*.09);ctx.lineTo(-w*.38,-w*.01);ctx.closePath();ctx.fillStyle=night?'#a1aaa0':'#ded0b0';ctx.fill();
    ctx.restore();
  }
  ctx.restore();
}
export function sonhaHazardPaint(ctx,light='day',time=0){
  const state=hazardAt();if(!state.trace)return [];
  const image=rockImage(), night=light==='night';
  function pile(x,y,width,rise,alpha=1){
    const p=project(x,y),height=ready(image)?width*image.naturalHeight/image.naturalWidth:width*.8;
    return {p,draw:()=>{
      ctx.save();ctx.globalAlpha*=alpha;
      shadow(ctx,width*.44,width*.13,.6);
      if(ready(image)){
        ctx.drawImage(dryRock(image,light),-width/2,-height-rise,width,height);
      }else{
        ctx.fillStyle=night?'#465555':'#6f7467';
        ctx.beginPath();ctx.moveTo(-width*.39,-rise);ctx.lineTo(-width*.47,-height*.48-rise);ctx.lineTo(-width*.19,-height*.92-rise);ctx.lineTo(width*.25,-height*.67-rise);ctx.lineTo(width*.46,-height*.14-rise);ctx.closePath();ctx.fill();
      }
      ctx.restore();
    }};
  }
  // An old cleared pile remains at the same nonwalkable bamboo footprint,
  // even before the next natural event. The current spill joins it during cleanup.
  const old=state.oldTrace&&(!state.newTrace||t<82)?[pile(5.55,15.52,53,0,state.newTrace?1-clearing():1)]:[];
  if(!state.newTrace)return old;
  const fall=Math.max(0,Math.min(1,(t-IMPACT)/.8));
  const clear=clearing(),width=mix(121,63,clear);
  return [...old,pile(state.x,state.y,width,(1-fall)*(1-fall)*44)];
}
// Distinct, occupational responses. No new cultivation rank or inner thoughts.
// Engine passes its own movement primitives; never writes a game save.
const jobs={
  elder: t=>t>=85?{key:'return-hall',p:{x:11.5,y:8.7},pose:'idle',speed:1.1}:t<22?{key:'alert',p:{x:9.8,y:10.9},pose:'idle',speed:.85}:
    t<48?{key:'observe',p:{x:9.8,y:10.9},pose:'idle',speed:.85}:
    {key:'inspect',p:{x:6.1,y:13.65},pose:'idle',speed:.74},
  market:t=>t<66?{key:'shelter',p:{x:8.75,y:15.9},pose:'work',speed:1.05}:null,
  forge:t=>t>=85?{key:'return-forge',p:{x:15.7,y:11.8},pose:'work',speed:1.2}:t<28?{key:'prepare',p:{x:15.5,y:12.5},pose:'work',speed:.72}:
    t<48?{key:'listen',p:{x:15.5,y:12.5},pose:'idle',speed:.72}:
    {key:'clear-road',p:{x:6.1,y:15},pose:'work',speed:1.0},
  shrine:t=>t<48?{key:'still',p:{x:16.25,y:16.55},pose:'meditate',speed:.57}:null
};
export function updateSonhaResident(n,dt,{distance,move,route,walkable,sonhaRecoveryRoute}){
  const recovery=t>=85&&t<107&&['forge','elder'].includes(n.id);
  const plan=t>=12&&t<85||recovery?jobs[n.id]?.(t):null;
  if(!plan){
    if(n.sonha){
      n.sonha=null;n.shift='';n.wait=0;n.path=[];n.settled=false;
    }
    return false;
  }
  if(!n.sonha||n.sonha.key!==plan.key){
    n.sonha={key:plan.key};n.wait=0;n.path=[];n.settled=false;
  }
  const target=plan.p;
  if(distance(n.pos,target)<=.09){
    n.pose=plan.pose;n.direction={x:1,y:-1};n.phase+=dt*1.1;n.path=[];
    return true;
  }
  if(!n.path.length){
    // These stopping points are pinned to actual native collision geometry.
    const directClear=(()=>{
      const seg=distance(n.pos,target),k=Math.ceil(seg/.06);
      let from=n.pos;
      for(let i=1;i<=k;i++){
        const f=i/k,to={x:mix(n.pos.x,target.x,f),y:mix(n.pos.y,target.y,f)};
        if(!walkable(to)||!hazardAllows(from,to))return false;
        from=to;
      }
      return true;
    })();
    n.path=directClear?[target]:(recovery?sonhaRecoveryRoute:route)(n.pos,target);
  }
  if(!n.path.length){n.pose='idle';return true;}
  const dest=n.path[0],d=distance(n.pos,dest);
  if(d<.055){n.path.shift();return true;}
  const prev=n.pos,k=Math.min(plan.speed*dt,d)/d;
  n.pos=move(prev,(dest.x-prev.x)*k,(dest.y-prev.y)*k);
  const stride=distance(prev,n.pos);
  if(stride<.00001){n.path=[];n.pose='idle';return true;}
  const delta=project(n.pos.x-prev.x,n.pos.y-prev.y);
  n.direction={x:Math.abs(delta.x)>.01?Math.sign(delta.x):n.direction.x,y:Math.sign(delta.y)};
  n.phase+=Math.PI*2*stride/.92;n.pose='walk';
  return true;
}
