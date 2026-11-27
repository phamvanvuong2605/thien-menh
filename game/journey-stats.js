import {grantsAttribute} from './economy.js';
import {available,dayDate,key,mondayOf,progressOf,recurring,shiftDay,today} from './tasks.js';

export function history(s){
  const tasks=new Map(s.tasks.map(task=>[task.id,task]));
  return Object.entries(s.grants).map(([id,grant])=>{
    const task=tasks.get(id.startsWith('milestone:')?id.split(':')[1]:id.split(':')[0]);
    return {id,...grant,title:grant.title??task?.title??'Mục tiêu đã xóa',group:grant.group??task?.field??'Chưa phân loại'};
  }).sort((a,b)=>b.day.localeCompare(a.day)||b.id.localeCompare(a.id));
}

export function dailySummary(s,d=new Date()){
  const day=today(d);
  const completed=[],milestones=[],attributes={};
  let focusSeconds=0,estimated=false,xp=0,stone=0,spirit=0;
  for(const row of history(s)){
    if(row.day!==day)continue;
    if(row.type==='task')completed.push(row);
    if(row.type==='milestone')milestones.push(row);
    if(row.type==='focus'){
      focusSeconds+=row.seconds??(row.minutes??row.xp)*60;
      estimated||=row.minutes===undefined&&row.xp>=30;
    }
    xp+=row.xp;stone+=row.stone;spirit+=row.spirit;
    if(grantsAttribute(row))attributes[row.field]=(attributes[row.field]??0)+1;
  }
  return {day,completed,milestones,attributes,focus:Math.floor(focusSeconds/60),focusSeconds,estimated,xp,stone,spirit};
}

export function weeklySummary(s,d=new Date()){
  const start=mondayOf(d),end=today(d),periods=new Set(),done=new Set(),days=[];
  const completions=history(s).filter(row=>row.type==='task'&&row.day>=start&&row.day<=end);
  for(let day=start;day<=end;day=shiftDay(day,1)){
    const date=dayDate(day);
    for(const task of s.tasks){
      if(recurring(task)&&(task.created||task.start||end)<=day&&available(task,date,s))periods.add(key(task,date));
    }
    days.push({day,done:completions.filter(row=>row.day===day).length});
  }
  const tasks=new Map(s.tasks.map(task=>[task.id,task]));
  for(const row of completions){
    if(row.id.endsWith(':all'))continue;
    const task=tasks.get(row.id.split(':')[0]);
    if(!task||recurring(task)){
      periods.add(row.id);
      done.add(row.id);
    }
  }
  for(const id of periods)if(s.grants[id]?.type==='task')done.add(id);
  const groups=new Map();
  for(const row of completions)groups.set(row.group,(groups.get(row.group)??0)+1);
  return {days,total:periods.size,done:done.size,groups:[...groups.entries()].sort((a,b)=>b[1]-a[1]),
    goals:s.tasks.filter(t=>t.period==='long').map(t=>({id:t.id,title:t.title,value:progressOf(s,t,d),target:t.target}))};
}
