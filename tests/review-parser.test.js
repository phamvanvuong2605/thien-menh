import assert from 'node:assert/strict';
import test from 'node:test';
import {parseLine,writeLine} from '../game/doc-viec.js';

const late=new Date(2026,11,31,23,50); // Thứ năm, theo múi giờ đang dùng.
const check=(line,expected,now=late)=>{
  const item=parseLine(line,now);
  for(const [key,value] of Object.entries(expected))
    assert.deepEqual(item[key],value,line+' → '+key);
  const edited=writeLine(item,now);
  // alt và dayGuess là gợi ý sinh từ cách viết, không được lưu; mọi trường được lưu phải giữ nguyên.
  const saved=({alt,dayGuess,...rest})=>rest;
  assert.deepEqual(saved(parseLine(edited,now)),saved(item),line+' → '+edited);
};

test('Chuyển năm và ngày nhuận giữ mốc sớm nhất, không biến thành thời lượng',()=>{
  check('Chạy sau 30 phút',{day:'2027-01-01',from:20,minutes:0,title:'Chạy'});
  check('Gọi lại 2 tiếng nữa',{day:'2027-01-01',from:110,minutes:0});
  check('Nhắc lịch sau 8 phút',{day:'2027-01-01',from:0});
  check('Gọi về nhà sau 30 phút',{day:'2028-02-29',from:20},new Date(2028,1,28,23,50));
  check('Bay sau 05:30',{from:330});
});

test('Hạn giờ theo ngày làm, hạn ghi rõ ngày giữ riêng với giờ bắt đầu',()=>{
  check('Mai trả tiền hạn 17h',{day:'2027-01-01',due:'2027-01-01',by:1020});
  check('Gửi báo cáo hạn mai 17h',{day:'2026-12-31',due:'2027-01-01',by:1020,at:null});
  check('Sửa slide 08:00 hạn ngày 1/1/2027 lúc 16h',{at:480,due:'2027-01-01',by:960});
  check('Nộp hồ sơ hạn thứ năm tuần này',{due:'2026-12-31'});
  check('Gửi bài thứ hai tuần sau',{day:'2027-01-04'});
});

test('Mở sửa giữ hạn lịch lặp, nhiều thứ trong tuần và thời lượng dài',()=>{
  check('Tưới cây trước 06:30 mỗi ngày',{period:'daily',by:390,due:''});
  check('Ôn thi mỗi thứ hai, tư và sáu trước 21h',{period:'weekdays',weekdays:[1,3,5],by:1260});
  check('Đổi ca mỗi 3 ngày hạn 15h',{period:'interval',repeatEvery:3,by:900});
  check('Trực 1200 phút',{minutes:1200});
  check('Bơi mỗi 0 ngày',{title:'Bơi mỗi 0 ngày',period:'once'});
});

test('Hẹn sau 30 phút vào ngày chuyển giờ mùa hè dùng thời gian trôi thực',()=>{
  const start=new Date(2027,2,14,1,45);
  const target=new Date(start.getTime()+30*60000);
  check('Gọi sau 30 phút',{from:target.getHours()*60+target.getMinutes()},start);
});
