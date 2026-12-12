// Kiểm thử Luồng A: khẳng định những kết luận đo được (không phải đánh giá thẩm mỹ).
// Chạy: node --test design/research/gp01-sinh-menh/A-hoat-anh-mem/tests/a.test.js
import test from 'node:test';
import assert from 'node:assert/strict';
globalThis.performance??={now:()=>0};
const B=await import('../lib/body.js');
const {runSecondary,Life2,ALL_ON,inertialPlan,inertialize}=await import('../lib/life2.js');
const J=[['vai','armN',1],['khuyu','armN',2],['cotay','armN',3],['hong','legN',1],['goi','legN',2],['co','torso',3],['eo','torso',1]];
const sk=k=>B.skeleton(B.solveStatic(B.POSES[k].p));
const cov=(s,m,o)=>{const g=B.buildGeometry(s,m,o);return Object.fromEntries(J.map(([k,st,j])=>[k,B.jointCoverage(s,g,B.stripById[st],j)]));};

test('Rig V3 không bị sửa: độ dài xương của tư thế tĩnh khớp tỷ lệ phương án A', ()=>{
  const s=sk('goNang');assert.ok(Math.abs(s.bones.upperN.len-31)<1e-6);assert.ok(Math.abs(s.bones.shinN.len-40)<1e-6);});
test('A · xoay cứng hở khớp khi gập mạnh (gõ nặng: khuỷu 130°)', ()=>{const r=cov(sk('goNang'),'A');assert.ok(r.khuyu.gapPct>10,JSON.stringify(r.khuyu));});
test('B · chồng lấp tròn kín biên ở mọi khớp, cả 5 tư thế (khe ≤ 0,5 %)', ()=>{
  for(const k of B.POSE_ORDER){const r=cov(sk(k),'B');for(const [j,v] of Object.entries(r))assert.ok(v.gapPct<=.5,`${k}/${j}: ${v.gapPct}`);}});
test('C · LBS xẹp khuỷu khi gập 130°, trộn góc thì không', ()=>{const s=sk('goNang');
  const l=cov(s,'C',{skin:'lbs',band:1}),r=cov(s,'C',{skin:'rot',band:1});assert.ok(l.khuyu.gapPct>8);assert.ok(r.khuyu.gapPct<1);});
test('Lớp cứng không kéo méo tranh; lưới có kéo méo và dải trộn hẹp méo ít hơn dải rộng', ()=>{const s=sk('nangBua');
  assert.equal(B.distortion(B.buildGeometry(s,'A')).pctOver,0);assert.equal(B.distortion(B.buildGeometry(s,'B')).pctOver,0);
  const n=B.distortion(B.buildGeometry(s,'C',{band:.5})).pctOver,w=B.distortion(B.buildGeometry(s,'C',{band:2})).pctOver;assert.ok(n>0&&n<w,`${n} ${w}`);});
test('Ánh sáng nướng theo trục x đảo mặt sáng của tay thõng khi đứng; theo tư thế nghỉ thì không', ()=>{const s=sk('dung');
  assert.ok(B.lightError(s,'x').upperN.inv);assert.ok(!B.lightError(s,'rest').upperN.inv);});
test('Thứ cấp vừa phải: không rung lắc (< 1,5 lần/s), khăn và vạt áo lặng < 2 s sau nhát nặng', ()=>{
  const r=runSecondary({seconds:90});assert.ok(r.jitterFlipsPerSec<1.5,JSON.stringify(r));assert.ok(r.settleSecMedian<2);});
test('Đối chứng âm "quá đà" bị phép đo bắt là rung', ()=>{const r=runSecondary({tune:'quaDa',seconds:90});assert.ok(r.jitterFlipsPerSec>1.5);});
test('Thứ cấp tất định: hai lần chạy cùng cấu hình cho cùng kết quả', ()=>{
  const a=new Life2({on:ALL_ON}),b=new Life2({on:ALL_ON});let A,Bo;for(let i=0;i<600;i++){A=a.step(1/60);Bo=b.step(1/60);}assert.deepEqual(A.track,Bo.track);});
test('Quán tính: đa thức đưa độ lệch về 0 đúng lúc, không vượt quá', ()=>{const P=inertialPlan(10,-5,.32);
  assert.equal(inertialize(P,.32),0);for(let t=0;t<.32;t+=.01){const x=inertialize(P,t);assert.ok(x>=-1e-6&&x<=10+1e-6,`${t} ${x}`);}});
