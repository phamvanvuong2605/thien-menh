import {fields} from './content.js';
import {available,current,cycle,daysBetween,entryOf,horizonEnd,isRest,key,lookupField,modeOf,progressOf,recurring,taskInput,today,validDay} from './tasks.js';
import {taskReward} from './economy.js';
import {inventory} from './character.js';

const hasRecords=(s,task)=>Object.keys(s.grants).some(id=>id.startsWith(task.id+':')||id.startsWith('milestone:'+task.id+':'))||
  Object.values(s.grants).some(g=>g.goal===task.id);
const hasProgress=task=>task.progress>0||Object.values(task.entries??{}).some(e=>e.value>0);
const lockedFields=['period','mode','target','steps','weekdays','repeatEvery','start','milestones'];
const financialFields=['field','group','difficulty','priority','minutes'];
const delta=(a,b)=>JSON.stringify(a)!==JSON.stringify(b);

function validateLinks(s,task){
  if(task.group&&!s.groups.some(g=>g.id===task.group))throw Error('Nhóm đã chọn không còn trong sổ.');
  if(task.goal&&!s.tasks.some(t=>t.id===task.goal&&t.period==='long'&&modeOf(t)!=='steps')){
    throw Error('Chọn mục tiêu dài hạn theo số lượng, phút hoặc tỷ lệ.');
  }
}
function plan(s,raw,created){
  const task=taskInput(raw);
  if(task.period==='long'&&!task.due)task.due=horizonEnd(task.horizon,task.start||created);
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
function setTaskProgress(s,task,d,before,entry){
  setEntry(task,d,entry);
  if(task.period==='long')settleGoal(s,task,d,before);
  else if(entry.value===task.target){
    const destination=s.tasks.find(candidate=>candidate.id===task.goal);
    const contributes=destination&&progressOf(s,destination,d)<destination.target;
    const grant=contributes?marker(s,task,d):stamp(s,task,taskReward(s,task,d));
    grant.previousProgress=before.value;
    if(before.steps.length)grant.previousSteps=before.steps;
    if(contributes){
      grant.goal=task.goal;
      grant.contribution=task.contribution;
    }
    s.grants[key(task,d)]=grant;
    if(contributes)applyContribution(s,task.goal,d);
  }
}
function releaseEquipment(s){
  const owned=inventory(s);
  for(const [slot,id] of Object.entries(s.equipped)){
    if(!owned.includes(id))delete s.equipped[slot];
  }
}
function advance(s,task,action,d){
  if(!task||!available(task,d,s)||current(s,task,d))throw Error('Mục tiêu chưa đến ngày, đang nghỉ hoặc đã hoàn thành trong kỳ này.');
  const before=entryOf(task,d),mode=modeOf(task);
  let entry;
  if(action.type==='step'){
    const index=Number(action.i);
    if(mode!=='steps'||!Number.isInteger(index)||index<0||index>=task.steps.length)throw Error('Bước không hợp lệ.');
    const marked=before.steps.includes(index);
    if(marked&&s.battle)throw Error('Hãy kết thúc trận đấu trước khi thu hồi tiến độ.');
    const steps=marked?before.steps.filter(i=>i!==index):[...before.steps,index].sort((a,b)=>a-b);
    entry={value:steps.length,steps};
  }else{
    if(mode==='steps')throw Error('Hãy đánh dấu các bước của mục tiêu.');
    const amount=mode==='check'?1:Number(action.amount);
    if(!Number.isSafeInteger(amount)||amount<1||amount>600000)throw Error('Nhập số đơn vị tiến độ hợp lệ.');
    entry={value:Math.min(task.target,before.value+amount),steps:[]};
  }
  setTaskProgress(s,task,d,before,entry);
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
    setEntry(task,d,{value:grant.previousProgress??0,steps:grant.previousSteps??[]});
    delete s.grants[key(task,d)];
    if(task.period==='long'){
      if(progressOf(s,task,d)>=task.target)throw Error('Hãy hoàn tác ở nhiệm vụ đã đóng góp vào mục tiêu.');
      settleGoal(s,task,d);
    }
    if(grant.goal)applyContribution(s,grant.goal,d);
  }else{
    const amount=Number(action.amount);
    if(!before.value||!Number.isInteger(amount)||amount<1||modeOf(task)==='steps')throw Error('Nhập số đơn vị tiến độ cần giảm.');
    setEntry(task,d,{value:Math.max(0,before.value-amount),steps:[]});
    if(task.period==='long')settleGoal(s,task,d);
  }
  releaseEquipment(s);
  return 'Đã hoàn tác tiến độ và phần thưởng liên quan của '+task.title+'.';
}
function planRest(s,action){
  const {from,to}=action;
  if(!validDay(from)||!validDay(to)||daysBetween(from,to)<0||daysBetween(from,to)>365||
    s.rest.length>=366)throw Error('Chọn một khoảng nghỉ hợp lệ, tối đa 366 ngày.');
  if(!s.rest.some(range=>range.from===from&&range.to===to))s.rest.push({from,to});
  return 'Đã ghi lịch nghỉ. Thành quả đã nhận vẫn được giữ.';
}
const taskActions=new Set(['add','edit','delete','copy','pause','skip','complete','step','undo','group','rest-plan','rest-remove','diary']);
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
    case 'add':
      s.tasks.push({...plan(s,action.data,day),id:id(),created:day,progress:0});
      return 'Đã ghi mục tiêu mới.';
  }
  if(!task)throw Error('Không tìm thấy mục tiêu.');
  switch(action.type){
    case 'edit':{
      const next=plan(s,action.data,task.created||day);
      const locked=task.period==='long'?[...lockedFields,...financialFields]:lockedFields;
      if((hasProgress(task)||hasRecords(s,task))&&locked.some(field=>delta(task[field],next[field])))throw Error('Lịch, kiểu đo, liên kết và chỉ tiêu được cố định sau khi đã ghi tiến độ.');
      if(task.period==='long'&&(next.period!=='long'||next.mode==='steps')&&s.tasks.some(other=>other.goal===task.id)){
        throw Error('Hãy gỡ liên kết của các nhiệm vụ con trước.');
      }
      Object.assign(task,next);
      return 'Đã cập nhật mục tiêu.';
    }
    case 'delete':
      s.tasks=s.tasks.filter(other=>other!==task);
      for(const other of s.tasks)if(other.goal===task.id){other.goal='';other.contribution=0;}
      return 'Đã xóa mục tiêu '+task.title+'.';
    case 'copy':{
      const title=task.title.slice(0,90)+' (bản sao)';
      const next=plan(s,{...task,title,start:'',due:'',goal:''},day);
      s.tasks.push({...next,id:id(),created:day,progress:0});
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
    case 'complete':return advance(s,task,action,d);
    case 'undo':return undo(s,task,action,d);
  }
}

// Focus work lands in the occurrence chosen at session start. A changed or closed
// occurrence can still be recorded as a focus session without editing the task.
export function advanceFocusTask(s,link,minutes,d){
  const task=s.tasks.find(row=>row.id===link.id&&modeOf(row)==='minutes');
  if(!task||!minutes||cycle(task,d)!==link.cycle||!available(task,d,s)||current(s,task,d))return 0;
  const credited=Math.min(minutes,task.target-progressOf(s,task,d));
  if(credited<=0)return 0;
  advance(s,task,{type:'complete',amount:credited},d);
  return credited;
}
