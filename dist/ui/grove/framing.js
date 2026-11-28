import {metric} from '../../game/grove-map.js';

export function combatFocus(fight,hero){
  const candidates=fight.foes.filter(foe=>foe.hp&&metric(hero,foe)<370);
  const danger=candidates.find(foe=>foe.wind)??candidates.find(foe=>foe.id===fight.target)??candidates[0];
  if(!danger)return {x:hero.x,y:hero.y};
  const weight=fight.kind==='king'?.32:.23;
  return {x:hero.x+(danger.x-hero.x)*weight,y:hero.y+(danger.y-hero.y)*weight};
}
