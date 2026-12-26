// Research-only choreographic seam. It never assigns a seed state or calls
// a world action. These are two mutually exclusive checks on the supplied
// public custody projection, before and after the already-witnessed transfer.
import {buildBridge,slot} from './mesh.mjs';
import {drawWalker,closedBag} from './walk-render.mjs';
import {drawCarrierBody,statusAt,armPoseFor,clasp,restFeet,basketFloor,drawTransitionBasket,drawTransitionScoop} from './handoff-render.mjs';
const HOLD=[13.32,-31.598],base=statusAt(0).to,k0=[-12.85,-22.1];
const mix=(a,b,t)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t];
const clamp=t=>Math.min(1,Math.max(0,t));
const ease=t=>{const q=clamp(t);return q*q*(3-2*q)};
const worldKey=['redBasket','woodenScoop','inAir','clothBag'];
const castFeet=()=>restFeet.map(p=>[...p]);
export const ground=castFeet;
export const contacts=Object.freeze({parkScoop:.11,closeBag:.45});
const nudge=(p,dx,dy)=>[p[0]+dx,p[1]+dy];
const lip=(p,aperture)=>{
 // Right fingers keep this end of the rolled rim throughout.
 const dry=1.9+aperture*12.18;
 return {right:[...p],left:nudge(p,-dry,.12+aperture*2.24),center:nudge(p,-dry*.5,aperture*1.45),width:dry};
};
export function legitimate(mode,v){
 if(!['open','close'].includes(mode)||!v)return false;
 const expect=mode==='open'?[12,0,0,0]:[0,0,0,12];
 return worldKey.every((k,j)=>v[k]===expect[j])&&
  (mode==='open'?v.phase==='verified':['bag-full-open','departing'].includes(v.phase));
}
export function poseAt(mode,progress,v){
 if(!legitimate(mode,v)||!Number.isFinite(progress))return null;
 if(mode==='close'){
  const parked=progress+1e-9>=contacts.parkScoop,closed=progress+1e-9>=contacts.closeBag;
  if(v.scoopParked!==parked||v.bagClosed!==closed||v.phase!==(closed?'departing':'bag-full-open'))return null;
 }
 // Reversing the authored positions is only a QA preview of closing, not
 // a reversal of seed time: custody quantities exclusively come from v.
 const t=mode==='open'?clamp(progress):1-clamp(progress),bend=ease(t/.355),right=mix(HOLD,clasp,bend);
 const k=ease((t-.55)/.215),mouth=lip(right,k);
 let hands=base,device='rest',visible=false,cord='idle';
 if(t<=.355) {
  visible=false; // Body mesh registers the two existing hands in this range.
 }else{
  visible=true;
  if(t<.55){
   hands=mix(base,lip(clasp,0).left,ease((t-.355)/.195));cord='reach';
  }else if(t<.765){
   hands=[...mouth.left];cord='grip';
  }else if(t<.89){
   hands=mix(lip(clasp,1).left,k0,ease((t-.765)/.125));cord='release';
  }else{
   hands=mix(k0,base,ease((t-.89)/.11));device='hand';
  }
 }
 const spoon=device==='hand'?hands:k0;
 return {mode,t,bend,right,aperture:k,mouth,hand:[...hands],device,visible,cord,loaded:v.clothBag===12,
  foot:castFeet(),bowl:nudge(spoon,-5.25,2),spoon:[...spoon]};
}
function shadow(g,x,y,w,h,s){
 g.fillStyle=s;g.beginPath();g.ellipse(x,y,w,h,0,0,Math.PI*2);g.fill();
}
function rope(g,pts,c,w){
 g.save();g.strokeStyle=c;g.lineWidth=w;g.lineCap='round';g.lineJoin='round';g.beginPath();g.moveTo(...pts[0]);for(const p of pts.slice(1))g.lineTo(...p);g.stroke();g.restore();
}
function bag(g,img,p){
 const {mouth,aperture:u,loaded,cord}=p,R=mouth.right,L=mouth.left,C=mouth.center;
 const left=R[0]-1100*18/1254,top=R[1]-185*18.5/1254;
 if(u<=.003){
   closedBag(g,img,R[0],R[1],0,loaded?'loaded':'empty');
 }else if(u>=.997){
   // The exact held pouch from the 12-grain transfer block.
   g.drawImage(img,left,top,18,18.5);
 }else{
  const scale=18.5/1254,load=loaded?1:.79;
  const baseY=y=>{const f=y/1254;
   const close=f<.41?(-.09+f*2.03):(f-.41)/.59*16.0+.65;
   return R[1]+close*load*(1-u)+(y-185)*scale*u;
  };
  // Push the SAME textured pouch outward from the two pinches. Adjacent
  // row slices overlap less than a quarter drawing pixel to avoid seams.
  const height=1254,step=48;
  for(let topPx=0;topPx<height;topPx+=step){
   const h=Math.min(step,height-topPx),f=(topPx+h/2)/height;
   const tightly=f<.33?.15+.28*f:(f<.65?.23+(f-.33)*1.63:.76);
   const wide=18*(u+(1-u)*tightly*load),center=(left+9)*u+R[0]*(1-u);
   const y0=baseY(topPx),y1=baseY(topPx+h);
   g.drawImage(img,0,topPx,1254,h,center-wide*.5,y0,wide,y1-y0+.075);
  }
 }
 if(loaded&&u>.35){
  g.save();g.translate(left+620*18/1254+(1-u)*3.2,top+282*18.5/1254-(1-u)*.77);
  g.beginPath();g.ellipse(0,.0,4.52*u,1.1*u,-.17,0,Math.PI*2);g.clip();
  for(let i=0;i<12;i++){const h=Math.sqrt(i+1),a=i*2.399963;shadow(g,Math.sin(a)*h*.89*u,Math.cos(a)*h*.54*.36,.567,.364,i%3?'#d4aa6a':'#fae5ac');}
  g.restore();
 }
 const pinch=nudge(R,-.42,.45),join=nudge(R,1.24,1.16),far=nudge(R,2.31,3.7);
 if(u>0&&u<.96){
   rope(g,[nudge(L,0,.55),pinch,join,far],'#617050',.39);
   rope(g,[pinch,nudge(R,-.3,1.65),nudge(R,.37,1.86),join],'#b6b88a',.42);
 }
 if(cord==='grip')shadow(g,p.hand[0],p.hand[1]+.38,.64,.35,'#b49e61');
}
// Fixed art only; used by the offline baker and the interactive comparison.
export function buildFigureBridge(art){
 const staticPose=statusAt(0);
 return buildBridge(
  g=>drawWalker(g,art,{p:[0,0],dir:[-1,1],feet:restFeet.map((point,side)=>({side,point,z:0,phase:'support'})),bob:0,bag:0},{override:'front',hideProps:true}),
  g=>drawCarrierBody(g,art.carrier,staticPose)
 );
}
export function createBridgePainter(art,{allowLiveCompile=false}={}){
 const staticPose=statusAt(0),cw=slot.w*slot.s,ch=slot.h*slot.s,atlas=art.bridge;
 let blend=null;
 if(atlas&&atlas.naturalWidth===cw*6&&atlas.naturalHeight===ch*6){
   blend=(g,t)=>{
    const i=Math.round(clamp(t)*30),x=(i%6)*cw,y=Math.floor(i/6)*ch;
    g.drawImage(atlas,x,y,cw,ch,-slot.cx,-slot.cy,slot.w,slot.h);
   };
 }else if(allowLiveCompile)blend=buildFigureBridge(art);
 return function draw(g,mode,t,v,{guides=false,paintBasket=null,afterBasket=null}={}){
  const p=poseAt(mode,t,v);
  if(!p||(!p.visible&&!blend))return false;
  // Do not substitute the two tints' separate shadows; one body stands here.
  shadow(g,0,1.15,16,3.5,'#20170c5d');
  for(const [x,y] of restFeet)shadow(g,x,y+.17,3.92,1.2,'#1f180f7c');
  drawTransitionBasket(g,v,afterBasket,paintBasket);
  const R=p.visible?armPoseFor(p.hand):staticPose;
  if(!p.visible)blend(g,p.bend);
  else drawCarrierBody(g,art.carrier,R);
  bag(g,art.bag,p);
  // Occlude the lip naturally with the texture of the fingers. This pass uses
  // the same current body image, clipped to the small grip areas only.
  if(p.visible){
   g.save();g.beginPath();g.ellipse(p.right[0]+.88,p.right[1]-.58,2.55,3.36,-.4,0,Math.PI*2);
   if(p.cord==='grip'){g.moveTo(p.hand[0]+1.63,p.hand[1]);g.ellipse(p.hand[0],p.hand[1]-.16,1.63,2.10,-.5,0,Math.PI*2);}
   g.clip();drawCarrierBody(g,art.carrier,R);g.restore();
  }
  drawTransitionScoop(g,p.spoon,p.bowl);
  if(p.visible&&p.device==='hand'){
   g.save();g.beginPath();g.ellipse(p.hand[0],p.hand[1]-.35,1.6,1.3,-.2,0,Math.PI*2);g.clip();drawCarrierBody(g,art.carrier,R);g.restore();
  }
  if(guides)for(const [x,y] of restFeet)shadow(g,x,y,.87,.87,'#eff7c4aa');
  return p;
 };
}

// A departed person does not make the utensil vanish. After the host's
// confirmed park contact, put this at exactly the same basket origin.
export function drawParkedScoopAtBasket(g){
 g.save();g.translate(-basketFloor[0],-basketFloor[1]);
 drawTransitionScoop(g,k0,nudge(k0,-5.25,2));g.restore();
}
