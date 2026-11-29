import {sandboxFight,sandboxSkills,sandboxDemo,sandboxVersions} from '../game/grove-sandbox.js';
import {createSandboxInput} from '../ui/grove/sandbox-input.js';
import {createCombatClock} from '../ui/grove/combat-clock.js';
import {metric} from '../game/grove-map.js';

const dt=1/120;
const round=value=>Number(value.toFixed(3));
function releaseAt(version,release,refresh){
  const f=sandboxFight(version,'course'),rules=sandboxSkills(f),clock=createCombatClock(f),input=createSandboxInput();
  Object.assign(f.hero,{x:630,y:480});
  clock.reset();
  input.keyDown('KeyD','d');
  let before,drewAt;
  for(let i=0;i<=refresh;i++){
    const at=i*1000/refresh;
    if(!before&&at>=release){
      before={x:f.hero.x,y:f.hero.y};
      input.keyUp('KeyD');
    }
    clock.advance(at,elapsed=>rules.step(f,elapsed,input.read(f.hero)));
    if(before&&!f.hero.move&&clock.stationary(f.hero)){drewAt=at;break;}
  }
  return {elapsed:round(drewAt-release),overrun:round(metric(before,f.hero))};
}
function battle(version,scenario){
  const f=sandboxFight(version,scenario),rules=sandboxSkills(f),entries=[],deaths=[];
  let gap=Infinity;
  const limit=scenario==='patrol'?34:12;
  for(let i=0;i<Math.round(limit/dt)&&!f.outcome;i++){
    rules.step(f,dt,sandboxDemo(f,rules));
    const bodies=[f.hero,...f.foes].filter(unit=>unit.hp);
    for(let a=0;a<bodies.length;a++)for(let b=a+1;b<bodies.length;b++){
      gap=Math.min(gap,metric(bodies[a],bodies[b])-bodies[a].radius-bodies[b].radius);
    }
    for(const event of rules.drain(f)){
      if(['ai-state','ai-route','counter','warning','fallen'].includes(event.kind))entries.push(event);
      if(event.kind==='defeat')deaths.push(event.id);
    }
  }
  return {time:round(f.time),outcome:f.outcome||null,hp:f.hero.hp,clearance:Number.isFinite(gap)?round(gap):null,deaths,
    actors:f.foes.map(foe=>({id:foe.id,changes:foe.nav?.transitions,replans:foe.nav?.plans})),entries};
}
const data={environment:'Node · fixed simulation and virtual display timestamps',release:{},cases:{}};
for(const version of ['new','stable']){
  const label=sandboxVersions[version];
  data.release[label]={};
  for(const fps of [30,60,120,144]){
    const runs=Array.from({length:30},(_,i)=>releaseAt(version,400+i/fps*1000/30,fps));
    data.release[label][fps]={maxMs:Math.max(...runs.map(run=>run.elapsed)),maxDrift:Math.max(...runs.map(run=>run.overrun)),runs};
  }
  data.cases[label]={};
  for(const scenario of ['wolf','wraith','duo','fall',...(version==='stable'?['patrol']:[])]){
    data.cases[label][scenario]=battle(version,scenario);
  }
}
console.log(JSON.stringify(data,null,2));
