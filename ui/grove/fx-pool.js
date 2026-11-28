import {effectDuration} from './vfx.js';

const limit=72;
export function createCombatEffects(){
  const free=Array.from({length:limit},()=>({}));
  const active=[];
  return {
    active,
    add(event,clock){
      const slot=free.pop()??active.shift();
      for(const key of Object.keys(slot))delete slot[key];
      active.push(Object.assign(slot,event,{stamp:clock}));
    },
    expire(clock){
      let kept=0;
      for(const event of active){
        if(clock-event.stamp>=effectDuration(event.kind))free.push(event);
        else active[kept++]=event;
      }
      active.length=kept;
    }
  };
}
