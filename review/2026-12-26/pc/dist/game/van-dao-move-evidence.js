import {validDay,paused} from './tasks.js';
import {linkedCount} from './van-dao-flow.js';

// Only project the owner's directly linked tasks after an explicit disclosure.
// The selected date is hypothetical, not a recommendation or change.
const once=(s,id)=>s.tasks.find(t=>t.id===id&&t.period==='once');
export const hasMoveRelations=(s,id)=>linkedCount(s,id)>0;
export const moveSnapshot=(s,id)=>{
  const t=once(s,id);
  return t?JSON.stringify([s.restoreEpoch??'',t.id,t.title,t.start,t.due,paused(t)]):null;
};
const rank={reverse:0,same:1,unknown:2,paused:3,confirmed:4,'in-sequence':5};
function relationTo(t,side,day,confirmed){
  if(confirmed)return 'confirmed';
  if(paused(t))return 'paused';
  if(!validDay(t.start))return 'unknown';
  if(t.start===day)return 'same';
  if(side==='before'&&t.start>day||side==='after'&&t.start<day)return 'reverse';
  return 'in-sequence';
}
export function compareMove(s,id,{day,today,expected}){
  const t=once(s,id);
  if(!t||moveSnapshot(s,id)!==expected)return {status:'stale'};
  if(!validDay(today)||!validDay(day)||day<today)return {status:'invalid',reason:'date'};
  if(t.due&&day>t.due)return {status:'invalid',reason:'due',due:t.due};
  const sides=new Map();
  for(const edge of s.vdFlow??[]){
    if(edge.after===id)sides.set(edge.before,'before');
    if(edge.before===id)sides.set(edge.after,'after');
  }
  const rows=[];
  for(const other of s.tasks){
    const side=sides.get(other.id);
    if(!side||other.period!=='once')continue;
    const kind=relationTo(other,side,day,s.grants[other.id+':all']?.type==='task');
    rows.push({id:other.id,side,kind,title:other.title,day:validDay(other.start)?other.start:null});
  }
  rows.sort((a,b)=>rank[a.kind]-rank[b.kind]||a.side.localeCompare(b.side)||(a.day??'').localeCompare(b.day??''));
  return {status:'shown',day,rows};
}
