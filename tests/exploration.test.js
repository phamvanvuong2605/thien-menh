import test from 'node:test';
import assert from 'node:assert/strict';
import {apply,fresh} from '../game/engine.js';
import {chronicleOf,eventRecord,knownClues} from '../game/exploration.js';
import {decode,PRE_EXPLORATION_BACKUP,SAVE_KEY,write} from '../game/storage.js';
import {relationshipRank,residentGreeting,returnedHermit} from '../game/relationships.js';
import {explorationPlaces} from '../game/content.js';
import {clearGroveLine,groveStart,walkableGrove} from '../game/grove-map.js';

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
  assert.ok(walkableGrove(explorationPlaces.stream));
  assert.ok(clearGroveLine(groveStart,explorationPlaces.stream,13));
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
