import {duelAttacks,duelFoes,duelPolish} from './content.js';
import {clearGroveLine,direction,metric,walkableGrove} from './grove-map.js';
import {project,rotate} from './grove-duel-geometry.js';
import {calm,duelFace,walkPlan} from './grove-duel-motion.js';

const routes={
  wolf:[{x:705,y:502},{x:728,y:469},{x:794,y:488}],
  wraith:[{x:815,y:436},{x:866,y:410},{x:835,y:359}]
};
const dot=(a,b)=>a.x*b.x+a.y*b.y;
const standing={heading:calm,distance:0,walk:true};
function enter(fight,foe,next){
  const nav=foe.nav;
  if(nav.state===next)return;
  fight.events.push({kind:'ai-state',id:foe.id,time:fight.time,from:nav.state,to:next});
  nav.state=next;nav.since=fight.time;nav.transitions++;
  nav.blocked=0;nav.nextPlan=0;
}
function plan(fight,foe,goal,speed,dt,running,retreat=false){
  const nav=foe.nav;
  const {time}=fight;
  if(time>=nav.nextPlan){
    const along=direction(foe,goal);
    const blocked=nav.blocked>.095;
    const side=nav.side;
    let heading=along;
    if((blocked||nav.following)&&metric(foe,goal)>12){
      if(blocked&&!nav.following){nav.following=time+.36;nav.side=-side;}
      if(nav.following>time)heading=rotate(along,nav.side*.80);
      else nav.following=0;
    }
    nav.heading=heading;
    nav.nextPlan=time+(foe.id==='wolf'?.16:.22);
    nav.plans++;
    if(blocked)fight.events.push({kind:'ai-route',id:foe.id,time,goal:{x:goal.x,y:goal.y},side:nav.side});
  }
  const distance=metric(foe,goal);
  const requested=Math.min(speed,distance*5.1);
  return {...walkPlan(foe,nav.heading,distance>4?requested:0,dt,running),fixedFace:retreat};
}
export function trackDuelNav(foe,moved,attempt,dt){
  if(!foe.nav)return;
  const moving=['chase','approach','patrol','reposition'].includes(foe.nav.state);
  foe.nav.blocked=moving&&attempt>.06&&moved<attempt*.52?foe.nav.blocked+dt:0;
}
function targetAttack(foe,distance){
  const spec=duelFoes[foe.id];
  const next=duelAttacks[spec.attacks[foe.turn%spec.attacks.length]];
  return next.minRange&&distance<next.minRange?duelAttacks.wolfBite:next;
}
function hasAttackSpace(fight,foe,attack){
  if(!fight.polish)return true;
  const peer=fight.foes.find(other=>other!==foe&&other.hp);
  if(!peer)return true;
  const {time}=fight,{groupContactGap,groupTellGap}=duelPolish;
  const contact=time+attack.contact;
  const previous=fight.lastEnemyContact;
  if(previous?.id===peer.id&&contact-previous.time<groupContactGap)return false;
  const pending=peer.action;
  return !pending||pending.done||
    (time-pending.start>=groupTellGap&&Math.abs(contact-pending.impact)>=groupContactGap);
}
function formationGoal(fight,foe,spec){
  const peer=fight.foes.find(other=>other!==foe&&other.hp);
  if(!peer)return fight.hero;
  const {hero}=fight;
  if(!fight.formation||metric(fight.formation,hero)>66){
    const lead=fight.foes.find(enemy=>enemy.hp);
    fight.formation={x:hero.x,y:hero.y,face:direction(hero,lead)};
  }
  const heading=rotate(fight.formation.face,foe.lane*.78);
  const point=project(hero,heading,spec.close);
  return walkableGrove(point,foe.radius)?point:hero;
}
function patrol(fight,foe,spec,dt){
  const nav=foe.nav;
  const {time}=fight;
  if(nav.state!=='patrol'&&nav.state!=='idle'){
    nav.wait=time+.48;
    enter(fight,foe,'idle');
  }
  if(nav.state==='idle'&&time<nav.wait)return standing;
  enter(fight,foe,'patrol');
  const route=foe.route??routes[foe.id];
  const goal=route[nav.index];
  if(metric(foe,goal)<5.5){
    nav.index=(nav.index+1)%route.length;
    nav.wait=time+(foe.id==='wolf'?.39:.64);
    enter(fight,foe,'idle');
    return standing;
  }
  return plan(fight,foe,goal,spec.walk*.70,dt,false);
}
export function stableEnemyPlan(fight,foe,dt,moves){
  const {time,hero}=fight;
  const spec=duelFoes[foe.id];
  const nav=foe.nav??={state:'idle',since:time,wait:time+.42,index:0,transitions:0,plans:0,
    nextPlan:0,blocked:0,side:foe.lane,heading:calm};
  if(foe.action){
    enter(fight,foe,time<foe.action.impact?'attack':'recovery');
    nav.after=foe.action.serial;
    return moves.action();
  }
  if(foe.hitUntil>time){
    enter(fight,foe,'recovery');
    return moves.reaction();
  }
  const distance=metric(foe,hero);
  if(fight.scenario==='patrol'||distance>spec.aggro+(nav.alert?45:0)||
      foe.home&&metric(foe,foe.home)>spec.aggro&&distance>130){
    nav.alert=false;nav.after=0;
    return patrol(fight,foe,spec,dt);
  }
  nav.alert=true;
  if(nav.after){
    nav.after=0;
    const directionOut=rotate(direction(hero,foe),foe.lane*.59);
    const step=foe.id==='wolf'?27:10;
    const point=project(foe,directionOut,step);
    nav.back=walkableGrove(point,foe.radius)?point:null;
    nav.backUntil=time+(foe.id==='wolf'?.40:.27);
    if(nav.back)enter(fight,foe,'reposition');
  }
  if(nav.state==='reposition'&&time<nav.backUntil&&metric(foe,nav.back)>5){
    return plan(fight,foe,nav.back,foe.id==='wolf'?75:42,dt,false,true);
  }
  const attack=targetAttack(foe,distance);
  // Keep Approach while the target moves inside its wider exit band.
  const approaching=nav.state==='approach';
  const inBand=distance<attack.startRange+(approaching?33:12);
  const visible=clearGroveLine(foe,hero);
  if(inBand&&visible){
    enter(fight,foe,'approach');
    const to=direction(foe,hero);
    const crowded=fight.foes.some(peer=>peer!==foe&&peer.hp&&peer.wind&&
      metric(peer,foe)<106&&dot(direction(hero,peer),direction(hero,foe))>.35);
    if(distance<=attack.startRange&&!crowded){
      // Rotate once for a meaningful aim change, never for a tiny collision correction.
      if(dot(foe.face,to)<.75)duelFace(foe,to);
      if(time>=foe.ready&&time-nav.since>.092&&hasAttackSpace(fight,foe,attack)){
        moves.begin(attack);
        enter(fight,foe,'attack');
      }
      return standing;
    }
    const goal=crowded?formationGoal(fight,foe,spec):hero;
    return plan(fight,foe,goal,spec.walk*.82,dt,false);
  }
  enter(fight,foe,'chase');
  const goal=distance<203?formationGoal(fight,foe,spec):hero;
  return plan(fight,foe,metric(foe,goal)<15?hero:goal,spec.run,dt,true);
}
