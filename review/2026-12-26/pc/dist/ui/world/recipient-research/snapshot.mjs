// A research persistence envelope for observed PUBLIC material state only.
// No elapsed wall clock, personal goals, Diary, rewards or stage inference.
// It validates an actual captured frame; host still has to restore the
// actor, basket, and current pose, and prove them before continuing.
import {statusAt,activeSeconds} from './handoff-render.mjs';
import {events,poseCounts} from './controller.mjs';
const exact=(o,keys)=>o&&Object.getPrototypeOf(o)===Object.prototype&&Object.keys(o).length===keys.length&&keys.every(k=>Object.hasOwn(o,k));
const id=s=>typeof s==='string'&&/^[a-f0-9]{32}$/.test(s);
const validPoint=p=>exact(p,['x','y'])&&Number.isFinite(p.x)&&Number.isFinite(p.y)&&p.x>=0&&p.x<=24&&p.y>=0&&p.y<=24;
const phases=new Set(['outside','seeking-stall','ask','seeking-keeper','met-unverified','verified','receiving','bag-full-open','departing','outside-village','outside-rest']);
const modes=new Set(['none','open','transfer','close','loaded-walk']);
export function validCapture(x){
 if(!exact(x,['v','session','rev','deposit','phase','mode','pos','counts','scoopParked','bagClosed','t','event','opening','closing'])||
  x.v!==1||!id(x.session)||!Number.isSafeInteger(x.rev)||x.rev<0||
  !['none','hall','shop'].includes(x.deposit)||!phases.has(x.phase)||!modes.has(x.mode)||!validPoint(x.pos)||
  !Array.isArray(x.counts)||x.counts.length!==4||!x.counts.every(n=>Number.isInteger(n)&&n>=0&&n<=12)||
  x.counts.reduce((a,b)=>a+b,0)!==12||x.counts[1]>4||x.counts[2]>4||
  typeof x.scoopParked!=='boolean'||typeof x.bagClosed!=='boolean'||
  ![x.t,x.opening,x.closing].every(Number.isFinite)||x.t<0||x.t>activeSeconds||x.opening<0||x.opening>1||x.closing<0||x.closing>1||
  !Number.isInteger(x.event)||x.event<0||x.event>events.length)return false;
 const initial=x.counts.every((n,i)=>n===[12,0,0,0][i]),finished=x.counts.every((n,i)=>n===[0,0,0,12][i]);
 if(x.mode==='none')return initial&&!x.scoopParked&&!x.bagClosed&&x.t===0&&x.event===0&&x.opening===0&&x.closing===0&&(!['receiving','bag-full-open','departing','outside-village','outside-rest'].includes(x.phase));
 if(x.deposit==='none')return false;
 if(x.mode==='open')return x.phase==='verified'&&initial&&!x.bagClosed&&!x.scoopParked&&x.t===0&&x.event===0&&x.closing===0;
 // Cross-check animation state with physics event cursor: at a barrier the
 // time may be just before the next event, never past an uncommitted event.
 const actual=poseCounts(statusAt(x.t));
 const passed=events.filter(e=>e.t<x.t).length;
 if(actual.some((n,i)=>n!==x.counts[i])||passed!==x.event||x.opening!==1)return false;
 if(x.mode==='transfer')return ['verified','receiving','bag-full-open'].includes(x.phase)&&!x.scoopParked&&!x.bagClosed&&x.closing===0&&(x.phase==='bag-full-open')===finished;
 if(x.mode==='close')return finished&&x.event===events.length&&x.t===activeSeconds&&x.scoopParked===(x.closing>=.11)&&x.bagClosed===(x.closing>=.45)&&x.phase===(x.bagClosed?'departing':'bag-full-open');
 return finished&&x.event===events.length&&x.t===activeSeconds&&x.scoopParked&&x.bagClosed&&x.closing===1&&['departing','outside-village','outside-rest'].includes(x.phase);
}
export function saveCapture(current,next,expected){
 if(!validCapture(next)||!validCapture(current)||current.session!==next.session||expected!==current.rev||next.rev!==current.rev+1)return null;
 // An event/custody cursor never goes backwards in the same observed run.
 if(next.event<current.event||next.counts[0]>current.counts[0]||next.counts[3]<current.counts[3]||
    current.bagClosed&&!next.bagClosed||current.scoopParked&&!next.scoopParked)return null;
 return structuredClone(next);
}
export function restoreCapture(s){
 if(!validCapture(s))return null;
 // Preserve only captured public facts. No "elapsed time" input exists.
 return {frame:structuredClone(s),requiresNativeRebind:true,canContinue:false};
}
// The host cannot resume a saved clock simply because old story text happens
// to say the basket is at that place. Rebind is a separate barrier, for one
// material batch and one recipient. The host must actually render the saved
// physical pose and verify the public current props before authorizing motion.
export function rebindCapture(restored,observed){
 const f=restored?.frame;
 if(!restored?.requiresNativeRebind||!validCapture(f)||!observed?.live||
    observed.session!==f.session||observed.materialPlace!==f.deposit||
    !validPoint(observed.actualRecipientPos)||
    Math.hypot(observed.actualRecipientPos.x-f.pos.x,observed.actualRecipientPos.y-f.pos.y)>.02||
    !Array.isArray(observed.visibleMaterialCounts)||observed.visibleMaterialCounts.length!==4||
    observed.visibleMaterialCounts.some((n,i)=>n!==f.counts[i])||
    observed.actualActorCount!==1||
    observed.poseReconstructed!==true||
    observed.contactCursor!==f.event||
    observed.scoopParked!==f.scoopParked||observed.bagClosed!==f.bagClosed)return null;
 return {frame:structuredClone(f),requiresNativeRebind:false,canContinue:true};
}
