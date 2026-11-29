import {groveEnemies,groveSkills} from './content.js';
import {clearGroveLine,direction,metric,stepGrove,vector} from './grove-map.js';
import {expireStatuses,movementFactor,statusTime} from './grove-status.js';
import {inThreat,nextPattern,preparePattern,prepareThreat} from './grove-threat.js';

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
  const lane=enemy.lane??(foe.id==='wraith'?1:-1);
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
function resolve(field,foe,enemy){
  const {wind}=foe,{hero,time}=field;
  foe.wind=null;foe.ready=time+enemy.recovery;foe.lunge=time+.28;
  if(wind.shape==='line'||foe.id==='wolf'){
    foe.hop=wind.shape==='line'?Math.min(95,metric(foe,wind.point)):Math.min(52,metric(foe,wind.point));
    face(foe,wind.face??direction(foe,wind.point));
  }
  if(foe.id==='elite'||foe.id==='king')foe.exposed=time+(wind.shape==='ring'?1.45:1.08);
  tell(field,'enemy-swipe',wind.point,{heavy:wind.heavy});
  contact(field,foe,enemy,wind,wind.shape==='ring'?3:0);
}
function contact(field,foe,enemy,wind,bonus){
  const {hero,time}=field;
  const reachable=!wind.pattern||wind.shape==='ring'||clearGroveLine(foe,hero);
  const arrived=!wind.mouth||metric(foe,wind.landing)<21;
  // A dash that left the marked area also counts when its invulnerability just expired.
  const threatHits=reachable&&arrived&&inThreat(wind,hero);
  if(!threatHits||hero.dash){
    const dodge=hero.lastDash;
    if(dodge&&dodge.time>=wind.start&&((hero.dash&&threatHits)||reachable&&arrived&&inThreat(wind,dodge.origin,wind.pattern?0:hero.radius))){
      hero.counter=time+1.15;
      tell(field,'counter-open',hero);
    }
    if(foe.id==='wolf'||foe.id==='elite')foe.strafe=time+.36;
    return false;
  }
  const guarded=statusTime(hero,'ward',time)>0;
  const power=Math.max(1,Math.round(enemy.attack+bonus-hero.defense));
  const amount=Math.max(1,Math.ceil(power*(guarded?groveSkills.ward.multiplier:1)));
  hero.hp=Math.max(0,hero.hp-amount);hero.hit=time+.17;
  tell(field,'hurt',hero,{amount,heavy:wind.heavy&&!guarded});
  if(guarded)tell(field,'ward-hit',hero,{amount:power-amount});
  if(!hero.hp){field.outcome='defeat';tell(field,'fallen',hero);}
  return true;
}

function advancePattern(field,foe,enemy,dt,speed){
  const {wind}=foe,{time}=field;
  const since=time-wind.start;
  if(wind.travel&&since>=wind.windup&&since<=wind.marks[0]+.018){
    const progress=Math.min(1,(since-wind.windup)/(wind.marks[0]-wind.windup));
    const goal={x:wind.origin.x+(wind.landing.x-wind.origin.x)*progress,
      y:wind.origin.y+(wind.landing.y-wind.origin.y)*progress};
    move(foe,direction(foe,goal),Math.min(metric(foe,goal),dt*640*speed),field,false);
  }
  if(time<wind.ends)return;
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
  if(wind.exposure)foe.exposed=wind.end+wind.exposure;
  if(wind.retreat)foe.retreatUntil=wind.end+wind.retreat;
}

export function enemyTurn(field,foe,dt){
  if(!foe.hp||field.outcome)return;
  const enemy=groveEnemies[foe.id],{hero,time}=field,distance=metric(hero,foe);
  foe.move=false;
  expireStatuses(foe,time);
  if(statusTime(foe,'stun',time)&&foe.wind?.interruptible!==false)return;
  const speed=movementFactor(foe,time);
  if(foe.wind){
    if(foe.wind.pattern)advancePattern(field,foe,enemy,dt,speed);
    else if(time>=foe.wind.ends)resolve(field,foe,enemy);
    return;
  }
  if(foe.attackPose?.end>time)return;
  if(foe.retreatUntil>time){
    move(foe,direction(hero,foe),dt*enemy.speed*.70*speed,field,false);
    return;
  }
  if(foe.id==='king'&&foe.phase===1&&foe.hp<=foe.maxHp*.5){
    foe.phase=2;foe.attacks=0;foe.ready=time+.36;foe.hop=0;
    tell(field,'phase',foe);
    return;
  }
  if(foe.hop){
    const hop=Math.min(foe.hop,dt*365*speed);
    move(foe,foe.face,hop,field);
    foe.hop-=hop;
    return;
  }
  if(time<foe.strafe){
    const {x,y}=direction(foe,hero);
    move(foe,vector(-y,x),dt*60*speed,field);
    return;
  }
  if(time<foe.ready)return;
  const pattern=nextPattern(foe);
  const range=pattern?.reach??(foe.id==='elite'||foe.id==='king'?enemy.reach+48:enemy.reach);
  if(distance>enemy.aggro||distance>range+48&&metric(foe,enemy.start)>enemy.aggro*1.08){
    const [x,y]=patrolOffsets[foe.id];
    const point={x:enemy.start.x+x*Math.sin(time*.66),y:enemy.start.y+y*Math.sin(time*.66)};
    if(metric(foe,point)>5)move(foe,direction(foe,point),dt*enemy.speed*.35*speed,field);
    return;
  }
  if(distance<=range&&clearGroveLine(foe,hero)){
    face(foe,direction(foe,hero));
    foe.wind=pattern?preparePattern(foe,hero,time,pattern):prepareThreat(foe,hero,time);
    if(pattern)foe.attackPose=foe.wind;
    tell(field,'warning',foe,{name:foe.wind.name,enemy:enemy.name});
    return;
  }
  pursue(field,foe,enemy,dt,speed);
}
