import {swordMomentum} from './sword-content.js';
import {statusTime} from './grove-status.js';
import {cultivationTracks} from './path-content.js';

export function pathRuntime(id){
  return Object.hasOwn(cultivationTracks,id)?{id,until:0,ready:0,target:'',marks:0,combo:0}:null;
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
export function swordMarks(field){
  const p=field.path;
  return p?.id==='sword'&&p.until>field.time?p.marks:0;
}
export function resetSwordTempo(field,loss=swordMomentum.max){
  const p=field.path;
  if(p?.id!=='sword')return;
  p.marks=Math.max(0,swordMarks(field)-loss);
  if(!p.marks){p.until=0;p.target='';}
  p.combo=0;
}
export function swordSelect(field,target){
  const p=field.path;
  if(p?.id==='sword'&&p.target&&p.target!==target&&swordMarks(field)<swordMomentum.max)resetSwordTempo(field);
}
export function pathSwordContact(field,foe,counter,index){
  const p=field.path;
  if(p?.id!=='sword')return;
  if(!foe){
    resetSwordTempo(field,1);
    signal(field,field.hero,'sword-miss');
    return;
  }
  swordSelect(field,foe.id);
  p.combo=index===0||p.combo===index?index+1:0;
  if(p.combo===3)signal(field,foe,'sword-chain');
  if(counter)signal(field,foe,'sword-counter');
  const before=swordMarks(field);
  if(before===swordMomentum.max)return;
  p.marks=Math.min(swordMomentum.max,before+(counter?2:1));
  p.target=foe.id;
  const full=p.marks===swordMomentum.max;
  p.until=field.time+(full?swordMomentum.ready:swordMomentum.partial)+(field.hero.tempoBonus??0);
  signal(field,field.hero,full?'path-ready':'sword-gain');
}
export function pathDamage(field,foe,id){
  const p=field.path;
  if(p?.id!=='body'||p.until<=field.time||id!=='strike'||p.target!==foe.id)return 0;
  p.until=0;
  signal(field,foe,'path-hit');
  return cultivationTracks.body.bonus;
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
