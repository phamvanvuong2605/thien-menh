import {groveStatuses} from './content.js';

export function applyStatus(unit,id,now,duration){
  if(!Object.hasOwn(groveStatuses,id))return 0;
  const end=Math.max(unit.status[id]??0,now+duration);
  unit.status[id]=end;
  return end;
}
export const statusTime=(unit,id,now)=>Math.max(0,(unit.status[id]??0)-now);
export function expireStatuses(unit,now){
  const expired=Object.keys(unit.status).filter(id=>unit.status[id]<=now);
  for(const id of expired)delete unit.status[id];
  return expired;
}
export const movementFactor=(unit,now)=>statusTime(unit,'slow',now)?groveStatuses.slow.speed:1;
