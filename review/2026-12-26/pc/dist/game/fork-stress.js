// Conditional common-action duration test. No plan, estimate or grant writes.
import {keepForkOffer,branchFacts} from './giu-nga.js';
import {admissionChoices} from './thu-xa.js';
const cut=(free,b)=>free.flatMap(g=>g.end<=b.start||g.start>=b.end?[{...g}]:[g.start<b.start?{start:g.start,end:b.start}:null,b.end<g.end?{start:b.end,end:g.end}:null].filter(Boolean));
export function forkStress(s,v,a){
 const o=keepForkOffer(s,v);
 if(!o||o.kind!=='keep'||a.stamp!==o.stamp||Number(a.elapsed)!==v.p.elapsedBefore)throw Error('Hai ngả hoặc giờ đã đổi; hãy xem lại phương án hiện tại.');
 const n=Number(a.minutes),common=v.eligible.find(t=>t.id===o.common.id),gap=v.p.free[0];
 if(!Number.isInteger(n)||n<common.remaining||n>1440)throw Error('Nhập số phút ít nhất bằng dự tính hiện tại.');
 const endLimit=Math.min(gap.end,common.deadlineMinute),maxCommon=endLimit-o.slot.start;
 const branches=o.branches.map(b=>({...b,maxCommon:Math.min(endLimit,b.latest)-o.slot.start}));
 const base={common:o.common,n,slot:{...o.slot,end:o.slot.start+n},maxCommon,branches,limit:endLimit,
  fixedNext:v.p.blocks.some(b=>b.start===endLimit)&&endLimit===gap.end,commonDeadline:common.deadlineMinute===endLimit};
 // If common work cannot finish in the very same starting gap, this action
 // cannot be offered. Never forecast overlapping appointments or switch to a
 // later gap and pretend it is the original "do common now" action.
 if(n>maxCommon)return {...base,kind:'common-unfit'};
 const free=cut(v.p.free,base.slot);
 const next=branches.map(b=>{
  const t=v.eligible.find(t=>t.id===b.id);
  const f=branchFacts(t,free),q=admissionChoices([t],{free});
  return {...f,maxCommon:b.maxCommon,kept:q.allFit&&!q.truncated,unknown:q.truncated};
 });
 if(next.some(t=>t.unknown))return {...base,kind:'unknown'};
 const splitRescue=next.every(t=>!t.kept)?rescueByOneReturn(common,n,o.slot.start,v.p,v.eligible.filter(t=>t.id!==common.id)):null;
 return {...base,kind:'branches',branches:next,splitRescue};
}

// TX3's positive integer-minute blocks and max 144 native daily blocks.
// A hypothetical permission only: never calls applySplit or mutates a task.
// Exact restricted witness: C prefix now, one contiguous alternative, then
// C suffix once. For fixed prefix, earliest branch finish dominates every
// later branch placement because the suffix only uses time after that finish.
function rescueByOneReturn(c,n,start,p,alternatives){
 if(n<2||144-(p.blocks?.length??0)<3)return null;
 const first=(gaps,t,after,minutes)=>{
  for(const g of gaps){
   const a=Math.max(g.start,after);
   if(a+minutes<=Math.min(g.end,t.deadlineMinute))return {id:t.id,start:a,end:a+minutes};
  }
  return null;
 };
 const minima=new Map();let both=null;
 for(let deferred=1;deferred<n;deferred++){
  const prefix={id:c.id,start,end:start+n-deferred};
  if(prefix.end>Math.min(p.free[0].end,c.deadlineMinute))continue;
  const free=cut(p.free,prefix),paths=[];
  for(const t of alternatives){
   const branch=first(free,t,prefix.end,t.remaining);if(!branch)continue;
   const suffix=first(cut(free,branch),c,branch.end,deferred);if(!suffix)continue;
   const path={branch:{id:t.id,title:t.title},deferred,blocks:[prefix,branch,suffix]};
   paths.push(path);if(!minima.has(t.id))minima.set(t.id,path);
  }
  if(paths.length===alternatives.length){both={deferred,paths};break;}
 }
 return minima.size?{minima:[...minima.values()],both}:null;
}

// Only offer an actual common plan if BOTH alternatives can share exactly
// the same two native C slots; neither A nor B is reserved.
export function forkRescueCommit(s,v,r){
 const paths=r.splitRescue?.both?.paths;
 if(!paths||paths.length!==2)return null;
 const t=v.eligible.find(x=>x.id===r.common.id),task=s.tasks.find(x=>x.id===t?.id);
 // Changing a task with prior work or its own distinct estimate/evidence
 // requires a dedicated edit, not an implicit reset in this narrow action.
 if(!t||!task||t.mode!=='check'||t.period!=='once'||t.seconds||t.actualUnknown||t.override||
   task.minutes!==r.common.minutes||task.goal||s.tuBietSuc?.rows.some(x=>x.id===t.id)||
   s.tc?.permission?.taskId===t.id||s.qmReview?.taskId===t.id||
   s.giapCotLuc?.events.some(x=>x.child===t.id)||
   Object.values(s.grants).some(g=>g.task===t.id)||
   Object.values(s.chapMenh?.days??{}).some(row=>row.blocks.some(b=>b.id===t.id)))return null;
 const [prefix]=paths[0].blocks;
 const suffix=paths.map(p=>p.blocks[2]).sort((a,b)=>b.start-a.start)[0];
 if(paths.some(p=>p.blocks[0].start!==prefix.start||p.blocks[0].end!==prefix.end||p.blocks[1].end>suffix.start)||
  prefix.end-prefix.start>120||suffix.end-suffix.start>120)return null;
 const at=v.at,clock=at.getHours()*60+at.getMinutes();
 const canStart=v.sample?clock===prefix.start:
   clock===prefix.start&&at.getSeconds()===0&&at.getMilliseconds()===0;
 const o=keepForkOffer(s,v);
 return {blocks:[prefix,suffix],branches:paths.map(p=>p.branch.id),canStart,
   stamp:JSON.stringify([o.stamp,v.p.elapsedBefore,r.n,prefix,suffix,paths.map(p=>p.blocks[1]),canStart])};
}
