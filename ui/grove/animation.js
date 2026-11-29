import {statusTime} from '../../game/grove-status.js';

const cel=(atlas,frame)=>({atlas,frame});
const ready=cel('',0);
const strikeCels=[
  {draw:cel('',1),contact:cel('',2),follow:cel('-follow',0)},
  {draw:cel('-combo',0),contact:cel('-combo',1),follow:cel('-follow',1)},
  {draw:cel('-combo',2),contact:cel('-combo',3),follow:cel('-follow',2)}
];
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
export function foeCombatCel(foe,time,gait=foe.gait){
  if(!foe.hp)return {motion:false,frame:1};
  if(foe.attackPose?.end>time)return attackCel(foe.attackPose,time);
  if(foe.wind&&foe.wind.interruptible===false)return {motion:false,frame:2};
  if(foe.hit>time||statusTime(foe,'stun',time))return {motion:false,frame:1};
  if(foe.wind){
    const phase=(time-foe.wind.start)/(foe.wind.ends-foe.wind.start);
    return phase<.22?{motion:true,frame:0}:{motion:false,frame:2};
  }
  if(foe.lunge>time)return {motion:false,frame:3};
  return {motion:true,frame:foe.move?1+Math.floor(gait)%2:0};
}
