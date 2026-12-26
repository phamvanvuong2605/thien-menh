// An explicit, optional task link. No text parsing, no course, no grant.
import {isUnplanned} from './tasks.js';
const own=(s,id)=>s.tasks.find(t=>t.id===id&&t.period==='once'&&!isUnplanned(t));
const before=(s,id)=>(s.vdFlow??[]).find(x=>x.after===id)?.before??'';
const idOK=id=>typeof id==='string'&&id.length<=80&&/^[\w-]+$/.test(id);
export function validFlow(s){
  const links=s.vdFlow===undefined?[]:s.vdFlow;
  if(!Array.isArray(links)||links.length>s.tasks.length)return false;
  const edges=new Map(),once=new Set(s.tasks.filter(t=>t.period==='once'&&!isUnplanned(t)).map(t=>t.id)),checked=new Set();
  for(const x of links){
    if(!x||Object.getPrototypeOf(x)!==Object.prototype||Object.keys(x).length!==2||!idOK(x.before)||!idOK(x.after)||x.before===x.after||!once.has(x.before)||!once.has(x.after)||edges.has(x.after))return false;
    edges.set(x.after,x.before);
  }
  for(const a of edges.keys()){
    const visited=new Set();let n=a;
    while(edges.has(n)&&!checked.has(n)){if(visited.has(n))return false;visited.add(n);n=edges.get(n);}
    for(const x of visited)checked.add(x);
  }
  return true;
}
// The invalid candidates for 'before' are precisely this task and all its
// downstream descendants. Walk each edge once, irrespective of chain depth.
function descendants(s,after){
  const adjacent=new Map();
  for(const x of s.vdFlow??[]){const next=adjacent.get(x.before)??[];next.push(x.after);adjacent.set(x.before,next);}
  const seen=new Set([after]), todo=[after];
  while(todo.length){const id=todo.pop();for(const next of adjacent.get(id)??[]){if(!seen.has(next)){seen.add(next);todo.push(next);}}}
  return seen;
}
export function wouldCycle(s,after,prior){return descendants(s,after).has(prior);}
export function flowView(s,id){
  const task=own(s,id), prev=own(s,before(s,id));
  if(!task||!prev)return null;
  const done=s.grants[prev.id+':all']?.type==='task';
  return {id:prev.id,title:prev.title,done};
}
export function flowToken(s,id){
  // Bind to IDs, current relationship and title (ID alone could survive import).
  const task=own(s,id);if(!task)return '';
  return JSON.stringify([id,task.title,before(s,id),s.restoreEpoch??'',flowChoices(s,id).map(x=>[x.id,x.title])]);
}
export function flowChoices(s,id){
  const invalid=descendants(s,id);
  return s.tasks.filter(t=>t.period==='once'&&!isUnplanned(t)&&!invalid.has(t.id));
}
export function applyFlow(s,a){
  if(!validFlow(s)||!own(s,a.id)||a.expected!==flowToken(s,a.id))throw Error('Việc hoặc thứ tự đã đổi. Hãy mở lại.');
  if(typeof a.before!=='string'||a.before!==''&&(!own(s,a.before)||wouldCycle(s,a.id,a.before)))throw Error('Không thể nối vòng hoặc nối tới việc không còn phù hợp.');
  if(before(s,a.id)===a.before)return null;
  s.vdFlow=(s.vdFlow??[]).filter(x=>x.after!==a.id);
  if(a.before)s.vdFlow.push({after:a.id,before:a.before});
  if(!s.vdFlow.length)delete s.vdFlow;
  if(!validFlow(s))throw Error('Không lưu được thứ tự.');
  return a.before?'Đã lưu thứ tự việc.':'Đã bỏ thứ tự đã chọn.';
}
export function pruneFlow(s){
  if(s.vdFlow===undefined)return;
  s.vdFlow=s.vdFlow.filter(x=>own(s,x.after)&&own(s,x.before));
  if(!s.vdFlow.length)delete s.vdFlow;
}
export function linkedCount(s,id){
  return (s.vdFlow??[]).filter(x=>x.after===id||x.before===id).length;
}
