import {direction,metric,vector} from './grove-map.js';
import {sweepGrove} from './grove-kinematics.js';

export const calm={x:0,y:0};
const tau=Math.PI*2;
export const clamp=(n,lo=0,hi=1)=>Math.max(lo,Math.min(hi,n));
export const eased=n=>{const t=clamp(n);return t*t*(3-2*t);};
export function duelFace(unit,heading){
  if(!heading.x&&!heading.y)return;
  unit.face=heading;
  if(Math.abs(heading.x)>.16)unit.mirror=unit.id==='hero'?heading.x<0:heading.x>0;
  if(heading.y<-.38)unit.rear=true;
  else if(heading.y>.24)unit.rear=false;
}

export function walkPlan(unit,heading,speed,dt,running){
  const velocity=unit.velocity;
  const dx=heading.x*speed-velocity.x,dy=heading.y*speed-velocity.y;
  const diff=Math.hypot(dx,dy);
  const slowing=velocity.x*(heading.x*speed)+velocity.y*(heading.y*speed)<Math.hypot(velocity.x,velocity.y)*speed*.3;
  const rate=speed&&slowing?4200:speed?3060:4800;
  const t=diff?Math.min(1,rate*dt/diff):0;
  const x=velocity.x+dx*t,y=velocity.y+dy*t;
  return {heading:vector(x,y),distance:Math.hypot(x,y)*dt,walk:true,running};
}

export function moveDuelUnit(field,unit,plan,dt){
  const old={x:unit.x,y:unit.y};
  const others=[field.hero,...field.foes].filter(body=>body!==unit&&body.hp);
  const ideal=sweepGrove(old,plan.heading,plan.distance,unit.radius,others);
  const moved=metric(old,ideal);
  if(plan.lock&&moved>0){
    const ahead=direction(old,ideal);
    if(ahead.x*plan.heading.x+ahead.y*plan.heading.y<.97)return stopDuelUnit(unit);
  }
  Object.assign(unit,ideal);
  unit.move=!!plan.walk&&moved>.04;
  unit.running=unit.move&&plan.running;
  unit.velocity=plan.walk?{x:(unit.x-old.x)/dt,y:(unit.y-old.y)/(.72*dt)}:calm;
  if(!unit.move)return {moved,attempt:plan.distance};
  if(!plan.fixedFace)duelFace(unit,direction(old,unit));
  const before=Math.floor(unit.gait/Math.PI);
  unit.gait+=tau*moved/unit.stride[unit.running?1:0];
  if(Math.floor(unit.gait/Math.PI)>before)field.footfalls.push({id:unit.id,x:unit.x,y:unit.y,running:unit.running});
  return {moved,attempt:plan.distance};
}
export function stopDuelUnit(unit){
  unit.move=false;unit.running=false;unit.velocity=calm;
  return {moved:0,attempt:0};
}
