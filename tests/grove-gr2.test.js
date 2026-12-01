import test from 'node:test';
import assert from 'node:assert/strict';
import {pathTrialStats} from '../game/cultivation-paths.js';
import {createGroveFight,canBufferGrove,canUseGrove,queueGroveStrike,stepGroveFight,takeGroveEvents,useGrove} from '../game/grove.js';
import {duelContact,project} from '../game/grove-duel-geometry.js';
import {groveTrees,metric,walkableGrove} from '../game/grove-map.js';
import {swordMarks} from '../game/grove-paths.js';
import {createSwordMotionView} from '../ui/grove/gr-motion.js';

const fixed=1/120;
const east={x:1,y:0};
const north={x:0,y:-1};
function fight(){
  const field=createGroveFight(pathTrialStats('sword'));
  field.foes=field.foes.filter(foe=>foe.id==='wolf');
  field.swordMotion=true;
  field.target='wolf';
  const [wolf]=field.foes;
  // A high-life, stationary fixture lets all forms and the existing finisher
  // connect in one test. The playable wolf keeps its usual stats.
  Object.assign(wolf,{x:702,y:591,hp:100,maxHp:100});
  wolf.status.stun=99;
  return {field,wolf,hero:field.hero};
}
function until(field,time){
  while(field.time+1e-8<time)stepGroveFight(field,fixed);
}

test('GR2 applies all three forms at impact using the visible blade and preserves Kiếm Thế',()=>{
  const {field,wolf,hero}=fight();
  const view=createSwordMotionView();
  assert.equal(useGrove(field,'strike',east),true);
  for(const index of [0,1,2]){
    const previous=wolf.hp,a=hero.action;
    assert.equal(a.index,index);
    until(field,a.impact-2*fixed);
    assert.equal(wolf.hp,previous);
    assert.equal(view(hero,field.time,'',hero).blade,undefined);
    if(index!==2)assert.equal(queueGroveStrike(field,east),true);
    until(field,a.impact+fixed);
    const event=takeGroveEvents(field).find(event=>event.kind==='hit');
    assert.ok(event?.swordContact);
    assert.ok(wolf.hp<previous);
    assert.ok(duelContact(hero,[a.blade],wolf));
    assert.equal(view(hero,field.time,'',hero).blade,a.blade);
    assert.equal(swordMarks(field),index+1);
    const hit={x:event.swordContact.x,y:event.swordContact.y+a.blade.lift};
    const distance=metric(a.blade.point,hit);
    assert.ok(distance<=a.blade.length+1e-7);
    assert.ok(metric(project(a.blade.point,a.blade.face,distance),hit)<1e-7);
    until(field,a.end+2*fixed);
  }
  assert.equal(useGrove(field,'flash',east),true);
  assert.equal(swordMarks(field),0);
  until(field,hero.action.impact+fixed);
  assert.ok(takeGroveEvents(field).some(event=>event.kind==='flash-cut'&&event.success));
});

test('GR2 thrust misses outside the blade line and a recovery dash can queue a strike',()=>{
  const {field,wolf,hero}=fight();
  wolf.y+=34;
  hero.chain={index:0,ends:3};
  assert.equal(useGrove(field,'strike',east),true);
  const a=hero.action;
  until(field,a.impact+fixed);
  assert.equal(wolf.hp,100);
  assert.equal(duelContact(hero,[a.blade],wolf),undefined);
  assert.equal(canUseGrove(field,'dash'),false);
  assert.equal(canBufferGrove(field,'dash'),true);
  until(field,a.impact+.074);
  assert.equal(useGrove(field,'dash',north),true);
  assert.equal(hero.action,null);
  assert.equal(hero.chain,null);
  until(field,hero.dash.end-.10);
  assert.equal(canBufferGrove(field,'strike'),true);
  until(field,hero.dash.end+fixed);
  assert.equal(useGrove(field,'strike'),true);
  assert.equal(hero.action.index,0);
});

test('GR2 dash and walking solve bodies and stones independently of pose correction',()=>{
  const {field,wolf,hero}=fight();
  assert.equal(useGrove(field,'dash',east),true);
  until(field,hero.dash.end+fixed);
  assert.ok(metric(hero,wolf)>=hero.radius+wolf.radius);
  assert.ok(walkableGrove(hero,hero.radius));
  const tree=groveTrees.find(tree=>tree.id==='left-stone');
  Object.assign(hero,{x:tree.x+16,y:tree.y+56});
  for(let i=0;i<70;i++){
    stepGroveFight(field,fixed,north);
    assert.ok(metric(hero,tree)>tree.r+hero.radius);
  }
  const blocked=hero.y;
  for(let i=0;i<61;i++)stepGroveFight(field,fixed,east);
  for(let i=0;i<45;i++)stepGroveFight(field,fixed,north);
  assert.ok(hero.y<blocked-30);
});

test('GR2 run samples four cels over a full stride and keeps the same phase on reversal',()=>{
  const {hero}=fight(),view=createSwordMotionView();
  Object.assign(hero,{move:true,running:true,rear:false,mirror:false});
  const frames=[0,.5,1,1.5,2].map((half,time)=>{
    hero.gait=Math.PI*half;
    return view(hero,time*.12,'',hero).frame;
  });
  assert.equal(new Set(frames.slice(0,4)).size,4);
  assert.equal(frames[0],frames[4]);
  hero.gait+=1;
  const phase=view(hero,.58,'',hero).frame;
  hero.mirror=true;
  assert.notEqual(view(hero,.59,'',hero).frame,phase);
  assert.equal(view(hero,.65,'',hero).frame,phase);
});

test('GR2 locomotion and impact are consistent at display steps of 30, 60 and 120 Hz',()=>{
  const sample=hz=>{
    const {field,wolf,hero}=fight();
    for(let i=0;i<hz/2;i++)stepGroveFight(field,1/hz,{x:0,y:1,run:true});
    for(let i=0;i<hz/2;i++)stepGroveFight(field,1/hz,{x:0,y:-1,run:true});
    assert.equal(useGrove(field,'strike',east),true);
    for(let i=0;i<hz/2;i++)stepGroveFight(field,1/hz);
    return [hero.x,hero.y,hero.gait,wolf.hp,swordMarks(field)].map(value=>Math.round(value*1e6));
  };
  assert.deepEqual(sample(30),sample(120));
  assert.deepEqual(sample(60),sample(120));
});

test('the quality trial repeats Hoành Trảm and draws the resolved blade from its contact grip',()=>{
  const {field,hero,wolf}=fight();
  field.swordBenchmark=true;
  hero.chain={index:0,ends:3};
  const view=createSwordMotionView(true);
  assert.equal(useGrove(field,'strike',east),true);
  const action=hero.action;
  assert.equal(action.index,0);
  const winding=new Set();
  for(let index=0;index<9;index++){
    winding.add(view(hero,action.start+(action.impact-action.start)*(index+.1)/9,'',hero).frame.index);
  }
  assert.equal(winding.size,9);
  until(field,action.impact+fixed);
  assert.ok(wolf.hp<100);
  const pose=view(hero,field.time,'',hero);
  assert.equal(pose.frame.index,9);
  assert.deepEqual(pose.blade.grip,{x:action.blade.grip.x,y:action.blade.grip.y});
  assert.equal(pose.blade.length,action.blade.length);
  assert.ok(Math.hypot(pose.blade.face.x-action.blade.face.x,pose.blade.face.y-action.blade.face.y)<1e-10);
  assert.ok(metric(hero,wolf)>=hero.radius+wolf.radius);
});

test('GR2.1a steering after the contact hold compresses only the Hoành Trảm recovery',()=>{
  const west={x:-1,y:0};
  const {field,wolf,hero}=fight();
  takeGroveEvents(field);
  assert.equal(useGrove(field,'strike',east),true);
  const a=hero.action,authored=a.end,cooldown=hero.cooldown.strike,opens=a.impact+.075;
  // Input during wind-up and the contact hold leaves the strike untouched.
  while(field.time+1e-8<opens-fixed)stepGroveFight(field,fixed,west);
  assert.equal(a.end,authored);
  assert.equal(hero.action,a);
  const before=wolf.hp;
  for(let i=0;i<60&&hero.action;i++)stepGroveFight(field,fixed,west);
  assert.equal(hero.action,null);
  assert.ok(field.time<=opens+.06+2*fixed&&field.time<authored-.08);
  assert.equal(hero.cooldown.strike,cooldown);
  assert.equal(wolf.hp,before);
  assert.equal(takeGroveEvents(field).filter(event=>event.kind==='hit').length,1);
  assert.equal(hero.mirror,true);
  assert.equal(useGrove(field,'strike',west),false);
  until(field,cooldown+fixed);
  assert.equal(useGrove(field,'strike',west),true);
});

test('GR2.1a keeps the full recovery without steering and never drops a buffered strike',()=>{
  const {field,hero}=fight();
  assert.equal(useGrove(field,'strike',east),true);
  const first=hero.action,authored=first.end;
  until(field,first.impact+.09);
  assert.equal(first.end,authored);
  assert.equal(queueGroveStrike(field,east),true);
  for(let i=0;i<12;i++)stepGroveFight(field,fixed,{x:-1,y:0});
  assert.equal(first.end,authored);
  until(field,authored+2*fixed);
  assert.notEqual(hero.action,first);
  assert.equal(hero.action?.id,'strike');
  assert.equal(hero.buffered,false);
});
