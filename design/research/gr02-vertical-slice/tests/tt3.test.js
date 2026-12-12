import test from 'node:test';
import assert from 'node:assert/strict';
globalThis.performance??={now:()=>0};
const {runChecks}=await import('../labs/07-thach-tam-v3/checks.js');
const {Life,BEATS}=await import('../labs/shared/tt3.js');

const r=runChecks({build:'A',seconds:240});
test('V3/A: không trượt chân khi không bước', ()=>assert.ok(r.footSlidePx<.01));
test('V3/A: mặt búa chạm đúng chuôi đục ở mọi nhát (< 0,5 px)', ()=>{assert.ok(r.impacts>=60);assert.ok(r.contactErrMaxPx<.5);});
test('V3/A: mặt búa vuông với trục đục (< 5°)', ()=>assert.ok(r.squareErrMaxDeg<5));
test('V3/A: búa không xuyên mặt đá', ()=>assert.equal(r.penetrationFrames,0));
test('V3/A: tay và chân không với quá tầm', ()=>{assert.equal(r.armOverreachFrames,0);assert.equal(r.legOverreachFrames,0);});
test('V3/A: cổ tay không gập quá 110°', ()=>assert.equal(r.wristOutOfRangeFrames,0));
test('V3/A: âm thanh lệch khung chạm ≤ 1 khung', ()=>assert.ok(r.audioSyncMaxMs<=16.7));
test('V3/A: nhịp 0 · 0,5 · 1 · 2,5 không đổi theo mệt', ()=>assert.ok(r.rhythmExact));
test('Đời sống: 240 s đi qua đủ 9 trạng thái, mỗi lần chuyển có lý do', ()=>{
  const L=new Life();for(let i=0;i<60*240;i++)L.update(1/60,{sun:.4});
  const seen=new Set(L.log.map(l=>l.s));for(const s of ['quanSat','chuanBi','go','langNghe','kiemTra','thoiBui','doiViTri','nghiTay','lauMoHoi'])assert.ok(seen.has(s),s);
  assert.ok(L.log.every(l=>l.why&&l.why.length>3));});
test('Đời sống: phản ứng với tiếng lạ không cắt ngang cú gõ', ()=>{
  const L=new Life();for(let i=0;i<60*5;i++)L.update(1/60);assert.equal(L.state,'go');L.react('thử');
  const before=L.events.length;for(let i=0;i<60*3;i++)L.update(1/60);
  const imp=L.events.filter(e=>e.type==='impact').length;assert.equal(imp,4);
  for(let i=0;i<60*6;i++)L.update(1/60);assert.ok(L.log.some(l=>l.s==='phanUng'));});
