// New appointment preview/replan: use shared Thủ Xả admission solver and native actions.
import {snapshotPlan} from './chap-menh-plan.js';
import {captureTask} from './tu-than-planning.js';
import {today,validDay,safeId,current} from './tasks.js';
import {admissionChoices} from './thu-xa.js';
import {splitAllowed,planParts} from './thu-xa-split.js';
import {disruptionProjection,describeOptions} from './disruption-analysis.js';
const same=(a,b)=>a.id===b.id&&a.start===b.start&&a.end===b.end;
const clock=d=>d.getHours()*60+d.getMinutes()+d.getSeconds()/60+d.getMilliseconds()/60000;
const key=bs=>bs.map(x=>x.id+':'+x.start+':'+x.end).join('|');
const safeSpan=b=>Number.isInteger(b?.start)&&Number.isInteger(b?.end)&&b.start>=0&&b.start<b.end&&b.end<=1440;
const titleOf=x=>String(x??'').trim();
const minuteValue=v=>{if(!/^\d\d:\d\d$/.test(v??''))throw Error('Nhập giờ hợp lệ.');const [h,m]=v.split(':').map(Number);if(h>23||m>59)throw Error('Nhập giờ hợp lệ.');return h*60+m;};
const receiptOK=(s,day)=>s.thuXa?.receipt?.day===day&&s.thuXa.receipt.epoch===(s.restoreEpoch??'')&&s.thuXa.receipt.blocks.length;
const cm=(s,a,d,apply,id)=>apply(s,{...a,day:today(d),stamp:snapshotPlan(s,today(d),d).stamp},d,id).state;
export const disruptActions=new Set(['bhn-disruption-preview','bhn-disruption-cancel','bhn-disruption-apply']);
export function validDisrupt(s){
 if(s.thuXa?.disruptionSeed!==undefined&&s.thuXa.disruptionSeed!==true)return false;
 const d=s.thuXa?.disruption;if(d===undefined)return true;
 return d&&typeof d==='object'&&validDay(d.day)&&typeof d.epoch==='string'&&d.epoch.length<=80&&typeof d.title==='string'&&d.title.length>0&&d.title.length<=100&&safeSpan(d);
}
export function disruptView(s,d,at){
 const day=today(at),draft=s.thuXa?.disruption;
 if(!draft||draft.day!==day||draft.epoch!==(s.restoreEpoch??''))return null;
 try{
  if(!receiptOK(s,day)||s.timer)throw Error('Kế hoạch đã đổi hoặc phiên tập trung đang mở. Ghi phiên trước khi xếp lại.');
  const p=snapshotPlan(s,day,at);
  if(!p.declared||p.rest)throw Error('Ngày này chưa có quỹ giờ hoặc đã dành để nghỉ.');
  let appointmentId='tx-hen-preview';while(s.tasks.some(t=>t.id===appointmentId)||p.blocks.some(t=>t.id===appointmentId))appointmentId+='x';
  const projection=disruptionProjection({now:clock(at),windows:p.windows,bookings:p.blocks,owned:s.thuXa.receipt.blocks,
   tasks:p.items.map(t=>({id:t.id,title:t.title,remaining:t.remaining,deadline:t.due&&t.due<day?0:t.deadlineMinute,
    blocked:!!t.blockedBy,earnedSeconds:t.actualUnknown?null:t.seconds,split:splitAllowed(s,t.id,at)})),
   appointment:{id:appointmentId,start:draft.start,end:draft.end}});
  const queue=projection.eligible.map(t=>({...t,deadlineMinute:t.deadline}));
  const priorIds=projection.previousIds;
  // Keep original commitments if possible; a fresh trade is required only if previous kept cannot all fit.
  const priorQueue=queue.filter(t=>priorIds.includes(t.id));
  const previousEligible=projection.rows.filter(t=>t.previouslyKept&&!t.done).length===priorQueue.length;
  const prior=previousEligible?admissionChoices(priorQueue,{free:projection.free,maxNewBlocks:144-projection.fixed.length}):null;
  const preserveAll=!!(prior?.allFit&&priorQueue.length);
  // If a prior commitment was made infeasible, allow a fresh choice among all maximal alternatives.
  const best=preserveAll?prior:admissionChoices(queue,{free:projection.free,maxNewBlocks:144-projection.fixed.length});
  const choices=projection.quiet?[]:describeOptions(projection,best.sets.map(blocks=>({blocks}))).map(x=>({...x,key:key(x.blocks)}));
  if(!projection.quiet&&!choices.length)choices.push({blocks:[],ids:[],previousKept:[],previousLost:priorIds,unused:projection.available,key:'none'});
  const stamp=JSON.stringify([p.stamp,projection.earliest,draft,s.thuXa.receipt,s.thuXa.split??null,choices.map(c=>c.key)]);
  return {draft,projection,p,choices,quiet:projection.quiet,preserveAll,stamp,truncated:best.truncated};
 }catch(e){return {draft,error:e.message};}
}
export function applyDisrupt(original,a,d,id,apply,boardDate,sampleMode){
 let s=structuredClone(original),at=boardDate(s,d),day=today(at);
 if(a.type==='bhn-disruption-cancel'){if(s.thuXa)delete s.thuXa.disruption;return {state:s,message:'Đã bỏ xem trước. Hẹn, lịch và giờ đã ghi giữ nguyên.'};}
 if(!receiptOK(s,day)||s.timer)throw Error('Cần có lịch Thủ Xả đã chọn và đã ghi phiên tập trung trước khi đổi lịch.');
 if(a.type==='bhn-disruption-preview'){
  const title=titleOf(a.title),start=minuteValue(a.from),end=minuteValue(a.to);
  if(!title||title.length>100||!safeSpan({start,end}))throw Error('Nhập tên hẹn và giờ bắt đầu, kết thúc phù hợp.');
  s.thuXa.disruption={day,epoch:s.restoreEpoch??'',title,start,end};
  const v=disruptView(s,d,at);if(!v||v.error)throw Error(v?.error??'Không thể xem tình huống.');
  return {state:s,message:'Đang xem trước biến cố. Chưa ghi cuộc hẹn hay thay đổi lịch.'};
 }
 if(a.type!=='bhn-disruption-apply')throw Error('Thao tác biến cố không hợp lệ.');
 const v=disruptView(s,d,at);if(!v||v.error||v.stamp!==a.stamp)throw Error('Tình thế đã đổi, hãy xem lại lựa chọn.');
 const {projection,draft}=v;
 const option=v.quiet&&a.key==='quiet'?{blocks:[]}:v.choices.find(c=>c.key===a.key);
 if(!option)throw Error('Lựa chọn đã đổi. Chưa cập nhật lịch.');
 if(!v.quiet){
  // Native narrowly-scoped action only for exact Thủ Xả receipt slots, on this day, explicitly authorized.
  for(const b of projection.release)s=cm(s,{type:'cm-tx-release-tail',id:b.id,start:b.start,end:b.end,consent:true},at,apply,id);
 }
 const hid=id();const n=draft.end-draft.start;
 const dueTime=String(Math.floor(draft.end/60)).padStart(2,'0')+':'+String(draft.end%60).padStart(2,'0');
 const data=captureTask(draft.title,{minutes:n,start:day,due:draft.end<1440?day:'',dueTime:draft.end<1440?dueTime:''},at);
 s=apply(s,{type:'add',data},d,()=>hid).state;
 s=cm(s,{type:'cm-block',id:hid,start:draft.start,end:draft.end},at,apply,id);
 // A repeated task id means explicitly authorized separate parts. Exact history stays.
 if(!v.quiet){
  for(const b of option.blocks)s=cm(s,{type:'cm-block',...b,append:true},at,apply,id);
  const history=[...projection.historical,...projection.tail];
  s.thuXa.receipt={day,epoch:s.restoreEpoch??'',protectedId:s.thuXa.protectedDay===day?(s.thuXa.protectedId??''):'',blocks:[...history,...option.blocks].map(b=>({...b})),parts:planParts(option.blocks)};
  // Undo now applies only to the new, unstarted repair slots, not the fixed appointment / past grant.
  s.banHomNayUndo={day,epoch:s.restoreEpoch??'',blocks:option.blocks.map(b=>({...b}))};
 }
 delete s.thuXa.disruption;
 return {state:s,message:v.quiet?'Đã ghi cuộc hẹn; lịch đã chọn không cần thay đổi.':'Đã ghi cuộc hẹn và phương án bạn chọn. Giờ đã ghi, hạn và các hẹn khác giữ nguyên. Hoàn tác chỉ gỡ khung mới chưa làm, không phục hồi lịch xung đột.'};
}
