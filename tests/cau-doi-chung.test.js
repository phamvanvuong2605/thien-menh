// Đối chứng cho các nhóm nguyên nhân tìm ra từ bộ G-01. Không câu nào chép từ bộ 120 câu; mỗi nhóm có cả câu dễ nhầm ngược lại.
import test from 'node:test';
import assert from 'node:assert/strict';
import {clockLabel,parseLine,writeLine} from '../game/doc-viec.js';
import {choose} from '../game/dong-ngay.js';

const now=new Date(2026,11,28,7,30); // Thứ hai 28/12/2026, 07:30
const clock=v=>v===null||v===undefined?null:clockLabel(v);
const read=(line,at=now)=>{
  const x=parseLine(line,at),out={ten:x.title,ngay:x.period==='once'?x.day.slice(5):x.period+(x.weekdays.length?':'+x.weekdays:'')};
  if(x.at!==null)out.gio=clock(x.at);
  if(x.part)out.buoi=x.part;
  if(x.minutes)out.phut=x.minutes;
  if(x.due)out.han=x.due.slice(5)+(x.by===null?'':' '+clock(x.by));
  return out;
};
const check=(rows,at=now)=>{
  for(const [line,ten,ngay,more={}] of rows){
    assert.deepEqual(read(line,at),{ten,ngay,...more},line);
    // Mở ra sửa rồi lưu lại không được đổi nghĩa.
    const x=parseLine(line,at),again=parseLine(writeLine(x,at),at);
    for(const k of ['title','day','at','minutes','from','part','due','by','period','weekdays','start'])assert.deepEqual(again[k],x[k],line+' → '+writeLine(x,at)+' → '+k);
  }
};
const T='12-28',M='12-29';

test('Hạn viết tắt và hạn nói bằng "kịp", "không quá", "cùng lắm"',()=>check([
  ['dl 17h mai gửi hồ sơ','Gửi hồ sơ',T,{han:M+' 17:00'}],
  ['gửi hồ sơ dl 17h mai','Gửi hồ sơ',T,{han:M+' 17:00'}],
  ['dl: slide marketing t4','Slide marketing',T,{han:'12-30'}],
  ['In tài liệu cho kịp 14h chiều nay','In tài liệu',T,{han:T+' 14:00'}],
  ['Hoàn thiện slide kịp 9h sáng mai','Hoàn thiện slide',T,{han:M+' 09:00'}],
  ['Nộp thuế không quá 17h thứ 6','Nộp thuế',T,{han:'01-01 17:00'}],
  // Không phải hạn.
  ['Đặt tour dl Đà Lạt thứ 7','Đặt tour dl Đà Lạt','01-02'],
  ['Làm cho kịp tiến độ','Làm cho kịp tiến độ',T],
  ['Dậy sớm để kịp chuyến bay 9h','Dậy sớm để kịp chuyến bay',T,{gio:'09:00'}]
]));
test('Giờ viết bằng chữ g, và gam không phải là giờ',()=>check([
  ['Sáng ni 9g kém 15 ghé ngân hàng','Ghé ngân hàng',T,{gio:'08:45'}],
  ['Trưa mai 12g rưỡi ăn với đối tác','Ăn với đối tác',M,{gio:'12:30'}],
  ['Từ 2g đến 4g30 chiều nay dọn kho','Dọn kho',T,{gio:'14:00',phut:150}],
  ['Đi mua sắm 9g sáng mai','Đi mua sắm',M,{gio:'09:00'}],
  ['Mua 5g vàng','Mua 5g vàng',T],
  ['Pha 7g cà phê','Pha 7g cà phê',T],
  ['Mua 300g thịt bò','Mua 300g thịt bò',T]
]));
test('"Ni" miền Trung là "này"; tên người thì không',()=>check([
  ['Tối ni ăn bún bò','Ăn bún bò',T,{buoi:'tối'}],
  ['Hôm ni 20h học nhóm','Học nhóm',T,{gio:'20:00'}],
  ['Thứ 6 ni nộp học phí','Nộp học phí','01-01'],
  ['Họp lớp chủ nhật ni 10h','Họp lớp','01-03',{gio:'10:00'}],
  ['Gọi cô Ni 9h','Gọi cô Ni',T,{gio:'09:00'}]
]));
test('Đầu tuần, cuối tuần: ngày nói rõ hơn thắng, chữ bối cảnh ở lại trong tên',()=>{
  check([
    ['Báo cáo tổng kết đầu tuần 14h','Báo cáo tổng kết đầu tuần',T,{gio:'14:00'}],
    ['Đầu tuần sau gửi bảng lương','Gửi bảng lương','01-04'],
    ['Tổng kết đầu tuần thứ ba 9h','Tổng kết đầu tuần',M,{gio:'09:00'}],
    ['Dọn nhà cuối tuần 8h - 10h sáng chủ nhật','Dọn nhà cuối tuần','01-03',{gio:'08:00',phut:120}],
    ['Rửa xe cuối tuần','Rửa xe','01-02']
  ]);
  // Gõ ngày khác thì "đầu tuần" vẫn là thứ hai sắp tới.
  check([['Báo cáo đầu tuần 14h','Báo cáo','01-04',{gio:'14:00'}],['Đầu tuần soạn hồ sơ trước 16h thứ 4','Soạn hồ sơ','01-04',{han:'01-06 16:00'}]],new Date(2026,11,30,9,0));
  // Đầu câu là lời chỉ ngày, không thuộc tên. Giờ đã qua thì là thứ hai tới, không phải tối nay.
  check([['Đầu tuần gửi bảng lương','Gửi bảng lương',T],['Giao ban đầu tuần 7h','Giao ban đầu tuần','01-04',{gio:'07:00'}]],new Date(2026,11,28,9,0));
});
test('Ngày nằm trong lời kể không cướp ngày làm và không biến mất khỏi tên',()=>{
  check([
    ['Soạn thực đơn cho 5 ngày tới 45 phút tối thứ 6','Soạn thực đơn cho 5 ngày tới','01-01',{buoi:'tối',phut:45}],
    ['Lên kế hoạch cho tuần sau chiều thứ 5 14h','Lên kế hoạch cho tuần sau','12-31',{gio:'14:00'}],
    ['Viết bài cho 3 ngày tới','Viết bài cho 3 ngày tới',T],
    ['Đặt vé cho thứ 7 trước 17h thứ 5','Đặt vé cho thứ 7',T,{han:'12-31 17:00'}],
    ['Mua quà cho sinh nhật 5/1 trước 20h thứ 7','Mua quà cho sinh nhật 5/1',T,{han:'01-02 20:00'}],
    ['Mua thuốc cho mẹ ngày mai','Mua thuốc cho mẹ',M],
    ['Đi khám 3 ngày tới','Đi khám','12-31']
  ]);
  const x=parseLine('Đặt vé cho thứ 7',now);
  assert.deepEqual([x.title,x.day,choose(x,true).day],['Đặt vé cho thứ 7','2027-01-02','2026-12-28']);
});
test('Ngày làm nằm sau hạn mà không phải lời kể thì giữ chữ và báo',()=>{
  check([['Dọn kho thứ 2 hạn thứ 6','Dọn kho',T,{han:'01-01'}]]);
  for(const [line,left] of [['Dọn kho ngày 5 hạn thứ 6','ngày 5'],['Tuần sau dọn kho hạn thứ 6','Tuần sau']]){
    const x=parseLine(line,now);
    assert.deepEqual([x.doubt,x.due,x.title.includes(left)],[[left],'2027-01-01',true],line);
  }
  assert.deepEqual(parseLine('Thuê loa trước 12h mai cho tiệc tất niên 31/12',now).doubt,[]);
});
test('Thứ và ngày cách nhau bằng chữ "ngày" là một ngày; lệch nhau thì báo',()=>{
  check([
    ['Tối chủ nhật ngày 3/1 lúc 20h xem kịch','Xem kịch','01-03',{gio:'20:00'}],
    ['Thứ 5 ngày 31/12 dọn văn phòng 3 tiếng','Dọn văn phòng','12-31',{phut:180}]
  ]);
  assert.deepEqual(parseLine('Thứ 5 ngày 30/12 dọn văn phòng',now).doubt,['ngày 30/12']);
});
test('Gõ không dấu: "moi" là "mới" khi có hạn, là "mỗi" khi là lịch, và luôn đổi được bằng một nút',()=>{
  check([
    ['dl bao cao khach moi thu 6 10h','Bao cao khach moi',T,{han:'01-01 10:00'}],
    ['gui mau thiet ke moi thu 4 trc 15h','Gui mau thiet ke moi',T,{han:'12-30 15:00'}],
    ['tap yoga moi t5 6h chieu','Tap yoga','weekdays:4',{gio:'18:00'}],
    ['Ký hợp đồng mới thứ 5','Ký hợp đồng mới','12-31'],
    ['Ký hợp đồng mỗi thứ 5','Ký hợp đồng','weekdays:4']
  ]);
  const x=choose(parseLine('gap khach moi t5 16h',now),true);
  assert.deepEqual([x.title,x.period,x.day,x.at],['Gap khach moi','once','2026-12-31',960]);
});
test('Câu có hai nghĩa thì mời đổi, không im lặng chọn thay',()=>{
  const swap=line=>{const x=parseLine(line,now),y=choose(x,true);return [clock(x.at),x.minutes,x.day.slice(5),'→',clock(y.at),y.minutes,y.day.slice(5)];};
  assert.deepEqual(swap('Kiểm kho 2h chiều nay'),['14:00',0,T,'→',null,120,T]);
  assert.deepEqual(swap('Chạy bộ 6h'),['18:00',0,T,'→','06:00',0,M]);
  assert.deepEqual(swap('Uống thuốc 7h'),['07:00',0,T,'→','19:00',0,T]);
  assert.deepEqual(swap('Báo cáo đầu tuần'),[null,0,T,'→',null,0,'01-04']);
  // Đã rõ thì không hỏi.
  for(const line of ['Họp 2h chiều nay','Uống thuốc 8h','Ăn sáng 9h30'])assert.equal(parseLine(line,now).alt,null,line);
});

// ---- G-05: mỗi họ lỗi có câu tương tự và câu dễ nhầm ngược lại. Không câu nào chép từ bộ 100 câu. ----
test('Hậu quả nói thay chữ hạn: "vì 17h khóa cổng" là hạn, "khóa cổng lúc 22h" là việc',()=>check([
  ['Nộp bài tập vì 16h thứ 5 khóa hệ thống','Nộp bài tập',T,{han:'12-31 16:00'}],
  ['Nhờ bác bảo vệ khóa cổng lúc 22h','Nhờ bác bảo vệ khóa cổng',T,{gio:'22:00'}],
  ['Đóng cửa hàng 21h','Đóng cửa hàng',T,{gio:'21:00'}],
  ['Mai kiểm tra khóa cổng','Kiểm tra khóa cổng',M]
]));
test('Gam và giờ: chỉ là gam khi đứng trước một thứ để cân',()=>check([
  ['Pha 8g cà phê','Pha 8g cà phê',T],
  ['Đi 7g chiều','Đi',T,{gio:'19:00'}],
  ['Họp nhóm 9g','Họp nhóm',T,{gio:'09:00'}]
]));
test('Số trong địa chỉ và tên phim ở lại trong tên; ngày thật vẫn được đọc',()=>{
  check([
    ['Đạp xe đường 3/2 lúc 6h chiều','Đạp xe đường 3/2',T,{gio:'18:00'}],
    ['Gặp ở đường 3/2 ngày 3/2','Gặp ở đường 3/2','02-03'],
    ['Xem phim Thứ Sáu Ngày 13','Xem phim Thứ Sáu Ngày 13',T],
    ['Xem phim thứ 7','Xem phim','01-02'],
    ['Gặp Hà cổng T3 lúc 9h','Gặp Hà cổng T3',T,{gio:'09:00'}],
    ['Gặp Hà T3 lúc 9h','Gặp Hà',M,{gio:'09:00'}]
  ]);
  assert.equal(parseLine('Ra cổng t3 họp',now).alt.text,'Đổi thành ngày mai');
});
test('Ngày của sự kiện nhường cho ngày của hạn; ngày vừa qua không bị hẹn sang năm',()=>{
  check([
    ['Đăng ký hội thảo 10/1 trước ngày 5/1','Đăng ký hội thảo 10/1',T,{han:'01-05'}],
    ['Hội thảo 10/1 9h','Hội thảo','01-10',{gio:'09:00'}],
    ['Đối chiếu hóa đơn 22/12','Đối chiếu hóa đơn 22/12',T],
    ['22/12 đối chiếu hóa đơn','Đối chiếu hóa đơn 22/12',T],
    ['Đối chiếu hóa đơn 3/1','Đối chiếu hóa đơn','01-03']
  ]);
  assert.equal(choose(parseLine('Đối chiếu hóa đơn 22/12',now),true).day,'2027-12-22');
});
test('Không dấu: "mai" một mình vẫn là ngày mai, "moi" chỉ là lịch lặp khi đúng chỗ',()=>{
  check([
    ['mai di kham','Di kham',M],
    ['mua sua mai 45p','Mua sua',M,{phut:45}],
    ['gap chi mai 9h','Gap chi mai',T,{gio:'09:00'}],
    ['mua do moi ngay mai','Mua do moi',M],
    ['hoc bai moi tuan sau','Hoc bai moi','01-04'],
    ['mua dep moi','Mua dep moi',T]
  ]);
  // "be mai" là bé Mai hay ngày mai: giữ tên, mời đổi.
  const child=choose(parseLine('mua sua cho be mai',now),true);
  assert.deepEqual([child.title,child.day],['Mua sua cho be','2026-12-29']);
  const daily=parseLine('chay bo moi ngay',now);
  assert.deepEqual([daily.period,choose(daily,true).period,choose(daily,true).title],['daily','once','Chay bo moi ngay']);
});
test('Giờ có buổi đã qua lâu thì sang mai và mời giữ hôm nay; vừa qua thì giữ nguyên',()=>{
  const at=new Date(2026,11,28,15,30);
  const late=parseLine('Gọi khách 8h sáng',at);
  assert.deepEqual([late.day,late.at,choose(late,true).day],['2026-12-29',480,'2026-12-28']);
  const just=parseLine('Gọi khách 3h chiều',at);
  assert.deepEqual([just.day,just.at],['2026-12-28',900]);
  assert.equal(parseLine('Hôm nay gọi khách 8h sáng',at).day,'2026-12-28');
});
test('Nộp, gửi, thanh toán có giờ thì mời đổi thành hạn; việc phải có mặt thì không',()=>{
  const x=choose(parseLine('Đóng tiền điện 9h sáng mai',now),true);
  assert.deepEqual([x.at,x.by,x.due,x.day],[null,540,'2026-12-29','2026-12-28']);
  assert.equal(parseLine('Đón con 5h chiều mai',now).alt,null);
});
test('Mở sửa rồi lưu lại không dời ngày, kể cả khi giờ hẹn hoặc giờ hạn hôm nay đã qua',()=>{
  const at=new Date(2026,11,30,15,30),blank=parseLine('Việc',at);
  for(const hour of [null,540,840,1200])for(const due of ['','2026-12-30','2026-12-31','2027-12-01'])for(const by of [null,480,1020])for(const day of ['2026-12-28','2026-12-30','2026-12-31'])for(const minutes of [0,45]){
    if(by!==null&&!due||due&&day>due)continue;
    const item={...blank,title:'Gửi hồ sơ',at:hour,due,by,day,minutes},line=writeLine(item,at),back=parseLine(line,at);
    for(const k of ['title','day','at','minutes','due','by'])assert.equal(back[k],item[k],line+' → '+k);
  }
});
test('Việc chen ngang đang diễn ra: bắt đầu từ bây giờ, mốc sau là lúc tan',()=>{
  const at=new Date(2026,11,28,14,7);
  for(const line of ['Họp từ bây giờ tới 16h','Đang họp tới 16h','Họp ngay bây giờ tới 4h','hop tu bay gio toi 16h']){
    const x=parseLine(line,at);
    assert.deepEqual([x.title.toLocaleLowerCase('vi').slice(-3),x.day,clock(x.at),x.minutes,x.due],[x.title.endsWith('Hop')?'hop':'họp','2026-12-28','14:05',115,''],line);
  }
  assert.deepEqual([choose(parseLine('Họp đột xuất 2 tiếng',at),true).at],[845]);
  // Không phải việc chen ngang.
  assert.deepEqual([parseLine('Đang viết báo cáo hạn 16h',at).due,parseLine('Đăng bài tới 16h',at).by],['2026-12-28',960]);
  assert.equal(parseLine('Từ giờ bỏ thuốc',at).at,null);
  assert.equal(parseLine('gap khach 20p',at).alt,null);
});
test('Chữ "chính" không phải chín giờ, "tiến độ" giữ nguyên chữ, "gấp" ở cuối là gấp',()=>{
  check([
    ['Báo cáo tài chính 2h','Báo cáo tài chính',T,{phut:120}],
    ['Làm thủ tục hành chính','Làm thủ tục hành chính',T],
    ['Họp chín giờ','Họp',T,{gio:'09:00'}],
    ['Báo cáo tiến độ 17h','Báo cáo tiến độ',T,{gio:'17:00'}],
    ['Làm độ 45 phút','Làm',T,{phut:45}]
  ]);
  assert.equal(parseLine('Gửi báo giá gấp',now).priority,'Cao');
  for(const t of ['Gấp quần áo','Mua ghế gấp','Sửa xe đạp gấp','Xếp giấy gấp','Lưu số khẩn cấp']){
    assert.equal(parseLine(t,now).title,t);assert.equal(parseLine(t,now).priority,'Vừa');
  }
});
