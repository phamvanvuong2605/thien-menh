import test from 'node:test';
import assert from 'node:assert/strict';
import {apply,fresh} from '../game/engine.js';
import {eventRecord} from '../game/exploration.js';
import {groveStats} from '../game/grove-ledger.js';
import {canBufferGrove,canUseGrove,createGroveFight,stepGroveFight,takeGroveEvents,targetGrove,useGrove} from '../game/grove.js';
import {swordMarks} from '../game/grove-paths.js';
import {activeMartial} from '../game/martial.js';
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
test('Kiếm Thế chỉ đến sau ba đòn thực sự trúng và Lạc Diệp không tiêu thế',()=>{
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
    assert.equal(resolved.filter(e=>e.kind==='path-hit').length,0);
    assert.equal(swordMarks(field),path?3:0);
  }
});

test('Lĩnh ngộ ba đạo qua tiến độ cũ, chỉ một chủ tu và công pháp/võ học vẫn độc lập',()=>{
  const t=traveler();
  t.ready();t.blade();
  for(let i=0;i<4;i++){
    t.act('add',{data:{title:'Việc '+i,period:'once',field:'Công việc',difficulty:3,priority:'Vừa'}});
    t.act('complete',{id:t.state.tasks.at(-1).id});
  }
  t.act('realmBreakthrough',{insight:'harmony'});
  for(const [id,site] of [['spell','baihoa'],['body','forge']]){
    assert.throws(()=>t.act('pathLearn',{id,site}));
  }
  t.act('realmTrace');
  t.act('groveEnter',{kind:'patrol'});
  const {id:fight}=t.state.groveBattle;
  assert.throws(()=>t.act('pathLearn',{id:'sword',site:'bladecliff'}),/kết thúc trận/);
  for(const enemy of ['wolf','wraith'])t.act('groveDefeat',{id:fight,enemy});
  t.act('groveLeave',{id:fight});
  t.act('meetResident',{id:'forge'});
  t.act('daoLearn',{id:'iron'});
  t.act('daoSet',{id:'iron'});
  t.act('martialLearn',{id:'leaf'});
  t.act('martialSlot',{slot:4,id:'leaf'});
  const before=t.state;
  assert.throws(()=>t.act('pathSet',{id:'spell'}),/lĩnh ngộ/);
  const lessons={sword:'bladecliff',spell:'baihoa',body:'forge'};
  for(const [id,site] of Object.entries(lessons)){
    t.act('pathLearn',{id,site});
    const last=t.state;
    assert.equal(t.act('pathLearn',{id,site}),last);
    t.act('pathSet',{id});
    assert.equal(groveStats(t.state).path,id);
    assert.equal(groveStats(t.state).defense,groveStats(before).defense);
  }
  const current=decode(JSON.stringify(t.state));
  assert.deepEqual(current.paths,{learned:['sword','spell','body'],active:'body'});
  for(const key of ['dao','martial','equipped','realm','grants','tasks','chronicle'])assert.deepEqual(current[key],before[key]);
  t.act('groveEnter',{kind:'patrol'});
  assert.throws(()=>t.act('pathSet',{id:'spell'}),/kết thúc trận/);
  assert.throws(()=>decode(JSON.stringify({...current,paths:{...current.paths,active:'folk'}})));
  assert.throws(()=>decode(JSON.stringify({...current,paths:{...current.paths,learned:['body','body']}})));
});
test('Băng Lôi dùng đúng 5 linh lực, tiêu chậm, choáng theo kháng và tôn trọng đòn không thể ngắt',()=>{
  function castPair(path,immune=false){
    const f=createGroveFight({...pathTrialStats('spell'),path},'king'),foe=f.foes[0];
    Object.assign(f.hero,{x:630,y:574});
    Object.assign(foe,{x:665,y:454,ready:100});
    assert.equal(useGrove(f,'frost',undefined,foe),true);
    advance(f,.65);
    assert.ok(foe.status.slow>f.time);
    if(immune){
      // Start the real second-phase ring through enemy AI while Frost is still active.
      Object.assign(f.hero,{x:625,y:568});
      foe.phase=2;foe.attacks=0;foe.ready=0;
      advance(f,.03);
      assert.equal(foe.wind?.interruptible,false);
    }
    const cast=f.time;
    assert.equal(useGrove(f,'thunder',undefined,foe),true);
    advance(f,.46);
    return {f,foe,cast,events:takeGroveEvents(f)};
  }
  const base=castPair(''),spell=castPair('spell');
  assert.equal(spell.f.hero.spirit,7);
  assert.equal(spell.foe.status.slow,undefined);
  assert.ok(base.foe.status.slow>base.f.time);
  assert.ok(Math.abs(spell.foe.status.stun-base.foe.status.stun-.26*.68)<.0001);
  assert.equal(spell.events.filter(e=>e.kind==='path-hit').length,1);
  assert.ok(spell.foe.pathStormReady-spell.f.time>5.9);
  const ring=castPair('spell',true);
  assert.ok(ring.foe.status.slow>ring.f.time);
  assert.equal(ring.foe.status.stun,undefined);
  assert.equal(ring.foe.wind?.interruptible,false);
  assert.ok(!ring.events.some(e=>e.kind==='path-hit'));
});
test('Thể đạo phản đúng kẻ vừa chạm Hộ Thể, cả khi còn một địch khác',()=>{
  function duel(path,late=false){
    const f=createGroveFight({...pathTrialStats('body'),path});
    const [wolf,wraith]=f.foes;
    Object.assign(f.hero,{x:602,y:584});
    Object.assign(wolf,{x:650,y:584,ready:late?.84:0});
    Object.assign(wraith,{x:750,y:608,ready:100});
    assert.equal(useGrove(f,'ward'),true);
    for(let i=0;i<163&&f.hero.hp===f.hero.maxHp;i++)advance(f,1/120);
    return {f,wolf,wraith,opening:takeGroveEvents(f)};
  }
  const {f,wolf,wraith,opening}=duel('body');
  assert.ok(f.hero.hp<f.hero.maxHp);
  assert.ok(opening.some(e=>e.kind==='ward-hit'&&e.amount>0));
  assert.ok(opening.some(e=>e.kind==='path-ready'));
  assert.equal(f.path.target,'wolf');
  const late=duel('body',true);
  assert.ok(late.opening.some(e=>e.kind==='ward-hit'&&e.amount>0));
  assert.ok(!late.opening.some(e=>e.kind==='path-ready'));
  advance(f,.18);
  const cross=(foe,other)=>{
    Object.assign(foe,{x:f.hero.x+47,y:f.hero.y,ready:100});
    Object.assign(other,{x:f.hero.x+120,y:f.hero.y+50,ready:100});
    targetGrove(f,foe.id);
    assert.equal(useGrove(f,'strike'),true);
    advance(f,f.hero.action.end-f.time+.01);
    return takeGroveEvents(f);
  };
  assert.ok(!cross(wraith,wolf).some(e=>e.kind==='path-hit'));
  assert.ok(cross(wolf,wraith).some(e=>e.kind==='path-hit'));
  assert.equal(f.path.until,0);
  assert.ok(f.path.ready>f.time+3);
});

test('Đánh hụt làm mất nhịp, Kiếm Khí không tiêu thế và Kinh Hồng khớp thời điểm đâm',()=>{
  const f=createGroveFight(pathTrialStats('sword'),'elite'),foe=f.foes[0];
  Object.assign(f.hero,{x:590,y:584});
  foe.hp=foe.maxHp=100;
  const place=distance=>Object.assign(foe,{x:f.hero.x+distance,y:f.hero.y,ready:100});
  const strike=(distance)=>{
    place(distance);
    assert.equal(useGrove(f,'strike'),true);
    advance(f,f.hero.action.end-f.time+.01);
  };
  for(const distance of [48,162,48])strike(distance);
  assert.ok(!takeGroveEvents(f).some(e=>e.kind==='path-ready'));
  for(let i=0;i<3;i++)strike(48);
  assert.ok(takeGroveEvents(f).some(e=>e.kind==='path-ready'));
  place(120);
  targetGrove(f,'elite');
  assert.equal(useGrove(f,'gale'),true);
  advance(f,.21);
  assert.ok(!takeGroveEvents(f).some(e=>e.kind==='path-hit'));
  advance(f,.28);
  assert.equal(takeGroveEvents(f).filter(e=>e.kind==='path-hit').length,0);
  assert.equal(swordMarks(f),3);
  advance(f,.08);
  const before=foe.hp;
  assert.equal(useGrove(f,'flash'),true);
  assert.equal(swordMarks(f),0);
  advance(f,.30);
  assert.equal(foe.hp,before);
  advance(f,.11);
  assert.ok(foe.hp<before);
  assert.equal(takeGroveEvents(f).filter(e=>e.kind==='path-hit').length,1);
  assert.equal(canUseGrove(f,'flash'),false);
});

test('Đổi Kiếm đạo dùng thanh riêng, chặn chiêu trái đạo kể cả lệnh bỏ qua HUD và giữ bản lưu cũ',()=>{
  const t=traveler();
  t.ready();t.blade();
  t.act('martialLearn',{id:'leaf'});
  t.act('martialSlot',{slot:1,id:'ward'});
  t.act('martialAuto',{mode:'defense',allowed:['ward']});
  const common=structuredClone(t.state.martial),earned=structuredClone(t.state.grants);
  t.act('pathLearn',{id:'sword',site:'bladecliff'});
  t.act('pathSet',{id:'sword'});
  const expected=['strike','gale','leaf','dash','flash','',''];
  assert.deepEqual(activeMartial(t.state).slots,expected);
  assert.throws(()=>t.act('martialSlot',{slot:1,id:'ward'}),/hợp lệ/);
  assert.throws(()=>t.act('martialAuto',{mode:'allowed',allowed:['ward']}),/hợp lệ/);
  t.act('martialSlot',{slot:1,id:'flash'});
  t.act('martialAuto',{mode:'allowed',allowed:['flash']});
  assert.deepEqual(activeMartial(t.state).auto.allowed,['flash']);
  t.act('groveEnter',{kind:'patrol'});
  const id=t.state.groveBattle.id;
  assert.throws(()=>t.act('groveSpend',{id,skill:'frost'}),/Chưa lĩnh ngộ/);
  assert.throws(()=>t.act('pathSet',{id:''}),/kết thúc trận/);
  assert.throws(()=>t.act('martialSlot',{slot:2,id:''}),/kết thúc trận/);
  t.act('groveLeave',{id});
  t.act('pathSet',{id:''});
  const saved=decode(JSON.stringify(t.state));
  const {sword,...retained}=saved.martial;
  assert.deepEqual(retained,common);
  assert.deepEqual(saved.grants,earned);
  assert.equal(saved.equipped.weapon,'sword');
  const returned=apply(saved,{type:'pathSet',id:'sword'},date).state;
  assert.equal(activeMartial(returned).slots[1],'flash');
  const illegal=structuredClone(saved);
  illegal.martial.sword.slots[1]='frost';
  assert.throws(()=>decode(JSON.stringify(illegal)));
  const f=createGroveFight({...pathTrialStats('sword'),skills:undefined});
  assert.equal(canUseGrove(f,'ward'),false);
  assert.equal(useGrove(f,'frost'),false);
  assert.equal(useGrove(f,'strike'),true);
  assert.equal(canBufferGrove(f,'thunder'),false);
  assert.equal(canUseGrove(createGroveFight({...pathTrialStats('sword'),weapon:''}),'strike'),false);
});

test('Kiếm bào là ngoại trang Thanh Vân và Kiếm Quyết giữ thế qua Bế quan đã xác nhận',()=>{
  const t=traveler();
  t.ready();t.blade();
  assert.throws(()=>t.act('appearance',{avatar:'Thanh Vân',outfit:'swordrobe'}),/chưa được mở/);
  assert.throws(()=>t.act('daoLearn',{id:'sword'}),/Lĩnh ngộ Kiếm đạo/);
  t.act('pathLearn',{id:'sword',site:'bladecliff'});
  t.act('pathSet',{id:'sword'});
  t.act('appearance',{avatar:'Thanh Vân',outfit:'swordrobe'});
  assert.equal(t.state.profile.outfit,'swordrobe');
  assert.throws(()=>t.act('appearance',{avatar:'Mặc Vũ',outfit:'swordrobe'}));
  assert.equal(groveStats(t.state).tempoBonus,0);
  t.act('daoLearn',{id:'sword'});
  t.act('daoSet',{id:'sword'});
  assert.equal(groveStats(t.state).tempoBonus,.4);
  let saved=t.state,sequence=20;
  const start=new Date(+date+36e5);
  saved=apply(saved,{type:'focusStart',minutes:20,client:'training'},start,()=>String(++sequence)).state;
  const id=saved.timer.id;
  for(let i=1;i<=20;i++)saved=apply(saved,{type:'tick',id,client:'training'},new Date(+start+i*60000)).state;
  saved=apply(saved,{type:'focusConfirm',id,client:'training'},new Date(+start+1201000)).state;
  assert.equal(groveStats(decode(JSON.stringify(saved))).tempoBonus,.75);
  saved=apply(saved,{type:'pathSet',id:''},new Date(+start+1202000)).state;
  assert.equal(groveStats(saved).tempoBonus,undefined);
  assert.equal(saved.profile.outfit,'swordrobe');
});
