// ART LAB 3.2 · Sinh Tức: nhịp sống không lặp máy móc, mềm, đúng giờ, và tái lập được.
import test from 'node:test';
import assert from 'node:assert/strict';
import {createLife,phaseAt,breathShape,PHASES} from '../ui/cot-dai/quy-lao/sinh-tuc.js';

const run=(hour,secs,{seed=7,speed=1,dt=1/30,flashAt=null}={})=>{
  const L=createLife({seed,speed}),out=[];
  for(let i=0;i<secs/dt;i++){const t=i*dt;out.push(L.step(dt,{hour,flash:flashAt!==null&&Math.abs(t-flashAt)<dt?1:0}));}
  return out;
};

test('pha theo giờ phủ trọn 24 giờ, đúng các mốc', () => {
  const at=h=>phaseAt(h).id;
  assert.equal(at(5),'tinh-giac');assert.equal(at(9),'tinh-tao');assert.equal(at(12),'phoi-nang');
  assert.equal(at(15),'quan-sat');assert.equal(at(18.5),'chang-vang');assert.equal(at(20),'an-mien');assert.equal(at(2),'an-mien');
  for(let h=0;h<24;h+=0.25)assert.ok(PHASES.includes(phaseAt(h)));
});

test('hơi thở: hình liên tục, mỗi hơi một độ dài, không hơi nào giống hệt hơi trước', () => {
  for(let p=0;p<1;p+=0.001)assert.ok(Math.abs(breathShape(p+0.001)-breathShape(p))<0.02,'nhảy ở '+p);
  const f=run(9,120),peaks=[];
  for(let i=1;i<f.length-1;i++)if(f[i].breath>f[i-1].breath&&f[i].breath>=f[i+1].breath&&f[i].breath>0.5)peaks.push(i);
  const gaps=peaks.slice(1).map((p,i)=>(p-peaks[i])/30);
  assert.ok(gaps.length>=12,'đủ hơi thở trong 2 phút');
  for(const g of gaps)assert.ok(g>4.5&&g<12,'chu kỳ '+g);
  assert.ok(new Set(gaps.map(g=>g.toFixed(2))).size>gaps.length*0.7,'chu kỳ phải đổi');
});

test('chuyển động mềm: đầu không giật trừ lúc giật mình, mí không nhảy cóc', () => {
  for(const h of [6,9,12,15,18.5]){
    const f=run(h,600,{speed:4});
    for(let i=1;i<f.length;i++){
      const dh=Math.abs(f[i].head-f[i-1].head),fast=f[i].events.includes('catch')||f.slice(Math.max(0,i-30),i).some(x=>x.events.includes('catch')||x.events.includes('startle'));
      assert.ok(dh<(fast?0.6:0.08),`${h}h khung ${i}: đầu ${dh}`);
      assert.ok(Math.abs(f[i].lid-f[i-1].lid)<0.62,`${h}h khung ${i}: mí`);
    }
  }
});

test('giờ nào nết nấy: gà gật chỉ lúc tỉnh giấc và chạng vạng; ngủ thì đầu và mí đứng yên', () => {
  const count=(h,e)=>run(h,900,{speed:6}).flatMap(x=>x.events).filter(x=>x===e).length;
  assert.ok(count(18.5,'doze')>0);assert.ok(count(6,'doze')>0);
  assert.equal(count(9,'doze'),0);assert.equal(count(12,'doze'),0);assert.equal(count(15,'doze'),0);
  const night=run(22,300);
  assert.ok(night.every(x=>x.head===0&&x.lid===1));
  assert.ok(night.flatMap(x=>x.events).every(e=>e==='sigh'));
  const noon=run(12,300),dawn=run(9,300),avg=f=>f.reduce((a,x)=>a+x.lid,0)/f.length;
  assert.ok(avg(noon)>avg(dawn)+0.2,'trưa mí hờ hơn sáng');
});

test('xương nứt làm lão giật mình ngẩng lên, rồi trở lại', () => {
  const f=run(9,12,{flashAt:3});
  const i=f.findIndex(x=>x.events.includes('startle'));
  assert.ok(i>0);
  assert.ok(Math.min(...f.slice(i,i+45).map(x=>x.head))<f[i-1].head-0.5,'ngẩng lên');
  assert.ok(Math.abs(f.at(-1).head)<2.4,'trở lại tầm thường');
});

test('cùng hạt giống thì cùng nhịp; khác ngày thì khác', () => {
  const a=run(9,60,{seed:20261207}),b=run(9,60,{seed:20261207}),c=run(9,60,{seed:20261208});
  assert.deepEqual(a.map(x=>x.head),b.map(x=>x.head));
  assert.notDeepEqual(a.map(x=>x.head),c.map(x=>x.head));
});
