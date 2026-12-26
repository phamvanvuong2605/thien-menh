// Mở lối: direct explicit prerequisite, conditional consequence, no simulated completion/grant.
import {admissionChoices} from './thu-xa.js';
const m=b=>b.end-b.start;
const atMinute=d=>d.getHours()*60+d.getMinutes();
const later=(gaps,minute)=>gaps.map(g=>({start:Math.max(g.start,minute),end:g.end})).filter(g=>g.end>g.start);
const valid=t=>t&&t.period==='once'&&t.mode==='check'&&!t.block&&!t.deadlinePassed&&!t.actualUnknown&&!t.overrun&&
 Number.isInteger(t.remaining)&&t.remaining>0&&Number.isInteger(t.deadlineMinute)&&!t.split;
function earliest(t,free){
 const q=admissionChoices([{...t,blockedBy:null}],{free});
 return q.allFit&&!q.truncated?q.sets[0][0]:null;
}
export function openingOffer(s,v){
 if(s.timer||s.thuXa?.disruption||!v.p.declared||v.p.rest||v.p.unknown||v.solution.truncated||v.eligible.length!==2||v.p.blocks.length>=144)return null;
 const blocked=v.remaining.filter(t=>t.blockedBy);
 if(blocked.length!==1||v.remaining.length!==3)return null;
 const y=blocked[0],x=v.eligible.find(t=>t.id===y.blockedBy),z=v.eligible.find(t=>t.id!==x?.id);
 if(![x,y,z].every(valid)||x.remaining>120||x.blockedBy||z.blockedBy||v.protectedId&&v.protectedId!==x.id&&v.protectedId!==y.id)return null;
 // Only a single isolated direct edge. No inferred approval or deeper chain.
 const links=s.vdFlow??[];
 if(links.filter(e=>[x.id,y.id,z.id].includes(e.before)||[x.id,y.id,z.id].includes(e.after)).length!==1||
 !links.some(e=>e.before===x.id&&e.after===y.id))return null;
 if(s.grants[x.id+':all']?.type==='task'||!v.options.some(o=>o.blocks.some(b=>b.id===x.id)&&o.blocks.some(b=>b.id===z.id)))return null;
 const now=atMinute(v.at),free=v.p.free;
 const first=earliest(x,free),other=earliest(z,free);
 if(!first||!other||first.start!==v.p.elapsedBefore||other.start!==v.p.elapsedBefore)return null;
 // The native planner rounds the partial current minute upward. Reserve a
 // future rounded slot only; never start early or over a fixed appointment.
 if(!v.sample&&(!v.p.windows.some(w=>w.start<=now&&now<w.end)||v.p.blocks.some(b=>b.start<=now&&now<b.end)))return null;
 const yFirst=earliest(y,later(free,first.end)),zAfter=earliest(z,later(free,first.end));
 const xAfter=earliest(x,later(free,other.end));
 if(!yFirst||!zAfter||!xAfter||earliest(y,later(free,xAfter.end)))return null;
 const yLatest=Math.max(...free.map(g=>Math.min(g.end,y.deadlineMinute)-y.remaining).filter((n,i)=>n>=free[i].start));
 const latest=Math.min(x.deadlineMinute,yLatest);
 const after=later(free,xAfter.end);
 const longest=Math.max(0,...after.map(g=>Math.max(0,Math.min(g.end,y.deadlineMinute)-g.start)));
 const missing=Math.max(0,y.remaining-longest);
 // If no actual late interval exists, lower bound only; do not imply availability.
 const lowerLate=Math.max(0,xAfter.end+y.remaining-y.deadlineMinute);
 return {slot:first,x,y,z,yFirst,zAfter,other,xAfter,latest,missing,lowerLate,canStart:first.start===now,
  stamp:JSON.stringify([v.stamp,v.p.elapsedBefore,first,other,yFirst,xAfter,latest,missing,links])};
}
