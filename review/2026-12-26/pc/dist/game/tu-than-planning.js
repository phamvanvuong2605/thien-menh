// No second todo database. These selectors use native receipts and cycles.
import {available,countsToday,current,dayDate,isRest,isUnplanned,modeOf,progressOf,shiftDay,today,validDay} from './tasks.js';
import {priorities} from './content.js';

export function captureTask(title,options={},d=new Date()){
  const {field='Công việc',priority='Vừa',minutes=0,start=today(d),due='',dueTime='',period='once'}=options;
  const unplanned=options.unplanned===true;
  return {title:String(title??'').trim(),field,priority,minutes,start:unplanned?'':start,due:unplanned?'':due,
    period:unplanned?'once':period,mode:'check',difficulty:1,
    ...(unplanned?{unplanned:true}:period==='once'&&due&&dueTime?{dueTime}:{})};
}

const planned=t=>t.start||t.created||'';
const rank=(t,day)=>t.due&&t.due<=day?0:t.priority==='Cao'?1:t.priority==='Vừa'?2:3;
export function estimate(s,t,d=new Date()){
  if(modeOf(t)==='minutes')return Math.max(0,t.target-progressOf(s,t,d));
  return Number(t.minutes)||0;
}
export function dayPlan(s,day,d=new Date()){
  const now=today(d),date=dayDate(day),open=[],done=[],arrivals=[];
  let minutes=0,unknown=0;
  for(const task of s.tasks){
    const grant=current(s,task,date);
    if(grant){
      if(grant.day===day){
        const reachedByChildren=grant.aggregate||['long','weekly'].includes(task.period)&&grant.previousProgress===undefined;
        (reachedByChildren?arrivals:done).push(task);
      }
      continue;
    }
    // No retroactive fiction. Tomorrow shows only scheduled work, not all
    // today's unfinished tasks projected repeatedly onto each future day.
    if(day<now||!available(task,date,s))continue;
    const due=task.due&&(day===now?task.due<=day:task.due===day);
    if(!countsToday(task)&&!due)continue;
    if(day>now&&task.period==='once'&&planned(task)!==day)continue;
    open.push(task);
    const n=estimate(s,task,date);
    if(n)minutes+=n;
    else ++unknown;
  }
  open.sort((a,b)=>rank(a,day)-rank(b,day)||(a.due||'9999-12-31').localeCompare(b.due||'9999-12-31')||
    (a.dueTime||'24:00').localeCompare(b.dueTime||'24:00')||priorities.indexOf(b.priority)-priorities.indexOf(a.priority));
  return {open,done,arrivals,rest:isRest(s,day),minutes,unknown};
}
export function todayPlan(s,d=new Date()){return dayPlan(s,today(d),d);}
export function sevenDays(s,first=today(),d=new Date()){
  const rows=Array.from({length:7},(_,i)=>{
    const day=shiftDay(first,i);
    return {day,...dayPlan(s,day,d),deadlines:[]};
  });
  for(const t of s.tasks){
    const row=rows.find(r=>r.day===t.due);
    if(row&&!row.open.includes(t)&&!current(s,t,dayDate(row.day))&&row.day>=today(d))row.deadlines.push(t);
  }
  return rows;
}
export const plainText=text=>String(text??'').toLocaleLowerCase('vi').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/đ/g,'d').replace(/\s+/g,' ').trim();
export const matches=(text,query)=>plainText(query).split(' ').every(word=>plainText(text).includes(word));

export function moveOnce(s,task,start,d){
  if(!task||task.period!=='once'||current(s,task,d))throw Error('Chỉ xếp lại được việc một lần chưa hoàn thành.');
  if(!validDay(start)||start<today(d))throw Error('Chọn từ hôm nay trở đi.');
  if(task.due&&start>task.due)throw Error('Ngày làm nằm sau hạn chót. Hãy sửa hạn nếu cần.');
  if(s.timer?.linked?.id===task.id)throw Error('Kết thúc phiên tập trung trước khi hẹn lại.');
  const wasUnplanned=isUnplanned(task);
  if(task.start===start&&!wasUnplanned)return null;
  task.start=start;
  if(wasUnplanned)delete task.unplanned;
  return wasUnplanned?'Đã xếp ngày làm. Chưa giữ khung giờ.':'Đã xếp lại ngày làm. Hạn chót và tiến độ không đổi.';
}
export function projectData(data,d){
  const target=Number(data.target),unit=String(data.unit??'').trim(),step=String(data.step??'').trim();
  const contribution=Number(data.contribution??1);
  if(!unit||!Number.isInteger(target)||target<1||target>600000||!step||!Number.isInteger(contribution)||contribution<1||contribution>target)
    throw Error('Kiểm tra đơn vị, đích đến, bước đầu và mức đóng góp.');
  const goal={...captureTask(data.title,{field:data.field,period:'long',due:data.due||''},d),
    target,mode:'count',unit,horizon:data.due?'custom':'open',reason:data.reason};
  const child={...captureTask(step,{field:data.field,minutes:data.minutes||0},d),flow:'fixed',contribution};
  return {goal,child};
}
