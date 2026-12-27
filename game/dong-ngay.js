// Dòng ngày: chỉ lưu điều người chơi đã nói (ngày, giờ, hạn, thứ tự), KHÔNG lưu lịch đã xếp.
// Lịch luôn được tính lại từ giờ hiện tại, nên không bao giờ cũ và không cần khôi phục khi có biến cố.
import {available,current,dayDate,isRest,modeOf,pausedAt,progressOf,recurring,safeId,shiftDay,today,validDay} from './tasks.js';
import {clockLabel,parseLine,parseLines,spanLabel} from './doc-viec.js';
import {quickTaskData} from './tu-hanh.js';
import {canLinkFocus,checkedMilliseconds} from './focus.js';

export const DAY_END=22*60, NEW_DAY_START=8*60, GUESS=30;
const STEP=5, CHUNK=25, SPLIT_FROM=50, LATE_MAX=90, PACE_MIN=4;
const HABITS=['daily','weekdays','interval'];
const priorityRank={Cao:0,Vừa:1,Thấp:2};
const up=n=>Math.ceil(n/STEP)*STEP;
const median=list=>{const a=[...list].sort((x,y)=>x-y),m=a.length>>1;return a.length%2?a[m]:(a[m-1]+a[m])/2;};
export const minuteOf=d=>d.getHours()*60+d.getMinutes();
export const itemOf=(s,id)=>s.dongNgay?.items[id]??null;
export const dayEnd=(s,day)=>{
  const n=s.dongNgay;
  return n?.late?.day===day?n.late.end:n?.end??DAY_END;
};
const inDay=t=>t.period==='once'||HABITS.includes(t.period);

// Ngày người chơi định làm một việc một lần. Việc cũ chưa từng xếp ngày thì suy từ dữ liệu có sẵn.
export function plannedDay(s,t,now){
  const item=itemOf(s,t.id);
  let day=item?item.day:t.start||(t.created===now?now:'');
  if(t.start&&day&&t.start>day)day=t.start;
  // Hạn còn phía trước thì ngày làm không được vượt hạn; hạn đã qua thì theo ngày người chơi chọn.
  if(t.due&&(day>t.due&&t.due>now||!day&&t.due<=now))day=t.due;
  return day;
}

// ---- Thời lượng ----
const focusRows=(s,t)=>Object.values(s.grants).filter(g=>g.type==='focus'&&g.task===t.id);
const workDay=g=>g.taskDay??g.day;
const secondsOf=g=>g.seconds??(g.minutes??0)*60;
export function spentMinutes(s,t,day,nowMs){
  let seconds=0;
  for(const g of focusRows(s,t))if(!recurring(t)||workDay(g)===day)seconds+=secondsOf(g);
  const timer=s.timer;
  if(timer?.linked?.id===t.id&&timer.phase==='focus'&&timer.linked.day===day&&nowMs)seconds+=checkedMilliseconds(timer,nowMs)/1000;
  return Math.floor(seconds/60);
}
function habitual(s,t){
  if(!recurring(t))return 0;
  const byDay={};
  for(const g of focusRows(s,t))byDay[workDay(g)]=(byDay[workDay(g)]??0)+secondsOf(g)/60;
  const done=Object.entries(byDay).filter(([day])=>s.grants[t.id+':'+day]?.type==='task').map(([,m])=>m);
  return done.length>=3?Math.max(STEP,up(median(done))):0;
}
// Ước tính của chính người chơi so với phút tập trung thật, chỉ từ việc đã xong và có đo.
export function paceOf(s){
  const ratios=[];
  for(const t of s.tasks){
    if(!t.minutes||modeOf(t)!=='check'||!inDay(t))continue;
    const rows=focusRows(s,t);
    if(!rows.length)continue;
    if(t.period==='once'){
      if(s.grants[t.id+':all'])ratios.push(rows.reduce((n,g)=>n+secondsOf(g),0)/60/t.minutes);
    }else for(const day of new Set(rows.map(workDay)))if(s.grants[t.id+':'+day]?.type==='task')
      ratios.push(rows.filter(g=>workDay(g)===day).reduce((n,g)=>n+secondsOf(g),0)/60/t.minutes);
  }
  if(ratios.length<PACE_MIN)return null;
  const percent=Math.round(Math.min(3,Math.max(.4,median(ratios)))*20)*5;
  return {percent,count:ratios.length,on:Boolean(s.dongNgay?.pace)};
}
export function estimateOf(s,t,d,pace=null){
  if(modeOf(t)==='minutes')return {minutes:Math.max(STEP,t.target-progressOf(s,t,d)),guess:false,credited:true};
  if(t.minutes){
    const fixed=itemOf(s,t.id)?.at!=null;
    return {minutes:pace?.on&&!fixed?Math.min(1440,up(t.minutes*pace.percent/100)):t.minutes,guess:false};
  }
  const learned=habitual(s,t);
  return {minutes:learned||GUESS,guess:!learned};
}

// ---- Xếp một ngày ----
function gapsOf(fixed,from,to){
  const gaps=[];
  let at=from;
  for(const b of fixed){
    if(b.end<=at)continue;
    if(b.start>=to)break;
    if(b.start>at)gaps.push([at,b.start]);
    at=Math.max(at,b.end);
  }
  if(at<to)gaps.push([at,to]);
  return gaps;
}
function placeJob(job,gaps){
  let left=job.need;
  const parts=[],rest=[];
  for(const [a,b] of gaps){
    const start=Math.max(a,job.from??0),room=b-start;
    if(!left||room<STEP){rest.push([a,b]);continue;}
    let use=0;
    if(left<=room)use=left;
    else if(job.need>=SPLIT_FROM&&room>=CHUNK){
      use=Math.min(room,left-CHUNK);
      if(use<CHUNK)use=0;
    }
    if(!use){rest.push([a,b]);continue;}
    if(start>a)rest.push([a,start]);
    parts.push([start,start+use]);
    if(start+use<b)rest.push([start+use,b]);
    left-=use;
  }
  return left?null:{parts,rest};
}
function pack(jobs,fixed,from,to){
  let gaps=gapsOf(fixed,from,to);
  const placed=new Map(),out=[];
  for(const job of jobs){
    const fit=placeJob(job,gaps);
    if(!fit){out.push(job);continue;}
    placed.set(job.id,fit.parts);gaps=fit.rest;
  }
  const late=jobs.filter(j=>j.limit!==null&&!(placed.has(j.id)&&placed.get(j.id).at(-1)[1]<=j.limit));
  return {placed,out,late,gaps};
}
const badness=r=>r.late.length*100+r.out.length;
// Giữ đúng thứ tự người chơi; chỉ kéo việc có hạn lên khi nếu không kéo thì nó trễ.
function arrange(jobs,fixed,from,to){
  let order=jobs,best=pack(order,fixed,from,to);
  for(const job of [...best.late].sort((a,b)=>a.limit-b.limit)){
    if(!best.late.includes(job))continue;
    // Không thử mọi hoán vị khi riêng những việc phải giữ đúng hạn
    // đã chiếm quá nhiều phút để nhận thêm việc này.
    const locked=order.reduce((sum,j)=>sum+(j.limit!==null&&j.limit<=job.limit&&
      best.placed.get(j.id)?.at(-1)[1]<=j.limit?j.need:0),0);
    if(locked+job.need>freeBefore(fixed,from,Math.min(to,job.limit)))continue;
    // Tráo hai việc liền kề giống hệt khung giờ chỉ chuyển trễ từ việc này sang việc kia.
    let identical=true;
    for(let i=order.indexOf(job)-1;i>=0;i--){
      const prior=order[i];
      if(identical&&prior.limit===job.limit&&prior.need===job.need&&prior.from===job.from)continue;
      identical=false;
      // Cùng hạn vẫn có thể cần đổi chỗ vì độ dài từng khoảng trống khác nhau.
      const next=order.filter(j=>j!==job);
      next.splice(i,0,job);
      const tried=pack(next,fixed,from,to);
      if(!tried.late.includes(job)&&tried.late.every(j=>best.late.includes(j))){order=next;best=tried;job.pulled=true;break;}
    }
  }
  return {...best,order};
}
// Xếp ngược trên cùng các khoảng trống, giữ quy tắc chia nhỏ, giờ hẹn và các việc có hạn.
function latestStart(job,plan){
  const limit=Math.min(job.limit,plan.end);
  const busy=plan.blocks.filter(b=>b.id!==job.id&&(b.kind==='fixed'||plan.jobs.get(b.id).limit!==null));
  const gaps=gapsOf(busy,Math.max(plan.start,job.from??0),limit).reverse().map(([a,b])=>[limit-b,limit-a]);
  const fit=placeJob({need:job.need},gaps);
  return fit?limit-fit.parts.at(-1)[1]:null;
}
const freeBefore=(fixed,from,to)=>gapsOf(fixed,from,to).reduce((n,[a,b])=>n+b-a,0);

function collect(s,d,day){
  const isToday=day===today(d),at=isToday?d:dayDate(day);
  return s.tasks.filter(t=>{
    if(!inDay(t)||current(s,t,at)||!available(t,at,s))return false;
    return t.period!=='once'||plannedDay(s,t,today(d))===day;
  });
}
export function planDay(s,d=new Date(),day=today(d)){
  const isToday=day===today(d),at=isToday?d:dayDate(day),now=isToday?minuteOf(d):NEW_DAY_START;
  const end=dayEnd(s,day),start=isToday?up(now):NEW_DAY_START,pace=paceOf(s),nowMs=isToday?d.getTime():0;
  const fixed=[],past=[],jobs=[];
  const running=isToday&&s.timer?.phase==='focus'&&s.timer.linked?.day===day?s.timer.linked.id:null;
  let runningFixed=null;
  collect(s,d,day).forEach((t,index)=>{
    const item=itemOf(s,t.id),est=estimateOf(s,t,at,pace);
    if(item?.at!=null){
      const block={id:t.id,start:item.at,end:item.at+est.minutes,guess:est.guess};
      if(isToday&&block.end<=now)past.push(block);
      else fixed.push(block);
      if(running===t.id){
        const spent=est.credited?0:spentMinutes(s,t,day,nowMs);
        runningFixed={id:t.id,spent,need:Math.max(0,est.minutes-spent),over:!est.guess&&spent>est.minutes};
      }
      return;
    }
    const spent=est.credited?0:spentMinutes(s,t,day,nowMs);
    const dueNow=t.due&&t.due<=day;
    const due=dueNow?(t.due<day?0:item?.by??end):recurring(t)&&item?.by!=null?item.by:null;
    // Hạn đã trôi qua không còn là ràng buộc xếp giờ; việc vẫn cần một chỗ, càng sớm càng tốt.
    const overdue=due!==null&&(t.due&&t.due<day||isToday&&item?.by!=null&&due<=now);
    const rank=item?.rank?.day===day?item.rank.n:0;
    jobs.push({id:t.id,index,need:Math.max(STEP,up(est.minutes-spent)),over:!est.guess&&spent>est.minutes,guess:est.guess,spent,
      from:isToday&&item?.from!=null&&item.from>now?item.from:isToday?null:item?.from??null,
      limit:overdue?null:due,overdue,
      rank:running===t.id?-1e9:rank,priority:priorityRank[t.priority]??1});
  });
  fixed.sort((a,b)=>a.start-b.start||a.end-b.end);
  fixed.forEach((b,i)=>{if(fixed.some((o,j)=>j!==i&&o.start<b.end&&b.start<o.end))b.clash=true;});
  jobs.sort((a,b)=>a.rank-b.rank||b.overdue-a.overdue||a.priority-b.priority||a.index-b.index);
  const result=arrange(jobs,fixed,start,Math.max(start,end));
  const blocks=fixed.map(b=>({...b,kind:'fixed'}));
  for(const job of jobs)(result.placed.get(job.id)??[]).forEach(([a,b],i,all)=>
    blocks.push({kind:'flow',id:job.id,start:a,end:b,part:all.length>1?[i+1,all.length]:null,guess:job.guess}));
  blocks.sort((a,b)=>a.start-b.start||a.end-b.end);
  const impossible=result.late.map(job=>({id:job.id,need:job.need,limit:job.limit,have:
    freeBefore(blocks.filter(b=>b.id!==job.id),Math.max(start,job.from??0),Math.min(end,job.limit))}));
  const free=result.gaps.reduce((n,[a,b])=>n+b-a,0);
  return {day,isToday,now,start,end,blocks,past,jobs:new Map(jobs.map(j=>[j.id,j])),fixed,order:result.order,
    out:result.out.filter(j=>!impossible.some(row=>row.id===j.id)).map(j=>j.id),impossible,free,gaps:result.gaps,runningFixed,running:(runningFixed||jobs.some(j=>j.id===running))?running:null,
    need:jobs.reduce((n,j)=>n+j.need,0),room:freeBefore(fixed,start,Math.max(start,end)),pace};
}

const titleOf=(s,id)=>s.tasks.find(t=>t.id===id)?.title??'';
export function nextStep(s,plan){
  const {blocks,start,now,running}=plan;
  const job=plan.runningFixed??(running&&plan.jobs.get(running));
  if(job)return {id:running,kind:'running',why:'',job};
  const first=blocks[0];
  if(!first)return plan.past.length||plan.out.length||plan.impossible.length?
    {id:plan.past[0]?.id??plan.impossible[0]?.id??plan.out[0],kind:plan.past.length?'past':'late',why:''}:null;
  if(first.kind==='fixed'){
    if(first.start<=now)return {id:first.id,kind:'fixed',block:first,why:'Giờ hẹn từ '+clockLabel(first.start)+' tới '+clockLabel(first.end)+'.'};
    return {id:first.id,kind:'wait',block:first,why:'Trống tới '+clockLabel(first.start)+'.'};
  }
  if(first.start>start)return {id:first.id,kind:'wait',block:first,why:'Trống tới '+clockLabel(first.start)+'.'};
  const row=plan.jobs.get(first.id),t=s.tasks.find(x=>x.id===first.id);
  const upcoming=plan.fixed.find(b=>b.start>=first.end),latest=row.limit===null?null:latestStart(row,plan);
  let why='Việc đầu tiên trong thứ tự bạn ghi.';
  if(row.rank<0)why='Bạn chọn làm việc này trước.';
  else if(row.overdue)why='Đã qua hạn '+(t.due&&t.due<plan.day?Number(t.due.slice(8))+'/'+Number(t.due.slice(5,7)):clockLabel(itemOf(s,t.id).by))+'.';
  else if(row.limit!==null&&latest!==null)why='Cần xong trước '+clockLabel(row.limit)+'. Muộn nhất '+clockLabel(latest)+' phải bắt tay vào.';
  else if(t.priority==='Cao')why='Bạn đánh dấu việc này là gấp.';
  else if(first.part)why='Làm phần đầu '+spanLabel(first.end-first.start)+', phần còn lại sau '+titleOf(s,upcoming?.id)+'.';
  else if(plan.order[0]?.id!==first.id&&upcoming)why='Vừa khoảng trống trước '+titleOf(s,upcoming.id)+' lúc '+clockLabel(upcoming.start)+'.';
  return {id:first.id,kind:'flow',block:first,why,job:row,latest};
}

// ---- Gỡ khi ngày quá đầy ----
const clean=plan=>!plan.out.length&&!plan.impossible.length;
export function withMoves(s,moves){
  const next={...s,tasks:s.tasks.map(t=>({...t})),dongNgay:structuredClone(s.dongNgay??fresh())};
  for(const {id,to} of moves)put(next,next.tasks.find(t=>t.id===id),to);
  return next;
}
function put(s,t,to){
  const items=(s.dongNgay??=fresh()).items;
  const old=items[t.id]??blank();
  if(t.start&&to&&t.start>to)t.start='';
  items[t.id]={...old,day:to,rank:null};
}
// Ngày gần nhất còn đủ chỗ mà không phá hạn và không làm ngày đó quá đầy.
export function roomyDay(s,t,d,after=today(d)){
  for(let i=1;i<=7;i++){
    const day=shiftDay(after,i);
    if(t.due&&day>t.due)return null;
    const plan=planDay(withMoves(s,[{id:t.id,to:day}]),d,day);
    if(clean(plan)&&plan.blocks.some(b=>b.id===t.id&&!b.clash))return day;
  }
  return null;
}
export function reliefs(s,plan,d=new Date()){
  if(!plan.isToday||clean(plan))return [];
  // Tới giờ khép ngày thì không gỡ từng việc nữa: để mọi việc một lần còn lại sang mai.
  if(plan.end<=plan.start){
    const to=shiftDay(plan.day,1);
    const moves=plan.out.filter(id=>s.tasks.find(t=>t.id===id).period==='once'&&id!==plan.running).map(id=>({id,to}));
    return moves.length?[{type:'move',moves,left:plan.out.length+plan.impossible.length-moves.length,closing:true}]:[];
  }
  const options=[],troubles=plan.out.length+plan.impossible.length;
  const size=p=>p.out.length+p.impossible.length;
  const movable=plan.order.filter(j=>{
    const t=s.tasks.find(x=>x.id===j.id);
    return t.period==='once'&&j.limit===null&&!j.overdue&&j.id!==plan.running;
  }).reverse().sort((a,b)=>b.priority-a.priority);
  // Ít việc phải dời nhất trước; trong cùng số việc, dời việc người chơi xếp sau và ít gấp hơn.
  let chosen=null;
  const test=set=>planDay(withMoves(s,set.map(j=>({id:j.id,to:''}))),d);
  const single=movable.find(j=>clean(test([j])));
  if(single)chosen=[single];
  else{
    outer:for(let i=0;i<movable.length&&movable.length<=16;i++)for(let k=i+1;k<movable.length;k++)
      if(clean(test([movable[i],movable[k]]))){chosen=[movable[i],movable[k]];break outer;}
    if(!chosen){
      const set=[];
      let left=troubles;
      for(const j of movable){
        const n=size(test([...set,j]));
        if(n<left){set.push(j);left=n;}
        if(!left)break;
      }
      if(set.length)chosen=set;
    }
  }
  if(chosen){
    let state=s;
    const moves=[];
    for(const j of chosen){
      const to=roomyDay(state,s.tasks.find(t=>t.id===j.id),d)??'';
      moves.push({id:j.id,to});state=withMoves(state,[{id:j.id,to}]);
    }
    const after=planDay(state,d);
    options.push({type:'move',moves,left:size(after),plan:after});
  }
  const base=Math.max(plan.end,plan.start);
  for(let extra=15;extra<=LATE_MAX&&base+extra<=1439;extra+=15){
    const next={...s,dongNgay:{...(s.dongNgay??fresh()),late:{day:plan.day,end:base+extra}}};
    const after=planDay(next,d);
    if(clean(after)){options.push({type:'late',end:base+extra,extra:base+extra-plan.end,left:0,plan:after});break;}
  }
  return options;
}

// ---- Các nhóm việc ngoài dòng ngày ----
export function shelves(s,d=new Date()){
  const day=today(d),left=[],open=[],ahead=[],done=[],rested=[];
  for(const t of s.tasks){
    if(!inDay(t))continue;
    const grant=current(s,t,d);
    if(grant){if(grant.day===day)done.push(t);continue;}
    if(t.period!=='once'){
      if(!available(t,d,s)&&(t.skips?.includes(day)||isRest(s,day)&&!pausedAt(t,day)))rested.push(t);
      continue;
    }
    if(pausedAt(t,day)){open.push(t);continue;}
    const planned=plannedDay(s,t,day);
    if(!planned)open.push(t);
    else if(planned<day)left.push(t);
    else if(planned>day)ahead.push({task:t,day:planned});
  }
  ahead.sort((a,b)=>a.day<b.day?-1:a.day>b.day?1:(itemOf(s,a.task.id)?.at??1440)-(itemOf(s,b.task.id)?.at??1440));
  done.sort((a,b)=>(current(s,a,d).hour??24)-(current(s,b,d).hour??24));
  return {left,open,ahead,done,rested};
}

// ---- Ghi, sửa, dời ----
export const fresh=()=>({v:1,end:DAY_END,items:{}});
const blank=(day='')=>({day,at:null,by:null,from:null,rank:null});
const itemFrom=x=>({day:x.day,at:x.at,by:x.by,from:x.from,rank:null});
export function choose(item,useAlt){
  return useAlt&&item.alt?{...item,...item.alt,from:null,alt:{at:item.at,minutes:item.minutes}}:item;
}
const LIMIT_TITLE='Mỗi dòng cần một tên việc.';
export function draftTask(x){
  if(!x.title)throw Error(LIMIT_TITLE);
  return {...quickTaskData(x.title),period:x.period,weekdays:x.weekdays,repeatEvery:x.repeatEvery,minutes:x.minutes,
    due:x.due,priority:x.priority,horizon:'custom',start:''};
}
export function readDrafts(text,d=new Date(),alts=[]){
  return parseLines(text,d).map((x,i)=>choose(x,alts.includes(i)));
}
// Cho người chơi thấy cái giá trước khi nhận thêm việc.
export function preview(s,drafts,d=new Date()){
  const base=planDay(s,d),next={...s,tasks:[...s.tasks],dongNgay:structuredClone(s.dongNgay??fresh())};
  const ids=[];
  drafts.forEach((x,i)=>{
    if(!x.title)return;
    const id='nhap-'+i;
    ids.push(id);
    next.tasks.push({...draftTask(x),id,created:today(d),progress:0});
    next.dongNgay.items[id]=itemFrom(x);
  });
  const plan=planDay(next,d);
  const bad=p=>[...p.out,...p.impossible.map(x=>x.id)];
  const before=new Set(bad(base));
  // Kiểm tra cả những hẹn có ngày cụ thể trong bản nháp, không tính lại lịch cho từng dòng.
  const clash=plan.fixed.filter(b=>ids.includes(b.id)&&b.clash).map(b=>b.id);
  const future=new Set(ids.map(id=>itemOf(next,id)).filter(x=>x.at!==null&&x.day>plan.day).map(x=>x.day));
  for(const day of future){
    for(const b of planDay(next,d,day).fixed)
      if(b.clash&&ids.includes(b.id)&&!clash.includes(b.id))clash.push(b.id);
  }
  return {plan,ids,pushed:bad(plan).filter(id=>!before.has(id)&&!ids.includes(id)),unfit:bad(plan).filter(id=>ids.includes(id)),
    clash,state:next};
}

export const dayActions=new Set(['dayAdd','dayEdit','dayMove','dayForget','dayFirst','dayLater','dayClose','dayLate','dayPace','dayStart','dayStop','dayDone']);
const once=(s,id)=>{
  const t=s.tasks.find(row=>row.id===id);
  if(!t)throw Error('Không tìm thấy việc này.');
  return t;
};
export function prune(s){
  if(!s.dongNgay)return;
  const ids=new Set(s.tasks.map(t=>t.id));
  for(const id of Object.keys(s.dongNgay.items))if(!ids.has(id))delete s.dongNgay.items[id];
}
export function keepWithinDue(s,id){
  const item=itemOf(s,id),due=s.tasks.find(t=>t.id===id)?.due;
  if(item?.day&&due&&item.day>due)item.day=due;
}
// Captured when opening an editor or offering undo. Compare inside the write lock.
export function daySnapshot(s,ids){
  const keys=new Set(ids);
  return JSON.stringify([
    s.tasks.filter(t=>keys.has(t.id)).map(t=>[t,itemOf(s,t.id)]),
    Object.entries(s.grants).filter(([,g])=>keys.has(g.task)),
    keys.has(s.timer?.linked?.id)?s.timer.id:null
  ]);
}

// run(state, action) là bộ máy chung của game, để phần thưởng và liên kết mục tiêu giữ một luật duy nhất.
export function applyDay(original,action,d,id,run){
  const s=structuredClone(original),day=today(d);
  if(action.guard&&action.guard.value!==daySnapshot(s,action.guard.ids))
    throw Error('Việc đã thay đổi ở nơi khác. Hãy kiểm tra lại trước khi sửa hoặc hoàn tác.');
  const book=()=>s.dongNgay??=fresh();
  switch(action.type){
    case 'dayAdd':{
      const drafts=readDrafts(action.text,d,action.alts);
      const invalid=drafts.find(x=>x.inputError);
      if(invalid)throw Error(invalid.inputError);
      if(!drafts.length)throw Error('Ghi ít nhất một việc.');
      if(drafts.some(x=>!x.title))throw Error(LIMIT_TITLE);
      let state=s;
      const ids=[];
      for(const x of drafts){
        const fixedId=id();
        state=run(state,{type:'add',data:draftTask(x)},()=>fixedId).state;
        (state.dongNgay??=fresh()).items[fixedId]=itemFrom(x);
        ids.push(fixedId);
      }
      return {state,message:drafts.length>1?'Đã ghi '+drafts.length+' việc.':'Đã ghi '+drafts[0].title+'.',ids};
    }
    case 'dayEdit':{
      const t=once(s,action.id),x=choose(parseLine(action.text,d),action.alt);
      if(x.inputError)throw Error(x.inputError);
      if(!x.title)throw Error(LIMIT_TITLE);
      const old=itemOf(s,t.id);
      const state=run(s,{type:'edit',id:t.id,data:{...t,title:x.title,period:x.period,weekdays:x.weekdays,repeatEvery:x.repeatEvery,
        minutes:modeOf(t)==='minutes'?t.minutes:x.minutes,due:x.due,priority:x.priority==='Cao'?'Cao':t.priority==='Thấp'?'Thấp':'Vừa',
        start:t.start&&x.day&&t.start>x.day?'':t.start}}).state;
      const item=itemFrom(x);
      // Câu không nói tới ngày thì giữ ngày cũ: sửa tên không được âm thầm dời việc.
      if(action.keepDay!==undefined&&x.day===day&&x.period==='once')item.day=action.keepDay;
      (state.dongNgay??=fresh()).items[t.id]={...item,rank:old?.rank??null};
      return {state,message:'Đã sửa '+x.title+'.'};
    }
    case 'dayMove':{
      const moves=action.moves??[];
      if(!Array.isArray(moves)||!moves.length)throw Error('Chọn việc cần dời.');
      if(action.relief){
        const live=reliefs(s,planDay(s,d),d).find(o=>o.type==='move');
        if(!live||JSON.stringify(live.moves)!==JSON.stringify(moves))
          throw Error('Lịch đã thay đổi. Hãy xem lại đề xuất dời việc.');
      }
      let title='';
      for(const move of moves){
        const t=once(s,move.id);
        title=t.title;
        if(t.period!=='once')throw Error('Việc lặp lại chỉ có thể bỏ qua một buổi hoặc sửa lịch.');
        if(move.to!==''&&!validDay(move.to))throw Error('Chọn một ngày hợp lệ.');
        const over=t.due<day||t.due===day&&itemOf(s,t.id)?.by!=null&&itemOf(s,t.id).by<=minuteOf(d);
        if(move.to&&t.due&&move.to>t.due&&!over&&!(t.due===day&&minuteOf(d)>=dayEnd(s,day)))throw Error(t.title+' có hạn sớm hơn ngày này. Sửa hạn trước khi dời.');
        book();
        put(s,t,move.to);
        const item=s.dongNgay.items[t.id];
        if(move.item)s.dongNgay.items[t.id]={...blank(),...move.item,day:move.to};
        else if(move.to===day&&item.at!==null&&item.at<minuteOf(d))item.at=null;
      }
      const to=moves[0].to,same=moves.every(m=>m.to===to);
      const where=!same?'sang ngày còn chỗ':to===''?'vào Để ngỏ':to===day?'vào hôm nay':to===shiftDay(day,1)?'sang ngày mai':'sang '+Number(to.slice(8))+'/'+Number(to.slice(5,7));
      return {state:s,message:'Đã '+(to===day||to===''?'đưa ':'dời ')+(moves.length>1?moves.length+' việc':title)+' '+where+'.'};
    }
    case 'dayForget':{
      let state=s;
      for(const one of action.ids??[]){
        const t=once(state,one);
        if(state.timer?.linked?.id===one||Object.entries(state.grants).some(([k,g])=>k.startsWith(one+':')||g.task===one)||t.progress)throw Error('Việc này đã có kết quả. Hãy xóa trong sổ nếu thật sự muốn bỏ.');
        state=run(state,{type:'delete',id:one}).state;
      }
      return {state,message:'Đã bỏ các dòng vừa ghi.'};
    }
    case 'dayFirst':
    case 'dayLater':{
      const t=once(s,action.id),items=book().items;
      const ranks=Object.values(items).filter(x=>x.rank?.day===day).map(x=>x.rank.n);
      const old=items[t.id]??blank(t.period==='once'?plannedDay(s,t,day):'');
      const n=action.type==='dayFirst'?Math.min(0,...ranks)-1:Math.max(0,...ranks)+1;
      items[t.id]={...old,rank:{day,n}};
      return {state:s,message:action.type==='dayFirst'?t.title+' được đưa lên đầu.':'Đã để '+t.title+' xuống sau.'};
    }
    case 'dayClose':{
      const end=Number(action.end);
      if(!Number.isInteger(end)||end<360||end>1439)throw Error('Chọn giờ khép ngày từ 06:00 đến 23:59.');
      book().end=end;delete s.dongNgay.late;
      return {state:s,message:'Khép ngày lúc '+clockLabel(end)+'.'};
    }
    case 'dayLate':{
      const end=Number(action.end);
      if(!Number.isInteger(end)||end<=dayEnd(s,day)||end>1439)throw Error('Chọn giờ muộn hơn giờ khép ngày.');
      book().late={day,end};
      return {state:s,message:'Riêng hôm nay khép ngày lúc '+clockLabel(end)+'.'};
    }
    case 'dayPace':{
      if(action.on&&!paceOf(s))throw Error('Chưa đủ việc đã đo để so ước tính.');
      if(action.on)book().pace=true;
      else delete book().pace;
      return {state:s,message:action.on?'Ước tính mới theo nhịp thật của bạn.':'Dùng lại đúng số phút bạn ghi.'};
    }
    case 'dayStart':{
      const t=once(s,action.id);
      if(!canLinkFocus(s,t,d))throw Error('Việc này đã xong hoặc không nằm trong hôm nay.');
      let state=s;
      if(state.timer?.phase==='rest')state={...state,timer:null};
      if(state.timer)throw Error(state.timer.linked?.id===t.id?'Việc này đang làm dở.':'Bạn đang làm dở '+(state.timer.linked?.title??'một phiên Bế quan')+'. Khép phiên đó trước.');
      const plan=state.focusPlan;
      state=run(state,{type:'focusStart',minutes:120,mode:'continuous',task:t.id,client:action.client}).state;
      // Bắt đầu nhanh không đổi thói quen đồng hồ người chơi đã chọn ở màn Tập trung.
      if(plan)state.focusPlan=plan;
      else delete state.focusPlan;
      if(t.period==='once'&&plannedDay(state,t,day)!==day)put(state,state.tasks.find(x=>x.id===t.id),day);
      return {state,message:'Bắt đầu '+t.title+'.'};
    }
    case 'dayStop':
    case 'dayDone':{
      const t=once(s,action.id),results=[];
      let state=s;
      const step=x=>{const r=run(state,x);state=r.state;results.push(r);};
      const timer=s.timer;
      if(timer?.phase==='focus'&&timer.linked?.id===t.id){
        if(action.type==='dayDone'&&recurring(t)&&timer.linked.day!==day)
          throw Error('Phiên thuộc ngày trước. Hãy khép phiên trước khi ghi việc của hôm nay.');
        if(timer.status!=='review')step({type:'focusEnd',id:timer.id,client:action.client});
        const ready=state.timer;
        if(ready.uncertain>=60000)throw Error('Có khoảng thời gian máy không chắc bạn đang làm. Hãy xem lại phiên trước.');
        step({type:ready.elapsed>=1000?'focusConfirm':'focusCancel',id:timer.id,extra:0});
      }
      if(action.type==='dayStop'&&!results.length)throw Error('Việc này chưa có phiên nào đang chạy.');
      const now=state.tasks.find(x=>x.id===t.id);
      if(action.type==='dayDone'&&!current(state,now,d)){
        if(modeOf(now)==='check')step({type:'complete',id:t.id,amount:1});
        else if(!results.length)throw Error('Việc này đo bằng số lượng. Hãy ghi tiến độ trong sổ.');
      }
      const tuHanh={lit:0,chapter:null,find:null};
      for(const r of results){
        tuHanh.lit+=r.tuHanh?.lit??0;
        tuHanh.chapter??=r.tuHanh?.chapter??null;
        tuHanh.find??=r.tuHanh?.find??null;
      }
      return {state,message:results.map(r=>r.message).filter(m=>m&&m!=='Xác nhận phần thời gian vừa tập trung.').join(' ').slice(0,300),tuHanh};
    }
  }
  throw Error('Thao tác không hợp lệ.');
}

export function validDongNgay(s){
  const n=s.dongNgay;
  if(n===undefined)return true;
  const obj=o=>o!==null&&typeof o==='object'&&!Array.isArray(o);
  const minute=(v,max=1439)=>Number.isInteger(v)&&v>=0&&v<=max;
  if(!obj(n)||n.v!==1||!minute(n.end)||n.end<360||(n.pace!==undefined&&n.pace!==true)||!obj(n.items)||
    (n.late!==undefined&&!(obj(n.late)&&validDay(n.late.day)&&minute(n.late.end))))return false;
  const rows=Object.entries(n.items);
  return rows.length<=20000&&rows.every(([id,x])=>safeId(id)&&obj(x)&&(x.day===''||validDay(x.day))&&
    ['at','by','from'].every(k=>x[k]===null||minute(x[k]))&&
    (x.rank===null||obj(x.rank)&&validDay(x.rank.day)&&Number.isInteger(x.rank.n)&&Math.abs(x.rank.n)<=1e6));
}
