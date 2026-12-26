// Thiên Cơ · biến cố: pure normalization and consequence analysis. No state writes.
// The Thủ Xả solver is passed in separately; there is no second planner.
const overlap=(a,b)=>a.start<b.end&&a.end>b.start;
const length=b=>b.end-b.start;
const validSpan=b=>Number.isInteger(b?.start)&&Number.isInteger(b?.end)&&b.start>=0&&b.start<b.end&&b.end<=1440;
const same=(a,b)=>a.id===b.id&&a.start===b.start&&a.end===b.end;
const unique=(xs)=>[...new Set(xs)];
const sum=xs=>xs.reduce((a,b)=>a+length(b),0);
function slots(windows,bookings,from,to=1440){
 const out=[];
 for(const w of windows){let left=Math.max(w.start,from),right=Math.min(w.end,to);
  if(left>=right)continue;
  for(const b of bookings){if(b.end<=left)continue;if(b.start>=right)break;
   if(b.start>left)out.push({start:left,end:Math.min(b.start,right)});
   left=Math.max(left,b.end);if(left>=right)break;
  }
  if(left<right)out.push({start:left,end:right});
 }
 return out;
}
export function capacity(gaps,remaining,deadline,split=false){
 const usable=gaps.map(g=>({start:g.start,end:Math.min(g.end,deadline??1440)})).filter(g=>g.end>g.start);
 const full=sum(usable),longest=usable.reduce((x,y)=>length(y)>length(x)?y:x,{start:0,end:0});
 const largest=length(longest),usableMinutes=split?full:largest;
 return {full,largest,longest:largest?longest:null,usableMinutes,missing:Math.max(0,remaining-usableMinutes),kind:split?'total':'continuous'};
}
/**
 * Inputs are read-only, current snapshot: windows and bookings native minute blocks,
 * owned = exact blocks from latest Thủ Xả receipt, tasks authoritative remaining AFTER
 * native credit, deadline in same civil day or null, split only explicit true.
 * New unavailable block is an explicitly proposed fixed appointment, not committed here.
 * Omitted/late/unknown tasks remain visible, never invented as fulfilled.
 * Native storage integration: preserve existing fixed, cut owned crossing tail at floor(now),
 * release owned future, then add only choice from the shared solver and new appointment.
 */
export function disruptionProjection({now,windows,bookings,owned,tasks,appointment}){
 if(!Number.isFinite(now)||now<0||now>=1440||!Array.isArray(windows)||!Array.isArray(bookings)||!Array.isArray(owned)||!Array.isArray(tasks))throw Error('Dữ kiện biến cố không hợp lệ.');
 if(!windows.every(validSpan)||!bookings.every(validSpan)||!owned.every(validSpan))throw Error('Khung giờ không hợp lệ.');
 const earliest=Math.ceil(now),elapsed=Math.floor(now);
 if(!validSpan(appointment)||appointment.start<earliest||!windows.some(w=>w.start<=appointment.start&&appointment.end<=w.end)||!appointment.id)throw Error('Hẹn mới cần nằm trong giờ khai báo và chưa qua.');
 const movable=bookings.filter(b=>owned.some(o=>same(o,b)));
 const retained=bookings.filter(b=>!movable.some(o=>same(o,b)));
 if(retained.some(b=>overlap(b,appointment)))throw Error('Hẹn mới trùng khung đã giữ; chưa đổi lịch.');
 const historical=movable.filter(b=>b.end<=earliest).map(b=>({...b}));
 const tail=movable.filter(b=>b.start<earliest&&b.end>earliest).map(b=>({...b,end:Math.max(b.start,elapsed)})).filter(validSpan);
 const fixed=[...retained,...historical,...tail,{...appointment}].sort((a,b)=>a.start-b.start||a.end-b.end);
 const free=slots(windows,fixed,earliest);
 const beforeFree=slots(windows,bookings,earliest);
 const oldFuture=movable.filter(b=>b.end>earliest).map(b=>({...b,start:Math.max(b.start,earliest)}));
 const impacted=oldFuture.filter(b=>overlap(b,appointment));
 const previousIds=unique(oldFuture.map(b=>b.id));
 const rows=tasks.map(t=>{
  if(!t.id||t.remaining!==null&&(!Number.isInteger(t.remaining)||t.remaining<1)||t.deadline!==null&&(!Number.isInteger(t.deadline)||t.deadline<0||t.deadline>1440))throw Error('Việc cần dự tính và hạn hợp lệ.');
  const remaining=t.remaining??null;
  const deadline=t.deadline??1440;
  const nonOwned=retained.filter(b=>b.id===t.id);
  const eligible=remaining!==null&&deadline>earliest&&!t.blocked&&!t.done&&!nonOwned.length;
  const previous=oldFuture.filter(b=>b.id===t.id);
  const priorCapacity=previous.map(b=>({start:b.start,end:Math.min(b.end,deadline)})).filter(b=>b.end>b.start);
  const previousSatisfies=t.split===true?sum(priorCapacity)>=remaining:priorCapacity.some(b=>length(b)>=remaining);
  const previousUnchanged=remaining!==null&&previousSatisfies&&!previous.some(b=>overlap(b,appointment));
  return {...t,remaining,deadline,split:t.split===true,eligible,previouslyKept:previousIds.includes(t.id),previousUnchanged,
   earnedSeconds:t.earnedSeconds??null,
   capacity:remaining===null?null:capacity(free,remaining,deadline,t.split===true)};
 });
 const previousRows=rows.filter(t=>t.previouslyKept&&!t.done);
 // No alert if the already chosen work can still be finished in the same blocks;
 // don't pretend that an unchanged future block with insufficient estimate is safe.
 const quiet=!impacted.length&&previousRows.every(t=>t.previousUnchanged);
 const reason=quiet?'same-plan-preserved':'needs-replan';
 return {now,earliest,appointment:{...appointment},windows:windows.map(w=>({...w})),fixed,free,available:sum(free),beforeFree,
  movable:movable.map(b=>({...b})),release:movable.filter(b=>b.end>earliest).map(b=>({...b})),historical,tail,oldFuture,impacted,
  previousIds,rows,eligible:rows.filter(t=>t.eligible),quiet,reason};
}
// Shared solver adapter: solver result must expose actual chosen native minute blocks.
// Keep-all is distinct from a forced trade. A missed deadline is never scored as kept.
export function describeOptions(projection,plans){
 const previous=projection.rows.filter(r=>r.previouslyKept&&!r.done).map(r=>r.id);
 return plans.map(plan=>{
  const blockRows=plan.blocks??[];
  const ids=unique(blockRows.map(b=>b.id));
  return {...plan,ids,previousKept:previous.filter(id=>ids.includes(id)),previousLost:previous.filter(id=>!ids.includes(id)),
   allPrevious:previous.every(id=>ids.includes(id)),unused:projection.available-sum(blockRows)};
 });
}
