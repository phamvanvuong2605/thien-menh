// A consent-scoped comparison of two real offered plans; tomorrow is a clone-only forecast.
import {gclView} from './giap-cot-luc.js';
import {dayQueue} from './noi-tiep.js';
import {admissionChoices} from './thu-xa.js';
import {snapshotPlan} from './chap-menh-plan.js';
import {moveOnce} from './tu-than-planning.js';
import {modeOf,shiftDay,validDay} from './tasks.js';
const task=(s,id)=>s.tasks.find(t=>t.id===id);
const key=bs=>bs.map(b=>b.id+':'+b.start+':'+b.end).join('|');
const same=(o,t)=>o.blocks.some(b=>b.id===t.id)&&!o.omitted.some(z=>z.id===t.id);
const whole=t=>t.uncovered===t.remaining&&!t.block;
const maxDay=(s,t)=>{const p=task(s,t.goal);return validDay(p?.due)&&p.due<t.due?p.due:t.due;};
// A failed search alone is not a cause. A continuous job cannot exceed
// the longest declared free span before its effective cutoff. Name existing
// bookings only where they intersect the declared time before that cutoff.
function noSlotProof(p,t,sole){
 const cutoff=t.deadlineMinute??1440,clip=b=>({start:b.start,end:Math.min(b.end,cutoff)});
 const gaps=p.free.map(clip).filter(b=>b.end>b.start);
 const total=gaps.reduce((n,b)=>n+b.end-b.start,0),longest=Math.max(0,...gaps.map(b=>b.end-b.start)),need=t.remaining;
 if(longest>=need)return null;
 const windows=p.windows.map(clip).filter(b=>b.end>b.start);
 const blockers=p.blocks.map(b=>({...b,minutes:windows.reduce((n,w)=>n+Math.max(0,Math.min(w.end,b.end)-Math.max(w.start,b.start)),0)})).filter(b=>b.minutes);
 const withoutBooked=Math.max(0,...windows.map(w=>w.end-w.start));
 return {cutoff,need,total,longest,missing:need-(total<need?total:longest),kind:total<need?'total':'continuous',
  blockers,windows,withoutBooked,sole};
}
function forecast(s,b,o,lost,day){
 const raw=task(s,lost.id);
 const assumingDone=[...new Set(o.blocks.map(x=>x.id))].filter(id=>!o.omitted.some(z=>z.id===id));
 const old=dayQueue(s,day,b.at,lost.id,assumingDone);
 const unknown=(why)=>({kind:'unknown',why});
 if(!old)return unknown('Ngày mai chưa đủ dữ kiện hoặc có việc ngoài phạm vi tính.');
 const baseline=admissionChoices(old.queue,old.p);
 const original={base:old.p.stamp,fixed:old.p.blocks,baseBlocks:baseline.allFit?baseline.sets[0]??[]:[],baseStatus:baseline.allFit?'fits':baseline.truncated?'unknown':'overload'};
 if(!baseline.allFit)return {...original,...unknown(baseline.truncated?'Chưa chứng minh lịch cũ vừa.':'Ngày mai vốn không xếp được hết việc cũ; không quy phần thiếu cho việc hôm nay.')};
 if(!raw||raw.period!=='once'||modeOf(raw)!=='check'||!validDay(raw.due)||raw.start!==b.day||raw.unplanned||lost.split||lost.override||lost.actualUnknown||lost.overrun||lost.blockedBy||
    (s.vdFlow??[]).some(e=>e.before===raw.id||e.after===raw.id)||s.tuBietSuc?.rows?.some(r=>r.id===raw.id)||s.tuBietSuc?.receipt?.id===raw.id||
    Object.values(s.chapMenh?.days??{}).some(r=>r.blocks.some(x=>x.id===raw.id)||r.remaining.some(x=>x.id===raw.id)))return {...original,...unknown('Chưa đủ căn cứ chuyển việc này sang mai.')};
 if(maxDay(s,raw)<day)return {...original,kind:'deadline',why:'Ngày mai đã qua hạn của việc này; giữ hạn nguyên.'};
 const clone=structuredClone(s);moveOnce(clone,task(clone,raw.id),day,b.at);
 const next=dayQueue(clone,day,b.at,raw.id,assumingDone);
 const moved=next?.queue.find(x=>x.id===raw.id);
 if(!next||!moved||moved.remaining!==lost.remaining||moved.seconds!==lost.seconds)return {...original,...unknown('Chưa chứng minh dự tính còn lại ở ngày mai.')};
 const full=admissionChoices(next.queue,next.p),together={...original,next:next.p.stamp};
 if(full.allFit)return {...together,kind:'fits',blocks:full.sets[0]??[]};
 if(full.truncated)return {...together,...unknown('Phép tìm giới hạn; chưa kết luận.')};
 const saved=admissionChoices(next.queue,next.p,moved.id);
 if(saved.truncated)return {...together,...unknown('Chưa chứng minh được phương án riêng để giữ việc chuyển.')};
 const witness=saved.sets.find(bs=>bs.some(x=>x.id===moved.id));
 if(!witness)return {...together,kind:'no-slot',why:'Không có khoảng liền cho việc này trước hạn; chưa chuyển.',loss:noSlotProof(next.p,moved,next.queue.length===1)};
 const misses=next.queue.filter(t=>!witness.some(x=>x.id===t.id)).map(t=>({id:t.id,title:t.title,remaining:t.remaining}));
 return {...together,kind:'trade',blocks:witness,misses,shortage:Math.max(0,next.queue.reduce((n,t)=>n+t.remaining,0)-next.p.freeMinutes)};
}
export function gclComparison(s,b){
 if(!s.giapCotLuc||!gclView(s,b.at).visible||b.solution.truncated||s.timer||b.protectedId||!b.p.declared||b.p.rest||b.p.unknown)return null;
 const x=s.giapCotLuc;
 const candidates=b.eligible.filter(t=>t.goal===x.goal&&t.period==='once'&&t.mode==='check'&&validDay(t.due)&&t.due>=b.day&&b.options.some(o=>same(o,t))&&b.options.some(o=>o.omitted.some(z=>z.id===t.id)));
 if(candidates.length!==1)return null;
 const t=candidates[0],keep=b.options.filter(o=>same(o,t)),other=b.options.filter(o=>o.omitted.some(z=>z.id===t.id));
 // Exactly two alternative witnesses, not arbitrary selection from complex choices.
 if(keep.length!==1||other.length!==1||[keep[0],other[0]].some(o=>new Set(o.blocks.map(b=>b.id)).size!==o.blocks.length))return null;
 const common=keep[0].omitted.filter(z=>other[0].omitted.some(y=>y.id===z.id&&y.uncovered===z.uncovered));
 const delta=[keep[0],other[0]].map(o=>o.omitted.filter(z=>!common.some(y=>y.id===z.id)));
 if(delta.some(a=>a.length!==1||!whole(a[0]))||delta[1][0].id!==t.id)return null;
 const day=shiftDay(b.day,1),branches=[keep[0],other[0]].map((o,i)=>({plan:o,lost:delta[i][0],forecast:forecast(s,b,o,delta[i][0],day)}));
 const stamp=JSON.stringify([s.restoreEpoch??'',x.consentId,x.goal,b.stamp,b.p.elapsedBefore,t.id,day,snapshotPlan(s,day,b.at).stamp,branches.map(({plan,forecast})=>[key(plan.blocks),forecast])]);
 return {candidate:t,day,branches,common,stamp};
}

// Neutral planning-only comparison. No GCL history, consent, or result is read.
// Only expose the single relevant exact fork once tomorrow's quỹ giờ is declared.
export function compareTomorrow(s,b){
 if(b.solution.truncated||s.timer||b.protectedId||!b.p.declared||b.p.rest||b.p.unknown||b.options.length!==2)return null;
 const plans=b.options;
 if(plans.some(o=>new Set(o.blocks.map(b=>b.id)).size!==o.blocks.length))return null;
 const common=plans[0].omitted.filter(z=>plans[1].omitted.some(y=>y.id===z.id&&y.uncovered===z.uncovered));
 const delta=plans.map(o=>o.omitted.filter(z=>!common.some(y=>y.id===z.id)));
 if(delta.some(a=>a.length!==1||!whole(a[0])||!a[0].remaining||a[0].actualUnknown||a[0].override||a[0].split||a[0].blockedBy))return null;
 const day=shiftDay(b.day,1),tom=snapshotPlan(s,day,b.at);
 if(!tom.declared||tom.rest||tom.unknown)return null;
 const relevant=delta.some(a=>{const t=task(s,a[0].id);return t&&validDay(t.due)&&maxDay(s,t)>=day&&t.period==='once'&&modeOf(t)==='check'&&t.start===b.day;});
 if(!relevant)return null;
 const branches=plans.map((o,i)=>({plan:o,lost:delta[i][0],forecast:forecast(s,b,o,delta[i][0],day)}));
 // No empty advisory if neither branch can give a meaningful calculation.
 if(!branches.some(({forecast:f})=>['fits','trade','no-slot'].includes(f.kind)||f.baseStatus==='overload'))return null;
 const stamp=JSON.stringify(['explicit-calendar',s.restoreEpoch??'',b.stamp,b.p.elapsedBefore,day,tom.stamp,branches.map(({plan,forecast})=>[key(plan.blocks),forecast])]);
 return {day,branches,common,stamp};
}
