import test from 'node:test';
import assert from 'node:assert/strict';
import {STORY_BOOKS,CONG_PHAP,CONG_PHAP_TIERS} from '../game/content.js';

test('Thiên Mệnh truyện: Quyển I và II đủ 10 chương mỗi quyển, ID duy nhất, mỗi chương có lời', ()=>{
  const chapters=STORY_BOOKS.flatMap(b=>b.chapters);
  assert.deepEqual(STORY_BOOKS.map(b=>b.chapters.length),[10,10]);
  assert.equal(new Set(chapters.map(c=>c.id)).size,chapters.length);
  for(const c of chapters){
    assert.ok(c.title.length>0,c.id);
    assert.ok(c.paragraphs.length>=5,c.id);
    assert.ok(c.paragraphs.every(p=>typeof p==='string'&&p.trim().length>0),c.id);
  }
});

test('Tàng Kinh Các: 12 công pháp đủ trường, có nguồn, đúng một công pháp bảo đảm', ()=>{
  assert.equal(CONG_PHAP.length,12);
  assert.equal(new Set(CONG_PHAP.map(c=>c.id)).size,12);
  const kinds=new Set(['bao-dam','ngau-nhien','sau-tap-trung','co-muc-tieu-hoc-tap','quay-lai','moc-thoi-gian','sau-ngam-den']);
  for(const c of CONG_PHAP){
    for(const k of ['name','gloss','encounter','ancient','modern','practice']) assert.ok(c[k]&&c[k].length>10||k==='gloss',c.id+'.'+k);
    assert.ok(kinds.has(c.trigger.type),c.id);
    assert.ok(c.sources.length>=1,c.id);
    assert.ok(c.tool&&c.tool.type,c.id);
  }
  assert.equal(CONG_PHAP.filter(c=>c.trigger.type==='bao-dam').length,1);
  assert.deepEqual(CONG_PHAP_TIERS.map(t=>t.days),[3,7,21]);
});
