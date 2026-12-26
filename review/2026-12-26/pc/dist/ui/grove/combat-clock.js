import {between,movementFrame,villageStep} from '../world/movement.js';

export function createCombatClock(fight){
  const bodies=[fight.hero,...fight.foes];
  const previous=new Map(bodies.map(body=>[body,{}]));
  let last=null,carry=0,previousTime=fight.time;
  const snap=()=>{
    previousTime=fight.time;
    for(const body of bodies){
      const point=previous.get(body);
      point.x=body.x;point.y=body.y;point.gait=body.gait;
    }
  };
  snap();
  return {
    reset(){last=null;carry=0;snap();},
    advance(now,step){
      const timing=movementFrame(last,now,carry);
      last=now;
      carry=timing.carry;
      if(timing.reset)snap();
      for(let i=0;i<timing.steps;i++){snap();step(villageStep);}
      return timing;
    },
    time(){return previousTime+(fight.time-previousTime)*Math.min(1,carry/villageStep);},
    stationary(body){
      const old=previous.get(body);
      return !old||old.x===body.x&&old.y===body.y;
    },
    sample(body){
      const old=previous.get(body);
      if(!old)return body;
      const alpha=Math.min(1,carry/villageStep);
      return {...between(old,body,alpha),gait:old.gait+(body.gait-old.gait)*alpha};
    }
  };
}
