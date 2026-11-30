import {apply,fresh} from '../game/engine.js';
import {groveStats} from '../game/grove-ledger.js';
import {pathTrialStats} from '../game/cultivation-paths.js';
import {canUseGrove,createGroveFight,nextGroveStrike,stepGroveFight,takeGroveEvents,targetGrove,useGrove} from '../game/grove.js';
import {clearGroveLine,direction,metric,vector} from '../game/grove-map.js';
import {statusTime} from '../game/grove-status.js';
import {inThreat} from '../game/grove-threat.js';

const dt=1/120,maxTime=100,emptySpirit=process.argv.includes('--no-spirit');
const idle={x:0,y:0};
const round=n=>Number(n.toFixed(2));
function decision(f,style){
  const {hero,time}=f;
  const alive=f.foes.filter(foe=>foe.hp).sort((a,b)=>metric(a,hero)-metric(b,hero));
  const foe=alive[0],distance=metric(hero,foe),toward=direction(hero,foe);
  const danger=alive.find(e=>e.wind&&e.wind.start+e.wind.marks[e.wind.index]-time>=0&&
    e.wind.start+e.wind.marks[e.wind.index]-time<.112&&
    (inThreat(e.wind,hero)||e.wind.shape==='circle'&&metric(e.wind.landing??e,hero)<e.wind.radius+12));
  targetGrove(f,foe.id);
  const use=(id,heading,aim)=>canUseGrove(f,id,aim)&&useGrove(f,id,heading,aim);
  if(danger){
    if((style==='body'||!canUseGrove(f,'dash'))&&use('ward'))return idle;
    if(!statusTime(hero,'ward',time)&&use('dash',direction(danger,hero)))return idle;
  }
  if(hero.action||hero.dash||hero.hitUntil>time)return idle;
  if(style==='spell'&&clearGroveLine(hero,foe)&&distance<305){
    if(statusTime(foe,'slow',time)&&foe.wind?.interruptible!==false&&use('thunder',idle,foe))return idle;
    if(hero.spirit>=5&&(hero.cooldown.thunder??0)<=time+.7&&!statusTime(foe,'slow',time)&&use('frost',idle,foe))return idle;
    if(hero.spirit>=5&&distance<105&&(hero.cooldown.frost??0)<=time+.8&&(hero.cooldown.thunder??0)<=time+.8)return direction(foe,hero);
  }
  if(style==='sword'&&distance<145&&(foe.exposed>time||f.path?.until-time<1||distance>78)&&use('flash'))return idle;
  const reaches=[64,69,74];
  if(distance<=reaches[nextGroveStrike(f)]&&clearGroveLine(hero,foe)&&use('strike'))return idle;
  if(!clearGroveLine(hero,foe)){
    const side=hero.x<650?1:-1;
    return vector(toward.x-side*toward.y*.85,toward.y+side*toward.x*.85);
  }
  return toward;
}

function swordTier(tier){
  const date=new Date(2026,10,30,9);
  let s=fresh(),sequence=0;
  const act=(type,fields={},at=date)=>s=apply(s,{type,...fields},at,()=>String(++sequence)).state;
  act('create',{name:'Lữ khách đối chứng',avatar:'Thanh Vân'});
  const count=tier==='qi'?5:1;
  for(let i=0;i<count;i++){
    act('add',{data:{title:'Nhịp kiếm '+i,period:'once',field:'Công việc',difficulty:tier==='qi'?3:1,priority:'Vừa'}});
    act('complete',{id:s.tasks.at(-1).id});
  }
  act('equip',{id:'sword'});
  const id=act('focusStart',{minutes:10,client:'qa'}).timer.id;
  for(let i=1;i<=10;i++)act('tick',{id,client:'qa'},new Date(+date+i*60000));
  act('focusConfirm',{id,client:'qa'},new Date(+date+600000));
  if(tier==='qi')act('realmBreakthrough',{insight:'harmony'});
  act('exploreDiscover',{id:'bladecliff'});
  act('encounterChoose',{id:'bladecliff',node:'inspect',choice:'copy',site:'forest'});
  act('encounterChoose',{id:'bladecliff',node:'practice',choice:'learn',site:'forest'});
  act('pathLearn',{id:'sword',site:'bladecliff'});
  act('pathSet',{id:'sword'});
  return groveStats(s);
}
function run(kind,style,enabled,tier='trial'){
  const stats=tier==='trial'?pathTrialStats(style):swordTier(tier);
  if(emptySpirit)stats.spirit=0;
  const f=createGroveFight({...stats,path:enabled?style:''},kind);
  const defeats={},effects={};
  let parries=0;
  const totalHp=f.foes.reduce((sum,foe)=>sum+foe.hp,0);
  let damage=0,hurt=0,prevented=0,stun=0,slow=0,withoutAction=0,longestStun=0,minSpirit=f.hero.spirit;
  while(f.time<maxTime&&!f.outcome){
    const heading=decision(f,style);
    stepGroveFight(f,dt,heading);
    const hasStun=f.foes.some(foe=>foe.hp&&statusTime(foe,'stun',f.time));
    withoutAction=hasStun?withoutAction+dt:0;
    longestStun=Math.max(longestStun,withoutAction);
    for(const foe of f.foes){
      if(!foe.hp)continue;
      if(statusTime(foe,'stun',f.time))stun+=dt;
      if(statusTime(foe,'slow',f.time))slow+=dt;
    }
    minSpirit=Math.min(minSpirit,f.hero.spirit);
    for(const event of takeGroveEvents(f)){
      if(event.kind==='counter-open')parries++;
      if(event.kind==='hit')damage+=event.amount;
      if(event.kind==='hurt')hurt+=event.amount;
      if(event.kind==='ward-hit')prevented+=event.amount;
      if(event.kind==='defeat')defeats[event.id]=round(f.time);
      if(event.kind==='path-hit'||event.kind==='path-ready')effects[event.kind]=(effects[event.kind]??0)+1;
    }
  }
  return {kind,style,enabled,tier,initialHp:stats.hp,attack:stats.attack,defense:stats.defense,initialSpirit:stats.spirit,outcome:f.outcome||'timeout',seconds:round(f.time),defeats,dps:round((totalHp-f.foes.reduce((sum,foe)=>sum+foe.hp,0))/f.time),
    damage,hp:f.hero.hp,hurt,prevented,spent:stats.spirit-f.hero.spirit,minSpirit,
    stun:round(stun),slow:round(slow),longestStun:round(longestStun),dodges:parries,effects};
}
const arenas=['patrol','elite','king'];
const runs=process.argv.includes('--sword-tiers')?
  ['mortal','qi'].flatMap(tier=>arenas.map(kind=>run(kind,'sword',true,tier))):
  arenas.flatMap(kind=>['sword','spell','body'].flatMap(style=>[false,true].map(enabled=>run(kind,style,enabled))));
if(process.argv.includes('--json'))console.log(JSON.stringify(runs,null,2));
else console.table(runs.map(row=>({...row,defeats:Object.entries(row.defeats).map(entry=>entry.join(' ')).join(', '),
  effects:(row.effects['path-ready']??0)+' / '+(row.effects['path-hit']??0)})));
