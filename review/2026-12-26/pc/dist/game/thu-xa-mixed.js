// Explicitly preemptible tasks (split:true) may use multiple native blocks.
// Closed-world minute-grid planner: all eligible work releases at free start.
// No personal priority or implicit split. Never mutate input.
const duration=b=>b.end-b.start;
const sum=bs=>bs.reduce((n,b)=>n+duration(b),0);
const countIds=bs=>new Set(bs.map(b=>b.id)).size;
const ids=bs=>[...new Set(bs.map(b=>b.id))].sort().join('|');
const deadline=t=>t.deadlineMinute??1440;
const order=(a,b)=>deadline(a)-deadline(b)||b.remaining-a.remaining||a.id.localeCompare(b.id);
const clone=gs=>gs.map(g=>({...g}));
function normalize(blocks){
 const sorted=blocks.map(b=>({...b})).sort((a,b)=>a.start-b.start||a.end-b.end);
 const out=[];
 for(const b of sorted){const prev=out.at(-1);if(prev&&prev.id===b.id&&prev.end===b.start)prev.end=b.end;else out.push(b);}
 return out;
}
function cut(gs,i,start,end){
 const g=gs[i],next=gs.slice(0,i);
 if(g.start<start)next.push({start:g.start,end:start});
 if(end<g.end)next.push({start:end,end:g.end});
 next.push(...gs.slice(i+1));return next;
}
function capacity(gs,d=1440){return gs.reduce((n,g)=>n+Math.max(0,Math.min(g.end,d)-g.start),0);}
function canWhole(t,gs){return gs.some(g=>Math.min(g.end,deadline(t))-g.start>=t.remaining);}
function splitEDF(tasks,gaps,seed){
 let gs=clone(gaps);const bs=[...seed];
 for(const t of [...tasks].sort(order)){
  let rem=t.remaining;
  while(gs.length&&rem){
   const g=gs[0],end=Math.min(g.end,deadline(t),g.start+rem);
   if(end<=g.start)break;
   const b={id:t.id,start:g.start,end};bs.push(b);rem-=duration(b);
   gs=cut(gs,0,b.start,b.end);
  }
  if(rem)return null;
 }
 return normalize(bs);
}
function greedy(queue,gaps,maxBlocks,preferWhole=true,reverseGaps=false){
 let gs=clone(gaps),bs=[];
 for(const t of queue){
  const allowed=gs.map((g,i)=>({g,i})).filter(({g})=>Math.min(g.end,deadline(t))-g.start>=t.remaining);
  if(reverseGaps)allowed.reverse();
  if(allowed.length&&(preferWhole||!t.split)){
   const {g,i}=allowed[0],b={id:t.id,start:g.start,end:g.start+t.remaining};
   if(bs.length+1>maxBlocks)continue;
   bs.push(b);gs=cut(gs,i,b.start,b.end);continue;
  }
  if(!t.split||capacity(gs,deadline(t))<t.remaining)continue;
  let rem=t.remaining,next=clone(gs),pieces=[];
  while(rem&&next.length){
   const g=next[0],end=Math.min(g.end,deadline(t),g.start+rem);
   if(end<=g.start)break;
   const b={id:t.id,start:g.start,end};pieces.push(b);rem-=duration(b);next=cut(next,0,b.start,b.end);
  }
  if(!rem&&bs.length+pieces.length<=maxBlocks){bs.push(...pieces);gs=next;}
 }
 return normalize(bs);
}
// Exact feasibility of one subset if no search bound hit: every minute-grid
// contiguous placement explored; EDF is feasible iff common-release preemptive
// jobs can fit after the contiguous blocks. Slot budget can bound EDF; marked
// truncated if it prevents otherwise feasible evaluation.
function feasible(tasks,gaps,budget,maxBlocks){
 if(!tasks.length)return [];
 const cs=tasks.filter(t=>!t.split),ss=tasks.filter(t=>t.split);
 const necessary=(remaining,gs)=>{
  let work=0;
  for(const t of [...remaining].sort(order)){work+=t.remaining;if(work>capacity(gs,deadline(t)))return false;}
  return remaining.every(t=>t.split||canWhole(t,gs));
 };
 const memo=new Set();
 function visit(pending,gs,bs){
  if(++budget.used>budget.limit){budget.truncated=true;return null;}
  if(!necessary([...pending,...ss],gs))return null;
  if(!pending.length){
   const result=splitEDF(ss,gs,bs);
   if(result&&result.length>maxBlocks){budget.truncated=true;return null;}
   return result;
  }
  if(bs.length+pending.length+ss.length>maxBlocks){budget.truncated=true;return null;}
  // Deterministic fail-first placement; fixed task order still enumerates every
  // legal minute start for that task within each free interval.
  const ranked=[...pending].sort((a,b)=>{
   const options=t=>gs.reduce((n,g)=>n+Math.max(0,Math.min(g.end,deadline(t))-g.start-t.remaining+1),0);
   return options(a)-options(b)||order(a,b);
  });
  const t=ranked[0],rest=pending.filter(x=>x!==t);
  const key=pending.map(x=>x.id).sort().join('|')+':'+gs.map(g=>g.start+'-'+g.end).join(',');
  if(memo.has(key))return null;memo.add(key);
  for(let i=0;i<gs.length;i++){
   const g=gs[i],last=Math.min(g.end,deadline(t))-t.remaining;
   if(last<g.start)continue;
   const starts=[g.start];if(last!==g.start)starts.push(last);
   for(const x of [...pending,...ss].map(deadline).sort((a,b)=>a-b))if(x>g.start&&x<last&&!starts.includes(x))starts.push(x);
   for(let x=g.start+1;x<last;x++)if(!starts.includes(x))starts.push(x);
   for(const start of starts){
    if(budget.used>budget.limit)return null;
    const b={id:t.id,start,end:start+t.remaining};const result=visit(rest,cut(gs,i,start,b.end),[...bs,b]);
    if(result)return result;
   }
  }
  return null;
 }
 return visit(cs,clone(gaps),[]);
}
export function mixedAdmissionChoices(queue,p,protectedId=''){
 const tasks=queue.map(t=>({...t,split:t.split===true})).sort(order),gaps=clone(p.free);
 if(!tasks.length)return {sets:[],truncated:false,allFit:true};
 const maxBlocks=Math.max(0,Number.isInteger(p.maxNewBlocks)?p.maxNewBlocks:144-(p.blocks?.length??0));
 const sets=new Map();
 const add=blocks=>{
  if(!blocks?.length||blocks.length>maxBlocks)return;
  const k=ids(blocks),prior=sets.get(k);
  // Fewer interruptions is useful for equivalent admitted task set.
  if(!prior||blocks.length<prior.length)sets.set(k,blocks);
 };
 const variants=[tasks,[...tasks].sort((a,b)=>a.remaining-b.remaining||order(a,b)),[...tasks].sort((a,b)=>b.remaining-a.remaining||order(a,b)),
  [...tasks].sort((a,b)=>Number(a.split)-Number(b.split)||order(a,b)),[...tasks].sort((a,b)=>Number(b.split)-Number(a.split)||order(a,b))];
 for(const t of tasks.slice(0,40))variants.push([t,...tasks.filter(x=>x.id!==t.id)]);
 if(protectedId){const t=tasks.find(t=>t.id===protectedId);if(t)variants.push([t,...tasks.filter(x=>x.id!==t.id)]);}
 for(const q of variants)for(const preferWhole of [true,false])for(const reverse of [false,true])add(greedy(q,gaps,maxBlocks,preferWhole,reverse));
 const full=()=>[...sets.values()].find(bs=>countIds(bs)===tasks.length);
 let f=full();if(f)return {sets:[f],truncated:false,allFit:true};
 const budget={used:0,limit:24000,truncated:tasks.length>9};
 if(tasks.length<=9){
  const subsets=[];
  for(let mask=1;mask<(1<<tasks.length);mask++){
   const sub=tasks.filter((_,i)=>mask&(1<<i));subsets.push(sub);
  }
  subsets.sort((a,b)=>b.length-a.length||b.reduce((n,t)=>n+t.remaining,0)-a.reduce((n,t)=>n+t.remaining,0));
  for(const sub of subsets){
   if(budget.used>budget.limit){budget.truncated=true;break;}
   if([...sets.values()].some(bs=>sub.every(t=>bs.some(b=>b.id===t.id))))continue;
   add(feasible(sub,gaps,budget,maxBlocks));
   f=full();if(f)return {sets:[f],truncated:false,allFit:true};
  }
 }
 const ranked=[...sets.values()].sort((a,b)=>countIds(b)-countIds(a)||sum(b)-sum(a)||a.length-b.length||ids(a).localeCompare(ids(b)));
 const maximal=[];
 for(const bs of ranked)if(!maximal.some(a=>bs.every(b=>a.some(x=>x.id===b.id))))maximal.push(bs);
 const protectedFeasible=!protectedId||maximal.some(bs=>bs.some(b=>b.id===protectedId));
 const filtered=protectedId&&protectedFeasible?maximal.filter(bs=>bs.some(b=>b.id===protectedId)):maximal;
 return {sets:filtered.slice(0,4),allFit:false,truncated:budget.truncated||filtered.length>4,protectedFeasible,alternatives:filtered.length};
}
