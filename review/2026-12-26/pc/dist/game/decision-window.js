// Cửa Cơ: a counterfactual using bookings, not a prediction or permission.
// Change at most one other booking, keep its whole duration and all other bookings.
// Times are local wall-clock minutes; all intervals are half-open.
const overlap=(a,b)=>a.start<b.end&&b.start<a.end;
const size=b=>b.end-b.start;
const before=(w,cut)=>({...w,end:Math.min(w.end,cut)});
const diff=(windows,b)=>windows.flatMap(w=>!overlap(w,b)?[w]:
  [{start:w.start,end:Math.min(w.end,b.start)},{start:Math.max(w.start,b.end),end:w.end}].filter(x=>x.start<x.end));
const choose=(a,b)=>!a||b.actBy>a.actBy||
  b.actBy===a.actBy&&(b.cost<a.cost||b.cost===a.cost&&b.keep.start<a.keep.start)?b:a;
export function decisionWindow(p,targetId,elapsed=p.elapsedBefore){
  if(p.rest||!p.declared||!p.blocks.length||elapsed>=1440)return null;
  const t=p.items.find(t=>t.id===targetId);
  const dependent=id=>p.items.some(x=>x.blockedBy===id);
  if(!t||t.deadlineMinute==null||t.deadlinePassed||!Number.isSafeInteger(t.remaining)||
    t.remaining<1||t.blocks.length||t.blockedBy||dependent(t.id))return null;
  const clip=p.windows.map(w=>({...w,start:Math.max(w.start,elapsed)})).filter(w=>size(w)>0);
  const allFree=p.blocks.reduce(diff,clip);
  const starts=allFree.map(w=>before(w,t.deadlineMinute)).filter(w=>size(w)>=t.remaining);
  const freeBefore=allFree.map(w=>before(w,t.deadlineMinute)).reduce((n,w)=>n+Math.max(0,size(w)),0);
  if(starts.length)return {target:t,mode:'direct',freeBefore};
  const lookup=new Map(p.items.map(t=>[t.id,t]));
  const paths=[];
  for(const old of p.blocks){
    const mover=lookup.get(old.id);
    if(old.start<elapsed||old.start>=t.deadlineMinute||!mover||
      mover.deadlinePassed||mover.due&&mover.due<p.day||mover.blockedBy||dependent(mover.id)||
      mover.blocks.length!==1)continue;
    const free=p.blocks.filter(b=>b!==old).reduce(diff,clip);
    const amount=size(old),cap=mover.deadlineMinute??1440;
    let best=null;
    for(const w of free){
      const first=Math.max(w.start,old.start-t.remaining+1);
      const last=Math.min(w.end-t.remaining,t.deadlineMinute-t.remaining,old.end-1);
      for(let start=first;start<=last;start++){
        const keep={id:t.id,start,end:start+t.remaining};
        for(const g of diff(free,keep)){
          const latest=Math.min(cap,g.end)-amount;
          if(latest<g.start)continue;
          const actBy=Math.min(start,old.start,latest);
          // Starting later than this minute invalidates one of the two slots.
          const ms=Math.min(latest,Math.max(g.start,old.start,actBy));
          const move={id:old.id,start:ms,end:ms+amount};
          best=choose(best,{old,move,keep,actBy,cost:Math.abs(ms-old.start),mover});
        }
      }
    }
    if(best)paths.push(best);
  }
  paths.sort((a,b)=>b.actBy-a.actBy||a.cost-b.cost||a.keep.start-b.keep.start||a.old.start-b.old.start);
  return {target:t,mode:paths.length?'trade':'none',paths,freeBefore};
}
// Display at most one decision, to avoid presenting several speculative moves as a plan.
export function nextDecision(p){
  if(p.rest||!p.declared||!p.blocks.length)return null;
  const candidates=p.items.filter(t=>t.deadlineMinute!==null&&!t.deadlinePassed&&t.remaining>0&&!t.blocks.length&&
    !t.blockedBy&&!p.free.some(w=>Math.min(t.deadlineMinute,w.end)-w.start>=t.remaining)).slice(0,3);
  return candidates.map(t=>decisionWindow(p,t.id)).filter(q=>q?.mode==='trade')
    .sort((a,b)=>a.paths[0].actBy-b.paths[0].actBy)[0]??null;
}
