import {swordMartial,swordMomentum} from './sword-content.js';
import {pathDamage,pathRuntime,pathStorm,pathSwordContact,resetSwordTempo,swordMarks,swordSelect} from './grove-paths.js';
import {enemyTurn} from './grove-ai.js';
import {driveGrove,plantGrove} from './grove-kinematics.js';
import {applyStatus,expireStatuses,statusTime} from './grove-status.js';
import {duelDodge,duelFoes,duelPolish,duelSword,groveCombo,groveComboWindow,groveEncounters,groveEnemies,groveSkills} from './content.js';
import {clearGroveLine,direction,groveStart,metric,stepGrove,vector,walkableGrove} from './grove-map.js';
import {duelContact,duelShapes,hurtDiscs,project} from './grove-duel-geometry.js';
import {duelAttackPlan,duelDashPlan,duelFace,moveDuelUnit,playerWalkPlan} from './grove-duel-motion.js';
import {stopGroveAttack} from './grove-patrol.js';
import {swordContactHold,swordMotionImpact,swordRecoveryBlend} from './grove-gr2.js';

const calm={x:0,y:0};
const alive=field=>field.foes.filter(foe=>foe.hp>0);
const nearer=(from,rows)=>rows.reduce((best,row)=>!best||metric(from,row)<metric(from,best)?row:best,null);
const selected=f=>f.foes.find(foe=>foe.id===f.target&&foe.hp>0);
const damage=(attack,defense)=>Math.max(1,Math.round(attack-defense));
const reconstructionCombo=groveCombo.map((swing,i)=>({...swing,range:[66,72,79][i]}));
const strikeSet=f=>f.reconstruct?reconstructionCombo:groveCombo;
export const groveStrikeRecovery=(recovery,speed,modifier=0)=>Math.max(.20,recovery-modifier-(speed-6)*.012);
export function createGroveFight(stats,kind='patrol'){
  const integrated=stats.groveIntegrated===true;
  return {
    kind,path:pathRuntime(stats.path),integrated,stability:integrated,polish:integrated,time:0,outcome:'',target:'',auto:false,projectiles:[],events:[],footfalls:[],masteryProofs:new Set(),
    hero:{id:'hero',...groveStart,hp:integrated?(stats.currentHp??stats.hp):stats.hp,maxHp:stats.hp,attack:stats.attack,defense:stats.defense,speed:stats.speed,
      maxSpirit:stats.maxSpirit??stats.spirit,weapon:stats.weapon,skills:stats.skills,strikeRecovery:stats.strikeRecovery??0,moveBonus:stats.moveBonus??0,stride:[78,108],hurt:11,
      radius:13,spirit:stats.spirit,wardBonus:(stats.wardBonus??0)+(stats.martialBenefits?.wardDuration??0),martialBenefits:stats.martialBenefits,
      face:vector(1,-1),move:false,running:false,gait:0,action:null,hit:0,status:{},dash:null,chain:null,buffered:false,
      tempoBonus:stats.tempoBonus??0,cooldown:{strike:0,gale:0,ward:0,dash:0}},
    foes:groveEncounters[kind].foes.map(id=>{
      const details=groveEnemies[id];
      const motion=duelFoes[id];
      return {
      id,...details.start,hp:details.hp,maxHp:details.hp,radius:details.radius,face:{x:-1,y:1},
      ...(integrated?{home:details.start,hurt:motion?.hurt??21,stride:motion?.foot??[80,102],velocity:calm,turn:0,lane:details.lane}:{}),
      wind:null,ready:0,status:{},hit:0,move:false,gait:0,phase:1,attacks:0,strafe:0,exposed:0};
    })
  };
}
export function targetGrove(f,id){
  if(!f.foes.some(foe=>foe.id===id&&foe.hp>0))return false;
  swordSelect(f,id);
  f.target=id;
  return true;
}
export function cycleGroveTarget(f){
  const order=alive(f).filter(foe=>metric(f.hero,foe)<510&&clearGroveLine(f.hero,foe))
    .sort((a,b)=>metric(f.hero,a)-metric(f.hero,b));
  if(!order.length)return false;
  return targetGrove(f,order[(order.findIndex(foe=>foe.id===f.target)+1)%order.length].id);
}
function effect(f,kind,where,more={}){
  f.events.push({kind,x:where.x,y:where.y,...more});
}
export const groveExposed=(foe,time)=>time>=foe.opens&&foe.exposed>time;
export const groveGuarded=(foe,time)=>!!groveEnemies[foe.id].guard&&!groveExposed(foe,time)&&
  !statusTime(foe,'stun',time);
function hitFoe(f,foe,power,heavy=false,counter=false,contact){
  if(foe.hp<=0)return;
  const bearing=direction(foe,f.hero);
  const guarded=groveGuarded(foe,f.time)&&!counter&&bearing.x*foe.face.x+bearing.y*foe.face.y>-.16;
  if(guarded)power=Math.max(1,Math.round(power*groveEnemies[foe.id].guard));
  if(groveExposed(foe,f.time))power+=2;
  foe.hp=Math.max(0,foe.hp-power);
  foe.hit=f.time+.20;
  const away=direction(f.hero,foe);
  if((f.reconstruct||f.integrated)&&foe.hp){
    const wind=foe.wind;
    // Light contact reads in the sprite. A heavy strike can stop a wolf before release.
    if((heavy||f.swordBenchmark&&contact)&&foe.id==='wolf'&&wind?.interruptible&&f.time<wind.start+wind.windup){
      stopGroveAttack(foe);foe.ready=f.time+.34;
      plantGrove(foe);
      effect(f,'interrupt',foe);
    }
    if(!foe.wind)foe.hitUntil=f.time+.15;
  }else foe.recoil={at:f.time,face:away,force:heavy?5:2.5};
  effect(f,'hit',foe,{id:foe.id,amount:power,heavy,guarded,face:away,...contact});
  if(!foe.hp){
    effect(f,'defeat',foe,{id:foe.id});
    stopGroveAttack(foe);foe.fallenAt=f.time;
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
    metric(f.hero,target)>skill.range||!walkableGrove(target,3)||!clearGroveLine(f.hero,target,3))return null;
  return {x:target.x,y:target.y};
}
function dashOpensAt(a){
  return a.impact+(a.swordMotion?swordContactHold(a):.052);
}
function canCancelForDash(h,time){
  const a=h.action;
  return !h.dash&&(!a||a.id==='strike'&&time-a.start<.055||a.resolved&&time>=dashOpensAt(a));
}
function carriesGroveSkill(f,id){
  const sword=f.path?.id==='sword';
  if(id==='flash'&&!sword)return false;
  if(sword&&(!swordMartial.slots.includes(id)||!swordMartial.weapons.includes(f.hero.weapon)))return false;
  return !f.hero.skills||f.hero.skills.includes(id);
}
export function canBufferGrove(f,id){
  const h=f.hero,a=h.action;
  if(f.outcome||!Object.hasOwn(groveSkills,id)||!carriesGroveSkill(f,id))return false;
  if(!a)return Boolean(h.dash?.swordMotion&&id==='strike'&&h.dash.end-f.time<=.13&&h.cooldown.strike<=h.dash.end);
  if(id==='dash')return h.cooldown.dash<=f.time+.22&&dashOpensAt(a)-f.time<=.22;
  return id!=='ward'&&a.end-f.time<=.22&&(h.cooldown[id]??0)<=a.end+.10;
}
export function canUseGrove(f,id,aim){
  const h=f.hero,skill=Object.hasOwn(groveSkills,id)?groveSkills[id]:null;
  return Boolean(skill&&carriesGroveSkill(f,id)&&(!f.sandbox||id==='strike'||id==='dash')&&!f.outcome&&
    (!f.integrated||!(h.hitUntil>f.time)||id==='ward')&&(h.cooldown[id]??0)<=f.time&&
    (id!=='dash'||canCancelForDash(h,f.time))&&(!skill.windup||!h.action&&!h.dash)&&h.spirit>=(skill.cost??0)&&(id!=='flash'||swordMarks(f)===swordMomentum.max)&&
    (skill.target!=='ground'||groveCastPoint(f,id,aim)));
}
export function nextGroveStrike(f){
  if(f.swordBenchmark)return 0;
  const chain=f.hero.chain;
  return chain&&chain.ends>=f.time?(chain.index+1)%groveCombo.length:0;
}
export function queueGroveStrike(f,heading=calm){
  const h=f.hero,a=h.action;
  if(a?.id!=='strike'||!carriesGroveSkill(f,'strike')||f.outcome)return false;
  if(a.swordMotion?f.time<a.release||a.end-f.time>.34:!a.resolved||a.end-f.time>.215)return false;
  h.buffered=f.path?.id==='sword'?{x:heading.x,y:heading.y}:true;
  return true;
}
const breakChain=h=>{h.chain=null;h.buffered=false;};
const skillRecovery=(hero,id)=>(groveSkills[id].recover??.30)-(id==='leaf'?(hero.martialBenefits?.leafRecovery??0):0);
export function useGrove(f,id,input=calm,aim,{pending=false}={}){
  if(!canUseGrove(f,id,aim))return false;
  const h=f.hero,skill=groveSkills[id],target=selected(f)??nearer(h,alive(f));
  if(id!=='strike')breakChain(h);
  if(id==='dash'){
    const face=input.x||input.y?vector(input.x,input.y):h.face;
    h.lastDash={time:f.time,origin:{x:h.x,y:h.y,hurt:h.hurt}};
    const end=f.time+(f.integrated?duelDodge.duration:skill.duration);
    const swordMotion=f.swordMotion===true;
    if(swordMotion&&h.action?.id==='strike')h.cooldown.strike=Math.min(h.cooldown.strike,end);
    h.action=null;h.dash={start:f.time,end,ends:end,face,trail:f.time+.045};
    if(swordMotion)h.dash.swordMotion=true;
    if(f.integrated)duelFace(h,face);
    else h.face=face;
    effect(f,'dash',h);
  }else if(id==='ward'){
    h.wardCastAt=f.time;
    applyStatus(h,'ward',f.time,skill.duration+h.wardBonus);effect(f,'ward',h);
  }else{
    const point=groveCastPoint(f,id,aim);
    const manualGale=id==='gale'&&Number.isFinite(aim?.x)&&Number.isFinite(aim?.y)&&metric(h,aim)>.01;
    if(target&&!point)targetGrove(f,target.id);
    const sword=f.path?.id==='sword';
    const directed=sword&&(input.x||input.y)&&!manualGale?vector(input.x,input.y):null;
    if(directed)h.face=directed;
    else if(point||target||manualGale)h.face=direction(h,manualGale?aim:point??target);
    if(id==='flash'){
      if(f.integrated)duelFace(h,h.face);
      resetSwordTempo(f);
      effect(f,'flash-focus',h,{face:h.face});
    }
    h.spirit-=skill.cost??0;
    const index=id==='strike'?nextGroveStrike(f):0;
    const spec=f.integrated&&id==='strike'?duelSword[index]:null;
    const variant=id==='strike'?strikeSet(f)[index]:skill;
    const windup=spec?.contact??variant.windup;
    const recovery=id==='strike'?groveStrikeRecovery(spec?spec.end-spec.contact:variant.recover,h.speed,spec?h.strikeRecovery:0):skillRecovery(h,id);
    effect(f,'ready-hit',h,{id});
    h.action={id,index,point,pending,previousCooldown:h.cooldown[id]??0,start:f.time,impact:f.time+windup,resolved:false,face:h.face,end:f.time+windup+recovery};
    if(spec){
      duelFace(h,h.face);
      Object.assign(h.action,{spec,face:h.face,release:f.time+spec.release});
      if(f.swordMotion)Object.assign(h.action,{swordMotion:true,mirror:h.mirror??h.face.x<0,rear:h.rear??h.face.y<0});
    }
    if(id==='strike'){
      h.chain={index,ends:f.time+windup+groveComboWindow};
      h.buffered=false;
      h.cooldown.strike=h.action.end;
      return true;
    }
  }
  h.cooldown[id]=f.time+(f.integrated&&id==='dash'?duelDodge.cooldown-(h.martialBenefits?.dashCooldown??0):skill.cooldown);
  return true;
}
export function settleGroveCast(f,cast,spirit){
  const h=f.hero;
  if(h.action!==cast||!cast.pending)return;
  if(spirit===null){
    h.spirit+=groveSkills[cast.id].cost;
    h.cooldown[cast.id]=cast.previousCooldown;
    h.action=null;
  }else{
    h.spirit=spirit;
    cast.pending=false;
    cast.end=Math.max(cast.end,f.time+skillRecovery(h,cast.id));
  }
}
function inSwordArc(h,body,swing,authored){
  const heading=direction(h,body);
  return metric(h,body)<=swing.range+body.radius*(authored?.48:.25)&&
    heading.x*h.face.x+heading.y*h.face.y>=swing.arc&&clearGroveLine(h,body);
}
function swordImpact(f,a){
  const h=f.hero,cleave=a.id==='leaf',swing=cleave?groveSkills.leaf:strikeSet(f)[a.index];
  const contact=a.swordMotion?swordMotionImpact(h,a,alive(f),f.target):null;
  if(contact){a.blade=contact.blade;a.connected=!!contact.foe;}
  const shapes=a.spec&&!contact?duelShapes(a,h):null;
  effect(f,cleave?'cleave':'slash',h,{face:h.face,index:a.index,range:a.spec?.reach??swing.range,
    arc:a.spec?Math.cos(Math.max(...a.spec.angles.map(Math.abs))):swing.arc});
  const targets=contact?[contact.foe].filter(Boolean):alive(f).filter(body=>shapes?duelContact(h,shapes,body):inSwordArc(h,body,swing,f.reconstruct));
  const hits=cleave?targets:[targets.find(foe=>foe.id===f.target)??nearer(h,targets)].filter(Boolean);
  if(f.integrated&&cleave&&hits.length)f.masteryProofs.add('leaf');
  let countered=false;
  for(const [index,foe] of hits.entries()){
    const counter=h.counter>f.time&&(f.integrated?h.counterTarget===foe.id:index===0);
    if(counter){h.counter=0;countered=true;effect(f,'counter',foe,{amount:4});}
    const exposed=f.integrated&&groveExposed(foe,f.time);
    if(exposed&&!groveEnemies[foe.id].guard){
      foe.exposed=0;
      if(!counter)effect(f,'counter',foe,{amount:duelPolish.stepCounterBonus});
    }
    const stepBonus=exposed&&!groveEnemies[foe.id].guard&&!counter?duelPolish.stepCounterBonus:0;
    hitFoe(f,foe,damage(h.attack+(a.spec?.bonus??swing.bonus)+(counter?4:stepBonus)+pathDamage(f,foe,a.id),groveEnemies[foe.id].defense),
      cleave||a.index===2||counter,counter,contact?{swordContact:{x:contact.point.x,y:contact.point.y-contact.blade.lift},
        stop:counter ? .037 : contact.stop}:undefined);
  }
  if(!cleave)pathSwordContact(f,hits[0],countered,a.index);
  else if(f.path?.id==='sword'&&hits.length>=2)effect(f,'sword-cleave',h);
}
function groundImpact(f,a){
  const skill=groveSkills[a.id],point=a.point;
  effect(f,a.id,point,{radius:skill.radius,heavy:true});
  for(const foe of alive(f)){
    if(metric(point,foe)>skill.radius+foe.radius*.20||!clearGroveLine(point,foe))continue;
    const enemy=groveEnemies[foe.id];
    if(skill.stun&&foe.wind?.interruptible!==false){
      const resonance=pathStorm(f,foe,enemy);
      const end=applyStatus(foe,'stun',f.time,(skill.stun+resonance)*enemy.stunScale);
      if(resonance)foe.pathStunUntil=end;
      if(foe.wind)effect(f,'interrupt',foe);
      stopGroveAttack(foe);foe.retreatUntil=0;foe.move=false;
      foe.ready=Math.max(foe.ready,end+.18);
    }
    if(skill.slow)applyStatus(foe,'slow',f.time,skill.slow*enemy.slowScale);
    hitFoe(f,foe,damage(f.hero.attack+skill.bonus,enemy.defense),a.id==='thunder');
  }
}
function flashImpact(f,a){
  const {hero}=f,{range,width,bonus,openingBonus}=groveSkills.flash;
  const path={shape:'line',point:project(hero,a.face,16),face:a.face,length:range-16,radius:width};
  const foe=nearer(hero,alive(f).filter(body=>duelContact(hero,[path],body)));
  effect(f,'flash-cut',hero,{face:a.face,range,success:!!foe});
  if(!foe){effect(f,'flash-miss',hero);return;}
  const opening=groveExposed(foe,f.time);
  const power=damage(hero.attack+bonus+(opening?openingBonus:0),groveEnemies[foe.id].defense);
  effect(f,'path-hit',foe,{id:'sword',opening});
  hitFoe(f,foe,power,true,opening);
}
function resolveAttack(f){
  const h=f.hero,a=h.action;
  if(!a)return;
  if(!a.resolved&&!a.pending&&f.time>=a.impact){
    a.resolved=true;
    if(a.id==='strike'||a.id==='leaf')swordImpact(f,a);
    else if(a.id==='flash')flashImpact(f,a);
    else if(a.point)groundImpact(f,a);
    else{
      const nose=project(h,a.face,f.path?.id==='sword'?23:0);
      const origin=clearGroveLine(h,nose)?nose:{x:h.x,y:h.y};
      f.projectiles.push({...origin,face:a.face,range:groveSkills.gale.range,tail:Array.from({length:7},()=>({...origin})),tailIndex:-1,tailCount:0,trailDistance:0});
      effect(f,'cast',origin,{face:a.face});
    }
  }
  if(a.resolved&&f.time>=a.end)h.action=null;
}
function fly(f,dt){
  for(const shot of f.projectiles){
    const move=Math.min(shot.range,groveSkills.gale.speed*dt);
    const count=Math.max(1,Math.ceil(move/4));
    shot.trailDistance+=move;
    if(shot.trailDistance>=13){
      shot.tailIndex=(shot.tailIndex+1)%shot.tail.length;
      Object.assign(shot.tail[shot.tailIndex],{x:shot.x,y:shot.y});
      shot.tailCount=Math.min(shot.tailCount+1,shot.tail.length);
      shot.trailDistance%=13;
    }
    const stride=move/count;
    for(let i=0;i<count&&shot.range>0;i++){
      shot.x+=shot.face.x*stride;shot.y+=shot.face.y*stride*.72;
      if(!walkableGrove(shot,3)){shot.range=0;break;}
      const foe=nearer(shot,alive(f).filter(body=>f.integrated?
        hurtDiscs(body).some(disc=>metric(shot,disc)<disc.radius+8):metric(shot,body)<body.radius+8));
      if(foe){
        hitFoe(f,foe,damage(f.hero.attack+groveSkills.gale.bonus+pathDamage(f,foe,'gale'),groveEnemies[foe.id].defense));
        if(f.path?.id==='sword')effect(f,'sword-gale',foe);
        shot.impact=true;
        shot.range=0;
      }
    }
    shot.range=Math.max(0,shot.range-move);
    if(!shot.range)effect(f,'gale-end',shot,{face:shot.face,impact:shot.impact});
  }
  f.projectiles=f.projectiles.filter(shot=>shot.range>0);
}
export function stepGroveFight(f,dt,input=calm){
  if(f.outcome||!(dt>0))return;
  for(let rest=Math.min(dt,.10);rest>1e-7;){
    const slice=Math.min(f.integrated?1/120:1/60,rest);
    rest-=slice;
    frame(f,slice,input);
    if(f.outcome)return;
  }
}
function frame(f,dt,input){
  f.time+=dt;
  const h=f.hero;
  f.footfalls.length=0;
  let heading=vector(input.x,input.y);
  const bodies=alive(f);
  if(expireStatuses(h,f.time).includes('ward'))effect(f,'ward-end',h);
  if(h.buffered&&!h.action)useGrove(f,'strike',h.buffered===true?calm:h.buffered);
  if(f.auto&&h.hp/h.maxHp<=.23){f.auto=false;effect(f,'auto-low',h);}
  const autoTarget=f.auto&&(selected(f)??nearer(h,bodies));
  if(autoTarget&&!heading.x&&!heading.y&&!h.action&&!h.dash){
    f.target=autoTarget.id;
    const spec=duelSword[nextGroveStrike(f)];
    const inRange=f.integrated?duelContact(h,duelShapes({spec,face:direction(h,autoTarget)},h),autoTarget):
      metric(h,autoTarget)<=strikeSet(f)[nextGroveStrike(f)].range;
    if(inRange)useGrove(f,'strike');
    else heading=direction(h,autoTarget);
  }
  if(h.dash&&f.time>=h.dash.ends)h.dash=null;
  if(h.dash){
    heading=h.dash.face;
    if(f.time>=h.dash.trail){effect(f,'afterimage',h,{face:h.face});h.dash.trail+=.045;}
  }
  h.running=!!input.run&&!h.action&&!h.dash;
  if((heading.x||heading.y)&&!h.action&&!f.integrated)h.face=f.reconstruct?stableFacing(h,heading):heading;
  if(f.integrated){
    const a=h.action,tempo=a?.swordMotion;
    const canStep=!tempo||a.resolved&&f.time>=dashOpensAt(a);
    // Steering after the contact hold shortens only the pose. resolveAttack
    // still ends the action, and cooldown.strike keeps the authored end.
    if(tempo&&canStep&&(heading.x||heading.y)&&!h.buffered)a.end=Math.min(a.end,f.time+swordRecoveryBlend);
    const speed=(heading.x||heading.y)&&canStep?h.action?.id==='flash'?0:h.action?102:(h.running?196:160)+Math.min(36,h.speed*2)+h.moveBonus:0;
    const walking=playerWalkPlan(heading,speed,dt,h.running,input.remaining);
    const plan=h.dash?duelDashPlan(h.dash,f.time-dt,f.time):h.hitUntil>f.time&&!h.action?
      playerWalkPlan(calm,0,dt,false):h.action?.spec&&f.time<h.action.impact+.085?
      duelAttackPlan(h.action,f.time-dt,f.time):walking;
    moveDuelUnit(f,h,plan,dt);
  }else if(f.reconstruct)moveReconstruction(f,dt,heading,bodies);
  else{
    const stride=dt*(h.dash?groveSkills.dash.speed:h.action?(h.action.resolved?103:63):
      (h.running?196:160)+Math.min(36,h.speed*2));
    const next=stepGrove(h,heading,stride,h.radius,bodies);
    const distance=metric(next,h);
    h.x=next.x;h.y=next.y;h.move=distance>.1;
    h.gait+=distance*.083;
  }
  resolveAttack(f);
  fly(f,dt);
  for(const foe of f.foes)enemyTurn(f,foe,dt);
  if(f.integrated&&f.outcome==='defeat')for(const foe of f.foes)foe.wind=null;
}
function stableFacing(hero,heading){
  const face=hero.face;
  if(Math.abs(heading.x)>.18||Math.abs(heading.y-face.y)>.24)return heading;
  return {x:face.x<0?-.01:.01,y:heading.y};
}
function moveReconstruction(field,dt,heading,bodies){
  const h=field.hero,a=h.action;
  let speed=(h.running?196:160)+Math.min(36,h.speed*2);
  if(h.dash)speed=groveSkills.dash.speed;
  else if(h.hit-field.time>.105){heading=calm;speed=0;}
  else if(a?.id==='strike'){
    const before=a.impact-field.time;
    if(!a.resolved){
      heading=before<=.085?h.face:calm;
      speed=78;
    }else if(field.time-a.impact<.10){
      heading=calm;speed=0;
    }else speed=122;
  }else if(a)speed=a.resolved?106:62;
  const {moved}=driveGrove(h,heading,speed,dt,bodies,{immediate:!!h.dash});
  h.gait+=moved*(h.running?.052:.069);
}
export function takeGroveEvents(f){
  const events=f.events;
  f.events=[];
  return events;
}
