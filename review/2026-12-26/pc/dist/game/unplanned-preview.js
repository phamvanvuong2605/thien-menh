import {boardOptions,boardDate,boardKey} from './ban-hom-nay.js';
import {snapshotPlan} from './chap-menh-plan.js';
import {moveOnce} from './tu-than-planning.js';
import {current,isUnplanned,modeOf,safeId,today,validDay} from './tasks.js';
const task=(s,id)=>s.tasks.find(t=>t.id===id),same=(a,b)=>a.id===b.id&&a.start===b.start&&a.end===b.end,eq=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
const epoch=s=>s.restoreEpoch??'',rows=s=>Object.values(s.chapMenh?.days??{}),min=d=>d.getHours()*60+d.getMinutes();
// Operational scheduling signature only, not notes or descriptions.
const sig=t=>JSON.stringify(t?[t.id,t.created,t.start,t.unplanned,t.due,t.dueTime,t.period,t.mode,t.minutes,t.priority,t.target,t.progress,t.goal,t.contribution,t.flow,t.paused,t.skips,t.checked,t.entries,t.group,t.field]:null);
const linked=(s,id)=>(s.vdFlow??[]).some(e=>e.before===id||e.after===id);
const clean=(s,id,d)=>!s.timer&&!s.retreat?.task&&!!task(s,id)&&!current(s,task(s,id),d)&&!linked(s,id)&&!Object.entries(s.grants).some(([k,g])=>k.split(':')[0]===id||g.task===id||g.goal===id)&&!(s.journeyWork??[]).some(w=>w.task===id||w.links?.some(l=>l.task===id))&&!s.tuBietSuc?.rows?.some(r=>r.id===id)&&s.tuBietSuc?.receipt?.id!==id;
const unbooked=(s,id)=>!rows(s).some(r=>[...r.blocks,...(r.remaining??[])].some(b=>b.id===id));
export const inboxCandidates=(s,b)=>!b.p.declared||b.p.rest||s.timer||b.solution.allFit||!b.remaining.some(t=>t.uncovered>0)||s.banHomNayUndo?.day===b.day||s.thuXa?.receipt?.day===b.day||s.thuXa?.unplannedHold?.day===b.day||s.thuXa?.receiveHold?.day===b.day||s.thuXa?.carryHold?.day===b.day||s.thuXa?.carryChoice?.day===b.day?[]:s.tasks.filter(t=>isUnplanned(t)&&t.start===''&&t.period==='once'&&modeOf(t)==='check'&&Number.isInteger(t.minutes)&&t.minutes>0&&!t.goal&&clean(s,t.id,b.at)&&unbooked(s,t.id));
export function inboxView(s,d,id){
 const b=boardOptions(s,d),t=inboxCandidates(s,b).find(t=>t.id===id);if(!t)throw Error('Việc hoặc lịch đã đổi; chưa nhận vào hôm nay.');
 const x=structuredClone(s);moveOnce(x,task(x,id),b.day,b.at);x.thuXa={...x.thuXa,protectedId:id,protectedDay:b.day};
 const v=boardOptions(x,d),o=v.options.find(o=>o.blocks.some(y=>y.id===id)&&new Set(o.blocks.map(y=>y.id)).size===o.blocks.length&&o.blocks.every(y=>clean(s,y.id,b.at)&&unbooked(s,y.id)));
 if(!o)return {id,title:t.title,day:b.day,blocks:[],omitted:[],stamp:''};
 return {id,title:t.title,day:b.day,blocks:o.blocks,omitted:o.omitted.map(y=>({id:y.id,title:y.title,uncovered:y.uncovered})),stamp:JSON.stringify([epoch(s),b.day,min(b.at),b.stamp,sig(t),v.stamp,boardKey(o.blocks)])};
}
const blockOK=b=>b&&safeId(b.id)&&Number.isInteger(b.start)&&Number.isInteger(b.end)&&b.start>=0&&b.start<b.end&&b.end<=1440;
const rowSig=(s,day)=>JSON.stringify(s.chapMenh?.days?.[day]??null);
const oldReceipts=s=>{const x={...(s.thuXa??{})};delete x.unplannedHold;return [s.banHomNayUndo,x];};
export function validInbox(s){const r=s.thuXa?.unplannedHold;return r===undefined||!!(r&&safeId(r.id)&&validDay(r.day)&&typeof r.epoch==='string'&&r.epoch.length<=80&&Array.isArray(r.blocks)&&r.blocks.length>0&&r.blocks.length<=144&&r.blocks.every(blockOK)&&r.blocks.some(b=>b.id===r.id)&&new Set(r.blocks.map(b=>b.id)).size===r.blocks.length&&Array.isArray(r.sigs)&&r.sigs.length===r.blocks.length&&r.sigs.every(x=>typeof x==='string'&&x.length<=10000)&&typeof r.row==='string'&&r.row.length<=200000);}
export function commitInbox(s,a,d,apply,id){
 const q=inboxView(s,d,a.id),at=boardDate(s,d);if(a.confirm!==true||!q.blocks.length||q.stamp!==a.stamp)throw Error('Dữ kiện đã đổi. Hãy xem và xác nhận lại.');
 const before=structuredClone(s),raw=task(s,q.id);let n=apply(s,{type:'plan-move',id:q.id,start:q.day},d,id).state;
 for(const b of q.blocks)n=apply(n,{type:'cm-block',day:q.day,...b,append:true,stamp:snapshotPlan(n,q.day,at).stamp},at,id).state;
 const proof=snapshotPlan(n,q.day,at);
 if(!q.blocks.every(b=>proof.blocks.some(x=>same(x,b)))||!snapshotPlan(before,q.day,at).blocks.every(b=>proof.blocks.some(x=>same(x,b)))||!eq(n.grants,before.grants)||!eq(n.giapCotLuc,before.giapCotLuc)||!eq(oldReceipts(n),oldReceipts(before))||sig({...task(n,q.id),start:raw.start,unplanned:true})!==sig(raw))throw Error('Không bảo toàn được lịch/dấu cũ. Chưa ghi.');
 n.thuXa={...n.thuXa,unplannedHold:{id:q.id,day:q.day,epoch:epoch(n),blocks:q.blocks,sigs:q.blocks.map(b=>sig(task(n,b.id))),row:rowSig(n,q.day)}};return n;
}
export function inboxHoldView(s,d){
 const r=s.thuXa?.unplannedHold;if(!r)return null;const at=boardDate(s,d),p=snapshotPlan(s,r.day,at);
 const can=r.epoch===epoch(s)&&r.day===today(at)&&rowSig(s,r.day)===r.row&&r.blocks.every((b,i)=>sig(task(s,b.id))===r.sigs[i]&&clean(s,b.id,at)&&b.start>=p.elapsedBefore&&p.blocks.some(x=>same(x,b)))&&task(s,r.id)?.start===r.day&&!task(s,r.id)?.unplanned&&!rows(s).some(row=>(row.remaining??[]).some(x=>x.id===r.id));
 return {r,can,title:task(s,r.id)?.title??'Việc vừa nhận'};
}
export function undoInbox(s,d,apply,id){
 const v=inboxHoldView(s,d);if(!v?.can)throw Error('Việc, khung hoặc giờ đã đổi. Không tự trả về Chưa xếp ngày.');
 const {r}=v,at=boardDate(s,d),before=s;let n=structuredClone(s);delete n.thuXa.unplannedHold;
 for(const b of r.blocks)n=apply(n,{type:'cm-unblock',day:r.day,id:b.id,start:b.start,stamp:snapshotPlan(n,r.day,at).stamp},at,id).state;
 if(!unbooked(n,r.id)||!clean(n,r.id,at)||!eq(n.grants,before.grants)||!eq(n.giapCotLuc,before.giapCotLuc)||!eq(oldReceipts(n),oldReceipts(before))||r.blocks.some(b=>snapshotPlan(n,r.day,at).blocks.some(x=>same(x,b))))throw Error('Không thể bảo toàn dữ liệu. Chưa đổi.');
 const t=task(n,r.id);t.start='';t.unplanned=true;return n;
}
export function invalidateInbox(s,a,kind){
 const r=s.thuXa?.unplannedHold;if(!r)return false;const ids=r.blocks.map(b=>b.id);
 if(kind==='plan'&&(a.day===r.day||ids.includes(a.id))||kind==='journey'&&ids.includes(a.id)||kind==='focus'&&a.type==='focusStart'&&ids.includes(a.task)||kind==='board'){delete s.thuXa.unplannedHold;return true;}return false;
}
