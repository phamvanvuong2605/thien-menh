import {fields} from './content.js';
import {available,canPlanLink,current,cycle,dayDate,daysBetween,entryOf,horizonEnd,isRest,key,linkedProgress,lookupField,mondayOf,modeOf,progressOf,recurring,shiftDay,taskInput,today,validDay} from './tasks.js';
import {taskReward} from './economy.js';
import {inventory} from './character.js';
import {forwardedWork,recordWork,removeWork,retractFixed,trackedWork,workRows} from './journey-work.js';

const hasRecords=(s,task)=>Object.keys(s.grants).some(id=>id.startsWith(task.id+':')||id.startsWith('milestone:'+task.id+':'))||
  Object.values(s.grants).some(g=>g.goal===task.id)||workRows(s).some(row=>row.task===task.id||row.links.some(link=>link.task===task.id));
const hasProgress=task=>task.progress>0||Object.values(task.entries??{}).some(e=>e.value>0);
const lockedFields=['period','mode','target','steps','weekdays','repeatEvery','start','milestones','weekStart'];
const financialFields=['field','group','difficulty','priority','minutes'];
const delta=(a,b)=>JSON.stringify(a)!==JSON.stringify(b);

function validateLinks(s,task){
  if(task.group&&!s.groups.some(g=>g.id===task.group))throw Error('Nhóm đã chọn không còn trong sổ.');
  if(task.goal&&!canPlanLink(task,s.tasks.find(t=>t.id===task.goal))){
    throw Error('Chọn nhiệm vụ ở cấp cao hơn với kiểu đo phù hợp.');
  }
}
function plan(s,raw,created){
  const task=taskInput(raw);
  if(task.horizon==='open')task.due='';
  if(task.period==='long'&&!task.due)task.due=horizonEnd(task.horizon,task.start||created);
  if(task.weekStart){task.start||=task.weekStart;task.due||=shiftDay(task.weekStart,6);}
  validateLinks(s,task);
  return task;
}
function stamp(s,task,grant){
  const group=s.groups.find(g=>g.id===task.group)?.name??task.field;
  return {...grant,title:task.title,group};
}
function marker(s,task,d){
  return stamp(s,task,{type:'task',day:today(d),field:lookupField(s,task),small:false,xp:0,stone:0,spirit:0,attribute:false});
}
function setEntry(task,d,entry){
  if(recurring(task)){
    if(modeOf(task)==='check')return;
    task.entries??={};
    const period=cycle(task,d);
    if(entry.value)task.entries[period]=entry;
    else delete task.entries[period];
  }else{
    task.progress=entry.value;
    if(entry.steps.length)task.checked=entry.steps;
    else delete task.checked;
  }
}
export const milestoneKey=(task,point)=>'milestone:'+task.id+':'+point;
export function milestonesOf(task){
  return task.milestones?.length?[...new Set([...task.milestones,task.target])]:[];
}
function settleGoal(s,task,d,before=null){
  const progress=progressOf(s,task,d);
  const points=milestonesOf(task);
  let last=0;
  for(const point of points){
    const id=milestoneKey(task,point);
    if(progress<point)delete s.grants[id];
    else if(!s.grants[id]){
      const reward=taskReward(s,task,d,{part:{from:last,to:point},attribute:point===task.target});
      s.grants[id]={...stamp(s,task,reward),milestone:point};
    }
    last=point;
  }
  const id=key(task,d);
  if(progress<task.target)delete s.grants[id];
  else if(!s.grants[id]){
    s.grants[id]=points.length?marker(s,task,d):stamp(s,task,taskReward(s,task,d));
    if(before){
      s.grants[id].previousProgress=before.value;
      if(before.steps.length)s.grants[id].previousSteps=before.steps;
    }
  }
}
function applyContribution(s,id,d){
  const parent=s.tasks.find(task=>task.id===id&&task.period==='long');
  if(parent)settleGoal(s,parent,d);
}
function settleWeek(s,task,d,before,entry){
  const id=key(task,d);
  const value=modeOf(task)==='check'&&entry?entry.value:progressOf(s,task,d);
  if(value<task.target){delete s.grants[id];return;}
  if(s.grants[id])return;
  const grant=forwardedWork(s,task,d)?marker(s,task,d):stamp(s,task,taskReward(s,task,d));
  if(before){
    grant.previousProgress=before.value;
    if(before.steps.length)grant.previousSteps=before.steps;
  }
  s.grants[id]=grant;
}
function settleRoutes(s,rows){
  const visited=new Set();
  for(const row of rows){
    const d=dayDate(row.day);
    for(const link of row.links){
      const id=link.task+':'+link.cycle;
      if(visited.has(id))continue;
      visited.add(id);
      const target=s.tasks.find(task=>task.id===link.task);
      if(target?.period==='long')settleGoal(s,target,d);
      if(target?.period==='weekly')settleWeek(s,target,d);
    }
  }
}
function setTaskProgress(s,task,d,before,entry){
  setEntry(task,d,entry);
  if(task.period==='long'){settleGoal(s,task,d,before);return;}
  if(task.period==='weekly'&&(!task.goal||task.flow||forwardedWork(s,task,d))){
    settleWeek(s,task,d,before,entry);
    return;
  }
  if(entry.value!==task.target)return;
  const destination=!task.flow&&s.tasks.find(candidate=>candidate.id===task.goal);
  const contributes=destination&&progressOf(s,destination,d)<destination.target;
  const grant=contributes||forwardedWork(s,task,d)?marker(s,task,d):stamp(s,task,taskReward(s,task,d));
  grant.previousProgress=before.value;
  if(before.steps.length)grant.previousSteps=before.steps;
  if(contributes){
    grant.goal=task.goal;
    grant.contribution=task.contribution;
  }
  s.grants[key(task,d)]=grant;
  if(contributes)applyContribution(s,task.goal,d);
}
function releaseEquipment(s){
  const owned=inventory(s);
  for(const [slot,id] of Object.entries(s.equipped)){
    if(!owned.includes(id))delete s.equipped[slot];
  }
}
function advance(s,task,action,d,id,source){
  if(!task||!available(task,d,s)||current(s,task,d))throw Error('Mục tiêu chưa đến ngày, đang nghỉ hoặc đã hoàn thành trong kỳ này.');
  const before=entryOf(task,d),mode=modeOf(task);
  let entry,step;
  if(action.type==='step'){
    const index=Number(action.i);
    step=index;
    if(mode!=='steps'||!Number.isInteger(index)||index<0||index>=task.steps.length)throw Error('Bước không hợp lệ.');
    const marked=before.steps.includes(index);
    if(marked&&s.battle)throw Error('Hãy kết thúc trận đấu trước khi thu hồi tiến độ.');
    const steps=marked?before.steps.filter(i=>i!==index):[...before.steps,index].sort((a,b)=>a-b);
    entry={value:steps.length,steps};
  }else{
    if(mode==='steps')throw Error('Hãy đánh dấu các bước của mục tiêu.');
    const amount=mode==='check'?1:Number(action.amount);
    if(!Number.isSafeInteger(amount)||amount<1||amount>600000)throw Error('Nhập số đơn vị tiến độ hợp lệ.');
    const remaining=task.target-progressOf(s,task,d);
    if(remaining<=0)throw Error('Đã đủ chỉ tiêu cho kỳ này.');
    entry={value:before.value+Math.min(amount,remaining),steps:[]};
  }
  const change=entry.value-before.value;
  let rows=[];
  if(change&&trackedWork(s,task,d)){
    if(change>0){
      const reached=progressOf(s,task,d)+change>=task.target;
      rows=[recordWork(s,task,d,change,reached,id(),source,step)];
    }else rows=[...removeWork(s,task,d,-change,step),...retractFixed(s,task,d)];
  }
  setTaskProgress(s,task,d,before,entry);
  settleRoutes(s,rows);
  if(entry.value<before.value)releaseEquipment(s);
  if(current(s,task,d))return 'Hoàn thành '+task.title+'.';
  return 'Đã ghi tiến độ '+task.title+' · '+progressOf(s,task,d)+' / '+task.target+'.';
}
function undo(s,task,action,d){
  if(s.battle)throw Error('Hãy kết thúc trận đấu trước khi hoàn tác phần thưởng.');
  if(!task)throw Error('Không tìm thấy mục tiêu.');
  const before=entryOf(task,d),grant=current(s,task,d);
  if(grant){
    if(task.period==='long'&&grant.previousProgress===undefined)throw Error('Hãy hoàn tác ở nhiệm vụ đã đóng góp vào mục tiêu.');
    if(task.period==='weekly'&&grant.previousProgress===undefined&&linkedProgress(s,task,d)>0)throw Error('Hãy hoàn tác ở lịch sử đóng góp.');
    const previous=grant.previousProgress??0;
    const rows=[...removeWork(s,task,d,modeOf(task)==='check'?1:Math.max(0,before.value-previous)),...retractFixed(s,task,d)];
    setEntry(task,d,{value:previous,steps:grant.previousSteps??[]});
    delete s.grants[key(task,d)];
    if(task.period==='long'){
      if(progressOf(s,task,d)>=task.target)throw Error('Hãy hoàn tác ở nhiệm vụ đã đóng góp vào mục tiêu.');
      settleGoal(s,task,d);
    }
    if(grant.goal)applyContribution(s,grant.goal,d);
    if(task.period==='weekly'&&modeOf(task)!=='check')settleWeek(s,task,d);
    settleRoutes(s,rows);
  }else{
    const amount=Number(action.amount);
    if(!before.value||!Number.isInteger(amount)||amount<1||modeOf(task)==='steps')throw Error('Nhập số đơn vị tiến độ cần giảm.');
    const value=Math.max(0,before.value-amount),rows=[...removeWork(s,task,d,before.value-value),...retractFixed(s,task,d)];
    setEntry(task,d,{value,steps:[]});
    if(task.period==='long')settleGoal(s,task,d);
    if(task.period==='weekly')settleWeek(s,task,d);
    settleRoutes(s,rows);
  }
  releaseEquipment(s);
  return 'Đã hoàn tác tiến độ và phần thưởng liên quan của '+task.title+'.';
}
function undoWork(s,receipt){
  if(s.battle)throw Error('Hãy kết thúc trận đấu trước khi hoàn tác tiến độ.');
  if(!receipt?.remaining)throw Error('Lần ghi này đã được hoàn tác hoặc không còn.');
  const task=s.tasks.find(t=>t.id===receipt.task),d=dayDate(receipt.day);
  const quantity=receipt.remaining;
  receipt.remaining=0;
  const routes=[receipt];
  if(task){
    const entry=entryOf(task,d),value=Math.max(0,entry.value-quantity);
    setEntry(task,d,{value,steps:entry.steps.filter(index=>index!==receipt.step)});
    const grant=current(s,task,d);
    if(grant?.goal){
      delete s.grants[key(task,d)];
      applyContribution(s,grant.goal,d);
    }
    if(task.period==='long')settleGoal(s,task,d);
    else if(task.period==='weekly')settleWeek(s,task,d,null,{value});
    else if(value<task.target){
      delete s.grants[key(task,d)];
      routes.push(...retractFixed(s,task,d));
    }
  }
  settleRoutes(s,routes);
  releaseEquipment(s);
  return 'Đã hoàn tác lần ghi của '+receipt.title+'.';
}
function copyWeek(s,task,action,d,id){
  if(task.period!=='weekly'||!validDay(action.week)||mondayOf(dayDate(action.week))!==action.week||
    task.weekStart&&task.weekStart!==action.week)throw Error('Chọn một tuần hợp lệ để sao chép.');
  const end=shiftDay(action.week,6),next=shiftDay(action.week,7);
  const mode=modeOf(task),sourceDay=dayDate(action.week);
  const missing=task.target-progressOf(s,task,sourceDay);
  const carry=action.type==='carryWeek';
  if(carry&&(today(d)<=end||!missing))throw Error('Chỉ chuyển phần còn lại của tuần đã kết thúc.');
  if(s.tasks.some(other=>other.weekCopy?.task===task.id&&other.weekCopy?.week===action.week)){
    throw Error('Đã có bản sao của nhiệm vụ cho tuần tiếp theo.');
  }
  const remainder=carry&&mode==='steps'?task.steps.filter((_,i)=>!entryOf(task,sourceDay).steps.includes(i)):task.steps;
  const raw={...task,start:next,due:shiftDay(next,6),weekStart:next,steps:remainder,target:carry?missing:task.target};
  if(carry&&mode==='percent'){
    raw.mode='count';raw.unit='điểm phần trăm';
    if(!canPlanLink(raw,s.tasks.find(item=>item.id===raw.goal))){raw.goal='';raw.flow='';}
  }
  const copy=plan(s,raw,today(d));
  s.tasks.push({...copy,id:id(),created:today(d),progress:0,weekCopy:{task:task.id,week:action.week}});
  return carry?'Đã lên lịch phần chưa ghi cho tuần kế tiếp.':'Đã sao chép sang tuần kế tiếp.';
}
function planRest(s,action){
  const {from,to}=action;
  if(!validDay(from)||!validDay(to)||daysBetween(from,to)<0||daysBetween(from,to)>365||
    s.rest.length>=366)throw Error('Chọn một khoảng nghỉ hợp lệ, tối đa 366 ngày.');
  if(!s.rest.some(range=>range.from===from&&range.to===to))s.rest.push({from,to});
  return 'Đã ghi lịch nghỉ. Thành quả đã nhận vẫn được giữ.';
}
const taskActions=new Set(['add','edit','delete','copy','pause','skip','complete','step','undo','undoWork','copyWeek','carryWeek','group','rest-plan','rest-remove','diary']);
export const isJourneyAction=type=>taskActions.has(type);

export function journeyAction(s,action,d,id){
  const task=s.tasks.find(t=>t.id===action.id),day=today(d);
  switch(action.type){
    case 'group': {
      const name=String(action.name??'').trim(),attribute=action.attribute;
      if(!name||name.length>40||s.groups.length>=80||Object.keys(fields).some(label=>label.toLocaleLowerCase('vi')===name.toLocaleLowerCase('vi'))||s.groups.some(g=>g.name.toLocaleLowerCase('vi')===name.toLocaleLowerCase('vi'))||
        !Object.values(fields).includes(attribute))throw Error('Tên nhóm đã có, quá dài hoặc thiếu thuộc tính.');
      s.groups.push({id:id(),name,attribute});
      return 'Đã thêm nhóm '+name+'.';
    }
    case 'rest-plan':return planRest(s,action);
    case 'rest-remove':{
      s.rest=s.rest.filter(range=>range.from!==action.from||range.to!==action.to);
      return 'Đã bỏ lịch nghỉ đã chọn.';
    }
    case 'diary':{
      const text=String(action.text??'').trim();
      if(text.length>1400)throw Error('Nhật ký tối đa 1.400 ký tự mỗi ngày.');
      if(text)s.diary[day]=text;
      else delete s.diary[day];
      return text?'Đã lưu nhật ký hôm nay.':'Đã bỏ ghi chú hôm nay.';
    }
    case 'undoWork':return undoWork(s,workRows(s).find(row=>row.id===action.id));
    case 'add':
      s.tasks.push({...plan(s,action.data,day),id:id(),created:day,progress:0});
      return 'Đã ghi mục tiêu mới.';
  }
  if(!task)throw Error('Không tìm thấy mục tiêu.');
  switch(action.type){
    case 'edit':{
      const next={...plan(s,action.data,task.created||day),id:task.id};
      validateLinks(s,next);
      const locked=task.period==='long'?[...lockedFields,...financialFields]:lockedFields;
      if((hasProgress(task)||hasRecords(s,task))&&locked.some(field=>delta(task[field],next[field])))throw Error('Lịch, kiểu đo, liên kết và chỉ tiêu được cố định sau khi đã ghi tiến độ.');
      if(s.tasks.some(other=>other.goal===task.id&&!canPlanLink(other,next))){
        throw Error('Hãy gỡ liên kết của các nhiệm vụ con trước.');
      }
      for(const field of ['flow','displayUnit','reason','weekStart'])if(!Object.hasOwn(next,field))delete task[field];
      Object.assign(task,next);
      return 'Đã cập nhật mục tiêu.';
    }
    case 'delete':
      s.tasks=s.tasks.filter(other=>other!==task);
      for(const other of s.tasks)if(other.goal===task.id){other.goal='';other.contribution=0;delete other.flow;}
      return 'Đã xóa mục tiêu '+task.title+'.';
    case 'copyWeek':
    case 'carryWeek':return copyWeek(s,task,action,d,id);
    case 'copy':{
      const title=task.title.slice(0,90)+' (bản sao)';
      const next=plan(s,{...task,title,start:'',due:'',weekStart:'',goal:''},day);
      const x=task.lon; // bản sao của việc lớn vẫn là việc lớn, bắt đầu lại từ đầu
      s.tasks.push({...next,id:id(),created:day,progress:0,...(x?{lon:{v:1,since:day,total:x.total,first:x.total,...(x.high>x.total?{high:x.high}:{}),...(x.chip?{chip:x.chip}:{}),...(x.weekly?{weekly:x.weekly}:{}),...(x.steps?{steps:x.steps.map(({t,m})=>({t,m}))}:{})}}:{})});
      return 'Đã tạo bản sao với tiến độ mới.';
    }
    case 'pause':{
      task.pauses??=[];
      const last=task.pauses.at(-1);
      if(last&&day<(last.to||last.from))throw Error('Ngày máy đang trước lần tạm dừng đã ghi.');
      if(last&&!last.to){
        if(day===last.from)task.pauses.pop();
        else last.to=day;
        return 'Đã tiếp tục '+task.title+'.';
      }
      if(task.pauses.length>=730)throw Error('Sổ đã đạt giới hạn lịch tạm dừng cho mục tiêu này.');
      task.pauses.push({from:day,to:''});
      return 'Đã tạm dừng '+task.title+'.';
    }
    case 'skip':{
      if(!recurring(task)||current(s,task,d)||isRest(s,day))throw Error('Chỉ bỏ qua buổi chưa hoàn thành của một lịch lặp.');
      task.skips??=[];
      if(task.skips.includes(day)){task.skips=task.skips.filter(entry=>entry!==day);return 'Đã khôi phục lịch hôm nay.';}
      if(!available(task,d,s)||task.skips.length>=2000)throw Error('Mục tiêu không đến lịch hôm nay.');
      task.skips.push(day);
      return 'Đã bỏ qua hôm nay. Không có hình phạt.';
    }
    case 'step':
    case 'complete':return advance(s,task,action,d,id);
    case 'undo':return undo(s,task,action,d);
  }
}

// Focus work lands in the occurrence chosen at session start. A changed or closed
// occurrence can still be recorded as a focus session without editing the task.
export function advanceFocusTask(s,link,minutes,d,session){
  const task=s.tasks.find(row=>row.id===link.id&&modeOf(row)==='minutes');
  if(!task||!minutes||cycle(task,d)!==link.cycle||!available(task,d,s)||current(s,task,d))return 0;
  const credited=Math.min(minutes,task.target-progressOf(s,task,d));
  if(credited<=0)return 0;
  advance(s,task,{type:'complete',amount:credited},d,()=> 'work-focus-'+session,'focus');
  return credited;
}
