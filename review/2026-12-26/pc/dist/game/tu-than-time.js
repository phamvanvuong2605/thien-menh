// Tu Thân: read confirmed sessions, not diary entries or task reward amounts.
// "planned" and "seconds" here are seconds; the persisted timer uses whole minutes.
import {cycle,dayDate,entryOf,modeOf,progressOf} from './tasks.js';

export function taskFocus(s,id,{from,to,task,period}={}){
  const result={seconds:0,planned:0,visits:0,next:''};
  if(!id)return result;
  let last='';
  for(const g of Object.values(s.grants)){
    if(g.type!=='focus'||g.task!==id||(from&&g.day<from)||(to&&g.day>to))continue;
    if(task&&period&&cycle(task,dayDate(g.linkedDay??g.day))!==period)continue;
    result.seconds+=g.seconds??(g.minutes??0)*60;
    result.planned+=(g.planned??0)*60;
    result.visits++;
    // Source grants are appended in confirmation order on the same civil day.
    // A new blank note retires the previous suggestion, never resurrecting it.
    if(g.day>=last){last=g.day;result.next=g.next??'';}
  }
  return result;
}

// An overnight session belongs to the occurrence selected at start. Calendar
// reports can separately use observed days. Old grants may have only the end date.
export function taskPeriodFocus(s,task,d=new Date()){
  const period=cycle(task,d);
  const value=taskFocus(s,task.id,{task,period});
  return task.resumeCue?.cycle===period?{...value,next:task.resumeCue.text}:value;
}

export function focusBrief(s,task,d=new Date()){
  if(!task)return {minutes:25,line:'',step:''};
  const mode=modeOf(task);
  const total=taskPeriodFocus(s,task,d);
  const remaining=mode==='minutes'?Math.max(0,task.target-progressOf(s,task,d)):0;
  const estimate=Math.ceil((task.minutes||0)-total.seconds/60);
  const proposal=remaining?Math.min(remaining,estimate>0?estimate:120):estimate>0?estimate:25;
  const minutes=Math.min(120,Math.max(1,proposal));
  const step=mode==='steps'?task.steps.find((_,i)=>!entryOf(task,d).steps.includes(i)):'';
  const line=mode==='minutes'?'Còn '+remaining+' phút · tự cộng phút đã xác nhận.':
    (total.seconds?'Đã tập trung '+(total.seconds<60?total.seconds+' giây':Math.floor(total.seconds/60)+' phút')+' · ':'')+
    'Chỉ ghi thời gian, không tự đánh dấu xong.';
  const hint=total.next?'Lần trước bạn ghi: '+total.next:step?'Bước tiếp: '+step:'';
  return {minutes,line,step:hint};
}

export function sessionDetails(t,action){
  const cut=Number(action.cut??0);
  if(!Number.isSafeInteger(cut)||cut<0||cut>Math.floor(t.elapsed/60000))
    throw Error('Chỉ trừ số phút gián đoạn trong phần đồng hồ đã đếm.');
  const next=typeof action.next==='string'?action.next.trim():'';
  if((action.next!=null&&typeof action.next!=='string')||next.length>120||(!t.linked&&next))
    throw Error('Chỗ dừng tối đa 120 ký tự, chỉ dành cho phiên gắn với một việc.');
  return {planned:t.duration,...(cut?{cut}:{}),...(next?{next}:{})};
}
