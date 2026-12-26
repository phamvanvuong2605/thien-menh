// Same commitments as Quỹ giờ and same work count as Sổ Hôm nay. Nothing is
// created, assigned, or completed by this read model. No diary/personal time inference.
import {snapshotPlan,commitmentPreview} from './chap-menh-plan.js';
import {countsToday,safeId,today,validDay} from './tasks.js';
import {nextDecision} from './decision-window.js';
import {todayPlan} from './tu-than-planning.js';

const clock=d=>d.getHours()*60+d.getMinutes();
const int=(n,a,b)=>Number.isSafeInteger(n)&&n>=a&&n<=b;
const slotShape=x=>Boolean(x&&validDay(x.day)&&int(x.start,0,1439)&&int(x.end,x.start+1,1440));

function eligible(p,item,b,minute,{startedOnly=false,onceOnly=false}={}){
  return Boolean(!p.rest&&item&&!item.blockedBy&&b.end>minute&&
    (!startedOnly||b.start<=minute)&&
    (!onceOnly||item.period==='once'&&!item.deadlinePassed)&&
    (!item.dueTime||!item.deadlinePassed&&!item.lateReservations.some(l=>l.start===b.start)));
}

// Starts use this check against the latest profile under the save lock. Starting
// an upcoming block early is allowed by the explicit planner button, not by the cue.
export function canStartCommitment(s,id,slot,d=new Date(),options={}){
  if(s.timer||!safeId(id)||!slotShape(slot)||slot.day!==today(d))return false;
  const exact=s.chapMenh?.days?.[slot.day]?.blocks?.some(b=>b.id===id&&b.start===slot.start&&b.end===slot.end);
  if(!exact)return false;
  const p=snapshotPlan(s,slot.day,d);
  return eligible(p,p.items.find(t=>t.id===id),slot,clock(d),options);
}

export function todayWorkDesk(s,d=new Date()){
  const day=today(d),minute=clock(d),plan=todayPlan(s,d);
  const work=plan.open.filter(countsToday);
  const high=work.filter(t=>t.priority==='Cao');
  const p=snapshotPlan(s,day,d),items=new Map(p.items.map(t=>[t.id,t])),tasks=new Map(s.tasks.map(t=>[t.id,t]));
  const toDesk=(b,t)=>({id:b.id,day,start:b.start,end:b.end,title:t.title,goal:t.goal,
    goalTitle:tasks.get(t.goal)?.title??'',elapsed:Math.max(0,minute-b.start),remaining:b.end-Math.max(minute,b.start)});
  let current=null,next=null,cue=null;
  for(const b of p.blocks){
    const item=items.get(b.id);
    if(!eligible(p,item,b,minute))continue;
    const row=toDesk(b,item);
    if(b.start<=minute){
      current??=row;
      if(!s.timer&&eligible(p,item,b,minute,{startedOnly:true,onceOnly:true}))cue??=row;
    }else next??=row;
  }
  const decision=s.timer?null:nextDecision(p);
  const opportunity=decision?{title:decision.target.title,cutoff:decision.paths[0].actBy}:null;
  return {day,opportunity,workCount:work.length,highCount:high.length,highTitle:high[0]?.title??'',deadlineCount:plan.open.length-work.length,
    freeMinutes:p.freeMinutes,rest:p.rest,current,next,cue};
}

/* A concrete near-term choice, not a new scheduling engine. Use only existing
 * proposals that fit a single real gap, preserve other appointments, and
 * pass the planner's exact commitment checks when pressed. */
export function deskDecision(s,d=new Date()){
  if(s.timer)return null;
  const day=today(d),p=commitmentPreview(s,day,d);
  if(p.rest||!p.declared||p.blocks.some(b=>b.start<=clock(d)&&b.end>clock(d)))return null;
  const minute=clock(d),gap=p.free[0];
  if(!gap||gap.start>minute+15)return null;
  const b=p.proposals.filter(b=>b.start>=gap.start&&b.end<=gap.end).sort((a,b)=>a.start-b.start)[0];
  const task=b?p.items.find(t=>t.id===b.id):null;
  const waiting=p.items.find(t=>t.priority==='Cao'&&!t.block&&!t.blockedBy&&!t.deadlinePassed&&
    t.remaining>gap.end-gap.start);
  return {
    gap, waiting:waiting?{title:waiting.title,minutes:waiting.remaining}:null,
    next:p.blocks.find(x=>x.start>=gap.end)?.start??null,
    offer:b&&task?{id:b.id,title:task.title,start:b.start,end:b.end,day,stamp:p.stamp,previewAt:+d}:null
  };
}
