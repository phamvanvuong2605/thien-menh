// Research-only contract. No default map, world save, global planner or fallbacks.
import {metric} from '../../game/grove-map.js';
import {clearTrailLine, walkableTrail} from '../../game/trail-movement.js';

const point=p=>p&&Number.isFinite(p.x)&&Number.isFinite(p.y)&&p.x>=0&&p.x<=1280&&p.y>=0&&p.y<=824;
const near=(a,b,epsilon=.001)=> point(a)&&point(b)&&metric(a,b)<=epsilon;
const clone=p=>({x:p.x,y:p.y});
const pos=(a,b,t)=>({x:a.x+t*(b.x-a.x),y:a.y+t*(b.y-a.y)});
const pointKey=p=>p.x+','+p.y;
const yes=(v)=>v===true;
const safeStep=6;

export function createReader(actorId){
 let knowledge=null,phase='village',feet=null,index=0;
 const status=(why)=>({phase,why,feet:feet&&clone(feet),leg:index,
   board:knowledge?.board??null});
 // All predicates describe the same physically observed frame. The host,
 // not this library or a UI click, must attest them. Not a save/security boundary.
 function observe(f){
  if(phase!=='village'||f?.reader?.id!==actorId||!f.post?.id||!f.post?.version||
     f.scene!=='village'||f.post.owner!=='posted'||f.post.savedPhase!=='gate'||
     f.post.id!==f.paperPaintedAt||f.post.version!==f.paperVersion||
     ![f.faceClear,f.lightSufficient,f.reader.planted,f.reader.facingPaper].every(yes)||
     !f.reader.feet||!f.post.feet||!Number.isFinite(f.reader.feet.x)||!Number.isFinite(f.reader.feet.y)||
     !Number.isFinite(f.post.feet.x)||!Number.isFinite(f.post.feet.y)||
     Math.hypot(f.reader.feet.x-f.post.feet.x,f.reader.feet.y-f.post.feet.y)>=1.4)
    return status('not-a-sighting');
  const d=f.drawing;
  // A geometric route with two registered places is different from a directional
  // sentence, an unlit thumbnail, a photo of yesterday's board or a verbal story.
  if(d?.kind!=='geometric'||d.marks?.entry?.label!=='Cổng làng'||
    d.marks?.destination?.label!=='Bờ suối'||!point(d.marks.entry.p)||!point(d.marks.destination.p)||
    !Array.isArray(d.ink)||d.ink.length<2||d.ink.length>32||!d.ink.every(point)||
    new Set(d.ink.map(pointKey)).size!==d.ink.length||
    !Array.isArray(d.legibleSegments)||d.legibleSegments.length!==d.ink.length-1||
    d.legibleSegments.some(v=>typeof v!=='boolean'))return status('no-registered-geometry');
  // Reverse a stroke, never a sentence. Seen ink can end at the first unreadable leg.
  let stroke,readable;
  if(near(d.ink[0],d.marks.entry.p)&&near(d.ink.at(-1),d.marks.destination.p)){
    stroke=d.ink;readable=d.legibleSegments;
  }else if(near(d.ink.at(-1),d.marks.entry.p)&&near(d.ink[0],d.marks.destination.p)){
    stroke=d.ink.slice().reverse();readable=d.legibleSegments.slice().reverse();
  }else return status('stroke-does-not-join-landmarks');
  const unreadable=readable.indexOf(false);
  if(unreadable===0)return status('first-link-unreadable');
  knowledge={board:{id:f.post.id,version:f.post.version},entry:clone(d.marks.entry.p),
    stroke:(unreadable<0?stroke:stroke.slice(0,unreadable+1)).map(clone),
    complete:unreadable<0};
  return status('read-geometry');
 }
 function cross(f){
  if(phase!=='village'||!knowledge)return status('no-map-learned');
  if(f?.id!==actorId||f?.from!=='village-apron'||f?.to!=='trail-entry'||
     f.actualCross!==true||f.authorizedPortal!==true||
     !near(f.trailFeet,knowledge.entry,1)||!walkableTrail(f.trailFeet))
    return status('no-physical-portal');
  phase='trail';feet=clone(f.trailFeet);return status('crossed');
 }
 // A single local microstep. Strategy supplies exactly the next copied stroke.
 // Nav can veto an unsafe or non-authored connection; it may not return a path.
 function advance({sameActor,knownLeg,visibleClear,budget=6}={}){
  if(phase!=='trail')return status('not-on-trail');
  if(sameActor!==true||typeof knownLeg!=='function'||typeof visibleClear!=='function'||
     !Number.isFinite(budget)||budget<=0)return status('no-local-observation');
  const a=knowledge.stroke[index],b=knowledge.stroke[index+1];
  if(!b){
    if(!knowledge.complete)return status('no-ink-beyond-here');
    phase='arrived';
    return status('at-observed-destination');
  }
  if(!yes(knownLeg(a,b)))return status('not-an-authored-connection');
  const len=metric(feet,b),next=len>.001?pos(feet,b,Math.min(len,safeStep,budget)/len):clone(b);
  if(!clearTrailLine(feet,next)||!yes(visibleClear(feet,next)))return status('stop-here-no-hidden-route');
  feet=next;
  if(near(feet,b))index++;
  return status('stepped');
 }
 return Object.freeze({observe,cross,advance,status});
}
