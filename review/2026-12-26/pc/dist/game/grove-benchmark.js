import {createGroveFight,queueGroveStrike,targetGrove,useGrove} from './grove.js';
import {direction,metric} from './grove-map.js';
import {inThreat} from './grove-threat.js';

export const benchmarkStats={hp:26,attack:11,defense:2,speed:6,spirit:0};
export function benchmarkFight(reconstruct=false,duo=false){
  const fight=createGroveFight(benchmarkStats);
  fight.sandbox=true;
  fight.reconstruct=reconstruct;
  if(!duo)fight.foes.length=1;
  Object.assign(fight.hero,{x:570,y:548,face:{x:1,y:0}});
  const [wolf,wraith]=fight.foes;
  Object.assign(wolf,{x:757,y:516,home:{x:757,y:516},benchmarkPattern:'wolfPounce'});
  if(wraith)Object.assign(wraith,{x:769,y:415,home:{x:769,y:415}});
  targetGrove(fight,'wolf');
  return fight;
}

const still={x:0,y:0};
export function benchmarkInput(fight){
  const {hero,time}=fight;
  if(fight.outcome)return still;
  if(time<.36)return {x:-1,y:0};
  if(time<.72)return {x:0,y:-1};
  if(time<1.03)return {x:1,y:0};
  const [wolf]=fight.foes;
  if(!fight.firstBenchDodge){
    const wind=wolf.wind;
    const to=direction(hero,wolf);
    if(wind&&wind.ends-time<=.14){
      const away={x:to.y,y:-to.x};
      fight.firstBenchDodge=useGrove(fight,'dash',away);
      return away;
    }
    return wind||metric(hero,wolf)<94?still:to;
  }
  const selected=fight.foes.find(foe=>foe.hp&&foe.id===fight.target)??fight.foes.find(foe=>foe.hp);
  const warning=fight.foes.find(foe=>foe.wind&&foe.wind.ends-time<.15&&inThreat(foe.wind,hero));
  if(warning){
    const to=direction(hero,warning);
    const away={x:to.y,y:-to.x};
    useGrove(fight,'dash',away);
    return away;
  }
  if(hero.dash)return still;
  if(metric(hero,selected)>64)return direction(hero,selected);
  if(!useGrove(fight,'strike'))queueGroveStrike(fight);
  return still;
}
