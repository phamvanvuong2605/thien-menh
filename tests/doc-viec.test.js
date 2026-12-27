import {readFileSync} from 'node:fs';
import test from 'node:test';
import assert from 'node:assert/strict';
import {clockLabel,parseLine,parseLines,writeLine} from '../game/doc-viec.js';

const now=new Date(2026,11,28,8,10); // Thứ Hai 28/12/2026, 08:10
// Mỗi dòng: câu, tên, ngày hoặc lịch lặp, giờ, phút, [hạn, giờ hạn], [không trước].
const cases=[
  ['Họp nhóm 9h','Họp nhóm','2026-12-28','09:00',0],
  ['Họp 09h','Họp','2026-12-28','09:00',0],
  ['Giao ca 07h','Giao ca','2026-12-29','07:00',0],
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
  ['Dậy 5h','Dậy','2026-12-29','05:00',0],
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
    const {alt,dayGuess,...x}=parseLine(line,now),{alt:_,dayGuess:__,...y}=parseLine(writeLine(x,now),now);
    assert.deepEqual(y,x,line+' → '+writeLine(x,now));
  }
});
test('Sau 30 phút, 2 tiếng nữa tính từ lúc ghi',()=>{
  assert.equal(parseLine('Gọi lại sau 30 phút',now).from,520);
  assert.equal(parseLine('Tưới cây 2 tiếng nữa',now).from,610);
});
test('Chỗ mơ hồ có sẵn cách hiểu thứ hai',()=>{
  assert.deepEqual(parseLine('Họp 2h',now).alt,{set:{at:null,minutes:120},text:'Đổi thành làm 2 giờ'});
  assert.deepEqual(parseLine('Đọc 1h',now).alt,{set:{at:780,minutes:0,part:null},text:'Đổi thành lúc 13:00'});
  const late=new Date(2026,11,28,15,0);
  assert.equal(parseLine('Gọi mẹ 8h',late).at,1200);
  assert.deepEqual(parseLine('Gọi mẹ 8h',late).alt.set,{at:480,day:'2026-12-29'});
  assert.equal(parseLine('Họp thứ hai 9h',now).day,'2027-01-04');
  assert.deepEqual(parseLine('Họp thứ hai 9h',now).alt.set,{day:'2026-12-28'});
  assert.deepEqual(parseLine('Nộp bài trước thứ 5',now).alt.set,{due:'2026-12-30',day:'2026-12-28'});
});
test('Dán nhiều dòng bỏ ký hiệu đầu dòng; câu hỏng hoặc rất dài không làm vỡ',()=>{
  assert.deepEqual(parseLines('- Mua sữa\n\n2. Gọi mẹ\n[ ] Đọc sách',now).map(x=>x.title),['Mua sữa','Gọi mẹ','Đọc sách']);
  for(const text of ['9h','trước 17h','!!!','""','25h họp','Họp 9h75','31/2 đi chơi','thứ 9','a'.repeat(500),'🙂 9h','\u0001 \u0002','(((','<img src=x onerror=alert(1)>'])
    assert.doesNotThrow(()=>parseLine(text,now),text);
  assert.equal(parseLine('9h',now).title,'');
  // Không cắt lặng lẽ: giữ nguyên chữ và báo lý do, bước ghi sẽ chặn.
  assert.equal(parseLine('a'.repeat(500),now).title.length,500);
  assert.match(parseLine('a'.repeat(500),now).inputError,/500 ký tự/);
  assert.equal(parseLine('25h họp',now).at,null);
});

// ---- Đổi thứ tự chữ không đổi nghĩa ----
const moments=[new Date(2026,11,27,15,0),new Date(2026,11,28,8,10),new Date(2026,11,30,22,30),new Date(2027,0,31,6,5)];
const orders=list=>list.length<2?[list]:list.flatMap((x,i)=>orders([...list.slice(0,i),...list.slice(i+1)]).map(rest=>[x,...rest]));
const meaning=x=>JSON.stringify([x.title,x.day,x.at,x.minutes,x.from,x.part,x.due,x.by,x.period,x.weekdays,x.repeatEvery,x.doubt]);
test('Cùng một ngày và một giờ hạn thì cùng một hạn, dù viết trước hay sau',()=>{
  const sunday=moments[0];
  for(const line of ['Gửi hồ sơ thứ hai trước 9h','Gửi hồ sơ trước 9h thứ hai','Thứ hai gửi hồ sơ trước 9h','Trước 9h thứ hai gửi hồ sơ','Thứ hai trước 9h gửi hồ sơ']){
    const x=parseLine(line,sunday);
    assert.deepEqual([x.title,x.due,x.by],['Gửi hồ sơ','2026-12-28',540],line);
  }
});
test('Ngày đứng riêng là ngày làm, ngày dính với hạn là hạn; hai nghĩa đổi qua lại bằng một nút',()=>{
  const sunday=moments[0],a=parseLine('Thứ hai gửi hồ sơ trước 9h',sunday),b=parseLine('Gửi hồ sơ trước 9h thứ hai',sunday);
  assert.deepEqual([a.day,a.alt.set.day,b.day,b.alt.set.day],['2026-12-28','2026-12-27','2026-12-27','2026-12-28']);
});
test('Mọi cách sắp cùng các mẩu thông tin cho ra đúng một việc',()=>{
  const dates=['thứ hai','thứ 5','mai','15/1','tuần sau','ngày kia'],clocks=['trước 9h','trước 17h','hạn 14h30','trước 9h sáng'];
  let count=0;
  const same=(pieces,at,read=meaning)=>{
    let first=null;
    for(const order of orders(pieces)){
      const line=order.join(' '),x=read(parseLine(line,at));count++;
      first??={line,x};
      assert.equal(x,first.x,at+': "'+line+'" khác "'+first.line+'"');
    }
  };
  for(const at of moments)for(const name of ['gửi hồ sơ','đón khách'])for(const date of dates){
    for(const clock of clocks)same([name,date,clock],at,x=>{
      assert.ok(x.day===x.due||x.day<x.due&&x.dayGuess);
      return meaning({...x,day:''});
    });
    for(const hour of ['lúc 9h','14h30','7h tối'])same([name,date,hour],at);
    same([name,date,'45 phút'],at);same([name,date,'lúc 9h','trong 45 phút'],at);
    same([name,'mỗi ngày','lúc 9h','trong 45 phút'],at);same([name,'mỗi T2, T4','trước 9h'],at);
  }
  assert.ok(count>3000);
});
test('Chữ giống thời gian mà không phải thời gian thì ở lại trong tên',()=>{
  for(const line of ['Đọc chương thứ hai','Gọi cho người thứ ba','Mua đồ ăn sáng','Nấu bữa tối','Tối ưu trang web','Sáng tác nhạc','Gửi ảnh cho cô Chiều','Đọc 1/2 quyển sách','Đặt tour 3 ngày 2 đêm']){
    const x=parseLine(line,now);
    assert.deepEqual([x.title,x.day,x.at,x.due,x.period,x.part],[line,'2026-12-28',null,'','once',null],line);
  }
});
test('Cụm thời gian chưa dùng tới được nói rõ, không lặng lẽ bỏ qua',()=>{
  assert.deepEqual(parseLine('Trả tiền nhà hằng tháng',now).doubt,['hằng tháng']);
  assert.deepEqual(parseLine('Họp 9h và 15h30',now).doubt,['15h30']);
  assert.deepEqual(parseLine('Họp nhóm 9h mai',now).doubt,[]);
});
// Ba bộ câu do người chấm độc lập viết khi chưa thấy bộ đọc. Chỉ giữ câu mà nhãn ghi là rõ nghĩa.
test('Các câu do người chấm độc lập viết vẫn được đọc đúng',()=>{
  const corpus=JSON.parse(readFileSync(new URL('./cau-doc-lap.json',import.meta.url),'utf8')),clock=v=>v===null?null:clockLabel(v);
  for(const c of corpus){
    const x=parseLine(c.line,new Date(c.now)),repeat=x.period==='once'?null:x.period==='weekdays'?'weekdays:'+x.weekdays:x.period==='interval'?'interval:'+x.repeatEvery:x.period;
    assert.deepEqual([x.title,clock(x.at),x.minutes,x.due||null,clock(x.by),repeat],[c.title,c.at??null,c.minutes??0,c.due??null,c.by??null,c.repeat??null],c.line);
    if(!repeat)assert.ok(c.day?x.day===c.day:x.day===c.now.slice(0,10)||x.dayGuess,c.line+' '+x.day);
  }
});
test('Ngày gõ nhầm bị chặn và nói rõ; tỉ số không phải ngày; thứ và ngày lệch nhau thì hiện cả hai',()=>{
  for(const line of ['31/4 đi chơi','Họp 31/2/2027 9h','Khám 30/2'])assert.match(parseLine(line,now).inputError,/Ngày không hợp lệ/,line);
  assert.equal(parseLine('Tỉ số 50/60',now).title,'Tỉ số 50/60');
  assert.equal(parseLine('Xem "31/2" lúc 9h tối',now).inputError,undefined);
  assert.deepEqual(parseLine('T5 21/5 họp phụ huynh',now).doubt,['21/5']);
  assert.deepEqual([parseLine('Nộp bài thứ hai tuần sau',now).title,parseLine('Nộp bài thứ hai tuần sau',now).day],['Nộp bài','2027-01-04']);
});
test('Ghi quá 20 dòng: báo số dòng thừa, không trả về danh sách bị cắt',()=>{
  const many=Array.from({length:21},(_,i)=>'Việc '+(i+1)).join('\n'),read=parseLines(many,now);
  assert.equal(read.length,1);
  assert.match(read[0].inputError,/21 dòng.*Tách bớt 1 dòng/);
  assert.equal(parseLines(many.split('\n').slice(1).join('\n'),now).length,20);
});
