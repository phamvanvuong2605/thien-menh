import {fields} from './content.js';
import {validateWork} from './journey-work.js';
import {milestoneKey,milestonesOf} from './journey.js';
import {canPlanLink,cycle,dayDate,daysBetween,mondayOf,progressOf,recurring,safeId,smallText,taskInput,validDay} from './tasks.js';

const record=value=>value!==null&&typeof value==='object'&&!Array.isArray(value);
const integer=(value,min,max)=>Number.isSafeInteger(value)&&value>=min&&value<=max;

export function upgradeJourney(s,check){
  check(Array.isArray(s.tasks)&&record(s.grants));
  const first=new Map();
  for(const [id,grant] of Object.entries(s.grants)){
    const task=id.split(':')[0];
    if(grant?.type==='task'&&validDay(grant.day)&&(!first.has(task)||first.get(task)>grant.day))first.set(task,grant.day);
  }
  const tasks=s.tasks.map(t=>{
    check(record(t));
    const next=taskInput({title:t.title,notes:t.notes,field:t.field,period:t.period,priority:t.priority,
      difficulty:t.difficulty,target:t.target,start:t.start,due:t.due});
    check(['title','notes','field','period','priority','difficulty','target','start','due'].every(k=>t[k]===next[k]));
    const completed=t.period==='once'&&s.grants[t.id+':all']?.type==='task';
    check(!completed||t.progress===0);
    return {...next,id:t.id,progress:completed?1:t.progress,created:first.get(t.id)??''};
  });
  const grants={...s.grants};
  for(const t of tasks){
    const id=t.id+':all',grant=grants[id];
    if(t.period==='long'&&grant?.type==='task'&&grant.previousProgress===undefined)grants[id]={...grant,previousProgress:t.target-1};
  }
  return {...s,version:2,tasks,grants,groups:[],rest:[],diary:{}};
}

export function validateJourney(s,check){
  check(Array.isArray(s.groups)&&s.groups.length<=80&&Array.isArray(s.rest)&&s.rest.length<=366&&record(s.diary));
  const groupIds=new Set(),groupNames=new Set();
  for(const g of s.groups){
    check(record(g)&&safeId(g.id)&&!groupIds.has(g.id)&&smallText(g.name,40)&&g.name.trim()===g.name&&Boolean(g.name)&&
      !Object.hasOwn(fields,g.name)&&!groupNames.has(g.name.toLocaleLowerCase('vi'))&&Object.values(fields).includes(g.attribute));
    groupIds.add(g.id);groupNames.add(g.name.toLocaleLowerCase('vi'));
  }
  for(const range of s.rest)check(record(range)&&validDay(range.from)&&validDay(range.to)&&daysBetween(range.from,range.to)>=0&&daysBetween(range.from,range.to)<=365);
  for(const [day,text] of Object.entries(s.diary))check(validDay(day)&&smallText(text,1400));
  check(Array.isArray(s.tasks)&&new Set(s.tasks.map(t=>t?.id)).size===s.tasks.length);
  const known=new Map(s.tasks.map(t=>[t?.id,t]));
  validateWork(s,check,known);
  for(const t of s.tasks){
    check(record(t)&&safeId(t.id)&&(t.created===''||validDay(t.created)));
    const parsed=taskInput(t);
    check(Object.keys(parsed).every(k=>JSON.stringify(t[k])===JSON.stringify(parsed[k])));
    check(integer(t.progress,0,t.target)&&(!recurring(t)||t.progress===0));
    check(!t.group||groupIds.has(t.group));
    check(!t.goal||canPlanLink(t,known.get(t.goal)));
    check(t.weekCopy===undefined||record(t.weekCopy)&&t.period==='weekly'&&safeId(t.weekCopy.task)&&
      validDay(t.weekCopy.week)&&mondayOf(dayDate(t.weekCopy.week))===t.weekCopy.week);
    check(t.period!=='interval'||Boolean(t.start||t.created));
    check(t.skips===undefined||(Array.isArray(t.skips)&&t.skips.length<=2000&&t.skips.every(validDay)&&new Set(t.skips).size===t.skips.length));
    check(t.pauses===undefined||(Array.isArray(t.pauses)&&t.pauses.length<=730&&t.pauses.every((p,i)=>
      record(p)&&validDay(p.from)&&(i===0||(Boolean(t.pauses[i-1].to)&&p.from>=t.pauses[i-1].to))&&
      (p.to===''?i===t.pauses.length-1:validDay(p.to)&&p.to>p.from))));
    const steps=(indices,value)=>Array.isArray(indices)&&indices.every((i,k)=>integer(i,0,t.steps.length-1)&&(k===0||i>indices[k-1]))&&
      (t.mode==='steps'?indices.length===value:indices.length===0);
    check(steps(t.checked??[],t.progress));
    if(t.entries!==undefined){
      check(recurring(t)&&record(t.entries));
      for(const [id,e] of Object.entries(t.entries)){
        check(validDay(id)&&cycle(t,dayDate(id))===id&&record(e)&&integer(e.value,1,t.target)&&steps(e.steps,e.value));
        check(Boolean(s.grants[t.id+':'+id])===(progressOf(s,t,dayDate(id))===t.target));
      }
    }
    if(!recurring(t)){
      const progress=progressOf(s,t);
      check(Boolean(s.grants[t.id+':all'])===(progress===t.target));
      if(t.period==='long')for(const point of milestonesOf(t))check(Boolean(s.grants[milestoneKey(t,point)])===(progress>=point));
    }
  }
}
