import test from 'node:test';
import assert from 'node:assert/strict';
import {createDuel,drainDuelEvents,duelInput,duelPhase,stepDuel} from '../game/grove-duel.js';
import {duelContact,hurtDiscs} from '../game/grove-duel-geometry.js';
import {duelSword} from '../game/content.js';
import {direction,groveTrees,metric,walkableGrove} from '../game/grove-map.js';
import {sandboxDemo,sandboxFight,sandboxSkills} from '../game/grove-sandbox.js';
import {createCombatClock} from '../ui/grove/combat-clock.js';

const dt=1/120;
test('chạy quanh đá và rẽ cho cùng đường đi ở 30, 60, 120 và 144 FPS',()=>{
  const run=fps=>{
    const fight=createDuel('course'),clock=createCombatClock(fight);
    const rock=groveTrees.find(item=>item.id==='right-stone');
    let crossings=0,west=Infinity,east=-Infinity,closest=Infinity,last;
    for(let frame=0;frame<=fps*8;frame++)clock.advance(frame*1000/fps,step=>{
      stepDuel(fight,step,sandboxDemo(fight));
      const {hero,waypoint}=fight;
      closest=Math.min(closest,metric(hero,rock));
      assert.ok(walkableGrove(hero,hero.radius));
      if(last!==waypoint){crossings++;last=waypoint;}
      west=Math.min(west,hero.x);east=Math.max(east,hero.x);
    });
    assert.ok(east>954&&west<830);
    assert.ok(crossings>15);
    assert.ok(closest>=rock.r+fight.hero.radius);
    return [crossings,fight.hero.x,fight.hero.y,fight.hero.gait];
  };
  const reference=run(60);
  for(const fps of [30,120,144])assert.deepEqual(run(fps),reference);
});

test('thân nhận đòn khác đĩa chân và đòn chỉ trúng một lần ở mốc tiếp xúc',()=>{
  const fight=createDuel(),{hero}=fight,[wolf]=fight.foes;
  assert.equal(hero.radius,18);
  assert.equal(hurtDiscs(hero)[0].radius,12);
  assert.equal(hurtDiscs(wolf).length,2);
  const blade={shape:'line',point:{x:600,y:520},face:{x:1,y:0},length:60,radius:9};
  assert.ok(duelContact(blade.point,[blade],{...hero,x:640,y:521}));
  assert.equal(duelContact(blade.point,[blade],{...hero,x:640,y:545}),undefined);
  Object.assign(hero,{x:640,y:545});
  Object.assign(wolf,{x:710,y:545,ready:90});
  assert.ok(duelInput(fight,'strike',{x:1,y:0}));
  const {contact,release}=duelSword[0];
  assert.equal(duelPhase(hero,release*.5),'windup');
  assert.equal(duelPhase(hero,(contact+release)/2),'release');
  while(fight.time+dt<contact)stepDuel(fight,dt);
  assert.equal(wolf.hp,28);
  while(fight.time<contact+.05)stepDuel(fight,dt);
  assert.equal(duelPhase(hero,fight.time),'contact');
  assert.equal(wolf.hp,19);
  while(fight.time<.70)stepDuel(fight,dt);
  const hits=drainDuelEvents(fight).filter(event=>event.kind==='hit');
  assert.equal(hits.length,1);
  assert.ok(hits[0].time>=contact&&hits[0].time<contact+dt);
  assert.equal(hits[0].contact,contact);
});

test('đòn trượt được, nối kiếm và phản công không đẩy đĩa chân vào nhau',()=>{
  const miss=createDuel(),he=miss.hero,foe=miss.foes[0];
  Object.assign(foe,{x:he.x+57,y:he.y,ready:99});
  assert.ok(duelInput(miss,'strike',{x:-1,y:0}));
  for(let i=0;i<48;i++)stepDuel(miss,dt);
  assert.equal(foe.hp,foe.maxHp);
  for(const scenario of ['wolf','wraith','duo']){
    const fight=sandboxFight('new',scenario),rules=sandboxSkills(fight),events=[];
    let min=Infinity,front=false,back=false;
    while(!fight.outcome&&fight.time<14){
      rules.step(fight,dt,sandboxDemo(fight,rules));
      events.push(...rules.drain(fight));
      const bodies=[fight.hero,...fight.foes].filter(body=>body.hp);
      for(let i=0;i<bodies.length;i++)for(let j=i+1;j<bodies.length;j++){
        min=Math.min(min,metric(bodies[i],bodies[j])-bodies[i].radius-bodies[j].radius);
      }
      if(scenario==='duo'&&bodies.length===3){
        const [_,a,b]=bodies;
        const qa=direction(fight.hero,a),qb=direction(fight.hero,b);
        if(metric(a,fight.hero)<158&&metric(b,fight.hero)<158)front||=qa.x*qb.x+qa.y*qb.y<.5;
        back||=!!fight.formation;
      }
    }
    assert.equal(fight.outcome,'victory',scenario);
    assert.ok(min>=.079,scenario+' gap='+min);
    assert.ok(events.some(event=>event.kind==='counter'));
    assert.ok(events.some(event=>event.kind==='defeat'));
    if(scenario==='wolf')assert.ok(events.some(event=>event.pattern==='wolfBite'));
    if(scenario==='wraith')assert.ok(events.some(event=>event.pattern==='wraithSlam'));
    if(scenario==='duo')assert.ok(front&&back);
  }
});

test('Trúc Lâm Yêu đánh nặng, người chơi trúng đòn, ngã và giữ tư thế trên sân',()=>{
  const f=createDuel('fall'),events=[];
  while(!f.outcome&&f.time<12){
    stepDuel(f,dt,sandboxDemo(f));
    events.push(...drainDuelEvents(f));
  }
  assert.equal(f.outcome,'defeat');
  const hurt=events.filter(event=>event.kind==='hurt');
  assert.deepEqual(hurt.map(event=>event.amount),[8,10]);
  assert.ok(hurt.every(event=>event.time>=event.contact-1e-8));
  assert.equal(duelPhase(f.hero,f.time),'fallen');
  const at={x:f.hero.x,y:f.hero.y};
  for(let i=0;i<100;i++)stepDuel(f,dt,{x:1,y:0});
  assert.deepEqual({x:f.hero.x,y:f.hero.y},at);
  assert.equal(duelPhase(f.hero,f.time),'fallen');
});
