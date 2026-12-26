// Chấp Mệnh: optional reservations, NOT another copy of the tasks.
// All intervals are half-open [start,end) in local wall-clock minutes.
// A null availability is *unknown*; [] means the user has no time that day.
// Neither a reservation nor an estimate grants progress. No diary/note reads.
import {cycle,dayDate,isRest,modeOf,mondayOf,progressOf,safeId,shiftDay,today,validDay,validDueTime} from './tasks.js';
import {dayPlan} from './tu-than-planning.js';
import {civilFocus} from './focus-civil.js';
import {decisionWindow} from './decision-window.js';

const templateActions=new Set(['cm-template-save','cm-template-apply','cm-template-clear']);
export const planActions=new Set(['cm-windows','cm-block','cm-unblock','cm-yield-tail','cm-release-focus-tail','cm-tx-release-tail','cm-remaining','cm-apply','cm-adjust-day','cm-decision-window',...templateActions]);
const record=x=>x!==null&&typeof x==='object'&&Object.getPrototypeOf(x)===Object.prototype;
const shape=(x,...keys)=>record(x)&&Object.keys(x).length===keys.length&&keys.every(k=>Object.hasOwn(x,k));
const int=(n,a,b)=>Number.isSafeInteger(n)&&n>=a&&n<=b;
const list=(xs,max)=>Array.isArray(xs)&&xs.length<=max&&Object.keys(xs).length===xs.length;
const span=x=>int(x.start,0,1439)&&int(x.end,x.start+1,1440);
const windowOK=x=>shape(x,'start','end')&&span(x);
const blockOK=x=>shape(x,'id','start','end')&&safeId(x.id)&&span(x);
const ordered=(xs,ok)=>xs.every((x,i)=>ok(x)&&(!i||xs[i-1].end<=x.start));
const unique=xs=>new Set(xs.map(x=>x.id)).size===xs.length;
const inside=(windows,b)=>windows?.some(w=>w.start<=b.start&&b.end<=w.end);
const length=x=>x.end-x.start;
// An exact deadline comes only from the validated field, never task prose.
const clockMinute=t=>Number(t.slice(0,2))*60+Number(t.slice(3));
const sum=(xs,f)=>xs.reduce((n,x)=>n+f(x),0);
const order=(a,b)=>a.start-b.start;
const blank=()=>({windows:null,blocks:[],remaining:[]});
const validWindows=windows=>windows===null||list(windows,24)&&ordered(windows,windowOK);
function validRow(r){
  if(!shape(r,'windows','blocks','remaining')&&!shape(r,'windows','blocks','remaining','yielded'))return false;
  const {windows,blocks,remaining,yielded}=r;
  if(Object.hasOwn(r,'yielded')&&(!list(yielded,144)||!yielded.length||!yielded.every(b=>
    shape(b,'id','start','end','from')&&safeId(b.id)&&span(b)&&int(b.from,b.start,b.end-1))))return false;
  return validWindows(windows)&&
    list(blocks,144)&&ordered(blocks,blockOK)&&blocks.every(b=>inside(windows,b))&&
    list(remaining,300)&&remaining.every(x=>shape(x,'id','minutes','base')&&safeId(x.id)&&
      int(x.minutes,1,1440)&&int(x.base,0,1e9))&&unique(remaining);
}
// Historical reservations remain valid after deletion or rescheduling.
// A stale reservation is visible, occupies its slot, and never auto-migrates.
export function validPlan(s){
  const p=s.chapMenh;
  if(p===undefined)return true;
  if((!shape(p,'v','days')&&!shape(p,'v','days','weekTemplate'))||p.v!==1||!record(p.days))return false;
  if(Object.hasOwn(p,'weekTemplate')&&(!list(p.weekTemplate,7)||p.weekTemplate.length!==7||
    !p.weekTemplate.every(validWindows)||!p.weekTemplate.some(w=>w!==null)))return false;
  const keys=Object.keys(p.days);
  return keys.length<=3660&&keys.every(day=>validDay(day)&&validRow(p.days[day]));
}
function sortedWindows(xs){
  if(xs===null)return null;
  if(!list(xs,24)||!xs.every(windowOK))throw Error('Chọn tối đa 24 khoảng trong ngày, giờ kết thúc sau giờ bắt đầu.');
  const result=[];
  for(const w of [...xs].sort(order)){
    const prior=result.at(-1);
    if(prior?.end>w.start)throw Error('Các khoảng rảnh đang trùng nhau.');
    if(prior?.end===w.start)prior.end=w.end;
    else result.push({...w});
  }
  return result;
}

const incompatible=(blocks,windows)=>blocks.filter(b=>!inside(windows,b));
// UI can show an exact consequence preview; approval is verified anew at commit.
export function windowConflicts(snapshot,windows){
  return incompatible(snapshot.blocks,sortedWindows(windows)).map(b=>({...b}));
}
const slotKey=b=>b.id+':'+b.start;

// The civil-day report uses completion date. To estimate a linked task,
// charge the occurrence chosen at start, even if confirmed after midnight.
function indexOfPlan(s){
  const tasks=new Map(s.tasks.map(t=>[t.id,t]));
  const parentIds=new Set(s.tasks.map(t=>t.goal).filter(Boolean));
  const civil=new Map(),cycles=new Map(),prereq=new Map(),fallback=new Map();
  function enter(map,key,sec){
    const row=map.get(key)??{seconds:0,unknown:0};
    if(sec===undefined)row.unknown++;
    else row.seconds+=sec;
    map.set(key,row);
  }
  for(const g of Object.values(s.grants)){
    if(g.type!=='focus')continue;
    const sec=g.seconds??(Number.isSafeInteger(g.minutes)?g.minutes*60:undefined);
    for(const {day,seconds} of civilFocus(g))enter(civil,day,seconds??undefined);
    if(g.civil===undefined&&sec!==undefined)fallback.set(g.day,(fallback.get(g.day)??0)+1);
    const t=tasks.get(g.task);
    if(t)enter(cycles,t.id+':'+cycle(t,dayDate(g.linkedDay??g.day)),sec);
  }
  for(const edge of s.vdFlow??[]){
    if(s.grants[edge.before+':all']?.type!=='task')prereq.set(edge.after,edge.before);
  }
  return {parentIds,civil,cycles,prereq,fallback};
}
function gaps(windows,blocks,earliest){
  const free=[];
  for(const w of windows){
    let p=Math.max(earliest,w.start);
    for(const b of blocks){
      if(b.start>=w.end)break;
      if(b.end<=p)continue;
      if(p<b.start)free.push({start:p,end:b.start});
      p=b.end;
    }
    if(p<w.end)free.push({start:p,end:w.end});
  }
  return free;
}

// Try ordinary chronological placement first. If it stranded an eligible
// task, compare two alternative packs against the same immutable free slots.
// The first different *admission* in deadline/priority order wins. A bigger
// total or more small jobs can never displace a higher-ranked admission.
// This is a bounded heuristic, not a proof that every possible packing failed.
function propose(items,free,limit,day,cutoffs,protect){
  const queue=items.filter(t=>!t.block&&!t.blockedBy&&t.remaining&&!(t.dueTime&&(t.deadlinePassed||t.due<day))&&
    !(t.due&&t.due<day&&t.period!=='once'));
  if(!queue.length||!free.length||limit<=0)return [];
  if(protect){const i=queue.findIndex(t=>t.id===protect);if(i>0)queue.unshift(queue.splice(i,1)[0]);}
  function pack(order,tight){
    const gaps=free.map(x=>({...x})),result=new Map();
    for(const t of order){
      if(result.size===limit)break;
      let slot,bestLength=Infinity;
      const cutoff=Math.min(t.deadlineMinute??1440,cutoffs.get(t.id)??1440);
      for(const g of gaps){
        const usable=Math.min(g.end,cutoff)-g.start;
        if(usable<t.remaining)continue;
        if(usable<bestLength){slot=g;bestLength=usable;}
        if(!tight||bestLength===t.remaining)break;
      }
      if(!slot)continue;
      result.set(t.id,{id:t.id,start:slot.start,end:slot.start+t.remaining});
      slot.start+=t.remaining;
    }
    return result;
  }
  let best=pack(queue,false);
  const compare=other=>{
    const diff=queue.find(t=>other.has(t.id)!==best.has(t.id));
    if(diff&&other.has(diff.id))best=other;
  };
  if(best.size<queue.length&&free.length>1){
    compare(pack(queue,true));
    if(best.size<queue.length)compare(pack([...queue].sort((a,b)=>b.remaining-a.remaining),true));
  }
  for(const t of queue)t.proposal=best.get(t.id)??null;
  return [...best.values()].sort(order);
}

// Short opaque revision for accidental stale-form detection, not a security
// token. Recompute admissible actions on every write; do not trust preview UI.
function revision(fields){
  const text=JSON.stringify(fields);
  let a=2166136261,b=5381;
  for(let i=0;i<text.length;i++){
    const n=text.charCodeAt(i);
    a=Math.imul(a^n,16777619); b=Math.imul(b,33)^n;
  }
  return (a>>>0).toString(16).padStart(8,'0')+(b>>>0).toString(16).padStart(8,'0');
}
function snapshot(s,day,d,index,protect){
  const now=today(d),date=dayDate(day);
  const nowMinute=d.getHours()*60+d.getMinutes();
  const elapsedBefore=day<now?1440:day>now?0:nowMinute+
    Number(Boolean(d.getSeconds()||d.getMilliseconds()));
  const row=s.chapMenh?.days[day]??blank();
  const declared=row.windows!==null;
  const windows=(row.windows??[]).map(w=>({...w})),blocks=row.blocks.map(b=>({...b}));
  const free=gaps(windows,blocks,elapsedBefore);
  const left=(b,cutoff=1440)=>Math.max(0,Math.min(b.end,cutoff)-Math.max(elapsedBefore,b.start));
  const totalLeft=declared?sum(windows,left):null;
  const capacity=declared?sum(windows,length):null;
  const freeMinutes=declared?sum(free,length):null;
  const largest=declared?Math.max(0,...free.map(length)):null;
  const civil=index.civil.get(day)??{seconds:0,unknown:0};
  const {open,done,rest}=dayPlan(s,day,d);
  const byId=new Map();
  for(const b of blocks){
    if(!byId.has(b.id))byId.set(b.id,[]);
    byId.get(b.id).push(b);
  }
  const overrides=new Map(row.remaining.map(r=>[r.id,r]));
  // Aggregate goals are deadlines, not another copy of their children's work.
  const items=[];
  for(const t of open){
    if(t.creditSteps||index.parentIds.has(t.id))continue;
    const id=t.id, slots=byId.get(id)??[], override=overrides.get(id);
    const due=t.due||'',dueTime=t.period==='once'&&validDay(due)&&validDueTime(t.dueTime)?t.dueTime:'';
    const exact=dueTime?clockMinute(dueTime):null;
    const deadlineMinute=day===due?exact:null;
    const deadlinePassed=Boolean(due&&(due<now||due===now&&exact!==null&&nowMinute>=exact));
    const cutoff=exact!==null&&due<day?0:deadlineMinute??1440;
    const lateReservations=exact!==null?slots.filter(b=>b.end>cutoff):[];
    const beforeDeadline=declared&&exact!==null&&due<=day?free.map(b=>left(b,cutoff)):null;
    const {seconds=0,unknown=0}=index.cycles.get(id+':'+cycle(t,date))??{};
    const progress=progressOf(s,t,date),mode=modeOf(t);
    const estimate=mode==='minutes'?t.target:(t.minutes||0);
    // Minute tasks already receive credited focus in progressOf: never subtract twice.
    // Re-estimating 20 min after 35 min spent means 20 STILL LEFT, not -15.
    const raw=override ? override.minutes-Math.max(0,seconds-override.base)/60 :
      mode==='minutes' ? t.target-progress : !unknown ? estimate-seconds/60 : null;
    const remaining=raw>0?Math.ceil(raw):null;
    const overrun=Boolean((override||estimate)&&raw!==null&&raw<=0);
    items.push({id,title:t.title,priority:t.priority,due,dueTime,deadlineMinute,deadlinePassed,lateReservations,
      freeBeforeDeadline:beforeDeadline?sum(beforeDeadline,x=>x):null,
      largestBeforeDeadline:beforeDeadline?Math.max(0,...beforeDeadline):null,start:t.start||'',goal:t.goal||'',
      mode,period:t.period,target:t.target,progress,estimate,seconds,actual:Math.floor(seconds/60),
      actualUnknown:unknown,remaining,overrun,override:Boolean(override),blockedBy:index.prereq.get(id)??null,
      block:slots[0]??null,blocks:slots,reserved:sum(slots,b=>left(b,cutoff)),proposal:null});
  }
  const ids=new Set(items.map(t=>t.id));
  const staleBlocks=blocks.filter(b=>!ids.has(b.id));
  const minutes=sum(items,t=>t.remaining??0),unknown=items.filter(t=>t.remaining===null).length;
  // Booked time belongs only to its own task. Idle surplus in a long
  // reservation is not transferable to other tasks without explicit release.
  const missingBlockMinutes=sum(items,t=>Math.max(0,(t.remaining??0)-t.reserved));
  const shortage=declared?Math.max(0,missingBlockMinutes-freeMinutes):null;
  const timer=day===now?s.timer:null;
  const stamp=revision([s.restoreEpoch??'',now,day,row,rest,items.map(({reserved,freeBeforeDeadline,largestBeforeDeadline,deadlinePassed,...stable})=>stable),civil,
    timer&&[timer.id,timer.phase,timer.status,timer.linked?.id]]);
  // A preview never moves existing work or splits a job.
  const cutoffs=new Map();
  for(const t of items){
    // An explicit reservation for a later step must not cause us to propose
    // its unmet prerequisite *after* that reservation. Earlier slots stay intact.
    const held=t.blocks.find(b=>left(b)>0);
    if(!held)continue;
    for(let id=t.blockedBy;id;id=index.prereq.get(id)){
      if((cutoffs.get(id)??1440)<=held.start)break;
      cutoffs.set(id,held.start);
    }
  }
  const proposals=rest||timer?[]:propose(items,free,144-blocks.length,day,cutoffs,protect);
  const completedToday=new Set(done.filter(t=>t.period==='once'&&modeOf(t)==='check').map(t=>t.id));
  const yielding=day!==now||rest?[]:blocks.filter(b=>completedToday.has(b.id)&&b.id!==timer?.linked?.id&&b.end>elapsedBefore)
    .map(b=>({...b,from:Math.max(b.start,elapsedBefore)}));
  const yielded=(row.yielded??[]).map(b=>({...b}));
  return {day,stamp,declared,windows,blocks,staleBlocks,rest,elapsedBefore,capacity,totalLeft,free,yielded,yielding,
    freeMinutes,largest,minutes,unknown,shortage,missingBlockMinutes,unassigned:items.filter(t=>!t.block).length,
    actual:Math.floor(civil.seconds/60),actualSeconds:civil.seconds,actualUnknown:civil.unknown,actualFallback:index.fallback.get(day)??0,
    planned:sum(blocks,length),items,proposals};
}
function checkDate(day,d){
  if(!validDay(day)||!(d instanceof Date)||!Number.isFinite(+d))throw Error('Ngày lập lịch không hợp lệ.');
}
export function snapshotPlan(s,day,d=new Date()){
  checkDate(day,d);
  return snapshot(s,day,d,indexOfPlan(s));
}
// A proposed commitment remembers the clock used to create it. Reserve two
// minutes to consider the offer when doing so does not strand any admitted job.
export function commitmentPreview(s,day,d=new Date(),protect){
  checkDate(day,d);
  const index=indexOfPlan(s),current=snapshot(s,day,d,index,protect);
  if(day!==today(d)||!current.proposals.length)return current;
  const bufferedAt=new Date(+d+120000);
  if(today(bufferedAt)!==day)return current;
  const buffered=snapshot(s,day,bufferedAt,index,protect),ids=new Set(buffered.proposals.map(b=>b.id));
  return buffered.proposals.length===current.proposals.length&&current.proposals.every(b=>ids.has(b.id))
    ? {...current,proposals:buffered.proposals,reviewBuffer:2}:current;
}
// An explicit alternative only when the ordinary draft leaves a named
// priority without a slot. Never touch accepted bookings, and never trade a
// due-today proposal for it. A refusal is not a proof of global infeasibility.
export function protectDraft(s,day,d,id,base=commitmentPreview(s,day,d)){
  const task=base.items.find(t=>t.id===id);
  if(!task||task.block||!task.remaining||task.blockedBy||task.deadlinePassed||
      (task.priority!=='Cao'&&!task.goal)||base.proposals.some(b=>b.id===id))return null;
  const plan=commitmentPreview(s,day,d,id);
  if(!plan.proposals.some(b=>b.id===id))return null;
  const diff=base.proposals.flatMap(b=>{
    const newBlock=plan.proposals.find(x=>x.id===b.id);
    const t=base.items.find(x=>x.id===b.id);
    return newBlock?.start===b.start&&newBlock?.end===b.end?[]:[{before:b,after:newBlock,t}];
  });
  if(diff.some(x=>!x.after&&x.t?.due&&x.t.due<=day))return null;
  return {...plan,trade:diff,protectedId:id};
}
export function periodPlan(s,day,period,d=new Date()){
  checkDate(day,d);
  if(!['week','month'].includes(period))throw Error('Chọn lịch tuần hoặc tháng.');
  const first=period==='week'?mondayOf(dayDate(day)):day.slice(0,8)+'01';
  const index=indexOfPlan(s),days=[];
  for(let i=0;i<(period==='week'?7:31);i++){
    const key=shiftDay(first,i);
    if(period==='month'&&key.slice(0,7)!==day.slice(0,7))break;
    if(validDay(key))days.push(snapshot(s,key,d,index));
  }
  const declaredDays=days.filter(x=>x.declared).length;
  const actualSeconds=sum(days,x=>x.actualSeconds);
  return {days,declaredDays,capacity:declaredDays?sum(days,x=>x.capacity??0):null,
    actual:Math.floor(actualSeconds/60),actualSeconds,actualUnknown:sum(days,x=>x.actualUnknown),actualFallback:sum(days,x=>x.actualFallback),
    planned:sum(days,x=>x.planned)};
}
const stale=()=>{throw Error('Lịch hoặc công việc đã đổi. Hãy mở lại kế hoạch để xác nhận.');};
const copyWindows=windows=>windows===null?null:windows.map(w=>({...w}));
// Reusable preferences are inert: only this explicit transaction materializes
// them into day availability. They never make or alter a work reservation.
export function weekHours(s,day,d=new Date()){
  checkDate(day,d);
  const first=mondayOf(dayDate(day)),now=today(d),plan=s.chapMenh;
  const rows=Array.from({length:7},(_,index)=>{
    const day=shiftDay(first,index);
    if(!validDay(day))throw Error('Tuần nằm ngoài khoảng ngày hỗ trợ.');
    const source=copyWindows(plan?.days[day]?.windows??null);
    const saved=copyWindows(plan?.weekTemplate?.[index]??null);
    const reason=day<now?'past':isRest(s,day)?'rest':source!==null?'declared':saved===null?'unset':'';
    return {day,source,saved,reason};
  });
  return {rows,sourceCount:rows.filter(r=>r.source!==null).length,savedCount:rows.filter(r=>r.saved!==null).length,
    eligibleCount:rows.filter(r=>!r.reason).length,stamp:revision([s.restoreEpoch??'',first,now,rows])};
}
function savePlan(s,days,weekTemplate){
  const plan={v:1,days,...(weekTemplate?{weekTemplate}:{})};
  if(!validPlan({chapMenh:plan}))throw Error('Không lưu được lịch. Kiểm tra số ngày, giờ và dự toán.');
  if(weekTemplate||Object.keys(days).length)s.chapMenh=plan;
  else delete s.chapMenh;
}
function applyTemplate(s,a,d){
  const w=weekHours(s,a.day,d);
  if(w.stamp!==a.stamp)stale();
  const old=s.chapMenh,days={...old?.days};
  if(a.type==='cm-template-save'){
    if(!w.sourceCount)throw Error('Tuần này chưa có ngày nào đặt giờ rảnh để lưu mẫu.');
    const template=w.rows.map(r=>r.source);
    if(JSON.stringify(template)===JSON.stringify(old?.weekTemplate))return null;
    savePlan(s,days,template);
    return 'Đã lưu mẫu giờ tuần. Lịch và giờ rảnh đang dùng không đổi.';
  }
  if(a.type==='cm-template-clear'){
    if(!old?.weekTemplate)return null;
    savePlan(s,days,null);
    return 'Đã bỏ mẫu. Các ngày đã đặt giờ rảnh vẫn giữ nguyên.';
  }
  const targets=w.rows.filter(r=>!r.reason);
  if(!targets.length)return null;
  for(const {day,saved} of targets){
    days[day]={...(days[day]??blank()),windows:saved};
  }
  savePlan(s,days,old.weekTemplate);
  return 'Đã áp mẫu giờ cho '+targets.length+' ngày chưa đặt. Không xếp hoặc dời việc.';
}

const match=(a,b)=>a.id===b.id&&a.start===b.start&&a.end===b.end;
// Existing v1 one-block saves retain their exact shape. Non-overlap ensures
// (id,start) identifies a slot, even after a user adds a second slot by hand.
function selectBlock(blocks,id,start){
  if(start!==undefined){
    if(!int(start,0,1439))throw Error('Giờ bắt đầu không hợp lệ.');
    const target=blocks.find(b=>b.id===id&&b.start===start);
    if(!target)stale();
    return target;
  }
  const same=blocks.filter(b=>b.id===id);
  if(same.length>1)throw Error('Việc có nhiều khung giờ. Chọn đúng khung cần đổi.');
  return same[0];
}
// Availability is explicit; this repair only touches bookings the interruption
// actually crosses. Search small sets of intact work intervals, never split them.
function repairMany(p,impacted,windows,fixed,optional=null){
  const jobs=impacted.map(original=>({original,task:p.items.find(t=>t.id===original.id)}));
  const stop=reason=>({reason,options:[]});
  if(jobs.length>5)return stop('Có hơn 5 khung bị ảnh hưởng. Sổ chưa thể điều chỉnh cùng lúc mà giữ đúng các ràng buộc.');
  if(jobs.some(({original,task})=>original.start<p.elapsedBefore||!task||task.deadlinePassed||
    task.dueTime&&task.due<p.day||task.blockedBy||p.items.some(t=>t.blockedBy===task.id)))
    return stop('Có khung đã bắt đầu, đã quá hạn hoặc có việc phụ thuộc. Sổ chưa đề xuất dời những khung này.');
  const spaces=gaps(windows,fixed,p.elapsedBefore);
  const rank=Object.freeze({'Cao':0,'Vừa':1,'Thấp':2});
  const priorities=[...jobs].sort((a,b)=>(a.task.deadlineMinute??1440)-(b.task.deadlineMinute??1440)||
    (rank[a.task.priority]??1)-(rank[b.task.priority]??1)||order(a.original,b.original));
  let budget=16000,exhausted=false;
  const complex=()=>stop('Lịch này có quá nhiều cách sắp xếp để so an toàn. Chưa đổi lịch.');
  function pack(selected){
    // A packing can be left-compacted in each gap. Enumerating the order
    // and the gap for each interval finds any full fit in this bounded set.
    const free=spaces.map(x=>({...x})),placed=new Map(),failed=new Set();
    function fill(rest){
      if(--budget<0){exhausted=true;return false;}
      if(!rest.length)return true;
      const key=JSON.stringify([rest.map(x=>x.original.start),free.map(x=>x.start)]);
      if(failed.has(key))return false;
      for(const j of rest){
        const n=length(j.original),cut=j.task.deadlineMinute??1440;
        for(const w of [...free].sort((a,b)=>Math.abs(a.start-j.original.start)-Math.abs(b.start-j.original.start)||order(a,b))){
          const start=w.start,end=start+n;
          if(end>Math.min(w.end,cut))continue;
          w.start=end;placed.set(j,{id:j.original.id,start,end});
          if(fill(rest.filter(x=>x!==j)))return true;
          w.start=start;placed.delete(j);
          if(exhausted)return false;
        }
      }
      failed.add(key);return false;
    }
    // The day is at most 1,440 minutes; reject obviously over-capacity masks early.
    if(sum(selected,j=>length(j.original))>sum(spaces,length)||!fill(selected))return null;
    return jobs.map(j=>({original:j.original,title:j.task.title,block:placed.get(j)??null}));
  }
  const full=pack(priorities);
  if(exhausted)return complex();
  if(full)return {options:[{kind:'keep-all',changes:full}],windows,fixed,impacted:jobs,optional};
  if(optional)return stop('Ngay cả khi đổi thêm khung bạn chọn, không đủ chỗ để giữ nguyên số phút của mọi khung. Chưa đổi lịch.');
  const results=[];
  for(const preferred of priorities){
    const rest=priorities.filter(j=>j!==preferred);
    // Changing the first omitted item in priority order is a concrete tradeoff.
    // A slot with an explicit same-day deadline must never be left out silently.
    for(let mask=(1<<rest.length)-1;mask>=0;mask--){
      const selected=[preferred,...rest.filter((_,i)=>mask&(1<<(rest.length-i-1)))];
      if(jobs.some(j=>j.task.due===p.day&&!selected.includes(j)))continue;
      const changes=pack(selected);
      if(exhausted)return complex();
      if(!changes)continue;
      if(!results.some(o=>o.changes.every((x,i)=>Boolean(x.block)===Boolean(changes[i].block))))
        results.push({kind:'keep-'+preferred.original.start,changes});
      break;
    }
  }
  return results.length?{options:results,windows,fixed,impacted:jobs}
    :stop('Không tìm được cách giữ các khung có hạn và đủ thời lượng trong giờ rảnh còn lại. Lịch chưa thay đổi.');
}
// Scope: one future booking, no unfinished dependency, and one interruption.
export function disruptionOptions(p,from,to,extra=null){
  const unavailable={start:from,end:to};
  const stop=reason=>({reason,options:[]});
  if(p.rest||!p.declared||!span(unavailable)||from<p.elapsedBefore||!inside(p.windows,unavailable))
    return stop('Chọn một khung sắp tới, nằm trọn trong giờ rảnh của ngày này.');
  const impacted=p.blocks.filter(b=>b.start<to&&b.end>from);
  if(!impacted.length)return stop('Không vướng việc đã xếp. Dùng “Sửa giờ rảnh” nếu bạn muốn dành riêng khoảng này.');
  const windows=p.windows.flatMap(w=>w.end<=from||w.start>=to?[w]:
    [{start:w.start,end:from},{start:to,end:w.end}].filter(span));
  if(!validWindows(windows))return stop('Ngày này đã có quá nhiều khoảng rảnh để tách an toàn.');
  if(extra!==null){
    if(!int(extra,0,1439))return stop('Chọn đúng khung có thể đổi.');
    const optional=p.blocks.find(b=>b.start===extra);
    if(!optional||impacted.includes(optional)||optional.start<p.elapsedBefore)
      return stop('Khung chọn thêm không còn phù hợp. Chưa đổi lịch.');
    const movable=[...impacted,optional];
    return repairMany(p,movable,windows,p.blocks.filter(b=>!movable.includes(b)),optional);
  }
  if(impacted.length>1)return repairMany(p,impacted,windows,p.blocks.filter(b=>!impacted.includes(b)));
  const original=impacted[0],task=p.items.find(t=>t.id===original.id);
  if(original.start<p.elapsedBefore||!task||task.deadlinePassed||task.dueTime&&task.due<p.day||task.blockedBy||p.items.some(t=>t.blockedBy===task.id))
    return stop('Khung đang diễn ra, đã qua, hoặc có điều kiện khác. Chưa đề xuất dời tự động.');
  const fixed=p.blocks.filter(b=>b!==original);
  const spaces=gaps(windows,fixed,p.elapsedBefore).map(w=>({...w,end:Math.min(w.end,task.deadlineMinute??1440)})).filter(span);
  const duration=length(original);
  const after=spaces.filter(w=>Math.max(w.start,to)+duration<=w.end).map(w=>Math.max(w.start,to));
  const before=spaces.filter(w=>w.start+duration<=Math.min(w.end,from)).map(w=>Math.min(from,w.end)-duration);
  const full=after[0]??before.at(-1);
  const fragments=[{start:original.start,end:Math.min(from,original.end)},{start:Math.max(to,original.start),end:original.end}]
    .filter(w=>span(w)&&w.end<=(task.deadlineMinute??1440)).sort((a,b)=>length(b)-length(a)||order(a,b));
  // Prefer preserving time in place. If the interruption consumes the whole
  // booking, offer a different, explicitly shorter interval, never progress.
  const partial=fragments[0]??spaces.filter(w=>length(w)<duration).sort((a,b)=>length(b)-length(a)||order(a,b))[0];
  const options=[];
  if(full!==undefined)options.push({kind:'full',block:{id:original.id,start:full,end:full+duration},lost:0});
  if(partial)options.push({kind:'part',block:{id:original.id,start:partial.start,end:partial.end},lost:duration-length(partial)});
  if(!options.length)return stop('Không tìm thấy khung thay thế phù hợp trước hạn. Chưa thay đổi lịch.');
  return {options,original,task,windows,fixed};
}
export function applyPlan(s,a,d=new Date()){
  const {day,id,type}=a;
  checkDate(day,d);
  if(!planActions.has(type)||!validPlan(s))throw Error('Không thể cập nhật lịch.');
  if(templateActions.has(type))return applyTemplate(s,a,d);
  if(day<today(d))throw Error('Không sửa lịch của ngày đã qua.');
  const p=snapshotPlan(s,day,d);
  if(p.stamp!==a.stamp)stale();
  const original=s.chapMenh?.days[day]??blank();
  const row={...original};
  const task=p.items.find(t=>t.id===id);
  let message;
  switch(type){
    case 'cm-windows':{
      row.windows=sortedWindows(a.windows);
      const conflicts=incompatible(row.blocks,row.windows);
      if(a.release===undefined){
        if(conflicts.length)throw Error('Khung mới không chứa hết giờ đã xếp. Hãy xác nhận đúng các khung cần gỡ.');
      }else{
        const rs=a.release;
        if(!list(rs,144)||!rs.every(r=>shape(r,'id','start')&&safeId(r.id)&&int(r.start,0,1439)))
          throw Error('Danh sách khung cần gỡ không hợp lệ.');
        const chosen=new Set(rs.map(slotKey));
        if(chosen.size!==rs.length||chosen.size!==conflicts.length||!conflicts.every(b=>chosen.has(slotKey(b))))stale();
        row.blocks=row.blocks.filter(b=>!chosen.has(slotKey(b)));
      }
      message=row.windows===null?'Đã bỏ khai báo thời gian.':'Đã lưu thời gian rảnh.';
      if(conflicts.length)message+=' Đã gỡ '+conflicts.length+' khung giờ đã xác nhận, giữ nguyên công việc và tiến độ.';
      break;
    }
    case 'cm-unblock':{
      const target=selectBlock(row.blocks,id,a.start);
      if(!target)return null;
      row.blocks=row.blocks.filter(b=>b!==target);
      message='Đã bỏ một khung giờ. Công việc và tiến độ không đổi.';
      break;
    }
    case 'cm-tx-release-tail':{
      // This narrow transaction is only for an exact slot owned by Thủ Xả's saved receipt.
      // Its past whole minutes remain in the plan, while actual seconds remain native grants.
      const owned=s.thuXa?.receipt,target=selectBlock(row.blocks,id,a.start);
      if(a.consent!==true||day!==today(d)||s.timer||!target||target.end!==a.end||target.end<=p.elapsedBefore||
         owned?.day!==day||owned.epoch!==(s.restoreEpoch??'')||!Array.isArray(owned.blocks)||!owned.blocks.some(b=>match(b,target)))
        throw Error('Khung không thuộc phương án Thủ Xả đang chọn hoặc đã đổi. Chưa trả giờ.');
      const minute=d.getHours()*60+d.getMinutes(),from=Math.max(target.start,minute);
      if(from>target.start){
        if((row.yielded??[]).length>=144)throw Error('Ngày đã có quá nhiều lần trả giờ.');
        row.yielded=[...(row.yielded??[]),{...target,from}];
      }
      row.blocks=row.blocks.flatMap(b=>b!==target?[b]:from===target.start?[]:[{...b,end:from}]);
      message='Đã trả phần khung Thủ Xả thuộc tương lai. Giữ giờ thực đã ghi.';
      break;
    }
    case 'cm-release-focus-tail':{
      // Explicitly authorized by Điểm Xoay, only the currently linked task's
      // active reservation. The minute-scale plan preserves all elapsed whole
      // minutes; native focus records preserve actual seconds separately.
      const target=selectBlock(row.blocks,id,a.start),minute=d.getHours()*60+d.getMinutes();
      if(a.consent!==true||day!==today(d)||!target||target.end!==a.end||s.timer?.phase!=='focus'||
         s.timer.linked?.id!==id||target.start>minute||target.end<=minute)
        throw Error('Khung đang làm đã đổi; chưa trả giờ.');
      if((row.yielded??[]).length>=144)throw Error('Ngày đã có quá nhiều lần trả giờ.');
      row.yielded=[...(row.yielded??[]),{...target,from:minute}];
      row.blocks=row.blocks.flatMap(b=>b!==target?[b]:minute===b.start?[]:[{...b,end:minute}]);
      message='Đã trả phần khung còn lại từ phút hiện tại, giữ giờ thực đã ghi.';
      break;
    }
    case 'cm-yield-tail':{
      if(day!==today(d))throw Error('Chỉ trả giờ chưa dùng trong ngày hôm nay.');
      if(!int(a.start,0,1439))throw Error('Chọn đúng khung cần trả.');
      const target=selectBlock(row.blocks,id,a.start);
      const eligible=target&&p.yielding.find(b=>match(b,target));
      if(!eligible||eligible.end!==a.end)throw Error('Khung không còn giờ để trả, việc chưa xong hoặc phiên vẫn đang mở.');
      if(!int(a.from,target.start,target.end-1))throw Error('Hãy xem trước phần giờ muốn trả.');
      // Consent bounds the released interval; time spent considering it can
      // shrink the tail, never extend it or release a minute already begun.
      const from=Math.max(a.from,eligible.from);
      if((row.yielded??[]).length>=144)throw Error('Ngày đã có quá nhiều lần trả giờ; lịch chưa thay đổi.');
      row.yielded=[...(row.yielded??[]),{...target,from}];
      row.blocks=row.blocks.flatMap(b=>b!==target?[b]:from===b.start?[]:[{...b,end:from}]);
      message='Đã trả '+(target.end-from)+' phút về giờ trống. Không tự xếp việc khác.';
      break;
    }
    case 'cm-remaining':
      if(!task)stale();
      if(a.minutes!==null&&!int(a.minutes,1,1440))throw Error('Ước tính thời gian còn lại từ 1 đến 1.440 phút.');
      if(row.remaining.some(r=>r.id===id&&r.minutes===a.minutes&&r.base===task.seconds))return null;
      row.remaining=row.remaining.filter(r=>r.id!==id);
      if(a.minutes!==null)row.remaining.push({id,minutes:a.minutes,base:task.seconds});
      message=a.minutes===null?'Đã dùng lại dự toán ban đầu.':'Đã cập nhật ước tính còn lại trong ngày.';
      break;
    case 'cm-decision-window':{
      if(a.consent!==true)throw Error('Hãy xác nhận bạn có quyền đổi khung này.');
      if(p.day===today(d)&&s.timer)throw Error('Kết thúc phiên đang mở trước khi đổi lịch.');
      if(!safeId(id)||!blockOK(a.old)||!blockOK(a.move)||!blockOK(a.keep)||!int(a.actBy,0,1439))stale();
      const offer=decisionWindow(p,id)?.paths?.find(x=>match(x.old,a.old)&&match(x.move,a.move)&&match(x.keep,a.keep)&&x.actBy===a.actBy);
      if(!offer)throw Error('Phương án cũ không còn hợp lệ. Xem lại giờ có thể đổi trong Sổ.');
      row.blocks=row.blocks.filter(b=>!match(b,offer.old)).concat(offer.move,offer.keep).sort(order);
      if(!validRow(row))stale();
      message='Đã dời một khung và giữ giờ cho việc trước hạn. Các lịch khác giữ nguyên.';
      break;
    }
    case 'cm-adjust-day':{
      if(p.day===today(d)&&s.timer)throw Error('Kết thúc phiên đang mở trước khi đổi lịch.');
      const {options,windows,fixed}=disruptionOptions(p,a.from,a.to,a.extra??null);
      const option=options.find(x=>x.kind===a.kind);
      if(!option)stale();
      row.windows=windows;
      if(option.changes){
        const blocks=option.changes.flatMap(x=>x.block?[x.block]:[]);
        if(!list(a.blocks,5)||a.blocks.length!==blocks.length||
          !a.blocks.every((b,i)=>blockOK(b)&&match(b,blocks[i])))stale();
        row.blocks=[...fixed,...blocks].sort(order);
        const omitted=option.changes.length-blocks.length;
        message='Đã chừa giờ đột xuất và đặt lại '+blocks.length+' khung.'+
          (omitted?' '+omitted+' khung chưa được xếp lại.':'')+' Công việc và tiến độ giữ nguyên.';
      }else{
        if(!a.block||!match(option.block,a.block))stale();
        row.blocks=[...fixed,option.block].sort(order);
        message='Đã chừa giờ đột xuất và đổi đúng một khung. Công việc và tiến độ giữ nguyên.';
      }
      if(!validRow(row))stale();
      break;
    }
    case 'cm-block':{
      if(!task)stale();
      if(p.rest)throw Error('Ngày này đã được dành để nghỉ. Hãy chọn ngày khác.');
      const b={id,start:a.start,end:a.end};
      if(!blockOK(b)||b.start<p.elapsedBefore)throw Error('Chọn giờ chưa qua và kết thúc sau giờ bắt đầu.');
      if(task.dueTime&&(task.due<day||task.deadlineMinute!==null&&b.end>task.deadlineMinute))
        throw Error('Khung giờ phải kết thúc trước hoặc đúng '+task.dueTime+' ngày '+task.due.split('-').reverse().join('/')+
          '. Chọn giờ sớm hơn hoặc sửa hạn của việc.');
      if(!inside(row.windows,b))throw Error('Hãy xếp trong một khoảng rảnh đã khai báo.');
      if(a.append!==undefined&&typeof a.append!=='boolean'||a.append&&a.replaceStart!==undefined)
        throw Error('Chọn thêm một khung mới hoặc đổi một khung hiện có.');
      const target=a.append?undefined:selectBlock(row.blocks,id,a.replaceStart);
      row.blocks=[...row.blocks.filter(x=>x!==target),b].sort(order);
      if(!ordered(row.blocks,blockOK))throw Error('Giờ này đã được dành cho một việc khác.');
      message='Đã xếp giờ cho công việc.';
      break;
    }
    case 'cm-apply':
      if(!list(a.proposals,144)||!a.proposals.every(blockOK)||!unique(a.proposals))stale();
      if(!a.proposals.length)return null;
      let offered=p;
      if(a.protectedId!==undefined&&(!safeId(a.protectedId)||a.previewAt===undefined||!a.proposals.some(b=>b.id===a.protectedId)))stale();
      if(a.previewAt!==undefined){
        if(!Number.isSafeInteger(a.previewAt)||a.previewAt>+d)throw Error('Giờ xem trước không còn hợp lệ. Hãy tạo đề xuất mới.');
        const seen=new Date(a.previewAt);
        if(!Number.isFinite(+seen)||today(seen)!==today(d))stale();
        offered=a.protectedId===undefined?commitmentPreview(s,day,seen):protectDraft(s,day,seen,a.protectedId);
        if(!offered||offered.stamp!==a.stamp)stale();
      }
      if(!a.proposals.every(b=>offered.proposals.some(x=>match(b,x))))stale();
      if(a.proposals.some(b=>b.start<p.elapsedBefore))
        throw Error('Một khung đã tới giờ. Bỏ chọn khung đó để giữ đúng các giờ còn lại, hoặc chọn “Xem trước lịch” để xếp lại.');
      row.blocks=[...row.blocks,...a.proposals.map(b=>({...b}))].sort(order);
      message='Đã xếp giờ cho '+a.proposals.length+' việc đã chọn.';
      break;
  }
  if(JSON.stringify(row)===JSON.stringify(original))return null;
  const days={...s.chapMenh?.days,[day]:row};
  if(row.windows===null&&!row.blocks.length&&!row.remaining.length&&!row.yielded?.length)delete days[day];
  savePlan(s,days,s.chapMenh?.weekTemplate);
  return message;
}
