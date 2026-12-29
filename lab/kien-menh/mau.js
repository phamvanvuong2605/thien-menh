// Sáu hành trình kiểm định. Đây là DỮ LIỆU do người làm công trình viết ra để thử khung,
// không phải câu chuyện của người thật và không phải chức năng. Xóa tệp này, engine vẫn y nguyên.
// b: một bước (mở rồi đóng). mong: tầng mà khung PHẢI chỉ ra ngay sau bước ấy; tests/ kiểm từng dòng.
import {trong,ghi,dung,khaiLo,themNgay} from './engine/ban.js';

const B=(tuan,dk,kieu,viec,cach,lam,kq,muc,gio,ke,mong,them={})=>({tuan,b:{dk,kieu,viec,cach,lam,kq,muc,gio,...them},ke,mong});
export const MAU=[
 {id:'ngoai-ngu',ten:'Nói được một ngoại ngữ',nguoi:'Hai năm học qua ứng dụng, vẫn chưa nói được.',
  chi:{text:'Nói chuyện được với nhà vợ bằng tiếng Hàn',canh:'Ngồi hết bữa cơm Tết mà không cần vợ dịch',giu:'Buổi tối của hai con',phan:'tinh-huong',gio:5},
  b:[
   B(0,'k-muon','cham','Gọi cho mẹ vợ mười phút, không nhờ ai dịch','gọi thử','du','dat',2,1,'Ngượng, nhưng muốn gọi lại. Điều này là của mình thật.','tiep-tuc'),
   B(1,'k-loi','do','Ghi âm năm phút nói về một ngày của mình','ghi âm','du','khong',2,1,'Hai năm học, nói được sáu câu. Đau, nhưng từ nay có mốc.','phuong-phap'),
   B(3,'k-loi','thu','Ba mươi phút ứng dụng mỗi tối trong hai tuần','ứng dụng từ vựng','du','khong',2,7,'Làm đủ mười bốn buổi. Ghi âm lại: bảy câu. Không phải do lười.','phuong-phap'),
   B(6,'k-loi','thu','Gọi mười lăm phút, ba tối một tuần, chỉ nói một chuyện','nói thật mỗi tuần','du','dat',2,5,'Mười chín câu. Ít giờ hơn mà nhúc nhích.','tiep-tuc'),
   B(14,'k-loi','luyen','Tám tuần gọi đều, mỗi tuần một chuyện mới','nói thật mỗi tuần','du','dat',3,20,'Mẹ vợ tự gọi lại để kể tiếp chuyện dở. Không ai nhắc bà làm vậy.','tiep-tuc')]},
 {id:'chuyen-gia',ten:'Thành người giỏi thật trong nghề',nguoi:'Mười hai năm làm kế toán, việc nào cũng quen tay.',
  chi:{text:'Trở thành người mà nơi khác phải tìm tới khi gặp ca thuế khó',canh:'Người lạ gọi tới hỏi vì nghe tên',phan:'dong-nghe',gio:6},
  b:[
   B(0,'k-muon','cham','Ngồi trọn một buổi với hồ sơ tranh chấp dày ba trăm trang','đọc hồ sơ','du','dat',2,4,'Mệt mà quên giờ ăn.','tiep-tuc'),
   B(1,'k-noi-dung','do','Đếm việc trong ba tháng mà lúc nhận mình chưa biết cách làm','đếm việc','du','khong',1,1,'Không việc nào. Mười hai năm là một năm lặp lại mười hai lần.','phuong-phap'),
   B(5,'k-noi-dung','thu','Xin trưởng phòng giao ca khó','xin sếp','du','khong',3,3,'Ca khó luôn về tay người khác. Đã xin đủ hai lần.','phuong-phap'),
   B(9,'k-noi-dung','thu','Tự tìm ca khó trên mạng để giải','tự tìm đề','du','khong',2,10,'Giải xong không biết đúng hay sai, vì không ai xem.','dieu-kien'),
   B(12,'k-noi-dung','muon','Đỡ phần rà số liệu cho một văn phòng luật chuyên tranh chấp','đỡ việc cho nơi có ca khó','du','dat',3,8,'Họ nhận. Mỗi tuần được ngồi cạnh một ca thật.','tiep-tuc')]},
 {id:'san-pham',ten:'Dựng một thứ có người trả tiền',nguoi:'Đang đi làm, muốn mở dịch vụ của mình.',
  chi:{text:'Mở dịch vụ cơm bệnh lý giao tận nhà, đủ sống sau hai năm',canh:'Ba mươi nhà đặt đều mỗi tuần',giu:'Khoản tiền học của con',phan:'nguoi-dung',gio:12},
  b:[
   B(0,'k-can','do','Hỏi năm nhà có người bệnh: tuần rồi họ xoay bữa ăn ra sao','hỏi chuyện đã xảy ra','du','dat',3,4,'Bốn nhà nấu hai nồi. Một nhà thuê người, trả mỗi tháng ba triệu.','tiep-tuc'),
   B(2,'k-tra-gia','do','Mời ba nhà trả trước một tuần cơm','mời trả trước','du','khong',3,3,'Ai cũng khen, không ai trả. Tiếng khen không nuôi được bếp.','phuong-phap'),
   B(5,'k-tra-gia','thu','Bán riêng bữa trưa cho người chạy thận, giao tại viện','gói hẹp cho một bệnh','du','dat',3,16,'Chín người trả tiền ngay tuần đầu.','tiep-tuc'),
   B(9,'k-nhip','do','Tính số tháng trụ được với mức chi thật','tính tiền trụ','du','khong',2,2,'Bốn tháng, nếu nghỉ việc ngay. Vậy chưa nghỉ.','phuong-phap')]},
 {id:'thieu-dieu-kien',ten:'Khát vọng lớn, tay chưa có gì',nguoi:'Giáo viên vùng cao, lương vừa đủ sống.',
  chi:{text:'Trẻ ba bản quanh trường đều được đọc sách mỗi tuần',canh:'Bọn trẻ tự mở tủ sách khi không có thầy cô',phan:'cong-dong',gio:4},
  b:[
   B(0,'k-muon','cham','Ngồi đọc với sáu đứa trẻ trọn một chiều thứ bảy','ngồi đọc cùng','du','dat',2,3,'Hết chiều không đứa nào về.','tiep-tuc'),
   B(4,'k-ro','thu','Viết đơn xin xã cấp một phòng','xin phòng','du','khong',3,6,'Không có phòng, không có kinh phí.','phuong-phap'),
   B(9,'k-ro','thu','Viết lại đề án, thêm số liệu, gửi huyện','xin huyện','du','khong',3,14,'Đủ hai cách. Cánh cửa này không mở bằng đơn.','dieu-kien'),
   B(11,'k-ro','muon','Nhờ ba nhà có hiên rộng, mỗi nhà giữ một thùng sách','mượn hiên nhà','du','dat',3,3,'Hóa ra điều cần không phải căn phòng, mà là chỗ không ai cấm.','tiep-tuc'),
   B(16,'k-loi','trinh','Vắng hai tuần, nhờ người đếm số lượt mượn','vắng để xem','du','dat',4,1,'Bốn mươi mốt lượt khi không có cô.','tiep-tuc')]},
 {id:'nhieu-nam',ten:'Nhiều năm gắng sức, ít tiến',nguoi:'Bốn năm viết tiểu thuyết, năm bản thảo dở.',
  chi:{text:'Viết xong một cuốn tiểu thuyết có người lạ đọc hết',canh:'Một người không quen viết thư hỏi về nhân vật',phan:'tac-pham',gio:7},
  b:[
   B(0,'k-noi-dung','do','Đếm trong bốn năm có mấy thứ đã viết xong và đưa cho người khác','đếm bản đã xong','du','khong',1,1,'Không thứ nào. Bốn trăm nghìn chữ, không một dấu chấm hết.','phuong-phap'),
   B(3,'k-noi-dung','thu','Mỗi sáng năm trăm chữ, tiếp bản thứ năm','chỉ tiêu chữ mỗi ngày','mot-phan','khong',1,6,'Được bốn buổi. Lần này không kết tội cách viết.','thuc-hanh',{canTro:'qua-lon'}),
   B(5,'k-noi-dung','thu','Viết trọn một truyện hai nghìn chữ, phải có chữ hết','bản nhỏ có kết','du','dat',2,8,'Lần đầu biết cảm giác viết đoạn cuối.','tiep-tuc'),
   B(8,'k-phan-hoi','do','Đưa cho hai người lạ trong nhóm đọc, hỏi họ dừng ở đâu','đưa người lạ đọc','du','dat',3,2,'Một người dừng ở trang ba và nói vì sao. Đáng hơn bốn năm tự đoán.','tiep-tuc')]},
 {id:'chua-nhan-ra',ten:'Chưa biết mình có thể làm nên điều gì',nguoi:'Bốn mươi sáu tuổi, thợ may gia công, nói mình chẳng giỏi gì.',
  von:['Hàng xóm hay nhờ sửa quần áo cho người ngồi xe lăn'],phep:['bac-cau','ban-nho','nhap-mon','doi-hinh'],
  chi:{text:'Tìm xem việc sửa đồ cho người ngồi xe lăn có thể thành điều lớn hơn không',phan:'nguoi-dung',gio:6},
  b:[
   B(0,'k-can','do','Hỏi năm người ngồi xe lăn: lần gần nhất mặc đồ mới, họ khổ ở đâu','hỏi chuyện đã xảy ra','du','dat',3,5,'Cả năm người đều tự cắt lưng quần. Việc mình coi là vặt lại không ai làm.','tiep-tuc'),
   B(4,'p-von','trinh','May ba chiếc quần theo dáng ngồi, bán đúng giá','bán bản đầu','du','dat',3,18,'Bán hết. Hai người đặt thêm cho bạn.','tiep-tuc'),
   B(6,'k-muon','cham','May liền mười chiếc giống nhau trong một tuần','sống thử phần chán nhất','du','khong',2,20,'Chán tới mức bỏ cơm. Nhưng tuần ấy cũng đang mệt.','chua-do'),
   B(8,'k-muon','cham','May mười chiếc nữa, sau khi đã nghỉ','sống thử phần chán nhất','du','khong',2,20,'Vẫn vậy. Mình không muốn thành xưởng. Điều mình thích là ngồi với từng người để tìm ra chỗ họ khổ.','khat-vong')]}
];

// Dựng bản đồ của một hành trình tới hết tuần cho trước. moc: gọi sau mỗi bước (dùng khi kiểm).
export function dungMau(m,goc,den=1e9,moc=()=>{}){
  let ban=ghi(trong(),{loai:'lap-chi',ngay:goc,...m.chi},...(m.von??[]).map((text,i)=>({loai:'them-von',ngay:goc,id:'v'+i,text})));
  ban=ghi(ban,...khaiLo(dung(ban).chi,goc,m.phep??null));
  m.b.forEach((x,i)=>{
    if(x.tuan>den)return;
    const ngay=themNgay(goc,x.tuan*7),id='m'+i,b=x.b;
    ban=ghi(ban,{loai:'mo-thu',ngay,id,dk:b.dk,kieu:b.kieu,viec:b.viec,cach:b.cach,dat:'Theo dấu đã viết trước',bac:'Chưa tới dấu ấy',gio:b.gio,han:themNgay(ngay,14)},
      {loai:'dong-thu',ngay,id,lam:b.lam,kq:b.kq,muc:b.muc,gio:b.gio,loi:x.ke,canTro:b.canTro});
    moc(ban,x);
  });
  return ban;
}
