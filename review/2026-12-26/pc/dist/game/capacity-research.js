import {available,canPlanLink,current,cycle,dayDate,daysBetween,modeOf,progressOf,shiftDay,today,validDay} from './tasks.js';
const periods=new Set(['once','daily','weekdays','interval','monthly','weekly']);
const row=(t)=>[t.id,t.goal,t.period,t.mode,t.flow,t.contribution,t.start,t.created,t.due,t.weekStart,t.weekdays,t.repeatEvery,t.pauses,t.skips];
function capacityFor(s,{goal,sourceIds,cutoff,milestone,expected}={},now,restDay=null){
 const no=reason=>({kind:'unavailable',reason});
 if(!Array.isArray(s?.tasks)||!s.grants||!(now instanceof Date)||!Number.isFinite(+now))return no('data');
 const from=today(now);
 if(!validDay(cutoff)||cutoff<from||daysBetween(from,cutoff)>366)return no('cutoff');
 if(!Array.isArray(sourceIds)||!sourceIds.length||sourceIds.length>20||new Set(sourceIds).size!==sourceIds.length)return no('selection');
 const g=s.tasks.find(t=>t.id===goal);
 if(!g||g.period!=='long'||!Number.isInteger(milestone)||milestone<1||!(milestone===g.target||g.milestones?.includes(milestone))||g.due&&cutoff>g.due)return no('milestone');
 const src=sourceIds.map(id=>s.tasks.find(t=>t.id===id));
 if(src.some(t=>!t||!periods.has(t.period)||t.flow!=='fixed'||modeOf(t)!=='check'||t.goal!==g.id||!canPlanLink(t,g)||
    !Number.isInteger(t.contribution)||t.contribution<1||!validDay(t.start||t.created)||
    (t.period==='interval'&&(!Number.isInteger(t.repeatEvery)||t.repeatEvery<1))||
    (t.period==='weekdays'&&(!Array.isArray(t.weekdays)||!t.weekdays.length||t.weekdays.some(x=>!Number.isInteger(x)||x<0||x>6)))))return no('source');
 const base=progressOf(s,g,now);
 const observed=src.map(t=>{
   const seen=new Map(), decisions=[];
   for(let day=from;day<=cutoff;day=shiftDay(day,1)){
     const d=dayDate(day),k=cycle(t,d),done=Boolean(current(s,t,d));
     const allowed=day!==restDay&&day>=(t.start||t.created)&&(!t.due||day<=t.due)&&available(t,d,s)&&available(g,d,s);
     decisions.push([day,k,done,allowed]);
     if(allowed&&!done&&!seen.has(k))seen.set(k,day);
     // A one-off has exactly one cycle. Once resolved, later dates cannot
     // affect its count/first day. Rest comparisons still scan from the start.
     if(t.period==='once'&&(done||allowed))break;
   }
   return {id:t.id,count:seen.size,firstEligibleDays:[...seen.values()],units:t.contribution*seen.size,decisions};
 });
 const stamp=JSON.stringify([s.restoreEpoch??'',row(g),g.target,g.milestones,from,cutoff,milestone,base,src.map(row),observed]);
 if(expected!==undefined&&stamp!==expected)return no('stale');
 const rows=observed.map(({decisions,...v})=>v);
 const possible=Math.min(g.target,base+rows.reduce((sum,x)=>sum+x.units,0));
 return {kind:'capacity',stamp,from,cutoff,base,milestone,possible,gap:Math.max(0,milestone-possible),rows,
  message:`Theo lịch đang ghi đến ${cutoff}, riêng những việc đã chọn có thể đưa tiến độ từ ${base} lên tối đa ${possible}.`+
   (possible<milestone?` Còn thiếu ít nhất ${milestone-possible} đơn vị để tới mốc ${milestone} nếu chỉ giữ các nguồn này.`:' Đây là giới hạn theo lịch, không phải dự báo hoàn thành.')};
}

// Explicit one-day hypothetical. Exclude all future completions on the
// chosen civil date; never create a Sổ rest entry or change a task date.
export function capacity(s,selection,now){return capacityFor(s,selection,now);}
export function capacityRest(s,selection,restDay,now){
 const normal=capacity(s,selection,now);
 if(normal.kind!=='capacity')return normal;
 if(!validDay(restDay)||restDay<normal.from||restDay>normal.cutoff)return {kind:'unavailable',reason:'rest-day'};
 const {expected,...criteria}=selection;
 const after=capacityFor(s,criteria,now,restDay);
 if(after.kind!=='capacity')return after;
 const units=q=>q.rows.reduce((total,r)=>total+r.units,0);
 const shifted=normal.rows.flatMap((a,i)=>{
  const b=after.rows[i];
  return (a.count!==b.count||a.firstEligibleDays.includes(restDay))?[{id:a.id,lost:a.units-b.units,
   lostOccurrences:a.count-b.count,before:a.firstEligibleDays,after:b.firstEligibleDays}]:[];
 });
 return {kind:'rest-comparison',normal,after,restDay,shifted,lostUnits:units(normal)-units(after),
  marginBefore:normal.base+units(normal)-normal.milestone,
  marginAfter:after.base+units(after)-after.milestone,
  unknownLinked:s.tasks.filter(x=>x.goal===selection.goal&&!criteria.sourceIds.includes(x.id)).length};
}

// Read-only projection. Forward only the fields used by progressOf/available:
// a form preview must never enumerate diary, log, profile or other save keys.
export function capacitySources(s,goal){
 const sources=[],excluded=[];
 for(const t of s.tasks){
  if(t.goal!==goal.id)continue;
  (t.flow==='fixed'&&modeOf(t)==='check'&&t.period!=='weekly'?sources:excluded).push(t);
 }
 return {sources,excluded};
}
export function goalCapacity(s,g,now=new Date(),draft){
 const tasks=draft?[...s.tasks.filter(x=>x.id!==draft.id),draft]:s.tasks;
 const view={tasks,grants:s.grants,journeyWork:s.journeyWork,rest:s.rest,restoreEpoch:s.restoreEpoch};
 const {sources,excluded}=capacitySources(view,g);
 const criteria={goal:g.id,sourceIds:sources.map(t=>t.id),cutoff:g.due,milestone:g.target};
 const result=capacity(view,criteria,now);
 return {...result,sources,excluded};
}
