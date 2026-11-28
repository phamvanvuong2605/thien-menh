import {available,canPlanLink,creditedPart,cycle,dayDate,key,modeOf,progressOf,safeId,today,validDay} from './tasks.js';

export const workRows=s=>s.journeyWork??[];
export const workFor=(s,task,d)=>workRows(s).filter(row=>row.task===task.id&&row.cycle===cycle(task,d));
export const trackedWork=(s,task,d)=>!!task.flow||task.period==='weekly'||task.period==='long'||workFor(s,task,d).length>0;

export function recordWork(s,task,d,amount,finished,id,source='direct',step){
  const links=[],destinations=[];
  let from=task,quantity=amount,done=finished;
  while(from.flow&&from.goal){
    const parent=s.tasks.find(t=>t.id===from.goal);
    if(!canPlanLink(from,parent)||!available(parent,d,s))break;
    if(from.flow==='fixed'){
      if(!done)break;
      quantity=from.contribution;
    }
    links.push({task:parent.id,cycle:cycle(parent,d),title:parent.title,amount:quantity});
    destinations.push(parent);
    from=parent;
    // Forward the same confirmed work through quantitative parents even when they already met their target.
    done=false;
  }
  while(destinations.length){
    const last=destinations.at(-1);
    if(progressOf(s,last,d)<last.target)break;
    destinations.pop();links.pop();
  }
  const row={id,task:task.id,title:task.title,day:today(d),cycle:cycle(task,d),amount,remaining:amount,links,source,
    ...(step===undefined?{}:{step}),...(task.flow==='fixed'&&links.length?{fixed:true}:{})};
  s.journeyWork??=[];
  if(s.journeyWork.some(old=>old.id===id))throw Error('Lần ghi tiến độ này đã có trong sổ.');
  s.journeyWork.push(row);
  return row;
}
export function removeWork(s,task,d,amount,step){
  const touched=[];
  for(const row of workFor(s,task,d).reverse()){
    if(!amount)break;
    if(step!==undefined&&row.step!==step||!row.remaining)continue;
    const remove=Math.min(amount,row.remaining);
    row.remaining-=remove;amount-=remove;
    touched.push(row);
  }
  return touched;
}
export function retractFixed(s,task,d){
  const rows=workFor(s,task,d).filter(row=>row.fixed&&!row.retracted);
  for(const row of rows)row.retracted=true;
  return rows;
}
export function forwardedWork(s,task,d){
  const period=cycle(task,d);
  return workRows(s).some(row=>{
    if(!row.remaining||row.retracted)return false;
    if(row.task===task.id&&row.cycle===period&&row.links.length)return true;
    const i=row.links.findIndex(link=>link.task===task.id&&link.cycle===period);
    return i>=0&&i<row.links.length-1&&creditedPart(row,row.links[i])>0;
  });
}
export function workHistory(s,task,d){
  const period=cycle(task,d);
  return workRows(s).flatMap(row=>{
    if(row.task===task.id&&row.cycle===period)return [{...row,value:row.remaining,original:row.amount,incoming:false}];
    const link=row.links.find(link=>link.task===task.id&&link.cycle===period);
    return link?[{...row,value:creditedPart(row,link),original:link.amount,incoming:true}]:[];
  }).reverse();
}
const validCycle=value=>value==='all'||validDay(value);
const amount=value=>Number.isSafeInteger(value)&&value>=1&&value<=600000;
const title=value=>typeof value==='string'&&value.length<=100;
export function validateWork(s,check,known){
  if(s.journeyWork===undefined)return;
  check(s.profile&&Array.isArray(s.journeyWork));
  const ids=new Set();
  for(const row of s.journeyWork){
    check(row&&typeof row.id==='string'&&/^[A-Za-z0-9_-]{1,96}$/.test(row.id)&&!ids.has(row.id)&&safeId(row.task)&&title(row.title)&&validDay(row.day)&&validCycle(row.cycle)&&
      amount(row.amount)&&Number.isInteger(row.remaining)&&row.remaining>=0&&row.remaining<=row.amount&&
      ['direct','focus'].includes(row.source)&&(row.step===undefined||Number.isInteger(row.step)&&row.step>=0&&row.step<30)&&
      (row.fixed===undefined||row.fixed===true)&&(row.retracted===undefined||row.retracted===true&&row.fixed===true)&&
      Array.isArray(row.links)&&row.links.length<=2);
    ids.add(row.id);
    const source=known.get(row.task);
    if(source)check(key(source,dayDate(row.day))===row.task+':'+row.cycle&&(row.step===undefined||modeOf(source)==='steps'&&row.step<source.steps.length));
    const targets=new Set([row.task]);
    for(const link of row.links){
      check(link&&safeId(link.task)&&!targets.has(link.task)&&title(link.title)&&validCycle(link.cycle)&&amount(link.amount));
      targets.add(link.task);
      const task=known.get(link.task);
      if(task)check(cycle(task,dayDate(row.day))===link.cycle&&['weekly','long'].includes(task.period));
    }
  }
}
