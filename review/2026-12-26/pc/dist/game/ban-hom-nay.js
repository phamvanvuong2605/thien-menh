import {gclComparison,compareTomorrow} from './gcl-compare.js';
import {validInbox,commitInbox,undoInbox} from './unplanned-preview.js';
import {forkTailOffer,updateForkTailReceipt} from './fork-tail.js';
import {validCarry,recordCarryChoice,reserveCarry,undoCarry,carryView,recordReturnChoice,restoreReturnChoice} from './noi-tiep.js';
import {openingOffer} from './mo-loi.js';
import {recordGclDecision,gclUndoPlan} from './giap-cot-luc.js';
import {inlineEnrollmentStamp} from './tu-biet-suc.js';
import {acceptReceive,reserveReceive,undoReceiveHold,validReceiveHold} from './nhan-them.js';
// Bàn hôm nay uses native tasks, Chap Menh reservations and the focus engine.
// Preview never writes. A commit executes every native operation in memory first.
import {admissionChoices} from './thu-xa.js';
import {keepForkOffer,validFork} from './giu-nga.js';
import {forkStress,forkRescueCommit} from './fork-stress.js';
import {splitAllowed,validSplit,applySplit,planParts,isOwnedPart,startOwnedPart} from './thu-xa-split.js';
import {disruptActions,applyDisrupt,validDisrupt} from './thu-xa-disruption.js';
import {snapshotPlan} from './chap-menh-plan.js';
import {captureTask} from './tu-than-planning.js';
import {current,safeId,today,validDay,progressOf} from './tasks.js';
const m=b=>b.end-b.start;
const sum=(a,f)=>a.reduce((n,b)=>n+f(b),0);
const same=(a,b)=>a.id===b.id&&a.start===b.start&&a.end===b.end;
const clock=d=>d.getHours()*60+d.getMinutes();
export const sampleMode=(s,d)=>s.banHomNaySample===today(d)||s.thuXa?.sample?.day===today(d);
export function boardDate(s,d){
 const x=new Date(d);
 if(s.thuXa?.sample?.day===today(d)){const m=s.thuXa.sample.minute;x.setHours(Math.floor(m/60),m%60,0,0);}
 else if(sampleMode(s,d))x.setHours(9,0,0,0);
 return x;
}
const rank=t=>t.priority==='Cao'?2:t.priority==='Vừa'?1:0;
const order=(a,b)=>Number(!a.dueTime)-Number(!b.dueTime)||(a.deadlineMinute??1440)-(b.deadlineMinute??1440)||rank(b)-rank(a);
function pack(q,p,tight){
 const gaps=p.free.map(x=>({...x})),out=[];
 for(const t of q){
  const candidates=gaps.filter(g=>Math.min(g.end,t.deadlineMinute??1440)-g.start>=t.remaining);
  if(tight)candidates.sort((a,b)=>(Math.min(a.end,t.deadlineMinute??1440)-a.start)-(Math.min(b.end,t.deadlineMinute??1440)-b.start));
  const g=candidates[0];if(!g)continue;
  const b={id:t.id,start:g.start,end:g.start+t.remaining};out.push(b);g.start=b.end;
 }
 return out.sort((a,b)=>a.start-b.start);
}
const key=bs=>bs.map(x=>x.id+':'+x.start+':'+x.end).join('|');
export function boardOptions(s,d=new Date()){
 const at=boardDate(s,d),day=today(at),p=snapshotPlan(s,day,at);
 const map=new Map(p.items.map(x=>[x.id,x]));
 // Existing bookings, even stale ones, never move. Account only remaining
 // minutes in each task; avoid counting its reservation as a second task.
 const outstanding=p.items.map(t=>({...t,split:splitAllowed(s,t.id,at),uncovered:Math.max(0,(t.remaining??0)-t.reserved)}));
 const obligation=sum(outstanding,t=>t.remaining??0);
 const capacity=p.totalLeft;
 const q=p.items.filter(t=>!t.block&&!t.blockedBy&&t.remaining&&!t.deadlinePassed&&!(t.dueTime&&t.due<day)).map(t=>({...t,split:splitAllowed(s,t.id,at)})).sort(order);
 // A commitment is a choice for this civil day, not a persistent priority.
 const protectedId=s.thuXa?.protectedDay===day?(s.thuXa.protectedId??''):'';
 const solution=p.declared&&!p.rest&&!s.timer?admissionChoices(q,p,p.items.some(x=>x.id===protectedId&&x.block)?'':protectedId):{sets:[],allFit:false,truncated:false};
 const raw=solution.sets;
 const details=b=>({
   blocks:b,
   total:sum(b,m),
   dueMinutes:sum(b,x=>map.get(x.id)?.due===day?m(x):0),
   highMinutes:sum(b,x=>rank(map.get(x.id))===2?m(x):0),
   omitted:outstanding.map(t=>({...t,uncovered:Math.max(0,t.uncovered-sum(b.filter(x=>x.id===t.id),m))})).filter(t=>t.uncovered>0||t.remaining===null)
 });
 const options=raw.map(details);
 const remaining=outstanding.filter(t=>t.uncovered>0||t.remaining===null);
 return {p,day,at,capacity,obligation,remaining,options,shortage:capacity===null?null:Math.max(0,p.missingBlockMinutes-p.freeMinutes),
   protectedId,solution,eligible:q,thuSample:s.thuXa?.sample?.day===today(d),
   fixed:sum(p.blocks,b=>Math.max(0,b.end-Math.max(b.start,p.elapsedBefore))),sample:sampleMode(s,d),stamp:p.stamp+":"+protectedId+":"+JSON.stringify(s.thuXa?.split??null)};
}
export function validBoard(s){
 if(!validCarry(s)||!validDisrupt(s)||!validSplit(s)||!validFork(s)||!validReceiveHold(s)||!validInbox(s))return false;
 const a=s.banHomNayUndo;
 const receiptOK=r=>r&&typeof r==='object'&&typeof r.epoch==='string'&&r.epoch.length<=80&&validDay(r.day)&&Array.isArray(r.blocks)&&r.blocks.length<=144&&r.blocks.every(b=>safeId(b.id)&&Number.isInteger(b.start)&&Number.isInteger(b.end)&&b.start>=0&&b.end<=1440&&b.start<b.end);
 const tx=s.thuXa;
 if(tx?.receiveSample!==undefined&&tx.receiveSample!==true)return false;
 const part=tx?.partTimer;
 if(part!==undefined&&(!part||!safeId(part.id)||!validDay(part.day)||!Number.isInteger(part.start)||!Number.isInteger(part.end)||part.start<0||part.end>1440||part.end<=part.start))return false;
 if(tx?.receipt?.parts!==undefined&&(!Array.isArray(tx.receipt.parts)||tx.receipt.parts.length>144||!tx.receipt.parts.every(b=>b&&tx.receipt.blocks?.some(x=>same(x,b)))))return false;
 if(tx!==undefined&&(!tx||typeof tx!=='object'||(tx.protectedId!==undefined&&tx.protectedId!==''&&!safeId(tx.protectedId))||
 (tx.protectedDay!==undefined&&!validDay(tx.protectedDay))||
 (tx.sample!==undefined&&(!validDay(tx.sample.day)||!Number.isInteger(tx.sample.minute)||tx.sample.minute<0||tx.sample.minute>1439))||
 (tx.receipt!==undefined&&(!receiptOK(tx.receipt)||(tx.receipt.protectedId!==''&&!safeId(tx.receipt.protectedId))))))return false;
 if(s.banHomNaySample!==undefined&&!validDay(s.banHomNaySample))return false;
 if(a===undefined)return true;
 return a&&typeof a==='object'&&typeof a.epoch==='string'&&a.epoch.length<=80&&validDay(a.day)&&Array.isArray(a.blocks)&&a.blocks.length<=144&&
  a.blocks.every(b=>safeId(b.id)&&Number.isInteger(b.start)&&Number.isInteger(b.end)&&b.start>=0&&b.end<=1440&&b.start<b.end);
}
function cm(s,a,d,apply,id){
 const day=a.day??today(d);
 return apply(s,{...a,day,stamp:snapshotPlan(s,day,d).stamp},d,id).state;
}
const minuteValue=value=>{
 if(!/^\d\d:\d\d$/.test(value??''))throw Error('Nhập giờ hợp lệ.');
 const [h,m]=value.split(':').map(Number);if(h>23||m>59)throw Error('Nhập giờ hợp lệ.');
 return h*60+m;
};
export function applyBoard(original,a,d,id,apply){
 if(disruptActions.has(a.type))return applyDisrupt(original,a,d,id,apply,boardDate,sampleMode);
 let s=structuredClone(original);
 if(a.type==='bhn-inbox-hold')return {state:commitInbox(s,a,d,apply,id),message:'Đã nhận việc vào hôm nay và giữ đúng khung đã xem.'};
 if(a.type==='bhn-inbox-undo')return {state:undoInbox(s,d,apply,id),message:'Đã trả việc về Chưa xếp ngày và gỡ các khung vừa giữ.'};
 if(a.type==='bhn-carry-hold')return {state:reserveCarry(s,boardOptions(s,d),a,d,apply,id),message:'Đã chuyển đúng việc và giữ khung; hạn và tiến độ giữ nguyên.'};
 if(a.type==='bhn-carry-switch'){
  const v=boardOptions(s,d),q=carryView(s,v,a),o=q?.today;
  if(s.timer||q?.kind!=='blocked'||o?.kind!=='fits'||!o.switchStamp||a.stamp!==o.switchStamp||
   a.confirm!==true||typeof a.start!=='boolean'||a.start&&!o.canStart)
   throw Error('Lịch, hạn hoặc phiên đã đổi. Xem và xác nhận lại trước khi đổi.');
  // Both native operations run on a tentative clone. A failed undo/apply
  // throws before the outer storage commit. Never touch the later date.
  const beforeOther=JSON.stringify(Object.entries(s.chapMenh?.days??{}).filter(([day])=>day!==v.day));
  const beforeFixed=v.p.blocks.filter(b=>!o.released.some(x=>same(x,b)));
  const u=apply(s,{type:'bhn-undo'},d,id).state,live=boardOptions(u,d);
  if(o.released.some(b=>live.p.blocks.some(x=>same(x,b)))||!beforeFixed.every(b=>live.p.blocks.some(x=>same(x,b)))||
   !live.options.some(x=>key(x.blocks)===o.switchKey))throw Error('Không thể đổi đúng hai phương án đã xem.');
  const next=apply(u,{type:'bhn-apply',day:live.day,key:o.switchKey,stamp:live.stamp,start:a.start,client:a.client},d,id).state;
  const final=snapshotPlan(next,v.day,v.at);
  if(!beforeFixed.every(b=>final.blocks.some(x=>same(x,b)))||!o.blocks.every(b=>final.blocks.some(x=>same(x,b)))||
   o.released.some(b=>final.blocks.some(x=>same(x,b)))||JSON.stringify(s.grants)!==JSON.stringify(next.grants)||
   beforeOther!==JSON.stringify(Object.entries(next.chapMenh?.days??{}).filter(([day])=>day!==v.day)))
   throw Error('Chưa bảo toàn giờ công và các hẹn. Không đổi dữ liệu.');
  recordReturnChoice(next,v,o.released[0],o.blocks[0]);
  return {state:next,message:a.start?'Đã đổi khung và bắt đầu ghi việc vừa cứu. Việc nhường chỗ vẫn ở Sổ.':'Đã đổi đúng khung hôm nay. Việc nhường chỗ vẫn ở Sổ.'};
 }
 if(a.type==='bhn-return-choice')return {state:restoreReturnChoice(s,boardOptions(s,d),a,d,apply,id),message:'Đã quay lại đúng khung đã xác nhận; chưa bắt đầu phiên.'};
 if(a.type==='bhn-carry-undo')return {state:undoCarry(s,boardDate(s,d),d,apply,id),message:'Đã trả việc về ngày cũ, chưa xếp giờ; tiến độ giữ nguyên.'};
 if(a.type==='bhn-receive-hold'){const at=boardDate(s,d);return {state:reserveReceive(s,a,at,d,apply,id),message:'Đã ghi việc mới và giữ đúng khung bạn chọn. Việc cũ và hẹn giữ nguyên.'};}
 if(a.type==='bhn-receive-undo'){const at=boardDate(s,d);return {state:undoReceiveHold(s,at,apply,id),message:'Đã gỡ riêng khung vừa giữ. Việc và giờ công vẫn trong Sổ.'};}
 if(a.type==='bhn-receive-commit'){const at=boardDate(s,d);return {state:acceptReceive(s,a,at,d,apply,id),message:'Đã ghi riêng việc mới vào Sổ. Chưa xếp lịch hoặc đổi các việc cũ.'};}
 if(a.type==='bhn-opening-start'){
  const v=boardOptions(s,d),offer=openingOffer(s,v);
  if(!offer||offer.stamp!==a.stamp||a.start===true&&!offer.canStart)throw Error('Tình thế, giờ hoặc thứ tự việc đã đổi. Xem lại trước khi giữ giờ.');
  const b=offer.slot,at=v.at;
  s=cm(s,{type:'cm-block',...b,append:true},at,apply,id);
  s.banHomNayUndo={day:v.day,epoch:s.restoreEpoch??'',blocks:[{...b}]};
  const prior=s.thuXa?.receipt,all=snapshotPlan(s,v.day,at).blocks;
  const owned=prior?.day===v.day&&prior.epoch===(s.restoreEpoch??'')?prior.blocks.filter(x=>all.some(y=>same(x,y))):[];
  s.thuXa={...s.thuXa,receipt:{day:v.day,epoch:s.restoreEpoch??'',protectedId:v.protectedId,blocks:[...owned,b],parts:(prior?.parts??[]).filter(x=>owned.some(y=>same(x,y)))}};
  if(a.start===true){
   const saved=s.focusPlan===undefined?undefined:structuredClone(s.focusPlan);
   s=apply(s,{type:'focusStart',task:b.id,mode:'pomodoro',minutes:offer.x.remaining,client:a.client,
    ...(v.sample?{}:{commitment:{day:v.day,start:b.start,end:b.end}})},d,id).state;
   if(saved===undefined)delete s.focusPlan;else s.focusPlan=saved;
   s.thuXa.partTimer={id:s.timer.id,day:v.day,start:b.start,end:b.end};
  }
  return {state:s,message:'Đã giữ riêng việc trước. Việc sau vẫn chờ bạn ghi hoàn thành thật sự.'};
 }
 if(a.type==='bhn-fork-tail'){
  const v=boardOptions(s,d),o=forkTailOffer(s,v);
  if(a.confirm!==true||!o?.allowed||a.stamp!==o.stamp)throw Error('Giờ, hạn hoặc khung đã đổi. Xem lại trước khi xác nhận.');
  s=cm(s,{type:'cm-block',...o.newSlot,replaceStart:o.last.start},v.at,apply,id);
  updateForkTailReceipt(s,o.last,o.newSlot);
  return {state:s,message:'Đã nới đúng đoạn sau thêm '+o.extra+' phút. Giờ công, hạn, hẹn và hai ngả chưa chọn giữ nguyên.'};
 }
 if(a.type==='bhn-fork-rescue'){
  if(a.confirm!==true||typeof a.start!=='boolean')throw Error('Hãy xác nhận cả dự tính mới và quyền ngắt việc một lần.');
  const v=boardOptions(s,d),r=forkStress(s,v,a),offer=forkRescueCommit(s,v,r);
  if(!offer||offer.stamp!==a.rescueStamp||a.start!==offer.canStart)throw Error('Giờ, hạn hoặc phương án đã đổi. Xem lại trước khi xác nhận.');
  const [first,last]=offer.blocks,at=v.at,task=s.tasks.find(t=>t.id===first.id);
  s=apply(s,{type:'edit',id:task.id,data:{...task,minutes:r.n}},d,id).state;
  // Consent is for these two exact slots only, not the general TX3 day-wide
  // permission (which could silently allow more interruptions after replanning).
  for(const b of offer.blocks)s=cm(s,{type:'cm-block',...b,append:true},at,apply,id);
  s.banHomNayUndo={day:v.day,epoch:s.restoreEpoch??'',blocks:offer.blocks.map(b=>({...b}))};
  const prior=s.thuXa?.receipt,all=snapshotPlan(s,v.day,at).blocks;
  const owned=prior?.day===v.day&&prior.epoch===(s.restoreEpoch??'')?prior.blocks.filter(x=>all.some(y=>same(x,y))):[];
  s.thuXa={...s.thuXa,receipt:{day:v.day,epoch:s.restoreEpoch??'',protectedId:v.protectedId,
   blocks:[...owned,...offer.blocks],parts:[...(prior?.parts??[]).filter(x=>owned.some(y=>same(x,y))),...offer.blocks]},
   keepFork:{day:v.day,epoch:s.restoreEpoch??'',common:first.id,branches:offer.branches}};
  if(a.start)s=startOwnedPart(s,first,d,at,{...a,expectedMinutes:first.end-first.start},apply,id,{sample:v.sample});
  return {state:s,message:a.start?'Đã đổi dự tính, giữ hai đoạn và bắt đầu riêng phần đầu. Chưa chọn ngả còn lại.':'Đã đổi dự tính và giữ riêng hai đoạn. Bắt đầu đúng giờ; chưa chọn ngả.'};
 }
 if(a.type==='bhn-fork-start'){
  const v=boardOptions(s,d),offer=keepForkOffer(s,v);
  if(!offer||offer.kind!=='keep'||offer.stamp!==a.stamp)throw Error('Tình thế đã đổi; xem lại các ngả trước khi bắt đầu.');
  const b=offer.slot,at=v.at;
  // Native exact C-only reservation, never apply either complete alternative.
  if(offer.common.minutes>120)throw Error('Phiên dài hơn 120 phút; hãy dùng Quỹ giờ.');
  s=cm(s,{type:'cm-block',...b,append:true},at,apply,id);
  s.banHomNayUndo={day:v.day,epoch:s.restoreEpoch??'',blocks:[{...b}]};
  const prior=s.thuXa?.receipt,all=snapshotPlan(s,v.day,at).blocks;
  const owned=prior?.day===v.day&&prior.epoch===(s.restoreEpoch??'')?prior.blocks.filter(x=>all.some(y=>same(x,y))):[];
  s.thuXa={...s.thuXa,receipt:{day:v.day,epoch:s.restoreEpoch??'',protectedId:v.protectedId,blocks:[...owned,b],parts:(prior?.parts??[]).filter(x=>owned.some(y=>same(x,y)))},
   keepFork:{day:v.day,epoch:s.restoreEpoch??'',common:b.id,branches:offer.branches.map(x=>x.id)}};
  const saved=s.focusPlan===undefined?undefined:structuredClone(s.focusPlan);
  s=apply(s,{type:'focusStart',task:b.id,mode:'pomodoro',minutes:offer.common.minutes,client:a.client,
   ...(v.sample?{}:{commitment:{day:v.day,start:b.start,end:b.end}})},d,id).state;
  if(saved===undefined)delete s.focusPlan;else s.focusPlan=saved;
  s.thuXa.partTimer={id:s.timer.id,day:v.day,start:b.start,end:b.end,common:true};
  return {state:s,message:'Đã giữ giờ và bắt đầu riêng việc chung. Chưa chọn ngả còn lại.'};
 }
 if(a.type==='bhn-split'){
  applySplit(s,a.id,a.allow,d);
  return {state:s,message:a.allow?'Đã cho phép chia việc này trong đề xuất hôm nay. Chưa đổi lịch.':'Chỉ xét việc này liền mạch trong đề xuất hôm nay. Khung đã xếp không tự đổi.'};
 }
 if(a.type==='bhn-protect'){
  const view=boardOptions(s,d);if(a.id&&!view.remaining.some(t=>t.id===a.id&&!t.block))throw Error('Việc đã đổi; hãy chọn lại.');
  s.thuXa={...s.thuXa,protectedId:a.id||''};
  if(a.id)s.thuXa.protectedDay=view.day;
  else delete s.thuXa.protectedDay;
  return {state:s,message:a.id?'Đã đổi cam kết cần giữ; chưa xếp giờ.':'Đã bỏ ưu tiên giữ riêng; chưa xếp giờ.'};
 }
 if(a.type==='bhn-clock'){
  if(!s.thuXa?.sample||s.thuXa.sample.day!==today(d))throw Error('Chỉ đổi đồng hồ tình huống giả lập.');
  if(s.timer)throw Error('Dừng hoặc ghi phiên hiện tại trước khi đổi giờ tình huống.');
  s.thuXa.sample.minute=minuteValue(a.clock);
  return {state:s,message:'Đã đổi giờ giả lập, không ghi giờ công.'};
 }
 if(a.type==='bhn-add'){
  const at=boardDate(s,d),day=today(at),minutes=Number(a.minutes);
  const enroll=a.tbsEnroll==='yes';
  if(enroll){
   const stamp=inlineEnrollmentStamp(s);
   if(!stamp||a.tbsEnrollStamp!==stamp)throw Error('Quyền hoặc nhóm Tự biết sức đã đổi. Chưa ghi việc; bỏ chọn hoặc xác nhận lại nhóm trước khi ghi.');
   if(a.fixed)throw Error('Không ghi dấu Tự biết sức cho cuộc hẹn cố định ở đây. Chưa ghi việc; bỏ chọn dấu để lưu cuộc hẹn.');
  }
  if(!Number.isSafeInteger(minutes)||minutes<1||minutes>1440)throw Error('Thời lượng từ 1–1.440 phút.');
  if(a.dueTime)minuteValue(a.dueTime);
  const plannedDay=a.plannedDay||day, deadlineDay=a.deadlineDay||(a.dueTime?plannedDay:'');
  if(!validDay(plannedDay)||plannedDay<day||deadlineDay&&(!validDay(deadlineDay)||deadlineDay<plannedDay))
   throw Error('Ngày làm phải từ hôm nay trở đi; ngày hạn không được trước ngày làm. Chưa ghi việc.');
  if(a.fixed&&plannedDay!==day)throw Error('Ghi nhanh chỉ giữ hẹn cố định hôm nay. Hãy bỏ giờ hẹn để ghi việc ngày khác; dùng Quỹ giờ để đặt khung sau.');
  const data=captureTask(a.title,{minutes,priority:a.priority,start:plannedDay,due:deadlineDay,dueTime:a.dueTime||''},at);
  if(a.goal){
   const parent=s.tasks.find(t=>t.id===a.goal&&t.creditSteps&&!current(s,t,d));
   if(!parent)throw Error('Đích đã đổi. Mở lại danh sách.');
   Object.assign(data,{goal:parent.id,flow:'fixed',contribution:1});
  }
  const tid=id();s=apply(s,{type:'add',data},d,()=>tid).state;
  if(a.fixed){
   const start=minuteValue(a.fixed),end=start+minutes;
   if(end>1440)throw Error('Khung hẹn vượt ngày.');
   s=cm(s,{type:'cm-block',id:tid,start,end},at,apply,id);
  }
  // Both operations act on the same tentative clone. A failed enrollment
  // throws before the outer storage transaction commits, leaving no half-add.
  if(enroll)s=apply(s,{type:'tbs-enroll',id:tid,consent:'yes'},d,id).state;
  return {state:s,message:enroll?'Đã ghi việc và lưu dự tính ban đầu cho Tự biết sức.':a.fixed?'Đã ghi việc và giữ giờ hẹn.':plannedDay!==day?'Đã ghi việc ngày '+plannedDay.split('-').reverse().join('/')+' vào Sổ, chưa giữ giờ. Xem trong Quỹ giờ.':'Đã ghi việc vào Sổ.'};
 }
 if(a.type==='bhn-window'){
  const at=boardDate(s,d),start=minuteValue(a.from),end=minuteValue(a.to);
  return {state:cm(s,{type:'cm-windows',windows:[{start,end}]},at,apply,id),message:'Đã khai giờ có thể làm. Các hẹn giữ nguyên.'};
 }
 if(a.type==='bhn-apply'){
  const live=boardOptions(s,d),at=live.at;
  if(!live.p.declared||live.p.rest||s.timer||a.stamp!==live.stamp||a.day!==live.day)throw Error('Lịch đã đổi hoặc phiên đang mở. Xem lại lựa chọn.');
  let carryPreview;
  const remember=(compare)=>{const b=compare.branches.find(x=>key(x.plan.blocks)===a.key);if(b?.forecast.kind==='fits'){const slot=b.forecast.blocks.find(x=>x.id===b.lost.id);if(slot)carryPreview={...slot,day:compare.day};}};
  const offered=live.options.find(x=>key(x.blocks)===a.key);
  if(a.gclStamp!==undefined){const compare=gclComparison(s,live);if(!compare||compare.stamp!==a.gclStamp||!compare.branches.some(x=>key(x.plan.blocks)===a.key))throw Error('Dấu lựa chọn, lịch hoặc hạn đã đổi. Xem lại hai phương án trước khi áp dụng.');remember(compare);}
  if(a.tomorrowStamp!==undefined){const compare=compareTomorrow(s,live);if(!compare||compare.stamp!==a.tomorrowStamp||!compare.branches.some(x=>key(x.plan.blocks)===a.key))throw Error('Lịch hoặc hạn đã đổi. Xem lại lịch ngày mai trước khi áp dụng hôm nay.');remember(compare);}
  if(!offered)throw Error('Giờ hiện tại không còn đủ cho lựa chọn này. Xem lại lịch.');
  if(a.start){
   const first=offered.blocks[0],delta=first.start-clock(d);
   // In a real schedule the first block must be immediately available; no
   // jump over accepted appointments, no borrowing from a hard deadline.
   if((live.thuSample&&first.start!==clock(at))||(!live.sample&&(delta<0||delta>2||live.p.blocks.some(b=>b.start<=clock(d)&&b.end>clock(d)))))
     throw Error('Khung đầu chưa bắt đầu được ngay. Chỉ áp dụng lịch rồi bắt đầu đúng giờ.');
  }
  for(const b of offered.blocks)s=cm(s,{type:'cm-block',...b,append:true},at,apply,id);
  s.banHomNayUndo={day:live.day,epoch:s.restoreEpoch??'',blocks:offered.blocks.map(b=>({...b}))};
  const prior=s.thuXa?.receipt,all=snapshotPlan(s,live.day,at).blocks;
  const owned=prior?.day===live.day&&prior.epoch===(s.restoreEpoch??'')?prior.blocks.filter(b=>all.some(x=>same(x,b))):[];
  s.thuXa={...s.thuXa,receipt:{day:live.day,epoch:s.restoreEpoch??'',protectedId:live.protectedId,blocks:[...owned,...offered.blocks.map(b=>({...b}))],parts:[...(prior?.parts??[]).filter(b=>owned.some(x=>same(x,b))),...planParts(offered.blocks)]}};

  if(a.start){
   const b=offered.blocks[0];
   s=startOwnedPart(s,b,d,at,a,apply,id,{sample:live.sample})??apply(s,{type:'focusStart',task:b.id,mode:'continuous',minutes:Math.min(120,m(b)),client:a.client,
    ...(live.sample?{}:{commitment:{day:live.day,start:b.start,end:b.end}})},d,id).state;
  }
  recordCarryChoice(s,original,live,offered,carryPreview);
  // The comparison is recomputed without the user's reserved priority, only
  // after native booking/start succeeded. Preview/tap never creates a record.
  if(original.giapCotLuc){
   const unbiased=boardOptions({...original,thuXa:{...original.thuXa,protectedId:''}},d);
   recordGclDecision(original,s,live,offered,unbiased);
  }
  return {state:s,message:a.start?'Đã áp dụng lịch và bắt đầu tính giờ từ lúc bấm.':'Đã áp dụng lịch đã chọn.'};
 }
 if(a.type==='bhn-start-held'){
  const live=boardOptions(s,d),b=live.p.blocks.find(x=>x.id===a.id&&x.start===Number(a.start)&&x.end===Number(a.end));
  const t=live.p.items.find(x=>x.id===a.id),delta=b?b.start-clock(d):Infinity;
  if(b&&!live.sample&&isOwnedPart(s,b,live.at)&&s.thuXa?.keepFork?.common===b.id&&delta>0)throw Error('Chưa tới giờ của phần đã giữ.');
  if(s.timer||!b||!t||t.blockedBy||t.deadlinePassed||a.day!==live.day||
   (live.thuSample&&(b.start>clock(live.at)||b.end<=clock(live.at)))||
   (!live.sample&&(delta>2||b.end<=clock(d)||live.p.blocks.some(x=>x.id!==b.id&&x.start<=clock(d)&&x.end>clock(d)))))
   throw Error('Khung không còn bắt đầu được. Xem lại giờ.');
  s=startOwnedPart(s,b,d,live.at,a,apply,id,{sample:live.sample})??apply(s,{type:'focusStart',task:b.id,mode:'continuous',minutes:Math.min(120,m(b)),client:a.client,
    ...(live.sample?{}:{commitment:{day:live.day,start:b.start,end:b.end}})},d,id).state;
  return {state:s,message:'Bắt đầu ghi phiên từ giờ hiện tại.'};
 }
 if(a.type==='bhn-undo'){
  const receipt=s.banHomNayUndo,at=boardDate(s,d);
  if(!receipt||receipt.epoch!==(s.restoreEpoch??'')||receipt.day!==today(at))throw Error('Không còn lịch có thể hoàn tác.');
  let removed=0,kept=0;
  for(const b of receipt.blocks){
   const p=snapshotPlan(s,receipt.day,at),t=p.items.find(x=>x.id===b.id);
   if(!p.blocks.some(x=>same(x,b))){kept++;continue;}
   const actual=s.tasks.find(x=>x.id===b.id);
   // Never erase time, a started slot, completed work, or a modified slot.
   // A logged earlier part does not make every later reservation begun.
   // Only release a future exact owned split part, never the active one.
   const partFuture=isOwnedPart(s,b,at)&&b.start>clock(at)&&
     !(s.timer?.id===s.thuXa?.partTimer?.id&&s.thuXa.partTimer.start===b.start&&s.thuXa.partTimer.end===b.end);
   if(!actual||current(s,actual,d)||(!partFuture&&(s.timer?.linked?.id===b.id||t?.seconds))||
    (!sampleMode(s,d)||s.thuXa?.sample?.day===today(d))&&b.start<p.elapsedBefore){kept++;continue;}
   s=cm(s,{type:'cm-unblock',id:b.id,start:b.start,day:receipt.day},at,apply,id);removed++;
  }
  delete s.banHomNayUndo;
  gclUndoPlan(s,receipt.day,receipt.blocks);
  if(s.thuXa?.receipt?.day===receipt.day){
   const all=snapshotPlan(s,receipt.day,at).blocks;
   s.thuXa.receipt.blocks=s.thuXa.receipt.blocks.filter(b=>all.some(x=>same(x,b)));
   if(s.thuXa.receipt.parts)s.thuXa.receipt.parts=s.thuXa.receipt.parts.filter(b=>s.thuXa.receipt.blocks.some(x=>same(x,b)));
  }
  return {state:s,message:'Đã gỡ '+removed+' khung chưa làm; giữ '+kept+' khung đã bắt đầu, đã sửa hoặc không còn nguyên.'};
 }
 throw Error('Thao tác Bàn hôm nay không hợp lệ.');
}
export const boardActions=new Set(['bhn-inbox-hold','bhn-inbox-undo','bhn-add','bhn-window','bhn-apply','bhn-undo','bhn-start-held','bhn-protect','bhn-clock','bhn-split','bhn-fork-start','bhn-fork-rescue','bhn-fork-tail','bhn-opening-start','bhn-receive-commit','bhn-receive-hold','bhn-receive-undo','bhn-carry-hold','bhn-carry-switch','bhn-return-choice','bhn-carry-undo',...disruptActions]);
export {key as boardKey};
