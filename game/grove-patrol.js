import {duelFoes,duelPolish,groveEnemies} from './content.js';
import {stableEnemyPlan,trackDuelNav} from './grove-duel-ai.js';
import {duelContact,prepareDuelContact} from './grove-duel-geometry.js';
import {duelAttackPlan,duelFace,moveDuelUnit,stopDuelUnit} from './grove-duel-motion.js';
import {direction,metric,walkableGrove} from './grove-map.js';
import {movementFactor,statusTime} from './grove-status.js';

export function patrolFoe(fight,foe,dt,contact,tell){
  const {hero,time}=fight;
  const enemy=groveEnemies[foe.id];
  if(!foe.route){
    const home=foe.home??enemy.start;
    foe.route=[home,{x:home.x+32*enemy.lane,y:home.y+18},{x:home.x-28*enemy.lane,y:home.y-20}]
      .filter(point=>walkableGrove(point,foe.radius));
  }
  if(foe.action&&time>=foe.action.end)foe.action=null;
  if(statusTime(foe,'stun',time)){
    stopDuelUnit(foe);
    return;
  }
  const plan=stableEnemyPlan(fight,foe,dt,{
    begin(spec){
      const face=direction(foe,hero),origin={x:foe.x,y:foe.y};
      duelFace(foe,face);
      const action={spec,face,origin,start:time,release:time+spec.release,impact:time+spec.contact,
        end:time+spec.end,serial:++foe.turn,done:false};
      prepareDuelContact(action,foe,hero);
      foe.action=action;
      foe.attackPose=foe.wind={name:spec.name,pattern:spec.id,face,origin,shapes:action.shapes,
        start:action.start,windup:spec.release,ends:action.impact,end:action.end,marks:[spec.contact],
        index:0,row:spec.row,heavy:spec.heavy,interruptible:true};
      foe.ready=action.end+spec.pause;
      tell(fight,'warning',foe,{name:spec.name,enemy:enemy.name});
    },
    action:()=>duelAttackPlan(foe.action,time-dt,time),
    reaction:()=>({heading:{x:0,y:0},distance:0})
  });
  const stride=plan.walk?{...plan,distance:plan.distance*movementFactor(foe,time)}:plan;
  const {moved,attempt}=moveDuelUnit(fight,foe,stride,dt);
  trackDuelNav(foe,moved,attempt,dt);
  const action=foe.action;
  if(!action||action.done)return;
  if(time+1e-8<action.impact){
    action.threatened||=!!duelContact(foe,action.shapes,hero);
    return;
  }
  action.done=true;
  const {spec}=action,wind=foe.wind;
  foe.wind=null;
  const reached=!action.landing||metric(foe,action.landing)<17;
  fight.lastEnemyContact={id:foe.id,time:action.impact};
  tell(fight,'enemy-contact',action.shapes[0].point,{id:foe.id,pattern:spec.id,part:0,heavy:spec.heavy,
    impact:spec.impact,radius:spec.reach});
  if(!contact(fight,foe,enemy,wind,spec.bonus??0,reached)&&reached&&action.threatened){
    foe.opens=time;
    foe.exposed=action.end+duelPolish.openingGrace;
    tell(fight,'opening',foe);
  }
}

export function stopGroveAttack(foe){
  foe.wind=null;
  foe.attackPose=null;
  foe.action=null;
}
