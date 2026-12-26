// One current, player-written continuation note for a task occurrence.
// Existing TT2 focus grants remain historical records. No TC integration,
// no XP/time/log grants, no analysis of the words, no journal access.
import {cycle,dayDate,validDay,current,available,recurring} from './tasks.js';

export const MAX_CUE=120;
export function validCue(task){
  const c=task.resumeCue;
  if(c===undefined)return true;
  return Boolean(c&&Object.getPrototypeOf(c)===Object.prototype&&Object.keys(c).length===2&&
    Object.hasOwn(c,'cycle')&&Object.hasOwn(c,'text')&&typeof c.text==='string'&&
    c.text.trim()===c.text&&c.text.length<=MAX_CUE&&
    (recurring(task)?validDay(c.cycle)&&cycle(task,dayDate(c.cycle))===c.cycle:c.cycle==='all'));
}
// Latest linked, confirmed session from the same occurrence, in insertion order.
export function recentFocusCue(s,task,d){
  if(!task)return {id:'',day:'',text:''};
  let last={id:'',day:'',text:''};
  for(const [id,g] of Object.entries(s.grants)){
    if(g.type!=='focus'||g.task!==task.id||cycle(task,dayDate(g.linkedDay??g.day))!==cycle(task,d))continue;
    if(g.day>=last.day)last={id,day:g.day,text:g.next??''};
  }
  return last;
}
export function cueView(s,task,d=new Date()){
  const c=cycle(task,d),manual=task.resumeCue?.cycle===c?task.resumeCue:null;
  const recent=recentFocusCue(s,task,d);
  // Compare exactly what was shown as well as the last-session identifier.
  const token=JSON.stringify([task.id,task.title,c,manual?.text??null,recent.id,recent.text]);
  return {text:manual?manual.text:recent.text,cycle:c,token,manual:Boolean(manual)};
}
export function applyCue(s,a,d){
  const task=s.tasks.find(t=>t.id===a.id);
  if(!task||!available(task,d,s)||current(s,task,d))throw Error('Việc không còn mở hôm nay. Hãy mở lại Sổ.');
  const view=cueView(s,task,d);
  if(a.expected!==view.token)throw Error('Việc hoặc lời nhắc đã thay đổi. Chưa lưu; hãy sao chép bản nháp rồi mở lại.');
  if(typeof a.text!=='string'||a.text.length>MAX_CUE)throw Error('Lời nhắc tối đa 120 ký tự.');
  const text=a.text.trim();
  if(text===view.text)return null;
  // Empty override hides the previous session cue without rewriting its history.
  task.resumeCue={cycle:view.cycle,text};
  return text?'Đã lưu lời nhắc cho lần sau.':'Đã bỏ lời nhắc hiện tại.';
}
// When a session has a deliberately supplied new line, use it as the current
// note. Blank confirmation leaves an existing explicit Sổ note untouched.
export function handoffCue(s,t,detail){
  if(!detail.next||!t.linked)return;
  const task=s.tasks.find(x=>x.id===t.linked.id);
  if(task&&task.resumeCue?.cycle===cycle(task,dayDate(t.linked.day)))delete task.resumeCue;
}
