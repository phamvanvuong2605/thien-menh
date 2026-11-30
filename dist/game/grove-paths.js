import {statusTime} from './grove-status.js';
import {cultivationTracks} from './path-content.js';

export function pathRuntime(id){
  return Object.hasOwn(cultivationTracks,id)?{id,until:0,ready:0,target:'',chain:0}:null;
}
function signal(field,actor,kind){
  field.events.push({kind,x:actor.x,y:actor.y,id:field.path.id});
}
function prepare(field,target,prevented=0){
  const p=field.path,spec=cultivationTracks[p.id];
  if(p.ready>field.time)return;
  p.until=field.time+spec.duration;
  p.ready=field.time+spec.cooldown;
  p.target=target;
  field.events.push({kind:'path-ready',x:field.hero.x,y:field.hero.y,id:p.id,target,prevented});
}
export function pathSwordContact(field,index,hit,counter){
  const p=field.path;
  if(p?.id!=='sword')return;
  p.chain=hit&&(index===0||p.chain===index)?index+1:0;
  if(hit&&(counter||p.chain===3))prepare(field,'');
}
export function pathDamage(field,foe,id){
  const p=field.path;
  if(!p||p.until<=field.time)return 0;
  const connects=p.id==='sword'&&(id==='leaf'||id==='gale')||
    p.id==='body'&&id==='strike'&&p.target===foe.id;
  if(!connects)return 0;
  p.until=0;
  signal(field,foe,'path-hit');
  return cultivationTracks[p.id].bonus;
}

export function pathWardContact(field,foe,prevented){
  if(field.path?.id!=='body'||prevented<=0||!field.hero.hp)return;
  const spec=cultivationTracks.body;
  if(field.time-field.hero.wardCastAt<=spec.timing)prepare(field,foe.id,prevented);
}
export function pathStorm(field,foe,enemy){
  if(field.path?.id!=='spell'||!enemy.stunScale||foe.pathStormReady>field.time||
    !statusTime(foe,'slow',field.time))return 0;
  const spec=cultivationTracks.spell;
  delete foe.status.slow;
  foe.pathStormReady=field.time+spec.cooldown;
  signal(field,foe,'path-hit');
  return spec.duration;
}
