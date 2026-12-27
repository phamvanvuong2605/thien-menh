import test from 'node:test';
import assert from 'node:assert/strict';
import {apply,fresh} from '../game/engine.js';
import {decode} from '../game/storage.js';
import {daySnapshot,spentMinutes,planDay,reliefs} from '../game/dong-ngay.js';
import {today} from '../game/tasks.js';
import {draftMarkup} from '../ui/dong-ngay.js';

const start=new Date(2026,11,31,23,59,15);
const after=seconds=>new Date(start.getTime()+seconds*1000);
const run=(s,action,seconds=0)=>apply(s,{client:'tab-a',...action},after(seconds)).state;
const initial=()=>run(fresh(),{type:'create',name:'Mây',avatar:'Thanh Vân'});
const add=text=>run(initial(),{type:'dayAdd',text});
const guardFor=s=>{
  const ids=s.tasks.map(t=>t.id);
  return {ids,value:daySnapshot(s,ids)};
};

test('Hoàn tác cả lô không được xóa sửa đổi ở tab khác, cả khi chỉ đổi giờ',()=>{
  const s=add('Đọc sách 08:00\nViết bài 30p'),guard=guardFor(s);
  const id=s.tasks.find(t=>t.title==='Đọc sách').id;
  const undo={type:'dayForget',ids:guard.ids,guard};
  assert.equal(run(decode(JSON.stringify(s)),undo).tasks.length,0);
  const updated=run(s,{type:'dayEdit',id,text:'Đọc sách 10:00'});
  for(const action of [undo,{type:'dayEdit',id,text:'Ngủ',guard},{type:'dayMove',moves:[{id,to:''}],guard}]){
    assert.throws(()=>run(updated,action),/thay đổi/);
    assert.equal(updated.tasks.length,2);
    assert.equal(updated.dongNgay.items[id].at,600);
  }
});

test('Chặn xóa nhanh khi đang tập trung hoặc đã có phiếu tập trung',()=>{
  const s=add('Ôn văn'),id=s.tasks[0].id,forget={type:'dayForget',ids:[id]};
  const active=run(s,{type:'dayStart',id});
  assert.throws(()=>run(active,forget),/kết quả/);
  const done=run(active,{type:'dayStop',id},15);
  assert.throws(()=>run(done,forget),/kết quả/);
  assert.equal(done.seconds,15);
});

test('Giao thừa không tự hoàn thành lượt mới hoặc trừ thời gian nhầm kỳ',()=>{
  const s=add('Ôn văn mỗi ngày 20 phút'),id=s.tasks[0].id;
  const active=run(s,{type:'dayStart',id});
  assert.throws(()=>run(active,{type:'dayDone',id},65),/ngày trước/);
  const done=decode(JSON.stringify(run(active,{type:'dayStop',id},65)));
  assert.equal(spentMinutes(done,s.tasks[0],today(start)),1);
  assert.equal(spentMinutes(done,s.tasks[0],today(after(65))),0);
  const grants=Object.values(done.grants);
  assert.equal(grants.length,1);
  assert.equal(grants[0].day,today(after(65)));
  grants[0].taskDay='2026-02-30';
  assert.throws(()=>decode(JSON.stringify(done)));
});

test('Không âm thầm cắt danh sách hoặc tên, không nhận ngày vô hiệu',()=>{
  const s=initial();
  for(const [text,reason] of [[Array(21).fill('Đọc').join('\n'),/20 việc/],
    ['Gọi mẹ\n'+'a'.repeat(101),/100 ký tự/],['Làm trước 08h ngày 31/02/2027',/Ngày không hợp lệ/]]){
    assert.match(draftMarkup(s,text,start),reason);
    assert.throws(()=>run(s,{type:'dayAdd',text}),reason);
    assert.equal(s.tasks.length,0);
  }
});

test('Đề xuất dời việc phải còn khớp chính xác khi ghi, kể cả khi tab khác thêm việc',()=>{
  const s=add('Ôn bài 30p');
  const [option]=reliefs(s,planDay(s,start),start);
  const action={type:'dayMove',relief:true,moves:option.moves};
  assert.equal(run(s,action).dongNgay.items[s.tasks[0].id].day,'2027-01-01');
  const changed=run(s,{type:'dayAdd',text:'Đọc sách 20p'});
  assert.throws(()=>run(changed,action),/Lịch đã thay đổi/);
});
