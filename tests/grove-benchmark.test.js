import test from 'node:test';
import assert from 'node:assert/strict';
import {benchmarkFight,benchmarkInput} from '../game/grove-benchmark.js';
import {canUseGrove,stepGroveFight,takeGroveEvents,useGrove} from '../game/grove.js';
import {sweepGrove} from '../game/grove-kinematics.js';
import {direction,groveTrees,metric,walkableGrove} from '../game/grove-map.js';
import {createCombatClock} from '../ui/grove/combat-clock.js';
import {reconstructedHeroCel} from '../ui/grove/animation.js';

const dt=1/120;
const useFrame=(f,frames,heading)=>{for(let i=0;i<frames;i++)stepGroveFight(f,dt,heading);};
test('bãi thử cũ và mới cùng chỉ số, chạy mẫu có né, đủ ba thế kiếm và chiến thắng',()=>{
  for(const reconstruct of [false,true])for(const duo of [false,true]){
    const f=benchmarkFight(reconstruct,duo);
    assert.equal(f.foes.length,duo?2:1);
    assert.deepEqual([f.hero.hp,f.hero.attack,f.hero.spirit],[26,11,0]);
    assert.equal(f.foes[0].hp,25);
    assert.equal(canUseGrove(f,'ward'),false);
    const events=[];
    for(let index=0;index<120*10&&!f.outcome;index++){
      stepGroveFight(f,dt,benchmarkInput(f));
      events.push(...takeGroveEvents(f));
      const bodies=[f.hero,...f.foes].filter(body=>body.hp);
      for(let i=0;i<bodies.length;i++)for(let j=i+1;j<bodies.length;j++){
        assert.ok(metric(bodies[i],bodies[j])>=bodies[i].radius+bodies[j].radius-1e-6);
      }
    }
    assert.equal(f.outcome,'victory');
    assert.equal(f.hero.spirit,0);
    assert.ok(events.some(event=>event.kind==='dash'));
    assert.ok(events.some(event=>event.kind==='counter-open'));
    assert.deepEqual(events.filter(event=>event.kind==='slash').slice(0,3).map(event=>event.index),[0,1,2]);
  }
});

test('phản hồi bắt đầu ở bước đầu, đổi hướng giới hạn đổi vận tốc và nội suy ở 30/60/120 Hz',()=>{
  const run=fps=>{
    const f=benchmarkFight(true);
    f.foes.length=0;
    const t=createCombatClock(f);
    for(let i=0;i<=fps;i++)t.advance(i*1000/fps,step=>{
      const turn=f.time<.25?{x:1,y:0}:f.time<.5?{x:0,y:-1}:{x:0,y:0};
      stepGroveFight(f,step,turn);
    });
    assert.ok(t.time()<=f.time);
    return [f.hero.x,f.hero.y];
  };
  assert.deepEqual(run(30),run(60));
  assert.deepEqual(run(60),run(120));
  const f=benchmarkFight(true),x=f.hero.x;
  f.foes.length=0;
  useFrame(f,1,{x:1,y:0});
  assert.ok(f.hero.x>x&&f.hero.x-x<172*dt);
  useFrame(f,36,{x:1,y:0});
  assert.ok(Math.abs(f.hero.velocity.x-172)<.01);
  useFrame(f,1,{x:0,y:-1});
  assert.ok(f.hero.velocity.x>0&&f.hero.velocity.y<0);
  useFrame(f,8,{x:0,y:0});
  assert.ok(Math.hypot(f.hero.velocity.x,f.hero.velocity.y)<.0001);
});

test('sweep dừng đĩa chân trước đá và trượt theo tiếp tuyến khi tới xiên',()=>{
  const rock=groveTrees.find(prop=>prop.id==='right-stone');
  const start={x:rock.x-96,y:rock.y};
  const stop=sweepGrove(start,{x:1,y:0},120,13);
  assert.ok(metric(stop,rock)>45&&metric(stop,rock)<49);
  const slide=sweepGrove({x:rock.x-90,y:rock.y-25},direction({x:rock.x-90,y:rock.y-25},{x:rock.x+41,y:rock.y+2}),100,13);
  assert.ok(slide.y<rock.y&&walkableGrove(slide));
  const lip=sweepGrove({x:648,y:680},{x:0,y:1},200,13);
  assert.ok(lip.y<737&&lip.y>733);
});

test('kiếm nguyên mẫu dùng khung ra đòn trước sát thương, có khung chạm và có thể đánh hụt',()=>{
  for(const [distance,expected] of [[70,9],[116,0]]){
    const f=benchmarkFight(true),wolf=f.foes[0];
    Object.assign(wolf,{x:f.hero.x+distance,y:f.hero.y,ready:99});
    assert.ok(useGrove(f,'strike'));
    assert.deepEqual(reconstructedHeroCel(f.hero,0,'',true),{atlas:'-benchmark',frame:0});
    useFrame(f,15);
    assert.equal(wolf.hp,wolf.maxHp);
    assert.deepEqual(reconstructedHeroCel(f.hero,f.time,'',true),{atlas:'-benchmark',frame:1});
    useFrame(f,6);
    assert.equal(wolf.hp,wolf.maxHp-expected);
    assert.deepEqual(reconstructedHeroCel(f.hero,f.time,'',true),{atlas:'-benchmark',frame:2});
    useFrame(f,27);
    assert.equal(takeGroveEvents(f).filter(event=>event.kind==='hit').length,expected?1:0);
  }
});
