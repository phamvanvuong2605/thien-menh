import {civilFocus} from './focus-civil.js';
import {grantsAttribute} from './economy.js';
import {available,creditedPart,dayDate,key,mondayOf,progressOf,recurring,shiftDay,today} from './tasks.js';

export function history(s){
  const tasks=new Map(s.tasks.map(task=>[task.id,task]));
  return Object.entries(s.grants).map(([id,grant])=>{
    const task=tasks.get(id.startsWith('milestone:')?id.split(':')[1]:id.split(':')[0]);
    return {id,...grant,title:grant.title??task?.title??'Mục tiêu đã xóa',group:grant.group??task?.field??'Chưa phân loại'};
  }).sort((a,b)=>b.day.localeCompare(a.day)||b.id.localeCompare(a.id));
}

// Work time is attributed by observed civil day when available. Session
// counts, plan comparisons, rewards and history rows remain end-day based.
function measureFocus(rows,start,end){
  const byTask=new Map();
  let focusSeconds=0,unknown=0,legacyMinutes=0,plannedSeconds=0,pairedSeconds=0,pairs=0,overnight=0,civilFallback=0;
  const within=day=>day>=start&&day<=end;
  for(const row of rows){
    if(row.type!=='focus')continue;
    if(within(row.day)){
      if(row.linkedDay&&row.linkedDay!==row.day||row.civil?.some(p=>p.day!==row.day))++overnight;
      if(row.planned!==undefined){
        ++pairs;plannedSeconds+=row.planned*60;pairedSeconds+=row.seconds??0;
      }
    }
    const portions=civilFocus(row).filter(p=>within(p.day));
    if(!portions.length)continue;
    const id=row.task??null;
    if(!byTask.has(id))byTask.set(id,{id,title:id?row.taskTitle||'Việc chưa rõ tên':'Không gắn việc',seconds:0,unknown:0});
    const item=byTask.get(id);
    if(row.civil===undefined)++civilFallback;
    for(const {seconds} of portions){
      if(seconds===null){++unknown;++item.unknown;continue;}
      if(row.seconds===undefined)++legacyMinutes;
      item.seconds+=seconds;
      focusSeconds+=seconds;
    }
  }
  return {focus:Math.floor(focusSeconds/60),focusSeconds,estimated:unknown>0,unknown,legacyMinutes,
    plannedSeconds,pairedSeconds,pairs,overnight,civilFallback,byTask:[...byTask.values()].sort((a,b)=>b.seconds-a.seconds)};
}

function periodRows(s,start,end){
  const tasks=new Map(s.tasks.map(t=>[t.id,t]));
  const all=history(s),rows=all.filter(r=>r.day>=start&&r.day<=end);
  const completed=[],arrivals=[],byGroup=new Map();
  // Deleting a plan must not turn its earlier child-driven completion
  // into a second piece of work. A remaining link proves the destination.
  const targets=new Set();
  for(const work of s.journeyWork??[])for(const link of work.links)targets.add(link.task+':'+link.cycle);
  for(const receipt of Object.values(s.grants))if(receipt.goal)targets.add(receipt.goal+':all');
  for(const row of rows){
    if(row.type!=='task')continue;
    const task=tasks.get(row.id.split(':')[0]);
    // The engine settles parent goals, weekly plans and their milestones from
    // a single child. These outcomes are not additional acts of work.
    if(row.aggregate||(row.previousProgress===undefined&&(['long','weekly'].includes(task?.period)||targets.has(row.id)))){
      arrivals.push(row);
    }else{
      completed.push(row);
      const group=s.grants[row.id]?.group??'Chưa ghi nhóm';
      byGroup.set(group,(byGroup.get(group)??0)+1);
    }
  }
  const groups=[...byGroup].sort((a,b)=>b[1]-a[1]);
  return {rows,start,end,completed,arrivals,groups,...measureFocus(all,start,end)};
}

export function dailySummary(s,d=new Date()){
  const day=today(d);
  const {rows,...summary}=periodRows(s,day,day);
  const milestones=[],attributes={};
  let xp=0,stone=0,spirit=0;
  for(const row of rows){
    if(row.type==='milestone')milestones.push(row);
    xp+=row.xp;stone+=row.stone;spirit+=row.spirit;
    if(grantsAttribute(row))attributes[row.field]=(attributes[row.field]??0)+1;
  }
  return {...summary,day,milestones,attributes,xp,stone,spirit};
}

// Sum surviving dated contributions, not a reconstruction of past targets.
// A child may contribute to a weekly plan and a long goal. Never sum units
// across goals; a contribution can exceed the remaining target.
export function goalReceipts(s,start,end){
  const amounts=new Map();
  const add=(id,n)=>{if(n>0)amounts.set(id,(amounts.get(id)??0)+n);};
  for(const row of s.journeyWork??[]){
    if(row.day<start||row.day>end)continue;
    add(row.task,row.remaining);
    for(const link of row.links)add(link.task,creditedPart(row,link));
  }
  for(const row of Object.values(s.grants)){
    if(row.type==='task'&&row.goal&&row.day>=start&&row.day<=end)add(row.goal,row.contribution);
  }
  return s.tasks.filter(t=>t.period==='long'&&amounts.has(t.id)).map(task=>({task,amount:amounts.get(task.id)}));
}

function rangeSummary(s,start,d){
  const end=today(d),periods=new Set(),done=new Set(),days=[];
  const {rows,...summary}=periodRows(s,start,end);
  const byDay=new Map();
  for(const row of summary.completed)byDay.set(row.day,(byDay.get(row.day)??0)+1);
  // Show cycles that were available in this date range. Don't re-count
  // a monthly habit already completed before this week as another success.
  for(let day=start;day<=end;day=shiftDay(day,1)){
    const date=dayDate(day);
    for(const task of s.tasks){
      if(!recurring(task)||(task.created||task.start||end)>day||!available(task,date,s))continue;
      const id=key(task,date),grant=s.grants[id];
      if(!grant||grant.day>=start)periods.add(id);
    }
    days.push({day,done:byDay.get(day)??0});
    if(day===end)break;
  }
  for(const row of rows){
    if(row.type!=='task'||row.id.endsWith(':all'))continue;
    periods.add(row.id);
    done.add(row.id);
  }
  return {...summary,days,total:periods.size,done:done.size};
}

export function weeklySummary(s,d=new Date()){
  return {...rangeSummary(s,mondayOf(d),d),
    goals:s.tasks.filter(t=>t.period==='long').map(t=>({id:t.id,title:t.title,value:progressOf(s,t,d),target:t.target}))};
}
export function monthlySummary(s,d=new Date()){
  return rangeSummary(s,today(d).slice(0,7)+'-01',d);
}
