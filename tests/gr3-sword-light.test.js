import test from 'node:test';
import assert from 'node:assert/strict';
import {pathTrialStats} from '../game/cultivation-paths.js';
import {createGroveFight,stepGroveFight,useGrove} from '../game/grove.js';
import {createSwordMotionView} from '../ui/grove/gr-motion.js';
import {drawSwordLight,drawContactSpray,swordLightTimeline} from '../ui/grove/gr3-sword-light.js';

const fixed=1/120;
const east={x:1,y:0},west={x:-1,y:0};
function fight(){
  const field=createGroveFight(pathTrialStats('sword'));
  field.foes=field.foes.filter(foe=>foe.id==='wolf');
  Object.assign(field,{swordMotion:true,swordBenchmark:true,target:'wolf'});
  const [wolf]=field.foes;
  Object.assign(wolf,{x:702,y:591,hp:100,maxHp:100});
  wolf.status.stun=99;
  return {field,hero:field.hero};
}
function until(field,time,input){
  while(field.time+1e-8<time)stepGroveFight(field,fixed,input);
}
function recorder(){
  const calls={};
  const ctx=new Proxy({},{get:(target,name)=>{
    if(name in target)return target[name];
    if(name==='createLinearGradient')return ()=>({addColorStop(){}});
    return (...args)=>{calls[name]=(calls[name]??0)+1;};
  },set:(target,name,value)=>{target[name]=value;return true;}});
  return {ctx,calls};
}
const tipOf=blade=>[blade.grip.x+blade.face.x*blade.length,blade.grip.y+blade.face.y*.72*blade.length];

test('GR3a light stays dark on the backswing and its head follows the visible blade',()=>{
  const {field,hero}=fight();
  const view=createSwordMotionView(true);
  assert.equal(useGrove(field,'strike',east),true);
  const a=hero.action,timeline=swordLightTimeline(a);
  until(field,timeline.emitStart-2*fixed);
  assert.equal(view(hero,field.time,'',hero).lights,undefined);
  for(const at of [a.impact-.03,a.impact+.02,a.impact+.09]){
    until(field,at);
    const cel=view(hero,field.time,'',hero),[light]=cel.lights;
    const head=light.poseAt(field.time).tip,drawn=tipOf(cel.blade);
    assert.ok(Math.hypot(head[0]-drawn[0],head[1]-drawn[1])<1e-6,'ribbon head left the blade at '+at);
  }
  // The flare uses the blade the hit test chose.
  const [light]=view(hero,field.time,'',hero).lights,contact=light.poseAt(a.impact);
  assert.ok(Math.hypot(contact.face.x-a.blade.face.x,contact.face.y-a.blade.face.y)<1e-9);
  assert.ok(Math.abs(Math.hypot(contact.tip[0]-contact.hand[0],contact.tip[1]-contact.hand[1])-
    Math.hypot(a.blade.face.x*a.blade.length,a.blade.face.y*.72*a.blade.length))<1e-6);
  assert.equal(a.connected,true);
});

test('GR3a light outlives a GR2.1a steer cancel in place and then expires',()=>{
  const {field,hero}=fight();
  const view=createSwordMotionView(true);
  assert.equal(useGrove(field,'strike',east),true);
  const a=hero.action,timeline=swordLightTimeline(a);
  until(field,a.impact+.08);
  view(hero,field.time,'',hero);
  for(let i=0;i<60&&hero.action;i++)stepGroveFight(field,fixed,west);
  assert.equal(hero.action,null);
  until(field,timeline.emitEnd+.05,west);
  const sample={x:hero.x,y:hero.y},[light]=view(hero,field.time,'',sample).lights;
  assert.ok(light.offset.x>1,'the light stays where the cut happened');
  until(field,timeline.emitEnd+.5,west);
  assert.equal(view(hero,field.time,'',hero).lights,undefined);
});

test('GR3a styles paint every phase, and the original style paints nothing new',()=>{
  const {field,hero}=fight();
  const view=createSwordMotionView(true);
  assert.equal(useGrove(field,'strike',east),true);
  const a=hero.action,timeline=swordLightTimeline(a),detail={animated:true,full:true};
  const phases=[a.release,a.impact+.01,timeline.emitEnd+.05,timeline.emitEnd+.2];
  for(const style of ['a','b']){
    const {field:other,hero:twin}=fight();
    const look=createSwordMotionView(true);
    useGrove(other,'strike',east);
    for(const at of phases){
      until(other,at);
      const cel=look(twin,other.time,'',twin),{ctx,calls}=recorder();
      for(const layer of ['back','front','top'])for(const light of cel.lights)drawSwordLight(ctx,light,layer,style,detail);
      assert.ok((calls.fill??0)+(calls.stroke??0)>0,style+' painted nothing at '+at);
    }
    const {ctx,calls}=recorder();
    drawContactSpray(ctx,{swordContact:{x:700,y:560},face:east},.2,style);
    assert.ok((calls.fill??0)+(calls.stroke??0)>0);
  }
  until(field,a.impact+.01);
  const {ctx,calls}=recorder();
  for(const light of view(hero,field.time,'',hero).lights)drawSwordLight(ctx,light,'front','origin',detail);
  assert.equal((calls.fill??0)+(calls.stroke??0),0);
});

test('GR3b sweeps a wide cut, keeps the light on its blade and lands on the contact blade',()=>{
  const {field,hero}=fight();
  const view=createSwordMotionView(true,()=>'gr3b');
  assert.equal(useGrove(field,'strike',east),true);
  const a=hero.action,angle=t=>{const {hand,tip}=view(hero,field.time,'',hero).lights?.[0]?.poseAt(t)??{};return Math.atan2(tip[1]-hand[1],tip[0]-hand[0]);};
  until(field,a.release);
  const coiled=angle(a.release);
  for(const at of [a.release+.04,a.impact+.02,a.impact+.15]){
    until(field,at);
    const cel=view(hero,field.time,'',hero),[light]=cel.lights;
    const head=light.poseAt(field.time).tip,drawn=tipOf(cel.blade);
    assert.ok(Math.hypot(head[0]-drawn[0],head[1]-drawn[1])<1e-6,'GR3b light left the blade at '+at);
    assert.ok(cel.body&&Number.isFinite(cel.body.lean));
  }
  const contact=view(hero,field.time,'',hero).lights[0].poseAt(a.impact);
  const sweep=Math.abs(Math.atan2(Math.sin(coiled-angle(a.impact)),Math.cos(coiled-angle(a.impact))));
  assert.ok(sweep>2,'cut sweep '+sweep);
  assert.ok(Math.hypot(contact.face.x-a.blade.face.x,contact.face.y-a.blade.face.y)<1e-6);
});

test('GR3c Trực Thích and Tà Trảm use their own painted keys and keep the light on the jian',()=>{
  for(const form of ['thich','ta']){
    const {field,hero}=fight();
    const view=createSwordMotionView(true,()=>form);
    assert.equal(useGrove(field,'strike',east),true);
    const a=hero.action,cels=new Set();
    let guardTip,impactTip;
    for(const at of [a.start+.01,a.release,a.release+.05,a.impact+.01,a.impact+.12,a.end-.02]){
      until(field,at);
      const cel=view(hero,field.time,'',hero);
      cels.add(cel.frame.sheet+':'+cel.frame.index);
      if(cel.lights){
        const head=cel.lights[0].poseAt(field.time).tip,drawn=tipOf(cel.blade);
        assert.ok(Math.hypot(head[0]-drawn[0],head[1]-drawn[1])<1e-6,form+' light left the jian at '+at);
      }
      if(at===a.start+.01)guardTip=tipOf(cel.blade);
      if(at===a.impact+.01)impactTip=tipOf(cel.blade);
    }
    assert.ok(cels.size>=3,form+' used '+[...cels]);
    assert.ok([...cels].some(id=>id.startsWith('combat:')));
    if(form==='thich')assert.ok(Math.abs(impactTip[0])-Math.abs(guardTip[0])>15,'thrust reach '+impactTip+' / '+guardTip);
    if(form==='ta')assert.ok(impactTip[1]>guardTip[1]+20,'diagonal cut ends low');
  }
});

test('GR3e manifest covers every cel the trial forms draw, with grounded feet and bounded grades',async()=>{
  const {characterMeta}=await import('../ui/grove/gr3e-character.js');
  for(const [sheet,index] of [['gr2-strike',0],['combat',2],['combat',5],['combat',6],['combat',7],['combat',8],['combat',9],['world',3],['move',1]]){
    const meta=characterMeta(sheet,index);
    assert.ok(meta,sheet+':'+index+' missing');
    assert.ok(meta.feet.some(foot=>foot[2]===1),sheet+':'+index+' has no planted foot');
    for(const value of meta.grade)assert.ok(value>=.8&&value<=1.25);
  }
  // The combat batch is painted about 17% more saturated than the GR2 guard.
  assert.ok(characterMeta('combat',5).grade[1]<.9);
});
