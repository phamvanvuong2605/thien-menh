import {character} from '../game/character.js';
import {apply,fresh} from '../game/engine.js';
import {groveCombo,groveEnemies} from '../game/content.js';
import {createGroveFight,groveExposed,groveGuarded,stepGroveFight,targetGrove,takeGroveEvents,useGrove} from '../game/grove.js';
import {direction,metric} from '../game/grove-map.js';
import {inThreat} from '../game/grove-threat.js';

function build(level,options={}){
  let serial=0,state=fresh();
  const date=new Date(2026,10,28,10);
  const add=(type,extra)=>{state=apply(state,{type,...extra},date,()=>String(++serial)).state;};
  add('create',{name:'Thiếu Hiệp',avatar:'Thanh Vân'});
  for(let n=0;n<(level===1?1:level===2?3:6);n++){
    if(n===3)date.setDate(date.getDate()+1);
    add('add',{data:{title:'Đọc sách '+n,field:'Học tập',period:'daily',priority:'Vừa',difficulty:1}});
    add('complete',{id:state.tasks.at(-1).id});
  }
  add('equip',{id:'sword'});
  if(options.qi)add('realmBreakthrough',{insight:'knowledge'});
  if(options.gear){
    state.grants['dummy-elite']={type:'combat',xp:0,stone:0,spirit:0,loot:'charm'};
    add('equip',{id:'charm'});
    state.grants['dummy-armor']={type:'combat',xp:0,stone:0,spirit:0,loot:'armor'};
    add('equip',{id:'armor'});
  }
  if(options.zero)state.spent=character(state).spirit;
  return character(state);
}
const calm={x:0,y:0};
function simulate(stats,enemy,style){
  const f=createGroveFight(stats,enemy==='elite'||enemy==='king'?enemy:'patrol');
  if(enemy!=='pair')f.foes=f.foes.filter(unit=>unit.id===enemy);
  f.auto=style==='auto';
  let damage=0,danger=0,active=0;
  let nextStrike=0;
  for(let frame=0;frame<60*90&&!f.outcome;frame++){
    const {[0]:foe}=f.foes.filter(unit=>unit.hp).sort((a,b)=>metric(a,f.hero)-metric(b,f.hero));
    const to=direction(f.hero,foe),distance=metric(f.hero,foe);
    let move=calm;
    if(style!=='auto'){
      targetGrove(f,foe.id);
      const threat=f.foes.find(unit=>unit.wind&&unit.wind.ends-f.time<.18&&inThreat(unit.wind,f.hero));
      if(threat){
        const escape=direction(f.hero,threat);
        move=threat.wind.shape==='ring'?escape:{x:-escape.y,y:escape.x};
        if(!useGrove(f,'dash',move))useGrove(f,'ward');
      }else{
        if(style==='burst'&&distance>96&&distance<320)useGrove(f,'gale');
        if(distance>90)move=to;
        else if(style!=='paced'||!foe.wind&&f.time>=nextStrike&&
          (!groveGuarded(foe,f.time)||groveExposed(foe,f.time)||f.hero.counter>f.time)){
          if(useGrove(f,'strike'))nextStrike=f.time+.66;
        }
      }
    }
    stepGroveFight(f,1/60,move);
    for(const event of takeGroveEvents(f)){
      if(event.kind==='hit')damage+=event.amount;
      if(event.kind==='hurt')danger+=event.amount;
    }
    if(damage>0)active++;
  }
  const spent=stats.spirit-f.hero.spirit;
  return [f.outcome||'90s',+f.time.toFixed(1),f.hero.hp,danger,+((damage||0)/Math.max(1/60,active/60)).toFixed(1),spent];
}
const sets=[
  ['Phàm 1',build(1,{zero:true})],['Phàm 2',build(2,{zero:true})],['Phàm 3',build(3,{zero:true})],
  ['Luyện Khí 3',build(3,{qi:true})],['Luyện Khí 3 + ngọc/áo',build(3,{qi:true,gear:true})]
];
for(const [name,s] of sets){
  console.log(name,[s.level,s.hp,s.attack,s.defense,s.speed,s.spirit]);
  console.log('  DPS chuỗi lý thuyết bằng kiếm:',
    Object.values(groveEnemies).map(e=>(groveCombo.reduce((acc,c)=>acc+Math.max(1,s.attack+c.bonus-e.defense),0)/
      groveCombo.reduce((acc,c)=>acc+c.windup+Math.max(.20,c.recover-(s.speed-6)*.012),0)).toFixed(1)).join('  '));
  for(const style of ['manual','paced','auto',...(s.spirit?['burst']:[])]){
    const summary=['wolf','wraith','pair','elite','king'].map(id=>id+':'+simulate(s,id,style).join('/'));
    console.log('  '+style,summary.join('  '));
  }
}
