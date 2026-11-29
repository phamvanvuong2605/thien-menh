import {groveEnemies,groveSkills} from './content.js';
import {clearGroveLine,direction,metric,stepGrove,vector} from './grove-map.js';
import {expireStatuses,movementFactor,statusTime} from './grove-status.js';
import {inThreat,prepareThreat} from './grove-threat.js';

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
  // A dash that left the marked area also counts when its invulnerability just expired.
  const threatHits=inThreat(wind,hero);
  if(!threatHits||hero.dash){
    const dodge=hero.lastDash;
    if(dodge&&dodge.time>=wind.start&&((hero.dash&&threatHits)||inThreat(wind,dodge.origin,hero.radius))){
      hero.counter=time+1.15;
      tell(field,'counter-open',hero);
    }
    if(foe.id==='wolf'||foe.id==='elite')foe.strafe=time+.36;
    return;
  }
  const guarded=statusTime(hero,'ward',time)>0;
  const power=Math.max(1,Math.round(enemy.attack+(wind.shape==='ring'?3:0)-hero.defense));
  const amount=Math.max(1,Math.ceil(power*(guarded?groveSkills.ward.multiplier:1)));
  hero.hp=Math.max(0,hero.hp-amount);hero.hit=time+.17;
  tell(field,'hurt',hero,{amount,heavy:wind.heavy&&!guarded});
  if(guarded)tell(field,'ward-hit',hero,{amount:power-amount});
  if(!hero.hp){field.outcome='defeat';tell(field,'fallen',hero);}
}

export function enemyTurn(field,foe,dt){
  if(!foe.hp||field.outcome)return;
  const enemy=groveEnemies[foe.id],{hero,time}=field,distance=metric(hero,foe);
  foe.move=false;
  expireStatuses(foe,time);
  if(statusTime(foe,'stun',time)&&foe.wind?.interruptible!==false)return;
  const speed=movementFactor(foe,time);
  if(foe.wind){
    if(time>=foe.wind.ends)resolve(field,foe,enemy);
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
  if(distance>enemy.aggro||distance>enemy.reach+48&&metric(foe,enemy.start)>enemy.aggro*1.08){
    const [x,y]=patrolOffsets[foe.id];
    const point={x:enemy.start.x+x*Math.sin(time*.66),y:enemy.start.y+y*Math.sin(time*.66)};
    if(metric(foe,point)>5)move(foe,direction(foe,point),dt*enemy.speed*.35*speed,field);
    return;
  }
  const range=foe.id==='elite'||foe.id==='king'?enemy.reach+48:enemy.reach;
  if(distance<=range&&clearGroveLine(foe,hero)){
    face(foe,direction(foe,hero));
    foe.wind=prepareThreat(foe,hero,time);
    tell(field,'warning',foe,{name:foe.wind.name,enemy:enemy.name});
    return;
  }
  pursue(field,foe,enemy,dt,speed);
}
