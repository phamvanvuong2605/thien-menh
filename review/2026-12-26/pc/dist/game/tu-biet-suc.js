// Tri Nhân · Tự biết sức. Opt-in comparison of explicitly equivalent tasks only.
// Never reads diary, focus "next", title similarity or personality inference.
import {today,validDay,safeId,modeOf,current} from './tasks.js';
import {boardOptions,boardDate} from './ban-hom-nay.js';
import {snapshotPlan,applyPlan} from './chap-menh-plan.js';
const same=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
const exact=(n,min,max)=>Number.isSafeInteger(n)&&n>=min&&n<=max;
const groupOK=g=>typeof g==='string'&&g.trim()===g&&g.length>0&&g.length<=40;
const stateOK=s=>s.profile&&s.tuBietSuc?.epoch===(s.restoreEpoch??'');
const taskOK=t=>t?.period==='once'&&modeOf(t)==='check'&&!t.creditSteps&&exact(t.minutes,1,1440);
const focusRows=(s,id)=>Object.entries(s.grants).filter(([,g])=>g.type==='focus'&&g.task===id).map(([k,g])=>[k,g.seconds]).sort(([a],[b])=>a.localeCompare(b));
const getTask=(s,id)=>s.tasks.find(t=>t.id===id);
const completed=(s,id)=>s.grants[id+':all']?.type==='task'?s.grants[id+':all']:null;
const seen=(s,id)=>focusRows(s,id).length||s.timer?.linked?.id===id||completed(s,id);
const signature=t=>JSON.stringify([t?.mode,t?.minutes,t?.period,t?.start,t?.due,t?.dueTime,t?.target,t?.goal]);
const rowOK=r=>Array.isArray(r)&&r.length===2&&typeof r[0]==='string'&&/^focus:[A-Za-z0-9_-]+$/.test(r[0])&&exact(r[1],1,7200);
const allRowsOK=rs=>Array.isArray(rs)&&rs.length>0&&rs.length<=100&&rs.every(rowOK)&&new Set(rs.map(r=>r[0])).size===rs.length;
const seconds=rs=>rs.reduce((n,[,sec])=>n+sec,0);
const intact=(s,r)=>taskOK(getTask(s,r.id))&&signature(getTask(s,r.id))===r.sig;
export function validTuBietSuc(s){
 const x=s.tuBietSuc;if(x===undefined)return true;
 return Boolean(s.profile&&x&&typeof x==='object'&&typeof x.epoch==='string'&&x.epoch===(s.restoreEpoch??'')&&x.epoch.length<=80&&groupOK(x.group)&&(x.consentId===undefined||safeId(x.consentId))&&
   (x.demo===undefined||x.demo===true)&&Array.isArray(x.rows)&&x.rows.length<=80&&new Set(x.rows.map(r=>r.id)).size===x.rows.length&&
   x.rows.every(r=>safeId(r.id)&&exact(r.initial,1,1440)&&typeof r.sig==='string'&&r.sig.length<=2000&&
    (r.doneDay===undefined?r.sources===undefined:validDay(r.doneDay)&&allRowsOK(r.sources)&&seconds(r.sources)<=86400*30))&&
   (x.receipt===undefined||safeId(x.receipt.id)&&validDay(x.receipt.day)&&exact(x.receipt.minutes,1,1440)&&x.receipt.epoch===x.epoch));
}
// A transient form is bound to this grant, not just the group name. Revoking and
// opting in again (even under the same name) must retire the old checked box.
// Older valid consent without a token is accepted only as that legacy grant.
export function inlineEnrollmentStamp(s){
 if(!stateOK(s)||!validTuBietSuc(s)||s.tuBietSuc.rows.length>=80)return null;
 const x=s.tuBietSuc;
 return JSON.stringify([x.epoch,x.group,x.consentId??null]);
}
// Remove membership rather than let edits or undo/re-complete revive an old observation.
export function detachTbs(s,id){
 if(!s.tuBietSuc)return;
 s.tuBietSuc.rows=s.tuBietSuc.rows.filter(r=>r.id!==id);
 if(s.tuBietSuc.receipt?.id===id)delete s.tuBietSuc.receipt;
}
export function pruneTbs(s){
 if(!s.tuBietSuc)return;
 s.tuBietSuc.rows=s.tuBietSuc.rows.filter(r=>intact(s,r)&&(!r.doneDay||
    completed(s,r.id)?.day===r.doneDay&&same(focusRows(s,r.id),r.sources)&&s.timer?.linked?.id!==r.id));
}
export const tbsActions=new Set(['tbs-opt-in','tbs-enroll','tbs-confirm','tbs-remove','tbs-forget','tbs-apply','tbs-undo']);
const median=a=>{const b=[...a].sort((x,y)=>x-y),m=b.length>>1;return b.length%2?b[m]:(b[m-1]+b[m])/2;};
export function evidencePattern(rows){
 if(rows.length<6)return null;
 const last=rows.slice(-6),train=last.slice(0,4),held=last.slice(4),r=median(train.map(v=>v.actual/v.initial));
 if(r<1.2||train.filter(v=>v.actual>v.initial).length<3)return null;
 const raw=held.map(v=>Math.abs(v.actual-v.initial)),adj=held.map(v=>Math.abs(v.actual-Math.ceil(v.initial*r)));
 if(raw.some((v,i)=>v===0||adj[i]>=v)||adj.reduce((a,b)=>a+b,0)>.8*raw.reduce((a,b)=>a+b,0))return null;
 return {ratio:r,train,held,raw,adj};
}
export function confirmed(s){
 if(!stateOK(s))return [];
 return s.tuBietSuc.rows.filter(r=>r.doneDay&&intact(s,r)&&completed(s,r.id)?.day===r.doneDay&&
    s.timer?.linked?.id!==r.id&&same(focusRows(s,r.id),r.sources)).map(r=>({...r,actual:seconds(r.sources)/60}));
}
function planOverride(s,id,minutes,d){
 const at=boardDate(s,d),day=today(at);
 applyPlan(s,{type:'cm-remaining',id,minutes,day,stamp:snapshotPlan(s,day,at).stamp},at);
}
export function enrolledChoices(s,d){
 if(!stateOK(s))return [];
 const at=boardDate(s,d),p=snapshotPlan(s,today(at),at);
 return s.tasks.filter(t=>taskOK(t)&&!seen(s,t.id)&&!s.tuBietSuc.rows.some(r=>r.id===t.id)&&
   !p.items.find(x=>x.id===t.id)?.override);
}
export function confirmChoices(s){
 if(!stateOK(s))return [];
 return s.tuBietSuc.rows.filter(r=>!r.doneDay&&intact(s,r)&&completed(s,r.id)&&allRowsOK(focusRows(s,r.id))&&s.timer?.linked?.id!==r.id);
}
const sets=b=>[...new Set(b.options.map(o=>[...new Set(o.blocks.map(x=>x.id))].sort().join('|')))].sort().join(';');
const all=b=>b.options.some(o=>!o.omitted.length);
const summary=b=>b.options.map(o=>({kept:[...new Set(o.blocks.map(x=>x.id))].map(id=>b.p.items.find(t=>t.id===id)?.title),omitted:o.omitted.map(x=>x.title),free:b.p.freeMinutes-o.total}));
export function tbsView(s,d=new Date()){
 const rows=confirmed(s),pattern=evidencePattern(rows);
 if(!pattern)return {rows,pattern,suggestions:[]};
 const before=boardOptions(s,d);
 if(!pattern||s.timer||!before.p.declared||before.p.rest||s.thuXa?.disruption||before.solution.truncated)return {rows,pattern,suggestions:[]};
 const suggestions=[];
 for(const r of s.tuBietSuc.rows){
   const p=before.p.items.find(p=>p.id===r.id);
   if(r.doneDay||!intact(s,r)||seen(s,r.id)||!p||p.block||p.override||p.blockedBy||p.deadlinePassed||p.remaining!==r.initial)continue;
   const minutes=Math.ceil(r.initial*pattern.ratio);
   if(minutes>1440||minutes<=r.initial)continue;
   const next=structuredClone(s);planOverride(next,r.id,minutes,d);
   const after=boardOptions(next,d);
   if(after.solution.truncated||sets(before)===sets(after)&&all(before)===all(after))continue;
   const stamp=JSON.stringify([before.stamp,s.tuBietSuc.epoch,s.tuBietSuc.group,r.id,r.initial,pattern.train.concat(pattern.held).map(r=>[r.id,r.initial,r.sources]),minutes]);
   suggestions.push({id:r.id,initial:r.initial,minutes,stamp,before:summary(before),after:summary(after),beforeShort:before.shortage,afterShort:after.shortage});
 }
 return {rows,pattern,suggestions};
}
export function applyTbs(s,a,d){
 const type=a.type;
 if(type==='tbs-opt-in'){
   if(a.consent!=='yes'||s.tuBietSuc)throw Error('Hãy tự chọn một nhóm công việc tương đương và bật quyền trước.');
   const group=String(a.group??'').trim();if(!groupOK(group))throw Error('Đặt tên nhóm từ 1–40 ký tự.');
   s.tuBietSuc={epoch:s.restoreEpoch??'',group,consentId:crypto.randomUUID(),rows:[]};return 'Đã bật Tự biết sức cho nhóm bạn tự chọn.';
 }
 if(type==='tbs-forget'){delete s.tuBietSuc;return 'Đã bỏ quyền và dấu so sánh. Lịch, công việc và giờ công vẫn giữ nguyên.';}
 if(!stateOK(s))throw Error('Quyền so sánh không còn hiệu lực.');
 const x=s.tuBietSuc,r=x.rows.find(r=>r.id===a.id),t=getTask(s,a.id);
 if(type==='tbs-enroll'){
   if(a.consent!=='yes'||!enrolledChoices(s,d).some(t=>t.id===a.id)||x.rows.length>=80)throw Error('Chỉ chọn việc một lần chưa ghi giờ/chưa xong và chưa đổi dự toán.');
   x.rows.push({id:t.id,initial:t.minutes,sig:signature(t)});return 'Đã lưu dự tính ban đầu cho việc bạn chọn.';
 }
 if(type==='tbs-remove'){detachTbs(s,a.id);return 'Đã bỏ dấu việc này khỏi phép so.';}
 if(type==='tbs-confirm'){
   if(a.consent!=='yes'||!confirmChoices(s).some(r=>r.id===a.id))throw Error('Chỉ xác nhận việc đã xong có đủ giờ công gắn đúng việc.');
   // Order by explicit confirmation, not by task title or prior calendar.
   x.rows=x.rows.filter(v=>v!==r);x.rows.push({...r,doneDay:completed(s,r.id).day,sources:focusRows(s,r.id)});
   return 'Đã xác nhận một dấu đối chiếu; không đọc nội dung ghi chú.';
 }
 if(type==='tbs-apply'){
   const v=tbsView(s,d).suggestions.find(v=>v.id===a.id&&v.stamp===a.stamp);
   if(a.consent!=='yes'||!v||x.receipt)throw Error('Bằng chứng hoặc lịch đã đổi; xem lại trước khi áp dụng.');
   planOverride(s,v.id,v.minutes,d);x.receipt={id:v.id,minutes:v.minutes,day:today(boardDate(s,d)),epoch:x.epoch};
   return 'Đã đổi riêng dự tính còn lại theo lựa chọn của bạn; chưa đặt lịch hay sửa giờ thực.';
 }
 if(type==='tbs-undo'){
   const z=x.receipt,at=boardDate(s,d),row=z&&s.chapMenh?.days?.[z.day]?.remaining?.find(v=>v.id===z.id);
   const p=z&&snapshotPlan(s,today(at),at).items.find(p=>p.id===z.id);
   if(!z||z.epoch!==x.epoch||z.day!==today(at)||row?.minutes!==z.minutes||row.base!==0||!p||p.block||seen(s,z.id))throw Error('Dự tính hoặc lịch đã có thay đổi/giờ công; không thể hoàn tác tự động.');
   planOverride(s,z.id,null,d);delete x.receipt;return 'Đã dùng lại dự tính ban đầu, giờ công và lịch giữ nguyên.';
 }
 throw Error('Thao tác Tự biết sức chưa hợp lệ.');
}
