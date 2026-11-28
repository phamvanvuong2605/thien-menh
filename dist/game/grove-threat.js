import {groveEnemies} from './content.js';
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

export function inThreat(wind,hero,padding=hero.radius??0){
  const {point,radius,inner,shape,origin,face}=wind;
  if(shape==='line'){
    const length=metric(origin,point);
    const x=hero.x-origin.x,y=(hero.y-origin.y)/.72;
    const projected=x*face.x+y*face.y;
    return Math.hypot(x-face.x*Math.max(0,Math.min(length,projected)),
      y-face.y*Math.max(0,Math.min(length,projected)))<radius+padding;
  }
  const distance=metric(point,hero);
  return distance<radius+padding&&(!inner||distance>inner-padding);
}
