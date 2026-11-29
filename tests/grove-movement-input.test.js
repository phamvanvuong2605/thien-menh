import test from 'node:test';
import assert from 'node:assert/strict';
import {createSandboxInput} from '../ui/grove/sandbox-input.js';
import {createCombatClock} from '../ui/grove/combat-clock.js';
import {createDuel,stepDuel,duelInput,drainDuelEvents} from '../game/grove-duel.js';
import {metric,walkableGrove} from '../game/grove-map.js';
import {sandboxFight,sandboxSkills,sandboxDemo} from '../game/grove-sandbox.js';
import {movementJournal} from '../ui/grove/sandbox-debug.js';

const dt=1/120,origin={x:650,y:490};
const none={x:0,y:0,run:false};
const position=unit=>({x:unit.x,y:unit.y});

test('gõ từng phím, đổi chéo, nhả một trục và chống lặp sau khi mất focus',()=>{
  const input=createSandboxInput();
  for(const [code,key,x,y] of [['KeyW','w',0,-1],['ArrowLeft','arrowleft',-1,0],['KeyS','s',0,1],['KeyD','d',1,0]]){
    assert.ok(input.keyDown(code,key));
    assert.deepEqual(input.read(origin),{x,y,run:false});
    input.keyUp(code);
    assert.deepEqual(input.read(origin),none);
  }
  input.keyDown('KeyD','d');
  input.keyDown('ArrowRight','arrowright');
  input.keyDown('KeyW','w');
  const diagonal=input.read(origin);
  assert.ok(Math.abs(Math.hypot(diagonal.x,diagonal.y)-1)<1e-9);
  assert.equal(diagonal.x,-diagonal.y);
  input.keyUp('KeyW');
  assert.deepEqual(input.read(origin),{x:1,y:0,run:false});
  input.cancel('iframe-blur');
  assert.equal(input.keyDown('KeyD','d',true),false);
  assert.deepEqual(input.read(origin),none);
  assert.deepEqual(input.state().keys,[]);
  input.keyUp('KeyD');
  assert.ok(input.keyDown('KeyD','d'));
});

test('đổi bàn phím, đích chuột, nút chạm và chạy mẫu hủy lệnh nguồn cũ ngay',()=>{
  const input=createSandboxInput();
  input.point({x:707,y:491});
  input.keyDown('KeyA','a');
  input.keyUp('KeyA');
  assert.equal(input.state().goal,null);
  assert.deepEqual(input.read(origin),none);
  input.keyDown('KeyD','d');
  input.point({x:605,y:490});
  assert.deepEqual(input.state().keys,[]);
  input.press(1,'up');
  input.press(2,'right');
  input.release(1,'lostpointercapture');
  assert.deepEqual(input.read(origin),{x:1,y:0,run:false});
  input.release(2,'pointercancel');
  assert.deepEqual(input.read(origin),none);
  input.auto();
  input.keyDown('KeyS','s');
  assert.equal(input.source,'keyboard');
  input.cancel('outside-stage');
  assert.equal(input.source,'none');
});

test('đích chuột không thể tiến được tự hủy và không chạy lại sau khi đến đích',()=>{
  const input=createSandboxInput();
  input.point({x:600,y:500});
  for(let i=0;i<29;i++)input.afterStep(origin,dt);
  assert.equal(input.source,'none');
  input.point({...origin,x:origin.x+2});
  input.afterStep(origin,dt);
  assert.deepEqual(input.read(origin),none);
  assert.equal(input.state().goal,null);
});

test('giữ 5 giây, dừng trong bước vật lý tiếp theo và khác với hành trình kỹ năng',()=>{
  const fight=createDuel('course',true),input=createSandboxInput();
  input.keyDown('KeyA','a');
  for(let i=0;i<600;i++)stepDuel(fight,dt,input.read(fight.hero));
  assert.equal(input.source,'keyboard');
  input.keyUp('KeyA');
  const stopped=position(fight.hero);
  stepDuel(fight,dt,input.read(fight.hero));
  assert.deepEqual(position(fight.hero),stopped);
  Object.assign(fight.hero,origin);
  input.keyDown('KeyW','w');
  stepDuel(fight,dt,input.read(fight.hero));
  input.keyUp('KeyW');
  const before=position(fight.hero);
  stepDuel(fight,dt,input.read(fight.hero));
  assert.deepEqual(position(fight.hero),before);
  assert.deepEqual(fight.hero.motion.actual,{x:0,y:0});
  assert.ok(duelInput(fight,'dash',{x:1,y:0}));
  stepDuel(fight,dt,input.read(fight.hero));
  assert.equal(fight.hero.motion.kind,'dodge');
  assert.ok(fight.hero.x>before.x);
});

test('dừng tại cùng tọa độ ở nhiều tốc độ vẽ và không chạy bù qua khoảng tab gián đoạn',()=>{
  function run(rate){
    const fight=createDuel('course',true),input=createSandboxInput(),clock=createCombatClock(fight);
    input.keyDown('KeyA','a');
    const step=dt=>stepDuel(fight,dt,input.read(fight.hero));
    for(let i=0;i<=rate*.5;i++)clock.advance(i*1000/rate,step);
    const before=position(fight.hero);
    input.keyUp('KeyA');
    clock.advance(500+1000/rate,step);
    if(!clock.stationary(fight.hero))clock.advance(500+2000/rate,step);
    assert.ok(clock.stationary(fight.hero));
    assert.deepEqual(position(fight.hero),before);
    clock.advance(850,step);
    assert.deepEqual(position(fight.hero),before);
    return before;
  }
  const expected=run(60);
  for(const fps of [30,120,144])assert.deepEqual(run(fps),expected);
});

test('hai quái tuần tra hơn 30 giây, giữ bước chân và giới hạn tần suất đổi hướng',()=>{
  const field=createDuel('patrol',true),history=new Map(field.foes.map(foe=>[foe.id,new Set()]));
  const sum=new Map(field.foes.map(foe=>[foe.id,0]));
  for(let i=0;i<120*34;i++){
    const old=field.foes.map(position);
    stepDuel(field,dt);
    drainDuelEvents(field);
    for(const [n,foe] of field.foes.entries()){
      assert.ok(walkableGrove(foe,foe.radius));
      history.get(foe.id).add(foe.nav.state);
      sum.set(foe.id,sum.get(foe.id)+metric(old[n],foe));
    }
    assert.ok(metric(...field.foes)>=field.foes[0].radius+field.foes[1].radius);
  }
  assert.ok(field.time>30);
  for(const foe of field.foes){
    assert.deepEqual([...history.get(foe.id)].sort(),['idle','patrol']);
    assert.ok(sum.get(foe.id)>300);
    assert.ok(foe.nav.plans<230);
  }
});

test('vào và ra tầm theo ngưỡng riêng, giữ thân cách nhau trong một và hai trận',()=>{
  const probe=createDuel('wolf',true),[wolf]=probe.foes;
  Object.assign(probe.hero,{x:620,y:540});
  Object.assign(wolf,{x:772,y:540,ready:90});
  stepDuel(probe,dt);
  assert.equal(wolf.nav.state,'approach');
  for(let i=0;i<70;i++){
    probe.hero.x=i%2?600:606;
    stepDuel(probe,dt);
    assert.equal(wolf.nav.state,'approach');
  }
  assert.equal(wolf.nav.transitions,1);

  for(const scenario of ['wolf','wraith','duo']){
    const f=sandboxFight('stable',scenario),rules=sandboxSkills(f);
    let counter=false;
    while(!f.outcome&&f.time<12){
      rules.step(f,dt,sandboxDemo(f,rules));
      if(rules.drain(f).some(event=>event.kind==='counter'))counter=true;
      const bodies=[f.hero,...f.foes.filter(foe=>foe.hp)];
      for(let i=0;i<bodies.length;i++)for(let j=i+1;j<bodies.length;j++){
        assert.ok(metric(bodies[i],bodies[j])>=bodies[i].radius+bodies[j].radius);
      }
    }
    assert.equal(f.outcome,'victory');
    assert.ok(counter);
  }
});

test('nhật ký giữ tối đa 640 sự kiện mới nhất theo thứ tự',()=>{
  const journal=movementJournal();
  for(let i=0;i<800;i++)journal.add('input',i,{index:i});
  const entries=journal.export();
  assert.equal(entries.length,640);
  assert.equal(entries[0].details.index,160);
  assert.equal(entries.at(-1).sequence,800);
});
