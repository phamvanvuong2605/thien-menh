import test from 'node:test';
import assert from 'node:assert/strict';
import {character} from '../game/character.js';
import {apply,fresh} from '../game/engine.js';
import {foundationOf,realmProgress,readyFoundation} from '../game/realms.js';

const start=new Date(2026,10,28,11);
function traveler(){
  let s=apply(fresh(),{type:'create',name:'Mộc An',avatar:'Thanh Vân'},start).state;
  let n=0;
  return {
    get save(){return s;},
    apply(action,at=start){const r=apply(s,action,at,()=>String(++n));s=r.state;return r;},
    goal(difficulty=1,field='Học tập',at=start){
      const r=this.apply({type:'add',data:{title:'Việc đã làm',field,period:'once',priority:'Vừa',difficulty}},at);
      this.apply({type:'complete',id:r.state.tasks.at(-1).id},at);
    }
  };
}
test('căn cơ chỉ dùng mục tiêu đã ghi và phút tập trung, độc lập với linh lực và EXP quái',()=>{
  const t=traveler();
  for(let i=0;i<4;i++)t.goal(1,'Tinh thần');
  const base=foundationOf({...t.save,seconds:1200});
  assert.deepEqual(base,{tuvi:152,goals:4,minutes:20,goalXp:100,composureBonus:12});
  const fought={...t.save,seconds:1200,spent:1000,grants:{
    ...t.save.grants,'grove:wolf':{type:'grove',xp:35,stone:11,spirit:0}
  }};
  assert.deepEqual(foundationOf(fought),base);
  assert.ok(readyFoundation(base));
  assert.equal(realmProgress(t.save).name,'Phàm Nhân');
  assert.equal(realmProgress(t.save).eligible,false);
  assert.equal(character({...t.save,realm:{id:'qi'}}).hp,character(t.save).hp+4);
});
test('căn cơ hỗ trợ lộ trình chỉ tập trung, chỉ mục tiêu và kết hợp',()=>{
  assert.equal(readyFoundation({tuvi:146,goals:0,minutes:73}),true);
  assert.equal(readyFoundation({tuvi:150,goals:6,minutes:0}),true);
  assert.equal(readyFoundation({tuvi:155,goals:2,minutes:30}),true);
  assert.equal(readyFoundation({tuvi:200,goals:1,minutes:20}),false);
});

test('đọc bản lưu chưa có cảnh giới và từ chối mốc nhập đạo hỏng',async()=>{
  const {decode}=await import('../game/storage.js');
  const {realmSheet}=await import('../ui/realms.js');
  const t=traveler(),legacy=decode(JSON.stringify(t.save));
  assert.equal(realmProgress(legacy).id,'mortal');
  assert.match(realmSheet(legacy),/0 \/ 145/);
  assert.match(realmSheet(legacy),/0 \/ 70 phút/);
  assert.throws(()=>decode(JSON.stringify({...legacy,realm:{id:'qi',insight:'unknown'}})),/không hợp lệ/);
});

test('đột phá chủ động, không chiến đấu, giữ thành tựu và chỉ ghi một lần',async()=>{
  const {decode}=await import('../game/storage.js');
  const {views}=await import('../ui/views.js');
  const {realmRite}=await import('../ui/realms.js');
  const t=traveler();
  assert.throws(()=>t.apply({type:'realmBreakthrough',insight:'knowledge'}),/chưa đủ/);
  for(let i=0;i<4;i++)t.goal(2);
  assert.match(realmRite(t.save),/Chủ động đột phá/);
  assert.throws(()=>t.apply({type:'realmBreakthrough',insight:'oops'}),/Chọn/);
  const before=t.save,c=character(before);
  t.apply({type:'realmBreakthrough',insight:'knowledge'});
  const ready=decode(JSON.stringify(t.save));
  assert.equal(ready.realm.insight,'knowledge');
  assert.equal(realmProgress(ready).stage,'Sơ kỳ');
  assert.equal(character(ready).spirit,c.spirit);
  assert.equal(character(ready).hp,c.hp+4);
  assert.equal(character(ready).defense,c.defense+1);
  assert.deepEqual(ready.tasks,before.tasks);
  assert.deepEqual(ready.grants,before.grants);
  assert.equal(t.apply({type:'realmBreakthrough',insight:'harmony'}).message,'');
  assert.match(views.home(ready),/Luyện Khí · Sơ kỳ/);
  assert.match(views.tasks(ready,'journal'),/Đã nhập Luyện Khí/);
  assert.match(realmRite(ready),/Ghi dấu mạch/);
  const first=t.apply({type:'realmTrace'});
  assert.ok(first.state.realm.traceAt);
  assert.equal(t.apply({type:'realmTrace'}).state,first.state);
  assert.match(realmRite(decode(JSON.stringify(first.state))),/Tĩnh tu dẫn khí/);
});

test('nhịp nghi thức tăng sáng, hiện danh xưng rồi tắt và diễn ra trên nền đi được',async()=>{
  const {riteFade,ritualDuration,ritualSpot,riteTitle}=await import('../ui/world/realm-effects.js');
  const {walkable}=await import('../ui/world/movement.js');
  assert.equal(walkable(ritualSpot),true);
  assert.equal(riteFade(0),0);
  assert.ok(riteFade(2.4)>.8);
  assert.equal(riteTitle(2,'Luyện Khí'), 'Linh khí hội tụ');
  assert.equal(riteTitle(4.3,'Luyện Khí'), 'Luyện Khí');
  assert.equal(riteFade(ritualDuration),0);
});

function simulatePlan({goals,difficulty,minutes}){
  const t=traveler();
  for(let day=1;day<=14;day++){
    const date=new Date(+start+(day-1)*86400000);
    for(let i=0;i<goals;i++)t.goal(difficulty,'Học tập',date);
    t.apply({type:'focusStart',minutes,client:'sim-tab'},date);
    for(let i=1;i<=minutes;i++)t.apply({type:'tick',id:t.save.timer.id,client:'sim-tab'},new Date(+date+60000*i));
    t.apply({type:'focusConfirm',id:t.save.timer.id,client:'sim-tab'},new Date(+date+60000*minutes+1000));
    const p=realmProgress(t.save);
    if(p.eligible)return {day,tuvi:p.foundation.tuvi,level:character(t.save).level,minutes:p.foundation.minutes,spirit:character(t.save).spirit};
  }
  return null;
}

test('mô phỏng ba thói quen và tính tài nguyên từ giao dịch thật',()=>{
  const results=[
    simulatePlan({goals:1,difficulty:0,minutes:5}),
    simulatePlan({goals:1,difficulty:1,minutes:10}),
    simulatePlan({goals:2,difficulty:2,minutes:20})
  ];
  assert.deepEqual(results.map(r=>r.day),[8,4,2]);
  assert.deepEqual(results.map(r=>r.tuvi),[160,180,280]);
  assert.deepEqual(results.map(r=>r.minutes),[40,40,40]);
  assert.deepEqual(results.map(r=>r.level),[2,2,4]);
  assert.deepEqual(results.map(r=>r.spirit),[56,40,48]);
});
test('bản cũ đi đường chỉ tập trung, Dấu mạch mở Hàn Băng mà không hạ cảnh giới khi tiêu linh lực',async()=>{
  const {decode}=await import('../game/storage.js');
  const initial=traveler().save;
  const older=decode(JSON.stringify({...initial,seconds:73*60,spent:240}));
  assert.ok(realmProgress(older).eligible);
  const result=apply(older,{type:'realmBreakthrough',insight:'harmony'},start).state;
  assert.equal(result.seconds,older.seconds);
  assert.equal(result.spent,older.spent);
  assert.equal(realmProgress(result).stage,'Sơ kỳ');
  assert.throws(()=>apply(result,{type:'martialLearn',id:'frost'},start),/Điều kiện/);
  const found=apply(result,{type:'realmTrace'},start).state;
  const learned=apply(found,{type:'martialLearn',id:'frost'},start).state;
  assert.ok(decode(JSON.stringify(learned)).martial.learned.includes('frost'));
  assert.equal(character(learned).attack,character(older).attack);
});
