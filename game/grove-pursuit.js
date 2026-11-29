import {clearGroveLine,direction,metric,vector} from './grove-map.js';
import {driveGrove,plantGrove} from './grove-kinematics.js';

const calm={x:0,y:0};
function change(state,mode,time){
  if(state.mode===mode)return;
  state.mode=mode;state.since=time;
  state.blocked=0;state.avoidUntil=0;
}
export function paceGroveFoe(field,foe,heading,speed,dt,look=true,immediate=false){
  const peers=field.foes.filter(other=>other!==foe&&other.hp);
  const {from,moved,extent}=driveGrove(foe,heading,speed,dt,[field.hero,...peers],{response:1950,brake:3450,immediate});
  if(look&&moved>.10){
    foe.face=direction(from,foe);
    if(Math.abs(foe.face.x)>.28)foe.mirror=foe.face.x>0;
    if(foe.face.y<-.43)foe.rear=true;
    if(foe.face.y>.16)foe.rear=false;
  }
  foe.gait+=moved*(foe.running?.059:.077);
  return {moved,extent};
}
export function seekGroveFoe(field,foe,enemy,dt,slow,reach){
  const {hero,time}=field;
  const state=foe.behavior??={mode:'patrol',since:time,side:enemy.lane,blocked:0,avoidUntil:0};
  const distance=metric(foe,hero),home=foe.home??enemy.start;
  const alert=state.mode==='patrol'||state.mode==='return'?enemy.aggro:enemy.aggro+44;
  const outOfBounds=metric(foe,home)>enemy.aggro*1.24&&distance>reach+33;
  if(distance>alert||outOfBounds){
    change(state,'return',time);
    if(metric(foe,home)<8){
      plantGrove(foe);
      change(state,'patrol',time);
    }else{
      paceGroveFoe(field,foe,direction(foe,home),enemy.speed*.44*slow,dt);
    }
    return;
  }
  const holding=state.mode==='settle'||state.mode==='guard';
  const close=distance<=reach+(holding?9:0)&&clearGroveLine(foe,hero);
  if(close){
    change(state,time<foe.ready?'guard':'settle',time);
    paceGroveFoe(field,foe,calm,0,dt);
    if(state.mode==='settle'&&time-state.since>=.055&&distance<=reach){
      plantGrove(foe);
      change(state,'attack',time);
      return true;
    }else if(distance>reach&&time-state.since>.14){
      change(state,'chase',time);
    }
    return;
  }
  change(state,'chase',time);
  const nearbyPeer=field.foes.some(other=>other!==foe&&other.hp&&metric(other,hero)<160);
  const lane=nearbyPeer&&distance<185
    ?{x:hero.x+enemy.lane*54,y:hero.y+enemy.lane*13}
    :hero;
  const approach=direction(foe,lane);
  const avoiding=state.avoidUntil>time;
  const heading=avoiding?vector(approach.x-state.side*approach.y*1.20,approach.y+state.side*approach.x*1.20):approach;
  const speed=Math.min(enemy.speed,Math.max(56,(distance-reach)*4.1))*slow;
  foe.running=speed>enemy.speed*.66;
  const {moved,extent}=paceGroveFoe(field,foe,heading,speed,dt);
  state.blocked=extent>0&&moved<extent*.52?state.blocked+dt:0;
  if(!avoiding&&state.blocked>=.075){
    state.side=-state.side;state.avoidUntil=time+.32;state.blocked=0;
  }
}
