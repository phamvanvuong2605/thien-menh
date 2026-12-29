// Dòng ngày: chỉ lưu điều người chơi đã nói (ngày, giờ, hạn, thứ tự), KHÔNG lưu lịch đã xếp.
// Lịch luôn được tính lại từ giờ hiện tại, nên không bao giờ cũ và không cần khôi phục khi có biến cố.
import {available,current,dayDate,daysBetween,isRest,modeOf,pausedAt,progressOf,recurring,safeId,shiftDay,today,validDay} from './tasks.js';
import {PARTS,clockLabel,parseLine,parseLines,spanLabel} from './doc-viec.js';
import {quickTaskData} from './tu-hanh.js';
import {MAX_GAP_MS,canLinkFocus,checkedMilliseconds} from './focus.js';

export const DAY_END=22*60, NEW_DAY_START=8*60, GUESS=30;
// Trước bốn giờ sáng vẫn là đêm của ngày hôm trước: không giục làm việc, buổi khép ngày vẫn nói về hôm qua.
export const NIGHT=4*60;
export const REST=[720,780];
const STEP=5, CHUNK=25, SPLIT_FROM=50, LATE_MAX=90, PACE_MIN=4;
// Làm liền tối đa chừng 90 phút rồi nghỉ 10 phút; việc từ 50 phút trở lên có 10 phút thở trước việc sau.
export const STRETCH=90, BREATH=10;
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
// Giờ nghỉ trong ngày: mặc định trưa 12:00 tới 13:00, người chơi đổi hoặc tắt được, hoặc bỏ riêng một ngày.
export function restOf(s,day){
  const n=s.dongNgay;
  return n?.rest===false||n?.noRest===day?null:n?.rest??REST;
}
const inDay=t=>t.period==='once'||HABITS.includes(t.period);

// Ngày người chơi định làm một việc một lần. Việc cũ chưa từng xếp ngày thì suy từ dữ liệu có sẵn.
export function plannedDay(s,t,now){
  const item=itemOf(s,t.id);
  let day=item?item.day:t.start||(t.created===now?now:'');
  if(t.start&&day&&t.start>day)day=t.start;
  // Hạn còn phía trước thì ngày làm không được vượt hạn; hạn đã qua thì theo ngày người chơi chọn.
  // Buổi hẹn thì đứng yên ở ngày đã hẹn: mâu thuẫn với hạn được báo ra, không tự kéo cuộc hẹn sang ngày khác.
  if(t.due&&(day>t.due&&t.due>now&&item?.at==null||!day&&t.due<=now))day=t.due;
  return day;
}

// ---- Thời lượng ----
const focusRows=(s,t)=>Object.values(s.grants).filter(g=>g.type==='focus'&&g.task===t.id);
// Phiên qua nửa đêm vẫn thuộc về lượt việc của ngày bắt đầu; phiếu cũ không có taskDay thì theo day.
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

// Buổi hẹn có giờ kết thúc nằm sau hạn. Mọi mốc tính bằng phút từ 0 giờ của ngày hẹn, nên ca qua nửa đêm vẫn so đúng.
export function pastDue({day,at,minutes,due,by,period},guess=GUESS){
  if(at===null||at===undefined)return null;
  const end=at+(minutes||guess),clock=by??null;
  const limit=period!=='once'?clock===null?null:clock+(end>1440&&clock<=at?1440:0):due?daysBetween(day,due)*1440+(clock??1440):null;
  return limit!==null&&end>limit?{end,limit,day,over:end-limit,starts:at>=limit,guess:!minutes}:null;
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
const breaksIn=work=>Math.max(0,Math.ceil(work/STRETCH-.25)-1);
const spanOf=(work,ease)=>work+(ease?breaksIn(work)*BREATH:0);
function placeIn(job,gaps,ease){
  let left=job.need;
  const parts=[],rest=[];
  for(const [a,b] of gaps){
    const start=Math.max(a,job.from??0),room=b-start;
    if(!left||room<STEP){rest.push([a,b]);continue;}
    let most=Math.min(left,Math.floor(room/STEP)*STEP);
    while(most>0&&spanOf(most,ease)>room)most-=STEP;
    let use=0;
    if(left<=most)use=left;
    else if(job.need>=SPLIT_FROM&&most>=CHUNK){
      use=Math.min(most,left-CHUNK);
      if(use<CHUNK)use=0;
    }
    if(!use){rest.push([a,b]);continue;}
    if(start>a)rest.push([a,start]);
    const end=start+spanOf(use,ease),free=end+(ease&&use>=SPLIT_FROM?BREATH:0);
    parts.push({start,end,work:use,breaks:ease?breaksIn(use):0});
    if(free<b)rest.push([free,b]);
    left-=use;
  }
  return left?null:{parts,rest};
}
// Quãng thở là mềm: bỏ nó nếu nhờ vậy việc có chỗ, hoặc khỏi bị xẻ thành nhiều phần.
function placeOnce(job,gaps,ease){
  const easy=ease?placeIn(job,gaps,true):null;
  if(easy?.parts.length===1)return easy;
  const tight=placeIn(job,gaps,false);
  return tight&&(!easy||tight.parts.length<easy.parts.length)?tight:easy;
}
function placeJob(job,gaps,ease){
  // "Sáng", "chiều" là điều người chơi đã chọn: thử giữ trong buổi ấy trước, hết chỗ mới ra ngoài.
  if(job.until!==null){
    const inside=gaps.filter(g=>g[0]<job.until).map(([a,b])=>[a,Math.min(b,job.until)]);
    const fit=placeOnce(job,inside,ease);
    if(fit){
      const rest=[];
      for(const g of [...fit.rest,...gaps.filter(g=>g[1]>job.until).map(([a,b])=>[Math.max(a,job.until,fit.parts.at(-1).end),b])]){
        if(g[1]<=g[0])continue;
        if(rest.length&&rest.at(-1)[1]===g[0])rest.at(-1)[1]=g[1];
        else rest.push([...g]);
      }
      return {parts:fit.parts,rest};
    }
  }
  return placeOnce(job,gaps,ease);
}
function pack(jobs,walls,from,to,ease){
  let gaps=gapsOf(walls,from,to);
  const placed=new Map(),out=[];
  for(const job of jobs){
    const fit=placeJob(job,gaps,ease);
    if(!fit){out.push(job);continue;}
    placed.set(job.id,fit.parts);gaps=fit.rest;
  }
  const endOf=j=>placed.get(j.id)?.at(-1).end??Infinity;
  return {placed,out,gaps,late:jobs.filter(j=>j.limit!==null&&endOf(j)>j.limit),astray:jobs.filter(j=>j.until!==null&&endOf(j)>j.until)};
}
// Giữ đúng thứ tự người chơi; chỉ kéo việc lên khi nếu không kéo thì nó trễ hạn hoặc lỡ buổi đã chọn.
// Không bao giờ chen lên trước việc đang làm hay việc người chơi đã bấm "Làm trước": va chạm ấy để người chơi quyết.
function arrange(jobs,walls,from,to){
  const settle=ease=>{
    let order=jobs,best=pack(order,walls,from,to,ease);
    const pull=(job,better)=>{
      let same=true;
      for(let i=order.indexOf(job)-1;i>=0;i--){
        const prior=order[i];
        if(prior.rank<0&&prior.rank<job.rank)break;
        // Đổi chỗ hai việc giống hệt nhau chỉ chuyển cái trễ từ việc này sang việc kia.
        if(same&&prior.limit===job.limit&&prior.need===job.need&&prior.from===job.from&&prior.until===job.until)continue;
        same=false;
        const next=order.filter(j=>j!==job);
        next.splice(i,0,job);
        const tried=pack(next,walls,from,to,ease);
        if(better(tried)){order=next;best=tried;break;}
      }
    };
    for(const job of [...best.late].sort((a,b)=>a.limit-b.limit)){
      if(!best.late.includes(job))continue;
      // Riêng những việc đang giữ được hạn đã chiếm hết chỗ thì không thử thêm.
      const locked=order.reduce((n,j)=>n+(j.limit!==null&&j.limit<=job.limit&&!best.late.includes(j)?j.need:0),0);
      if(locked+job.need>freeBefore(walls,from,Math.min(to,job.limit)))continue;
      pull(job,t=>!t.late.includes(job)&&t.late.every(j=>best.late.includes(j)));
    }
    for(const job of [...best.astray].sort((a,b)=>a.until-b.until))
      if(best.astray.includes(job))pull(job,t=>!t.astray.includes(job)&&t.astray.length<best.astray.length&&t.late.length<=best.late.length&&t.out.length<=best.out.length);
    return {...best,order};
  };
  const easy=settle(true);
  // Chỉ bỏ các quãng thở ngắn khi nhờ vậy mà một hạn được giữ.
  if(!easy.late.length)return easy;
  const tight=settle(false);
  return tight.late.length<easy.late.length?tight:easy;
}
// Mốc muộn nhất phải bắt tay vào: xếp ngược từ hạn, cùng luật chia nhỏ, chừa giờ hẹn, giờ nghỉ và các việc có hạn khác.
function latestStart(job,plan){
  const limit=Math.min(job.limit,plan.end);
  const busy=plan.blocks.filter(b=>b.id!==job.id&&(b.kind==='fixed'||plan.jobs.get(b.id).limit!==null)).map(b=>({start:b.start,end:b.end}));
  if(plan.rest)busy.push({start:plan.rest[0],end:plan.rest[1]});
  busy.sort((a,b)=>a.start-b.start);
  const gaps=gapsOf(busy,Math.max(plan.start,job.from??0),limit).reverse().map(([a,b])=>[limit-b,limit-a]);
  const fit=placeIn({need:job.need},gaps,false);
  return fit?limit-fit.parts.at(-1).end:null;
}
const freeBefore=(fixed,from,to)=>gapsOf(fixed,from,to).reduce((n,[a,b])=>n+b-a,0);

const ended=(t,day)=>recurring(t)&&Boolean(t.due)&&day>t.due;
// Phiên của ngày này đang ở trạng thái nào. Chỉ 'running' là người chơi đang thật sự làm;
// tạm dừng và chờ xác nhận không được tính là đang làm, nên không được lấy mất giờ nghỉ.
function sessionOf(s,day,nowMs){
  const t=s.timer;
  if(t?.phase!=='focus'||t.linked?.day!==day)return null;
  const silent=t.status==='running'&&nowMs-t.at>MAX_GAP_MS;
  return {id:t.linked.id,status:!t.status||silent?'review':t.status};
}
function collect(s,d,day){
  const isToday=day===today(d),at=isToday?d:dayDate(day);
  return s.tasks.filter(t=>{
    if(!inDay(t)||current(s,t,at)||!available(t,at,s)||ended(t,day))return false;
    return t.period!=='once'||plannedDay(s,t,today(d))===day;
  });
}
export function planDay(s,d=new Date(),day=today(d)){
  const isToday=day===today(d),at=isToday?d:dayDate(day),now=isToday?minuteOf(d):NEW_DAY_START;
  const end=dayEnd(s,day);
  let start=isToday?up(now):NEW_DAY_START;
  const pace=paceOf(s),nowMs=isToday?d.getTime():0;
  const fixed=[],past=[],jobs=[];
  const session=isToday?sessionOf(s,day,nowMs):null,running=session?.id??null,active=session?.status==='running';
  let runningFixed=null;
  collect(s,d,day).forEach((t,index)=>{
    const item=itemOf(s,t.id),est=estimateOf(s,t,at,pace);
    if(item?.at!=null){
      const block={id:t.id,start:item.at,end:item.at+est.minutes,guess:est.guess};
      const late=t.due&&t.due<today(d)&&!recurring(t)?null:pastDue({day,at:item.at,minutes:est.minutes,due:t.due,by:item.by,period:t.period});
      if(late)block.late={...late,guess:est.guess};
      if(isToday&&block.end<=now)past.push(block);
      else fixed.push(block);
      if(running===t.id){
        // Bấm Bắt đầu không biến giờ hẹn thành việc xê dịch được, cũng không xoá cảnh báo trùng giờ.
        const spent=est.credited?0:spentMinutes(s,t,day,nowMs);
        runningFixed={id:t.id,spent,need:Math.max(0,est.minutes-spent),over:!est.guess&&spent>est.minutes};
      }
      return;
    }
    const spent=est.credited?0:spentMinutes(s,t,day,nowMs);
    const dueNow=t.due&&t.due<=day;
    const due=dueNow?(t.due<day?0:item?.by??end):recurring(t)&&item?.by!=null?item.by:null;
    // Hạn đã trôi qua không còn là ràng buộc xếp giờ; việc vẫn cần một chỗ, càng sớm càng tốt.
    const overdue=due!==null&&(Boolean(t.due)&&t.due<day||isToday&&item?.by!=null&&due<=now);
    const [open,shut]=PARTS[item?.part]??[null,null],begin=item?.from??open,until=item?.part?shut??end:null;
    const rank=item?.rank?.day===day?item.rank.n:0;
    jobs.push({id:t.id,index,need:Math.max(STEP,up(est.minutes-spent)),over:!est.guess&&spent>est.minutes,guess:est.guess,spent,
      from:begin!==null&&(!isToday||begin>now)?begin:null,until:until!==null&&until>start?until:null,
      limit:overdue?null:due,overdue,
      rank:running!==t.id?rank:active?-1e9:rank||-.5,priority:priorityRank[t.priority]??1});
  });
  // Mở máy lúc nửa đêm: việc xếp từ sáng, trừ khi đang làm dở hoặc có hạn, có hẹn ngay trong đêm.
  if(isToday&&now<NIGHT&&end>NEW_DAY_START&&!active&&![...fixed.map(b=>b.start),...jobs.map(j=>j.limit??NEW_DAY_START)].some(m=>m<NEW_DAY_START))start=NEW_DAY_START;
  fixed.sort((a,b)=>a.start-b.start||a.end-b.end);
  fixed.forEach((b,i)=>{if(fixed.some((o,j)=>j!==i&&o.start<b.end&&b.start<o.end))b.clash=true;});
  let rest=restOf(s,day);
  if(rest&&rest[1]<=(isToday?now:start))rest=null;
  // Đang làm lấn vào giờ nghỉ thì chỉ việc đang chạy được lấn, và chỉ đúng phần nó còn cần.
  const job=active&&jobs.find(j=>j.id===running);
  if(rest&&job&&rest[0]<=start)rest=start+job.need+STEP<=rest[1]?[start+job.need,rest[1]]:null;
  const walls=rest?[...fixed,{start:rest[0],end:rest[1]}].sort((a,b)=>a.start-b.start||a.end-b.end):fixed;
  jobs.sort((a,b)=>a.rank-b.rank||b.overdue-a.overdue||a.priority-b.priority||a.index-b.index);
  const result=arrange(jobs,walls,start,Math.max(start,end));
  const blocks=fixed.map(b=>({...b,kind:'fixed'}));
  for(const job of jobs)(result.placed.get(job.id)??[]).forEach(({start,end,work,breaks},i,all)=>
    blocks.push({kind:'flow',id:job.id,start,end,work,breaks,part:all.length>1?[i+1,all.length]:null,guess:job.guess}));
  blocks.sort((a,b)=>a.start-b.start||a.end-b.end);
  const impossible=result.late.map(job=>({id:job.id,need:job.need,limit:job.limit,have:
    freeBefore([...blocks.filter(b=>b.id!==job.id),...(rest?[{start:rest[0],end:rest[1]}]:[])].sort((a,b)=>a.start-b.start),Math.max(start,job.from??0),Math.min(end,job.limit))}));
  const free=result.gaps.reduce((n,[a,b])=>n+b-a,0);
  return {day,isToday,now,start,end,blocks,past,rest,walls,resting:Boolean(isToday&&rest&&rest[0]<=now&&!active&&!fixed.some(b=>b.start<=now&&b.end>now)),jobs:new Map(jobs.map(j=>[j.id,j])),fixed,order:result.order,
    out:result.out.filter(j=>!impossible.some(row=>row.id===j.id)).map(j=>j.id),impossible,free,gaps:result.gaps,runningFixed,...(runningFixed||jobs.some(j=>j.id===running)?{running,session}:{running:null,session:null}),
    need:jobs.reduce((n,j)=>n+spanOf(j.need,true),0),room:freeBefore(walls,start,Math.max(start,end)),pace};
}

const titleOf=(s,id)=>s.tasks.find(t=>t.id===id)?.title??'';
export function nextStep(s,plan){
  const {blocks,start,now,running}=plan;
  const job=plan.runningFixed??(running&&plan.jobs.get(running));
  if(job)return {id:running,kind:plan.session.status,why:'',job};
  const first=blocks[0];
  // Còn giờ mà không việc nào vừa chỗ: việc dài hơn cả ngày, hoặc chỉ còn một quãng ngắn. Khác hẳn với đã hết ngày.
  if(!first&&!plan.past.length&&plan.end>plan.start&&plan.order.length&&(plan.out.length||plan.impossible.length)){
    const job=plan.order[0];
    return {id:job.id,kind:'tight',job,why:'Cần '+spanLabel(job.need)+', trước '+clockLabel(plan.end)+' chỉ còn '+spanLabel(plan.room)+' trống.'};
  }
  if(!first)return plan.past.length||plan.out.length||plan.impossible.length?
    {id:plan.past[0]?.id??plan.impossible[0]?.id??plan.out[0],kind:plan.past.length?'past':'late',why:''}:null;
  if(first.kind==='fixed'){
    if(first.start<=now)return {id:first.id,kind:'fixed',block:first,why:'Giờ hẹn từ '+clockLabel(first.start)+' tới '+clockLabel(first.end)+'.'};
    return {id:first.id,kind:'wait',block:first,why:'Trống tới '+clockLabel(first.start)+'.'};
  }
  if(plan.resting)return {id:first.id,kind:'rest',block:first,why:'Giờ nghỉ tới '+clockLabel(plan.rest[1])+'.'};
  if(first.start>Math.min(start,up(now)))return {id:first.id,kind:'wait',block:first,why:'Trống tới '+clockLabel(first.start)+'.'};
  const row=plan.jobs.get(first.id),t=s.tasks.find(x=>x.id===first.id);
  const upcoming=plan.fixed.find(b=>b.start>=first.end),latest=row.limit===null?null:latestStart(row,plan);
  let why='Đứng đầu trong thứ tự bạn ghi.';
  if(row.spent)why='Đang làm dở, đã được '+spanLabel(row.spent)+'.';
  if(row.rank<0)why='Bạn chọn làm việc này trước.';
  else if(row.overdue)why='Đã qua hạn '+(t.due&&t.due<plan.day?Number(t.due.slice(8))+'/'+Number(t.due.slice(5,7)):clockLabel(itemOf(s,t.id).by))+'.';
  else if(row.limit!==null&&latest!==null)why='Cần xong trước '+clockLabel(row.limit)+'. Muộn nhất '+clockLabel(latest)+' phải bắt tay vào.';
  else if(t.priority==='Cao')why='Bạn đánh dấu việc này là gấp.';
  else if(first.part)why='Làm phần đầu '+spanLabel(first.work)+', phần còn lại sau '+(upcoming&&(!plan.rest||upcoming.start<plan.rest[0]||plan.rest[0]<first.end)?titleOf(s,upcoming.id):'giờ nghỉ')+'.';
  else if(row.until!==null)why='Bạn muốn làm việc này buổi '+itemOf(s,t.id).part+'.';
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
function lift(s,t,day,now=day){
  const next={...s,dongNgay:structuredClone(s.dongNgay??fresh())},items=next.dongNgay.items;
  const ranks=Object.values(items).filter(x=>x.rank?.day===day).map(x=>x.rank.n);
  items[t.id]={...(items[t.id]??blank(t.period==='once'?plannedDay(s,t,now):'')),rank:{day,n:Math.min(0,...ranks)-1}};
  return next;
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
    return t.period==='once'&&j.limit===null&&!j.overdue&&j.rank>=0&&j.id!==plan.running;
  }).reverse().sort((a,b)=>(a.until!==null)-(b.until!==null)||b.priority-a.priority); // việc đã hẹn một buổi thì dời sau cùng
  // Ít việc phải dời nhất trước; trong cùng số việc, dời việc người chơi xếp sau và ít gấp hơn.
  const test=set=>planDay(withMoves(s,set.map(j=>({id:j.id,to:''}))),d);
  const pick=pool=>{
    const single=pool.find(j=>clean(test([j])));
    if(single)return [single];
    for(let i=0;i<pool.length&&pool.length<=16;i++)for(let k=i+1;k<pool.length;k++)
      if(clean(test([pool[i],pool[k]])))return [pool[i],pool[k]];
    const set=[];
    let left=troubles;
    for(const j of pool){
      const n=size(test([...set,j]));
      if(n<left){set.push(j);left=n;}
      if(!left)break;
    }
    return set.length?set:null;
  };
  // Việc đang được mời làm ngay chỉ bị khuyên dời khi dời các việc khác không giải quyết hết.
  const lead=plan.blocks[0]?.kind==='flow'?plan.blocks[0].id:null,rest=movable.filter(j=>j.id!==lead);
  let chosen=pick(rest);
  if(lead&&rest.length<movable.length&&(!chosen||size(test(chosen)))){
    const all=pick(movable);
    if(all&&(!chosen||size(test(all))<size(test(chosen))))chosen=all;
  }
  // Hạn lỡ vì một việc được đặt trước hoặc vì giờ nghỉ: nói ra và để người chơi chọn, không tự lấn.
  const better=p=>p.impossible.length<plan.impossible.length&&size(p)<=troubles;
  for(const row of plan.impossible.slice(0,2)){
    const t=s.tasks.find(x=>x.id===row.id);
    if(!better(planDay(lift(s,t,plan.day),d)))continue;
    options.push({type:'first',id:row.id});break;
  }
  // Mọi việc còn lại đều có hạn mà vẫn thiếu giờ: một buổi lặp lại là thứ bỏ được hôm nay mà không mất gì.
  if(!chosen)for(const j of [...plan.order].reverse()){
    const t=s.tasks.find(x=>x.id===j.id);
    if(!recurring(t)||j.id===plan.running||plan.impossible.some(x=>x.id===j.id))continue;
    const after=planDay({...s,tasks:s.tasks.map(x=>x===t?{...t,skips:[...(t.skips??[]),plan.day]}:x)},d);
    if(size(after)<troubles){options.push({type:'skip',id:j.id,left:size(after)});break;}
  }
  if(plan.rest&&plan.impossible.length&&better(planDay({...s,dongNgay:{...(s.dongNgay??fresh()),noRest:plan.day}},d)))options.push({type:'rest'});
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

// ---- Khép ngày: đối chiếu hôm nay, nhìn trước ngày mai. Chỉ đọc, không lưu thêm gì. ----
export function nightTurn(d=new Date()){
  const day=today(d),night=minuteOf(d)<NIGHT;
  return night?{night,done:shiftDay(day,-1),next:day}:{night,done:day,next:shiftDay(day,1)};
}
export function nextDayPlan(s,d=new Date()){
  const {night,next}=nightTurn(d);
  if(!night)return planDay(s,d,next);
  const [y,m,x]=next.split('-').map(Number);
  return planDay(s,new Date(y,m-1,x,NEW_DAY_START/60),next);
}
// Thời gian thật là số phút người chơi đã xác nhận trong phiếu tập trung, không phải số đồng hồ tự đoán.
export function dayReview(s,day){
  let done=0,seconds=0;
  for(const g of Object.values(s.grants)){
    if(g.type==='task'&&g.day===day)done++;
    else if(g.type==='focus'&&workDay(g)===day)seconds+=secondsOf(g);
  }
  const compared=[];
  for(const t of s.tasks){
    if(!t.minutes||modeOf(t)!=='check'||!inDay(t))continue;
    const grant=s.grants[t.id+(recurring(t)?':'+day:':all')];
    if(grant?.type!=='task'||grant.day!==day)continue;
    const real=Math.floor(focusRows(s,t).filter(g=>!recurring(t)||workDay(g)===day).reduce((n,g)=>n+secondsOf(g),0)/60);
    if(real)compared.push({id:t.id,estimate:t.minutes,real,off:Math.abs(real-t.minutes)>=Math.max(10,t.minutes*.25)});
  }
  compared.sort((a,b)=>Math.abs(b.real-b.estimate)-Math.abs(a.real-a.estimate));
  return {day,done,minutes:Math.floor(seconds/60),compared};
}
// Khoảng trống từ 15 phút mà không việc nào vừa: việc có thể khởi động trước một phần. Buổi hẹn giữ nguyên giờ.
export function warmUp(s,plan,next){
  if(next?.kind!=='wait'||next.block.kind!=='fixed'||next.block.start-plan.now<15||plan.now<NIGHT||plan.resting)return null;
  return plan.order.find(j=>j.need>next.block.start-plan.now&&(j.from===null||j.from<=plan.now))??null;
}
// Việc một lần chưa tới lượt, không có hạn hôm nay: có thể để sang mai trong một chạm.
export const leftToday=(s,plan)=>plan.order.filter(j=>j.id!==plan.running&&j.limit===null&&!j.overdue&&s.tasks.find(t=>t.id===j.id).period==='once').map(j=>j.id);

// ---- Các nhóm việc ngoài dòng ngày ----
export function shelves(s,d=new Date()){
  const day=today(d),left=[],open=[],ahead=[],done=[],rested=[],over=[];
  for(const t of s.tasks){
    if(!inDay(t))continue;
    const grant=current(s,t,d);
    if(grant){if(grant.day===day)done.push(t);continue;}
    if(t.period!=='once'){
      if(ended(t,day))over.push(t);
      else if(t.start>day&&!pausedAt(t,day))ahead.push({task:t,day:t.start});
      else if(!available(t,d,s)&&(t.skips?.includes(day)||isRest(s,day)&&!pausedAt(t,day)))rested.push(t);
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
  return {left,open,ahead,done,rested,over};
}

// ---- Ghi, sửa, dời ----
export const fresh=()=>({v:1,end:DAY_END,items:{}});
const blank=(day='')=>({day,at:null,by:null,from:null,rank:null});
const itemFrom=x=>({day:x.day,at:x.at,by:x.by,from:x.from,rank:null,...(x.part?{part:x.part}:{})});
export function choose(item,useAlt){
  if(!useAlt||!item.alt)return item;
  const back=Object.fromEntries(Object.keys(item.alt.set).map(k=>[k,item[k]]));
  return {...item,...item.alt.set,dayGuess:false,alt:{set:back,text:'Đổi lại như cũ'}};
}
// Câu sửa hiện ngày bắt đầu khi nó còn ảnh hưởng tới lịch; đã hiện mà người chơi xoá đi thì là muốn bỏ.
export const shownStart=(t,day)=>recurring(t)&&t.start&&(t.start>day||t.period==='interval')?t.start:'';
function startAfterEdit(t,x,day){
  if(x.start)return x.start;
  if(x.period==='once')return t.start&&(recurring(t)||x.day&&t.start>x.day)?'':t.start;
  return recurring(t)&&t.start<=day?t.start:'';
}
const LIMIT_TITLE='Mỗi dòng cần một tên việc.';
export function draftTask(x){
  if(!x.title)throw Error(LIMIT_TITLE);
  return {...quickTaskData(x.title),period:x.period,weekdays:x.weekdays,repeatEvery:x.repeatEvery,minutes:x.minutes,
    due:x.due,priority:x.priority,horizon:'custom',start:x.start??''};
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
  // Hẹn của ngày khác cũng phải báo trùng ngay lúc gõ.
  const clash=plan.fixed.filter(b=>ids.includes(b.id)&&b.clash).map(b=>b.id);
  for(const day of new Set(ids.map(id=>itemOf(next,id)).filter(x=>x.at!==null&&x.day>plan.day).map(x=>x.day)))
    for(const b of planDay(next,d,day).fixed)if(b.clash&&ids.includes(b.id)&&!clash.includes(b.id))clash.push(b.id);
  return {plan,ids,pushed:bad(plan).filter(id=>!before.has(id)&&!ids.includes(id)),unfit:bad(plan).filter(id=>ids.includes(id)),
    clash,state:next};
}

export const dayActions=new Set(['dayAdd','dayEdit','dayMove','dayForget','dayFirst','dayLater','dayClose','dayLate','dayPace','dayRest','dayStart','dayStop','dayDone']);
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
  if(item?.day&&item.at===null&&due&&item.day>due)item.day=due;
}
// Ảnh chụp lúc mở biểu mẫu hoặc mời hoàn tác; so lại trong khóa ghi để không đè lên sửa đổi ở tab khác.
export function daySnapshot(s,ids){
  const keys=new Set(ids);
  return JSON.stringify([
    s.tasks.filter(t=>keys.has(t.id)).map(t=>[t,itemOf(s,t.id)]),
    Object.entries(s.grants).filter(([k,g])=>keys.has(g.task)||keys.has(k.slice(0,k.lastIndexOf(':')))),
    keys.has(s.timer?.linked?.id)?s.timer.id:null
  ]);
}
export function checkGuard(s,guard){
  if(guard&&guard.value!==daySnapshot(s,guard.ids))throw Error('Việc đã thay đổi ở nơi khác. Hãy kiểm tra lại trước khi sửa hoặc hoàn tác.');
}
// run(state, action) là bộ máy chung của game, để phần thưởng và liên kết mục tiêu giữ một luật duy nhất.
export function applyDay(original,action,d,id,run){
  const s=structuredClone(original),day=today(d);
  checkGuard(s,action.guard);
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
        start:startAfterEdit(t,x,day)}}).state;
      const item=itemFrom(x);
      // Câu không nói tới ngày thì giữ ngày cũ: sửa tên không được âm thầm dời việc.
      if(action.keepDay!==undefined&&x.dayGuess&&x.day===day&&x.period==='once')item.day=action.keepDay;
      (state.dongNgay??=fresh()).items[t.id]={...item,rank:old?.rank??null};
      return {state,message:'Đã sửa '+x.title+'.'};
    }
    case 'dayMove':{
      const moves=action.moves??[];
      if(!Array.isArray(moves)||!moves.length)throw Error('Chọn việc cần dời.');
      if(action.relief){
        const live=reliefs(s,planDay(s,d),d).find(o=>o.type==='move');
        if(!live||JSON.stringify(live.moves)!==JSON.stringify(moves))throw Error('Lịch đã thay đổi. Hãy xem lại đề xuất dời việc.');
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
      const t=once(s,action.id);
      // Tối chọn việc mở đầu cho ngày mai: cùng một thứ hạng, chỉ khác ngày.
      if(action.type==='dayFirst'&&action.day!==undefined&&action.day!==day){
        if(action.day!==shiftDay(day,1))throw Error('Chỉ chọn được việc mở đầu cho hôm nay hoặc ngày mai.');
        if(!planDay(s,d,action.day).jobs.has(t.id))throw Error('Việc này không nằm trong ngày mai, hoặc đã có giờ hẹn riêng.');
        return {state:lift(s,t,action.day,day),message:'Mai bắt đầu bằng '+t.title+'.'};
      }
      const items=book().items;
      const ranks=Object.values(items).filter(x=>x.rank?.day===day).map(x=>x.rank.n);
      const old=items[t.id]??blank(t.period==='once'?plannedDay(s,t,day):'');
      if(action.type==='dayFirst')return {state:lift(s,t,day),message:t.title+' được đưa lên đầu.'};
      items[t.id]={...old,rank:{day,n:Math.max(0,...ranks)+1}};
      return {state:s,message:'Đã để '+t.title+' xuống sau.'};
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
    case 'dayRest':{
      if(action.today===false){book().noRest=day;return {state:s,message:'Hôm nay không giữ giờ nghỉ.'};}
      const rest=action.rest;
      if(rest!==false&&!validRest(rest))throw Error('Chọn giờ nghỉ dài từ 15 phút đến 4 giờ.');
      book().rest=rest;delete s.dongNgay.noRest;
      return {state:s,message:rest?'Giữ giờ nghỉ '+clockLabel(rest[0])+' tới '+clockLabel(rest[1])+'.':'Không giữ giờ nghỉ cố định.'};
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
      let before=null;
      // Phiên đã tới mốc hai giờ mà việc chưa xong: ghi phần ấy rồi mở phiên mới cho chính nó.
      const again=state.timer?.linked?.id===t.id;
      if(again&&state.timer.status!=='review')throw Error('Việc này đang làm dở.');
      if(state.timer){
        // Đổi việc giữa chừng: ghi phần đã làm của việc cũ rồi mới bắt đầu việc mới.
        const old=state.timer.linked;
        if(!old||!state.tasks.some(x=>x.id===old.id))throw Error('Bạn đang trong một phiên Bế quan. Khép phiên đó trước.');
        before=applyDay(state,{type:'dayStop',id:old.id,client:action.client},d,id,run);
        state=before.state;
      }
      const plan=state.focusPlan;
      state=run(state,{type:'focusStart',minutes:120,mode:'continuous',task:t.id,client:action.client}).state;
      // Bắt đầu nhanh không đổi thói quen đồng hồ người chơi đã chọn ở màn Tập trung.
      if(plan)state.focusPlan=plan;
      else delete state.focusPlan;
      if(t.period==='once'&&plannedDay(state,t,day)!==day)put(state,state.tasks.find(x=>x.id===t.id),day);
      return {state,message:again?'Đã ghi phần vừa rồi. Làm tiếp '+t.title+'.':before?'Đã cất phần dở. Bắt đầu '+t.title+'.':'Bắt đầu '+t.title+'.',...(before?{tuHanh:before.tuHanh}:{})};
    }
    case 'dayStop':
    case 'dayDone':{
      const t=once(s,action.id),results=[];
      let worked=0;
      let state=s;
      const step=x=>{const r=run(state,x);state=r.state;results.push(r);};
      const timer=s.timer;
      if(timer?.phase==='focus'&&timer.linked?.id===t.id){
        if(action.type==='dayDone'&&recurring(t)&&timer.linked.day!==day)throw Error('Phiên thuộc ngày trước. Hãy khép phiên trước khi ghi việc của hôm nay.');
        if(timer.status!=='review')step({type:'focusEnd',id:timer.id,client:action.client});
        const ready=state.timer;
        if(ready.uncertain>=60000)throw Error('Có khoảng thời gian máy không chắc bạn đang làm. Hãy xem lại phiên trước.');
        worked=Math.floor(ready.elapsed/60000);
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
      return {state,message:results.map(r=>r.message).filter(m=>m&&m!=='Xác nhận phần thời gian vừa tập trung.').join(' ').slice(0,300),tuHanh,worked};
    }
  }
  throw Error('Thao tác không hợp lệ.');
}

const validRest=r=>Array.isArray(r)&&r.length===2&&r.every(v=>Number.isInteger(v)&&v>=0&&v<=1439)&&r[1]-r[0]>=15&&r[1]-r[0]<=240;
export function validDongNgay(s){
  const n=s.dongNgay;
  if(n===undefined)return true;
  const obj=o=>o!==null&&typeof o==='object'&&!Array.isArray(o);
  const minute=(v,max=1439)=>Number.isInteger(v)&&v>=0&&v<=max;
  if(!obj(n)||n.v!==1||!minute(n.end)||n.end<360||(n.pace!==undefined&&n.pace!==true)||(n.rest!==undefined&&n.rest!==false&&!validRest(n.rest))||(n.noRest!==undefined&&!validDay(n.noRest))||!obj(n.items)||
    (n.late!==undefined&&!(obj(n.late)&&validDay(n.late.day)&&minute(n.late.end))))return false;
  const rows=Object.entries(n.items);
  return rows.length<=20000&&rows.every(([id,x])=>safeId(id)&&obj(x)&&(x.day===''||validDay(x.day))&&
    ['at','by','from'].every(k=>x[k]===null||minute(x[k]))&&(x.part===undefined||Object.hasOwn(PARTS,x.part))&&
    (x.rank===null||obj(x.rank)&&validDay(x.rank.day)&&Number.isInteger(x.rank.n)&&Math.abs(x.rank.n)<=1e6));
}
