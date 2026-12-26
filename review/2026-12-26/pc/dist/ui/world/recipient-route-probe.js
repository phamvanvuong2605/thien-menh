import {picture,ready} from './artwork.js';
import {createLiveStride} from './live-stride.mjs';
import {drawWalker} from './walk.mjs';
// Internal geometry only: no storyline, dialogue, save, invisible transfer,
// issued target, actor reuse, art asset, create/despawn event, or clock jump.
import {villageNavigation as nav,stationSolids,workBay} from './forge-stage.js';
import {distance,navigationFor} from './movement.js';
import {project} from './layout.js';
const point=(x,y)=>Object.freeze({x,y});
export const nodes=Object.freeze({
  edge:point(14,20.75),bamboo:point(14.19,19.205),outside:point(13.15,19.95),inside:point(11.25,17.85),
  stall:point(8.1,15.8),stallSide:point(9.15,14.90),outdoorApproach:point(10.581881,13.374206),outdoorStand:point(10.806547,13.889105),hallSurveyOnly:point(11.22,9.98),hallApproach:point(10.9,8.94),hallStand:point(11.124666,9.454899)
});
const makeItinerary=(edge,stall=nodes.stall)=>[
  ['exterior-road',nodes.outside],['through-gate-in',nodes.inside],['seeking-stall',stall],
  ['retreat-through-lane',nodes.inside],['through-gate-out',nodes.outside],['exterior-road-return',edge]
];
const gt=project(12,18.8);
function localGate(p){const f=project(p.x,p.y);return {x:f.x-gt.x,y:f.y-gt.y};}
function routeThrough(from,to,extras=[]){
 const solver=extras.length?navigationFor([...stationSolids,workBay,...extras]):nav;
 const r=solver.route(from,to);
 return r.length&&distance(r.at(-1),to)<.05?r:[];
}
export function createRecipientProbe(boundary='edge',{publicCueOnly=false,stanceResearch=false,terminal=null,cargoSide=false,partial=null,lift=null}={}){
 const edge=boundary==='bamboo'?nodes.bamboo:nodes.edge;
 const itinerary=publicCueOnly?[...makeItinerary(edge,cargoSide?nodes.stallSide:nodes.stall).slice(0,3),['walking-to-porch',nodes.hallSurveyOnly],...(stanceResearch?[['walk-to-stance-approach',nodes.hallApproach],['walk-front-left-stance',nodes.hallStand]]:[])]:makeItinerary(edge,cargoSide?nodes.stallSide:nodes.stall);
 const restoredWalk=partial?.frame.mode==='loaded-walk';
 if(restoredWalk)itinerary.push(['loaded-walk-lane',nodes.inside],['loaded-gate-out',nodes.outside],['loaded-outer-path',edge]);
 let p=terminal?{...terminal.frame.pos}:partial?{...partial.frame.pos}:lift?{...lift.receiver}:{...edge},i=lift?2:restoredWalk?itinerary.findIndex(([leg])=>leg===partial.walk.leg):partial?itinerary.length-1:terminal?itinerary.length:0,phase=terminal?'parked-at-walkable-edge':restoredWalk?partial.walk.leg:partial?'waiting-at-stance-no-transfer':lift?'observing-stall':'pre-existing-at-edge',seconds=lift?.records.at(-1)?.at??partial?.walk?.seconds??partial?.records.at(-1)?.at??0,legAge=0,
   path=[],retry=0,stationary=true,facing=1,steps=0,delay=7.5,
   awaitStall=0,held=0,walked=0,hops=0,latestCross=null,witness=null,cue=partial?.cue??null,invite=partial?.invite??null,outdoorCue=partial?.outdoorCue??null,started=Boolean(terminal||partial||lift),loaded=Boolean(terminal||restoredWalk);
 if(lift)latestCross='in';
 if(partial&&!restoredWalk)latestCross=partial.records.findLast(q=>q.type==='crossed-gate')?.direction??null;
 if(restoredWalk){path=partial.walk.path.map(q=>({...q}));latestCross=partial.walk.crossing;stationary=partial.walk.stationary;legAge=partial.walk.legAge;}
 const log=partial?structuredClone(partial.records):lift?structuredClone(lift.records):[];
 const q0=project(p.x,p.y),d0=terminal?project(edge.x-nodes.outside.x,edge.y-nodes.outside.y):project(nodes.outside.x-edge.x,nodes.outside.y-edge.y);
 const art={walk:picture('/assets/recipient-research/carrier-walk.webp'),bag:picture('/assets/recipient-research/bag.webp')};
 const gait=createLiveStride([q0.x,q0.y],{initialDir:partial?.direction??[d0.x,d0.y],checkpoint:partial?.walk?.gait??lift?.receiverGait??null,initialRestOffsets:partial?[[-11.55,1.05],[13.15,-1.20]]:null});
 let pose=gait.view(),poseCount=0,invalid=0,maxPlantSlide=0,doubleSwing=0,blockingActor=null,blockingSeconds=0,askedClear=false;
 const planted=new Map();

 function walkCheckpoint(){
  if(!loaded||!['loaded-walk-lane','loaded-gate-out','loaded-outer-path'].includes(phase))return null;
  return {leg:phase,path:path.map(q=>({...q})),crossing:latestCross,seconds,legAge,stationary,gait:gait.checkpoint()};
 }
 function mark(type,more={}){
  log.push({type,at:seconds,p:{...p},...more});
 }
 function start(){
  if(i>=itinerary.length){phase='parked-at-walkable-edge';stationary=true;blockingActor=null;blockingSeconds=0;mark('stopped-not-despawned');return;}
  [phase]=itinerary[i];legAge=0;retry=0;blockingActor=null;blockingSeconds=0;askedClear=false;
  path=routeThrough(p,itinerary[i][1]);mark('leg',{phase});
 }
 function tickNav(dt,actors){
  if(!(dt>0)||['parked-at-walkable-edge','waiting-at-porch-no-transfer','waiting-at-stance-no-transfer'].includes(phase))return;
  seconds+=dt;
  if(!started){delay-=dt;if(delay>0)return;started=true;start();}
  if(phase==='observing-stall'){
   const lam=actors.find(a=>a.id==='market');
   if(!witness&&lam&&lam.pose!=='walk'&&distance(lam.pos,p)<1.3){
    // Telemetry: actual visible-position candidate for a conversation, not
    // proof of one. This probe deliberately does not infer a next location.
    witness={at:seconds,p:{...p},lam:{...lam.pos},station:lam.station??''};mark('proximity-only');
   }
   if(publicCueOnly)return;
   awaitStall-=dt;if(awaitStall<=0){i++;start();}return;
  }
  if(i>=itinerary.length)return;
  const dest=itinerary[i][1];
  legAge+=dt;retry=Math.max(0,retry-dt);
  if(distance(p,dest)<.025){
   stationary=true;
   if(phase==='seeking-stall'){
    phase='observing-stall';awaitStall=7;mark('reached-stall');
   }else if(publicCueOnly&&phase==='walking-to-porch'){
    phase='waiting-at-porch-no-transfer';mark('reached-porch-no-transfer');
   }else if(stanceResearch&&(phase==='walk-front-left-stance'||phase==='walk-outdoor-front-left')){phase='waiting-at-stance-no-transfer';mark('reached-stance-no-transfer');}else{i++;start();}
   return;
  }
  while(path.length&&distance(p,path[0])<.024)path.shift();
  if(!path.length&&retry===0){path=routeThrough(p,dest);retry=.38;}
  const waypoint=path[0];
  if(!waypoint){stationary=true;held+=dt;blockingActor=null;blockingSeconds=0;return;}
  const d=distance(p,waypoint),pace=1.28,amt=Math.min(pace*dt,d);
  const next=nav.move(p,amt*(waypoint.x-p.x)/d,amt*(waypoint.y-p.y)/d);
  const hurt=actors.find(a=>a.pos&&distance(next,a.pos)<.48&&distance(next,a.pos)<distance(p,a.pos)-1e-6);
  if(hurt){
   if(blockingActor===hurt.id)blockingSeconds+=dt;
   else{blockingActor=hurt.id;blockingSeconds=dt;askedClear=false;}
   stationary=true;held+=dt;
   if(retry===0){
    retry=.42;
    const nearby=actors.filter(a=>a.pos&&distance(a.pos,p)<3.2&&distance(a.pos,dest)>.56)
      .map(a=>({...a.pos,r:.315}));
    const avoid=routeThrough(p,dest,nearby);
    if(avoid.length){path=avoid;hops++;}
   }
   return;
  }
  blockingActor=null;blockingSeconds=0;askedClear=false;
  const increment=distance(p,next);
  if(increment<1e-6){stationary=true;held+=dt;if(retry===0)path=[];return;}
  const face=project(next.x-p.x,next.y-p.y);
  facing=Math.sign(face.x)||facing;
  const old=localGate(p),after=localGate(next);
  if(old.y*after.y<=0&&old.y!==after.y&&Math.abs(old.x)<30&&Math.abs(after.x)<30){
    const direction=after.y<old.y?'in':'out';
    if(latestCross!==direction){latestCross=direction;mark('crossed-gate',{direction,x:after.x,y:after.y});}
  }
  walked+=increment;steps++;stationary=false;p=next;
 }
 // Not a key/token/owner check. A single public speech event from the
 // host, only while the actual recipient is within speaking geometry.
 function witnessPublicLine(event){
  if(!publicCueOnly||phase!=='observing-stall'||cue||
    event?.type!=='published-stall-speech'||event.speaker!=='market'||
    event.text!=='Thúng ở hiên đình.'||!event.at||distance(p,event.at)>1.9)return false;
  cue={speaker:event.speaker,text:event.text,at:{...event.at},heardAt:{...p},seconds};
  mark('witnessed-public-line',{text:event.text,speaker:event.speaker,speakerAt:cue.at});
  i++;start();return true;
 }
 function witnessHallInvite(event){
   // An may invite closer; this is not proof she saw the plaque or consent
   // to any actual transfer. No tag value ever passed to actor.
   if(!stanceResearch||phase!=='waiting-at-porch-no-transfer'||invite||
      event?.type!=='public-hall-invite'||event.speaker!=='elder'||event.text!=='Lại đây xem thẻ.'||!event.at||distance(p,event.at)>1.9)return false;
   invite={speaker:event.speaker,text:event.text,at:{...event.at},heardAt:{...p},seconds};
   mark('witnessed-hall-invite',{text:invite.text});i++;start();return true;
 }
 function witnessOutdoorCall(event){
  if(!publicCueOnly||phase!=='observing-stall'||outdoorCue||cue||
     event?.type!=='published-outdoor-speech'||event.text!=='Thúng đã đặt ngoài sân.'||!['market','elder'].includes(event.speaker)||
     !event.at||distance(p,event.at)>1.9)return false;
  outdoorCue={speaker:event.speaker,text:event.text,at:{...event.at},heardAt:{...p},seconds};
  itinerary.splice(i+1, itinerary.length-i-1,['walking-outdoor-approach',nodes.outdoorApproach],['walk-outdoor-front-left',nodes.outdoorStand]);
  mark('witnessed-outdoor-location',{text:event.text});i++;start();return true;
 }
 function tick(dt,actors){
  if(!Object.values(art).every(ready))return; // never move an unloaded invisible actor.
  tickNav(dt,actors);
  const c=project(p.x,p.y);
  pose=gait.update([c.x,c.y],{dt,moving:!stationary,restOffsets:phase==='waiting-at-stance-no-transfer'?[[-11.55,1.05],[13.15,-1.20]]:null});poseCount++;
  if(!pose.valid)invalid++;
  if(!pose.feet.some(f=>f.phase==='support'))doubleSwing++;
  for(const f of pose.feet)if(f.phase==='support'){
   const key=f.side+':'+f.plant,trail=planted.get(key);
   if(trail)maxPlantSlide=Math.max(maxPlantSlide,Math.hypot(f.point[0]-trail[0],f.point[1]-trail[1]));
   else planted.set(key,f.point);
  }
 }
 function draw(ctx,light){
  if(!pose.valid||!Object.values(art).every(ready))return;
  ctx.save();if('filter' in ctx&&light!=='day')ctx.filter=light==='night'?'brightness(.56) saturate(.70)':light==='dusk'?'brightness(.86) saturate(.89)':'brightness(.92)';
  // No transfer in this clone: the bag remains empty through the route.
  drawWalker(ctx,art,pose,{kind:loaded?'loaded':'empty'});ctx.restore();
 }
 function departWithBag(evidence){
  if(loaded||phase!=='waiting-at-stance-no-transfer'||evidence?.done!==true||
    !evidence.custody?.bagClosed||!evidence.custody?.scoopParked||evidence.custody?.redBasket!==0)return false;
  loaded=true;
  itinerary.push(['loaded-walk-lane',nodes.inside],['loaded-gate-out',nodes.outside],['loaded-outer-path',edge]);
  i++;start();mark('departed-stance-with-closed-bag');return true;
 }
 function requestSpace(){
  if(blockingActor!=='player'||blockingSeconds<1.25||askedClear)return false;
  askedClear=true;mark('asked-player-for-space',{blockingSeconds});return true;
 }
 return Object.freeze({tick,draw,stationCheckpoint:()=>phase==='observing-stall'?gait.checkpoint():null,requestSpace,departWithBag,walkCheckpoint,witnessOutdoorCall,witnessPublicLine,witnessHallInvite,pos:()=>p,view:()=>({
  position:{...p},phase,legAge,seconds,stationary,walked,steps,hops,held,
  boarding:localGate(p),count:1,gait:{pose,poseCount,invalid,maxPlantSlide,doubleSwing},witness,cue,invite,outdoorCue,loaded,restoredTerminal:!!terminal,blockingActor,blockingSeconds,records:[...log]
 })});
}
