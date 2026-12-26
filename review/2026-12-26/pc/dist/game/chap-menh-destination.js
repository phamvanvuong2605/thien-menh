import {snapshotPlan} from './chap-menh-plan.js';
import {current,dayDate,today,validDay} from './tasks.js';

// Compare the same day's plan with and without the proposed single task
// change. Existing windows, reservations, completion receipts, estimates
// and elapsed time are shared inputs, not rewritten to fit the proposal.
export function compareDestination(s,draft,original,d=new Date()){
  if(draft?.period!=='once')return null;
  const day=draft.start||today(d);
  if(!validDay(day)||day<today(d)||draft.due&&day>draft.due||
      original&&current(s,original,dayDate(day)))return null;
  const before=snapshotPlan(s,day,d);
  const after=snapshotPlan({
    tasks:[...s.tasks.filter(t=>t.id!==draft.id),draft],grants:s.grants,
    rest:s.rest,journeyWork:s.journeyWork,chapMenh:s.chapMenh,vdFlow:s.vdFlow,
    timer:s.timer,restoreEpoch:s.restoreEpoch
  },day,d);
  const item=after.items.find(x=>x.id===draft.id);
  const old=before.items.find(x=>x.id===draft.id);
  if(!item)return null;
  // A rename or reselecting an unchanged date must not become a warning on
  // an existing workload the user did not increase. A changed calendar day
  // is still meaningful when today's list already includes the overdue task.
  if(original&&(original.start||original.created||today(d))===day&&
    original.due===draft.due&&original.dueTime===draft.dueTime&&
    old?.remaining===item.remaining&&old?.estimate===item.estimate)return null;
  const degree=item.remaining??null;
  const timeBound=item.reserved??(item.block?Math.max(0,item.block.end-Math.max(after.elapsedBefore,item.block.start)):0);
  const uncovered=degree===null?null:Math.max(0,degree-timeBound);
  const contiguousShort=after.declared&&uncovered!==null&&uncovered>after.largest;
  // Respect the civil deadline independently of total afternoon capacity.
  // Unknown windows remain unknown; a passed deadline is known even then.
  const deadline=item.dueTime?{day:item.due,time:item.dueTime,passed:item.deadlinePassed,
    free:item.freeBeforeDeadline,largest:item.largestBeforeDeadline,lateBlocks:item.lateReservations.length}:null;
  const deadlineShort=Boolean(deadline&&(deadline.passed||
    (item.deadlineMinute!==null&&deadline.free!==null&&
      (uncovered===null?deadline.free===0&&timeBound===0:uncovered>deadline.largest))));

  const otherDemand=after.minutes-(degree??0);
  const otherUnknown=after.unknown-Number(degree===null);
  const origins=[];
  if(original&&draft.start!==original.start){
    const now=today(d);
    for(const date of new Set([now,original.start||original.created])){
      if(date===day||!validDay(date)||date<now||
          !s.chapMenh?.days[date]?.blocks.some(b=>b.id===original.id))continue;
      // Past reservations are historical; only a current, previously valid
      // reservation loses its relevance to the new active appointment.
      if(!snapshotPlan(s,date,d).staleBlocks.some(b=>b.id===original.id))origins.push(date);
    }
    origins.sort();
  }
  const over=deadlineShort||after.declared&&(
    before.shortage<after.shortage||after.totalLeft===0||contiguousShort
  );
  const facts={day,declared:after.declared,totalLeft:after.totalLeft,free:after.freeMinutes,
    largest:after.largest,rest:after.rest,otherDemand,otherUnknown,remaining:degree,
    shortage:after.shortage,startingShortage:before.shortage,blockMinutes:timeBound,contiguousShort,deadline,deadlineShort,origins};
  return {...facts,over,stamp:over?JSON.stringify(facts):''};
}
