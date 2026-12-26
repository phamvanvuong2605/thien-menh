// Giáp Cốt Lục: explicit, narrow factual record of a Thủ Xả choice.
// No content/title/diary copy, no causal inference, no reward or auto scheduling.
import {today,validDay,safeId,modeOf,current} from './tasks.js';
const exact=(n,a,b)=>Number.isSafeInteger(n)&&n>=a&&n<=b;
const task=(s,id)=>s.tasks.find(t=>t.id===id);
const goalOK=t=>Boolean(t?.creditSteps);
const childOK=(t,goal)=>Boolean(t&&t.goal===goal&&t.period==='once'&&modeOf(t)==='check'&&!t.creditSteps&&validDay(t.due));
const grant=(s,id)=>s.grants[id+':all']?.type==='task'?s.grants[id+':all']:null;
const taskSig=t=>JSON.stringify([t?.goal,t?.period,t?.mode,t?.start,t?.due,t?.dueTime,t?.minutes,t?.target,t?.flow,t?.contribution]);
// A scheduling-only move may change start; the original decision and due day
// remain intact. All other task changes retire the comparison.
const moveOnly=(e,t)=>{try{const before=JSON.parse(e.childSig),after=JSON.parse(taskSig(t));return Array.isArray(before)&&before.length===after.length&&before.every((v,i)=>i===3||JSON.stringify(v)===JSON.stringify(after[i]));}catch{return false;}};
const retirement=new Set(['undone','revised','completion-undone']);
const retire=(e,why)=>{if(e.retired===why)return false;e.retired=why;delete e.outcome;return true;};
const plainSlots=bs=>bs.map(({id,start,end})=>({id,start,end}));
const slotsOK=bs=>Array.isArray(bs)&&bs.length>0&&bs.length<=144&&bs.every(b=>b&&safeId(b.id)&&exact(b.start,0,1439)&&exact(b.end,b.start+1,1440));
const stateOK=s=>!!(s.profile&&s.giapCotLuc&&s.giapCotLuc.epoch===(s.restoreEpoch??'')&&goalOK(task(s,s.giapCotLuc.goal)));
export function validGiapCotLuc(s){
 const x=s.giapCotLuc;if(x===undefined)return true;
 return Boolean(stateOK(s)&&safeId(x.goal)&&safeId(x.consentId)&&typeof x.epoch==='string'&&x.epoch.length<=80&&(x.demo===undefined||x.demo===true)&&Array.isArray(x.events)&&x.events.length<=60&&new Set(x.events.map(e=>e.child)).size===x.events.length&&x.events.every(e=>
  e&&safeId(e.id)&&e.epoch===x.epoch&&e.consentId===x.consentId&&e.goal===x.goal&&safeId(e.child)&&validDay(e.day)&&validDay(e.due)&&e.due>=e.day&&typeof e.childSig==='string'&&e.childSig.length<=1200&&
  slotsOK(e.chosen)&&slotsOK(e.alternative)&&!e.chosen.some(b=>b.id===e.child)&&e.alternative.some(b=>b.id===e.child)&&typeof e.chosenStamp==='string'&&e.chosenStamp.length<=10000&&typeof e.alternativeStamp==='string'&&e.alternativeStamp.length<=10000&&
  (e.retired===undefined||retirement.has(e.retired)&&e.outcome===undefined)&&
  (e.outcome===undefined||e.outcome?.source===e.child+':all'&&validDay(e.outcome.day)&&e.outcome.day>=e.day)));
}
export const gclActions=new Set(['gcl-opt-in','gcl-forget']);
export function gclGoalChoices(s,d){return s.tasks.filter(t=>goalOK(t)&&!current(s,t,d));}
export function applyGcl(s,a,d){
 if(a.type==='gcl-opt-in'){
  if(a.consent!=='yes'||s.giapCotLuc||!gclGoalChoices(s,d).some(t=>t.id===a.goal))throw Error('Chọn một mục tiêu đang mở và xác nhận quyền lưu dấu trước.');
  s.giapCotLuc={epoch:s.restoreEpoch??'',consentId:crypto.randomUUID(),goal:a.goal,events:[]};return 'Đã bật Dấu vết lựa chọn cho mục tiêu bạn tự chọn.';
 }
 if(a.type==='gcl-forget'){delete s.giapCotLuc;return 'Đã rút quyền và xóa dấu lựa chọn. Công việc, lịch và giờ công giữ nguyên.';}
 throw Error('Thao tác Giáp Cốt Lục không hợp lệ.');
}
function relevant(e,id){return id===e.child||id===e.goal||e.chosen.some(b=>b.id===id)||e.alternative.some(b=>b.id===id);}
// A later-day reservation is not a cancellation of the original choice: it can
// be the very way the user salvages the omitted work. Same-day revisions can
// supersede that choice; other changes retire uncertain evidence conservatively.
export function gclPlanChanged(s,a){
 const x=s.giapCotLuc;if(!x)return false;
 const ids=[a.id,...(Array.isArray(a.proposals)?a.proposals:[]).map(b=>b.id),...(Array.isArray(a.blocks)?a.blocks:[]).map(b=>b.id),a.block?.id].filter(Boolean);
 let changed=false;
 for(const e of x.events){
  if(e.retired||e.outcome)continue;
  const scheduledLater=a.day>e.day&&['cm-block','cm-unblock','cm-apply'].includes(a.type);
  if(a.day===e.day||ids.includes(e.child)&&!scheduledLater)changed=retire(e,'revised')||changed;
 }
 return changed;
}
export function gclUndoPlan(s,day,blocks=[]){
 const x=s.giapCotLuc;if(!x)return false;
 let changed=false;
 const same=(a,b)=>a.id===b.id&&a.start===b.start&&a.end===b.end;
 for(const e of x.events){
  if(e.day!==day)continue;
  // An undo applies to the actual matching choice receipt, not unrelated
  // observations on the same date. Other retired evidence stays retired.
  if(e.chosen.length===blocks.length&&e.chosen.every(b=>blocks.some(x=>same(x,b))))changed=retire(e,'undone')||changed;
 }
 return changed;
}
export function gclTaskChanged(s,id,type){
 const x=s.giapCotLuc;if(!x)return;
 if(id===x.goal){delete s.giapCotLuc;return;}
 if(type==='delete'){x.events=x.events.filter(e=>!relevant(e,id));return;}
 for(const e of x.events){
  if(e.retired)continue;
  if(id===e.child){
   const t=task(s,id);
   if(type==='plan-move'&&!e.outcome&&childOK(t,x.goal)&&moveOnly(e,t)){e.childSig=taskSig(t);continue;}
   retire(e,type==='undo'?'completion-undone':'revised');
  }else if(!e.outcome&&relevant(e,id)&&type!=='undo')retire(e,'revised');
 }
}
export function gclPrune(s,{close=false}={}){
 const x=s.giapCotLuc;if(!x)return false;
 if(!stateOK(s)){delete s.giapCotLuc;return true;}
 let changed=false;
 x.events=x.events.filter(e=>{
  const t=task(s,e.child),g=grant(s,e.child);
  if(!t){changed=true;return false;}
  if(e.retired)return true;
  if(!childOK(t,x.goal)||taskSig(t)!==e.childSig){changed=retire(e,'revised')||changed;return true;}
  if(e.outcome){if(g?.day!==e.outcome.day)changed=retire(e,'completion-undone')||changed;return true;}
  // Only a successful native completion may create the outcome. The view
  // never retroactively invents closure from an unbound or replaced source.
  if(g){if(!close||!validDay(g.day)||g.day<e.day){changed=retire(e,'revised')||changed;return true;}e.outcome={source:e.child+':all',day:g.day};changed=true;}
  return true;
 });
 return changed;
}
// Called exactly once, after a successful native bhn-apply transaction, with
// the exact chosen plan and an independently recomputed unprotected board.
// A decision that omitted multiple watched children is ambiguous; abstain.
export function recordGclDecision(before,after,live,offered,unprotected){
 if(!stateOK(before)||!stateOK(after)||!validGiapCotLuc(before)||!validGiapCotLuc(after)||before.giapCotLuc.consentId!==after.giapCotLuc.consentId)return false;
 const x=after.giapCotLuc;
 if(live.solution.truncated||unprotected.solution.truncated||!slotsOK(offered.blocks)||live.stamp.length>10000||unprotected.stamp.length>10000)return false;
 const matches=[];
 for(const o of offered.omitted){
  const t=task(before,o.id);
  if(!childOK(t,x.goal)||t.due<live.day||grant(before,t.id)||offered.blocks.some(b=>b.id===t.id)||x.events.some(e=>e.child===t.id&&e.outcome))continue;
  // No evidence of a deliberate loss if the child had another future slot already.
  if(Object.entries(before.chapMenh?.days??{}).some(([day,row])=>day>=live.day&&row.blocks.some(b=>b.id===t.id)))continue;
  const alt=unprotected.options.find(p=>p.blocks.some(b=>b.id===t.id)&&!p.omitted.some(z=>z.id===t.id));
  if(alt&&slotsOK(alt.blocks))matches.push({t,alt});
 }
 if(matches.length!==1)return false;
 const {t,alt}=matches[0];
 if(x.events.length>=60&&!x.events.some(e=>e.child===t.id))return false;
 // Only one active observation per one-time child, so one completion cannot
 // be counted twice in distinct decisions. A later apply supersedes pending.
 x.events=x.events.filter(e=>e.child!==t.id);
 x.events.push({id:crypto.randomUUID(),epoch:x.epoch,consentId:x.consentId,day:live.day,goal:x.goal,child:t.id,due:t.due,childSig:taskSig(t),
  chosen:plainSlots(offered.blocks),alternative:plainSlots(alt.blocks),chosenStamp:live.stamp,alternativeStamp:unprotected.stamp});
 return true;
}
export function gclView(s,d){
 if(!stateOK(s))return {visible:false,observations:[],unknown:0};
 const x=s.giapCotLuc;
 // Read exact current native source, never infer anything from absence of a grant.
 const verified=x.events.filter(e=>!e.retired&&childOK(task(s,e.child),x.goal)&&taskSig(task(s,e.child))===e.childSig&&e.outcome&&grant(s,e.child)?.day===e.outcome.day);
 const unresolved=x.events.filter(e=>!e.retired&&childOK(task(s,e.child),x.goal)&&taskSig(task(s,e.child))===e.childSig&&!e.outcome&&!grant(s,e.child));
 const late=verified.filter(e=>e.outcome.day>e.due).length,same=verified.filter(e=>e.outcome.day===e.due).length,early=verified.length-late-same;
 return {visible:verified.length>=3&&late>=2,observations:verified,late,same,early,unknown:unresolved.length,unresolved,retired:x.events.filter(e=>e.retired)};
}
