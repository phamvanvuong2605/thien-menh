// Lab01 · Cửa Hạ: hành trình 30 ngày và hậu ký của Hạ (hư cấu), chuyển từ LAB01_BA_MUOI_NGAY.md.
// Không lưu gì. Trạng thái dựng lại bằng replay(lựa chọn của người chơi), nên nhảy ngày nào cũng nhất quán.
// Ba loại nhịp:
//  - doi: đời thật của Hạ, chỉ để đọc. Không đổi trạng thái.
//  - tu: việc Hạ làm khi người chơi không xem (khắc, nung, đọc). Áp vào trạng thái như dữ liệu.
//  - lam: người chơi tự làm; lời và lựa chọn của Hạ điền sẵn, sửa được, tùy chọn thì bỏ qua được.
// Thế giới (dấu, Lệ, Bốc Tuần, Quy Lão, Cốt Kinh) chỉ đọc trạng thái, không đọc kịch bản: người chơi sửa lời
// hay đổi lựa chọn thì mọi phản hồi đi theo điều họ đã làm.
import * as L from './lich.js';
import {apply,fresh,leOf} from './manh.js';
import {noi} from './quy-lao.js';

export const BAT_DAU='2026-12-06';
export const nOf=day=>L.daysBetween('2026-12-05',day);
const N=n=>L.shiftDay(BAT_DAU,n-1);
const T=(n,clock)=>N(n)+'T'+clock;
const h=(hh,mm=0)=>hh+mm/60;

export const NHAN_VAT={ten:'Hạ',tuoi:31,nghe:'Kế toán tổng hợp ở một công ty phân phối thiết bị nhỏ',
  mach:['Chí (chưa khắc): một năm nữa chuyển sang phân tích dữ liệu','Năng · SQL: mua khóa bốn mươi bài, xem được bốn','Nếp · ngủ trước 23:30; đi bộ sau bữa tối',
    'Việc: báo cáo đột xuất, tờ khai thuế tháng 11, quyết toán cuối năm']};

export const CANH=[
  {n:1,ten:'Tối đầu tiên',tu:1,den:2,kiem:'Giá trị ngày đầu · chữ mờ · Quy Lão thức dậy · lần Khác đầu'},
  {n:2,ten:'Việc có hạn',tu:3,den:6,kiem:'Tiền nghiệm · hai lời một móc · sẹo trắng · mảnh nghỉ'},
  {n:3,ten:'Xương nhớ',tu:7,den:9,kiem:'Lệ · câu hỏi một lần rồi thành chữ mờ'},
  {n:4,ten:'Bốc Tuần I',tu:10,den:10,kiem:'Hai mép cạnh nhau · Cốt Kinh · Thử · mai tuần'},
  {n:5,ten:'Rùa ngủ, Đông chí',tu:11,den:17,kiem:'Nhịp sống Quy Lão · Thế · người chơi bẻ Thế'},
  {n:6,ten:'Trở về',tu:18,den:20,kiem:'Vệt nước · đêm sốt (trung thực) · Phục · Thu Mệnh · hốc nông'},
  {n:7,ten:'Dụng',tu:21,den:25,kiem:'Linh Văn · bóng binh',mocB:true},
  {n:8,ten:'Chí',tu:26,den:27,kiem:'Bả cốt · “cốt để làm gì” · nối ngược',mocB:true},
  {n:9,ten:'Truyện, Bốc Tuần III',tu:28,den:30,kiem:'Hốc chưa nứt · mảnh đầu và mảnh Dụng',mocB:true},
  {n:10,ten:'Hậu ký',tu:61,den:61,kiem:'Hồi Giáp · Lập Xuân',mocB:true},
];

const MAI1=T(11,'00:00').slice(0,10),MAI2=T(21,'00:00').slice(0,10),MAI3=T(31,'00:00').slice(0,10);
const nhieuKhoan=(start,ks,from,to)=>({type:'nhieu',acts:ks.map(k=>({type:'maiKhoan',start,k,from,to}))});

// Mỗi nhịp: canh, at (giờ tường), kind, act (lựa chọn của Hạ), hoi (lời dẫn), tuy (tùy chọn), sua (trường sửa được), cu (cử chỉ).
const B=[
  // 1 · Tối đầu tiên
  [1,T(1,'21:40'),'doi','Chủ nhật, 21:40, giờ Hợi. Hạ ba mươi mốt tuổi, kế toán. Ba tháng trước mua khóa SQL bốn mươi bài, mới xem được bốn. Tối nay Hạ mở Cốt Đài lần đầu.'],
  [1,T(1,'21:40'),'lam',{type:'loiMo',text:'Ta khắc điều ta sẽ làm. Phần còn lại, lửa nói.'},{id:'n01-mo',hoi:'Lời mở đầu: một lần trong đời. Giữ, sửa, hoặc tự viết.',tuy:true,sua:'text'}],
  [1,T(1,'21:41'),'lam',{type:'khac',id:'b01',loi:'Mai ta xem xong hai bài SQL.'},{id:'n01-khac',hoi:'Khắc một lời: điều ngươi định làm. Tiền từ (ngày, giờ) tự khắc.',sua:'loi'}],
  [1,T(1,'21:42'),'ui',null,{id:'n01-lat',hoi:'Lật mảnh xương. Mặt sau có một dòng khắc dở.',tuy:true,cu:'lat'}],
  [1,T(1,'21:42'),'lam',{type:'sau',id:'b01',field:'chuong',text:'Lúc tắm xong, ngồi vào ghế là buồn ngủ.'},{id:'n01-chuong',hoi:'Viết tiếp dòng mờ, nếu muốn.',tuy:true,sua:'text'}],
  [1,T(1,'21:43'),'lam',{type:'sau',id:'b01',field:'khi',text:'Khi về đến nhà, ta học trước khi tắm.'},{id:'n01-khi',hoi:'Dòng mờ thứ hai hiện ra: “Khi…, ta…”.',tuy:true,sua:'text'}],
  [1,T(1,'21:44'),'lam',{type:'khoan',id:'b01',ngay:N(2),from:h(18,30),to:h(19,30)},{id:'n01-khoan',hoi:'Kéo một hốc trên vành Thiên Bàn: lúc nào làm.',tuy:true,cu:'khoan'}],
  [1,T(1,'21:45'),'doi','⟲ Hạ đổi một thói quen nhỏ: học trước khi tắm. Trước đây: tắm, ăn, 21:00 mới mở máy, rồi ngủ gật.'],
  [1,T(2,'19:27'),'lam',{type:'nung',ref:'b01',from:T(2,'18:52'),phut:35,cach:'gio'},{id:'n02-nung',hoi:'Thứ Hai, 18:52. Hạ ngồi học, bấm giờ. Chạm để lửa chạm xương.',sua:'phut'}],
  [1,T(2,'19:30'),'doi','Hạ xem được một bài rưỡi.'],
  [1,T(2,'22:10'),'lam',{type:'doc',id:'b01',qua:'khac',hoc:'da'},{id:'n02-doc',hoi:'22:10. Đọc mảnh: Quả hay Khác?',sua:'doc'}],
  [1,T(2,'22:11'),'lam',{type:'lam',id:'b01',cho:'mep',text:'Phút 15 bài hai. Ngồi xem là buồn ngủ.'},{id:'n02-mep',hoi:'Mực lam ở mép xương, nếu muốn.',tuy:true,sua:'text'}],
  // 2 · Việc có hạn
  [2,T(3,'07:30'),'tu',{type:'khac',id:'b03',lai:'b01',loi:'Tối nay ta học xong bài hai.'},'Thứ Ba sáng: khắc lại lời SQL, giữ hốc cũ.'],
  [2,T(3,'07:31'),'tu',{type:'khac',id:'b03w',loi:'Chiều nay ta đi bộ hai mươi phút.'},'…và một lời đi bộ.'],
  [2,T(3,'19:00'),'tu',{type:'nung',ref:'b03',from:T(3,'18:30'),phut:30,cach:'gio'},'18:30 học ba mươi phút, xong bài hai.'],
  [2,T(3,'21:00'),'tu',{type:'doc',id:'b03',qua:'qua',hoc:'da'},'Đọc lời SQL: Quả.'],
  [2,T(3,'21:01'),'tu',{type:'doc',id:'b03w',qua:'khac'},'Trời mưa, không đi bộ. Đọc: Khác.'],
  [2,T(4,'08:15'),'doi','Thứ Tư, 08:15. Giám đốc cần báo cáo chênh lệch tồn kho trước thứ Sáu.'],
  [2,T(4,'08:15'),'lam',{type:'khac',id:'b04',loi:'Thứ Sáu ta nộp báo cáo chênh lệch tồn kho.'},{id:'n04-khac',hoi:'Khắc lời cho việc mới.',sua:'loi'}],
  [2,T(4,'08:16'),'lam',{type:'sau',id:'b04',field:'chuong',text:'Kho chưa gửi số kiểm kê thực tế.'},{id:'n04-chuong',hoi:'Mặt sau: “Nếu không thành, vết nứt bắt đầu từ…”',tuy:true,sua:'text'}],
  [2,T(4,'08:17'),'lam',{type:'sau',id:'b04',field:'khi',text:'Khi mở máy sáng nay, ta nhắn kho xin số, hạn trưa mai.'},{id:'n04-khi',hoi:'“Khi…, ta…”',tuy:true,sua:'text'}],
  [2,T(4,'08:20'),'doi','⟲ 08:20 Hạ nhắn kho xin số, thay vì phát hiện thiếu vào sáng thứ Sáu.'],
  [2,T(4,'08:22'),'lam',{type:'khac',id:'b04s',loi:'Tối nay ta học bài ba.'},{id:'n04-khac2',hoi:'Mảnh thứ hai trên cùng móc: mỗi lời một mảnh.',sua:'loi'}],
  [2,T(4,'08:23'),'lam',{type:'khoan',id:'b04s',ngay:N(4),from:19,to:h(19,30)},{id:'n04-khoan',hoi:'Kéo hốc cho lời học.',tuy:true,cu:'khoan'}],
  [2,T(4,'19:30'),'tu',{type:'nung',ref:'b04s',from:T(4,'19:02'),phut:25,cach:'gio'},'19:02 học hai mươi lăm phút.'],
  [2,T(4,'21:00'),'tu',{type:'doc',id:'b04s',qua:'qua',hoc:'da'},'Đọc lời học: Quả.'],
  [2,T(5,'07:40'),'tu',{type:'khac',id:'b05w',lai:'b03w'},'Thứ Năm sáng: khắc lại lời đi bộ, một chạm.'],
  [2,T(5,'17:40'),'lam',{type:'nung',ref:'b04',from:T(5,'14:00'),phut:90,cach:'tay'},{id:'n05-tay',hoi:'Chiều làm báo cáo chín mươi phút ở công ty, không bấm giờ. Ghi tay lửa vào mảnh báo cáo.',sua:'phut'}],
  [2,T(5,'21:30'),'tu',{type:'doc',id:'b05w',qua:'khac'},'Về muộn, không đi bộ. Đọc: Khác.'],
  [2,T(6,'10:30'),'doi','Thứ Sáu, 10:30. Hạ nộp báo cáo.'],
  [2,T(6,'10:31'),'lam',{type:'doc',id:'b04',qua:'qua'},{id:'n06-doc',hoi:'Đọc mảnh báo cáo, mở từ thứ Tư.',sua:'doc'}],
  [2,T(6,'10:32'),'lam',{type:'chuong',id:'b04',cach:'lang'},{id:'n06-chuong',hoi:'Kho gửi số từ hôm thứ Năm. Chạm vết Chướng tro: trở ngại đã đến, hay lặng?',tuy:true,sua:'chuong'}],
  [2,T(6,'21:00'),'lam',{type:'khac',id:'b06',kind:'nghi',loi:'Hai ngày này ta về quê giỗ ông. Xương nghỉ.'},{id:'n06-nghi',hoi:'Tối. Khắc một mảnh nghỉ.',sua:'loi'}],
  // 3 · Xương nhớ
  [3,T(8,'21:30'),'doi','Chủ nhật, 21:30. Hạ về nhà sau hai ngày ở quê.'],
  [3,T(8,'21:31'),'lam',{type:'khac',id:'b08',loi:'Tối mai ta học bài bốn.'},{id:'n08-khac',hoi:'Khắc lời cho ngày mai.',sua:'loi'}],
  [3,T(8,'21:32'),'lam',{type:'giu',id:'b08',ids:'le'},{id:'n08-giu',hoi:'Mảnh cũ trồi lên cạnh mảnh mới. Game đoán cùng mạch theo chữ chung: giữ, hoặc hất mảnh nào sai.',tuy:true,cu:'le'}],
  [3,T(8,'21:33'),'lam',{type:'khoan',id:'b08',ngay:N(9),from:h(18,45),to:h(19,30)},{id:'n08-khoan',hoi:'Kéo hốc.',tuy:true,cu:'khoan'}],
  [3,T(9,'19:22'),'lam',{type:'nung',ref:'b08',from:T(9,'19:05'),phut:17,cach:'gio'},{id:'n09-nung',hoi:'Thứ Hai, 19:05 Hạ học. 19:20 tin nhắn nhóm kế toán.',sua:'phut'}],
  [3,T(9,'21:00'),'lam',{type:'doc',id:'b08',qua:'khac',hoc:'da'},{id:'n09-doc',hoi:'Đọc mảnh.',sua:'doc'}],
  [3,T(9,'21:01'),'lam',{type:'lam',id:'b08',cho:'mep',text:'Tin nhắn nhóm kế toán.'},{id:'n09-mep',hoi:'Nếu mép xương có chữ mờ, viết bằng mực lam.',tuy:true,sua:'text'}],
  // 4 · Bốc Tuần I
  [4,T(10,'12:30'),'doi','Thứ Ba, Quý Hợi, 12:30. Nghỉ trưa. Sáng nay các mảnh trên xà khẽ rung, như có gió: chỉ ai mở mới thấy.'],
  [4,T(10,'12:30'),'lam',{type:'boc',start:N(1)},{id:'n10-boc',hoi:'Ngày Quý. Mở Bốc Tuần: mười ngày hạ xuống quanh đài.'}],
  [4,T(10,'12:31'),'ui',null,{id:'n10-xem',hoi:'Nhìn các mảnh quanh đài. Dòng mực lam nào nằm cạnh nhau?',tuy:true,cu:'xem'}],
  [4,T(10,'12:32'),'lam',{type:'kinhDoc',id:'tuan'},{id:'n10-kinh',hoi:'Dây bó Cốt Kinh đã lỏng. Đọc một thẻ, nếu muốn.',tuy:true,cu:'kinh'}],
  [4,T(10,'12:33'),'lam',{type:'kinhDoc',id:'co'},{id:'n10-kinh2',hoi:'Lật sang thẻ II, nếu muốn.',tuy:true,cu:'kinh'}],
  [4,T(10,'12:34'),'lam',{type:'kinhThu',id:'co',text:'Khi đóng sổ ngày xong lúc 17:00, ta mở bảng bán hàng và viết một câu SQL.'},{id:'n10-thu',hoi:'Chạm Thử: phép thử thành dòng “Khi…, ta…” cho lời kế tiếp.',tuy:true,sua:'text',cu:'kinh'}],
  [4,T(10,'12:35'),'lam',{type:'maiKhac',start:MAI1,loi:'Tuần Giáp Tý, ta viết năm câu SQL trên dữ liệu thật của công ty.'},{id:'n10-mai',hoi:'Sau đài, mai tuần Giáp Tý dựng lên. Khắc mệnh tuần, nếu muốn.',tuy:true,sua:'loi',cu:'mai'}],
  [4,T(10,'12:36'),'lam',{type:'maiSau',start:MAI1,field:'chuong',text:'Tờ khai thuế tháng 11, hạn thứ Hai 21.'},{id:'n10-maisau',hoi:'Mặt sau mai: “Nếu tuần này không thành, vết nứt bắt đầu từ…”',tuy:true,sua:'text',cu:'mai'}],
  [4,T(10,'12:37'),'lam',nhieuKhoan(MAI1,[0,1,2,7,8],h(17,10),h(17,40)),{id:'n10-maikhoan',hoi:'Khoan hốc vào các ô ngày của mai tuần.',tuy:true,cu:'mai'}],
  [4,T(10,'12:40'),'doi','⟲ Hạ chuyển giờ học sang 17:10 ở công ty, trên dữ liệu thật. ⟲ Hạ né ba ngày làm tờ khai thay vì hứa rồi vỡ.'],
  // 5 · Rùa ngủ, Đông chí
  [5,T(11,'17:45'),'tu',{type:'nung',ref:'mai-'+MAI1+'#0',from:T(11,'17:10'),phut:30,cach:'gio'},'Thứ Tư 17:10, ô Giáp Tý: truy vấn đầu tiên, ba lần lỗi mới chạy. Không cần khắc mảnh ngày.'],
  [5,T(12,'07:40'),'tu',{type:'khac',id:'b12w',lai:'b05w'},'Thứ Năm sáng: khắc lại lời đi bộ.'],
  [5,T(12,'17:40'),'tu',{type:'nung',ref:'mai-'+MAI1+'#1',from:T(12,'17:10'),phut:25,cach:'gio'},'17:10 ô Ất Sửu: đối chiếu công nợ, phát hiện một hóa đơn nhập trùng.'],
  [5,T(12,'21:00'),'tu',{type:'doc',id:'b12w',qua:'qua'},'Tối đi bộ với em gái. Đọc: Quả.'],
  [5,T(13,'07:40'),'tu',{type:'khac',id:'b13w',lai:'b12w'},'Thứ Sáu sáng: khắc lại lời đi bộ.'],
  [5,T(13,'21:30'),'tu',{type:'doc',id:'b13w',qua:'khac'},'Họp đến 18:00, bỏ SQL. Không đi bộ. Hốc Bính Dần nguyên: không xám đi, không đỏ lên.'],
  [5,T(15,'23:50'),'doi','Chủ nhật, 23:50, giờ Tý. Hạ đang lướt điện thoại trên giường, mở Cốt Đài để khắc việc thứ Hai.'],
  [5,T(15,'23:51'),'lam',{type:'khac',id:'b15',loi:'Mai ta nộp tờ khai trước 11 giờ.'},{id:'n15-khac',hoi:'Khắc lời cho ngày mai.',sua:'loi'}],
  [5,T(15,'23:52'),'lam',{type:'khoan',id:'b15',ngay:N(16),from:9,to:h(10,30)},{id:'n15-khoan',hoi:'Kéo hốc.',tuy:true,cu:'khoan'}],
  [5,T(15,'23:53'),'lam',{type:'khac',id:'b15s',loi:'Tối mai ta ngủ trước 23:30.'},{id:'n15-khac2',hoi:'Mảnh thứ hai.',sua:'loi'}],
  [5,T(15,'23:54'),'lam',{type:'sau',id:'b15s',field:'the',text:'1 giờ mới ngủ, vì lướt điện thoại trên giường.'},{id:'n15-the',hoi:'Lật mảnh: mặt sau hiện chữ mờ khác. Viết tiếp, nếu muốn.',tuy:true,sua:'text'}],
  [5,T(15,'23:55'),'lam',{type:'sau',id:'b15s',field:'khi',text:'Khi đánh răng xong, ta để điện thoại ở bàn làm việc và bật đồng hồ báo thức cũ.'},{id:'n15-khi',hoi:'“Khi…, ta…”',tuy:true,sua:'text'}],
  [5,T(15,'23:56'),'lam',{type:'khoan',id:'b15s',ngay:N(16),from:h(22,45),to:23},{id:'n15-khoan2',hoi:'Kéo hốc cho lời ngủ.',tuy:true,cu:'khoan'}],
  [5,T(15,'23:57'),'doi','⟲ Đồng hồ báo thức cũ: bỏ lý do duy nhất để mang điện thoại lên giường.'],
  [5,T(16,'10:20'),'tu',{type:'nung',ref:'b15',from:T(16,'09:05'),phut:75,cach:'gio'},'Thứ Hai 9:05–10:20: làm và nộp tờ khai.'],
  [5,T(16,'10:25'),'tu',{type:'doc',id:'b15',qua:'qua',hoc:'da'},'Đọc mảnh tờ khai: Quả.'],
  [5,T(16,'22:45'),'doi','22:45 Hạ để điện thoại ở bàn, bật đồng hồ cũ. Ngủ 23:20.'],
  [5,T(17,'07:10'),'doi','Thứ Ba, Canh Ngọ, Đông chí. 07:10.'],
  [5,T(17,'07:10'),'lam',{type:'doc',id:'b15s',qua:'qua',hoc:'da'},{id:'n17-doc',hoi:'Đọc mảnh ngủ. Mảnh có hốc: ghi thêm hốc đã làm hay chưa, nếu muốn.',sua:'doc'}],
  [5,T(17,'07:11'),'lam',{type:'be',id:'b15s'},{id:'n17-be',hoi:'Vệt tro ở mặt sau vẫn nguyên: game không tự bẻ. Ấn giữ để bẻ, nếu ngươi đọc nó như thế.',tuy:true,cu:'be'}],
  [5,T(17,'07:12'),'lam',{type:'cham'},{id:'n17-cham',hoi:'Chạm Quy Lão, nếu thấy lạ.',tuy:true,cu:'quy'}],
  [5,T(17,'07:13'),'lam',{type:'khac',id:'b17s',lai:'b15s',loi:'Tối nay ta ngủ trước 23:30.'},{id:'n17-lai',hoi:'Một chạm khắc lại mảnh ngủ cho tối nay, giữ hốc và mặt Thế.',sua:'loi'}],
  [5,T(17,'17:00'),'doi','Chiều Hạ sốt, về sớm. Tối ngủ 21:00, điện thoại vẫn trên giường. Hốc giờ Hợi không làm.'],
  // 6 · Trở về
  [6,T(18,'12:00'),'doi','Thứ Tư, thứ Năm: Hạ ốm, không mở. Thế giới vẫn chạy.'],
  [6,T(20,'10:00'),'lam',{type:'mo'},{id:'n20-mo',hoi:'Thứ Sáu, Quý Dậu, 10:00. Nghỉ ốm ở nhà, mở lần đầu sau ba ngày.'}],
  [6,T(20,'10:01'),'lam',{type:'doc',id:'b17s',qua:'qua',hoc:'chua'},{id:'n20-doc',hoi:'Đọc trễ mảnh ngủ đêm Đông chí. Hạ ngủ 21:00 vì sốt; hốc giờ Hợi không làm.',sua:'doc'}],
  [6,T(20,'10:03'),'lam',{type:'boc',start:MAI1},{id:'n20-boc',hoi:'Ngày Quý. Mở Bốc Tuần II.'}],
  [6,T(20,'10:04'),'lam',{type:'maiChuong',start:MAI1,cach:'qua'},{id:'n20-chuong',hoi:'Chạm vết Chướng thuế trên mai: đến, đã qua.',tuy:true,sua:'chuong',cu:'mai'}],
  [6,T(20,'10:05'),'lam',{type:'maiDoc',start:MAI1,qua:'khac',loi:'Hai câu. Câu hai tìm ra hóa đơn trùng. Ốm ba ngày.'},{id:'n20-maidoc',hoi:'Đọc mệnh tuần.',sua:'doc',cu:'mai'}],
  [6,T(20,'10:07'),'lam',{type:'thu',id:'b13w',text:'Mùa lạnh ta thôi đi bộ tối. Ra Giêng, đi bộ trưa ở công ty.'},{id:'n20-thu',hoi:'Thu Mệnh: ấn giữ mạch đi bộ, viết lời rút. Rút lời, không mài nó đi.',tuy:true,sua:'text',cu:'thu'}],
  [6,T(20,'10:09'),'lam',{type:'kinhDoc',id:'the'},{id:'n20-kinh',hoi:'Đêm sốt có tính là phá Thế không? Đọc thẻ IV, nếu muốn.',tuy:true,cu:'kinh'}],
  [6,T(20,'10:10'),'lam',{type:'kinhNghiem',id:'co',text:'Đổi từ ghế sofa sang bàn ở công ty lúc 17:10: hai lần, lửa không tắt.'},{id:'n20-nghiem',hoi:'Viết mặt Nghiệm của thẻ đang thử, nếu muốn.',tuy:true,sua:'text',cu:'kinh'}],
  [6,T(20,'10:12'),'lam',{type:'maiKhac',start:MAI2,loi:'Tuần Giáp Tuất, ta giữ mạch: mười phút SQL mỗi ngày làm việc, dù muộn.'},{id:'n20-mai',hoi:'Mai tuần Giáp Tuất dựng lên.',tuy:true,sua:'loi',cu:'mai'}],
  [6,T(20,'10:13'),'lam',{type:'maiSau',start:MAI2,field:'chuong',text:'Quyết toán năm, ngày nào cũng về muộn.'},{id:'n20-maisau',hoi:'Mặt sau mai.',tuy:true,sua:'text',cu:'mai'}],
  [6,T(20,'10:14'),'lam',nhieuKhoan(MAI2,[0,2,3,4,5],h(17,10),h(17,20)),{id:'n20-maikhoan',hoi:'“Hôm nay hốc nông. Nông cũng là hốc.” Khoan năm hốc mười phút.',tuy:true,cu:'mai'}],
  [6,T(20,'10:15'),'doi','⟲ Hốc nông thay vì bỏ hẳn trong mười ngày quyết toán. ⟲ Rút lời đi bộ tối, đổi sang buổi trưa sau Tết.'],
  // 7 · Dụng (Mốc B)
  [7,T(21,'13:15'),'tu',{type:'nung',ref:'mai-'+MAI2+'#0',from:T(21,'13:00'),phut:10,cach:'gio'},'Thứ Bảy 13:00 ở công ty: mười phút SQL.'],
  [7,T(23,'08:00'),'tu',{type:'khac',id:'b23s',lai:'b17s'},'Thứ Hai sáng: khắc lại mảnh ngủ.'],
  [7,T(23,'19:55'),'tu',{type:'nung',ref:'mai-'+MAI2+'#2',from:T(23,'19:40'),phut:12,cach:'gio'},'19:40 ở công ty, mười hai phút: truy vấn bút toán ngân hàng chưa khớp quá 30 ngày, giúp chính việc quyết toán.'],
  [7,T(24,'20:10'),'doi','Thứ Ba 20:10: quá mệt, bỏ. Hốc Đinh Sửu nguyên.'],
  [7,T(25,'18:30'),'doi','Thứ Tư, 18:30. Giám đốc cần gấp danh sách khách quá hạn theo nhóm tuổi nợ để lập dự phòng. Cách cũ: ghép ba bảng tính, mất gần một ngày.'],
  [7,T(25,'19:30'),'lam',{type:'nung',ref:'mai-'+MAI2+'#4',from:T(25,'18:45'),phut:45,cach:'gio'},{id:'n25-nung',hoi:'Bấm giờ trên ô Mậu Dần (hốc nông mười phút).',sua:'phut'}],
  [7,T(25,'19:31'),'doi','19:30 gửi đi. Giám đốc nhắn: “Sao em làm nhanh vậy?”'],
  [7,T(25,'19:35'),'lam',{type:'dung',ref:'mai-'+MAI2+'#4',text:'Báo cáo tuổi nợ bằng SQL, xong trong một giờ.'},{id:'n25-dung',hoi:'Viết một dòng, rồi đóng ấn 用 Dụng nếu việc luyện đã được dùng vào việc thật. Chỉ ngươi biết điều đó.',tuy:true,sua:'text',cu:'mai'}],
  // 8 · Chí
  [8,T(27,'09:30'),'doi','Thứ Sáu 01/01/2027, Canh Thìn, 9:30. Thế giới không đánh dấu năm mới dương lịch; Hạ tự chọn hôm nay.'],
  [8,T(27,'09:31'),'lam',{type:'chi',loi:'Ngày này năm sau, ta làm công việc phân tích dữ liệu.'},{id:'n27-chi',hoi:'Chạm bả cốt cao sau đài, thứ đã đứng đó từ ngày đầu. Khắc chí, nếu muốn.',tuy:true,sua:'loi',cu:'chi'}],
  [8,T(27,'09:32'),'lam',{type:'chiCoDe',text:'Để giúp người khác quyết định bằng số thật, không chỉ khớp sổ.'},{id:'n27-code',hoi:'Trả lời, nếu muốn.',tuy:true,sua:'text',cu:'chi'}],
  [8,T(27,'09:33'),'lam',{type:'nhieu',acts:[{type:'noi',ref:'mai-'+MAI1},{type:'noi',ref:'mai-'+MAI2+'#4'}]},{id:'n27-noi',hoi:'Nối: mai tuần Giáp Tý và ô Mậu Dần lên bả cốt.',tuy:true,cu:'chi'}],
  [8,T(27,'09:35'),'lam',{type:'khac',id:'b27',loi:'Tuần sau ta xin sếp giao một việc báo cáo bằng SQL.'},{id:'n27-khac',hoi:'Mảnh ngày.',sua:'loi'}],
  [8,T(27,'09:36'),'lam',{type:'sau',id:'b27',field:'chuong',text:'Ngại mở lời.'},{id:'n27-chuong',hoi:'Mặt sau.',tuy:true,sua:'text'}],
  [8,T(27,'09:37'),'lam',{type:'sau',id:'b27',field:'khi',text:'Khi gửi báo cáo tuổi nợ lần hai, ta hỏi luôn.'},{id:'n27-khi',hoi:'“Khi…, ta…”',tuy:true,sua:'text'}],
  [8,T(27,'09:38'),'lam',{type:'doc',id:'b23s',qua:'khac',hoc:'chua'},{id:'n27-doc',hoi:'Đọc trễ mảnh ngủ thứ Hai: về 21:30, lướt điện thoại, ngủ 0:40.',sua:'doc'}],
  // 9 · Truyện, Bốc Tuần III
  [9,T(28,'23:40'),'doi','Thứ Bảy 23:40. Hạ mở xem bả cốt. Quy Lão ngủ. Hạ tắt máy, đi ngủ.'],
  [9,T(29,'12:10'),'lam',{type:'cham'},{id:'n29-truyen',hoi:'Chủ nhật, giờ Ngọ. Quy Lão phơi nắng trên đá. Chạm ông: lần đầu có lựa chọn Kể chuyện.',tuy:true,cu:'truyen'}],
  [9,T(29,'20:00'),'tu',{type:'khac',id:'b29s',lai:'b23s'},'Tối: khắc lại mảnh ngủ.'],
  [9,T(29,'23:15'),'doi','Hạ làm hốc, ngủ 23:10.'],
  [9,T(30,'12:15'),'lam',{type:'boc',start:MAI2},{id:'n30-boc',hoi:'Thứ Hai, Quý Mùi, 12:15. Mở Bốc Tuần III.'}],
  [9,T(30,'12:16'),'lam',{type:'maiDoc',start:MAI2,qua:'qua',loi:'Ba lần mười phút, một lần thành báo cáo thật.'},{id:'n30-maidoc',hoi:'Đọc mệnh tuần.',sua:'doc',cu:'mai'}],
  [9,T(30,'12:18'),'lam',{type:'kinhDoc',id:'cot'},{id:'n30-kinh',hoi:'Đọc thẻ, nếu muốn.',tuy:true,cu:'kinh'}],
  [9,T(30,'12:20'),'lam',{type:'doc',id:'b29s',qua:'qua',hoc:'da'},{id:'n30-doc',hoi:'Đọc mảnh ngủ đêm qua.',sua:'doc'}],
  [9,T(30,'12:22'),'lam',{type:'maiKhac',start:MAI3,loi:'Tuần Giáp Thân, ta làm báo cáo tuổi nợ thành mẫu dùng mỗi tháng.'},{id:'n30-mai',hoi:'Mai tuần Giáp Thân.',tuy:true,sua:'loi',cu:'mai'}],
  [9,T(30,'12:25'),'doi','Mảnh xin việc ngày Canh Thìn vẫn để ngỏ. Hết ba mươi ngày, không phải lời nào cũng khép.'],
  // 10 · Hậu ký
  [10,T(61,'09:00'),'doi','Thứ Năm 04/02/2027, Giáp Dần. Lập Xuân lúc 08:43.'],
  [10,T(61,'09:01'),'lam',{type:'mo'},{id:'n61-mo',hoi:'Mở Cốt Đài.'}],
];

export const NHIP=B.map((b,i)=>{
  const [canh,at,kind,x,y]=b;
  if(kind==='doi')return {i,id:'d'+i,canh,at,kind,text:x};
  if(kind==='tu')return {i,id:'t'+i,canh,at,kind,act:x,text:y};
  return {i,canh,at,kind,act:x,...y};
});
export const nhipCanh=n=>NHIP.filter(b=>b.canh===n);
export const dauCanh=n=>NHIP.findIndex(b=>b.canh===n);

// Giải các tham chiếu động trong lựa chọn của Hạ ở thời điểm áp dụng (không ghim theo kịch bản).
function resolve(s,act){
  if(act?.type==='giu'&&act.ids==='le')return {...act,ids:leOf(s,act.id).map(o=>o.id)};
  return act;
}
// Một bước: áp thao tác, rồi để Quy Lão chọn lời (nếu có).
export function step(s,act,at){
  act=resolve(s,act);
  if(act?.type==='nhieu'){
    let cur=s;const events=[],errs=[];let loi=null;
    for(const a of act.acts){const r=step(cur,a,at);cur=r.state;events.push(...r.events);if(r.err)errs.push(r.err);loi??=r.loi;}
    return {state:cur,events,loi,err:errs[0]??null};
  }
  const r=apply(s,act,at);
  if(r.loi)return {state:s,events:[],loi:null,err:r.loi};
  const q=noi(r.state,r.events,at,{cham:act.type==='cham'});
  return {state:q.state,events:r.events,loi:q.loi,err:null};
}
// chon[id]: {bo:true} bỏ qua · {act} lựa chọn của người chơi.
// chon['_'+i]: {them:[{act,at}]} việc người chơi tự làm thêm trước nhịp i (khám phá tự do trong cảnh).
export function replay(chon={},upto=NHIP.length){
  let s=fresh();
  const log=[];
  const them=i=>{for(const x of chon['_'+i]?.them??[]){const r=step(s,x.act,x.at??NHIP[Math.min(i,NHIP.length-1)].at);s=r.state;log.push({b:NHIP[Math.min(i,NHIP.length-1)],act:x.act,them:true,...r});}};
  for(const b of NHIP.slice(0,upto)){
    them(b.i);
    const c=b.id?chon[b.id]:null;
    if(b.kind==='lam'||b.kind==='tu'){
      const act=c?.bo?null:c?.act??b.act;
      if(act){const r=step(s,act,b.at);s=r.state;log.push({b,act,...r});}
      else log.push({b,act:null,bo:true,events:[]});
    }else log.push({b,events:[],bo:Boolean(c?.bo)});
  }
  them(upto);
  return {state:s,log};
}
