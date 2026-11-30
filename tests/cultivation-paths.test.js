import test from 'node:test';
import assert from 'node:assert/strict';
import {apply,fresh} from '../game/engine.js';
import {eventRecord} from '../game/exploration.js';
import {groveStats} from '../game/grove-ledger.js';
import {createGroveFight,stepGroveFight,takeGroveEvents,targetGrove,useGrove} from '../game/grove.js';
import {pathTrialStats} from '../game/cultivation-paths.js';
import {decode,PRE_PATHS_BACKUP,SAVE_KEY,write} from '../game/storage.js';
import {encounterDialog} from '../ui/exploration.js';
import {characterPanel,profileSelection} from '../ui/profile.js';

const date=new Date(2026,10,30,9);
function traveler(){
  let state=fresh(),sequence=0;
  const act=(type,data={})=>state=apply(state,{type,...data},date,()=>String(++sequence)).state;
  act('create',{name:'Lữ khách',avatar:'Thanh Vân'});
  const ready=()=>{
    act('add',{data:{title:'Việc thực tế',period:'once',field:'Học tập',difficulty:2,priority:'Vừa'}});
    act('complete',{id:state.tasks.at(-1).id});
    act('equip',{id:'sword'});
    const focus=act('focusStart',{minutes:10,client:'qa'}).timer.id;
    for(let i=1;i<=10;i++)state=apply(state,{type:'tick',id:focus,client:'qa'},new Date(+date+i*60000)).state;
    state=apply(state,{type:'focusConfirm',id:focus,client:'qa'},new Date(+date+600000)).state;
  };
  const blade=()=>{
    act('exploreDiscover',{id:'bladecliff'});
    for(const choice of ['copy','learn']){
      act('encounterChoose',{id:'bladecliff',site:'forest',node:eventRecord(state,'bladecliff').node,choice});
    }
  };
  return {act,ready,blade,get state(){return state;}};
}
const advance=(field,seconds)=>{for(let i=0;i<Math.ceil(seconds*120);i++)stepGroveFight(field,1/120);};

test('Đọc dấu kiếm, lĩnh ngộ, chủ tu và đọc bản lưu 0.3.9 ở cùng hồ sơ',()=>{
  const t=traveler();
  assert.throws(()=>t.act('pathLearn',{id:'sword',site:'bladecliff'}),/vách đá/);
  t.ready();t.blade();
  assert.match(encounterDialog(t.state,'bladecliff'),/data-action="path-lesson"/);
  const values=new Map(),storage={getItem:key=>values.get(key)??null,setItem:(key,value)=>values.set(key,value)};
  write(storage,t.state);
  const old=values.get(SAVE_KEY);
  assert.equal(decode(old).paths,undefined);
  assert.throws(()=>t.act('pathLearn',{id:'sword',site:'forge'}),/vách đá/);
  t.act('pathLearn',{id:'sword',site:'bladecliff'});
  write(storage,t.state);
  assert.equal(values.get(PRE_PATHS_BACKUP),old);
  assert.equal(t.act('pathSet',{id:'sword'}).paths.active,'sword');
  assert.equal(groveStats(t.state).path,'sword');
  assert.equal(decode(JSON.stringify(t.state)).paths.active,'sword');
  const profile=characterPanel(t.state,{...profileSelection(t.state.profile),tab:'paths'});
  assert.match(profile,/Kiếm Thế/);
  assert.match(profile,/Trở về lối tu tự do/);
  assert.equal(t.act('pathSet',{id:''}).paths.active,'');
  assert.deepEqual(t.state.paths.learned,['sword']);
  const invalid=structuredClone(t.state);
  invalid.paths.learned.push('body');
  assert.throws(()=>decode(JSON.stringify(invalid)));
});
test('Kiếm Thế chỉ đến sau ba đòn thực sự trúng, tiêu một lần khi Lạc Diệp chạm',()=>{
  for(const path of ['sword','']){
    const field=createGroveFight({...pathTrialStats('sword'),path,attack:10});
    const [wolf,wraith]=field.foes;
    Object.assign(field.hero,{x:602,y:584});
    for(const foe of field.foes)foe.hp=foe.maxHp=100;
    const place=()=>{
      Object.assign(wolf,{x:field.hero.x+47,y:field.hero.y,ready:100});
      Object.assign(wraith,{x:field.hero.x+49,y:field.hero.y+25,ready:100});
    };
    targetGrove(field,'wolf');
    for(let i=0;i<3;i++){
      place();
      assert.equal(useGrove(field,'strike'),true);
      advance(field,field.hero.action.end-field.time+.01);
    }
    const built=takeGroveEvents(field);
    assert.equal(built.filter(e=>e.kind==='hit').length,3);
    assert.equal(built.filter(e=>e.kind==='path-ready').length,path?1:0);
    place();
    assert.equal(useGrove(field,'leaf'),true);
    advance(field,.48);
    const resolved=takeGroveEvents(field);
    assert.equal(resolved.filter(e=>e.kind==='hit').length,2);
    assert.equal(resolved.filter(e=>e.kind==='path-hit').length,path?1:0);
    assert.equal(field.path?.until??0,0);
  }
});
