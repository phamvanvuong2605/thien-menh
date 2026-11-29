import {duelAttacks,duelFoes,duelSword,duelPolish} from './content.js';
import {clearGroveLine,direction,metric,vector,walkableGrove} from './grove-map.js';
import {sweepGrove} from './grove-kinematics.js';
import {duelContact,duelShapes,project,rotate} from './grove-duel-geometry.js';
import {calm,clamp,duelFace,eased,moveDuelUnit,playerWalkPlan,stopDuelUnit,walkPlan} from './grove-duel-motion.js';
import {stableEnemyPlan,trackDuelNav} from './grove-duel-ai.js';

const faces={hero:{x:1,y:0},foe:{x:-1,y:0}};
const spawns={hero:{x:570,y:548},wolf:{x:757,y:516},wraith:{x:769,y:415}};
const dodge={duration:.245,iframesFrom:.025,iframesUntil:.216,cooldown:1.95,distance:103};
const living=fight=>fight.foes.filter(foe=>foe.hp);
const active=(action,time)=>action&&time<action.end;
const phase=(action,time,contactHold)=>time<action.release?'windup':time<action.impact?'release':
  time<action.impact+contactHold?'contact':'recovery';
const event=(fight,kind,at,info={})=>fight.events.push({kind,x:at.x,y:at.y,time:fight.time,...info});

export function createDuel(scenario='wolf',stability=false,polish=false){
  const hero={
    id:'hero',...spawns.hero,hp:26,maxHp:26,attack:11,defense:2,radius:18,hurt:12,
    status:{},stride:[78,108],face:faces.hero,velocity:calm,gait:0,cooldown:{strike:0,dash:0}
  };
  if(scenario==='course')Object.assign(hero,{x:816,y:562});
  if(scenario==='patrol')Object.assign(hero,{x:629,y:710});
  if(scenario==='fall')hero.hp=10;
  const ids=scenario==='course'?[]:['duo','patrol'].includes(scenario)?['wolf','wraith']:[scenario==='wolf'?'wolf':'wraith'];
  const foes=ids.map(id=>{
    const spec=duelFoes[id];
    return {id,...spawns[id],maxHp:spec.hp,hp:spec.hp,attack:spec.attack,defense:spec.defense,radius:spec.radius,hurt:spec.hurt,stride:spec.foot,
      status:{},face:faces.foe,velocity:calm,gait:0,ready:0,turn:0,mode:'chase',stateFor:0,lane:spec.side};
  });
  return {
    duel:true,reconstruct:true,stability,polish,scenario,kind:'patrol',hero,foes,target:foes[0]?.id??'',time:0,
    events:[],footfalls:[],outcome:'',projectiles:[],sequence:0
  };
}
function track(fight,unit,spec,face){
  const start=fight.time;
  const origin={x:unit.x,y:unit.y};
  duelFace(unit,face);
  return {id:spec.id,spec,face,origin,start,release:start+spec.release,impact:start+spec.contact,
    end:start+spec.end,index:spec.row,serial:++fight.sequence,done:false};
}
export function duelPhase(unit,time,contactHold=.078){
  if(!unit.hp)return 'fallen';
  if(active(unit.dash,time))return 'dodge';
  if(active(unit.action,time)&&unit.action.start<=time)return phase(unit.action,time,contactHold);
  if(unit.hitUntil>time)return 'hurt';
  if(unit.move)return unit.running?'run':'walk';
  if(unit.gaitLive>time)return unit.gaitRun?'run':'walk';
  return 'idle';
}

export function duelTarget(fight,id){
  if(!fight.foes.some(foe=>foe.id===id&&foe.hp))return false;
  fight.target=id;
  return true;
}
export function nextDuelTarget(fight){
  const options=living(fight).filter(enemy=>metric(enemy,fight.hero)<350);
  const index=options.findIndex(enemy=>enemy.id===fight.target);
  return options.length?duelTarget(fight,options[(index+1)%options.length].id):false;
}
function chosen(fight,distance){
  const options=living(fight).filter(foe=>metric(fight.hero,foe)<=distance);
  return options.find(foe=>foe.id===fight.target)??options[0];
}
export function canDuelAct(fight,id){
  const {hero,time}=fight;
  if(fight.outcome||hero.dash||hero.hitUntil>time||time<(hero.cooldown[id]??0))return false;
  if(id==='strike')return !hero.action;
  return id==='dash'&&(!hero.action||time>=hero.action.impact+.052||time-hero.action.start<.045);
}
export function duelInput(fight,id,heading=calm){
  const {hero,time}=fight;
  if(!['dash','strike'].includes(id)||fight.outcome)return false;
  if(!canDuelAct(fight,id)){
    const action=hero.action;
    const nearDash=id==='dash'&&hero.cooldown.dash<=time+.18&&action&&action.impact+.052-time<=.18;
    const nearStrike=id==='strike'&&action?.done&&action.end-time<=.255;
    if(nearDash||nearStrike){
      hero.buffered={id,heading,until:time+(nearDash?.2:.29)};
      return true;
    }
    return false;
  }
  hero.buffered=null;
  if(id==='dash'){
    const face=heading.x||heading.y?vector(heading.x,heading.y):hero.face;
    duelFace(hero,face);
    if(hero.action&&!hero.action.done)hero.cooldown.strike=Math.min(hero.cooldown.strike,time+.10);
    hero.action=null;hero.chain=null;
    hero.dash={start:time,end:time+dodge.duration,face,origin:{x:hero.x,y:hero.y}};
    hero.lastDash=hero.dash;
    hero.cooldown.dash=time+dodge.cooldown;
    event(fight,'dash',hero);
    return true;
  }
  const index=hero.chain?.until>=time?(hero.chain.index+1)%duelSword.length:0;
  const target=chosen(fight,116);
  const face=heading.x||heading.y?vector(heading.x,heading.y):target?direction(hero,target):hero.face;
  hero.action=track(fight,hero,duelSword[index],face);
  hero.cooldown.strike=hero.action.end;
  hero.chain={index,until:hero.action.end+.27};
  return true;
}

function actionPlan(unit,previous,time){
  const action=unit.action;
  const {spec,release,impact,face}=action;
  const span=impact-release;
  const stride=(spec.advance??action.travel??0)*(eased((time-release)/span)-eased((previous-release)/span));
  return {heading:face,distance:stride,lock:true,kind:'attack'};
}
function reactionPlan(unit,time,dt){
  const {push,hitUntil}=unit;
  return {heading:push?.face??calm,distance:push?push.speed*dt*clamp((hitUntil-time)/push.length):0,lock:true,kind:'reaction'};
}
function heroPlan(fight,input,dt){
  const {time,hero}=fight;
  if(hero.dash){
    const {face,start}=hero.dash;
    const interval=t=>1-(1-clamp((t-start)/dodge.duration))**1.5;
    return {heading:face,distance:dodge.distance*(interval(time)-interval(time-dt)),lock:true,kind:'dodge'};
  }
  if(hero.hitUntil>time&&!hero.action)return reactionPlan(hero,time,dt);
  if(hero.action&&time<hero.action.impact+.085)return actionPlan(hero,time-dt,time);
  const heading=vector(input.x,input.y);
  const running=!hero.action&&!!input.run;
  const speed=heading.x||heading.y?hero.action?96:running?221:175:0;
  if(fight.stability)return playerWalkPlan(heading,speed,dt,running,input.remaining);
  return walkPlan(hero,heading,speed,dt,running);
}
function beginEnemy(fight,foe,spec){
  const face=direction(foe,fight.hero);
  const action=track(fight,foe,spec,face);
  if(spec.travel){
    const reach=Math.min(spec.travel,Math.max(0,metric(foe,fight.hero)-foe.radius-fight.hero.radius-5));
    action.travel=lockedReach(action.origin,face,reach,foe.radius);
    action.landing=project(action.origin,face,action.travel);
  }
  action.shapes=duelShapes(action);
  foe.action=action;
  foe.wind={name:spec.name,ends:action.impact,start:action.start,shapes:action.shapes};
  foe.ready=action.end+spec.pause;
  foe.turn++;
  foe.stateFor=0;
  stopDuelUnit(foe);
  event(fight,'warning',foe,{id:foe.id,pattern:spec.id});
}
function lockedReach(origin,face,reach,radius){
  const clear=distance=>metric(sweepGrove(origin,face,distance,radius),project(origin,face,distance))<.16;
  if(clear(reach))return reach;
  let low=0,high=reach;
  for(let i=0;i<8;i++){
    const middle=(low+high)/2;
    if(clear(middle))low=middle;
    else high=middle;
  }
  return low;
}
function choice(foe,distance){
  const spec=duelFoes[foe.id];
  const next=duelAttacks[spec.attacks[foe.turn%spec.attacks.length]];
  return next.minRange&&distance<next.minRange?duelAttacks.wolfBite:next;
}
function flank(fight,foe,spec){
  if(!fight.foes.some(other=>other!==foe&&other.hp))return fight.hero;
  const {hero}=fight;
  const anchor=fight.formation;
  if(!anchor||metric(anchor,hero)>63){
    fight.formation={x:hero.x,y:hero.y,face:direction(hero,fight.foes.find(enemy=>enemy.hp))};
  }
  const face=rotate(fight.formation.face,foe.lane*.96);
  const point=project(hero,face,spec.close);
  return walkableGrove(point,foe.radius)?point:hero;
}
function enemyMove(fight,foe,dt){
  const {time,hero}=fight;
  const spec=duelFoes[foe.id];
  if(foe.action){
    if(time>=foe.action.impact+.12&&foe.id==='wolf'){
      const away=rotate(direction(hero,foe),foe.lane*.59);
      return walkPlan(foe,away,59,dt,false);
    }
    return actionPlan(foe,time-dt,time);
  }
  if(foe.hitUntil>time)return reactionPlan(foe,time,dt);
  const distance=metric(foe,hero),from=spawns[foe.id];
  if(distance>spec.aggro+45||metric(foe,from)>390&&distance>151){
    foe.mode='return';foe.stateFor=0;
    return walkPlan(foe,direction(foe,from),metric(foe,from)>6?spec.walk:0,dt,false);
  }
  const attack=choice(foe,distance);
  const settling=foe.mode==='settle'&&foe.stateFor<.16;
  const spacing=distance>(attack.minRange??0)&&distance<attack.startRange+(settling?7:0);
  const peer=fight.foes.find(other=>other!==foe&&other.hp&&other.wind);
  const crowded=peer&&metric(peer,foe)<106;
  if(spacing&&!crowded&&clearGroveLine(foe,hero)){
    foe.mode='settle';
    foe.stateFor+=dt;
    duelFace(foe,direction(foe,hero));
    if(time>=foe.ready&&foe.stateFor>.065&&distance<=attack.startRange){
      beginEnemy(fight,foe,attack);
      return {heading:calm,distance:0};
    }
    return {...walkPlan(foe,calm,0,dt,false),fixedFace:true};
  }
  foe.mode='chase';foe.stateFor=0;
  const goal=crowded||distance<198&&distance>attack.startRange?flank(fight,foe,spec):hero;
  const to=metric(foe,goal)>18?direction(foe,goal):direction(foe,hero);
  const heading=foe.skirtUntil>time?rotate(to,foe.avoidSide*.99):to;
  const running=distance>attack.startRange+38;
  return walkPlan(foe,heading,running?spec.run:spec.walk,dt,running);
}

function strikeDamage(fight,unit,target,action,point){
  const {spec}=action,{time}=fight;
  const hero=unit===fight.hero;
  const dodgeCounter=hero&&unit.counterUntil>time&&(!fight.polish||unit.counterTarget===target.id);
  const stepCounter=hero&&fight.polish&&target.openUntil>time;
  const bonus=dodgeCounter?4:stepCounter?duelPolish.stepCounterBonus:0;
  if(bonus){
    if(dodgeCounter)unit.counterUntil=0;
    if(fight.polish)target.openUntil=0;
    event(fight,'counter',point,fight.polish?{id:target.id,amount:bonus}:undefined);
  }
  const damage=Math.max(1,unit.attack+spec.bonus-target.defense+bonus);
  target.hp=Math.max(0,target.hp-damage);
  const heavy=spec.heavy||dodgeCounter;
  const length=heavy?.195:.135;
  const targetAction=target.action;
  const interrupt=targetAction&&time<targetAction.release&&heavy&&(target.id!=='wraith'||dodgeCounter);
  if(interrupt){
    target.action=null;target.wind=null;target.buffered=null;
    if(target===fight.hero)target.cooldown.strike=time+.18;
  }
  target.hitUntil=time+length;
  target.hitBy=unit.id;
  target.push={length,face:action.face,speed:heavy?79:43};
  if(!target.hp){
    target.action=null;target.wind=null;target.dash=null;
    target.fallenAt=time;stopDuelUnit(target);
  }
  event(fight,hero?'hit':'hurt',point,{id:target.id,amount:damage,heavy,contact:action.impact});
  if(!target.hp)event(fight,hero?'defeat':'fallen',target,{id:target.id});
}
function impact(fight,unit){
  const action=unit.action;
  const {time,hero}=fight;
  if(!action||action.done||time+1e-8<action.impact||!unit.hp)return;
  action.done=true;
  const spec=action.spec;
  unit.wind=null;
  if(unit===hero){
    const shapes=duelShapes(action,unit);
    event(fight,'duel-sword',unit,{volumes:shapes,face:action.face,index:action.index,contact:action.impact});
    const options=living(fight).toSorted((a,b)=>Number(b.id===fight.target)-Number(a.id===fight.target)||metric(unit,a)-metric(unit,b));
    for(const enemy of options){
      const point=duelContact(unit,shapes,enemy);
      if(point){strikeDamage(fight,unit,enemy,action,point);break;}
    }
    return;
  }
  const reached=!action.landing||metric(unit,action.landing)<17;
  const point=reached?duelContact(unit,action.shapes,hero):null;
  const age=hero.dash?time-hero.dash.start:Infinity;
  const invulnerable=age>=dodge.iframesFrom&&age<=dodge.iframesUntil;
  const leftTooSoon=hero.lastDash?.start>=action.start&&hero.lastDash.start<=action.impact&&
    duelContact(unit,action.shapes,{...hero,...hero.lastDash.origin});
  event(fight,'enemy-contact',action.shapes[0].point,{id:unit.id,pattern:spec.id,part:0,heavy:spec.heavy,
    impact:spec.impact,radius:spec.reach,contact:action.impact,hit:!!point&&!invulnerable});
  if(fight.polish)fight.lastEnemyContact={id:unit.id,time:action.impact};
  if(point&&!invulnerable)strikeDamage(fight,unit,hero,action,point);
  else if(reached){
    if(point||leftTooSoon){
      hero.counterUntil=time+1.08;
      if(fight.polish)hero.counterTarget=unit.id;
      event(fight,'counter-open',hero);
    }
    if(fight.polish&&(action.threatened||point||leftTooSoon)){
      unit.openUntil=action.end+duelPolish.openingGrace;
      event(fight,'opening',unit,{id:unit.id,until:unit.openUntil});
    }
  }
}
export function stepDuel(fight,dt,input=calm){
  fight.time+=dt;
  const {hero,time}=fight;
  fight.footfalls.length=0;
  if(fight.outcome)return;
  const foes=living(fight);
  for(const unit of [hero,...foes]){
    if(unit.action&&time>=unit.action.end){unit.action=null;unit.wind=null;}
    if(unit.dash&&time>=unit.dash.end)unit.dash=null;
  }
  if(hero.buffered){
    const {id,heading,until}=hero.buffered;
    if(time>=until)hero.buffered=null;
    else if(canDuelAct(fight,id))duelInput(fight,id,heading);
  }
  moveDuelUnit(fight,hero,heroPlan(fight,input,dt),dt);
  for(const foe of foes){
    if(fight.stability){
      const plan=stableEnemyPlan(fight,foe,dt,{
        begin:spec=>beginEnemy(fight,foe,spec),
        action:()=>actionPlan(foe,time-dt,time),
        reaction:()=>reactionPlan(foe,time,dt)
      });
      const {moved,attempt}=moveDuelUnit(fight,foe,plan,dt);
      trackDuelNav(foe,moved,attempt,dt);
      const action=foe.action;
      if(fight.polish&&action&&!action.threatened&&time<action.impact){
        action.threatened=!!duelContact(foe,action.shapes,hero);
      }
      continue;
    }
    const {moved,attempt}=moveDuelUnit(fight,foe,enemyMove(fight,foe,dt),dt);
    // Commit briefly to an alternate route, rather than trying a different tangent each tick.
    foe.blockedFor=foe.mode==='chase'&&attempt>0&&moved<attempt*.64?(foe.blockedFor??0)+dt:0;
    if(foe.blockedFor>.09&&!(foe.skirtUntil>time)){
      foe.avoidSide=-(foe.avoidSide??foe.lane);foe.skirtUntil=time+.39;foe.blockedFor=0;
    }
  }
  impact(fight,hero);
  for(const foe of foes)if(hero.hp)impact(fight,foe);
  if(!hero.hp)fight.outcome='defeat';
  else if(fight.foes.length&&!living(fight).length){
    fight.outcome='victory';
    event(fight,'victory',hero);
  }
  for(const foot of fight.footfalls)event(fight,'footfall',foot,foot);
}

export function drainDuelEvents(fight){return fight.events.splice(0);}
