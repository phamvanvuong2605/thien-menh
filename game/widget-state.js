import {priorities} from './content.js';
import {ANDROID_FOCUS_CLIENT,canLinkFocus,focusPlan} from './focus.js';
import {dailySummary} from './journey-stats.js';
import {countsToday,dayDate,shiftDay,today} from './tasks.js';

const suggestedMinutes=task=>Math.min(task?.minutes||25,120);

export function nextWidgetTask(state,date){
  const day=today(date);
  return state.tasks.filter(task=>canLinkFocus(state,task,date)&&
    (countsToday(task)||task.due&&task.due<=day)).sort((a,b)=>
    priorities.indexOf(b.priority)-priorities.indexOf(a.priority)||
    (a.due||'9999').localeCompare(b.due||'9999')||
    a.title.localeCompare(b.title,'vi'))[0];
}

export function widgetStart(state,route,date=new Date()){
  if(!state.profile||state.timer||route.day!==today(date))return null;
  const task=nextWidgetTask(state,date);
  if(!task||task.id!==route.task)return null;
  return {type:'focusStart',mode:'pomodoro',minutes:suggestedMinutes(task),
    rest:focusPlan(state).rest,task:task.id};
}

export function widgetSnapshot(state,date=new Date()){
  if(!state.profile)return {profile:false};
  const {timer}=state;
  const start=today(date),days={};
  const grantDays=new Set(Object.values(state.grants).map(grant=>grant.day));
  for(let offset=-1;offset<=14;offset++){
    const day=shiftDay(start,offset),local=dayDate(day);
    const task=nextWidgetTask(state,local);
    const summary=grantDays.has(day)?dailySummary(state,local):null;
    days[day]={task:task?.id??'',title:task?.title??'',minutes:suggestedMinutes(task),
      done:summary?.completed.length??0,focus:summary?.focus??0,estimated:summary?.estimated??false};
  }
  return {profile:true,days,timer:timer?{
    status:timer.status??'review',title:timer.linked?.title??'',
    phase:timer.phase,end:timer.end,at:timer.at??0,
    live:timer.owner===ANDROID_FOCUS_CLIENT
  }:null};
}
