import {pathWardContact,resetSwordTempo} from './grove-paths.js';
import {groveAttackPatterns,groveEnemies,groveSkills} from './content.js';
import {clearGroveLine,direction,metric,stepGrove,vector} from './grove-map.js';
import {expireStatuses,movementFactor,statusTime} from './grove-status.js';
import {inThreat,nextPatternId,preparePattern} from './grove-threat.js';
import {paceGroveFoe,seekGroveFoe} from './grove-pursuit.js';
import {plantGrove} from './grove-kinematics.js';
import {duelInvulnerable} from './grove-duel-motion.js';
import {patrolFoe} from './grove-patrol.js';

const tell=(field,kind,at,more)=>field.events.push({kind,x:at.x,y:at.y,...more});
const patrolOffsets={wolf:[30,-22],wraith:[36,17],elite:[24,13],king:[0,0]};
function face(foe,heading){
  foe.face=heading;
  if(Math.abs(heading.x)>.20)foe.mirror=heading.x>0;
}
function move(foe,heading,distance,field,look=true){
  const bodies=[field.hero,...field.foes.filter(other=>other!==foe&&other.hp)];
  const result=stepGrove(foe,heading,distance,foe.radius,bodies);
  const moved=metric(foe,result);
  if(moved>.002&&look)face(foe,direction(foe,result));
  foe.x=result.x;foe.y=result.y;
  foe.move=moved>.002;foe.gait+=moved*.083;
  return moved;
}
function pursue(field,foe,enemy,dt,speed){
  const hero=field.hero;
  const lane=enemy.lane;
  const peer=field.foes.find(other=>other!==foe&&other.hp&&metric(hero,other)<180);
  const goal=peer&&metric(hero,foe)<190
    ?{x:hero.x+lane*46,y:hero.y+lane*11}
    :hero;
  const direct=direction(foe,goal);
  const stride=dt*enemy.speed*speed;
  if(!foe.detour||foe.detour.until<=field.time){
    if(move(foe,direct,stride,field))return;
    foe.detour={side:foe.detour?-foe.detour.side:lane,until:field.time+.36};
  }
  const {side}=foe.detour;
  move(foe,vector(direct.x-side*direct.y*1.25,direct.y+side*direct.x*1.25),stride,field);
}
function contact(field,foe,enemy,wind,bonus,reached=true){
  const {hero,time}=field;
  const reachable=wind.shape==='ring'||clearGroveLine(foe,hero);
  const arrived=reached&&(!wind.mouth||metric(foe,wind.landing)<21);
  // A dash that left the marked area also counts when its invulnerability just expired.
  const threatHits=reachable&&arrived&&inThreat(wind,hero);
  const dodging=field.integrated?duelInvulnerable(hero.dash,time):hero.dash;
  if(!threatHits||dodging){
    const dodge=hero.lastDash;
    if(dodge&&dodge.time>=wind.start&&((dodging&&threatHits)||!threatHits&&reachable&&arrived&&inThreat(wind,dodge.origin))){
      hero.counter=time+(field.integrated?1.08:1.15);
      if(field.integrated)hero.counterTarget=foe.id;
      if(field.integrated)field.masteryProofs?.add('dash');
      tell(field,'counter-open',hero,{id:foe.id});
    }
    if(foe.id==='wolf'||foe.id==='elite')foe.strafe=time+.36;
    return false;
  }
  const guarded=statusTime(hero,'ward',time)>0;
  const power=Math.max(1,Math.round(enemy.attack+bonus-hero.defense));
  const amount=Math.max(1,Math.ceil(power*(guarded?groveSkills.ward.multiplier:1)));
  resetSwordTempo(field,1);
  hero.hp=Math.max(0,hero.hp-amount);hero.hit=time+.17;
  if(field.integrated)hero.hitUntil=time+.17;
  tell(field,'hurt',hero,{amount,heavy:wind.heavy&&!guarded});
  if(guarded){
    tell(field,'ward-hit',hero,{amount:power-amount});
    pathWardContact(field,foe,power-amount);
  }
  if(field.integrated&&guarded&&power>amount)field.masteryProofs?.add('ward');
  if(!hero.hp){hero.fallenAt=time;field.outcome='defeat';tell(field,'fallen',hero);}
  return true;
}

function advancePattern(field,foe,enemy,dt,speed){
  const {wind}=foe,{time}=field;
  const since=time-wind.start;
  if(wind.travel&&since>=wind.windup&&since<=wind.marks[0]+.018){
    const progress=Math.min(1,(since-wind.windup)/(wind.marks[0]-wind.windup));
    const goal={x:wind.origin.x+(wind.landing.x-wind.origin.x)*progress,
      y:wind.origin.y+(wind.landing.y-wind.origin.y)*progress};
    const heading=direction(foe,goal);
    const distance=Math.min(metric(foe,goal),dt*640*speed);
    if(field.reconstruct)paceGroveFoe(field,foe,heading,distance/dt,dt,false,true);
    else move(foe,heading,distance,field,false);
  }
  if(time+(field.reconstruct?1e-8:0)<wind.ends)return;
  const part=wind.index++;
  tell(field,'enemy-contact',wind.shape==='line'?foe:wind.point,{
    id:foe.id,pattern:wind.pattern,part,heavy:wind.heavy,impact:wind.impact,radius:wind.radius
  });
  const bonus=Array.isArray(wind.bonus)?wind.bonus[part]:wind.bonus??0;
  contact(field,foe,enemy,wind,bonus);
  if(wind.index<wind.marks.length){
    wind.ends=wind.start+wind.marks[wind.index];
    return;
  }
  foe.wind=null;
  foe.ready=wind.end+wind.cooldown;
  if(wind.exposure){
    foe.opens=wind.end-.11;
    foe.exposed=wind.end+wind.exposure;
  }
  if(wind.retreat){
    foe.retreatStart=wind.end;
    foe.retreatUntil=wind.end+wind.retreat;
  }
}

function beginAttack(field,foe,enemy,pattern){
  face(foe,direction(foe,field.hero));
  foe.wind=preparePattern(foe,field.hero,field.time,pattern);
  if(field.integrated)foe.wind.authored=true;
  foe.attackPose=foe.wind;
  tell(field,'warning',foe,{name:foe.wind.name,enemy:enemy.name});
}

export function enemyTurn(field,foe,dt){
  if(!foe.hp||field.outcome)return;
  const enemy=groveEnemies[foe.id],{hero,time}=field,distance=metric(hero,foe);
  foe.move=false;foe.running=false;
  expireStatuses(foe,time);
  if(field.integrated&&(foe.id==='wolf'||foe.id==='wraith')){
    patrolFoe(field,foe,dt,contact,tell);
    return;
  }
  if(statusTime(foe,'stun',time)&&foe.wind?.interruptible!==false){
    if(field.reconstruct)plantGrove(foe);
    return;
  }
  const speed=movementFactor(foe,time);
  if(field.reconstruct&&foe.hitUntil>time&&!foe.wind){plantGrove(foe);return;}
  if(foe.wind){
    advancePattern(field,foe,enemy,dt,speed);
    return;
  }
  if(foe.attackPose?.end>time){
    if(field.reconstruct)plantGrove(foe);
    return;
  }
  if(foe.retreatUntil>time){
    if(field.reconstruct)paceGroveFoe(field,foe,direction(hero,foe),enemy.speed*.70*speed,dt,false);
    else move(foe,direction(hero,foe),dt*enemy.speed*.70*speed,field,false);
    return;
  }
  if(foe.id==='king'&&foe.phase===1&&foe.hp<=foe.maxHp*.5){
    foe.phase=2;foe.attacks=0;foe.ready=time+.44;foe.phasePoseUntil=foe.ready;
    tell(field,'phase',foe);
    return;
  }
  if(time<foe.strafe){
    const {x,y}=direction(foe,hero);
    if(field.reconstruct)paceGroveFoe(field,foe,vector(-y,x),60*speed,dt);
    else move(foe,vector(-y,x),dt*60*speed,field);
    return;
  }
  const pattern=foe.benchmarkPattern??nextPatternId(foe);
  const range=groveAttackPatterns[pattern].reach;
  if(field.reconstruct){
    if(seekGroveFoe(field,foe,enemy,dt,speed,range))beginAttack(field,foe,enemy,pattern);
    return;
  }
  if(time<foe.ready)return;
  if(distance>enemy.aggro||distance>range+48&&metric(foe,enemy.start)>enemy.aggro*1.08){
    const [x,y]=patrolOffsets[foe.id];
    const point={x:enemy.start.x+x*Math.sin(time*.66),y:enemy.start.y+y*Math.sin(time*.66)};
    if(metric(foe,point)>5)move(foe,direction(foe,point),dt*enemy.speed*.35*speed,field);
    return;
  }
  if(distance<=range&&clearGroveLine(foe,hero)){
    beginAttack(field,foe,enemy,pattern);
    return;
  }
  foe.running=true;
  pursue(field,foe,enemy,dt,speed);
}
