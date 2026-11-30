import {cultivationTracks} from './path-content.js';

export function pathRuntime(id){
  return Object.hasOwn(cultivationTracks,id)?{id,until:0,ready:0,target:'',chain:0}:null;
}
function signal(field,actor,kind){
  field.events.push({kind,x:actor.x,y:actor.y,id:field.path.id});
}
function prepare(field,target){
  const p=field.path,spec=cultivationTracks[p.id];
  if(p.ready>field.time)return;
  p.until=field.time+spec.duration;
  p.ready=field.time+spec.cooldown;
  p.target=target;
  signal(field,field.hero,'path-ready');
}
export function pathSwordContact(field,index,hit,counter){
  const p=field.path;
  if(p?.id!=='sword')return;
  p.chain=hit&&(index===0||p.chain===index)?index+1:0;
  if(hit&&(counter||p.chain===3))prepare(field,'');
}
export function pathDamage(field,foe,id){
  const p=field.path;
  if(!p||p.until<=field.time||p.id!=='sword'||!['leaf','gale'].includes(id))return 0;
  p.until=0;
  signal(field,foe,'path-hit');
  return cultivationTracks[p.id].bonus;
}
