import {groveAttackPatterns,groveEnemies} from './content.js';
import {direction,metric,walkableGrove} from './grove-map.js';
import {duelContact} from './grove-duel-geometry.js';

export function nextPatternId(foe){
  const enemy=groveEnemies[foe.id];
  const sequence=foe.phase===2?enemy.phaseTwo:enemy.patterns;
  return sequence[foe.attacks%sequence.length];
}
const offset=(from,face,distance)=>({x:from.x+face.x*distance,y:from.y+face.y*distance*.72});
function travelEnd(origin,face,length,radius){
  let last=origin;
  const count=Math.max(1,Math.ceil(length/4));
  for(let i=1;i<=count;i++){
    const candidate=offset(origin,face,length*i/count);
    if(!walkableGrove(candidate,radius))break;
    last=candidate;
  }
  return last;
}
export function preparePattern(foe,hero,time,id){
  const pattern=groveAttackPatterns[id];
  const origin={x:foe.x,y:foe.y},face=direction(foe,hero);
  const distance=metric(foe,hero);
  const free=Math.max(0,distance-foe.radius-hero.radius-2);
  const length=pattern.shape==='line'?(pattern.travel??0):Math.min(free,pattern.travel??0);
  const landing=travelEnd(origin,face,length,foe.radius);
  const point=pattern.shape==='line'?landing:
    pattern.mouth?offset(landing,face,Math.min(pattern.mouth,distance)):origin;
  foe.attacks++;
  return {...pattern,pattern:id,origin,face,landing,point,start:time,index:0,
    ends:time+pattern.marks[0],end:time+pattern.marks.at(-1)+pattern.recovery,
    interruptible:pattern.interruptible!==false};
}

export function inThreat(wind,hero){
  if(wind.shapes)return !!duelContact(wind.origin,wind.shapes,hero);
  const {point,radius,inner,shape,origin,face}=wind;
  if(wind.authored){
    if(shape==='ring'){
      const distance=metric(point,hero),hurt=hero.hurt;
      return distance<radius+hurt&&distance>inner-hurt;
    }
    const region=shape==='line'?{shape,point:origin,radius,face,length:metric(origin,point)}:
      {shape,point,radius,face,half:wind.half};
    return !!duelContact(origin,[region],hero);
  }
  if(shape==='line'){
    const length=metric(origin,point);
    const x=hero.x-origin.x,y=(hero.y-origin.y)/.72;
    const projected=x*face.x+y*face.y;
    return Math.hypot(x-face.x*Math.max(0,Math.min(length,projected)),
      y-face.y*Math.max(0,Math.min(length,projected)))<radius;
  }
  const distance=metric(point,hero);
  if(shape==='arc'&&distance>0){
    const heading=direction(point,hero);
    if(heading.x*face.x+heading.y*face.y<Math.cos(wind.half))return false;
  }
  return distance<radius&&(!inner||distance>inner);
}
