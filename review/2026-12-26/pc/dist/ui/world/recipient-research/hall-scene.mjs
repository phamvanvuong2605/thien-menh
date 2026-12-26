// Internal orchestrator: one mounted native session only. It owns no saved
// goals/progress/chapters. Actual movement + current public objects are host
// observations, never inferred from the legacy intended step.
import {picture,ready} from '../artwork.js';
import {project} from '../layout.js';
import {distance} from '../movement.js';
import {createHallRuntime} from './runtime.mjs';
import {nativeHallGeometry} from './geometry.mjs';
import {createBridgePainter,contacts,poseAt,ground,drawParkedScoopAtBasket} from './transition.mjs';
import {paintPublic,reconcilePaint} from './handoff-public.mjs';
import {paintRecipientBasket} from '../van-dao-stall.js';
import {drawJoinedBasketTag} from '../joined-basket-tag.js';

const eps=1e-6,clamp=(x,n)=>Math.min(n,x);
export function samePlantedFeet(pose){
 const g=ground();return !!(pose?.valid&&pose.stationary&&pose.dir[0]<0&&pose.dir[1]>0&&pose.feet.length===2&&pose.feet.every((f,i)=>f.side===i&&f.phase==='support'&&Math.hypot(f.point[0]-pose.p[0]-g[i][0],f.point[1]-pose.p[1]-g[i][1])<.15));
}
export function createHallScene(restore=null){
 const art={carrier:picture('/assets/recipient-research/carrier.webp'),bag:picture('/assets/recipient-research/bag.webp'),walk:picture('/assets/recipient-research/carrier-walk.webp'),bridge:picture('/assets/recipient-research/body-bridge.webp')};
 const runtime=createHallRuntime(restore);let painter=null,opening=restore?.frame?.opening??0,closing=restore?.frame?.closing??0,mode=restore?.frame?.mode??'none',invalidated=false,originalTag=null,originalMaterial=null,trace=[],lastRev=-1;
 let rebound=!restore||!!restore.lift||restore.frame.mode==='loaded-walk';
 let q=runtime.view(),lastPaint=null,activePaints=0,failedPaints=0;
 const assetsReady=()=>Object.values(art).every(ready);
 function record(f){
  if(q.custody.rev!==lastRev){
   lastRev=q.custody.rev;trace.push({phase:q.custody.phase,rev:lastRev,counts:[q.custody.redBasket,q.custody.woodenScoop,q.custody.inAir,q.custody.clothBag],mode,opening,closing,t:f.time,where:{...f.recipient.pos}});
  }
 }
 function tick(f,dt){
  if(!f?.live||!f.movingAllowed||invalidated)return view();
  const r=f.recipient;
  if(!rebound){
   const direct=q.custody.directCustody,shop=q.custody.place==='shop';
   const custody=direct?f.keeper?.originalCustodian:f.currentTag?.deposit===f.currentMaterial&&f.keeper?.joinToken==='joined-porch-1';
   if(!assetsReady()||!samePlantedFeet(f.pose)||!f.currentMaterial||!custody||
      !nativeHallGeometry({recipient:{...r,bagHeld:r.bag},keeper:f.keeper,basket:f.actualBasket,observer:f.observer,direct,shop}).ok)return view();
   painter=createBridgePainter(art);originalMaterial=f.currentMaterial;originalTag=direct?null:f.currentTag;rebound=true;
  }
  if(originalMaterial&&f.currentMaterial!==originalMaterial&&q.custody.phase!=='outside-rest'){invalidated=true;return view();}
  if(originalTag&&f.currentTag!==originalTag&&q.custody.phase!=='outside-rest'){
   // Do not transfer a replacement prop or silently create a second basket.
   // This research route does not yet reconcile legacy reset with partial
   // physical custody. Leave the state visible in diagnostics as a blocker.
   invalidated=true;return view();
  }
  const base={...f,openPoseReady:false,closureContact:null,loadedWalkPoseReady:false};
  const p=q.custody;
  if(p.phase==='met-unverified'&&f.publicTag&&samePlantedFeet(f.pose)&&assetsReady())originalTag=f.currentTag;
  if(p.phase==='met-original'&&f.publicExchange&&samePlantedFeet(f.pose)&&assetsReady())originalMaterial=f.currentMaterial;
  // Only the current keeper, actual fixed ground, and physical positioning
  // can sustain the open/crouch/close motion.
  const held=()=>nativeHallGeometry({recipient:{...r,bagHeld:r.bag},keeper:f.keeper,basket:f.actualBasket,observer:f.observer,requireKeeper:p.phase==='verified',direct:p.directCustody,shop:p.place==='shop'}).ok;
  if(p.phase==='verified'&&!q.transfer){
   if(assetsReady()&&held()&&samePlantedFeet(f.pose)){
    painter??=createBridgePainter(art);mode='open';opening=clamp(opening+dt/.92,1);
    base.openPoseReady=opening===1&&!!poseAt('open',opening,p);
   }
  }
  if(p.phase==='bag-full-open'&&q.transfer?.done){
   if(held()){
    mode='close';
    const target=clamp(closing+dt/1.24,1);
    if(!p.scoopParked&&target>=contacts.parkScoop){
     closing=contacts.parkScoop-eps;base.closureContact='empty-scoop-on-rim';
    }else if(!p.bagClosed&&p.scoopParked&&target>=contacts.closeBag){
     closing=contacts.closeBag-eps;base.closureContact='hands-close-bag';
    }else closing=target;
   }
  }
  if(p.phase==='departing'&&!q.done&&held()){
   mode='close';closing=clamp(closing+dt/1.24,1);base.loadedWalkPoseReady=closing===1&&!!poseAt('close',1,p);
  }
  q=runtime.tick(base,dt);
  if(base.closureContact==='empty-scoop-on-rim'&&q.custody.scoopParked)closing=contacts.parkScoop+eps;
  if(base.closureContact==='hands-close-bag'&&q.custody.bagClosed)closing=contacts.closeBag+eps;
  if(q.transfer&&!q.transfer.done)mode='transfer';
  else if(q.transfer?.done&&q.custody.phase==='bag-full-open'&&mode!=='close')mode='transfer';
  if(q.done)mode='loaded-walk';
  record(f);return view();
 }
 function view(){
  const material=q.custody;
  return {mode,opening,closing,invalidated,custody:material,transfer:q.transfer?{t:q.transfer.t,event:q.transfer.event,done:q.transfer.done,blocked:q.transfer.blocked}:null,done:q.done,trace:[...trace],assetsReady:assetsReady(),paint:lastPaint,paintMetrics:{activePaints,failedPaints}};
 }
 // Rendering never authorizes state. Model + art agreement is expected:
 // every contact moves exactly one quantity or changes a public material pose.
 function visualReady(){
  const p=q.custody;
  if(!assetsReady()||invalidated||!rebound)return false;
  if(mode==='open')return !!(painter&&poseAt('open',opening,p));
  if(mode==='transfer')return !!(q.transfer&&reconcilePaint(q.transfer.pose,p));
  if(mode==='close')return !!(painter&&poseAt('close',closing,p));
  return false;
 }
 function render(ctx,light){
  const active=['open','transfer','close'].includes(mode);
  if(!active)return false;
  if(!rebound)return false;
  activePaints++;
  if(!visualReady()){failedPaints++;return false;}
  const p=q.custody,night=light==='night',afterBasket=g=>{if(p.directCustody)return;g.save();g.filter='none';drawJoinedBasketTag(g,night);g.restore();},paintBasket=(g,qty)=>{g.save();g.filter='none';paintRecipientBasket(g,qty,night);g.restore();};
  ctx.save();if('filter' in ctx&&light!=='day')ctx.filter=light==='night'?'brightness(.56) saturate(.70)':light==='dusk'?'brightness(.86) saturate(.89)':'brightness(.92)';
  let ok=false;
  if(mode==='open')ok=!!painter?.(ctx,'open',opening,p,{afterBasket,paintBasket});
  if(mode==='transfer'&&q.transfer){
   const a=reconcilePaint(q.transfer.pose,p);
   ok=!!a&&paintPublic(ctx,art,q.transfer.pose,p,{afterBasket,paintBasket});
  }
  if(mode==='close')ok=!!painter?.(ctx,'close',closing,p,{afterBasket,paintBasket});
  ctx.restore();if(!ok)failedPaints++;lastPaint={mode,ok,counts:[p.redBasket,p.woodenScoop,p.inAir,p.clothBag]};return ok;
 }
 function basketLayer(){
  return {idle:mode==='none',quantity:q.custody.redBasket,replace:visualReady(),empty:q.custody.redBasket===0&&q.custody.scoopParked&&!invalidated,parked:q.custody.scoopParked&&!invalidated};
 }
 return {tick,view,render,basketLayer,drawParkedScoopAtBasket};
}
// Terminal-only restoration does not replay the physical events, generate a
// new delivery, or manufacture elapsed time. Fresh mounted visuals are
// reconstructed from the recorded public physical outcome, and marked so.
export function restoreTerminalScene(s){
 const f=s.frame;const p={rev:f.rev,phase:'outside-rest',place:f.deposit,redBasket:0,woodenScoop:0,inAir:0,clothBag:12,scoopParked:true,bagClosed:true,publicSlips:[],directCustody:s.direct===true};
 const view=()=>({mode:'loaded-walk',opening:1,closing:1,invalidated:false,custody:{...p},transfer:{t:f.t,event:f.event,done:true,blocked:null},done:true,trace:[],assetsReady:true,paint:null,paintMetrics:{activePaints:0,failedPaints:0},restoredTerminal:true});
 return {tick:view,view,render:()=>false,basketLayer:()=>({idle:false,quantity:0,replace:false,empty:true,parked:true}),drawParkedScoopAtBasket};
}
