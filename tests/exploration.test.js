import test from 'node:test';
import assert from 'node:assert/strict';
import {apply,fresh} from '../game/engine.js';
import {chronicleOf,eventRecord,knownClues} from '../game/exploration.js';
import {decode,PRE_EXPLORATION_BACKUP,SAVE_KEY,write} from '../game/storage.js';
import {relationshipRank,residentGreeting,returnedHermit} from '../game/relationships.js';
import {explorationPlaces} from '../game/content.js';
import {trailEntry} from '../game/trail-layout.js';
import {routeTrail,walkableTrail} from '../game/trail-movement.js';

const date=new Date('2026-11-29T03:00:00.000Z');
const traveler=()=>apply(fresh(),{type:'create',name:'Thanh',avatar:'Thanh Vân'},date).state;
const discover=(state,id)=>apply(state,{type:'exploreDiscover',id},date).state;
const choose=(state,id,node,choice,site='forest')=>apply(state,{type:'encounterChoose',id,node,choice,site},date).state;

test('bản 0.3.3b nạp được và bản trước Thiên Địa Ký được giữ đúng một lần',()=>{
  const old=traveler(), initial=JSON.stringify(old), values=new Map([[SAVE_KEY,initial]]);
  const storage={getItem:key=>values.get(key)??null,setItem:(key,value)=>values.set(key,value)};
  assert.deepEqual(decode(initial),old);
  const found=discover(old,'stream');
  write(storage,found);
  assert.equal(values.get(PRE_EXPLORATION_BACKUP),initial);
  const helped=choose(found,'stream','bank','help');
  write(storage,helped);
  assert.equal(values.get(PRE_EXPLORATION_BACKUP),initial);
  assert.deepEqual(decode(values.get(SAVE_KEY)),helped);
});

test('lữ khách có thể dừng giữa cuộc gặp, chọn một kết quả và đọc lại sau khi tải',()=>{
  const old=traveler();
  const found=discover(old,'stream');
  assert.ok(walkableTrail(explorationPlaces.stream));
  assert.ok(routeTrail(trailEntry,explorationPlaces.stream).length);
  assert.equal(discover(found,'stream'),found);
  assert.deepEqual(eventRecord(decode(JSON.stringify(found)),'stream'),{node:'bank',trail:[]});
  assert.equal(choose(old,'stream','bank','help'),old);
  const outcomes={help:'helped',ask:'heard',guide:'guided',decline:'left'};
  for(const [choice,node] of Object.entries(outcomes)){
    const finished=choose(found,'stream','bank',choice);
    assert.equal(eventRecord(finished,'stream').node,node);
    assert.equal(choose(finished,'stream','bank',choice),finished);
    assert.deepEqual(decode(JSON.stringify(finished)),finished);
    assert.deepEqual(finished.grants,old.grants);
  }
  assert.deepEqual([...knownClues(choose(found,'stream','bank','ask'))],['water-path']);
  assert.ok(chronicleOf(choose(found,'stream','bank','help')).npcs.hermit.moments['river-care']);
  assert.equal(choose(found,'stream','bank','help','elder'),found);
});

test('bản lưu có nhánh bị giả mạo bị từ chối',()=>{
  const finished=choose(discover(traveler(),'stream'),'stream','bank','help');
  finished.chronicle.events.stream.node='heard';
  assert.throws(()=>decode(JSON.stringify(finished)),/không hợp lệ/);
});


test('Tạ Vân về làng theo lựa chọn đã lưu và chỉ ghi cuộc tái ngộ một lần',()=>{
  const found=discover(traveler(),'stream');
  const visit=state=>apply(state,{type:'meetResident',id:'hermit'},date).state;
  const declined=choose(found,'stream','bank','decline');
  assert.equal(returnedHermit(declined),false);
  assert.equal(visit(declined),declined);
  const helped=choose(found,'stream','bank','help');
  assert.equal(returnedHermit(helped),true);
  assert.equal(relationshipRank(helped.chronicle.npcs.hermit),'Quen biết');
  assert.match(residentGreeting(helped,'hermit'),/đến trước ta/);
  const reunion=visit(helped);
  assert.match(residentGreeting(reunion,'hermit'),/Mép bản đồ/);
  assert.equal(relationshipRank(reunion.chronicle.npcs.hermit),'Thiện hữu');
  assert.equal(visit(reunion),reunion);
  assert.deepEqual(decode(JSON.stringify(reunion)),reunion);
});

test('An và Lâm có chuyện riêng, lời chào lần sau, cảnh giới và cột mốc',()=>{
  for(const [id,voice] of [['elder',/chia nước/],['market',/hạt giống/]]){
    const start=traveler();
    assert.match(residentGreeting(start,id),voice);
    const met=apply(start,{type:'meetResident',id},date).state;
    assert.notEqual(residentGreeting(start,id),residentGreeting(met,id));
    assert.equal(relationshipRank(met.chronicle.npcs[id]),'Sơ giao');
    assert.match(residentGreeting({...met,realm:{id:'qi'}},id),/Luyện Khí/);
    assert.match(residentGreeting({...met,grants:{test:{type:'milestone',xp:10}}},id),/cột mốc|dài hơi/);
  }
});

const focusAction=(state,type,options={},at=date)=>apply(state,{type,client:'focus-tab',...options},at,()=> 'exploration-focus').state;
function focusAtReview(state,minutes){
  state=focusAction(state,'focusStart',{minutes});
  for(let minute=1;minute<=minutes;minute++)state=focusAction(state,'tick',{id:state.timer.id},new Date(+date+60000*minute));
  return state;
}

test('vạt cây chỉ mở theo tiến trình đã ghi và mỗi nhánh thay đổi thế giới khác nhau',()=>{
  const old=traveler();
  assert.equal(discover(old,'herbs'),old);
  const review=focusAtReview(old,15);
  assert.equal(discover(review,'herbs'),review);
  const focused=focusAction(review,'focusConfirm',{id:review.timer.id},new Date(+date+900001));
  const found=discover(focused,'herbs');
  const gathered=choose(found,'herbs','dew','harvest');
  assert.equal(gathered.grants['encounter:herbs'].spirit,3);
  const reloaded=decode(JSON.stringify(gathered));
  assert.equal(choose(reloaded,'herbs','dew','harvest'),reloaded);
  assert.equal(choose(reloaded,'herbs','dew','protect'),reloaded);
  assert.equal(reloaded.log.filter(step=>step.message.includes('hấp thu 3 linh lực')).length,1);
  const kept=choose(found,'herbs','dew','protect');
  assert.ok(knownClues(kept).has('quiet-niche'));
  assert.ok(discover(kept,'quiet').chronicle.places.quiet);
  assert.equal(discover(gathered,'quiet'),gathered);
  assert.deepEqual(kept.grants,focused.grants);
  const pending=choose(found,'herbs','dew','report');
  assert.equal(choose(pending,'herbs','reporting','share'),pending);
  const reported=choose(pending,'herbs','reporting','share','market');
  assert.ok(reported.chronicle.npcs.market.moments['seed-keeping']);
  assert.ok(knownClues(reported).has('seed-reserve'));
  assert.notEqual(residentGreeting(reported,'market'),residentGreeting(focused,'market'));
  assert.deepEqual(decode(JSON.stringify(reported)),reported);
  assert.equal(discover({...old,seconds:899},'herbs').chronicle,undefined);
  assert.ok(discover({...old,grants:{test:{type:'milestone',xp:10}}},'herbs').chronicle.places.herbs);
  assert.ok(discover({...old,realm:{id:'qi'}},'herbs').chronicle.places.herbs);
  const corrupted=structuredClone(reloaded);
  corrupted.grants['encounter:herbs'].spirit=4;
  assert.throws(()=>decode(JSON.stringify(corrupted)),/không hợp lệ/);
});

test('bia có đường tự đọc nhờ căn cơ và hai cuộc trao đổi khác nhau ở làng',()=>{
  const old=traveler();
  const found=discover(old,'stele');
  assert.equal(choose(found,'stele','inscription','study'),found);
  const review=focusAtReview(found,10);
  const focused=focusAction(review,'focusConfirm',{id:review.timer.id},new Date(+date+600001));
  const studied=choose(focused,'stele','inscription','study');
  assert.ok(knownClues(studied).has('water-oath'));
  const copied=choose(found,'stele','inscription','copy');
  assert.equal(choose(copied,'stele','rubbing','compare','market'),copied);
  const compared=choose(decode(JSON.stringify(copied)),'stele','rubbing','compare','elder');
  assert.ok(knownClues(compared).has('water-oath'));
  assert.ok(compared.chronicle.npcs.elder.moments['water-record']);
  const asked=choose(found,'stele','inscription','ask');
  const heard=choose(asked,'stele','question','listen','elder');
  assert.ok(knownClues(heard).has('lost-keeper'));
  assert.ok(heard.chronicle.npcs.elder.moments['water-memory']);
  assert.deepEqual(heard.grants,old.grants);
  for(const place of Object.values(explorationPlaces)){
    assert.ok(walkableTrail(place));
    assert.ok(routeTrail(trailEntry,place).length);
  }
});

test('bản lưu cũ đang giữ mã trận thời gian thực vẫn dùng được lối dạo mà giữ nguyên trận',()=>{
  const previous=decode(JSON.stringify({...traveler(),groveBattle:{id:'previous-grove'}}));
  const found=discover(previous,'stream');
  assert.ok(found.chronicle.places.stream);
  assert.deepEqual(found.groveBattle,previous.groveBattle);
  assert.deepEqual(found.grants,previous.grants);
});

function oldChronicle(){
  const review=focusAtReview(traveler(),15);
  let s=focusAction(review,'focusConfirm',{id:review.timer.id},new Date(+date+900001));
  s=choose(discover(s,'stream'),'stream','bank','decline');
  s=choose(discover(s,'stele'),'stele','inscription','ask');
  s=choose(s,'stele','question','listen','elder');
  return choose(discover(s,'herbs'),'herbs','dew','harvest');
}
const openInheritance=(s,site='elder')=>apply(s,{type:'encounterOpen',id:'inheritance',site},date).state;
const chooseInheritance=(s,node,choice,site)=>choose(s,'inheritance',node,choice,site);

test('bản lưu hoàn thành cả ba kỳ ngộ nối được truyền thừa, kể cả khi đã từ chối ở suối',async()=>{
  const {inheritanceOf}=await import('../game/inheritance.js');
  const {character}=await import('../game/character.js');
  const {createGroveFight,useGrove,stepGroveFight}=await import('../game/grove.js');
  const {statusTime}=await import('../game/grove-status.js');
  const old=oldChronicle();
  let s=decode(JSON.stringify(old));
  assert.deepEqual([...knownClues(s)],['lost-keeper']);
  assert.equal(openInheritance(s,'market'),s);
  assert.equal(discover(s,'sluice'),s);
  const ungrown={...s,seconds:0};
  assert.equal(openInheritance(ungrown),ungrown);
  s=openInheritance(s);
  assert.deepEqual(decode(JSON.stringify(s)),s);
  s=chooseInheritance(s,'council','correlate','elder');
  assert.ok(knownClues(s).has('water-measure'));
  assert.equal(chooseInheritance(s,'seal','read'),s,'Không được nhận kết quả từ xa trước khi khám phá.');
  s=discover(s,'sluice');
  assert.equal(chooseInheritance(s,'seal','prove'),s);
  s=chooseInheritance(s,'seal','read');
  s=chooseInheritance(s,'channel','release');
  s=decode(JSON.stringify(s));
  assert.deepEqual(s.grants,old.grants);
  for(const id of ['stream','stele','herbs'])assert.deepEqual(s.chronicle.events[id],old.chronicle.events[id]);
  assert.deepEqual(inheritanceOf(s).map(g=>g.name),['Thủy Tức']);
  assert.equal(chooseInheritance(s,'channel','release'),s);
  assert.match(residentGreeting(s,'elder'),/ruộng mới gieo/);
  const f=createGroveFight(character(s));
  assert.ok(useGrove(f,'ward'));
  stepGroveFight(f,.1);
  assert.ok(statusTime(f.hero,'ward',f.time)>1.68);
  assert.equal(f.hero.spirit,character(s).spirit);
  assert.match(inheritanceOf(s)[0].effect,/1,80 giây/);
});

test('đường thử sức dùng lượt Tinh Anh, bảo toàn bằng chứng và ghi lựa chọn một lần',async()=>{
  const {inheritanceOf}=await import('../game/inheritance.js');
  let s=oldChronicle();
  s=apply(s,{type:'add',data:{title:'Đọc một bài',field:'Học tập',period:'daily',priority:'Vừa',difficulty:1}},date,()=> 'book').state;
  s=apply(s,{type:'complete',id:'book'},date).state;
  s=apply(s,{type:'equip',id:'sword'},date).state;
  assert.throws(()=>apply(s,{type:'groveEnter',kind:'elite',origin:'sluice'},date),/thử thách/);
  s=discover(chooseInheritance(openInheritance(s),'council','correlate','elder'),'sluice');
  s=apply(s,{type:'groveEnter',kind:'elite',origin:'sluice'},date,()=> 'trial').state;
  assert.equal(decode(JSON.stringify(s)).groveBattle.origin,'sluice');
  const match=s.groveBattle.id;
  assert.equal(chooseInheritance(s,'seal','prove'),s);
  s=apply(s,{type:'groveDefeat',id:match,enemy:'elite'},date).state;
  s=apply(s,{type:'groveLeave',id:match},date).state;
  s=chooseInheritance(s,'seal','prove');
  assert.ok(knownClues(s).has('water-guardian'));
  assert.match(residentGreeting(s,'elder'),/người canh lối/);
  assert.equal(inheritanceOf(s)[0].wardBonus,.45);
  assert.deepEqual(decode(JSON.stringify(s)),s);
  assert.equal(chooseInheritance(s,'seal','prove'),s);
  const missing=structuredClone(s);
  delete missing.grants['grove:elite'];
  assert.throws(()=>decode(JSON.stringify(missing)),/không hợp lệ/);
});

test('lời chào của An và Lâm tiếp nối theo ký ức mới nhất, không bị sự kiện cũ che lấp',()=>{
  const day1=new Date('2026-11-29T03:00:00.000Z');
  const day2=new Date('2026-11-30T03:00:00.000Z');
  const day3=new Date('2026-12-01T03:00:00.000Z');
  const at=(state,action,when)=>apply(state,action,when).state;
  const runBridge=(state,when)=>{
    state=at(state,{type:'exploreDiscover',id:'oldpage'},when);
    state=at(state,{type:'encounterChoose',id:'oldpage',node:'offer',choice:'copy',site:'forest'},when);
    state=at(state,{type:'encounterOpen',id:'bridgeguide',site:'elder'},when);
    return at(state,{type:'encounterChoose',id:'bridgeguide',node:'talk',choice:'listen',site:'elder'},when);
  };
  const runSteward=(state,when)=>{
    state=at(state,{type:'encounterOpen',id:'inheritance',site:'elder'},when);
    state=at(state,{type:'encounterChoose',id:'inheritance',node:'council',choice:'correlate',site:'elder'},when);
    state=at(state,{type:'exploreDiscover',id:'sluice'},when);
    state=at(state,{type:'encounterChoose',id:'inheritance',node:'seal',choice:'read',site:'forest'},when);
    return at(state,{type:'encounterChoose',id:'inheritance',node:'channel',choice:'release',site:'forest'},when);
  };

  let a=runBridge(oldChronicle(),day1);
  assert.match(residentGreeting(a,'elder'),/ghé ghế đá/);
  a=runSteward(a,day2);
  assert.match(residentGreeting(a,'elder'),/ruộng mới gieo/);
  assert.match(residentGreeting({...a,realm:{id:'qi',at:day3.toISOString()}},'elder'),/ruộng mới gieo/);
  assert.match(residentGreeting({...a,grants:{...a.grants,later:{type:'milestone',day:'2026-12-01',xp:10}}},'elder'),/ruộng mới gieo/);

  let b=runSteward(oldChronicle(),day1);
  assert.match(residentGreeting(b,'elder'),/ruộng mới gieo/);
  b=runBridge(b,day2);
  assert.match(residentGreeting(b,'elder'),/ghé ghế đá/);
  const realmFirst=runBridge({...oldChronicle(),realm:{id:'qi',at:day1.toISOString()}},day2);
  assert.match(residentGreeting(realmFirst,'elder'),/ghé ghế đá/);

  let c=oldChronicle();
  c=at(c,{type:'exploreDiscover',id:'dewbank'},day1);
  c=at(c,{type:'encounterChoose',id:'dewbank',node:'inspect',choice:'pick',site:'forest'},day1);
  c=at(c,{type:'exploreDiscover',id:'injured'},day1);
  c=at(c,{type:'encounterChoose',id:'injured',node:'observe',choice:'help',site:'forest'},day1);
  assert.match(residentGreeting(c,'elder'),/con sói/);
  c=runSteward(c,day2);
  assert.match(residentGreeting(c,'elder'),/ruộng mới gieo/);

  let m=focusAction(focusAtReview(traveler(),15),'focusConfirm',{id:'exploration-focus'},new Date(+day1+900001));
  m=at(m,{type:'exploreDiscover',id:'herbs'},day1);
  m=at(m,{type:'encounterChoose',id:'herbs',node:'dew',choice:'report',site:'forest'},day1);
  m=at(m,{type:'encounterChoose',id:'herbs',node:'reporting',choice:'share',site:'market'},day1);
  assert.match(residentGreeting(m,'market'),/vạt cây/);
  assert.match(residentGreeting({...m,realm:{id:'qi',at:day2.toISOString()}},'market'),/vạt cây/);
  assert.match(residentGreeting({...m,grants:{...m.grants,later:{type:'milestone',day:'2026-12-01',xp:10}}},'market'),/vạt cây/);

  for(const [id,milestonePattern] of [['elder',/cột mốc/],['market',/dài hơi/]]){
    const met=at(traveler(),{type:'meetResident',id},day1);
    const milestoneLater={...met,realm:{id:'qi',at:day1.toISOString()},grants:{...met.grants,later:{type:'milestone',day:'2026-11-30',xp:10}}};
    assert.match(residentGreeting(milestoneLater,id),milestonePattern);
    const realmLater={...met,realm:{id:'qi',at:day2.toISOString()},grants:{...met.grants,earlier:{type:'milestone',day:'2026-11-29',xp:10}}};
    assert.match(residentGreeting(realmLater,id),/Luyện Khí/);
    const sameDay={...met,realm:{id:'qi',at:day1.toISOString()},grants:{...met.grants,today:{type:'milestone',day:'2026-11-29',xp:10}}};
    assert.match(residentGreeting(sameDay,id),/Luyện Khí/);
  }
});
