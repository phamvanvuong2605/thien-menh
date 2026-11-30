import assert from 'node:assert/strict';
import test from 'node:test';
import {character} from '../game/character.js';
import {duelDodge,groveSkills} from '../game/content.js';
import {activeMethod,masteryOf,methodMinutes} from '../game/dao-state.js';
import {apply,fresh} from '../game/engine.js';
import {eventRecord} from '../game/exploration.js';
import {groveStats} from '../game/grove-ledger.js';
import {createGroveFight,settleGroveCast,stepGroveFight,targetGrove,useGrove} from '../game/grove.js';
import {foundationOf,realmProgress} from '../game/realms.js';
import {decode,PRE_DAO_BACKUP,read,SAVE_KEY,write} from '../game/storage.js';
import {daoPanel} from '../ui/dao.js';
import {realmRite} from '../ui/realms.js';

const day=new Date(2026,10,30,9),tomorrow=new Date(2026,11,1,9),dt=1/120;
const foes=['wolf','wraith'];
function traveler(){
  const values=new Map(),storage={getItem:key=>values.get(key)??null,setItem:(key,value)=>values.set(key,value)};
  let state=fresh(),sequence=0;
  const act=(type,settings={},date=day)=>{
    const r=apply(state,{type,...settings},date,()=>String(++sequence));
    if(r.state!==state)write(storage,r.state);
    state=r.state;
    return r;
  };
  const choose=(id,choice,site='forest')=>act('encounterChoose',{id,choice,node:eventRecord(state,id).node,site});
  const meet=id=>act('meetResident',{id});
  const goal=(difficulty=2)=>{
    act('add',{data:{title:'Rèn luyện '+sequence,period:'once',field:'Học tập',difficulty,priority:'Vừa'}});
    act('complete',{id:state.tasks.at(-1).id});
  };
  const focusStart=(minutes,at=day)=>act('focusStart',{minutes,client:'qa'},at).state.timer.id;
  const confirm=(id,minutes,at=day)=>{
    for(let i=1;i<=minutes;i++)act('tick',{id,client:'qa'},new Date(+at+i*60000));
    return act('focusConfirm',{id,client:'qa'},new Date(+at+minutes*60000+1000));
  };
  const verdant=()=>{
    act('exploreDiscover',{id:'oldpage'});
    choose('oldpage','carry');
    act('encounterOpen',{id:'bridgeguide',site:'elder'});
    choose('bridgeguide','listen','elder');
    act('exploreDiscover',{id:'stillbridge'});
    choose('stillbridge','breathe');
    act('daoLearn',{id:'verdant'});
  };
  act('create',{name:'Mộc Lan',avatar:'Mặc Vũ'});
  return {storage,act,meet,choose,goal,verdant,focusStart,confirm,get:()=>state,reload:()=>state=read(storage)};
}

test('Bế quan giữ công pháp lúc bắt đầu, cộng tu vi một lần theo ngày và qua tải lại',()=>{
  const t=traveler();
  assert.throws(()=>t.act('daoLearn',{id:'guide'}),/Khu tu luyện/);
  assert.throws(()=>t.act('daoSet',{id:'guide'}),/lĩnh ngộ/);
  t.meet('shrine');
  const raw=t.storage.getItem(SAVE_KEY);
  t.act('daoLearn',{id:'guide'});
  assert.equal(t.storage.getItem(PRE_DAO_BACKUP),raw);
  const learned=t.get();
  assert.equal(t.act('daoLearn',{id:'guide'}).state,learned);
  t.act('daoSet',{id:'guide'});
  const first=t.focusStart(30);
  t.verdant();
  t.act('daoSet',{id:'verdant'});
  assert.equal(t.reload().timer.method,'guide');
  const result=t.confirm(first,30);
  assert.match(result.message,/\+6 tu vi/);
  assert.equal(foundationOf(t.get()).tuvi,72);
  assert.equal(t.act('focusConfirm',{id:first,client:'qa'}).state,result.state);
  assert.equal(methodMinutes(t.get(),'verdant'),0);
  const secondStart=new Date(+day+3600000);
  t.act('daoSet',{id:'guide'});
  t.confirm(t.focusStart(10,secondStart),10,secondStart);
  assert.equal(foundationOf(t.get()).methodBonus,6);
  t.confirm(t.focusStart(10,tomorrow),10,tomorrow);
  assert.equal(foundationOf(t.get()).methodBonus,8);
  t.act('daoSet',{id:''});
  assert.equal(activeMethod(t.reload()),'');
  assert.equal(foundationOf(t.get()).methodBonus,8);
  const invalid=structuredClone(t.get());
  invalid.grants['focus:'+first].method='iron';
  assert.throws(()=>decode(JSON.stringify(invalid)),/không hợp lệ/);
});

test('tàn quyển dẫn tới Thanh Mộc, Thiết Cốt thay thế hồi phục bằng phòng ngự',()=>{
  const t=traveler();
  assert.throws(()=>t.act('daoLearn',{id:'verdant'}),/tàn quyển/);
  t.verdant();
  t.act('daoSet',{id:'verdant'});
  t.goal();
  t.act('equip',{id:'sword'});
  t.act('exploreDiscover',{id:'dewbank'});
  t.choose('dewbank','pick');
  const session=t.act('groveEnter',{expedition:true}).state.groveBattle.id;
  assert.throws(()=>t.act('daoSet',{id:''}),/rời trận/);
  t.act('groveWound',{id:session,sequence:1,amount:22});
  t.act('groveFinish',{id:session,outcome:'victory',enemies:foes});
  t.act('groveLeave',{id:session});
  const base=character(t.get());
  t.act('destinyUse',{id:'dewLeaf'});
  assert.equal(character(t.get()).currentHp,base.currentHp+8);
  t.act('groveRemedy');
  assert.equal(character(t.get()).currentHp,base.currentHp+22);
  assert.throws(()=>t.act('daoLearn',{id:'iron'}),/Gặp Thợ rèn/);
  t.meet('forge');t.act('daoLearn',{id:'iron'});t.act('daoSet',{id:'iron'});
  assert.equal(character(t.get()).defense,base.defense+1);
  assert.equal(character(t.get()).healingBonus,0);
  t.confirm(t.focusStart(20),20);
  const trained=character(t.reload());
  t.act('daoSet',{id:'verdant'});
  assert.equal(character(t.get()).defense,trained.defense-2);
  assert.equal(character(t.get()).healingBonus,2);
  assert.match(daoPanel(t.get()),/Thanh Mộc Dưỡng Khí Quyết/);
});

test('Khai Mạch yêu cầu điều kiện từng bậc, giữ bậc 0.3.8 và chặn bấm lặp',()=>{
  const t=traveler();
  for(let i=0;i<4;i++)t.goal();
  t.act('realmBreakthrough',{insight:'harmony'});
  assert.throws(()=>t.act('realmAdvance',{stage:1}),/chưa đủ/i);
  for(let i=0;i<3;i++)t.goal(3);
  assert.equal(realmProgress(t.get()).stage,'Sơ kỳ');
  assert.match(realmRite(t.get(),true),/Ghi Dấu mạch|Đã ghi Dấu mạch/);
  t.meet('shrine');t.act('daoLearn',{id:'guide'});t.act('daoSet',{id:'guide'});t.act('realmTrace');
  const c=character(t.get());
  const advanced=t.act('realmAdvance',{stage:1}).state;
  assert.equal(t.act('realmAdvance',{stage:1}).state,advanced);
  assert.equal(character(t.reload()).defense,c.defense+1);
  assert.equal(character(t.get()).spirit,c.spirit);
  assert.throws(()=>t.act('realmAdvance',{stage:2}),/chưa đủ/i);
  assert.equal(realmProgress(t.get()).stage,'Trung kỳ');
  const legacy=structuredClone(t.get());
  delete legacy.realm.stage;
  delete legacy.dao;
  const migrated=decode(JSON.stringify(legacy));
  assert.equal(realmProgress(migrated).stage,'Hậu kỳ');
  const undone=apply({...legacy}, {type:'undo',id:legacy.tasks.at(-1).id},day).state;
  assert.equal(realmProgress(undone).stage,'Hậu kỳ');
  assert.deepEqual(migrated.tasks,legacy.tasks);
  assert.deepEqual(migrated.grants,legacy.grants);
  assert.throws(()=>t.act('realmAdvance',{stage:3}),/chưa đủ/i);
  for(const date of [day,tomorrow]){
    const id=t.act('groveEnter',{practice:true},date).state.groveBattle.id;
    t.act('groveFinish',{id,outcome:'victory',enemies:foes,proofs:['ward','dash']},date);
    t.act('groveLeave',{id},date);
  }
  const senior=t.act('realmAdvance',{stage:2},tomorrow).state;
  assert.equal(realmProgress(senior).stage,'Hậu kỳ');
  assert.equal(character(senior).attack,c.attack+1);
  assert.throws(()=>t.act('realmAdvance',{stage:3},tomorrow),/chưa đủ/i);
  t.goal(3);
  const finished=t.act('realmAdvance',{stage:3},tomorrow).state;
  assert.equal(realmProgress(t.reload()).stage,'Viên mãn');
  assert.equal(character(finished).defense,character({...finished,realm:{...finished.realm,stage:0}}).defense+3);
});

test('thực hiện Lạc Diệp Trảm, Hộ Thể và Bộ Pháp trong mô phỏng để ghi dấu trên tiếp xúc thật',()=>{
  const t=traveler();
  t.goal(3);t.act('martialLearn',{id:'leaf'});t.act('martialSlot',{slot:1,id:'leaf'});
  const setup=()=>{
    const f=createGroveFight(groveStats(t.get())),wolf=f.foes[0];
    Object.assign(f.hero,{x:wolf.x+55,y:wolf.y});
    targetGrove(f,'wolf');
    return f;
  };
  const leaf=setup();
  assert.ok(useGrove(leaf,'leaf',undefined,undefined,{pending:true}));
  settleGroveCast(leaf,leaf.hero.action,leaf.hero.spirit);
  for(let i=0;i<50;i++)stepGroveFight(leaf,dt);
  assert.ok(leaf.masteryProofs.has('leaf'));
  assert.ok(leaf.foes[0].hp<25);
  const ward=setup();
  assert.ok(useGrove(ward,'ward'));
  for(let i=0;i<95;i++)stepGroveFight(ward,dt);
  assert.ok(ward.masteryProofs.has('ward'));
  const dash=setup();
  for(let i=0;i<110&&!dash.masteryProofs.has('dash');i++){
    const wind=dash.foes[0].wind;
    if(wind&&wind.ends-dash.time<.12)useGrove(dash,'dash',{x:0,y:1});
    stepGroveFight(dash,dt);
  }
  assert.ok(dash.masteryProofs.has('dash'));
  const id=t.act('groveEnter',{practice:true}).state.groveBattle.id;
  const snapshot=character(t.get());
  const result=t.act('groveFinish',{id,outcome:'victory',enemies:foes,proofs:[...leaf.masteryProofs,...ward.masteryProofs,...dash.masteryProofs]});
  assert.match(result.message,/Nhập môn/);
  assert.deepEqual(character(t.reload()),snapshot);
  assert.equal(t.act('groveFinish',{id,outcome:'victory',enemies:foes,proofs:['ward']},tomorrow).message,'');
  t.act('groveLeave',{id});
  const repeat=t.act('groveEnter',{practice:true}).state.groveBattle.id;
  t.act('groveFinish',{id:repeat,outcome:'victory',enemies:foes,proofs:['leaf','ward','dash']});
  assert.equal(masteryOf(t.reload(),'ward').count,1);
  const f=createGroveFight(groveStats(t.get()));
  assert.ok(useGrove(f,'ward'));assert.ok(useGrove(f,'dash'));
  assert.ok(Math.abs(f.hero.status.ward-(groveSkills.ward.duration+.12))<1e-8);
  assert.ok(Math.abs(f.hero.cooldown.dash-(duelDodge.cooldown-.10))<1e-8);
});
