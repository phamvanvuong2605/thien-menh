import test from 'node:test';
import assert from 'node:assert/strict';
import {apply,fresh} from '../game/engine.js';
import {dayBook,draftMarkup,editForm,hudDay,keeperBrief} from '../ui/dong-ngay.js';
import {tasks} from '../ui/journey.js';

const at=(h,m=0,day=28)=>new Date(2026,11,day,h,m);
let serial=0;
const act=(s,action,d)=>apply(s,action,d,()=>'u'+(++serial)).state;
const born=()=>act(fresh(),{type:'create',name:'An',avatar:'Thanh Vân'},at(5));
const book=(text,d)=>act(born(),{type:'dayAdd',text},d);

test('Mọi giờ trong ngày đều dựng được giao diện, chữ của người chơi luôn được thoát mã',()=>{
  const s=book('<img src=x onerror=1> 9h\n"Họp \'&\' <b>9h</b>" 2 tiếng\nNộp thuế 3 tiếng trước 10h\nTập 20p mỗi ngày\nMua sữa',at(6,0,27));
  for(let h=0;h<24;h++)for(const day of [27,28]){
    const d=at(h,30,day),html=dayBook(s,d)+hudDay(s,d).now+hudDay(s,d).list+keeperBrief(s,d)+tasks(s,'today',d)+s.tasks.map(t=>editForm(s,t,d)).join('');
    assert.doesNotMatch(html,/<img src=x|undefined|NaN|null/,h+' giờ, ngày '+day);
  }
  assert.doesNotMatch(draftMarkup(s,'<img src=x> 9h',at(8)),/<img src=x/);
});
test('Xem trước nói rõ việc nào mất chỗ khi nhận thêm việc',()=>{
  const s=book('Viết báo cáo 3 tiếng\nĐọc sách 30p',at(18));
  assert.match(draftMarkup(s,'Họp khẩn 19h 60p',at(18)),/Nhận thêm thì “Đọc sách” không còn chỗ/);
});
test('Ngày trống, ngày đã xong và ngày hôm trước còn sót đều có lời dẫn rõ',()=>{
  assert.match(dayBook(born(),at(8)),/Ghi một việc bạn muốn làm/);
  let s=book('Mua sữa',at(8));
  s=act(s,{type:'dayDone',id:s.tasks[0].id},at(9));
  assert.match(dayBook(s,at(9)),/Việc hôm nay đã xong/);
  assert.match(dayBook(book('Mua sữa',at(8,0,27)),at(8)),/Còn từ hôm trước/);
});
test('Người giữ đèn chỉ nói sự thật của ngày',()=>{
  const s=book('Mua sữa\nHọp 9h',at(8));
  assert.match(keeperBrief(s,at(8)),/Còn 2 ngọn đợi lửa hôm nay\. Gần nhất là “Mua sữa”/);
  assert.equal(keeperBrief(born(),at(8)),'');
});
