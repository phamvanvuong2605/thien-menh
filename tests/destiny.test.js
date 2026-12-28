import assert from 'node:assert/strict';
import test from 'node:test';
import {apply,fresh} from '../game/engine.js';
import {activeWeapon,character,inventory} from '../game/character.js';
import {encounters,explorationPlaces} from '../game/content.js';
import {destinyStock} from '../game/destiny-stock.js';
import {availableOffer,encounterStatus,eventRecord} from '../game/exploration.js';
import {residentGreeting} from '../game/relationships.js';
import {foundationOf} from '../game/realms.js';
import {decode,PRE_DESTINY_BACKUP,read,restore,write} from '../game/storage.js';
import {groveStats} from '../game/grove-ledger.js';
import {createGroveFight,useGrove} from '../game/grove.js';
import {trailEntry} from '../game/trail-layout.js';
import {routeTrail,walkableTrail} from '../game/trail-movement.js';
import {views} from '../ui/views.js';

const day=new Date(2026,10,29,10),later=new Date(+day+301000),tomorrow=new Date(2026,10,30,10);
function session(){
  let serial=0,state=fresh();
  const values=new Map(),storage={getItem:key=>values.get(key)??null,setItem:(key,value)=>values.set(key,value)};
  const act=(type,action={},date=day)=>{
    const result=apply(state,{type,...action},date,()=>String(++serial)).state;
    if(result!==state)write(storage,result);
    return state=result;
  };
  const discover=id=>act('exploreDiscover',{id});
  const choose=(id,choice,site='forest',date=day)=>act('encounterChoose',{id,choice,node:eventRecord(state,id).node,site},date);
  const goal=(title,difficulty)=>{
    act('add',{data:{title,field:'Học tập',period:'daily',priority:'Vừa',difficulty}});
    act('complete',{id:state.tasks.at(-1).id});
  };
  act('create',{name:'Lan',avatar:'Thanh Vân'});
  return {storage,act,goal,discover,choose,get:()=>state,reload:()=>state=read(storage)};
}

test('tám kỳ ngộ có nguồn thật và mọi điểm mới nối được với lối dạo',()=>{
  const authored=Object.entries(encounters).filter(([,e])=>e.release==='0.3.7');
  assert.equal(authored.length,8);
  for(const [id,event] of authored){
    const place=Object.values(explorationPlaces).find(place=>place.event===id);
    if(event.offer)assert.ok(['elder','forge'].includes(event.offer.at));
    else {
      assert.ok(walkableTrail(place),id);
      assert.ok(routeTrail(trailEntry,place).length>0,id);
    }
    for(const node of Object.values(event.nodes)){
      for(const choice of Object.values(node.choices??{}))assert.ok(Object.hasOwn(event.nodes,choice.next));
    }
  }
});
test('chờ lá mở, chuyển ngày, tải lại và dùng chung số lá với lựa chọn cứu sói',()=>{
  const p=session();
  assert.equal(encounterStatus(p.get(),'dewbank',day),'formed');
  p.discover('dewbank');
  assert.equal(encounterStatus(p.get(),'dewbank',day),'discovered');
  p.choose('dewbank','watch');
  const waiting=p.reload();
  assert.equal(encounterStatus(waiting,'dewbank',day),'waiting');
  assert.equal(p.choose('dewbank','pick'),waiting);
  p.choose('dewbank','pick','forest',later);
  assert.equal(encounterStatus(p.get(),'dewbank',later),'renewable');
  const first=p.reload();
  assert.equal(p.act('destinyGather',{id:'dewbank',site:'forest'},later),first);
  p.act('destinyGather',{id:'dewbank',site:'forest'},tomorrow);
  const next=p.reload();
  assert.equal(p.act('destinyGather',{id:'dewbank',site:'forest'},tomorrow),next);
  assert.equal(destinyStock(next).stock.dewLeaf,2);
  p.discover('injured');
  p.choose('injured','help');
  const after=p.reload();
  assert.equal(destinyStock(after).stock.dewLeaf,1);
  assert.match(residentGreeting(after,'elder'),/con sói/);
  assert.ok(availableOffer(after,'bridgeguide'));
  const invalid=structuredClone(after);
  invalid.destinyUses=2;
  assert.throws(()=>restore(p.storage,JSON.stringify(invalid)),/không hợp lệ/);
  assert.deepEqual(read(p.storage),after);
  p.goal('Ghi chú trên đường',1);
  p.act('equip',{id:'sword'});
  p.act('groveEnter',{expedition:true});
  const {id}=p.get().groveBattle;
  p.act('groveWound',{id,sequence:1,amount:10});
  assert.throws(()=>p.act('destinyUse',{id:'dewLeaf'}),/rời trận/);
  assert.equal(p.get().groveBattle?.id,id);
  p.act('groveLeave',{id});
  p.act('destinyUse',{id:'dewLeaf'});
  const healed=p.reload();
  assert.equal(character(healed).currentHp,22);
  assert.equal(destinyStock(healed).stock.dewLeaf,0);
  assert.equal(p.act('destinyUse',{id:'dewLeaf'}),healed);
});
test('tuyến kiếm xác minh phí một lần, điều kiện cấp và nhịp thu kiếm trong trận chính',()=>{
  const p=session(),original=p.get();
  assert.equal(availableOffer(original,'ironforge'),null);
  p.discover('rootblade');
  assert.deepEqual(JSON.parse(p.storage.getItem(PRE_DESTINY_BACKUP)),original);
  p.choose('rootblade','leave');
  assert.equal(destinyStock(p.get()).stock.oldIron,0);
  p.choose('rootblade','carry');
  assert.match(residentGreeting(p.get(),'forge'),/ba dấu lửa/);
  p.act('encounterOpen',{id:'ironforge',site:'forge'});
  const poor=p.reload();
  assert.equal(p.choose('ironforge','repair','forge'),poor);
  p.goal('Đọc sách',1);
  p.choose('ironforge','repair','forge');
  const repaired=p.reload();
  assert.equal(character(repaired).stone,0);
  assert.equal(destinyStock(repaired).stock.oldIron,0);
  assert.ok(inventory(repaired).includes('reedIron'));
  assert.throws(()=>p.act('equip',{id:'reedIron'}),/cần cấp 2/);
  assert.equal(p.act('encounterChoose',{id:'ironforge',choice:'repair',node:'offer',site:'forge'}),repaired);
  assert.match(residentGreeting(repaired,'forge'),/Thanh Khê/);
  p.goal('Tập viết',2);
  p.act('equip',{id:'sword'});
  const wood=createGroveFight(groveStats(p.get()));
  assert.equal(useGrove(wood,'strike'),true);
  assert.match(views.bag(p.get(),{kind:'equipment'}),/55 ms thu kiếm nhanh hơn/);
  p.act('equip',{id:'reedIron'});
  const active=p.reload(),iron=createGroveFight(groveStats(active));
  assert.equal(activeWeapon(active),'reedIron');
  assert.equal(iron.hero.attack,wood.hero.attack-1);
  assert.equal(useGrove(iron,'strike'),true);
  assert.ok(Math.abs(wood.hero.action.end-iron.hero.action.end-.055)<1e-8);
  p.act('equip',{id:'reedIron'});
  assert.equal(activeWeapon(p.reload()),null);
});
test('sao tàn quyển mở lời chỉ khác, tĩnh tâm có tu vi còn bỏ lỡ không mở nhánh cứu sói',()=>{
  const p=session();
  p.discover('injured');
  p.choose('injured','leave');
  assert.equal(encounterStatus(p.get(),'injured',day),'missed');
  assert.equal(availableOffer(p.get(),'bridgeguide'),null);
  p.discover('oldpage');
  p.choose('oldpage','carry');
  assert.equal(destinyStock(p.reload()).stock.tornPage,1);
  p.act('encounterOpen',{id:'bridgeguide',site:'elder'});
  p.choose('bridgeguide','listen','elder');
  p.discover('stillbridge');
  p.choose('stillbridge','breathe');
  const done=p.reload();
  assert.equal(foundationOf(done).tuvi,0);
  assert.equal(foundationOf({...done,seconds:600}).tuvi,26);
  assert.match(views.tasks(done,'roleplay',day),/Tĩnh tâm bên cầu đá/);
});
test('nhịp thu kiếm mở Lạc Diệp Trảm ở cấp 1 qua trải nghiệm tập trung',()=>{
  const p=session();
  p.goal('Đọc sách',1);
  p.act('equip',{id:'sword'});
  p.discover('bladecliff');
  p.choose('bladecliff','copy');
  const early=p.get();
  assert.equal(p.choose('bladecliff','learn'),early);
  assert.throws(()=>p.act('martialLearn',{id:'leaf'}),/Điều kiện học/);
  const focused=apply({...early,seconds:600},{type:'encounterChoose',id:'bladecliff',node:'practice',choice:'learn',site:'forest'},day).state;
  const learned=apply(focused,{type:'martialLearn',id:'leaf'},day).state;
  assert.equal(character(learned).level,1);
  assert.deepEqual(decode(JSON.stringify(learned)).martial.learned,['leaf']);
});

test('lời chào tiếp nối của Thợ rèn Đào theo thứ tự ưu tiên kiếm mẻ chưa sửa > Thể đạo > Thiết Cốt Công > Thanh Khê đã sửa',()=>{
  const LINE_BROKEN='Khoan đặt kiếm xuống. Cho ta xem ba dấu lửa trên chuôi trước đã.';
  const LINE_BODY='Hồi trẻ ta chỉ lo mài cho sắc lưỡi mà quên cân độ nặng ở chuôi. Giờ nhìn ngươi giữ thế bên đe, ta cũng nhớ lại mấy chuyện cũ trong xưởng.';
  const LINE_IRON='Bữa nay ngươi bước vào lò thấy bước chân chắc hơn trước. Than đang đỏ, có món đồ nào mẻ cứ đặt lên đe.';
  const LINE_REPAIRED='Lưỡi Thanh Khê đã bén. Đừng siết tay khi thu kiếm. Cứ mang về đây nếu muốn hỏi chuyện người đã dùng nó.';

  const clearPatrol=ctx=>{
    ctx.goal('Khởi đầu',1);
    ctx.act('equip',{id:'sword'});
    ctx.act('groveEnter',{});
    const battle=ctx.get().groveBattle.id;
    ctx.act('groveDefeat',{id:battle,enemy:'wolf'});
    ctx.act('groveDefeat',{id:battle,enemy:'wraith'});
    ctx.act('groveFinish',{id:battle,outcome:'victory',enemies:['wolf','wraith']});
    ctx.act('groveLeave',{id:battle});
  };

  // 1. Chưa đạt điều kiện nào (mới tạo và bỏ qua kiếm mẻ): đúng như mã nền ('').
  const p=session();
  assert.equal(residentGreeting(p.get(),'forge'),'');
  p.discover('rootblade');
  p.choose('rootblade','leave');
  assert.equal(residentGreeting(p.get(),'forge'),'');

  // 2. Chỉ có kiếm mẻ chưa sửa -> ưu tiên 1.
  p.choose('rootblade','carry','forest',later);
  assert.equal(residentGreeting(p.get(),'forge'),LINE_BROKEN);

  // 3. Chỉ có Thanh Khê đã sửa -> ưu tiên 4.
  p.act('encounterOpen',{id:'ironforge',site:'forge'},later);
  p.goal('Tích linh thạch',1);
  p.choose('ironforge','repair','forge',tomorrow);
  assert.equal(residentGreeting(p.reload(),'forge'),LINE_REPAIRED);

  // 4. Có Thiết Cốt Công (cùng với Thanh Khê đã sửa) -> ưu tiên 3 vượt Thanh Khê đã sửa.
  clearPatrol(p);
  p.act('daoLearn',{id:'iron'},tomorrow);
  assert.equal(residentGreeting(p.reload(),'forge'),LINE_IRON);

  // 5. Có Thể đạo (cùng với Thiết Cốt Công và Thanh Khê đã sửa) -> ưu tiên 2 vượt Thiết Cốt Công và Thanh Khê.
  p.act('pathLearn',{id:'body',site:'forge'},tomorrow);
  assert.equal(residentGreeting(p.reload(),'forge'),LINE_BODY);

  // 6. Nhánh không có Thanh Khê: Thiết Cốt Công rồi Thể đạo, sau đó nhặt kiếm mẻ chưa sửa -> mọi điều kiện cùng đúng vẫn ưu tiên kiếm mẻ chưa sửa.
  const q=session();
  clearPatrol(q);
  q.act('meetResident',{id:'forge'});
  assert.equal(residentGreeting(q.get(),'forge'),'');
  q.act('daoLearn',{id:'iron'});
  assert.equal(residentGreeting(q.get(),'forge'),LINE_IRON);
  q.act('pathLearn',{id:'body',site:'forge'});
  assert.equal(residentGreeting(q.get(),'forge'),LINE_BODY);
  q.discover('rootblade');
  q.choose('rootblade','carry');
  assert.equal(residentGreeting(q.reload(),'forge'),LINE_BROKEN);
});

