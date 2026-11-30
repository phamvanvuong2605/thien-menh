import {statusTime} from '../../game/grove-status.js';

const cel=(atlas,frame)=>({atlas,frame});
const ready=cel('',0);
const strikeCels=[
  {draw:cel('',1),contact:cel('',2),follow:cel('-follow',0)},
  {draw:cel('-combo',0),contact:cel('-combo',1),follow:cel('-follow',1)},
  {draw:cel('-combo',2),contact:cel('-combo',3),follow:cel('-follow',2)}
];
export function flashCel(action,time){
  if(!action.resolved)return (time-action.start)/(action.impact-action.start)<.55?0:1;
  return time-action.impact<.125?2:3;
}
const flashFallback=[cel('-spells',0),cel('-combo',2),cel('-combo',3),cel('-follow',2)];
export function heroCombatCel(hero,time,outcome,engaged=false){
  if(outcome==='victory')return null;
  if(outcome==='defeat')return cel('-defense',3);
  if(hero.dash)return cel('-defense',0);
  if(hero.hit>time)return cel('-defense',2);
  const action=hero.action;
  if(!action){
    if(hero.move)return null;
    return statusTime(hero,'ward',time)>0?cel('-defense',1):engaged?ready:null;
  }
  if(action.id==='flash')return flashFallback[flashCel(action,time)];
  const wind=Math.max(0,(time-action.start)/(action.impact-action.start));
  const recovery=Math.max(0,(time-action.impact)/(action.end-action.impact));
  if(action.id==='strike'){
    const row=strikeCels[action.index];
    if(!action.resolved)return wind<.22?ready:row.draw;
    if(recovery<.28)return row.contact;
    if(recovery<.83)return row.follow;
    return hero.move?null:ready;
  }
  if(action.id==='leaf'){
    if(!action.resolved)return cel('-spells',0);
    if(recovery<.36)return cel('-spells',1);
    return recovery<.82?strikeCels[1].follow:ready;
  }
  if(!action.resolved)return wind<.24?ready:cel(action.id==='gale'?'':'-spells',action.id==='gale'?1:0);
  if(recovery>.81)return hero.move?null:ready;
  return action.id==='gale'?cel('',3):cel('-spells',action.id==='frost'?3:2);
}

function attackCel(pose,time){
  const elapsed=time-pose.start;
  let previous=-Infinity,next=Infinity;
  for(const at of pose.marks){
    if(at<=elapsed+1e-6)previous=at;
    else{next=at;break;}
  }
  let frame=0;
  if(elapsed-previous<.10)frame=2;
  else if(elapsed>=pose.windup&&next-elapsed<.23)frame=1;
  else if(Number.isFinite(previous))frame=3;
  return {attack:true,frame:pose.row*4+frame};
}
export function foeCombatCel(foe,time,gait=foe.gait,fallAge=time-foe.fallenAt,animated=true,reconstruct=false){
  if(!foe.hp){
    if(foe.id==='wolf')return {life:true,frame:fallAge<.19?6:7};
    if(Number.isFinite(fallAge))return {fall:true,frame:fallAge<.19?0:1};
    return {motion:false,frame:1};
  }
  if(foe.phasePoseUntil>time)return {attack:true,frame:12};
  if(foe.attackPose?.end>time)return attackCel(foe.attackPose,time);
  if(foe.wind?.interruptible===false)return {motion:false,frame:2};
  const stunned=statusTime(foe,'stun',time)>0;
  if(foe.id==='wolf'){
    if(stunned||foe.hit>time)return {life:true,frame:stunned?5:4};
    if(!foe.move)return {life:true,frame:animated?Math.floor(time/1.12)%2:0};
    if(!foe.running)return {life:true,frame:2+Math.floor(gait)%2};
    if(reconstruct)return {run:true,frame:(foe.rear?4:0)+Math.floor(gait/(Math.PI/2))%4};
  }
  if(foe.id==='wraith'){
    if(stunned||foe.hit>time)return {life:true,frame:stunned?5:4};
    if(!foe.move)return {life:true,frame:animated&&Math.floor(time/1.35)%2?6:0};
    return {life:true,frame:2+Math.floor(gait*.71)%2};
  }
  if(stunned||foe.hit>time)return {motion:false,frame:1};
  if(foe.id==='elite'&&foe.retreatUntil>time){
    const lifted=time-foe.retreatStart>.07&&foe.retreatUntil-time>.11;
    return {attack:true,frame:lifted?7:0};
  }
  return {motion:true,frame:foe.move?1+Math.floor(gait)%2:0};
}

export function reconstructedHeroCel(hero,time,outcome,engaged){
  const action=hero.action;
  if(action?.id!=='strike'||hero.dash||hero.hit>time||outcome)return heroCombatCel(hero,time,outcome,engaged);
  const row=action.index===0?0:4;
  const before=(time-action.start)/(action.impact-action.start);
  const recover=(time-action.impact)/(action.end-action.impact);
  if(!action.resolved||time<action.impact)return cel('-benchmark',row+(before<.57?0:1));
  if(recover<.28)return cel('-benchmark',row+2);
  if(recover<.80)return cel('-benchmark',row+3);
  return hero.move?null:ready;
}

const robeStrikes=[[1,2,3],[4,5,6],[7,8,9]];
export function swordRobeCel(hero,time,outcome,engaged){
  const a=hero.action;
  if(outcome==='defeat')return cel('world',8);
  if(hero.hit>time&&!a)return cel('motion',0);
  if(hero.dash)return time-hero.dash.start<(hero.dash.end-hero.dash.start)*.52?cel('world',7):cel('motion',1);
  if(outcome==='victory'||!a&&(hero.move||!engaged&&!statusTime(hero,'ward',time)))return null;
  if(!a)return cel('combat',0);
  if(a.id==='flash')return cel('flash',flashCel(a,time));
  const recovery=(time-a.impact)/(a.end-a.impact);
  if(a.id==='strike'){
    const frames=robeStrikes[a.index];
    return cel('combat',!a.resolved?frames[0]:recovery<.32?frames[1]:frames[2]);
  }
  const special=a.id==='leaf'?11:a.id==='gale'?10:5;
  return cel('combat',!a.resolved?(a.id==='leaf'?7:4):recovery<.52?special:6);
}
