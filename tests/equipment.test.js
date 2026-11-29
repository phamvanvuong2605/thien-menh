import assert from 'node:assert/strict';
import test from 'node:test';
import {character,inventory} from '../game/character.js';
import {groveSkills,realmInsights} from '../game/content.js';
import {apply,fresh} from '../game/engine.js';
import {eventRecord} from '../game/exploration.js';
import {groveStats,groveSupplies} from '../game/grove-ledger.js';
import {createGroveFight,stepGroveFight,targetGrove,useGrove} from '../game/grove.js';
import {decode,PRE_EQUIPMENT_BACKUP,read,write} from '../game/storage.js';
import {views} from '../ui/views.js';
import {equipmentSlots,itemCard} from '../ui/equipment.js';
import {gearTrader} from '../ui/gear-trader.js';

const day=new Date(2026,10,29,10),dt=1/120;
function traveler(){
  const values=new Map(),storage={getItem:key=>values.get(key)??null,setItem:(key,value)=>values.set(key,value)};
  let state=fresh(),serial=0;
  const act=(type,details={},date=day)=>{
    const result=apply(state,{type,...details},date,()=>String(++serial));
    if(result.state!==state)write(storage,result.state);
    return state=result.state;
  };
  const goal=(diff=1)=>{
    act('add',{data:{title:'Mục tiêu '+serial,field:'Học tập',period:'daily',priority:'Vừa',difficulty:diff}});
    return act('complete',{id:state.tasks.at(-1).id});
  };
  const choose=(id,choice,site='forest')=>act('encounterChoose',{id,choice,node:eventRecord(state,id).node,site});
  const equip=(id,wear=true)=>act('equip',{id,wear});
  const buy=(id,site)=>act('gearAcquire',{id,site});
  act('create',{name:'Lữ khách thử đồ',avatar:'Mặc Vũ'});
  return {act,goal,choose,equip,buy,storage,get:()=>state,reload:()=>state=read(storage)};
}

test('tuyến NPC có đúng nguồn, điều kiện, xác nhận và chỉ nhận một lần qua tải lại',()=>{
  const p=traveler();
  assert.throws(()=>p.buy('trailRobe','forge'),/đúng người/);
  assert.throws(()=>p.buy('trailRobe','market'),/thêm 7 linh thạch/);
  assert.throws(()=>p.buy('darkIron','forge'),/cấp 2/);
  p.goal(3);
  assert.match(gearTrader(p.get(),'market'),/Mua Thanh Y/);
  assert.match(gearTrader(p.get(),'market','trailRobe'),/Xác nhận mua/);
  const before=p.get();
  p.buy('trailRobe','market');
  const after=p.reload();
  assert.equal(character(after).stone,character(before).stone-7);
  assert.deepEqual(inventory(after),['sword','trailRobe']);
  assert.deepEqual(decode(p.storage.getItem(PRE_EQUIPMENT_BACKUP)),before);
  assert.equal(p.buy('trailRobe','market'),after);
  assert.equal(after.log.filter(entry=>entry.message==='Đã mua Thanh Y.').length,1);
  assert.match(views.tasks(after,'roleplay',day),/Đồ nghề lữ khách <small>1 \/ 3/);
  assert.match(views.bag(after,{kind:'equipment'}),/Thanh Y/);
});

test('mặc, tháo và thay y phục giữ HP tuyệt đối, không hồi sinh hay đổi linh lực',()=>{
  const p=traveler();
  p.goal(3);
  p.equip('sword');
  p.buy('trailRobe','market');
  const base=character(p.get());
  assert.match(itemCard(p.get(),'trailRobe'),/So với ô trống · \+4 Sinh mệnh tối đa/);
  const worn=p.equip('trailRobe');
  assert.equal(p.equip('trailRobe'),worn);
  assert.equal(character(worn).hp,base.hp+4);
  assert.equal(character(worn).currentHp,base.hp);
  p.act('groveRest');
  assert.equal(character(p.get()).currentHp,base.hp+4);
  p.equip('trailRobe',false);
  assert.equal(character(p.get()).currentHp,base.hp);
  p.equip('trailRobe');
  assert.equal(character(p.reload()).currentHp,base.hp);
  const active=p.act('groveEnter',{expedition:true}).groveBattle.id;
  assert.throws(()=>p.equip('trailRobe',false),/rời trận/);
  assert.match(equipmentSlots(p.reload()),/Kết thúc lượt bãi trúc/);
  p.act('groveWound',{id:active,sequence:1,amount:base.hp});
  p.act('groveFinish',{id:active,outcome:'defeat'});
  p.act('groveLeave',{id:active});
  p.equip('trailRobe',false);
  p.equip('trailRobe');
  const after=character(p.reload());
  assert.equal(after.currentHp,0);
  assert.equal(after.maxSpirit,base.maxSpirit);
  assert.equal(after.spirit,base.spirit);
});

function firstStrike(state){
  const fight=createGroveFight(groveStats(state)),wolf=fight.foes[0];
  fight.hero.x=wolf.x+54;
  fight.hero.y=wolf.y;
  targetGrove(fight,'wolf');
  assert.ok(useGrove(fight,'strike'));
  const {impact,end}=fight.hero.action;
  while(fight.time<impact+dt)stepGroveFight(fight,dt);
  return {damage:wolf.maxHp-wolf.hp,recovery:Math.round(1000*(end-impact))};
}

test('cùng tình huống Thanh Lang, kiếm nặng gây thêm sát thương và thu thế lâu hơn kiếm đã phục hồi',()=>{
  const p=traveler();
  p.goal(3);
  p.goal();
  p.goal(0);
  p.act('exploreDiscover',{id:'rootblade'});
  p.choose('rootblade','carry');
  p.act('encounterOpen',{id:'ironforge',site:'forge'});
  p.choose('ironforge','repair','forge');
  p.buy('darkIron','forge');
  const light=p.equip('reedIron');
  const heavy=p.equip('darkIron');
  assert.equal(heavy.equipped.weapon,'darkIron');
  assert.equal(light.equipped.weapon,'reedIron');
  assert.equal(character(heavy).attack-character(light).attack,4);
  const a=firstStrike(light),b=firstStrike(heavy);
  assert.deepEqual(a,{damage:11,recovery:217});
  assert.deepEqual(b,{damage:15,recovery:352});
  assert.match(itemCard(light,'darkIron'),/\+4 Công kích · 135 ms thu kiếm chậm hơn/);
  assert.equal(p.reload().equipped.weapon,'darkIron');
  assert.match(views.tasks(heavy,'roleplay',day),/Đồ nghề lữ khách <small>2 \/ 3/);
});

test('chế Thanh Trúc Ngoa dùng chung kho với thuốc, tăng bước chạy và từ chối bản lưu vượt nguyên liệu',()=>{
  const p=traveler();
  p.goal();
  assert.throws(()=>p.buy('bambooBoots','forge'),/Nanh Thanh Lang/);
  p.equip('sword');
  const id=p.act('groveEnter',{expedition:true}).groveBattle.id;
  assert.throws(()=>p.buy('bambooBoots','forge'),/rời trận/);
  p.act('groveFinish',{id,outcome:'victory',enemies:['wolf','wraith']});
  p.act('groveLeave',{id});
  const old=p.get(),before=character(old);
  const crafted=p.buy('bambooBoots','forge');
  assert.equal(character(crafted).stone,before.stone-7);
  assert.deepEqual(groveSupplies(crafted).available,{fang:0,wood:0});
  assert.equal(p.buy('bambooBoots','forge'),crafted);
  const after=p.equip('bambooBoots');
  const plain=createGroveFight(groveStats(old)),boots=createGroveFight(groveStats(after));
  for(let tick=0;tick<30;tick++){
    stepGroveFight(plain,dt,{x:1,y:0});
    stepGroveFight(boots,dt,{x:1,y:0});
  }
  assert.ok(boots.hero.x-plain.hero.x>2);
  assert.equal(boots.hero.attack,plain.hero.attack);
  assert.equal(p.reload().equipped.boots,'bambooBoots');
  const invalid=structuredClone(after);
  invalid.groveProgress={injury:0,remedies:1};
  assert.throws(()=>decode(JSON.stringify(invalid)),/không hợp lệ/);
  invalid.groveProgress.remedies=0;
  invalid.equipped.charm='bambooBoots';
  assert.throws(()=>decode(JSON.stringify(invalid)),/không hợp lệ/);
});

test('pháp bảo chỉ trao sau Nhịp Tĩnh Vân và Luyện Khí, cộng thời gian Hộ Thể thực',()=>{
  const p=traveler();
  assert.throws(()=>p.buy('calmJade','shrine'),/Luyện Khí/);
  for(let i=0;i<4;i++)p.goal(2);
  p.act('realmBreakthrough',{insight:Object.keys(realmInsights)[0]});
  assert.throws(()=>p.buy('calmJade','shrine'),/Nhịp Tĩnh Vân/);
  p.act('exploreDiscover',{id:'oldpage'});
  p.choose('oldpage','copy');
  p.act('encounterOpen',{id:'bridgeguide',site:'elder'});
  p.choose('bridgeguide','listen','elder');
  p.act('exploreDiscover',{id:'stillbridge'});
  p.choose('stillbridge','breathe');
  assert.throws(()=>p.buy('calmJade','shrine'),/10 phút/);
  const timer=p.act('focusStart',{minutes:10,client:'qa'}).timer.id;
  for(let i=1;i<=10;i++)p.act('tick',{id:timer,client:'qa'},new Date(+day+i*60000));
  p.act('focusConfirm',{id:timer,client:'qa'},new Date(+day+601000));
  assert.match(gearTrader(p.get(),'shrine','calmJade'),/Nhận pháp bảo/);
  const old=p.buy('calmJade','shrine');
  assert.doesNotMatch(views.bag(old,{kind:'equipment'}),/Tĩnh Vân Ngọc<\/h3>/);
  assert.match(views.bag(old,{kind:'artifact'}),/Tĩnh Vân Ngọc<\/h3>/);
  const after=p.equip('calmJade');
  const fight=createGroveFight(groveStats(after));
  assert.ok(useGrove(fight,'ward'));
  assert.equal(fight.hero.status.ward,groveSkills.ward.duration+.25);
  assert.equal(character(after).maxSpirit,character(old).maxSpirit);
  assert.equal(p.reload().equipped.artifact,'calmJade');
  assert.throws(()=>decode(JSON.stringify({...after,realm:undefined})),/không hợp lệ/);
});
