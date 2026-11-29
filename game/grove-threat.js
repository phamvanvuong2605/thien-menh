import {groveAttackPatterns,groveEnemies} from './content.js';
import {direction,metric,walkableGrove} from './grove-map.js';

export function prepareThreat(foe,hero,time){
  const enemy=groveEnemies[foe.id];
  const turn=foe.attacks++;
  const line=length=>{
    const face=direction(foe,hero);
    const origin={x:foe.x,y:foe.y};
    let point=origin;
    for(let distance=6;distance<=length;distance+=6){
      const next={x:foe.x+face.x*distance,y:foe.y+face.y*distance*.72};
      if(!walkableGrove(next,3))break;
      point=next;
    }
    return {shape:'line',origin,face,point,radius:24,
      ends:time+.76,name:'Rượt Trúc',heavy:true};
  };
  const circle={shape:'circle',point:{x:hero.x,y:hero.y},radius:enemy.hitRadius,
    ends:time+enemy.windup,name:'Vồ',heavy:foe.id==='wraith'};
  let pattern=circle;
  if(foe.id==='wraith'&&turn%3===2)pattern={...circle,radius:93,point:{x:foe.x,y:foe.y},ends:time+1.03,name:'Quật Rễ'};
  if(foe.id==='elite'&&turn%2===0)pattern=line(168);
  if(foe.id==='king'){
    if(foe.phase===2&&turn%3===0)pattern={...circle,shape:'ring',point:{x:foe.x,y:foe.y},
      radius:165,inner:61,ends:time+1.14,name:'Vòng Chấn Sơn',heavy:true,interruptible:false};
    else if(turn%3!==2)pattern={...line(214),ends:time+.84,name:'Xé Rừng'};
  }
  return {start:time,interruptible:true,...pattern};
}

export function nextPattern(foe){
  const enemy=groveEnemies[foe.id];
  const pattern=foe.phase===2?enemy.phaseTwo??enemy.patterns:enemy.patterns;
  const id=pattern?.[foe.attacks%pattern.length];
  return id?{id,...groveAttackPatterns[id]}:null;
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
export function preparePattern(foe,hero,time,pattern){
  const origin={x:foe.x,y:foe.y},face=direction(foe,hero);
  const distance=metric(foe,hero);
  const free=Math.max(0,distance-foe.radius-hero.radius-2);
  const length=pattern.shape==='line'?(pattern.travel??0):Math.min(free,pattern.travel??0);
  const landing=travelEnd(origin,face,length,foe.radius);
  const point=pattern.shape==='line'?landing:
    pattern.mouth?offset(landing,face,Math.min(pattern.mouth,distance)):origin;
  foe.attacks++;
  return {...pattern,pattern:pattern.id,origin,face,landing,point,start:time,index:0,
    ends:time+pattern.marks[0],end:time+pattern.marks.at(-1)+pattern.recovery,
    interruptible:pattern.interruptible!==false};
}

export function inThreat(wind,hero,padding=wind.pattern?0:hero.radius??0){
  const {point,radius,inner,shape,origin,face}=wind;
  if(shape==='line'){
    const length=metric(origin,point);
    const x=hero.x-origin.x,y=(hero.y-origin.y)/.72;
    const projected=x*face.x+y*face.y;
    return Math.hypot(x-face.x*Math.max(0,Math.min(length,projected)),
      y-face.y*Math.max(0,Math.min(length,projected)))<radius+padding;
  }
  const distance=metric(point,hero);
  if(shape==='arc'&&distance>0){
    const heading=direction(point,hero);
    if(heading.x*face.x+heading.y*face.y<Math.cos(wind.half))return false;
  }
  return distance<radius+padding&&(!inner||distance>inner-padding);
}
