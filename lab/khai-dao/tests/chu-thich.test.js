// Mã ở đây viết dồn dòng, nên một chú thích chèn giữa dòng có thể nuốt mất lệnh phía sau mà không báo lỗi.
// Chuyện này đã xảy ra: cả lớp cây tiền cảnh từng biến mất vì lệnh vẽ rơi vào chú thích.
import test from 'node:test';import assert from 'node:assert/strict';import {readFileSync,readdirSync} from 'node:fs';
const goc=new URL('../',import.meta.url),muc=d=>readdirSync(new URL(d,goc),{withFileTypes:true}).flatMap(e=>e.isDirectory()?muc(d+e.name+'/'):/\.m?js$/.test(e.name)?[d+e.name]:[]);
test('không lệnh nào bị nuốt vào chú thích cuối dòng',()=>{
  const loi=[];for(const f of ['ui/','game/','tools/'].flatMap(muc))readFileSync(new URL(f,goc),'utf8').split('\n').forEach((l,i)=>{const m=l.match(/\S.*?(?<![:'"`\\])\/\/\s?(.*)$/);if(m&&/[\w\])]\([^()]*\)\s*;\s*[})]*\s*$|=[^=>].*;\s*$/.test(m[1]))loi.push(`${f}:${i+1} ${m[1].slice(-60)}`);});
  assert.deepEqual(loi,[]);
});
