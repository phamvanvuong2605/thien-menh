import assert from 'node:assert/strict';
import test from 'node:test';
import {duelPolish} from '../game/content.js';
import {sandboxDemo,sandboxFight,sandboxSkills} from '../game/grove-sandbox.js';
import {direction,metric,walkableGrove} from '../game/grove-map.js';
import {duelCel} from '../ui/grove/duel-paint.js';

const dt=1/120;

test('0.3.5h giãn hai đòn từ hai quái mà vẫn giữ cả hai đối thủ gây áp lực',t=>{
  function contacts(version){
    const fight=sandboxFight(version,'duo'),rules=sandboxSkills(fight),events=[];
    Object.assign(fight.hero,{x:765,y:468,hp:180,maxHp:180});
    for(let i=0;i<20/dt;i++){
      rules.step(fight,dt);
      events.push(...rules.drain(fight));
      const bodies=[fight.hero,...fight.foes];
      for(let a=0;a<bodies.length;a++)for(let b=a+1;b<bodies.length;b++){
        assert.ok(metric(bodies[a],bodies[b])>=bodies[a].radius+bodies[b].radius);
      }
    }
    const impacts=events.filter(event=>event.kind==='enemy-contact');
    assert.ok(impacts.filter(event=>event.id==='wolf').length>=6);
    assert.ok(impacts.filter(event=>event.id==='wraith').length>=6);
    return Math.min(...impacts.slice(1).map((event,i)=>event.id===impacts[i].id?Infinity:event.contact-impacts[i].contact));
  }
  const before=contacts('stable'),after=contacts('polished');
  assert.ok(before<.05);
  assert.ok(after>=duelPolish.groupContactGap);
  t.diagnostic('Khe tiếp xúc nhỏ nhất '+Math.round(before*1000)+' → '+Math.round(after*1000)+' ms');
});

test('bước ra khỏi cú quét rồi trở lại trong lúc yêu đang thu thế mới có thưởng phản công',()=>{
  const fight=sandboxFight('polished','wraith'),rules=sandboxSkills(fight),[wraith]=fight.foes;
  Object.assign(fight.hero,{x:683,y:415});
  const events=[];
  while(fight.time<1.75){
    const {hero,time}=fight,distance=metric(hero,wraith);
    let input;
    if(wraith.wind&&time>wraith.action.release-.025&&distance<117)input={x:-1,y:0};
    if(wraith.openUntil>time){
      if(distance>70)input=direction(hero,wraith);
      else rules.act(fight,'strike',direction(hero,wraith));
    }
    rules.step(fight,dt,input);
    events.push(...rules.drain(fight));
  }
  const madeContact=events.find(event=>event.kind==='enemy-contact');
  const opening=events.find(event=>event.kind==='opening');
  const counter=events.find(event=>event.kind==='counter');
  assert.equal(madeContact.hit,false);
  assert.equal(opening.time,madeContact.time);
  assert.ok(counter.time<opening.until);
  assert.equal(counter.id,'wraith');
  assert.equal(counter.amount,2);
  assert.equal(wraith.openUntil,0);
  assert.equal(fight.hero.hp,26);
  assert.equal(events.find(event=>event.kind==='hit').amount,9);
});

test('thắng ba trận mẫu, chạy trọn vòng đá và giữ nguyên va chạm ở 0.3.5h',()=>{
  for(const scenario of ['wolf','wraith','duo','course']){
    const f=sandboxFight('polished',scenario),rules=sandboxSkills(f),events=[],waypoints=new Set();
    for(let i=0;i<12/dt&&!f.outcome;i++){
      rules.step(f,dt,sandboxDemo(f,rules));
      assert.ok(walkableGrove(f.hero,f.hero.radius));
      waypoints.add(f.waypoint??0);
      events.push(...rules.drain(f));
    }
    if(scenario==='course')assert.equal(waypoints.size,8);
    else{
      assert.equal(f.outcome,'victory');
      const counter=events.find(event=>event.kind==='counter'&&event.amount===4);
      assert.ok(counter&&events.some(event=>event.kind==='hit'&&event.id===counter.id&&event.time===counter.time));
    }
  }
});

test('atlas 0.3.5h lấy đủ tư thế né, trúng đòn, gục và bốn bước mỗi hướng của yêu',()=>{
  globalThis.Image=class{complete=true;naturalWidth=3200;};
  const {hero,foes:[wraith]}=sandboxFight('polished','wraith');
  hero.dash={start:0,end:.245};
  const frame=(unit,time,gait)=>duelCel(unit,time,{gait},true).frame;
  assert.deepEqual([.01,.065,.155,.22].map(time=>frame(hero,time)),[0,1,2,3]);
  hero.dash=null;
  hero.hitUntil=1;
  assert.deepEqual([.87,.95].map(time=>frame(hero,time)),[4,5]);
  hero.hp=0;hero.fallenAt=1;
  assert.deepEqual([1,1.12,1.20,1.27].map(time=>frame(hero,time)),[4,5,6,7]);
  wraith.move=true;
  const strides=[.01,1.6,3.2,4.8];
  assert.deepEqual(strides.map(gait=>frame(wraith,1,gait)),[0,1,2,3]);
  wraith.rear=true;
  assert.deepEqual(strides.map(gait=>frame(wraith,1,gait)),[4,5,6,7]);
});
