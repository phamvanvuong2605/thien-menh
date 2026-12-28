// Các bộ câu do một trợ lý riêng viết khi KHÔNG được xem bộ đọc, khóa mã băm rồi mới chấm một lần.
// Điểm mù của mỗi bộ ghi trong docs/KHAI-NGUYEN-01.md. Sau khi đã sửa theo, bộ câu chỉ còn là bài canh hồi quy.
import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {clockLabel,parseLine,writeLine} from '../game/doc-viec.js';
import {today} from '../game/tasks.js';

const norm=s=>s.trim().replace(/\s+/g,' ').toLocaleLowerCase('vi'),clock=v=>v===null?null:clockLabel(v);
// Lệch tên còn lại: chữ thừa ở lại trong tên, lịch vẫn đúng. Không sửa đáp án; đọc đúng thì phải gỡ khỏi đây.
const SETS=[
  {file:'cau-mu-1.json',now:new Date(2026,11,28,7,30),names:3,plans:[]},
  {file:'cau-mu-2.json',now:new Date(2026,11,30,14,0),names:4,plans:[]}
];
for(const {file,now,names,plans} of SETS)test('Bộ câu mù '+file+': lịch đúng, tên không lệch thêm',()=>{
  const rows=JSON.parse(readFileSync(new URL('./'+file,import.meta.url),'utf8'));
  let off=0;
  for(const r of rows){
    const x=parseLine(r.cau,now),once=x.period==='once';
    const got=[x.period,clock(x.at??x.from),x.minutes,x.due||null,clock(x.by),once?x.day:null,x.period==='weekdays'?[...x.weekdays].sort():null,x.period==='interval'?x.repeatEvery:null];
    const want=[r.lap??'once',r.gio??null,r.phut||0,r.han??null,r.han_gio??null,once?r.ngay??today(now):null,r.lap==='weekdays'?[...r.thu].sort():null,r.lap==='interval'?r.moi:null];
    if(plans.includes(r.cau))assert.notDeepEqual(got,want,'Đã đọc đúng, hãy gỡ khỏi danh sách: '+r.cau);
    else assert.deepEqual(got,want,r.cau);
    if(norm(x.title)!==norm(r.ten))off++;
    const back=parseLine(writeLine(x,now),now);
    for(const k of ['title','day','at','minutes','due','by','period'])assert.equal(back[k],x[k],r.cau+' → '+writeLine(x,now)+' → '+k);
  }
  assert.equal(off,names,file);
});
