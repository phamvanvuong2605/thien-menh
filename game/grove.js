import {groveEnemies,groveSkills} from './content.js';
import {direction,groveStart,metric,stepGrove,vector,walkableGrove} from './grove-map.js';

const calm={x:0,y:0};
const alive=field=>field.foes.filter(foe=>foe.hp>0);
const nearer=(from,rows)=>rows.reduce((best,row)=>!best||metric(from,row)<metric(from,best)?row:best,null);
const selected=f=>f.foes.find(foe=>foe.id===f.target&&foe.hp>0);
const damage=(attack,defense)=>Math.max(1,Math.round(attack-defense));
export function createGroveFight(stats){
  return {
    time:0,outcome:'',target:'',auto:false,projectiles:[],events:[],
    hero:{...groveStart,hp:stats.hp,maxHp:stats.hp,attack:stats.attack,defense:stats.defense,speed:stats.speed,
      radius:13,spirit:stats.spirit,face:vector(1,-1),move:false,gait:0,action:null,hit:0,ward:0,dash:null,
      cooldown:{strike:0,gale:0,ward:0,dash:0}},
    foes:Object.entries(groveEnemies).map(([id,details])=>({
      id,...details.start,hp:details.hp,maxHp:details.hp,radius:details.radius,face:{x:-1,y:1},
      wind:null,lunge:0,hop:0,ready:0,hit:0,move:false,gait:0
    }))
  };
}
export function targetGrove(f,id){
  if(f.foes.some(foe=>foe.id===id&&foe.hp>0))f.target=id;
}
function effect(f,kind,where,more={}){
  f.events.push({kind,x:where.x,y:where.y,...more});
}
function hitFoe(f,foe,power){
  if(foe.hp<=0)return;
  foe.hp=Math.max(0,foe.hp-power);
  foe.hit=f.time+.20;
  effect(f,'hit',foe,{amount:power});
  if(!foe.hp){
    effect(f,'defeat',foe,{id:foe.id});
    foe.wind=null;
    foe.move=false;
    if(f.target===foe.id)f.target='';
    if(!alive(f).length){f.outcome='victory';effect(f,'victory',f.hero);}
  }
}
export function canUseGrove(f,id){
  const h=f.hero,skill=groveSkills[id];
  return Boolean(skill&&!f.outcome&&h.cooldown[id]<=f.time&&
    (id!=='strike'&&id!=='gale'||!h.action&&!h.dash)&&
    (id!=='gale'||h.spirit>=skill.cost));
}
export function useGrove(f,id,input=calm){
  if(!canUseGrove(f,id))return false;
  const h=f.hero,skill=groveSkills[id],target=selected(f)??nearer(h,alive(f));
  if(id==='dash'){
    const face=input.x||input.y?vector(input.x,input.y):h.face;
    h.action=null;h.dash={ends:f.time+skill.duration,face};
    h.face=face;effect(f,'dash',h);
  }else if(id==='ward'){
    h.ward=f.time+skill.duration;effect(f,'ward',h);
  }else{
    if(target){h.face=direction(h,target);f.target=target.id;}
    if(id==='gale')h.spirit-=skill.cost;
    h.action={id,start:f.time,impact:f.time+skill.windup,resolved:false,end:f.time+skill.windup+.30};
  }
  h.cooldown[id]=f.time+(id==='strike'?Math.max(.34,skill.cooldown-(h.speed-6)*.019):skill.cooldown);
  return true;
}
function resolveAttack(f){
  const h=f.hero,a=h.action;
  if(!a)return;
  if(!a.resolved&&f.time>=a.impact){
    a.resolved=true;
    if(a.id==='strike'){
      effect(f,'slash',h,{face:h.face});
      const foe=nearer(h,alive(f).filter(body=>{
        const heading=direction(h,body);
        return metric(h,body)<=groveSkills.strike.range+body.radius*.25&&
          heading.x*h.face.x+heading.y*h.face.y>=.35&&
          walkableGrove({x:(h.x+body.x)/2,y:(h.y+body.y)/2},3);
      }));
      if(foe)hitFoe(f,foe,damage(h.attack,groveEnemies[foe.id].defense));
    }else{
      f.projectiles.push({x:h.x,y:h.y,face:{...h.face},range:groveSkills.gale.range});
      effect(f,'cast',h,{face:h.face});
    }
  }
  if(f.time>=a.end)h.action=null;
}
function fly(f,dt){
  for(const projectile of f.projectiles){
    const move=groveSkills.gale.speed*dt;
    projectile.x+=projectile.face.x*move;
    projectile.y+=projectile.face.y*move*.72;
    projectile.range-=move;
    if(!walkableGrove(projectile,3))projectile.range=0;
    if(projectile.range<=0)continue;
    const foe=nearer(projectile,alive(f).filter(body=>metric(projectile,body)<body.radius+10));
    if(!foe)continue;
    hitFoe(f,foe,damage(f.hero.attack+groveSkills.gale.bonus,groveEnemies[foe.id].defense));
    projectile.range=0;
  }
  f.projectiles=f.projectiles.filter(shot=>shot.range>0);
}
function enemyTurn(f,foe,dt){
  if(!foe.hp||f.outcome)return;
  const e=groveEnemies[foe.id],h=f.hero,distance=metric(h,foe);
  foe.move=false;
  if(foe.hop){
    const hop=Math.min(foe.hop,dt*365);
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
      const guarded=f.time<h.ward;
      const power=damage(e.attack,h.defense);
      const amount=Math.max(1,Math.ceil(power*(guarded?groveSkills.ward.multiplier:1)));
      h.hp=Math.max(0,h.hp-amount);h.hit=f.time+.17;
      effect(f,'hurt',h,{amount,heavy:foe.id==='wraith'&&!guarded});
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
  const next=stepGrove(foe,foe.face,e.speed*dt,foe.radius,bodies);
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
  const autoTarget=f.auto&&(selected(f)??nearer(h,bodies));
  if(autoTarget&&!heading.x&&!heading.y&&!h.action&&!h.dash){
    f.target=autoTarget.id;
    if(metric(h,autoTarget)<=groveSkills.strike.range)useGrove(f,'strike');
    else heading=direction(h,autoTarget);
  }
  if(h.dash&&f.time>=h.dash.ends)h.dash=null;
  if(h.dash)heading=h.dash.face;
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
