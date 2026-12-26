import {mixedAdmissionChoices} from './thu-xa-mixed.js';
// Thủ Xả: find feasible admission sets, not a judgement of their personal worth.
const order=(a,b)=>(a.deadlineMinute??1440)-(b.deadlineMinute??1440)||a.id.localeCompare(b.id);
const len=b=>b.end-b.start;
const ids=bs=>[...new Set(bs.map(x=>x.id))].sort().join('|');
const total=bs=>bs.reduce((n,b)=>n+len(b),0);
const fit=(task,gap)=>gap.start+task.remaining<=Math.min(gap.end,task.deadlineMinute??1440);
function greedy(queue,p,best=false){
 const gaps=p.free.map(x=>({...x})),blocks=[];
 for(const t of queue){
  const allowed=gaps.filter(g=>fit(t,g));if(best)allowed.sort((a,b)=>Math.min(a.end,t.deadlineMinute??1440)-a.start-(Math.min(b.end,t.deadlineMinute??1440)-b.start));
  const g=allowed[0];if(!g)continue;const b={id:t.id,start:g.start,end:g.start+t.remaining};blocks.push(b);g.start=b.end;
 }
 return blocks.sort((a,b)=>a.start-b.start);
}
export function admissionChoices(queue,p,protectedId=''){
 if(queue.some(t=>t.split===true))return mixedAdmissionChoices(queue,p,protectedId);
 const tasks=[...queue].sort(order),sets=new Map();
 if(!tasks.length)return {sets:[],truncated:false,allFit:true};
 let truncated=tasks.length>9,visited=0,stop=false;
 const add=blocks=>{if(blocks.length&&!sets.has(ids(blocks)))sets.set(ids(blocks),blocks.slice().sort((a,b)=>a.start-b.start));};
 // A feasible full inclusion trivially dominates every smaller set.
 const full=greedy(tasks,p);add(full);
 if(full.length===tasks.length)return {sets:[full],truncated:false,allFit:true};
 if(!truncated){
  const memo=new Set(),n=tasks.length,limit=24000;
  const visit=(mask,gaps,blocks)=>{
   if(stop)return;
   const k=mask+':'+gaps.map(g=>g.start).join(',');
   if(memo.has(k))return;
   if(++visited>limit){truncated=true;stop=true;return;}
   memo.add(k);add(blocks);
   if(blocks.length===n){stop=true;return;}
   for(let j=0;j<n&&!stop;j++){
    if(mask&(1<<j))continue;
    const t=tasks[j];
    for(let i=0;i<gaps.length&&!stop;i++){
     if(!fit(t,gaps[i]))continue;
     const b={id:t.id,start:gaps[i].start,end:gaps[i].start+t.remaining},next=gaps.map((g,u)=>u===i?{...g,start:b.end}:g);
     visit(mask|(1<<j),next,[...blocks,b]);
    }
   }
  };
  visit(0,p.free,[]);
 }
 if(![...sets.values()].some(bs=>bs.length===tasks.length)){
  const variants=[tasks,[...tasks].sort((a,b)=>a.remaining-b.remaining||order(a,b)),[...tasks].sort((a,b)=>b.remaining-a.remaining||order(a,b))];
  for(const t of tasks.slice(0,40))variants.push([t,...tasks.filter(a=>a!==t)]);
  if(protectedId){const t=tasks.find(t=>t.id===protectedId);if(t)variants.push([t,...tasks.filter(a=>a!==t)]);}
  for(const q of variants)for(const best of [false,true])add(greedy(q,p,best));
 }
 const fullSet=[...sets.values()].find(bs=>bs.length===tasks.length);
 if(fullSet)return {sets:[fullSet],truncated:false,allFit:true};
 // Drop inclusion-dominated sets. Distinct alternatives have at least one
 // named task retained in one and omitted in the other.
 const ranked=[...sets.values()].sort((a,b)=>b.length-a.length||total(b)-total(a)||ids(a).localeCompare(ids(b)));
 const maximal=[];
 for(const bs of ranked){
  if(!maximal.some(a=>bs.every(b=>a.some(x=>x.id===b.id))))maximal.push(bs);
 }
 const protectedFeasible=!protectedId||maximal.some(bs=>bs.some(b=>b.id===protectedId));
 const filtered=protectedFeasible&&protectedId?maximal.filter(bs=>bs.some(b=>b.id===protectedId)):maximal;
 return {sets:filtered.slice(0,4),truncated:truncated||filtered.length>4,allFit:false,protectedFeasible,alternatives:filtered.length};
}
