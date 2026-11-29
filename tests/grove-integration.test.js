import assert from 'node:assert/strict';
import test from 'node:test';
import {character} from '../game/character.js';
import {apply,fresh} from '../game/engine.js';
import {groveStats,groveSupplies} from '../game/grove-ledger.js';
import {groveQuests} from '../game/grove-quests.js';
import {canUseGrove,createGroveFight,stepGroveFight,takeGroveEvents} from '../game/grove.js';
import {metric,walkableGrove} from '../game/grove-map.js';
import {decode,PRE_COMBAT_BACKUP,read,write} from '../game/storage.js';
import {views} from '../ui/views.js';

const dt=1/120,day=new Date(2026,10,29,10),nextDay=new Date(2026,10,30,10);
const roster=['wolf','wraith'];
function traveler(){
  let state=fresh(),serial=0;
  const data=new Map(),storage={getItem:key=>data.get(key)??null,setItem:(key,value)=>data.set(key,value)};
  const action=(type,details={},date=day)=>{
    const next=apply(state,{type,...details},date,()=>String(++serial)).state;
    if(next!==state)write(storage,next);
    return state=next;
  };
  action('create',{name:'Lan',avatar:'Thanh Vân'});
  action('add',{data:{title:'Đọc sách',field:'Học tập',period:'daily',priority:'Vừa',difficulty:1}});
  action('complete',{id:state.tasks[0].id});
  action('equip',{id:'sword'});
  const enter=(origin)=>action('groveEnter',{expedition:true,origin}).groveBattle.id;
  return {action,enter,storage,state:()=>state,reload:()=>state=read(storage)};
}

test('lượt tuần chính thức dùng chỉ số, võ học và va chạm 120 Hz của nhân vật cấp 1',()=>{
  const player=traveler(),stats=groveStats(player.state());
  const id=player.enter();
  const fight=createGroveFight(stats);
  assert.equal(fight.integrated,true);
  assert.equal(stats.level,1);
  assert.equal(fight.hero.attack,11);
  assert.equal(fight.hero.spirit,8);
  assert.equal(canUseGrove(fight,'thunder'),false);
  fight.auto=true;
  let sequence=0,minClearance=Infinity;
  for(let i=0;i<1200&&!fight.outcome;i++){
    stepGroveFight(fight,dt);
    for(const event of takeGroveEvents(fight)){
      if(event.kind==='hurt')player.action('groveWound',{id,sequence:++sequence,amount:event.amount});
    }
    const units=[fight.hero,...fight.foes.filter(foe=>foe.hp)];
    for(const [index,unit] of units.entries()){
      assert.ok(walkableGrove(unit,unit.radius));
      for(const peer of units.slice(index+1))minClearance=Math.min(minClearance,metric(unit,peer)-unit.radius-peer.radius);
    }
  }
  assert.equal(fight.outcome,'victory');
  assert.equal(fight.hero.hp,20);
  assert.ok(minClearance>=0);
  player.action('groveFinish',{id,outcome:fight.outcome,enemies:fight.foes.filter(foe=>!foe.hp).map(foe=>foe.id)});
  player.action('groveLeave',{id});
  const saved=player.reload(),after=character(saved);
  assert.equal(after.level,2);
  assert.equal(after.currentHp,25);
  assert.equal(after.hp,31);
  assert.deepEqual(groveSupplies(saved).available,{fang:1,wood:1});
  assert.ok(after.attack>fight.hero.attack);
});

test('rút lui giữ vết thương và linh lực qua tải lại, lượt tập dùng sinh mệnh và linh lực mượn',()=>{
  const player=traveler(),id=player.enter('trail');
  const equipment=player.state().equipped;
  assert.ok(player.storage.getItem(PRE_COMBAT_BACKUP));
  player.action('groveSpend',{id,skill:'gale'});
  player.action('groveWound',{id,sequence:1,amount:8});
  const once=player.reload();
  assert.equal(player.action('groveWound',{id,sequence:1,amount:8}),once);
  assert.throws(()=>player.action('groveWound',{id,sequence:3,amount:8}),/Mốc sinh mệnh/);
  assert.throws(()=>player.action('groveFinish',{id,outcome:'victory',enemies:['wolf']}),/Kết quả/);
  player.action('groveLeave',{id});
  const retreated=player.reload();
  assert.equal(character(retreated).currentHp,18);
  assert.equal(character(retreated).spirit,6);
  assert.deepEqual(retreated.equipped,equipment);
  assert.equal(retreated.grants['grove:wolf'],undefined);
  const next=player.enter();
  assert.equal(createGroveFight(groveStats(player.state())).hero.hp,18);
  player.action('groveWound',{id:next,sequence:1,amount:18});
  player.action('groveFinish',{id:next,outcome:'defeat'});
  player.action('groveLeave',{id:next});
  assert.equal(character(player.reload()).currentHp,0);
  assert.throws(()=>player.enter(),/dưỡng thương/);
  player.action('groveEnter',{practice:true,expedition:true});
  assert.equal(groveStats(player.state()).currentHp,26);
  assert.equal(groveStats(player.state()).spirit,10);
  player.action('groveRest');
  assert.equal(character(player.reload()).currentHp,26);
  assert.equal(character(player.state()).spirit,6);
});

test('thắng lặp chỉ cấp một lượt nguyên liệu mỗi ngày và nhiệm vụ ghi từ sự kiện thật',()=>{
  const player=traveler();
  const win=(date=day)=>{
    const id=player.enter();
    const saved=player.action('groveFinish',{id,outcome:'victory',enemies:roster},date);
    assert.equal(player.action('groveFinish',{id,outcome:'victory',enemies:roster},date),saved);
    player.action('groveLeave',{id},date);
  };
  win();
  win();
  const {xp,stone}=character(player.state());
  win(nextDay);
  assert.equal(character(player.state()).xp,xp);
  assert.equal(character(player.state()).stone,stone);
  assert.deepEqual(groveSupplies(player.reload()).available,{fang:2,wood:2});
  const id=player.enter();
  player.action('groveWound',{id,sequence:1,amount:15});
  player.action('groveRemedy',{id});
  assert.equal(character(player.state()).currentHp,28);
  assert.deepEqual(groveSupplies(player.reload()).available,{fang:1,wood:1});
  player.action('groveLeave',{id});
  player.action('exploreDiscover',{id:'stream'});
  const [forest,preparation]=groveQuests(player.state());
  assert.equal(forest.steps.filter(([,done])=>done).length,3);
  assert.equal(preparation.steps.filter(([,done])=>done).length,2);
  assert.match(views.tasks(player.state(),'roleplay',day),/Chuyến đi đầu tiên <small>3 \/ 3/);
  const invalid=structuredClone(player.state());
  invalid.groveProgress.remedies=3;
  assert.throws(()=>decode(JSON.stringify(invalid)),/Dữ liệu lưu không hợp lệ/);
});

test('hai quái dùng vùng chạm riêng và nhường nhịp trong trận chính',()=>{
  const fight=createGroveFight({groveIntegrated:true,hp:250,attack:11,speed:6,defense:2,spirit:0});
  const [wolf,wraith]=fight.foes;
  Object.assign(fight.hero,{x:765,y:468});
  Object.assign(wolf,{x:757,y:516});
  Object.assign(wraith,{x:769,y:415});
  const marks=[];
  for(let i=0;i<2200;i++){
    stepGroveFight(fight,dt);
    for(const event of takeGroveEvents(fight)){
      if(event.kind==='enemy-contact')marks.push({...event,time:fight.lastEnemyContact.time});
    }
  }
  assert.ok(marks.some(event=>event.pattern==='wolfPounce'));
  assert.ok(marks.some(event=>event.pattern==='wraithSlam'));
  const gaps=marks.slice(1).flatMap((mark,i)=>mark.id===marks[i].id?[]:[mark.time-marks[i].time]);
  assert.ok(gaps.length>=5&&Math.min(...gaps)>=.60);
});
