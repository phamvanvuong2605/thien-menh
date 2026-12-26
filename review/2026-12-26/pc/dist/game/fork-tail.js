// Explicitly repair only the future tail of an owned two-part fork.
import {isOwnedPart,splitAllowed} from './thu-xa-split.js';
import {branchFacts} from './giu-nga.js';
const same=(a,b)=>a.id===b.id&&a.start===b.start&&a.end===b.end;
const cut=(free,b)=>free.flatMap(g=>g.end<=b.start||g.start>=b.end?[g]:[
 g.start<b.start?{start:g.start,end:b.start}:null,b.end<g.end?{start:b.end,end:g.end}:null].filter(Boolean));
export function forkTailOffer(s,v){
 const r=s.thuXa?.keepFork,receipt=s.thuXa?.receipt,undo=s.banHomNayUndo,p=v.p;
 if(!r||r.day!==v.day||r.epoch!==(s.restoreEpoch??'')||s.timer||p.rest||!p.declared||s.thuXa?.disruption||
  !receipt||!undo||undo.day!==v.day||undo.epoch!==(s.restoreEpoch??''))return null;
 const t=p.items.find(t=>t.id===r.common),branches=r.branches.map(id=>p.items.find(q=>q.id===id));
 if(!t||t.mode!=='check'||t.period!=='once'||t.override||t.actualUnknown||!Number.isInteger(t.remaining)||
  !t.seconds||t.blockedBy||t.deadlinePassed||splitAllowed(s,t.id,v.at)||
  branches.some(b=>!b||b.block||b.blockedBy||!Number.isInteger(b.deadlineMinute)||!Number.isInteger(b.remaining)||splitAllowed(s,b.id,v.at)))return null;
 const slots=t.blocks;
 if(slots.length!==2||slots.some(b=>!isOwnedPart(s,b,v.at)||!undo.blocks.some(q=>same(q,b))))return null;
 const [first,last]=slots;
 if(first.end>p.elapsedBefore||last.start<p.elapsedBefore||t.seconds>=t.estimate*60||
  t.deadlineMinute===null||last.end>t.deadlineMinute||last.end-last.start!==t.reserved)return null;
 const missing=t.remaining-t.reserved;
 if(missing<=0)return null;
 const gap=p.free.find(g=>g.start===last.end);
 const room=Math.max(0,Math.min(gap?.end??last.end,t.deadlineMinute,last.start+120)-last.end);
 const extra=Math.min(room,missing);
 const newSlot={...last,end:last.end+extra};
 // Do not make an already available unchosen branch impossible.
 const branchLoss=branches.some(b=>branchFacts(b,p.free).latest!==null&&branchFacts(b,cut(p.free,newSlot)).latest===null);
 const allowed=extra===missing&&!branchLoss;
 return {t,first,last,newSlot,missing,extra,shortfall:missing-extra,branchLoss,allowed,
  stamp:JSON.stringify([p.stamp,p.elapsedBefore,r,first,last,newSlot,missing,allowed])};
}
export function updateForkTailReceipt(s,old,next){
 const change=b=>same(b,old)?{...next}:b;
 s.thuXa.receipt.blocks=s.thuXa.receipt.blocks.map(change);
 s.thuXa.receipt.parts=s.thuXa.receipt.parts.map(change);
 s.banHomNayUndo.blocks=s.banHomNayUndo.blocks.map(change);
}
