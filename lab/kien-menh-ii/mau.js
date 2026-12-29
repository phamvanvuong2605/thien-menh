// Sổ mẫu của một người KHÔNG có thật, viết ra để người mới thấy sổ dùng lâu thì ra sao.
// Đây là dữ liệu, không phải chức năng: xóa tệp này, mọi thứ khác vẫn chạy.
import {trong,ghi} from './engine/so.js';
const D=(ngay,id,text,loaiDieu,co,them={})=>({loai:'dieu',ngay,id,text,loaiDieu,co,...them});
export const ngayMau='2027-06-14';
export const soMau=ghi(trong(),
 {loai:'ke',ngay:'2027-01-11',id:'k1',text:'Tôi 41 tuổi, làm thợ sửa máy nông nghiệp ở Hậu Giang mười tám năm. Máy ai hư cũng gọi tôi, có khi nửa đêm. Tôi muốn thôi chạy vặt mà không biết làm gì khác. Con gái lớp 10 hay ngồi coi tôi tháo máy, nó hỏi gì tôi cũng nói được, nói cả buổi không mệt.'},
 {loai:'chi',ngay:'2027-01-11',id:'c1',text:'Thôi chạy vặt từng máy một',vi:'Lưng bắt đầu đau, mà đêm nào cũng có người gọi'},
 D('2027-01-11','d1','Sửa được máy cày, máy gặt','nang-luc','co',{trich:'làm thợ sửa máy nông nghiệp ở Hậu Giang mười tám năm'}),
 D('2027-01-11','d2','Bà con trong vùng tin tay nghề','tieng','co',{trich:'Máy ai hư cũng gọi tôi'}),
 D('2027-01-11','d3','Giảng cho người khác hiểu máy','nang-luc',null,{nguon:'ai'}),
 D('2027-01-11','d4','Có người chịu trả tiền để máy khỏi hư','noi-chon',null,{nguon:'ai',tim:true}),
 {loai:'cua',ngay:'2027-01-11',id:'l1',text:'Mở tiệm lớn, thuê thợ',nho:'Khách đã có sẵn, chỉ thiếu người làm',ai:'Ngân hàng, và hai người thợ giỏi',doi:'Vay lớn, giữ thợ khó',can:['d1','d2'],chi:'c1'},
 {loai:'cua',ngay:'2027-01-11',id:'l2',text:'Nhận coi máy theo mùa cho hợp tác xã',nho:'Dùng lại đúng tay nghề đang có, làm ban ngày, trước vụ',ai:'Chú Bảy, giám đốc hợp tác xã',thu:'Hỏi năm ngoái họ mất bao nhiêu ngày vì máy hư giữa vụ',doi:'Bỏ bớt khách lẻ',can:['d1','d4'],chi:'c1',la:true,nguon:'ai'},
 {loai:'cua',ngay:'2027-01-11',id:'l3',text:'Dạy thợ trẻ ngay tại xưởng',nho:'Chỗ con gái hay hỏi, ông nói cả buổi không mệt',ai:'Trường nghề huyện',doi:'Mấy tháng đầu chậm việc',can:['d1','d3'],chi:'c1',la:true,nguon:'ai'},
 {loai:'buoc',ngay:'2027-01-12',id:'b1',viec:'Ghi hai tuần: ai gọi, máy gì, hư vì đâu, đi mất mấy giờ',kieu:'do',nham:'c1',hoi:'Mấy cuộc gọi đêm có tránh được không',xong:'Đủ hai tuần',han:'2027-01-26',doan:'Chắc phân nửa là hư nặng'},
 {loai:'ket',ngay:'2027-01-26',id:'b1',lam:'du',so:'31 cuộc, 19 cuộc vì thiếu nhớt hay lọc bẩn',thay:'Hai phần ba là chuyện lẽ ra không hư. Tôi đang sửa cái đáng lẽ khỏi phải sửa.',gio:2},
 {loai:'buoc',ngay:'2027-01-27',id:'b2',viec:'Ra ngân hàng huyện hỏi vay mở tiệm lớn',kieu:'hoi',nham:'l1',xong:'Biết vay được bao nhiêu, thế chấp gì',han:'2027-02-03'},
 {loai:'ket',ngay:'2027-02-03',id:'b2',lam:'du',thay:'Phải cầm sổ đất của má. Không làm.',long:'Nhẹ người. Hóa ra tôi không muốn làm chủ tiệm.'},
 {loai:'cua-tt',ngay:'2027-02-03',id:'l1',tt:'gac',loi:'Không đem đất của má ra đổi'},{loai:'cua-tt',ngay:'2027-02-03',id:'l2',tt:'theo'},
 {loai:'buoc',ngay:'2027-02-04',id:'b3',viec:'Mang tờ ghi 31 cuộc cho chú Bảy coi, xin coi trước mười máy của hợp tác xã, tính tiền theo mùa',kieu:'that',cach:'gói coi máy trước vụ',nham:'d4',duoc:'Chú trả trước một phần',chua:'Chú khen rồi hẹn',han:'2027-02-18',doan:'Chắc chú kêu để coi đã'},
 {loai:'ket',ngay:'2027-02-18',id:'b3',lam:'du',dat:'duoc',thay:'Chú coi tờ giấy lâu lắm rồi hỏi: sao mười tám năm nay chú không nói.',dap:'Hợp tác xã trả trước ba triệu cho mười máy',muon:'con',gio:3},
 {loai:'thay',ngay:'2027-04-20',id:'t1',text:'Hết vụ, mười máy hư giữa đồng một lần. Vụ trước là chín lần.',ve:'d4',huong:1,dap:'Hợp tác xã ký tiếp vụ sau'},
 {loai:'cua-tt',ngay:'2027-04-21',id:'l2',tt:'qua'},
 {loai:'long',ngay:'2027-04-25',id:'g1',text:'Sáu tuần rồi không ai gọi ban đêm. Ngủ được.'},
 {loai:'chi-tt',ngay:'2027-04-25',id:'c1',tt:'toi',loi:'Hết chạy vặt. Còn dư buổi chiều.'},
 {loai:'chi',ngay:'2027-05-03',id:'c2',text:'Xã này có thợ giỏi sau tôi',vi:'Hồi trước không dám nghĩ, vì lo chạy ăn từng cuộc gọi'},{loai:'chi-tt',ngay:'2027-05-03',id:'c2',tt:'theo'},
 D('2027-05-03','d5','Có buổi chiều rảnh','gio-suc','co'),D('2027-05-03','d6','Có đứa trẻ chịu học nghề này','nguoi',null),
 {loai:'cua',ngay:'2027-05-03',id:'l4',text:'Kèm hai đứa trong xóm mỗi chiều',nho:'Có xưởng, có máy hư thật để học',ai:'Cha mẹ hai đứa nhỏ',doi:'Việc chậm lại, phải kiên nhẫn',can:['d3','d5','d6'],chi:'c2'},
 {loai:'cua',ngay:'2027-05-03',id:'l5',text:'Đứng lớp thực hành cho trường nghề',nho:'Trường thiếu người từng sửa máy ngoài đồng',ai:'Thầy Lộc, khoa cơ khí',thu:'Hỏi họ có nhận thợ không bằng cấp dạy phần thực hành không',doi:'Đi huyện hai buổi một tuần',can:['d1','d3'],chi:'c2'},
 {loai:'buoc',ngay:'2027-05-04',id:'b4',viec:'Cho con gái với thằng Tí tháo một đầu máy, tôi chỉ nói chứ không đụng tay',kieu:'that',cach:'chỉ bằng lời',nham:'d3',duoc:'Tụi nó ráp lại được, máy nổ',chua:'Tôi phải giành lấy cờ lê',han:'2027-05-11',doan:'Chắc tôi chịu không nổi mà giành'},
 {loai:'ket',ngay:'2027-05-11',id:'b4',lam:'du',dat:'chua',thay:'Giành cờ lê ba lần. Nói nhanh quá, tụi nó gật mà không hiểu.',long:'Biết làm với biết chỉ là hai chuyện.',muon:'con',gio:3},
 {loai:'buoc',ngay:'2027-05-12',id:'b5',viec:'Lần này tụi nó hỏi, tôi chỉ được trả lời bằng một câu hỏi khác',kieu:'that',cach:'để tụi nó hỏi',nham:'d3',duoc:'Máy nổ, tay tôi sạch',chua:'Tôi lại giành',han:'2027-05-26'},
 {loai:'ket',ngay:'2027-05-26',id:'b5',lam:'du',dat:'duoc',thay:'Mất cả buổi chiều. Thằng Tí tự tìm ra lọc gió nghẹt.',dap:'Má thằng Tí qua xin cho nó học luôn',muon:'con',gio:4},
 {loai:'dieu-tt',ngay:'2027-06-07',id:'d6',co:'co'},{loai:'cua-tt',ngay:'2027-06-07',id:'l4',tt:'theo'},
 {loai:'buoc',ngay:'2027-06-08',id:'b6',viec:'Gặp thầy Lộc ở trường nghề, hỏi có nhận thợ không bằng cấp dạy phần thực hành không',kieu:'hoi',nham:'l5',xong:'Có câu trả lời, kể cả là không',han:'2027-06-21'}
);
