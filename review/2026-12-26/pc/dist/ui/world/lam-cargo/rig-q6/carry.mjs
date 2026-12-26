import {landmark as upperPoint} from './turn-mesh.mjs';
import {pose as liftPose,support,foot,basket,rim} from '../rig-q5/lift.mjs';
import {createBasketCargo} from '../cargo.mjs';
import {stationSolids,workBay} from '../../forge-stage.js';
import {navigationFor} from '../../movement.js';
import {project,unproject} from '../../layout.js';
import {createLiveStride} from './gait.mjs';
export const source=basket, from=foot, to={x:10.668119312436804,y:9.665793731041456};
const first=liftPose(0),upright=liftPose(1),mount=first.a;
const clamp=x=>Math.max(0,Math.min(1,x)),s=x=>clamp(x)**2*(3-2*clamp(x));
const add=(a,b)=>({x:a.x+b.x,y:a.y+b.y}),sub=(a,b)=>({x:a.x-b.x,y:a.y-b.y});
const mix=(a,b,t)=>({x:a.x+(b.x-a.x)*t,y:a.y+(b.y-a.y)*t});
const d=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y),xy=([x,y])=>({x,y}),tuple=p=>[p.x,p.y];
const projectP=p=>project(p.x,p.y);
export const arrive=sub(to,unproject(mount.x,mount.y));
export const turnAt={x:10.48,y:10.21};
const obstacles=[{x:8.35,y:15.28,r:.48},{x:9.50,y:14.94,r:.48},{x:12.48,y:9.73,r:.48},{x:11.51,y:8.70,r:.48}];
export const nav=navigationFor([...stationSolids,workBay,...obstacles]);
function route(a,b){
 const p=nav.route(a,b);if(!p.length||d(p.at(-1),b)>.005)throw Error('ground route failed');return p;
}
export const path=[from,...route(from,turnAt),...route(turnAt,arrive)];
const axis=(a,b)=>{
 const L=d(a,b);return {x:(b.x-a.x)/L,y:(b.y-a.y)/L};
};
function inv(P,T,l1,l2,near){
 const L=d(P,T);
 if(L>l1+l2-.001||L<Math.abs(l1-l2)+.001)return null;
 const u=(l1*l1-l2*l2+L*L)/(2*L),v=Math.sqrt(l1*l1-u*u),q=axis(P,T),c=add(P,{x:q.x*u,y:q.y*u});
 const a={x:c.x-q.y*v,y:c.y+q.x*v},b={x:c.x+q.y*v,y:c.y-q.x*v};
 return near?a.y>b.y?a:b:a.y<b.y?a:b;
}
function arm(S,H){
 const E=inv(S,H,13.4,14.55,true);if(!E)throw Error('arm out of reach '+d(S,H));
 return [S,E,H];
}
// Body is driven by the real projected gait. Both wrist geometry and
// cargo centre derive from its carried frame; no scripted destination lerp.
export function carried(g,t,memory=null){
 const local=(q)=>sub(xy(q),xy(g.p));
 const balance=(g.feet.find(q=>q.phase==='support')?.side??0)===0?-.9:.9;
 const wobble=.72*Math.sin(g.phase)*s(g.bob/.8),rear=Math.round(26*clamp(t))/26;
 const supportY=(g.bob*.8),feetLocal=g.feet.map(f=>local(f.point));
 const motion=s((d(feetLocal[0],support[0])+d(feetLocal[1],support[1]))/15);
 const anchor=g.feet.filter(q=>q.phase==='support').map(q=>local(q.point));
 const backing=anchor.reduce((a,k)=>a+k.x,0)/anchor.length;
 const driftTarget=Math.max(-3.05,Math.min(2.8,(backing-.1)*.32))*motion;
 const drift=memory?memory.drift+=(driftTarget-memory.drift)*.14:driftTarget;
 const body={x:balance*s(g.bob/.8)*.4-g.dir[0]*g.bob*.43+drift,y:-supportY};
 const hipWidth=1-motion*.35;
 // A loaded pelvis cannot remain too high over an extended planted leg.
 // Lower its weight enough to keep a reachable hip-to-ankle triangle.
 const ref=[{x:-7.4,y:-33.8},{x:6.6,y:-34.6}],ank=[{x:-9.65,y:-8.4},{x:8.3,y:-12}];
 for(let i=0;i<2;i++){
  const f=g.feet[i],z=local(f.point),dst={x:ank[i].x+z.x-support[i].x,y:ank[i].y+z.y-support[i].y-f.z};
  const X=dst.x-ref[i].x*hipWidth-body.x,W=i?29.1:30.0;
  if(Math.abs(X)>=W)throw Error('foot outran loaded stance '+X);
  body.y=Math.max(body.y,Math.min(3.4,dst.y-Math.sqrt(W*W-X*X)-ref[i].y));
 }

 if(memory){memory.drop+=(body.y-memory.drop)*.19;body.y=memory.drop;}
 const sh=['s0','s1'].map(id=>add(upperPoint(id,rear),body));
 const a=add(upright.a,add(body,{x:3.4*rear+wobble,y:-2.3*rear+.23*Math.sin(g.phase)*g.bob}));
 const hands=rim(a),arms=sh.map((x,i)=>arm(x,hands[i]));
 return {kind:'walk',rear,body,hipWidth,a,arm:arms,shoulder:sh,hand:hands,
    feet:g.feet.map((f,i)=>({side:i,point:local(f.point),lift:f.z,phase:f.phase,plant:f.plant,world:xy(f.point)}))};
}
const direction=(a,b)=>projectP(sub(b,a));
const eps=.0001;
export function simulate({hz=60,speed=.73}={}){
 const frames=[],at=projectP(from),propStart=projectP(source),dest=projectP(to),keys={},spots={};
 let seen,stage,stats={maxGrip:0,maxPlantSlide:0,maxArm:0,maxCarriedStep:0,doubleSwing:0,rearMax:0,frontFrames:0,rearFrames:0,earlyReleaseRejected:false,soleErrorAtDown:0,postReleaseGap:0};
 const ledger=createBasketCargo({source:propStart,destination:dest,observe:()=>seen}), plants=new Map();
 const isSupport=p=>p.every(x=>x.phase==='support');
 function record(kind,q,p,ground=false,event='move-held',visibleH=null){
  const ws=x=>add(x,q),hand=visibleH??p.hand,shoe=p.feet??support.map((z,i)=>({side:i,point:z,lift:0,phase:'support',plant:0,world:ws(z)}));
  seen={live:true,movingAllowed:true,actor:{role:'lam',present:true,foot:q,planted:isSupport(shoe),shoulders:p.shoulder.map(ws)},basketFoot:ws(p.a),
    hands:hand.map(ws),sourceSupported:kind==='lift'&&d(ws(p.a),propStart)<1e-6,
    destinationSupported:ground};
  for(let i=0;i<2;i++){
   const gd=d(rim(seen.basketFoot)[i],seen.hands[i]);
   if(kind==='clear')stats.postReleaseGap=Math.max(stats.postReleaseGap,gd);else stats.maxGrip=Math.max(stats.maxGrip,gd);
   stats.maxArm=Math.max(stats.maxArm,d(seen.actor.shoulders[i],seen.hands[i]));
   const f=shoe[i],k=i+':'+f.plant,prev=plants.get(k);
   if(kind==='walk'&&f.phase==='support'){if(prev)stats.maxPlantSlide=Math.max(stats.maxPlantSlide,d(prev,f.world));plants.set(k,f.world);}
  }
  if(shoe.every(q=>q.phase==='swing'))stats.doubleSwing++;
  if(kind==='walk'){
   stats.rearMax=Math.max(stats.rearMax,p.rear);
   if(p.rear<.1)stats.frontFrames++;if(p.rear>.9)stats.rearFrames++;
  }
  const before=ledger.view(); 
  if(event&&!ledger.apply(event,before.revision).accepted)throw Error('cargo refuses '+kind+' '+event+' '+JSON.stringify(seen));
  const state=ledger.view();
  if(kind==='walk')stats.maxCarriedStep=Math.max(stats.maxCarriedStep,d(state.pos,before.pos));
  const f={kind,q,p,hand,shoe,phase:state.phase,owner:state.owner,real:[...path],cargo:state.pos,dep:ground};
  frames.push(f);return frames.length-1;
 }
 let last;
 for(let i=0;i<=60;i++){const p=liftPose(i/60);last=record('lift',at,{...p,kind:'lift'},false,i===0?'grip':p.extend?'move-held':null);if(i===0)keys.grip=last;}
 keys.stand=last;
 const g=createLiveStride(tuple(at),{lane:3.9,step:9.25,initialDir:tuple(direction(path[0],path[1]))});
 // handoff the same two planted offsets, calibrating before play

 for(let i=0;i<48;i++)g.update(tuple(at),{moving:false,dt:1/hz,restOffsets:support.map(tuple)});
 const settled=g.view().feet;
 for(let i=0;i<2;i++)if(d(xy(settled[i].point),add(at,support[i]))>.026)throw Error('initial seed feet mismatch');
 let lastG=g.view(),look=0,seenTurn=false;
 const weight={drift:0,drop:0};
 for(let j=0;j<path.length-1;j++){
  const a=path[j],b=path[j+1],edge=d(a,b),tCount=Math.ceil(edge/speed*hz);
  for(let i=1;i<=tCount;i++){
   const point=projectP(mix(a,b,i/tCount));
   lastG=g.update(tuple(point),{moving:true,dt:1/hz});if(!lastG.valid)throw Error('stride rejected actual advance');
   const desired=s((.22-lastG.dir[1])/.53);
   look+=(desired-look)*.125;
   // Count distinct stable near/front and far/rear only away from the seam.
   const p=carried(lastG,look,weight);
   last=record('walk',point,p,false,'move-held');
   if(j===0&&i===Math.floor(tCount*.65))keys.front=last;
   if(!seenTurn&&look>.46&&look<.6){keys.turn=last;seenTurn=true;}
   if(j===2&&i===Math.floor(tCount*.46))keys.rear=last;
   if(j===path.length-2&&i===Math.floor(tCount*.79))keys.return=last;
  }
 }
 const stop=projectP(arrive);
 for(let i=0;i<52;i++){
  lastG=g.update(tuple(stop),{moving:false,dt:1/hz,restOffsets:support.map(tuple),heading:[.71,.70]});
  look+=(0-look)*.11;if(i>40)look=0;
  if(i>43&&Math.abs(weight.drift)<.008)weight.drift=0;
  if(i>43&&Math.abs(weight.drop)<.008)weight.drop=0;
  last=record('walk',stop,carried(lastG,look,weight));
 }
 for(let i=0;i<2;i++)stats.soleErrorAtDown=Math.max(stats.soleErrorAtDown,d(xy(lastG.feet[i].point),add(stop,support[i])));
 if(stats.soleErrorAtDown>.026||!lastG.stationary)throw Error('set-down without planted arrival');
 keys.rest=last;
 // Same anchored bend is played as frame-by-frame positive contact on a
 // different verified surface. It does not reverse simulation state.
 for(let i=1;i<=60;i++){
  const p=liftPose(1-i/60);const contact=i===60; 
  last=record('lower',stop,{...p,kind:'lift'},contact,contact?'support-on-destination':'move-held');
  if(i===34)keys.lower=last;
  if(i===59)stats.earlyReleaseRejected=!ledger.apply('release',ledger.view().revision).accepted;
 }
 keys.contact=last;
 const floor=liftPose(0);
 // Hold a visible beat with both hands in the physically supported state.
 for(let i=0;i<8;i++)last=record('lower',stop,{...floor,kind:'lift'},true,null);
 keys.release=record('lower',stop,{...floor,kind:'lift'},true,'release');
 for(let i=1;i<=12;i++){
  const v=s(i/12),h=floor.hand.map((a,j)=>({x:a.x+(j?2.6:-2.6)*v,y:a.y-5*v}));
  last=record('clear',stop,{...floor,kind:'lift'},true,null,h);
 }
 keys.clear=last;
 const end=ledger.view();
 stats.stride=end.stride;stats.totalFrames=frames.length;stats.finalOffset=d(end.pos,dest);
 return {frames,stats,keys,end,path};
}
