import test from 'node:test';
import assert from 'node:assert/strict';
import {clockLabel,parseLine,parseLines,writeLine} from '../game/doc-viec.js';

const now=new Date(2026,11,28,8,10); // Thứ Hai 28/12/2026, 08:10
// Mỗi dòng: câu, tên, ngày hoặc lịch lặp, giờ, phút, [hạn, giờ hạn], [không trước].
const cases=[
  ['Họp nhóm 9h','Họp nhóm','2026-12-28','09:00',0],
  ['Họp 09h','Họp','2026-12-28','09:00',0],
  ['Giao ca 07h','Giao ca','2026-12-28','07:00',0],
  ['Họp 09h, 20p','Họp','2026-12-28','09:00',20],
  ['Họp 9h 30p','Họp','2026-12-28','09:00',30],
  ['Họp 2h 30p','Họp','2026-12-28','14:00',30],
  ['Họp 9h30p','Họp','2026-12-28','09:30',0],
  ['8 giờ 30 phút họp giao ban','Họp giao ban','2026-12-28','08:30',0],
  ['Làm bài 1h30p','Làm bài','2026-12-28',null,90],
  ['Làm bài 1h 30p','Làm bài','2026-12-28',null,90],
  ['Trực đêm 22h-6h','Trực đêm','2026-12-28','22:00',480],
  ['Nhắc mẹ uống thuốc lúc 7 rưỡi tối','Nhắc mẹ uống thuốc','2026-12-28','19:30',0],
  ['Về quê thứ 7 này','Về quê','2027-01-02',null,0],
  ['Làm báo cáo đến 5h','Làm báo cáo','2026-12-28',null,0,'2026-12-28','17:00'],
  ['Trả tiền nhà ngày 5','Trả tiền nhà','2027-01-05',null,0],
  ['Năm nay học bơi','Năm nay học bơi','2026-12-28',null,0],
  ['Tối thứ 6 xem phim 2 tiếng','Xem phim','2027-01-01',null,120],
  ['Chiều 4h đón con','Đón con','2026-12-28','16:00',0],
  ['Sáng mai 8h họp','Họp','2026-12-29','08:00',0],
  ['Tuần sau nộp hồ sơ','Nộp hồ sơ','2027-01-04',null,0],
  ['Dậy 5h','Dậy','2026-12-28','05:00',0],
  ['Đọc 1h','Đọc','2026-12-28',null,60],
  ['Họp 2h','Họp','2026-12-28','14:00',0],
  ['Nộp báo cáo quý trước 17h','Nộp báo cáo quý','2026-12-28',null,0,'2026-12-28','17:00'],
  ['Nộp báo cáo trước 17h thứ 6','Nộp báo cáo','2026-12-28',null,0,'2027-01-01','17:00'],
  ['Gọi khách hàng 14h30 30 phút','Gọi khách hàng','2026-12-28','14:30',30],
  ['Đọc sách 30p','Đọc sách','2026-12-28',null,30],
  ['Viết đề xuất dự án 2 tiếng','Viết đề xuất dự án','2026-12-28',null,120],
  ['Mai đi khám răng 8h','Đi khám răng','2026-12-29','08:00',0],
  ['mai di kham rang 8h','Di kham rang','2026-12-29','08:00',0],
  ['Gặp chị Mai 3h','Gặp chị Mai','2026-12-28','15:00',0],
  ["Gọi Mai 15'",'Gọi Mai','2026-12-28',null,15],
  ['Mài dao','Mài dao','2026-12-28',null,0],
  ['Ăn tối với bố mẹ 18h30 thứ 7','Ăn tối với bố mẹ','2027-01-02','18:30',0],
  ['Học tiếng Anh 9h-10h30','Học tiếng Anh','2026-12-28','09:00',90],
  ['Làm slide từ 14h đến 15h30','Làm slide','2026-12-28','14:00',90],
  ['Đọc 1/2 quyển sách','Đọc 1/2 quyển sách','2026-12-28',null,0],
  ['Khám sức khỏe 5/1 8h','Khám sức khỏe','2027-01-05','08:00',0],
  ['Đóng tiền điện hạn 5/1','Đóng tiền điện','2026-12-28',null,0,'2027-01-05',null],
  ['Gọi mẹ tối nay 8h','Gọi mẹ','2026-12-28','20:00',0],
  ['Đọc trước khi ngủ','Đọc trước khi ngủ','2026-12-28',null,0],
  ['Bay 6h sáng thứ 5 tuần sau','Bay','2027-01-07','06:00',0],
  ['Uống thuốc 21h mỗi ngày','Uống thuốc','daily','21:00',0],
  ['Tập gym 18h mỗi T2, T4, T6','Tập gym','weekdays:1,3,5','18:00',0],
  ['Tập gym thứ 2 4 6 hằng tuần 18h','Tập gym','weekdays:1,3,5','18:00',0],
  ['Tưới cây cách ngày','Tưới cây','interval:2',null,0],
  ['Phòng 302 dọn dẹp','Phòng 302 dọn dẹp','2026-12-28',null,0]
];
test('Câu tiếng Việt thường ngày được đọc đúng ngày, giờ, thời lượng, hạn và lịch lặp',()=>{
  for(const [line,title,when,at,minutes,due='',by=null] of cases){
    const x=parseLine(line,now);
    const got=x.period==='once'?x.day:x.period==='weekdays'?'weekdays:'+x.weekdays:x.period==='interval'?'interval:'+x.repeatEvery:x.period;
    assert.deepEqual([x.title,got,x.at===null?null:clockLabel(x.at),x.minutes,x.due,x.by===null?null:clockLabel(x.by)],[title,when,at,minutes,due,by],line);
  }
});
test('Viết ngược thành câu rồi đọc lại cho đúng cùng một việc',()=>{
  for(const [line] of cases){
    const {alt,...x}=parseLine(line,now),{alt:_,...y}=parseLine(writeLine(x,now),now);
    assert.deepEqual(y,x,line+' → '+writeLine(x,now));
  }
});
test('Sau 30 phút, 2 tiếng nữa tính từ lúc ghi',()=>{
  assert.equal(parseLine('Gọi lại sau 30 phút',now).from,520);
  assert.equal(parseLine('Tưới cây 2 tiếng nữa',now).from,610);
});
test('Chỗ mơ hồ có sẵn cách hiểu thứ hai',()=>{
  assert.deepEqual(parseLine('Họp 2h',now).alt,{at:null,minutes:120});
  assert.deepEqual(parseLine('Đọc 1h',now).alt,{at:780,minutes:0});
  const late=new Date(2026,11,28,15,0);
  assert.equal(parseLine('Gọi mẹ 8h',late).at,1200);
  assert.deepEqual(parseLine('Gọi mẹ 8h',late).alt,{at:480,minutes:0});
});
test('Dán nhiều dòng bỏ ký hiệu đầu dòng; câu hỏng hoặc rất dài không làm vỡ',()=>{
  assert.deepEqual(parseLines('- Mua sữa\n\n2. Gọi mẹ\n[ ] Đọc sách',now).map(x=>x.title),['Mua sữa','Gọi mẹ','Đọc sách']);
  for(const text of ['9h','trước 17h','!!!','""','25h họp','Họp 9h75','31/2 đi chơi','thứ 9','a'.repeat(500),'🙂 9h','\u0001 \u0002','(((','<img src=x onerror=alert(1)>'])
    assert.doesNotThrow(()=>parseLine(text,now),text);
  assert.equal(parseLine('9h',now).title,'');
  assert.equal(parseLine('a'.repeat(500),now).title.length,100);
  assert.equal(parseLine('25h họp',now).at,null);
});
