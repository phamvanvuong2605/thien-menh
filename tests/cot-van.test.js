import test from 'node:test';
import assert from 'node:assert/strict';
import * as CD from '../game/cot-dai.js';
import {cotVanOf,tierDays,KINDS,PRIORITY,storyOf} from '../game/cot-van.js';
import {buildSample} from '../game/cot-dai-sample.js';

const now=new Date(2026,11,3,20,0);
const sample=()=>buildSample(now);

test('Cốt Văn đọc bảy ngày mẫu mà không sửa dữ liệu', ()=>{
  const {state,ritual}=sample();
  const before=JSON.stringify([state,ritual]);
  const tiers=tierDays(state,ritual);
  const bones=CD.recentBones(state,ritual,now);
  const all=bones.map(b=>cotVanOf(state,ritual,b.day,tiers));
  assert.equal(JSON.stringify([state,ritual]),before);
  for(const cv of all){
    assert.ok(cv.variant>=1&&cv.variant<=7);
    assert.equal(cv.variant,cotVanOf(state,ritual,cv.day,tiers).variant,'biến thể Nguyên Cốt cố định theo ngày');
    assert.ok(cv.hon>=0&&cv.hon<=1);
    assert.ok(cv.story.length>0);
    for(const m of cv.marks)assert.ok(KINDS[m.kind]);
    const order=cv.marks.map(m=>PRIORITY.indexOf(m.kind));
    assert.deepEqual(order,[...order].sort((a,b)=>a-b),'dấu chính đứng đầu theo thứ tự ưu tiên');
    assert.equal(cv.primary,cv.marks[0]?.kind??null);
  }
  // mẫu có ngày nghỉ, ngày nứt và Chân Thời
  assert.ok(all.some(c=>c.marks.some(m=>m.kind==='van-nghi')));
  assert.ok(all.some(c=>c.marks.some(m=>m.kind==='hanh-van')));
  assert.ok(all.some(c=>c.marks.some(m=>m.kind==='chan-van')));
});

test('Mỗi lớp khớp đúng dữ liệu của ngày', ()=>{
  const {state,ritual}=sample();
  const tiers=tierDays(state,ritual);
  for(const b of CD.recentBones(state,ritual,now)){
    const cv=cotVanOf(state,ritual,b.day,tiers),has=k=>cv.marks.find(m=>m.kind===k);
    assert.equal(Boolean(has('van-nghi')),b.rest);
    assert.equal(has('hanh-van')?.count??0,b.cracks.length);
    assert.equal(Boolean(has('chan-van')&&!has('chan-van').faint),b.chanThoi||b.chanChuong);
    assert.equal(Boolean(has('menh-an')),(b.seed?.seeds?.length??0)>0||b.seed?.hour!=null);
  }
});

test('Linh Văn rơi đúng ngày căn cốt bước sang bậc mới', ()=>{
  const {state,ritual}=sample();
  const {out,days}=tierDays(state,ritual);
  assert.equal(days.length,CD.growthOf(state,ritual,now).canCot);
  for(const [i,t] of CD.TIERS.entries()){
    if(!i||!days[t.days-1])continue;
    assert.equal(out[days[t.days-1]].name,t.name);
    const cv=cotVanOf(state,ritual,days[t.days-1]);
    assert.equal(cv.primary,'linh-van');
  }
});

test('Ngày lặng để trống, không phạt', ()=>{
  const {state}=sample();
  const cv=cotVanOf(state,CD.freshRitual(),'2020-01-01');
  assert.equal(cv.marks.length,0);
  assert.equal(cv.hon,0);
  assert.match(cv.story.join(' '),/Ngày lặng/);
});

test('Gặp trở ngại chưa đáp để lại Chân Văn mờ, không thêm Hồn Văn', ()=>{
  const {state,ritual}=sample();
  const day=Object.keys(ritual.days).sort().at(-1);
  const r=structuredClone(ritual);
  r.days[day].obstacle='tired';r.days[day].verdict='open';
  const cv=cotVanOf(state,r,day);
  const chan=cv.marks.find(m=>m.kind==='chan-van');
  if(!CD.boneOf(state,r,day).chanThoi)assert.ok(chan?.faint);
  assert.equal(CD.growthOf(state,r,now).honVan,CD.growthOf(state,ritual,now).honVan);
  assert.match(storyOf(CD.boneOf(state,r,day),cv.marks).join(' '),/Mệt mỏi/);
});
