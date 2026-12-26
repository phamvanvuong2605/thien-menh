// Research bridge between the authored pose sequence and host-owned custody.
// The pose clock is not an oracle. Each physical contact is a barrier: it
// cannot cross until native host authority AND geometry accept it.
import {statusAt,open,basketMouth,activeSeconds} from './handoff-render.mjs';
const EPS=1e-6;
const ev=[];
for(let cycle=0;cycle<3;cycle++){
 const start=cycle*3;
 ev.push({t:start+.50,type:'scoop',amount:4,cycle});
 for(let j=0;j<4;j++){
  const t=start+1.92+j*.078;
  ev.push({t,type:'release-grain',grain:cycle*4+j,cycle});
  ev.push({t:t+.25,type:'land-grain',grain:cycle*4+j,cycle});
 }
}
export const events=Object.freeze(ev.sort((a,b)=>a.t-b.t).map(Object.freeze));
export const poseCounts=r=>[r.inBasket.length,r.inScoop.length,r.inAir.length,r.inBag.length];
export function localPoseContact(event){
 const before=statusAt(event.t-EPS),after=statusAt(event.t+EPS);
 if(event.type==='scoop')return Math.hypot(after.b[0]-basketMouth[0],after.b[1]-basketMouth[1])<.01;
 if(event.type==='release-grain')return Math.abs(after.b[0]-open[0])<.02&&Math.abs(after.b[1]-(open[1]-6))<.02&&after.inAir.some(g=>g.id===event.grain);
 if(event.type==='land-grain'){
  const grain=before.inAir.find(g=>g.id===event.grain);
  return !!grain&&Math.hypot(grain.x-open[0],grain.y-open[1])<1&&after.inBag.includes(event.grain);
 }
 return false;
}
export function makeTransferController({witness,commit,active,start=null}={}){
 if(typeof witness!=='function'||typeof commit!=='function'||typeof active!=='function')throw TypeError('native host capability required');
 let t=start?.t??0,i=start?.event??0,blocked=null;
 if(start&&(!Number.isFinite(t)||t<0||t>activeSeconds||events.filter(e=>e.t<t).length!==i||!Array.isArray(start.counts)||poseCounts(statusAt(t)).some((n,j)=>n!==start.counts[j])))throw TypeError('invalid transfer cursor');
 const view=()=>({t,event:i,blocked,done:i===events.length&&t>=activeSeconds,pose:statusAt(t)});
 function tick(dt){
  if(!active()||!Number.isFinite(dt)||dt<=0)return view();
  const e=events[i],target=Math.min(activeSeconds,t+Math.min(dt,.08));
  if(!e||target<e.t){t=target;blocked=null;return view();}
  t=Math.max(t,e.t-EPS);
  const pose=statusAt(e.t+EPS);
  if(!localPoseContact(e)||!witness(e,pose)){blocked=e.type;return view();}
  if(!commit(e,pose)){blocked=e.type;return view();}
  i++;t=e.t+EPS;blocked=null;return view();
 }
 return Object.freeze({tick,view});
}
