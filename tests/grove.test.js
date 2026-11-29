import test from 'node:test';
import assert from 'node:assert/strict';
import {character} from '../game/character.js';
import {groveEnemies,groveSkills} from '../game/content.js';
import {apply,fresh} from '../game/engine.js';
import {canUseGrove,createGroveFight,stepGroveFight,takeGroveEvents,targetGrove,useGrove} from '../game/grove.js';
import {direction,groveTrees,metric,stepGrove,walkableGrove} from '../game/grove-map.js';
import {PRE_GROVE_BACKUP,read,write} from '../game/storage.js';
import {views} from '../ui/views.js';
import {applyStatus,statusTime} from '../game/grove-status.js';

const date=new Date(2026,10,27,11);
const task={title:'Đọc 10 trang sách',field:'Học tập',period:'daily',priority:'Vừa',difficulty:1};
function player(){
  let serial=0,state=fresh();
  const data=new Map(),storage={getItem:k=>data.get(k)??null,setItem:(k,v)=>data.set(k,v)};
  const save=(type,data={})=>{
    const result=apply(state,{type,...data},date,()=>String(++serial));
    if(state!==result.state)write(storage,result.state);
    state=result.state;
    return result;
  };
  save('create',{name:'Lan',avatar:'Thanh Vân'});
  save('add',{data:task});
  save('complete',{id:state.tasks[0].id});
  return {save,storage,get:()=>state,reload:()=>{state=read(storage);return state;}};
}
const stats={hp:26,attack:11,defense:2,speed:6,spirit:5};
function ticks(f,seconds,heading={x:0,y:0}){
  for(let i=0;i<Math.round(seconds*60);i++)stepGroveFight(f,1/60,heading);
}
test('mở rừng từ bản đồ chỉ khi có kiếm, giữ ngoại hình và dữ liệu khi rời hoặc tải lại',()=>{
  const p=player();
  assert.match(views.map(p.get()),/data-action="grove-enter"[^>]*disabled/);
  assert.throws(()=>p.save('groveEnter'),/trang bị kiếm/);
  p.save('equip',{id:'sword'});
  assert.doesNotMatch(views.map(p.get()),/data-action="grove-enter"[^>]*disabled/);
  p.save('encounter',{i:0});
  assert.throws(()=>p.save('groveEnter'),/ải theo lượt/);
  p.save('turn',{move:'retreat'});
  const before=p.get();
  p.save('groveEnter');
  assert.deepEqual(JSON.parse(p.storage.getItem(PRE_GROVE_BACKUP)),before);
  const {id}=p.get().groveBattle;
  assert.match(views.grove(p.get()),/data-grove-skill="gale"/);
  p.save('groveSpend',{id});
  p.save('groveDefeat',{id,enemy:'wolf'});
  const saved=p.reload();
  assert.equal(saved.groveBattle.id,id);
  assert.equal(saved.grants['grove:wolf'].xp,35);
  assert.equal(saved.spent,5);
  assert.equal(saved.tasks[0].title,task.title);
  assert.equal(saved.profile.avatar,'Thanh Vân');
  assert.equal(saved.equipped.weapon,'sword');
  assert.equal(p.save('groveDefeat',{id,enemy:'wolf'}).state,saved);
  p.save('groveLeave',{id});
  assert.equal(p.reload().groveBattle,undefined);
  p.save('groveEnter');
  assert.notEqual(p.get().groveBattle.id,id);
  assert.deepEqual(JSON.parse(p.storage.getItem(PRE_GROVE_BACKUP)),before);
  assert.equal(p.save('groveDefeat',{id,enemy:'wraith'}).state.grants['grove:wraith'],undefined);
});
test('kiếm kích có nhịp và tầm, kiếm khí tốn linh lực và trúng sau thời gian bay',()=>{
  const f=createGroveFight(stats);
  const wolf=f.foes[0];
  f.foes[1].hp=0;
  wolf.x=f.hero.x+235;wolf.y=f.hero.y;wolf.ready=100;
  targetGrove(f,'wolf');
  assert.ok(useGrove(f,'strike'));
  assert.equal(useGrove(f,'strike'),false);
  ticks(f,.22);
  assert.equal(wolf.hp,wolf.maxHp);
  assert.equal(f.hero.spirit,5);
  ticks(f,.50);
  assert.ok(useGrove(f,'gale'));
  assert.equal(f.hero.spirit,3);
  ticks(f,.25);
  assert.equal(wolf.hp,wolf.maxHp);
  assert.ok(f.projectiles[0].x>f.hero.x);
  ticks(f,.40);
  assert.equal(wolf.hp,wolf.maxHp-15);
  assert.equal(useGrove(f,'gale'),false);
  wolf.x=f.hero.x+80;
  assert.ok(useGrove(f,'strike'));
  ticks(f,.20);
  assert.equal(wolf.hp,wolf.maxHp-24);
});
test('trụ trong vùng báo đòn chịu sát thương, hộ thể giảm đòn và bộ pháp né được',()=>{
  const run=skill=>{
    const f=createGroveFight(stats);
    f.foes[0].hp=0;
    const enemy=f.foes[1];
    enemy.x=f.hero.x+100;enemy.y=f.hero.y;
    ticks(f,.1);
    assert.ok(enemy.wind);
    while(f.time<enemy.wind.ends-.12)ticks(f,1/60);
    if(skill)assert.ok(useGrove(f,skill,{x:0,y:1}));
    ticks(f,.27);
    return f;
  };
  assert.equal(run('').hero.hp,20);
  assert.equal(run('ward').hero.hp,23);
  assert.equal(run('dash').hero.hp,26);
});
test('bộ pháp, đi thường và đạn không vượt mép rừng hoặc xuyên đá',()=>{
  const f=createGroveFight(stats);
  const stone=groveTrees.find(value=>value.id==='left-stone');
  const from={x:stone.x+94,y:stone.y};
  Object.assign(f.hero,from);
  assert.ok(walkableGrove(from));
  assert.ok(useGrove(f,'dash',{x:-1,y:0}));
  ticks(f,.25);
  assert.ok(f.hero.x>stone.x+stone.r&&f.hero.x<from.x);
  const start={x:645,y:689};
  const stop=stepGrove(start,{x:0,y:1},500);
  assert.ok(stop.y<745&&walkableGrove(stop));
  const distant=f.foes[0];
  f.foes[1].hp=0;
  distant.x=stone.x-54;distant.y=stone.y;distant.ready=100;
  Object.assign(f.hero,from);
  targetGrove(f,'wolf');
  assert.ok(useGrove(f,'gale'));
  ticks(f,.7);
  assert.equal(distant.hp,distant.maxHp);
  assert.deepEqual(f.projectiles,[]);
});
test('cấp 1 từ mục tiêu thực tế, dùng né và kiếm khí để hạ cả hai quái rồi giữ tiến trình',()=>{
  const p=player();
  p.save('equip',{id:'sword'});
  assert.equal(character(p.get()).level,1);
  p.save('groveEnter');
  const {id}=p.get().groveBattle;
  const f=createGroveFight(character(p.get()));
  f.auto=true;
  targetGrove(f,'wolf');
  const defeated=[];
  for(let i=0;i<1800&&!f.outcome;i++){
    const wind=f.foes.find(foe=>foe.wind&&foe.wind.ends-f.time<.15);
    if(wind){
      if(canUseGrove(f,'dash'))useGrove(f,'dash',{x:0,y:1});
      else useGrove(f,'ward');
    }
    const target=f.foes.find(foe=>foe.id===f.target&&foe.hp);
    if(target&&metric(f.hero,target)<280&&canUseGrove(f,'gale')){
      p.save('groveSpend',{id});
      useGrove(f,'gale',direction(f.hero,target));
    }
    ticks(f,1/60);
    for(const event of takeGroveEvents(f))if(event.kind==='defeat'){
      p.save('groveDefeat',{id,enemy:event.id});
      defeated.push(event.id);
    }
  }
  assert.equal(f.outcome,'victory');
  assert.deepEqual(defeated,['wolf','wraith']);
  p.save('groveLeave',{id});
  const after=p.reload();
  assert.equal(character(after).level,2);
  assert.equal(character(after).xp,25+groveEnemies.wolf.xp+groveEnemies.wraith.xp);
  assert.equal(after.equipped.weapon,'sword');
  p.save('groveEnter');
  const replay=p.get();
  assert.equal(p.save('groveDefeat',{id:replay.groveBattle.id,enemy:'wraith'}).state,replay);
});

test('liên kích đổi thời điểm trúng, giữ nhịp đệm và bị hủy khi né',async()=>{
  const {nextGroveStrike,queueGroveStrike}=await import('../game/grove.js');
  const f=createGroveFight(stats),wolf=f.foes[0];
  f.foes[1].hp=0;
  wolf.x=f.hero.x+83;wolf.y=f.hero.y;wolf.ready=100;
  targetGrove(f,'wolf');
  assert.ok(useGrove(f,'strike'));
  ticks(f,.12);
  assert.equal(wolf.hp,wolf.maxHp);
  assert.equal(queueGroveStrike(f),false);
  ticks(f,.20);
  assert.equal(wolf.hp,wolf.maxHp-9);
  assert.ok(queueGroveStrike(f));
  ticks(f,.16);
  assert.equal(f.hero.action.index,1);
  assert.equal(wolf.hp,wolf.maxHp-9);
  ticks(f,.22);
  assert.equal(wolf.hp,wolf.maxHp-20);
  ticks(f,.28);
  assert.ok(useGrove(f,'strike'));
  assert.equal(f.hero.action.index,2);
  assert.ok(useGrove(f,'dash',{x:1,y:0}));
  ticks(f,.40);
  assert.equal(wolf.hp,wolf.maxHp-20);
  assert.equal(nextGroveStrike(f),0);
});

test('Lạc Diệp Trảm quét hai đối thủ phía trước và trừ đúng linh lực',()=>{
  const f=createGroveFight(stats);
  const [wolf,wraith]=f.foes;
  Object.assign(wolf,{x:f.hero.x+99,y:f.hero.y+18,ready:100});
  Object.assign(wraith,{x:f.hero.x+88,y:f.hero.y-42,ready:100});
  targetGrove(f,'wolf');
  assert.ok(useGrove(f,'leaf'));
  ticks(f,.25);
  assert.equal(wolf.hp,wolf.maxHp);
  ticks(f,.04);
  assert.equal(wolf.hp,wolf.maxHp-13);
  assert.equal(wraith.hp,wraith.maxHp-11);
  assert.equal(f.hero.spirit,3);
  assert.equal(useGrove(f,'leaf'),false);
});

test('Thiên Lôi Quyết đánh vào vị trí khóa trước và cắt đòn đang chuẩn bị',()=>{
  const f=createGroveFight(stats);
  const [wolf,wraith]=f.foes;
  Object.assign(wolf,{x:f.hero.x-100,y:f.hero.y,ready:100});
  Object.assign(wraith,{x:f.hero.x+98,y:f.hero.y});
  ticks(f,.05);
  assert.ok(wraith.wind);
  const point={x:wraith.x,y:wraith.y};
  assert.equal(useGrove(f,'thunder',undefined,{x:5,y:0}),false);
  assert.equal(f.hero.spirit,5);
  assert.ok(useGrove(f,'thunder',undefined,point));
  targetGrove(f,'wolf');
  ticks(f,.42);
  assert.ok(wraith.wind);
  ticks(f,.05);
  assert.equal(wraith.hp,wraith.maxHp-12);
  assert.equal(wraith.wind,null);
  assert.ok(statusTime(wraith,'stun',f.time)>0);
  assert.equal(wolf.hp,wolf.maxHp);
  ticks(f,.8);
  assert.equal(f.hero.hp,26);
  assert.equal(f.hero.spirit,2);
});


test('Hàn Băng Quyết làm chậm bước chạy, không cộng chồng và hết hiệu lực đúng lúc',()=>{
  const f=createGroveFight(stats);
  const wolf=f.foes[0];
  Object.assign(wolf,{x:620,y:493,ready:5});
  const other=f.foes[1];
  Object.assign(other,{x:760,y:380,ready:5});
  assert.ok(useGrove(f,'frost',undefined,wolf));
  ticks(f,.39);
  assert.equal(wolf.hp,wolf.maxHp-10);
  assert.equal(other.hp,other.maxHp);
  assert.equal(f.hero.spirit,3);
  const previous=statusTime(wolf,'slow',f.time);
  applyStatus(wolf,'slow',f.time,.1);
  assert.equal(statusTime(wolf,'slow',f.time),previous);
  applyStatus(wolf,'slow',f.time,3.1);
  wolf.ready=0;
  const start={x:wolf.x,y:wolf.y};
  ticks(f,.2);
  assert.ok(metric(start,wolf)<groveEnemies.wolf.speed*.2*.55);
  assert.ok(metric(start,wolf)>10);
  wolf.ready=6;
  ticks(f,3.15);
  assert.equal(statusTime(wolf,'slow',f.time),0);
  assert.equal(wolf.status.slow,undefined);
});

test('Võ học mở theo điều kiện, lưu kỹ năng vào ô và hoán đổi qua bản lưu cũ',()=>{
  const p=player();
  assert.equal(p.reload().martial,undefined);
  assert.throws(()=>p.save('martialLearn',{id:'leaf'}),/Điều kiện/);
  assert.throws(()=>p.save('martialSlot',{slot:4,id:'leaf'}),/chưa hợp lệ/);
  p.save('equip',{id:'sword'});
  p.save('groveEnter');
  const {id}=p.get().groveBattle;
  assert.throws(()=>p.save('groveSpend',{id,skill:'leaf'}),/Chưa lĩnh ngộ/);
  p.save('groveDefeat',{id,enemy:'wolf'});
  p.save('groveDefeat',{id,enemy:'wraith'});
  p.save('groveLeave',{id});
  p.save('martialLearn',{id:'leaf'});
  p.save('martialLearn',{id:'thunder'});
  p.save('martialSlot',{slot:4,id:'leaf'});
  p.save('martialSlot',{slot:1,id:'thunder'});
  assert.throws(()=>p.save('martialSlot',{slot:3,id:'leaf'}),/chưa hợp lệ/);
  p.save('martialSlot',{slot:4,id:'thunder'});
  const out=p.reload();
  assert.deepEqual(out.martial.slots,['strike','leaf','ward','dash','thunder','','']);
  assert.match(views.grove(out),/data-grove-skill="thunder"/);
  assert.doesNotMatch(views.grove(out),/data-grove-skill="gale"/);
  assert.match(views.martial(out),/Ba khoản ghi nhận/);
  assert.equal(out.grants['grove:wolf'].stone,11);
});

test('tự chiến chỉ chọn chiêu được phép và bảo toàn ngưỡng linh lực',async()=>{
  const {planGroveSkill}=await import('../game/grove-auto.js');
  const f=createGroveFight(stats),wolf=f.foes[0];
  Object.assign(wolf,{x:f.hero.x+72,y:f.hero.y,ready:100});
  f.auto=true;
  targetGrove(f,'wolf');
  const ready=id=>canUseGrove(f,id);
  assert.equal(planGroveSkill(f,{mode:'normal',allowed:['gale']},ready),'');
  assert.equal(planGroveSkill(f,{mode:'allowed',allowed:[]},ready),'');
  assert.equal(planGroveSkill(f,{mode:'allowed',allowed:['gale']},ready),'gale');
  assert.equal(planGroveSkill(f,{mode:'reserve',allowed:['gale']},ready),'');
  wolf.wind={shape:'circle',radius:42,point:{x:f.hero.x,y:f.hero.y},ends:f.time+.1};
  assert.equal(planGroveSkill(f,{mode:'defense',allowed:['gale','ward']},ready),'ward');
  f.auto=false;
  assert.equal(planGroveSkill(f,{mode:'defense',allowed:['ward']},ready),'');
});

test('đòn quái có thể hạ người chơi và đóng trận mà không phát thêm phần thưởng',()=>{
  const f=createGroveFight(stats);
  f.hero.hp=1;
  f.foes[0].hp=0;
  const wraith=f.foes[1];
  Object.assign(wraith,{x:f.hero.x+95,y:f.hero.y});
  ticks(f,1.00);
  assert.equal(f.outcome,'defeat');
  assert.equal(f.hero.hp,0);
  const effects=takeGroveEvents(f);
  assert.ok(effects.some(event=>event.kind==='fallen'));
  assert.ok(!effects.some(event=>event.kind==='defeat'));
  assert.equal(useGrove(f,'strike'),false);
  ticks(f,3);
  assert.deepEqual(takeGroveEvents(f),[]);
});

test('tinh anh và thủ lĩnh dùng cùng bãi, mở lần lượt và ghi trang bị một lần',()=>{
  const p=player();
  p.save('equip',{id:'sword'});
  assert.throws(()=>p.save('groveEnter',{kind:'elite'}),/thử thách trước/);
  p.save('groveEnter');
  let {id}=p.get().groveBattle;
  assert.throws(()=>p.save('groveDefeat',{enemy:'king',id}),/không thuộc/);
  for(const enemy of ['wolf','wraith'])p.save('groveDefeat',{enemy,id});
  p.save('groveLeave',{id});
  p.save('groveEnter',{kind:'elite'});
  assert.deepEqual(createGroveFight(stats,'elite').foes.map(foe=>foe.id),['elite']);
  assert.match(views.grove(p.reload()),/Thanh Lang Tinh Anh/);
  id=p.get().groveBattle.id;
  p.save('groveDefeat',{enemy:'elite',id});
  const once=p.reload();
  assert.equal(once.grants['grove:elite'].loot,'charm');
  assert.equal(p.save('groveDefeat',{enemy:'elite',id}).state,once);
  p.save('groveLeave',{id});
  p.save('groveEnter',{kind:'king'});
  p.save('groveDefeat',{enemy:'king',id:p.get().groveBattle.id});
  assert.equal(p.reload().grants['grove:king'].loot,'armor');
  assert.equal(p.get().tasks.length,1);
});

test('đòn xé rừng và vòng chấn sơn có vùng an toàn, cắt đòn và phản công có ranh giới rõ',async()=>{
  const {inThreat}=await import('../game/grove-threat.js');
  const f=createGroveFight(stats,'king'),king=f.foes[0];
  Object.assign(king,{x:f.hero.x+110,y:f.hero.y});
  ticks(f,.03);
  assert.equal(king.wind.shape,'line');
  assert.ok(inThreat(king.wind,f.hero));
  assert.equal(inThreat(king.wind,{x:f.hero.x,y:f.hero.y+42,radius:f.hero.radius}),false);
  assert.ok(useGrove(f,'thunder',{},king));
  ticks(f,.48);
  assert.equal(king.wind,null);
  assert.equal(takeGroveEvents(f).some(event=>event.kind==='interrupt'),true);
  king.hp=50;king.ready=f.time;king.status={};
  ticks(f,.49);
  assert.equal(king.phase,2);
  assert.equal(king.wind.name,'Vòng Chấn Sơn');
  assert.equal(inThreat(king.wind,{...king,radius:13}),false);
  assert.ok(inThreat(king.wind,f.hero));
  assert.equal(king.wind.interruptible,false);

  const e=createGroveFight(stats,'elite'),elite=e.foes[0];
  Object.assign(elite,{x:e.hero.x+87,y:e.hero.y});
  ticks(e,.56);
  assert.ok(useGrove(e,'dash',{x:0,y:1}));
  ticks(e,.31);
  assert.equal(e.hero.hp,stats.hp);
  assert.ok(e.hero.counter>e.time);
  Object.assign(elite,{x:e.hero.x+66,y:e.hero.y,ready:100});
  const hp=elite.hp;
  assert.ok(useGrove(e,'strike'));
  ticks(e,.18);
  assert.equal(elite.hp,hp-(stats.attack-groveEnemies.elite.defense+4));
  assert.equal(e.hero.counter,0);
});

test('thắng cả hai lượt thách đấu với chỉ số đầu game và đọc báo đòn thủ công',async()=>{
  const {inThreat}=await import('../game/grove-threat.js');
  for(const kind of ['elite','king']){
    const f=createGroveFight({hp:31,attack:14,defense:3,speed:7,spirit:6},kind),foe=f.foes[0];
    const phases=new Set();
    for(let i=0;i<3600&&!f.outcome;i++){
      const to=direction(f.hero,foe),range=metric(f.hero,foe);
      const wind=foe.wind;
      let heading=range>85?to:{x:0,y:0};
      if(wind){
        phases.add(wind.shape);
        heading={x:0,y:0};
        if(wind.ends-f.time<.19&&inThreat(wind,f.hero)){
          heading=wind.shape==='ring'?to:{x:-to.y,y:to.x};
          if(!useGrove(f,'dash',heading))useGrove(f,'ward');
        }
      }else if(!f.hero.dash){
        if(range>124&&range<330&&f.hero.spirit>=2)useGrove(f,'gale');
        else if(range<=88)useGrove(f,'strike');
      }
      stepGroveFight(f,1/60,heading);
    }
    assert.equal(f.outcome,'victory',kind+' '+f.hero.hp+' HP · '+foe.hp+' HP');
    assert.ok(phases.has('line'));
    if(kind==='king')assert.ok(phases.has('ring'));
  }
});

test('dừng tự chiến ở ngưỡng sinh mệnh thấp',()=>{
  const f=createGroveFight(stats);
  f.auto=true;
  f.hero.hp=4;
  ticks(f,.04);
  assert.equal(f.auto,false);
  assert.ok(takeGroveEvents(f).some(event=>event.kind==='auto-low'));
});

test('bước đồng hồ trận cố định qua các tốc độ màn hình và không chạy bù khi chuyển tab',async()=>{
  const {createCombatClock}=await import('../ui/grove/combat-clock.js');
  function run(fps){
    const f=createGroveFight(stats);
    f.foes.forEach(foe=>{foe.ready=100;});
    const clock=createCombatClock(f);
    const step=dt=>stepGroveFight(f,dt,{x:1,y:0});
    for(let i=0;i<=fps;i++)clock.advance(i*1000/fps,step);
    const time=f.time,sample=clock.sample(f.hero);
    assert.ok(sample.x<=f.hero.x&&f.hero.x-sample.x<2);
    clock.advance(4000,step);
    assert.equal(f.time,time);
    return {time,x:f.hero.x};
  }
  const expected=run(60);
  for(const fps of [15,30,90,144]){
    const actual=run(fps);
    assert.ok(Math.abs(actual.time-expected.time)<1e-6);
    assert.ok(Math.abs(actual.x-expected.x)<.001);
  }
});

test('Kiếm kích có cels riêng ở điểm chạm, ngắt bằng lướt sau cửa sổ chạm',async()=>{
  const {heroCombatCel}=await import('../ui/grove/animation.js');
  const {canBufferGrove}=await import('../game/grove.js');
  const f=createGroveFight(stats);
  f.foes.forEach(foe=>{foe.ready=100;});
  assert.ok(useGrove(f,'strike'));
  assert.deepEqual(heroCombatCel(f.hero,f.time,f.outcome),{atlas:'',frame:0});
  ticks(f,.125);
  assert.equal(canUseGrove(f,'dash'),false);
  assert.equal(canBufferGrove(f,'dash'),true);
  assert.deepEqual(heroCombatCel(f.hero,f.time,f.outcome),{atlas:'',frame:1});
  ticks(f,.061);
  assert.deepEqual(heroCombatCel(f.hero,f.time,f.outcome),{atlas:'',frame:2});
  ticks(f,.084);
  assert.deepEqual(heroCombatCel(f.hero,f.time,f.outcome),{atlas:'-follow',frame:0});
  assert.ok(useGrove(f,'dash',{x:0,y:1}));
  assert.equal(f.hero.action,null);
});

test('chiêu trả phí chờ xác nhận, đồng hồ và AI tiếp tục, thất bại trả lại chi phí xem trước',async()=>{
  const {settleGroveCast}=await import('../game/grove.js');
  const f=createGroveFight(stats);
  const aim={x:f.hero.x,y:f.hero.y-105};
  const earliest=f.hero.cooldown.gale;
  assert.ok(useGrove(f,'gale',{},aim,{pending:true}));
  assert.equal(f.hero.face.y,-1);
  const first=f.hero.action;
  ticks(f,.30);
  assert.ok(f.time>=.29);
  assert.equal(f.projectiles.length,0);
  assert.equal(f.hero.action,first);
  settleGroveCast(f,first,null);
  assert.equal(f.hero.spirit,stats.spirit);
  assert.equal(f.hero.cooldown.gale,earliest);
  assert.ok(useGrove(f,'gale',{},aim,{pending:true}));
  const accepted=f.hero.action;
  settleGroveCast(f,accepted,stats.spirit-2);
  ticks(f,.23);
  assert.equal(f.hero.spirit,stats.spirit-2);
  assert.equal(takeGroveEvents(f).filter(event=>event.kind==='cast').length,1);
});

test('gait quái tách khỏi trúng đòn, ưu tiên báo thủ lĩnh cần né',async()=>{
  const {foeCombatCel}=await import('../ui/grove/animation.js');
  for(const kind of ['patrol','elite','king']){
    const f=createGroveFight(stats,kind);
    for(const foe of f.foes){
      assert.deepEqual(foeCombatCel(foe,f.time),['wolf','wraith'].includes(foe.id)?{life:true,frame:0}:{motion:true,frame:0});
      foe.move=true;foe.running=true;
      assert.deepEqual(foeCombatCel(foe,f.time,.7),foe.id==='wraith'?{life:true,frame:2}:{motion:true,frame:1});
      assert.deepEqual(foeCombatCel(foe,f.time,1.7),foe.id==='wraith'?{life:true,frame:3}:{motion:true,frame:2});
      foe.hit=f.time+.2;
      assert.deepEqual(foeCombatCel(foe,f.time),['wolf','wraith'].includes(foe.id)?{life:true,frame:4}:{motion:false,frame:1});
      foe.wind={interruptible:false};
      assert.deepEqual(foeCombatCel(foe,f.time),{motion:false,frame:2});
    }
  }
});

test('hiệu ứng chiến đấu giữ ngân sách và tái dùng ô sạch',async()=>{
  const {createCombatEffects}=await import('../ui/grove/fx-pool.js');
  const pool=createCombatEffects();
  for(let i=0;i<120;i++)pool.add({kind:'hit',id:String(i),amount:i},0);
  assert.equal(pool.active.length,72);
  assert.equal(pool.active[0].id,'48');
  pool.expire(1);
  assert.equal(pool.active.length,0);
  pool.add({kind:'phase',x:1,y:1},1);
  assert.equal(pool.active[0].amount,undefined);
});

test('camera giữ cả khu vực vật lý khi thêm tâm theo dõi đối thủ',async()=>{
  const {combatFocus}=await import('../ui/grove/framing.js');
  const {groveCamera}=await import('../ui/grove/paint.js');
  const f=createGroveFight(stats,'king');
  const foe=f.foes[0];
  Object.assign(foe,{x:f.hero.x+212,y:f.hero.y-37,wind:{shape:'ring'}});
  const focus=combatFocus(f,f.hero);
  assert.ok(focus.x>f.hero.x&&focus.x<foe.x);
  const cam=groveCamera(390,640,focus,0,1,.59);
  assert.ok(cam.left<=0&&cam.top<=0);
  assert.ok(cam.left+f.hero.x*cam.scale>50);
  assert.ok(cam.left+foe.x*cam.scale<390);
});

test('lượt tập cấp 1 có 10 linh lực mượn, không ghi chi phí hay chiến lợi phẩm',async()=>{
  const {grovePractice,groveStats}=await import('../game/grove-ledger.js');
  const p=player();
  const before=p.get();
  assert.equal(before.equipped.weapon,undefined);
  p.save('groveEnter',{practice:true});
  const match=p.reload();
  const {id}=match.groveBattle;
  assert.equal(grovePractice(match),true);
  assert.equal(groveStats(match).spirit,10);
  assert.equal(groveStats(match).attack,character(match).attack+6);
  assert.equal(p.save('groveSpend',{id,skill:'gale'}).state,match);
  assert.equal(p.save('groveDefeat',{id,enemy:'wolf'}).state,match);
  assert.throws(()=>p.save('groveEnter',{practice:true,kind:'king'}),/bãi tuần/);
  p.save('groveLeave',{id});
  const after=p.reload();
  for(const key of ['profile','tasks','grants','spent','equipped','realm'])assert.deepEqual(before[key],after[key]);
  assert.equal(after.groveBattle,undefined);
});

test('hai quái tiếp cận cùng lúc qua các sườn riêng, chân không xuyên bán kính va chạm',()=>{
  const f=createGroveFight({hp:180,attack:10,defense:4,speed:8,spirit:0});
  Object.assign(f.hero,{x:640,y:478});
  Object.assign(f.foes[0],{x:554,y:383});
  Object.assign(f.foes[1],{x:576,y:334});
  for(let i=0;i<340;i++){
    stepGroveFight(f,1/120,{x:0,y:0});
    for(const foe of f.foes)assert.ok(metric(foe,f.hero)>=foe.radius+f.hero.radius-.0001);
    assert.ok(metric(...f.foes)>=f.foes[0].radius+f.foes[1].radius-.0001);
  }
  assert.ok(f.foes.every(foe=>foe.attacks>0));
});

test('đi chéo trên mặt phẳng giữ hướng, trượt dọc mép không đẩy ngược thân khác',()=>{
  const start={x:645,y:539};
  const next=stepGrove(start,{x:.6,y:.8},60,13,[{x:691,y:577,radius:30}]);
  assert.ok(next.x>=start.x&&next.y>=start.y);
  assert.ok(metric(next,{x:691,y:577})>=43);
});

test('Thanh Lang có bốn khung cắn, vồ di chuyển trước khi chạm và cho né ra ngoài dấu',async()=>{
  const {foeCombatCel}=await import('../ui/grove/animation.js');
  const {inThreat}=await import('../game/grove-threat.js');
  function run(turn,avoid=false){
    const f=createGroveFight(stats),[wolf,wraith]=f.foes;
    wraith.hp=0;
    Object.assign(f.hero,{x:640,y:540});
    Object.assign(wolf,{x:640+(turn?104:59),y:540,attacks:turn});
    const start=wolf.x;
    ticks(f,1/60);
    const wind=wolf.wind;
    assert.equal(wind.pattern,turn?'wolfPounce':'wolfBite');
    assert.deepEqual(foeCombatCel(wolf,f.time),{attack:true,frame:turn*4});
    assert.ok(inThreat(wind,f.hero));
    while(f.time<wind.ends-.09)ticks(f,1/60);
    assert.ok(f.time<wind.ends);
    assert.deepEqual(foeCombatCel(wolf,f.time),{attack:true,frame:turn*4+1});
    assert.equal(f.hero.hp,stats.hp);
    assert.equal(takeGroveEvents(f).some(event=>event.kind==='enemy-contact'),false);
    if(turn)assert.ok(wolf.x<start-16);
    if(avoid){
      f.hero.y+=33;
      assert.equal(inThreat(wind,f.hero),false);
    }
    while(f.time<wind.ends)ticks(f,1/60);
    assert.equal(f.hero.hp,stats.hp-(avoid?0:4+turn));
    assert.deepEqual(foeCombatCel(wolf,f.time),{attack:true,frame:turn*4+2});
    ticks(f,.14);
    assert.deepEqual(foeCombatCel(wolf,f.time),{attack:true,frame:turn*4+3});
    assert.equal(takeGroveEvents(f).filter(event=>event.kind==='enemy-contact').length,1);
  }
  run(0);run(1);run(1,true);
});

test('bốn đối thủ có đúng tầng sát thương cấp 3 và từng phần liên kích chỉ chạm một lần',async()=>{
  const {groveAttackPatterns}=await import('../game/content.js');
  const {inThreat}=await import('../game/grove-threat.js');
  const attacks={
    wolf:{wolfBite:[2],wolfPounce:[3]},
    wraith:{wraithSweep:[4],wraithSlam:[6]},
    elite:{elitePounce:[7],eliteBite:[6],eliteDouble:[5,8]},
    king:{kingPounce:[9],kingCharge:[8],kingDouble:[6,8],kingRing:[12]}
  };
  for(const [id,patterns] of Object.entries(attacks)){
    const data=groveEnemies[id];
    for(const [key,expected] of Object.entries(patterns)){
      const f=createGroveFight({hp:36,attack:17,defense:4,speed:8,spirit:0},['elite','king'].includes(id)?id:'patrol');
      const foe=f.foes.find(unit=>unit.id===id);
      f.foes=f.foes.filter(unit=>unit===foe);
      const phaseTwo=key==='kingRing';
      const pattern=groveAttackPatterns[key];
      Object.assign(f.hero,{x:640,y:540});
      Object.assign(foe,{x:640+Math.min(pattern.reach-2,108),y:540,phase:phaseTwo?2:1,
        attacks:(phaseTwo?data.phaseTwo:data.patterns).indexOf(key)});
      ticks(f,1/60);
      const wind=foe.wind;
      assert.equal(wind?.pattern,key);
      assert.ok(inThreat(wind,f.hero),key);
      const impacts=[];
      let hit=0;
      for(let step=0;step<Math.ceil((pattern.marks.at(-1)+.22)*60);step++){
        ticks(f,1/60);
        for(const event of takeGroveEvents(f)){
          if(event.kind==='hurt')hit+=event.amount;
          if(event.kind==='enemy-contact')impacts.push([event.part,Math.max(0,f.time-wind.start)]);
        }
      }
      assert.equal(hit,expected.reduce((sum,n)=>sum+n,0),key);
      assert.equal(f.hero.hp,36-hit,key);
      assert.equal(impacts.length,expected.length,key);
      assert.deepEqual(impacts.map(([part])=>part),expected.map((_,index)=>index));
      assert.ok(impacts.every(([part,t])=>t>=pattern.marks[part]-1e-6&&t<=pattern.marks[part]+1/60+.0001),key);
      assert.ok(foe.ready>=wind.end+wind.cooldown-.001,key);
    }
  }
});

test('Tinh Anh nhảy lùi sau vồ; Vương đổi thế, đổi chuỗi và kháng choáng theo cấu hình',async()=>{
  const {foeCombatCel}=await import('../ui/grove/animation.js');
  const f=createGroveFight(stats,'elite'),elite=f.foes[0];
  Object.assign(f.hero,{x:640,y:540});
  Object.assign(elite,{x:746,y:540});
  ticks(f,.05);
  const wind=elite.wind;
  while(f.time<wind.end+.01)ticks(f,1/60);
  const before=metric(elite,f.hero);
  ticks(f,.15);
  assert.ok(metric(elite,f.hero)>before+10);
  assert.ok(elite.exposed>f.time);
  assert.deepEqual(foeCombatCel(elite,f.time),{attack:true,frame:7});

  const g=createGroveFight(stats,'king'),king=g.foes[0];
  Object.assign(g.hero,{x:640,y:540});
  Object.assign(king,{x:745,y:540,hp:68});
  ticks(g,1/60);
  assert.equal(king.phase,2);
  assert.deepEqual(foeCombatCel(king,g.time),{attack:true,frame:12});
  ticks(g,.46);
  assert.equal(king.wind.pattern,'kingRing');
  assert.ok(useGrove(g,'thunder',undefined,king));
  ticks(g,.50);
  assert.equal(king.wind.pattern,'kingRing');
  assert.equal(statusTime(king,'stun',g.time),0);

  const h=createGroveFight(stats,'king'),ordinary=h.foes[0];
  Object.assign(ordinary,{x:h.hero.x+108,y:h.hero.y});
  ticks(h,.04);
  assert.equal(ordinary.wind.pattern,'kingCharge');
  assert.ok(useGrove(h,'thunder',undefined,ordinary));
  ticks(h,.45);
  assert.equal(ordinary.wind,null);
  assert.ok(Math.abs(statusTime(ordinary,'stun',h.time)-groveSkills.thunder.stun*groveEnemies.king.stunScale)<.03);
});

test('cấp 1 qua cả lượt tuần với Mộc Kiếm và 0 linh lực bằng tay hoặc tự chiến',()=>{
  for(const auto of [false,true]){
    const p=player();
    p.save('equip',{id:'sword'});
    const c=character({...p.get(),spent:character(p.get()).spirit});
    assert.equal(c.level,1);
    const f=createGroveFight(c);
    f.auto=auto;
    for(let i=0;i<60*25&&!f.outcome;i++){
      const target=f.foes.find(foe=>foe.hp>0);
      let heading={x:0,y:0};
      if(!auto){
        const to=direction(f.hero,target),range=metric(f.hero,target);
        heading=range>88?to:heading;
        if(range<=88)useGrove(f,'strike');
        if(target.wind&&target.wind.ends-f.time<.14)useGrove(f,'dash',{x:-to.y,y:to.x});
      }
      stepGroveFight(f,1/60,heading);
    }
    assert.equal(f.outcome,'victory',auto?'tự chiến':'thủ công');
    assert.equal(f.hero.spirit,0);
    assert.ok(f.hero.hp>0);
  }
});

test('thủ thế chặn phần lớn đòn trực diện, đánh sau lưng và đánh lúc hở thế xuyên thủ thế',()=>{
  function strike(behind,exposed){
    const f=createGroveFight({hp:36,attack:17,defense:4,speed:8,spirit:0},'king'),king=f.foes[0];
    Object.assign(king,{x:640,y:540,face:{x:-1,y:0},ready:50,opens:0,exposed:exposed?2:0});
    Object.assign(f.hero,{x:640+(behind?72:-72),y:540});
    assert.ok(useGrove(f,'strike'));
    ticks(f,.18);
    return takeGroveEvents(f).find(event=>event.kind==='hit');
  }
  assert.equal(strike(false,false).amount,2);
  assert.equal(strike(false,false).guarded,true);
  assert.equal(strike(true,false).amount,11);
  assert.equal(strike(false,true).amount,13);
});

test('đường lao chấm dứt trước đá theo bán kính của thủ lĩnh',async()=>{
  const {preparePattern,inThreat}=await import('../game/grove-threat.js');
  const boulder=groveTrees.find(tree=>tree.id==='right-stone');
  const f=createGroveFight(stats,'king'),king=f.foes[0];
  Object.assign(king,{x:boulder.x-123,y:boulder.y});
  const hero={x:boulder.x+49,y:boulder.y,radius:f.hero.radius};
  const wind=preparePattern(king,hero,0,'kingCharge');
  assert.ok(wind.point.x>king.x+45);
  assert.ok(wind.point.x<=boulder.x-boulder.r-king.radius);
  assert.ok(walkableGrove(wind.landing,king.radius));
  assert.equal(inThreat(wind,hero),false);
});
