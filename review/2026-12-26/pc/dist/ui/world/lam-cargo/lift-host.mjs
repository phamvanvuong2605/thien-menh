import {validLift,carryPoseForCheckpoint} from './lift-partial.mjs';
// Native source pickup proof, one actual actor. Stop at held waist, no carry
// or deposit until separately proven. Pre-grip uses the reverse authored
// body reach and leaves the stock basket drawn at its true shelf. Native
// idle→authored standing silhouette seam is not yet an art acceptance.
import {picture,ready} from '../artwork.js';
import {project} from '../layout.js';
import {distance} from '../movement.js';
import {createBasketCargo} from './cargo.mjs';
import {pose as liftPose,support,foot,basket} from './rig-q5/lift.mjs';
import {drawLamLift} from './rig-q6/lift-painter.mjs';
import {createLiveStride} from './rig-q6/gait.mjs';
import {carried} from './rig-q6/carry.mjs';
import {paintFrame} from './rig-q6/carry-paint.mjs';
const px=p=>project(p.x,p.y),plus=(a,b)=>({x:a.x+b.x,y:a.y+b.y});
const source=px(basket);
export function createLamLiftHost({target={x:10.668119312436804,y:9.665793731041456},restore=null,waypoints}={}){
 const restoredCarry=restore?.state==='carry'?carryPoseForCheckpoint(restore,waypoints):null;
 if(restore&&!restoredCarry&&!validLift(restore))throw TypeError('invalid held-lift checkpoint');
 const destination=px(target);
 const art={body:picture('/assets/lam-lift-research/Lam-hai-tay-nghien-cuu.png'),arms:[picture('/assets/lam-lift-research/tay-near-goc-cat.png'),picture('/assets/lam-lift-research/tay-far-goc-cat.png')],bridge:picture('/assets/lam-lift-research/lam-Q5-body.webp'),turn:picture('/assets/lam-lift-research/lam-Q6-turn.webp')};
 const readyArt=()=>ready(art.body)&&art.arms.every(ready)&&ready(art.bridge)&&art.bridge.naturalWidth===2800&&art.bridge.naturalHeight===4080&&ready(art.turn);
 let observed=null;const ledger=createBasketCargo({source,destination,observe:()=>observed,restore:restore?.custody??null});
 let state='awaiting-art',t=1,clock=0,root=null,frames=0,failed=0,records=[],painted=0,gait=null,carryPose=null,look=0,weight={drift:0,drop:0},lastProjected=null,walkedTiles=0,beforeWeight=null;
 if(restore){({state,t,clock,root,records}=structuredClone(restore));}
 if(restoredCarry){
  gait=createLiveStride([restore.previousProjected.x,restore.previousProjected.y],{lane:3.9,step:9.25,checkpoint:restore.gait});
  lastProjected={...restore.previousProjected};look=restore.look;weight={...restore.weight};beforeWeight={...restore.beforeWeight};
  walkedTiles=restore.walkedTiles;carryPose=restoredCarry;
 }
 const feetOffsets=support.map(p=>[p.x,p.y]),clamp=v=>Math.min(1,Math.max(0,v)),ease=v=>clamp(v)**2*(3-2*clamp(v));
 const observe=(n,p,supported,destinationSupported=false,q=px(n.pos))=>({live:true,movingAllowed:true,actor:{role:'lam',present:true,foot:q,planted:!p.feet||p.feet.every(f=>f.phase==='support'&&f.lift<.01),shoulders:p.shoulder.map(v=>plus(q,v))},basketFoot:plus(q,p.a),hands:p.hand.map(v=>plus(q,v)),sourceSupported:supported,destinationSupported});
 function tick(n,dt,allowed,player,other,reached=false){
  if(!allowed||!readyArt())return view();
  if(['awaiting-art','pregrip','lift'].includes(state)&&(distance(n.pos,foot)>.004||n.pose==='walk'||distance(n.pos,player)<.48||(other&&distance(n.pos,other)<.48)))return view();
  if(root&&['carry','settle'].includes(state))walkedTiles+=distance(root,n.pos);
  root={...n.pos};
  if(state==='awaiting-art'){state='pregrip';clock=0;t=1;}
  if(state==='pregrip'){
   clock+=dt;t=Math.max(0,1-Math.floor(clock/.9*60)/60);frames++;
   if(t===0){const p=liftPose(0);observed=observe(n,p,true);if(ledger.apply('grip',ledger.view().revision).accepted){state='lift';clock=0;records.push({event:'grip',pos:{...n.pos},world:ledger.view().pos});}else failed++;}
  }else if(state==='lift'){
   const nextClock=clock+dt,next=Math.min(1,Math.floor(nextClock/1.08*60)/60),p=liftPose(next);
   if(next!==t&&p.extend>0){observed=observe(n,p,false);if(!ledger.apply('move-held',ledger.view().revision).accepted){failed++;return view();}}
   clock=nextClock;t=next;frames++;
   if(t===1){state='carry-ready';records.push({event:'held',pos:{...n.pos},world:ledger.view().pos});}
  }else if(state==='carry'||state==='settle'){
   const q=px(n.pos),prev=lastProjected??q,steps=Math.max(1,Math.ceil(dt*60));
   for(let i=1;i<=steps;i++){
    const k=i/steps,inter={x:prev.x+(q.x-prev.x)*k,y:prev.y+(q.y-prev.y)*k};
    const moved=Math.hypot(q.x-prev.x,q.y-prev.y)>.003;
    let gp=gait.update([inter.x,inter.y],{dt:dt/steps,moving:moved,restOffsets:reached?feetOffsets:null,heading:reached?[.71,.70]:null});
    if(!gp.valid){failed++;return view();}
    look+=(ease((.22-gp.dir[1])/.53)-look)*.125;
    if(reached&&look<.006)look=0;
    beforeWeight={...weight};
    try{carryPose=carried(gp,look,weight);}catch{failed++;return view();}
    observed=observe(n,carryPose,false,false,inter);
    if(!ledger.apply('move-held',ledger.view().revision).accepted){failed++;return view();}
   }
   lastProjected=q;
   if(reached){
    state='settle';
    const gp=gait.view();
    const planted=gp.stationary&&gp.feet.every((f,i)=>f.phase==='support'&&Math.hypot(f.point[0]-q.x-feetOffsets[i][0],f.point[1]-q.y-feetOffsets[i][1])<.04);
    const u=liftPose(1);
    if(planted&&look<.006&&Math.hypot(carryPose.a.x-u.a.x,carryPose.a.y-u.a.y)<.12){
     state='lower';clock=0;t=1;
    }
   }
  }else if(state==='lower'){
   const nextClock=clock+dt,next=Math.max(0,1-Math.floor(nextClock/1.08*60)/60),p=liftPose(next);
   if(next!==t){observed=observe(n,p,false);if(!ledger.apply('move-held',ledger.view().revision).accepted){failed++;return view();}}
   clock=nextClock;t=next;
   if(t===0){observed=observe(n,p,false,true);if(ledger.apply('support-on-destination',ledger.view().revision).accepted){state='support';clock=0;records.push({event:'support',pos:{...n.pos},world:ledger.view().pos});}else failed++;}
  }else if(state==='support'){
   clock+=dt;if(clock>=.14){observed=observe(n,liftPose(0),false,true);if(ledger.apply('release',ledger.view().revision).accepted){state='clear';clock=0;t=0;records.push({event:'release',pos:{...n.pos},world:ledger.view().pos});}else failed++;}
  }else if(state==='clear'){
   clock+=dt;t=Math.min(1,Math.max(0,Math.floor((clock-.20)/.8*60)/60));if(clock>=1)state='complete';
  }
  return view();
 }
 function view(){return {state,t,root,frames,failed,painted,ready:readyArt(),custody:ledger.view(),walkedTiles,records:[...records]};}
 function render(ctx,light){
  if(!readyArt()||state==='awaiting-art'||state==='complete')return false;
  ctx.save();if('filter' in ctx&&light!=='day')ctx.filter=light==='night'?'brightness(.56) saturate(.70)':'brightness(.9)';
  if(['carry','settle'].includes(state)&&carryPose)paintFrame(ctx,art,{kind:'walk',p:carryPose},{night:light==='night'});
  else drawLamLift(ctx,art,t,{night:light==='night',hideBasket:ledger.view().owner!=='lam'});ctx.restore();painted++;return true;
 }
 function startCarry(n){if(state!=='carry-ready')return false;const q=px(n.pos);gait=createLiveStride([q.x,q.y],{lane:3.9,step:9.25,initialDir:[.71,.70],initialRestOffsets:feetOffsets});lastProjected=q;state='carry';return true;}
 function liftCheckpoint(){
  if(failed||!painted||!readyArt())return null;
  if(state==='carry'&&gait&&carryPose&&beforeWeight)return structuredClone({state,t,clock,root,custody:ledger.view(),records,gait:gait.checkpoint(),look,weight,beforeWeight,walkedTiles,previousProjected:lastProjected});
  if(state!=='lift')return null;
  const q={state,t,clock,root,custody:ledger.view(),records};
  return validLift(q)?structuredClone(q):null;
 }
 return {tick,view,render,startCarry,liftCheckpoint,ownsBasket:()=>ledger.view().owner==='lam'};
}
