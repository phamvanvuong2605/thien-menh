import {sandboxFight,sandboxSkills,sandboxDemo,sandboxVersions} from '../game/grove-sandbox.js';
import {metric} from '../game/grove-map.js';

for(const scenario of ['course','wolf','wraith','duo','fall']){
  for(const version of ['previous','new']){
    const fight=sandboxFight(version,scenario),rules=sandboxSkills(fight);
    let gap=Infinity,corners=0,previous,distance=0;
    const events=[];
    while(!fight.outcome&&fight.time<8){
      const from={x:fight.hero.x,y:fight.hero.y};
      rules.step(fight,1/120,sandboxDemo(fight,rules));
      events.push(...rules.drain(fight));
      distance+=metric(from,fight.hero);
      if(fight.waypoint!==previous){corners++;previous=fight.waypoint;}
      const bodies=[fight.hero,...fight.foes].filter(unit=>unit.hp);
      for(let i=0;i<bodies.length;i++)for(let j=i+1;j<bodies.length;j++){
        gap=Math.min(gap,metric(bodies[i],bodies[j])-bodies[i].radius-bodies[j].radius);
      }
    }
    console.log(JSON.stringify({
      version:sandboxVersions[version],scenario,outcome:fight.outcome,time:+fight.time.toFixed(3),
      hp:fight.hero.hp,clearance:Number.isFinite(gap)?+gap.toFixed(3):null,
      distance:+distance.toFixed(1),corners,counters:events.filter(event=>event.kind==='counter').length,
      actions:[...new Set(events.filter(event=>event.kind==='warning'||event.kind==='enemy-contact').map(event=>event.pattern).filter(Boolean))]
    }));
  }
}
