// Nối tiếp: only a real omitted task from the exact chosen board plan may move.
// A preview uses a cloned native date move, never creates a task, grant or booking.
import {boardOptions,boardKey} from './ban-hom-nay.js';
import {snapshotPlan,applyPlan} from './chap-menh-plan.js';
import {admissionChoices} from './thu-xa.js';
import {splitAllowed} from './thu-xa-split.js';
import {moveOnce} from './tu-than-planning.js';
import {current,dayDate,modeOf,safeId,today,validDay,validDueTime} from './tasks.js';
const task=(s,id)=>s.tasks.find(t=>t.id===id);
const same=(a,b)=>a.id===b.id&&a.start===b.start&&a.end===b.end;
const sameSet=(a,b)=>a.length===b.length&&a.every(x=>b.some(y=>same(x,y)));
const allRows=s=>Object.values(s.chapMenh?.days??{});
const linked=(s,id)=>(s.vdFlow??[]).some(e=>e.before===id||e.after===id);
const focusSig=(s,id)=>JSON.stringify(Object.entries(s.grants).filter(([k,g])=>g.task===id||k===id+':all').sort(([a],[b])=>a.localeCompare(b)).map(([k,g])=>[k,g.type,g.seconds,g.minutes,g.task,g.day,g.linkedDay]));
const sig=t=>JSON.stringify(t?[t.id,t.title,t.start,t.due,t.dueTime,t.minutes,t.period,t.mode,t.goal,t.contribution,t.flow,t.priority,t.target,t.paused,t.unplanned]:null);
const slotOK=b=>b&&safeId(b.id)&&Number.isInteger(b.start)&&Number.isInteger(b.end)&&b.start>=0&&b.start<b.end&&b.end<=1440;
const epoch=s=>s.restoreEpoch??'';
const goalDue=(s,t)=>t?.goal?task(s,t.goal)?.due:'';
const lastDay=(s,t)=>validDay(goalDue(s,t))&&goalDue(s,t)<t.due?goalDue(s,t):t.due;
const future=(s,t,at)=>t?.period==='once'&&modeOf(t)==='check'&&t.start===today(at)&&validDay(t.due)&&lastDay(s,t)>t.start&&!t.unplanned&&!current(s,t,at)&&!linked(s,t.id)&&
 !splitAllowed(s,t.id,at)&&!s.tuBietSuc?.rows?.some(r=>r.id===t.id)&&s.tuBietSuc?.receipt?.id!==t.id&&!allRows(s).some(r=>r.blocks.some(b=>b.id===t.id)||r.remaining.some(b=>b.id===t.id));
export function validCarry(s){
 const c=s.thuXa?.carryChoice,h=s.thuXa?.carryHold,r=s.thuXa?.returnChoice;
 return (r===undefined||Boolean(r&&validDay(r.day)&&typeof r.epoch==='string'&&r.epoch.length<=80&&slotOK(r.old)&&slotOK(r.kept)&&r.old.id!==r.kept.id&&typeof r.oldSig==='string'&&r.oldSig.length<=20000&&typeof r.keptSig==='string'&&r.keptSig.length<=20000&&r.oldFocus==='[]'&&r.keptFocus==='[]'))&&
 (c===undefined||Boolean(c&&validDay(c.day)&&typeof c.epoch==='string'&&c.epoch.length<=80&&Array.isArray(c.ids)&&c.ids.length<=300&&c.ids.every(safeId)&&Array.isArray(c.blocks)&&c.blocks.length<=144&&c.blocks.every(slotOK)&&(c.preview===undefined||slotOK(c.preview)&&validDay(c.preview.day)&&c.preview.day>c.day&&c.ids.includes(c.preview.id))))&&
 (h===undefined||Boolean(h&&slotOK(h)&&validDay(h.oldDay)&&validDay(h.day)&&h.day>h.oldDay&&typeof h.epoch==='string'&&h.epoch.length<=80&&typeof h.signature==='string'&&h.signature.length<=20000&&typeof h.focus==='string'&&h.focus.length<=200000));
}
export function recordCarryChoice(s,original,v,offered,preview){
 const ids=offered.omitted.filter(t=>v.eligible.some(q=>q.id===t.id)&&future(original,task(original,t.id),v.at)).map(t=>t.id);
 if(ids.length)s.thuXa={...s.thuXa,carryChoice:{day:v.day,epoch:epoch(s),blocks:offered.blocks.map(b=>({...b})),ids,...(preview&&ids.includes(preview.id)?{preview:{...preview}}:{})}};
 else if(s.thuXa)delete s.thuXa.carryChoice;
}
function exactChoice(s,v){
 const r=s.thuXa?.carryChoice,u=s.banHomNayUndo;
 return r&&u&&r.day===v.day&&u.day===r.day&&r.epoch===epoch(s)&&u.epoch===r.epoch&&sameSet(u.blocks,r.blocks)&&r.blocks.every(b=>v.p.blocks.some(x=>same(x,b)));
}
export function carryCandidates(s,v){
 if(s.timer&&(!s.timer.linked?.id||!s.thuXa?.carryChoice?.blocks.some(b=>b.id===s.timer.linked.id))||s.thuXa?.disruption||!v.p.declared||v.p.rest||!exactChoice(s,v))return [];
 return s.thuXa.carryChoice.ids.map(id=>v.eligible.find(t=>t.id===id)).filter(t=>t&&s.timer?.linked?.id!==t.id&&future(s,task(s,t.id),v.at)&&t.remaining&&!t.actualUnknown&&!t.overrun&&!t.override&&!t.block&&!t.blockedBy&&!t.split&&
  !admissionChoices([t],v.p).allFit).map(t=>({...t,lastDay:lastDay(s,task(s,t.id))}));
}
// Day-specific all-fit proof: old tasks locked to their declared planned day;
// no hidden unplanned work, earlier unfinished work with due in target day,
// recurrence, prerequisites, partially held jobs or unknown estimates.
export function dayQueue(s,day,at,exclude='',assumingDone=[]){
 const p=snapshotPlan(s,day,at);
 if(!p.declared||p.rest||p.unknown)return null;
 if(s.tasks.some(t=>t.id!==exclude&&!assumingDone.includes(t.id)&&t.period==='once'&&!t.creditSteps&&validDay(t.start)&&t.start<day&&validDay(t.due)&&t.due===day&&!current(s,t,at)&&
  !p.items.some(x=>x.id===t.id)))return null;
 const queue=[],seen=new Set();
 for(const t of p.items){
  if(assumingDone.includes(t.id)){if(t.block)return null;seen.add(t.id);continue;}
  const raw=task(s,t.id);
  if(!raw||raw.period!=='once'||modeOf(raw)!=='check'||raw.start!==day||t.actualUnknown||t.remaining===null||t.overrun||t.blockedBy||linked(s,t.id)||
   t.deadlinePassed||validDay(raw.due)&&raw.due<day||splitAllowed(s,t.id,dayDate(day)))return null;
  seen.add(t.id);
  const parent=raw.goal?task(s,raw.goal):null;
  if(validDay(parent?.due)&&parent.due<day)return null;
  const parentCut=parent?.due===day&&validDueTime(parent.dueTime)?Number(parent.dueTime.slice(0,2))*60+Number(parent.dueTime.slice(3)):1440;
  if(t.block){
   if(t.reserved<t.remaining||t.lateReservations.length||t.blocks.some(b=>b.end>parentCut)||Object.entries(s.chapMenh?.days??{}).some(([d,r])=>d!==day&&r.blocks.some(b=>b.id===t.id)))return null;
  }else queue.push({...t,deadlineMinute:Math.min(t.deadlineMinute??1440,parentCut),split:false});
 }
 for(const t of s.tasks)if(t.start===day&&!seen.has(t.id)&&!current(s,t,dayDate(day))&&!t.creditSteps&&!s.tasks.some(x=>x.goal===t.id))return null;
 if(queue.length+p.blocks.length>144)return null;
 return {p,queue};
}
// A single continuous job has an independently provable upper bound in the
// declared windows after existing bookings. NEVER derive a deficit from a
// failed/limited packing search, nor count minutes after the effective cutoff.
function carryGap(p,t){
 const cutoff=t.deadlineMinute??1440;
 const lengths=p.free.map(b=>({start:b.start,end:Math.min(b.end,cutoff)})).filter(b=>b.end>b.start).map(b=>b.end-b.start);
 const total=lengths.reduce((n,m)=>n+m,0),longest=Math.max(0,...lengths),need=t.remaining;
 if(need<=longest)return null;
 return {cutoff,total,longest,need,missing:need-(total<need?total:longest),kind:total<need?'total':'continuous'};
}
// Counterfactual only: use the exact native undo eligibility subset, then
// native read-only snapshot and admission proof. Never release a started
// reservation or suggest substituting for an active timer.
function reconsiderToday(s,v,t){
 if(s.timer)return {kind:'active',title:task(s,s.timer.linked?.id)?.title??'Việc hiện tại'};
 const chosen=s.thuXa.carryChoice.blocks;
 if(!chosen.length||chosen.some(b=>{
  const item=v.p.items.find(x=>x.id===b.id),raw=task(s,b.id);
  return !item||!raw||item.seconds||item.actualUnknown||current(s,raw,v.at)||b.start<v.p.elapsedBefore;
 }))return null;
 try{
  const clone=structuredClone(s);
  for(const b of chosen){
   const p=snapshotPlan(clone,v.day,v.at);
   applyPlan(clone,{type:'cm-unblock',day:v.day,id:b.id,start:b.start,stamp:p.stamp},v.at);
  }
  const q=dayQueue(clone,v.day,v.at);
  if(!q||!q.queue.some(x=>x.id===t.id&&x.remaining===t.remaining))return null;
  const proof=admissionChoices(q.queue,q.p,t.id);
  if(proof.truncated)return null;
  const blocks=proof.sets.find(bs=>bs.some(b=>b.id===t.id));
  if(!blocks)return null;
  const misses=q.queue.filter(x=>!blocks.some(b=>b.id===x.id)).map(x=>({id:x.id,title:x.title,remaining:x.remaining}));
  return {kind:'fits',blocks:blocks.map(b=>({...b,title:task(s,b.id)?.title??'Việc'})),misses,
   released:chosen.map(b=>({...b,title:task(s,b.id)?.title??'Khung đã chọn'})),
   // Offer an action only for the narrow two-task exact native option.
   ...switchOffer(s,v,t,clone,q,blocks,misses,chosen)};
 }catch{return null;}
}
function switchOffer(s,v,t,clone,q,blocks,misses,chosen){
 // No broader replanning: only one whole, untouched chosen block replaced
 // by one whole omitted job. No release of prior work or other reservations.
 if(chosen.length!==1||blocks.length!==1||blocks[0].id!==t.id||
  misses.length!==1||misses[0].id!==chosen[0].id||q.queue.length!==2||
  misses[0].remaining!==chosen[0].end-chosen[0].start||
  s.thuXa?.carryHold||v.p.unknown||focusSig(s,chosen[0].id)!=='[]')return {};
 const b=blocks[0],n=boardOptions(clone,v.at);
 const offered=n.options.find(o=>boardKey(o.blocks)===boardKey(blocks));
 if(n.solution.truncated||!offered)return {};
 const clock=v.at.getHours()*60+v.at.getMinutes(),delta=b.start-clock;
 const canStart=v.thuSample?delta===0:v.sample||delta>=0&&delta<=2&&
  !n.p.blocks.some(x=>x.start<=clock&&x.end>clock);
 return {switchKey:boardKey(blocks),canStart:Boolean(canStart)};
}
export function carryView(s,v,a){
 const t=carryCandidates(s,v).find(x=>x.id===a.id),raw=task(s,a.id),day=a.day;
 if(!t||!validDay(day)||day<=v.day||day>lastDay(s,raw))return null;
 // A transient coordinate from the explicit calendar comparison is not a
 // Giáp Cốt Lục observation. It expires with the native today's choice.
 const shown=s.thuXa?.carryChoice?.preview;
 const expected=shown?.id===t.id&&shown.day===day?shown:null;
 let conflict=null;
 const unknown=(why)=>({kind:'unknown',why,expected,conflict});
 const old=dayQueue(s,day,v.at,t.id);if(!old)return unknown('Ngày này chưa đủ dữ kiện hoặc có việc ngoài phạm vi so.');
 if(expected){const b=old.p.blocks.find(b=>b.start<expected.end&&b.end>expected.start);if(b)conflict={...b,title:task(s,b.id)?.title??'Khung đã giữ'};}
 const baseline=admissionChoices(old.queue,old.p);
 if(!baseline.allFit)return unknown('Chưa chứng minh lịch cũ của ngày này vừa hết.');
 const clone=structuredClone(s);moveOnce(clone,task(clone,t.id),day,v.at);
 const next=dayQueue(clone,day,v.at,t.id);if(!next)return unknown('Chưa chứng minh được việc này cùng các việc cũ.');
 const moved=next.queue.find(x=>x.id===t.id);if(!moved||moved.remaining!==t.remaining||moved.seconds!==t.seconds)return unknown('Dự tính còn lại chưa xác nhận được khi đổi ngày.');
 const parent=raw.goal?task(s,raw.goal):null;
 if(parent?.due===day&&validDueTime(parent.dueTime)){
  const [h,m]=parent.dueTime.split(':').map(Number);moved.deadlineMinute=Math.min(moved.deadlineMinute??1440,h*60+m);
 }
 const solution=admissionChoices(next.queue,next.p);
 if(!solution.allFit){
  if(solution.truncated)return unknown('Phép tìm giới hạn; chưa kết luận.');
  return {kind:'blocked',why:'Không xếp được cả việc cũ và việc này trước hạn theo các ràng buộc đã khai.',expected,conflict,
   day,t,loss:carryGap(next.p,moved),today:(()=>{const r=reconsiderToday(s,v,t);if(r?.switchKey)r.switchStamp=JSON.stringify([epoch(s),v.stamp,v.p.elapsedBefore,s.thuXa.carryChoice,s.banHomNayUndo,sig(raw),focusSig(s,t.id),day,old.p.stamp,next.p.stamp,r.switchKey,r.released,r.misses,r.canStart]);return r;})()};
 }
 let blocks=solution.sets[0]??[],slot=blocks.find(b=>b.id===t.id);
 if(!slot)return null;
 // Prefer the exact previously viewed slot, even if a fresh packer happens
 // to choose another, but only after proving all existing obligations fit.
 if(expected&&!same(expected,slot)&&expected.end-expected.start===moved.remaining&&expected.end<=(moved.deadlineMinute??1440)){
  const trial=structuredClone(clone),b={id:expected.id,start:expected.start,end:expected.end};
  try{
   applyPlan(trial,{type:'cm-block',day,...b,append:true,stamp:next.p.stamp},v.at);
   const proof=dayQueue(trial,day,v.at,t.id),rest=proof&&admissionChoices(proof.queue,proof.p);
   if(rest?.allFit){slot=b;blocks=[b,...(rest.sets[0]??[])];}
  }catch{/* An unavailable old slot is never silently committed. */}
 }
 const stamp=JSON.stringify([epoch(s),v.stamp,v.p.elapsedBefore,s.thuXa.carryChoice,sig(raw),focusSig(s,t.id),day,old.p.stamp,next.p.stamp,slot]);
 return {kind:'fits',day,t,slot,stamp,lastDay:lastDay(s,raw),other:next.queue.filter(x=>x.id!==t.id),blocks,oldFixed:old.p.blocks,expected,conflict:expected&&!same(expected,slot)?conflict:null};
}
const activeUntouched=(before,after,day)=>JSON.stringify(before.timer)===JSON.stringify(after.timer)&&JSON.stringify(before.focusPlan)===JSON.stringify(after.focusPlan)&&JSON.stringify(before.grants)===JSON.stringify(after.grants)&&JSON.stringify(before.chapMenh?.days?.[day])===JSON.stringify(after.chapMenh?.days?.[day]);
export function reserveCarry(s,v,a,d,apply,id){
 const q=carryView(s,v,a);
 if(!q||q.kind!=='fits'||a.confirm!==true||a.stamp!==q.stamp||Number(a.start)!==q.slot.start||Number(a.end)!==q.slot.end)throw Error('Khung hoặc dữ kiện đã đổi. Xem lại ngày và xác nhận trước khi chuyển.');
 const tid=q.t.id,raw=task(s,tid),oldDay=raw.start,focus=focusSig(s,tid);
 let next=apply(s,{type:'plan-move',id:tid,start:q.day},d,id).state;
 next=apply(next,{type:'cm-block',day:q.day,...q.slot,append:true,stamp:snapshotPlan(next,q.day,v.at).stamp},v.at,id).state;
 const proof=dayQueue(next,q.day,v.at,tid);
 if(!activeUntouched(s,next,v.day)||!proof||!admissionChoices(proof.queue,proof.p).allFit||focusSig(next,tid)!==focus||JSON.stringify({...task(next,tid),start:oldDay})!==JSON.stringify(raw))throw Error('Chưa giữ được nguyên việc và lịch cũ. Không đổi dữ liệu.');
 next.thuXa={...next.thuXa,carryHold:{...q.slot,oldDay,day:q.day,epoch:epoch(next),signature:sig(task(next,tid)),focus}};
 return next;
}
function exactHold(s,h){
 return h.epoch===epoch(s)&&sig(task(s,h.id))===h.signature&&focusSig(s,h.id)===h.focus&&
  allRows(s).flatMap(r=>r.blocks.filter(b=>b.id===h.id)).length===1&&s.chapMenh?.days?.[h.day]?.blocks.some(b=>same(b,h))&&
  !allRows(s).some(r=>r.remaining.some(b=>b.id===h.id))&&!linked(s,h.id);
}
export function carryHoldView(s,at){
 const h=s.thuXa?.carryHold;if(!h)return null;
 const can=exactHold(s,h)&&h.oldDay>=today(at)&&h.start>=snapshotPlan(s,h.day,at).elapsedBefore&&(!s.timer||s.timer.linked?.id&&s.timer.linked.id!==h.id)&&!current(s,task(s,h.id),at);
 return {h,title:task(s,h.id)?.title??'Việc đã chuyển',can};
}
export function undoCarry(s,at,d,apply,id){
 const v=carryHoldView(s,at);if(!v?.can)throw Error('Ngày cũ đã qua, khung đã sửa hoặc có tiến độ mới. Không tự chuyển lại.');
 const h=v.h;
 let next=apply(s,{type:'cm-unblock',day:h.day,id:h.id,start:h.start,stamp:snapshotPlan(s,h.day,at).stamp},at,id).state;
 next=apply(next,{type:'plan-move',id:h.id,start:h.oldDay},d,id).state;
 if(!activeUntouched(s,next,today(at))||focusSig(next,h.id)!==h.focus||task(next,h.id).start!==h.oldDay||allRows(next).some(r=>r.blocks.some(b=>b.id===h.id)))throw Error('Không thể trả về ngày cũ an toàn.');
 delete next.thuXa.carryHold;return next;
}
// Return is an operational receipt of exactly one explicit switch, not a
// new observation of the user's preferences. Do not recover it from history.
export function recordReturnChoice(s,v,old,kept){
 if(focusSig(s,old.id)!=='[]'||focusSig(s,kept.id)!=='[]'||s.timer)return;
 s.thuXa={...s.thuXa,returnChoice:{day:v.day,epoch:epoch(s),old:{id:old.id,start:old.start,end:old.end},kept:{id:kept.id,start:kept.start,end:kept.end},oldSig:sig(task(s,old.id)),keptSig:sig(task(s,kept.id)),oldFocus:'[]',keptFocus:'[]'}};
}
export function returnChoiceView(s,v){
 const r=s.thuXa?.returnChoice,u=s.banHomNayUndo;
 if(!r||s.timer||r.day!==v.day||r.epoch!==epoch(s)||!u||u.day!==r.day||u.epoch!==r.epoch||
  !sameSet(u.blocks,[r.kept])||!v.p.blocks.some(b=>same(b,r.kept))||
  sig(task(s,r.old.id))!==r.oldSig||sig(task(s,r.kept.id))!==r.keptSig||
  focusSig(s,r.old.id)!==r.oldFocus||focusSig(s,r.kept.id)!==r.keptFocus||
  current(s,task(s,r.old.id),v.at)||current(s,task(s,r.kept.id),v.at)||
  v.p.unknown||!v.p.declared||v.p.rest||s.thuXa?.disruption||s.thuXa?.carryHold||
  allRows(s).some(row=>row.blocks.some(b=>b.id===r.old.id)||row.remaining.some(b=>b.id===r.old.id||b.id===r.kept.id))||
  allRows(s).flatMap(row=>row.blocks.filter(b=>b.id===r.kept.id)).length!==1)return null;
 const oldTitle=task(s,r.old.id)?.title??'Việc trước',keptTitle=task(s,r.kept.id)?.title??'Việc hiện tại';
 try{
  const clone=structuredClone(s);
  applyPlan(clone,{type:'cm-unblock',day:v.day,id:r.kept.id,start:r.kept.start,stamp:v.p.stamp},v.at);
  const q=dayQueue(clone,v.day,v.at);
  const t=q?.queue.find(x=>x.id===r.old.id),g=q?.queue.find(x=>x.id===r.kept.id);
  if(!q||q.queue.length!==2||!t||!g||t.remaining!==r.old.end-r.old.start||g.remaining!==r.kept.end-r.kept.start)return null;
  const base={r,oldTitle,keptTitle,day:v.day};
  const limit=t.deadlineMinute??1440;
  const free=q.p.free.map(b=>({start:b.start,end:Math.min(b.end,limit)})).filter(b=>b.end>b.start);
  const oldSlot=free.some(b=>b.start<=r.old.start&&b.end>=r.old.end);
  const gap=free.find(b=>b.end-b.start>=t.remaining);
  if(!oldSlot&&!gap)return {...base,kind:'blocked',loss:carryGap(q.p,t)};
  const slot=oldSlot?{...r.old}:{id:r.old.id,start:gap.start,end:gap.start+t.remaining};
  // Both a proposed exact slot and the current release are validated again
  // by the native planning operation before presenting any action.
  applyPlan(clone,{type:'cm-block',day:v.day,...slot,append:true,stamp:q.p.stamp},v.at);
  return {...base,kind:'fits',slot,exact:oldSlot,stamp:JSON.stringify([r,v.stamp,v.p.elapsedBefore,q.p.stamp,slot])};
 }catch{return null;}
}
export function restoreReturnChoice(s,v,a,d,apply,id){
 const q=returnChoiceView(s,v);
 if(q?.kind!=='fits'||a.confirm!==true||a.stamp!==q.stamp||Number(a.start)!==q.slot.start||Number(a.end)!==q.slot.end)throw Error('Lịch hoặc giờ đã đổi. Xem và xác nhận lại phương án trước.');
 const r=q.r,beforeFixed=v.p.blocks.filter(b=>!same(b,r.kept));
 const beforeOther=JSON.stringify(Object.entries(s.chapMenh?.days??{}).filter(([day])=>day!==v.day));
 let next=apply(s,{type:'cm-unblock',day:v.day,id:r.kept.id,start:r.kept.start,stamp:v.p.stamp},v.at,id).state;
 next=apply(next,{type:'cm-block',day:v.day,...q.slot,append:true,stamp:snapshotPlan(next,v.day,v.at).stamp},v.at,id).state;
 const final=snapshotPlan(next,v.day,v.at);
 if(next.timer||JSON.stringify(s.grants)!==JSON.stringify(next.grants)||JSON.stringify(s.tasks)!==JSON.stringify(next.tasks)||
  final.blocks.length!==beforeFixed.length+1||!beforeFixed.every(b=>final.blocks.some(x=>same(x,b)))||!final.blocks.some(x=>same(x,q.slot))||
  beforeOther!==JSON.stringify(Object.entries(next.chapMenh?.days??{}).filter(([day])=>day!==v.day))||
  (s.giapCotLuc?.events??[]).length!==(next.giapCotLuc?.events??[]).length)throw Error('Chưa bảo toàn lịch và giờ công. Không đổi dữ liệu.');
 next.banHomNayUndo={day:v.day,epoch:epoch(s),blocks:[q.slot]};
 const prior=next.thuXa?.receipt,owned=prior?.day===v.day&&prior.epoch===epoch(s)?prior.blocks.filter(b=>final.blocks.some(x=>same(x,b))):[];
 next.thuXa={...next.thuXa,receipt:{day:v.day,epoch:epoch(s),protectedId:v.protectedId,blocks:[...owned.filter(b=>!same(b,q.slot)),q.slot],parts:(prior?.parts??[]).filter(b=>owned.some(x=>same(x,b)))}};
 delete next.thuXa.returnChoice;delete next.thuXa.carryChoice;
 if(future(next,task(next,r.kept.id),v.at))next.thuXa.carryChoice={day:v.day,epoch:epoch(s),blocks:[q.slot],ids:[r.kept.id]};
 // No bhn-apply here: this is returning to an existing decision, not a
 // second observation of the omitted goal. Native booking did not add one.
 return next;
}
// Manual edits, even identical rebooking, retire ownership. No prior grant erased.
export function detachCarry(s,id){
 let changed=false;const r=s.thuXa?.returnChoice;if(r&&(r.old.id===id||r.kept.id===id)){delete s.thuXa.returnChoice;changed=true;}if(s.thuXa?.carryHold?.id===id){delete s.thuXa.carryHold;changed=true;}return changed;
}
export function invalidateCarryAfterPlan(s,a){
 let changed=false;
 const r=s.thuXa?.returnChoice;
 if(r&&(a.id===r.old.id||a.id===r.kept.id||a.day===r.day&&!s.chapMenh?.days?.[r.day]?.blocks.some(b=>same(b,r.kept)))){delete s.thuXa.returnChoice;changed=true;}
 const c=s.thuXa?.carryChoice;
 if(c&&a.day===c.day){delete s.thuXa.carryChoice;changed=true;}
 const h=s.thuXa?.carryHold;
 if(h&&(!exactHold(s,h)||a.id===h.id&&a.day===h.day&&['cm-block','cm-unblock','cm-remaining'].includes(a.type))){delete s.thuXa.carryHold;changed=true;}
 return changed;
}
