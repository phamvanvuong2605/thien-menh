import {difficulties,fields,periods,priorities} from './content.js';

const dateKey=d=>[d.getFullYear(),d.getMonth()+1,d.getDate()].map((n,i)=>String(n).padStart(i?2:4,'0')).join('-');
export const today=(d=new Date())=>dateKey(d);
export function dayDate(day){
  const date=new Date(day+'T12:00:00');
  return date;
}
export const validDay=day=>typeof day==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(day)&&
  Number.isFinite(dayDate(day).getTime())&&dateKey(dayDate(day))===day;
// Wall-clock time on the explicitly selected civil deadline, not a timestamp.
export const validDueTime=value=>typeof value==='string'&&value.length===5&&/^(?:[01]\d|2[0-3]):[0-5]\d$/.test(value);
const civilDay=day=>Date.parse(day+'T00:00:00Z')/86400000;
export const daysBetween=(a,b)=>civilDay(b)-civilDay(a);
export function shiftDay(day,count){
  const d=dayDate(day);
  d.setDate(d.getDate()+count);
  return today(d);
}
export const mondayOf=(d=new Date())=>shiftDay(today(d),-(d.getDay()+6)%7);
export const recurring=task=>!['long','once'].includes(task.period);
export const modes={check:'Đánh dấu hoàn thành',count:'Theo số lượng',minutes:'Theo số phút',percent:'Theo tỷ lệ',steps:'Theo các bước'};
export const horizons={week:'Tuần',month:'Tháng',quarter:'Quý',year:'Năm',multi:'Nhiều năm',open:'Không thời hạn',custom:'Tự chọn'};
export function horizonEnd(horizon,day){
  if(horizon==='custom'||horizon==='open'||!day)return '';
  const d=dayDate(day), y=d.getFullYear(),m=d.getMonth();
  if(horizon==='week')return shiftDay(mondayOf(d),6);
  if(horizon==='month')return today(new Date(y,m+1,0,12));
  if(horizon==='quarter')return today(new Date(y,m-m%3+3,0,12));
  return today(new Date(y+(horizon==='multi'?2:0),11,31,12));
}
export function cycle(task,d=new Date()){
  if(!recurring(task))return 'all';
  if(task.period==='weekly')return mondayOf(d);
  if(task.period==='monthly')return today(d).slice(0,7)+'-01';
  return today(d);
}
export const key=(task,d)=>task.id+':'+cycle(task,d);
export const current=(s,task,d)=>s.grants[key(task,d)]?.type==='task'?s.grants[key(task,d)]:null;
export const isRest=(s,day)=>s?.rest?.some(({from,to})=>day>=from&&day<=to)??false;
export const pausedAt=(task,day)=>(task.pauses??[]).some(({from,to})=>day>=from&&(!to||day<to));
export const paused=task=>Boolean(task.pauses?.length&&!task.pauses.at(-1).to);
// Empty start is valid on legacy tasks. Only this explicit flag means inbox.
export const isUnplanned=task=>task?.unplanned===true;
export function available(task,d=new Date(),s){
  const day=today(d);
  if(isUnplanned(task)||(task.start&&task.start>day)||pausedAt(task,day)||task.skips?.includes(day))return false;
  if(task.weekStart&&(mondayOf(d)!==task.weekStart||task.due&&day>task.due))return false;
  if(recurring(task)&&isRest(s,day))return false;
  if(task.period==='weekdays')return task.weekdays.includes(d.getDay());
  if(task.period==='interval'){
    const distance=daysBetween(task.start||task.created,day);
    return distance>=0&&distance%task.repeatEvery===0;
  }
  return true;
}
export function lookupField(s,task){
  return s.groups?.find(g=>g.id===task.group)?.attribute??fields[task.field];
}
export const modeOf=task=>task.mode??(task.period==='long'?'count':'check');
export function entryOf(task,d){
  if(!recurring(task))return {value:task.progress??0,steps:task.checked??[]};
  return task.entries?.[cycle(task,d)]??{value:0,steps:[]};
}
export const creditedPart=(receipt,link)=>receipt.retracted?0:Math.floor(link.amount*receipt.remaining/receipt.amount);
export function linkedProgress(state,goal,d=new Date()){
  const period=cycle(goal,d);
  const older=goal.period==='long'?Object.values(state.grants).reduce((sum,g)=>sum+(g.goal===goal.id?(g.contribution??0):0),0):0;
  return (state.journeyWork??[]).reduce((sum,row)=>{
    const link=row.links.find(link=>link.task===goal.id&&link.cycle===period);
    return sum+(link?creditedPart(row,link):0);
  },older);
}
export function progressOf(state,task,d){
  const {value}=entryOf(task,d);
  if(modeOf(task)==='check')return current(state,task,d)?1:0;
  if(task.period==='long'||task.period==='weekly')return Math.min(task.target,value+linkedProgress(state,task,d));
  return value;
}
export function canPlanLink(source,target){
  if(!target||isUnplanned(source)||source.id===target.id||source.period==='long'||!['long','weekly'].includes(target.period)||
    source.period==='weekly'&&target.period==='weekly'||['check','steps'].includes(modeOf(target)))return false;
  if(!source.flow)return target.period==='long';
  if(source.flow==='fixed')return source.period!=='weekly';
  const mode=modeOf(source);
  return mode===modeOf(target)&&['minutes','count','percent'].includes(mode)&&
    (mode!=='count'||source.unit.trim().toLocaleLowerCase('vi')===target.unit.trim().toLocaleLowerCase('vi'));
}
export const countsToday=task=>!isUnplanned(task)&&['daily','weekdays','once','interval'].includes(task.period);
export function dailyProgress(s,d=new Date()){
  const tasks=s.tasks.filter(t=>['daily','weekdays','interval'].includes(t.period)&&
    (available(t,d,s)||current(s,t,d)));
  return {done:tasks.filter(t=>current(s,t,d)).length,total:tasks.length};
}
export const smallText=(value,max)=>typeof value==='string'&&value.length<=max;
export const safeId=value=>smallText(value,80)&&/^[A-Za-z0-9_-]+$/.test(value);

export function taskInput(raw){
  const title=String(raw.title??'').trim(), notes=String(raw.notes??'').trim(), description=String(raw.description??'').trim();
  const {field,period,priority}=raw;
  const difficulty=Number(raw.difficulty), mode=modeOf(raw);
  const unit=mode==='minutes'?'phút':mode==='percent'?'%':String(raw.unit??'').trim();
  const steps=mode==='steps'?(Array.isArray(raw.steps)?raw.steps:String(raw.steps??'').split(/\r?\n/))
    .map(step=>typeof step==='string'?step.trim():null).filter(step=>step!==''):[];
  const target=mode==='steps'?steps.length:mode==='percent'?100:mode==='check'?1:Number(raw.target);
  const start=raw.start||'',due=period==='long'&&raw.horizon==='open'?'':raw.due||'';
  const dueTime=raw.dueTime===undefined?'':raw.dueTime;
  if(dueTime!==''&&(!validDueTime(dueTime)||period!=='once'||!validDay(due)))
    throw Error('Chỉ chọn giờ hạn cho việc một lần đã có ngày hạn.');
  const minutes=Number(raw.minutes||0);
  const weekdays=period==='weekdays'?[...new Set((Array.isArray(raw.weekdays)?raw.weekdays:[]).map(Number))].sort((a,b)=>a-b):[];
  const repeatEvery=period==='interval'?Number(raw.repeatEvery):1;
  const horizon=period==='long'?(raw.horizon||'custom'):'custom';
  const milestones=period==='long'?(Array.isArray(raw.milestones)?raw.milestones:String(raw.milestones??'').split(/[,\s]+/).filter(Boolean))
    .map(Number).sort((a,b)=>a-b):[];
  const goal=period!=='long'?(raw.goal||''):'';
  const contribution=goal?Number(raw.contribution||1):0;
  const group=raw.group||'';
  const flow=goal&&raw.flow||'';
  const reason=String(raw.reason??'').trim();
  const hour=mode==='minutes'&&raw.displayUnit==='hours';
  const weekStart=raw.weekStart||'';
  const unplanned=raw.unplanned;
  if(unplanned!==undefined&&(unplanned!==true||period!=='once'||mode!=='check'||
    Boolean(start||due||dueTime||weekStart||goal||raw.flow)))
    throw Error('Việc chưa xếp ngày là việc một lần, chưa có ngày làm, hạn chót hoặc liên kết mục tiêu.');
  const validInt=(v,min,max)=>Number.isInteger(v)&&v>=min&&v<=max;
  if(!title||title.length>100||notes.length>1000||description.length>1000||unit.length>20||
    !Object.hasOwn(fields,field)||!Object.hasOwn(periods,period)||!priorities.includes(priority)||
    !validInt(difficulty,0,difficulties.length-1)||!Object.hasOwn(modes,mode)||!validInt(target,1,600000)||
    !validInt(minutes,0,1440)||!validInt(repeatEvery,1,365)||
    (period==='weekdays'&&(!weekdays.length||!weekdays.every(day=>validInt(day,0,6))))||
    (period==='long'&&mode==='check')||!Object.hasOwn(horizons,horizon)||
    steps.length>30||steps.some(step=>!smallText(step,100))||
    milestones.length>25||milestones.some((v,i)=>!validInt(v,1,target)||v===milestones[i-1])||
    reason.length>400||(flow&&!['actual','fixed'].includes(flow))||
    (weekStart&&(period!=='weekly'||!validDay(weekStart)||weekStart!==mondayOf(dayDate(weekStart))||
      [start,due].some(value=>value&&(!validDay(value)||mondayOf(dayDate(value))!==weekStart))))||
    (goal&&(!safeId(goal)||!validInt(contribution,1,600000)))||(group&&!safeId(group))||
    (start&&!validDay(start))||(due&&!validDay(due))||(start&&due&&start>due))
    throw Error('Kiểm tra tên, lịch, kiểu hoàn thành và chỉ tiêu của mục tiêu.');
  return {title,notes,description,field,group,period,priority,difficulty,mode,target,unit,start,due,minutes,steps,weekdays,repeatEvery,horizon,milestones,goal,contribution,
    ...(unplanned?{unplanned:true}:{}),...(dueTime?{dueTime}:{}),...(flow?{flow}:{}),...(hour?{displayUnit:'hours'}:{}),...(reason?{reason}:{}),...(weekStart?{weekStart}:{})};
}
