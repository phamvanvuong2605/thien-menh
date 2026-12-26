// Cái giá · Trước khi nhận thêm việc. Compare only fully specified short
// horizon tasks and immutable accepted bookings; no automatic rescheduling.
import {snapshotPlan} from './chap-menh-plan.js';
import {admissionChoices} from './thu-xa.js';
import {splitAllowed} from './thu-xa-split.js';
import {captureTask} from './tu-than-planning.js';
import {current,dayDate,modeOf,shiftDay,today,validDay,validDueTime,safeId} from './tasks.js';
const len=b=>b.end-b.start;
const amount=gs=>gs.reduce((n,g)=>n+len(g),0);
const mins=t=>Number(t.slice(0,2))*60+Number(t.slice(3));
const ids=bs=>[...new Set(bs.map(b=>b.id))];
const byId=(s,id)=>s.tasks.find(t=>t.id===id);
const span=(a,b)=>{const out=[];for(let i=0;i<7;i++){const x=shiftDay(a,i);out.push(x);if(x===b)return out;}return [];};
function input(a,at){
 const title=String(a.title??'').trim(),minutes=Number(a.minutes),from=a.from,due=a.due,dueTime=a.dueTime;
 const days=validDay(from)&&validDay(due)&&from>=today(at)?span(from,due):[];
 if(!title||title.length>100||!Number.isInteger(minutes)||minutes<1||minutes>1440||days.length<2||!validDueTime(dueTime))throw Error('Tên việc, số phút, ngày sớm nhất và hạn giờ trong khoảng 2–7 ngày đều cần rõ.');
 return {title,minutes,from,due,dueTime,days};
}
function knownScope(s,draft,at){
 const ps=draft.days.map(day=>snapshotPlan(s,day,at));
 const stampParts=ps.map(p=>[p.day,p.stamp,p.elapsedBefore,p.rest,p.declared,p.windows,p.blocks]);
 const records=ps.map(p=>({day:p.day,declared:p.declared||p.rest,rest:p.rest,free:p.rest?[]:p.free.map(g=>({...g})),blocks:p.blocks.map(b=>({...b,title:byId(s,b.id)?.title??'Khung đã giữ'})),tasks:[]}));
 const seen=new Set();
 const fail=(why,unknownDays=[])=>({records,stampParts,why,unknownDays});
 if(s.timer||s.thuXa?.disruption)return fail('Có phiên đang làm hoặc biến cố chưa quyết định; chưa đủ căn cứ so kế hoạch này.');
 // Future-start draft cannot silently drop a previously planned unfinished
 // job whose deadline falls inside the horizon: future dayPlan excludes it.
 if(s.tasks.some(t=>t.period==='once'&&!t.creditSteps&&validDay(t.start)&&t.start<draft.from&&
  validDay(t.due)&&t.due>=draft.from&&t.due<=draft.due&&!current(s,t,dayDate(today(at)))))
  return fail('Có việc cũ từ ngày trước chưa xong nhưng hạn rơi vào khoảng này; cần xem lại ngày làm.');
 const unknownDays=records.filter(r=>!r.declared).map(r=>r.day);
 if(unknownDays.length)return fail('Có ngày chưa khai quỹ giờ; không thể xem đó là 0 phút.',unknownDays);
 for(let i=0;i<ps.length;i++){
  const p=ps[i],rec=records[i];
  for(const t of p.items){
   if(seen.has(t.id))continue;
   const task=byId(s,t.id);
   if(!task||task.period!=='once'||modeOf(task)!=='check')return fail('Có việc lặp hoặc kiểu tiến độ chưa được phép so trong khoảng này.');
   // Native today may show overdue work from an earlier planned day. Don't
   // silently place it on a later day or count it repeatedly.
   if(!validDay(task.start)||task.start!==p.day){
    if(task.start<p.day&&p.items.some(x=>x.id===task.id&&x.reserved>=x.remaining&&x.remaining!==null)&&!t.actualUnknown&&!t.lateReservations.length&&!p.rest){seen.add(t.id);continue;}
    return fail('Có việc chưa có ngày làm rõ hoặc từ ngày khác còn dang dở; cần xem lại lịch cũ trước.');
   }
   seen.add(t.id);
   if(t.remaining===null||t.actualUnknown||t.blockedBy||t.overrun||splitAllowed(s,t.id,dayDate(p.day)))return fail('Có việc thiếu dự tính, giờ công chưa rõ, thứ tự hoặc quyền chia chưa thuộc phép so này.');
   const booked=ps.flatMap(x=>x.blocks.filter(b=>b.id===t.id).map(b=>({...b,day:x.day})));
   if(booked.length){
    if(booked.some(b=>b.day!==p.day)||t.reserved<t.remaining||t.lateReservations.length||p.rest)return fail('Có việc đã giữ khung khác ngày, chưa đủ khung hoặc có phần sau hạn; không tự dời.');
    continue; // Known fully reserved task counted only as immutable occupancy.
   }
   rec.tasks.push({id:t.id,title:t.title,remaining:t.remaining,deadlineMinute:t.deadlinePassed||task.due&&task.due<p.day?0:t.deadlineMinute??1440,
    goal:t.goal?byId(s,t.goal)?.title??'Mục tiêu liên kết':'',split:false});
  }
 }
 // A task explicitly planned on a horizon day but not in dayPlan can be
 // paused/hidden/unknown. Don't imply it was counted unless completed or
 // an aggregate parent represented only by its child tasks.
 for(const t of s.tasks){
  if(!draft.days.includes(t.start)||seen.has(t.id)||current(s,t,dayDate(t.start))||t.creditSteps||
   s.tasks.some(x=>x.goal===t.id))continue;
  return fail('Có việc trong khoảng ngày này chưa xuất hiện trong lịch khả dụng; cần xem lại trước.');
 }
 if(records.some(r=>r.blocks.length+r.tasks.length+1>144))return fail('Ngày này gần giới hạn khung của Quỹ giờ; chưa đủ căn cứ thêm một việc.');
 return {records,stampParts,why:'',unknownDays:[]};
}
export function receiveView(s,a,at=new Date()){
 const draft=input(a,at),scope=knownScope(s,draft,at);
 // Stamp contains exact elapsed horizon, all native windows/bookings/remaining
 // snapshots and explicit input; recomputed inside native save lock.
 const stamp=JSON.stringify([s.restoreEpoch??'',today(at),draft,scope.stampParts,scope.records.map(r=>r.tasks),s.thuXa?.split??null,s.timer?.id??null,scope.why]);
 const base={draft,days:scope.records,stamp};
 if(scope.why)return {...base,kind:'unknown',why:scope.why,unknownDays:scope.unknownDays};
 const baseline=scope.records.map(r=>admissionChoices(r.tasks,{free:r.free,maxNewBlocks:144-r.blocks.length}));
 if(baseline.some(x=>x.truncated&&!x.allFit))return {...base,kind:'unknown',why:'Phép tìm phương án đã tới giới hạn; chưa thể kết luận lịch cũ.',unknownDays:[]};
 if(baseline.some(x=>!x.allFit))return {...base,kind:'baseline',why:'Ngay cả chưa nhận việc mới, lịch cũ trong phạm vi này đã không đủ theo dự tính.',unknownDays:[]};
 const oldMinutes=scope.records.reduce((n,r)=>n+r.tasks.reduce((m,t)=>m+t.remaining,0),0);
 const totalFree=scope.records.reduce((n,r)=>n+amount(r.free),0);
 let id='receive-draft';while(byId(s,id)||scope.records.some(r=>r.blocks.some(b=>b.id===id)))id+='x';
 const choices=[];let bounded=false;
 for(const r of scope.records){
  const n={id,title:draft.title,remaining:draft.minutes,deadlineMinute:r.day===draft.due?mins(draft.dueTime):1440};
  const solution=admissionChoices([...r.tasks,n],{free:r.free,maxNewBlocks:144-r.blocks.length},id);
  if(solution.allFit){const b=solution.sets[0].find(b=>b.id===id);if(b)return {...base,kind:'fits',oldMinutes,totalFree,shortage:0,witness:{day:r.day,start:b.start,end:b.end},unknownDays:[]};}
  if(solution.truncated){bounded=true;continue;}
  for(const bs of solution.sets){
   if(!bs.some(b=>b.id===id))continue;
   const omitted=r.tasks.filter(t=>!ids(bs).includes(t.id));const slot=bs.find(b=>b.id===id);
   choices.push({day:r.day,slot,omitted,kept:r.tasks.filter(t=>ids(bs).includes(t.id)),blocks:bs});
  }
 }
 if(bounded)return {...base,kind:'unknown',why:'Phép tìm đã tới giới hạn; chưa kết luận việc nào phải mất chỗ.',unknownDays:[]};
 const distinct=[];for(const c of choices)if(!distinct.some(x=>x.omitted.map(t=>t.id).sort().join('|')===c.omitted.map(t=>t.id).sort().join('|')))distinct.push(c);
 // Largest draft estimate that fits while holding every old planned-day task.
 // Monotonic feasibility under whole contiguous work. If exact proof is
 // bounded, don't propose a number from the missing part.
 let lo=0,hi=draft.minutes-1,precise=true;
 while(lo<hi&&precise){
  const n=Math.ceil((lo+hi)/2);let good=false;
  for(const r of scope.records){
   const sol=admissionChoices([...r.tasks,{id,title:draft.title,remaining:n,deadlineMinute:r.day===draft.due?mins(draft.dueTime):1440}],{free:r.free,maxNewBlocks:144-r.blocks.length});
   if(sol.allFit){good=true;break;}
   if(sol.truncated)precise=false;
  }
  if(good)lo=n;else hi=n-1;
 }
 return {...base,kind:choices.length?'cost':'no-room',oldMinutes,totalFree,shortage:Math.max(0,oldMinutes+draft.minutes-totalFree),
  choices:distinct.slice(0,4),otherChoices:Math.max(0,distinct.length-4),smaller:precise&&lo>0?lo:null,unknownDays:[]};
}
export function acceptReceive(s,a,at,d,apply,id){
 const v=receiveView(s,a,at);
 if(a.confirm!==true||a.stamp!==v.stamp)throw Error('Dữ kiện hoặc giờ đã đổi; hãy xem lại ảnh hưởng và xác nhận trước khi ghi.');
 const q=v.draft;
 return apply(s,{type:'add',data:captureTask(q.title,{minutes:q.minutes,start:q.from,due:q.due,dueTime:q.dueTime},at)},d,id).state;
}

// Receipt for a single most recently chosen reservation. It is not a receipt
// to delete the new work or to release unrelated Thủ Xả blocks.
const sameHold=(b,r)=>b.id===r.id&&b.start===r.start&&b.end===r.end;
const holdSignature=t=>JSON.stringify([t?.title,t?.minutes,t?.start,t?.due,t?.dueTime,t?.period,t?.mode,t?.goal]);
export function validReceiveHold(s){
 const r=s.thuXa?.receiveHold;
 return r===undefined||Boolean(r&&typeof r==='object'&&safeId(r.id)&&validDay(r.day)&&typeof r.epoch==='string'&&r.epoch.length<=80&&
  Number.isInteger(r.start)&&Number.isInteger(r.end)&&r.start>=0&&r.start<r.end&&r.end<=1440&&typeof r.signature==='string'&&r.signature.length<=2000);
}
function exactHold(s,r){
 return s.chapMenh?.days?.[r.day]?.blocks?.some(b=>sameHold(b,r))&&
 !s.chapMenh?.days?.[r.day]?.remaining?.some(x=>x.id===r.id)&&holdSignature(byId(s,r.id))===r.signature;
}
export function detachReceiveHold(s,id){
 if(s.thuXa?.receiveHold?.id!==id)return false;
 delete s.thuXa.receiveHold;return true;
}
export function invalidateReceiveHoldAfterPlan(s,a){
 const r=s.thuXa?.receiveHold;if(!r)return false;
 // Explicit edits to the same reservation (even identical re-save) retire
 // this ownership. A released and later recreated block cannot revive it.
 if(!exactHold(s,r)||a.id===r.id&&a.day===r.day&&['cm-block','cm-unblock','cm-remaining'].includes(a.type)){
  delete s.thuXa.receiveHold;return true;
 }
 return false;
}
export function receiveHoldView(s,at){
 const r=s.thuXa?.receiveHold;
 if(!r||r.epoch!==(s.restoreEpoch??'')||r.day<today(at))return null;
 const t=byId(s,r.id);
 const p=snapshotPlan(s,r.day,at);
 const undoable=Boolean(t&&exactHold(s,r)&&r.start>=p.elapsedBefore&&!current(s,t,dayDate(r.day))&&
   s.timer?.linked?.id!==r.id&&!Object.values(s.grants).some(g=>g.type==='focus'&&g.task===r.id));
 return {r,title:t?.title??'Việc mới',undoable};
}
export function reserveReceive(s,a,at,d,apply,id){
 const v=receiveView(s,a,at),w=v.witness;
 if(a.confirm!==true||a.stamp!==v.stamp||v.kind!=='fits'||!w||
    a.slotDay!==w.day||Number(a.slotStart)!==w.start||Number(a.slotEnd)!==w.end)
  throw Error('Khung đã xem không còn là phương án giữ được mọi việc. Xem ảnh hưởng lại trước khi giữ giờ.');
 const q=v.draft,tid=id();
 // Native future-day planned date = selected witness date, not earliest
 // allowed. No mutation of any prior task or reservation.
 let next=apply(s,{type:'add',data:captureTask(q.title,{minutes:q.minutes,start:w.day,due:q.due,dueTime:q.dueTime},at)},d,()=>tid).state;
 next=apply(next,{type:'cm-block',day:w.day,id:tid,start:w.start,end:w.end,append:true,
  stamp:snapshotPlan(next,w.day,at).stamp},at,id).state;
 next.thuXa={...next.thuXa,receiveHold:{id:tid,day:w.day,start:w.start,end:w.end,epoch:next.restoreEpoch??'',signature:holdSignature(byId(next,tid))}};
 return next;
}
export function undoReceiveHold(s,at,apply,id){
 const v=receiveHoldView(s,at);
 if(!v?.undoable)throw Error('Khung đã tới giờ, đã sửa hoặc việc đã ghi tiến độ; không hoàn tác tự động.');
 const r=v.r;
 const next=apply(s,{type:'cm-unblock',day:r.day,id:r.id,start:r.start,stamp:snapshotPlan(s,r.day,at).stamp},at,id).state;
 if(next.chapMenh?.days?.[r.day]?.blocks?.some(b=>sameHold(b,r)))throw Error('Khung chưa gỡ được. Không thay đổi dữ liệu.');
 if(next.thuXa)delete next.thuXa.receiveHold;
 return next;
}
