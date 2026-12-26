// Giữ ngả: a common action may keep two genuinely different decisions alive.
// Never infer what matters; the user must explicitly name the common task.
import {admissionChoices} from './thu-xa.js';
import {current,safeId,validDay,today} from './tasks.js';
const distinct=bs=>[...new Set(bs.map(b=>b.id))];
const duration=b=>b.end-b.start;
const due=t=>t.deadlineMinute;
function afterSlot(gaps,b){
 return gaps.flatMap(g=>g.end<=b.start||g.start>=b.end?[{...g}]:
  [g.start<b.start?{start:g.start,end:b.start}:null,b.end<g.end?{start:b.end,end:g.end}:null].filter(Boolean));
}
export function branchFacts(t,free){
 const usable=free.map(g=>({start:g.start,end:Math.min(g.end,due(t))})).filter(g=>g.end>g.start);
 const largest=Math.max(0,...usable.map(duration));
 const starts=usable.filter(g=>duration(g)>=t.remaining).map(g=>g.end-t.remaining);
 const finish=free.find(g=>duration(g)>=t.remaining);
 return {id:t.id,title:t.title,minutes:t.remaining,due:due(t),latest:starts.length?Math.max(...starts):null,
  missing:Math.max(0,t.remaining-largest),earliestFinish:finish?finish.start+t.remaining:null};
}
const hasDeadline=t=>Number.isInteger(t?.deadlineMinute)&&Number.isInteger(t.remaining)&&t.remaining>0&&!t.split;
function cleanEvidence(v){
 return v.p.declared&&!v.p.rest&&!v.p.unknown&&!v.solution.truncated&&
  v.remaining.every(t=>v.eligible.some(q=>q.id===t.id));
}
export function keepForkOffer(s,v){
 if(s.timer||s.thuXa?.disruption||!v.protectedId||!cleanEvidence(v)||v.solution.allFit||
   v.eligible.length!==3||v.options.length!==2||v.eligible.some(t=>!hasDeadline(t)))return null;
 const common=v.eligible.find(t=>t.id===v.protectedId);
 if(!common||common.remaining>120)return null;
 const sets=v.options.map(o=>distinct(o.blocks));
 if(sets.some(ids=>ids.length!==2||!ids.includes(common.id))||sets[0].find(id=>id!==common.id)===sets[1].find(id=>id!==common.id))return null;
 const alternatives=v.eligible.filter(t=>t!==common);
 const gap=v.p.free[0];
 if(!gap||gap.start!==v.p.elapsedBefore||gap.end-gap.start<common.remaining||gap.start+common.remaining>due(common))return null;
 const slot={id:common.id,start:gap.start,end:gap.start+common.remaining};
 // The action starts now, not in a future gap or during a fixed appointment.
 const minute=v.at.getHours()*60+v.at.getMinutes();
 if(!v.sample&&(!v.p.windows.some(w=>w.start<=minute&&minute<w.end)||
  v.p.blocks.some(b=>b.start<=minute&&minute<b.end)))return null;
 const free=afterSlot(v.p.free,slot);
 const branches=alternatives.map(t=>branchFacts(t,free));
 const proof=alternatives.map(t=>admissionChoices([t],{free}));
 const kept=proof.map(x=>x.allFit&&!x.truncated);
 if(!kept.some(Boolean))return null;
 // Only claim a fork if both can still be completed after the common action.
 // If one is lost, show the concrete price; no C-first action.
 const stamp=JSON.stringify([v.stamp,slot,branches,kept,v.options.map(o=>o.blocks)]);
 return {kind:kept.every(Boolean)?'keep':'cost',slot,common:{id:common.id,title:common.title,minutes:common.remaining},branches,kept,stamp};
}
export function validFork(s){
 const q=s.thuXa?.keepFork;
 return q===undefined||Boolean(q&&typeof q==='object'&&validDay(q.day)&&typeof q.epoch==='string'&&q.epoch.length<=80&&
 safeId(q.common)&&Array.isArray(q.branches)&&q.branches.length===2&&q.branches.every(safeId)&&new Set([q.common,...q.branches]).size===3);
}
export function completedFork(s,v,d){
 const r=s.thuXa?.keepFork;
 if(!r||r.day!==v.day||r.epoch!==(s.restoreEpoch??'')||s.timer||s.thuXa?.disruption||!v.p.declared||v.p.rest||v.p.unknown)return null;
 const done=s.tasks.find(t=>t.id===r.common);
 if(!done||!current(s,done,d))return null;
 const branches=r.branches.map(id=>v.p.items.find(t=>t.id===id));
 if(branches.some(t=>!t||t.block||t.blockedBy||!Number.isInteger(t.remaining)||!Number.isInteger(t.deadlineMinute))||
 v.remaining.some(t=>!r.branches.includes(t.id)&&t.uncovered>0))return null;
 // If user now authorizes splitting a branch, the old contiguous calculation
 // is no longer the correct model; leave current native options to speak.
 if(v.remaining.some(t=>r.branches.includes(t.id)&&t.split))return null;
 return {title:done.title,branches:branches.map(t=>branchFacts(t,v.p.free))};
}
