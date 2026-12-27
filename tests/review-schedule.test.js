import test from 'node:test';
import assert from 'node:assert/strict';
import {apply,fresh} from '../game/engine.js';
import {nextStep,planDay,preview,readDrafts,reliefs,roomyDay,spentMinutes} from '../game/dong-ngay.js';

const at=(h=8,m=0,day=28)=>new Date(2026,11,day,h,m);
function setup(text,d=at()){
  const s=apply(fresh(),{type:'create',name:'An',avatar:'Thanh Vân'},d).state;
  let n=0;
  return apply(s,{type:'dayAdd',text},d,()=> 'task'+(++n)).state;
}
const start=(s,d=at())=>apply(s,{type:'dayStart',id:'task1',client:'tab'},d).state;

test('Muộn nhất phải đủ chỗ thật, không ghép mẩu 15 phút vào việc 45 phút',()=>{
  const s=setup('Nộp đơn 45p trước 10h15\nHọp 9h-10h');
  assert.equal(nextStep(s,planDay(s,at())).latest,495);
});

test('Cùng hạn, đổi thứ tự khi việc dài cần khoảng liền trước cuộc họp',()=>{
  const s=setup('Đọc 20p trước 10h20\nViết 40p trước 10h20\nHọp 8h40-10h');
  const plan=planDay(s,at());
  assert.deepEqual(plan.impossible,[]);
  assert.deepEqual(plan.blocks.map(b=>b.id),['task2','task3','task1']);
  assert.equal(nextStep(s,plan).latest,480);
});

test('Hạn không kịp phải trừ giờ đã dành cho việc khác và không tính sau giờ khép',()=>{
  const s=setup('Đọc 40p trước 9h\nViết 40p trước 9h');
  assert.equal(planDay(s,at()).impossible[0].have,20);
  const x=setup('Viết 2 tiếng trước 23h');
  assert.equal(planDay(x,at(21)).impossible[0].have,60);
});

test('Bấm Bắt đầu không biến hẹn cố định thành việc chia nhỏ hay xoá cảnh báo trùng',()=>{
  const s=start(setup('Họp A 8h-9h\nHọp B 8h30-9h30'));
  const plan=planDay(s,at());
  assert.deepEqual(plan.fixed.map(b=>[b.start,b.end,b.clash]),[[480,540,true],[510,570,true]]);
  assert.equal(nextStep(s,plan).kind,'running');
  assert.equal(plan.blocks.length,2);
});

test('Cảnh báo trùng ngay khi gõ hẹn ngày mai, không gắn nhầm sang hôm nay',()=>{
  const s=setup('Mai họp 9h-10h');
  const draft=text=>preview(s,readDrafts(text,at()),at());
  assert.deepEqual(draft('Mai khám 9h15 30p').clash,['nhap-0']);
  assert.deepEqual(draft('Khám 9h15 30p').clash,[]);
});

test('Đổi ngày, đồng hồ thói quen hôm qua không trừ vào định mức hôm nay',()=>{
  const s=start(setup('Tập 30p mỗi ngày'),at(23,58));
  const now=at(0,10,29);
  assert.equal(planDay(s,now).running,null);
  assert.equal(spentMinutes(s,s.tasks[0],'2026-12-29',now.getTime()),0);
});

test('Ngày có cuộc hẹn trùng không phải ngày còn chỗ cho hẹn được dời',()=>{
  const s=setup('Khám 9h 30p\nMai họp 9h-10h');
  assert.equal(roomyDay(s,s.tasks[0],at()),'2026-12-30');
});

test('Khép ngày còn công việc lặp không được báo hết toàn bộ việc chưa có chỗ',()=>{
  const s=setup('Dọn nhà 20p\nTập 30p mỗi ngày');
  assert.equal(reliefs(s,planDay(s,at(22)),at(22))[0].left,1);
});

test('Giờ bắt đầu làm tròn không làm hạn chưa tới thành quá hạn',()=>{
  const s=setup('Viết bài 10p trước 9h');
  const plan=planDay(s,at(8,58));
  assert.equal(plan.jobs.get('task1').overdue,false);
  assert.equal(plan.impossible[0].have,0);
});

test('Hạn sáng sớm mai chưa trôi qua, không gợi ý dời vào khung không đủ sớm',()=>{
  const s=setup('Mai viết bài 10p trước 7h');
  const plan=planDay(s,at(),'2026-12-29');
  assert.equal(plan.jobs.get('task1').overdue,false);
  assert.equal(plan.impossible[0].have,0);
});
