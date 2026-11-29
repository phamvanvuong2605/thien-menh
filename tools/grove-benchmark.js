import {benchmarkFight,benchmarkInput} from '../game/grove-benchmark.js';
import {stepGroveFight,takeGroveEvents} from '../game/grove.js';
import {metric} from '../game/grove-map.js';

const dt=1/120;
const to2=value=>Number(value.toFixed(2));
function turning(reconstruct){
  const fight=benchmarkFight(reconstruct);
  fight.foes.length=0;
  let previous={x:0,y:0},largest=0,first=0,stop=0;
  for(let i=0;i<96;i++){
    const start={x:fight.hero.x,y:fight.hero.y};
    const heading=i<30?{x:1,y:0}:i<60?{x:0,y:-1}:{x:0,y:0};
    stepGroveFight(fight,dt,heading);
    const speed={x:(fight.hero.x-start.x)/dt,y:(fight.hero.y-start.y)/.72/dt};
    if(!i)first=Math.hypot(speed.x,speed.y);
    if(i>=60)stop+=metric(start,fight.hero);
    largest=Math.max(largest,Math.hypot(speed.x-previous.x,speed.y-previous.y));
    previous=speed;
  }
  return {firstStepSpeed:to2(first),maxSpeedChangePerTick:to2(largest),brakeDistance:to2(stop)};
}
function match(reconstruct,duo){
  const fight=benchmarkFight(reconstruct,duo);
  let separation=Infinity;
  const contacts=[],swings=[];
  let dodged=0;
  for(let frame=0;frame<120*18&&!fight.outcome;frame++){
    stepGroveFight(fight,dt,benchmarkInput(fight));
    const units=[fight.hero,...fight.foes].filter(body=>body.hp);
    for(let i=0;i<units.length;i++)for(let j=i+1;j<units.length;j++){
      separation=Math.min(separation,metric(units[i],units[j])-units[i].radius-units[j].radius);
    }
    for(const event of takeGroveEvents(fight)){
      if(event.kind==='enemy-contact')contacts.push(to2(fight.time));
      if(event.kind==='slash')swings.push(event.index+1);
      if(event.kind==='counter-open')dodged++;
    }
  }
  return {outcome:fight.outcome,time:to2(fight.time),hp:fight.hero.hp,minSeparation:to2(separation),contacts,swings,dodged};
}
for(const reconstruct of [false,true]){
  console.log(JSON.stringify({version:reconstruct?'prototype':'0.3.5d',turn:turning(reconstruct),
    single:match(reconstruct,false),duo:match(reconstruct,true)},null,2));
}
