import {benchmarkFight,benchmarkInput} from './grove-benchmark.js';
import {canBufferGrove,canUseGrove,cycleGroveTarget,queueGroveStrike,stepGroveFight,takeGroveEvents,targetGrove,useGrove} from './grove.js';
import {createDuel,canDuelAct,duelInput,nextDuelTarget,duelTarget,stepDuel,drainDuelEvents} from './grove-duel.js';
import {direction,metric} from './grove-map.js';
import {inThreat} from './grove-threat.js';
import {duelContact} from './grove-duel-geometry.js';

const still={x:0,y:0};
const waypoints=[{x:865,y:526},{x:907,y:515},{x:954,y:517},{x:966,y:537},{x:944,y:514},
  {x:874,y:510},{x:839,y:551},{x:820,y:597}];
export const sandboxVersions={old:'0.3.5d',previous:'0.3.5e',new:'0.3.5f',stable:'0.3.5g',polished:'0.3.5h'};
export function sandboxFight(version,scenario){
  if(version==='polished')return createDuel(scenario,true,true);
  if(version==='stable')return createDuel(scenario,true);
  if(version==='new')return createDuel(scenario);
  const more=['wraith','duo','fall','patrol'].includes(scenario);
  const field=benchmarkFight(version==='previous',more);
  field.scenario=scenario;
  if(scenario==='course'){field.foes=[];field.target='';Object.assign(field.hero,{x:816,y:562});}
  if(scenario==='fall')field.hero.hp=10;
  if(scenario==='wraith'||scenario==='fall'){field.foes.shift();field.target='wraith';}
  if(scenario==='patrol')Object.assign(field.hero,{x:629,y:710});
  return field;
}
export function sandboxSkills(fight){
  return fight.duel?{
    act:duelInput,step:stepDuel,drain:drainDuelEvents,select:duelTarget,cycle:nextDuelTarget,
    ready:canDuelAct,buffer:(f,id)=>id==='strike'&&!!f.hero.action?.done
  }:{
    act:(f,id,heading)=>useGrove(f,id,heading)||id==='strike'&&queueGroveStrike(f),
    step:stepGroveFight,drain:takeGroveEvents,select:targetGrove,cycle:cycleGroveTarget,
    ready:canUseGrove,buffer:canBufferGrove
  };
}
function course(fight){
  const hero=fight.hero;
  let index=fight.waypoint??0;
  if(metric(hero,waypoints[index])<11){
    index=(index+1)%waypoints.length;
    fight.waypoint=index;
  }
  return {...direction(hero,waypoints[index]),run:true};
}
function sees(fight,foe){
  return fight.duel?duelContact(foe,foe.wind.shapes,fight.hero):inThreat(foe.wind,fight.hero);
}
export function sandboxDemo(fight,rules=sandboxSkills(fight)){
  const {scenario,hero,time}=fight;
  if(fight.outcome)return still;
  if(scenario==='course')return course(fight);
  if(scenario==='patrol')return still;
  if(scenario==='fall'){
    const enemy=fight.foes[0];
    return metric(hero,enemy)>79&&!enemy.wind?direction(hero,enemy):still;
  }
  if(!fight.duel&&scenario!=='wraith')return benchmarkInput(fight);
  if(time<.30)return {x:-1,y:0};
  if(time<.62)return {x:0,y:-1};
  if(time<.94)return {x:1,y:0};
  const available=fight.foes.filter(foe=>foe.hp);
  const enemy=available.find(foe=>foe.id===fight.target)??available[0];
  if(!enemy)return still;
  rules.select(fight,enemy.id);
  const to=direction(hero,enemy),distance=metric(hero,enemy);
  const attack=available.find(foe=>foe.wind);
  if(attack){
    const delta=attack.wind.ends-time;
    if(delta>0&&delta<.146&&!hero.dash&&rules.ready(fight,'dash')){
      const towards=direction(hero,attack);
      const forward={x:towards.y,y:-towards.x};
      if(!fight.benchEvaded||sees(fight,attack)){
        if(rules.act(fight,'dash',forward))fight.benchEvaded=true;
        return still;
      }
    }
    if(hero.dash)return still;
    if(!fight.benchEvaded){
      return distance>90&&delta>.24?to:still;
    }
  }else if(!fight.benchEvaded)return distance>86?to:still;
  if(hero.dash)return still;
  if(distance>70)return to;
  rules.act(fight,'strike',to);
  return still;
}
