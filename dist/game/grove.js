import {applyStatus,expireStatuses,movementFactor,statusTime} from './grove-status.js';
import {groveCombo,groveComboWindow,groveEnemies,groveSkills} from './content.js';
import {clearGroveLine,direction,groveStart,metric,stepGrove,vector,walkableGrove} from './grove-map.js';

const calm={x:0,y:0};
const alive=field=>field.foes.filter(foe=>foe.hp>0);
const nearer=(from,rows)=>rows.reduce((best,row)=>!best||metric(from,row)<metric(from,best)?row:best,null);
const selected=f=>f.foes.find(foe=>foe.id===f.target&&foe.hp>0);
const damage=(attack,defense)=>Math.max(1,Math.round(attack-defense));
export function createGroveFight(stats){
  return {
    time:0,outcome:'',target:'',auto:false,projectiles:[],events:[],
    hero:{...groveStart,hp:stats.hp,maxHp:stats.hp,attack:stats.attack,defense:stats.defense,speed:stats.speed,
      radius:13,spirit:stats.spirit,face:vector(1,-1),move:false,gait:0,action:null,hit:0,status:{},dash:null,chain:null,buffered:false,
      cooldown:{strike:0,gale:0,ward:0,dash:0}},
    foes:Object.entries(groveEnemies).map(([id,details])=>({
      id,...details.start,hp:details.hp,maxHp:details.hp,radius:details.radius,face:{x:-1,y:1},
      wind:null,lunge:0,hop:0,ready:0,status:{},hit:0,move:false,gait:0
    }))
  };
}
export function targetGrove(f,id){
  if(f.foes.some(foe=>foe.id===id&&foe.hp>0))f.target=id;
}
function effect(f,kind,where,more={}){
  f.events.push({kind,x:where.x,y:where.y,...more});
}
function hitFoe(f,foe,power,heavy=false){
  if(foe.hp<=0)return;
  foe.hp=Math.max(0,foe.hp-power);
  foe.hit=f.time+.20;
  effect(f,'hit',foe,{amount:power,heavy});
  if(!foe.hp){
    effect(f,'defeat',foe,{id:foe.id});
    foe.wind=null;
    foe.move=false;
    if(f.target===foe.id)f.target='';
    if(!alive(f).length){f.outcome='victory';effect(f,'victory',f.hero);}
  }
}
export function groveCastPoint(f,id,aim){
  const skill=groveSkills[id];
  if(skill?.target!=='ground')return null;
  const target=aim??selected(f)??nearer(f.hero,alive(f));
  if(!target||!Number.isFinite(target.x)||!Number.isFinite(target.y)||
    metric(f.hero,target)>skill.range||!walkableGrove(target,3))return null;
  return {x:target.x,y:target.y};
}
export function canUseGrove(f,id,aim){
  const h=f.hero,skill=Object.hasOwn(groveSkills,id)?groveSkills[id]:null;
  return Boolean(skill&&!f.outcome&&(h.cooldown[id]??0)<=f.time&&
    (!skill.windup||!h.action&&!h.dash)&&h.spirit>=(skill.cost??0)&&
    (skill.target!=='ground'||groveCastPoint(f,id,aim)));
}
export function nextGroveStrike(f){
  const chain=f.hero.chain;
  return chain&&chain.ends>=f.time?(chain.index+1)%groveCombo.length:0;
}
export function queueGroveStrike(f){
  const h=f.hero,a=h.action;
  if(a?.id!=='strike'||f.outcome||!a.resolved||a.end-f.time>.18)return false;
  h.buffered=true;
  return true;
}
const breakChain=h=>{h.chain=null;h.buffered=false;};
export function useGrove(f,id,input=calm,aim){
  if(!canUseGrove(f,id,aim))return false;
  const h=f.hero,skill=groveSkills[id],target=selected(f)??nearer(h,alive(f));
  if(id!=='strike')breakChain(h);
  if(id==='dash'){
    const face=input.x||input.y?vector(input.x,input.y):h.face;
    h.action=null;h.dash={ends:f.time+skill.duration,face,trail:f.time+.045};
    h.face=face;effect(f,'dash',h);
  }else if(id==='ward'){
    applyStatus(h,'ward',f.time,skill.duration);effect(f,'ward',h);
  }else{
    const point=groveCastPoint(f,id,aim);
    if(target&&!point)f.target=target.id;
    if(point||target)h.face=direction(h,point??target);
    h.spirit-=skill.cost??0;
    const index=id==='strike'?nextGroveStrike(f):0;
    const variant=id==='strike'?groveCombo[index]:skill;
    const {windup}=variant;
    const recovery=id==='strike'?Math.max(.20,variant.recover-(h.speed-6)*.012):(variant.recover??.30);
    h.action={id,index,point,start:f.time,impact:f.time+windup,resolved:false,end:f.time+windup+recovery};
    if(id==='strike'){
      h.chain={index,ends:f.time+windup+groveComboWindow};
      h.buffered=false;
      h.cooldown.strike=h.action.end;
      return true;
    }
  }
  h.cooldown[id]=f.time+skill.cooldown;
  return true;
}
function inSwordArc(h,body,swing){
  const heading=direction(h,body);
  return metric(h,body)<=swing.range+body.radius*.25&&
    heading.x*h.face.x+heading.y*h.face.y>=swing.arc&&clearGroveLine(h,body);
}
function swordImpact(f,a){
  const h=f.hero,cleave=a.id==='leaf',swing=cleave?groveSkills.leaf:groveCombo[a.index];
  effect(f,cleave?'cleave':'slash',h,{face:h.face,index:a.index,range:swing.range});
  const targets=alive(f).filter(body=>inSwordArc(h,body,swing));
  const hits=cleave?targets:[targets.find(foe=>foe.id===f.target)??nearer(h,targets)].filter(Boolean);
  for(const foe of hits){
    hitFoe(f,foe,damage(h.attack+swing.bonus,groveEnemies[foe.id].defense),cleave||a.index===2);
  }
}
function groundImpact(f,a){
  const skill=groveSkills[a.id],point=a.point;
  effect(f,a.id,point,{radius:skill.radius,heavy:true});
  for(const foe of alive(f)){
    if(metric(point,foe)>skill.radius+foe.radius*.20||!clearGroveLine(point,foe))continue;
    if(skill.stun){
      const end=applyStatus(foe,'stun',f.time,skill.stun);
      foe.wind=null;foe.hop=0;foe.lunge=0;foe.move=false;
      foe.ready=Math.max(foe.ready,end+.18);
    }
    if(skill.slow)applyStatus(foe,'slow',f.time,skill.slow);
    hitFoe(f,foe,damage(f.hero.attack+skill.bonus,groveEnemies[foe.id].defense),a.id==='thunder');
  }
}
function resolveAttack(f){
  const h=f.hero,a=h.action;
  if(!a)return;
  if(!a.resolved&&f.time>=a.impact){
    a.resolved=true;
    if(a.id==='strike'||a.id==='leaf')swordImpact(f,a);
    else if(a.point)groundImpact(f,a);
    else{
      f.projectiles.push({x:h.x,y:h.y,face:{...h.face},range:groveSkills.gale.range,tail:[]});
      effect(f,'cast',h,{face:h.face});
    }
  }
  if(f.time>=a.end)h.action=null;
}
function fly(f,dt){
  for(const shot of f.projectiles){
    const move=Math.min(shot.range,groveSkills.gale.speed*dt);
    const count=Math.max(1,Math.ceil(move/4));
    shot.tail.unshift({x:shot.x,y:shot.y});
    shot.tail.length=Math.min(shot.tail.length,7);
    const stride=move/count;
    for(let i=0;i<count&&shot.range>0;i++){
      shot.x+=shot.face.x*stride;shot.y+=shot.face.y*stride*.72;
      if(!walkableGrove(shot,3)){shot.range=0;break;}
      const foe=nearer(shot,alive(f).filter(body=>metric(shot,body)<body.radius+8));
      if(foe){
        hitFoe(f,foe,damage(f.hero.attack+groveSkills.gale.bonus,groveEnemies[foe.id].defense));
        shot.range=0;
      }
    }
    shot.range=Math.max(0,shot.range-move);
    if(!shot.range)effect(f,'gale-end',shot,{face:shot.face});
  }
  f.projectiles=f.projectiles.filter(shot=>shot.range>0);
}
function enemyTurn(f,foe,dt){
  if(!foe.hp||f.outcome)return;
  const e=groveEnemies[foe.id],h=f.hero,distance=metric(h,foe);
  foe.move=false;
  expireStatuses(foe,f.time);
  if(statusTime(foe,'stun',f.time))return;
  const speed=movementFactor(foe,f.time);
  if(foe.hop){
    const hop=Math.min(foe.hop,dt*365*speed);
    Object.assign(foe,stepGrove(foe,foe.face,hop,foe.radius,[h,...alive(f).filter(other=>other!==foe)]));
    foe.hop-=hop;
    return;
  }
  if(foe.wind){
    if(f.time<foe.wind.ends)return;
    const locked=foe.wind.point;
    if(foe.id==='wolf')foe.hop=Math.min(52,metric(foe,locked));
    foe.wind=null;foe.ready=f.time+e.recovery;foe.lunge=f.time+.30;
    effect(f,'enemy-swipe',locked,{heavy:foe.id==='wraith'});
    if(metric(h,locked)<e.hitRadius+h.radius&&!h.dash){
      const guarded=statusTime(h,'ward',f.time)>0;
      const power=damage(e.attack,h.defense);
      const amount=Math.max(1,Math.ceil(power*(guarded?groveSkills.ward.multiplier:1)));
      h.hp=Math.max(0,h.hp-amount);h.hit=f.time+.17;
      effect(f,'hurt',h,{amount,heavy:foe.id==='wraith'&&!guarded});
      if(guarded)effect(f,'ward-hit',h,{amount:power-amount});
      if(!h.hp){f.outcome='defeat';effect(f,'fallen',h);}
    }
    return;
  }
  if(f.time<foe.ready||distance>e.aggro)return;
  foe.face=direction(foe,h);
  if(distance<=e.reach){
    foe.wind={start:f.time,ends:f.time+e.windup,point:{x:h.x,y:h.y}};
    effect(f,'warning',foe);
    return;
  }
  const bodies=[h,...alive(f).filter(other=>other!==foe)];
  const next=stepGrove(foe,foe.face,e.speed*dt*speed,foe.radius,bodies);
  const moved=metric(foe,next);
  Object.assign(foe,next);
  foe.move=moved>.1;foe.gait+=moved*.12;
}
export function stepGroveFight(f,dt,input=calm){
  if(f.outcome||!(dt>0))return;
  for(let rest=Math.min(dt,.10);rest>1e-7;){
    const slice=Math.min(1/60,rest);
    rest-=slice;
    frame(f,slice,input);
    if(f.outcome)return;
  }
}
function frame(f,dt,input){
  f.time+=dt;
  const h=f.hero;
  let heading=vector(input.x,input.y);
  const bodies=alive(f);
  if(expireStatuses(h,f.time).includes('ward'))effect(f,'ward-end',h);
  if(h.buffered&&!h.action)useGrove(f,'strike');
  const autoTarget=f.auto&&(selected(f)??nearer(h,bodies));
  if(autoTarget&&!heading.x&&!heading.y&&!h.action&&!h.dash){
    f.target=autoTarget.id;
    if(metric(h,autoTarget)<=groveCombo[nextGroveStrike(f)].range)useGrove(f,'strike');
    else heading=direction(h,autoTarget);
  }
  if(h.dash&&f.time>=h.dash.ends)h.dash=null;
  if(h.dash){
    heading=h.dash.face;
    if(f.time>=h.dash.trail){effect(f,'afterimage',h,{face:h.face});h.dash.trail+=.045;}
  }
  const stride=dt*(h.dash?groveSkills.dash.speed:h.action?63:160+Math.min(36,h.speed*2));
  if((heading.x||heading.y)&&!h.action)h.face=heading;
  const next=stepGrove(h,heading,stride,h.radius,bodies);
  const distance=metric(next,h);
  h.x=next.x;h.y=next.y;h.move=distance>.1;
  h.gait+=distance*.083;
  resolveAttack(f);
  fly(f,dt);
  for(const foe of f.foes)enemyTurn(f,foe,dt);
}
export function takeGroveEvents(f){
  const events=f.events;
  f.events=[];
  return events;
}
