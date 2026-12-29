// Đọc một dòng việc người chơi đã tự ghi: phần quyết có nằm ở tay người khác không, người ấy là ai, việc gắn với nơi nào.
// Đây là phỏng đoán từ chữ. Nó chỉ được dùng để quyết định có nên lên tiếng không, không được nói ra như sự thật.
const L='\\p{L}\\p{M}';
const re=(s,f='iu')=>new RegExp('(?<!['+L+'])(?:'+s+')(?!['+L+'])',f);

// m: trung vị số ngày chờ, r: độ tản (log), im: phần không bao giờ có hồi âm nếu chỉ nói một lần.
// `nhan` tựa trên Kooti 2015 (đã được trả lời thì chín phần mười tới trong một ngày). Các dòng sau là ước chừng của người viết.
const IM=.15;
export const CHO={
  nhan:{m:.5,r:1.4},      // một người trả lời một câu
  duyet:{m:3,r:1},        // đọc, ký, góp ý
  hang:{m:4,r:.7},        // hàng đặt, đồ gửi làm
  tho:{m:3,r:.9},         // thợ, dịch vụ
  giay:{m:8,r:.8},        // cơ quan, giấy tờ
  don:{m:10,r:.9}         // nơi xét hồ sơ, đơn từ
};

const LOAI_TRU=re('xin lỗi|hỏi thăm|đặt (?:báo thức|mục tiêu|lại đồng hồ|câu hỏi)|gửi xe|gửi tiết kiệm|gửi (?:lời )?chúc|nhờn|chờ con|đợi con|chờ mưa');
const GIAY='hộ chiếu|visa|thị thực|cccd|cmnd|căn cước|sổ đỏ|sổ hồng|bằng lái|gplx|giấy phép|khai sinh|lý lịch tư pháp|lltp|thẻ bảo hiểm|bhyt|sổ bảo hiểm|tạm trú|xác nhận cư trú|công chứng|sao y';
const CHAC=[
  ['giay',re('(?:làm|xin|gia hạn|cấp|đổi|nộp)(?: lại| đổi| hồ sơ| thủ tục| giấy)* (?:'+GIAY+')')],
  ['don',re('(?:nộp|gửi|gởi) (?:đơn|cv|hồ sơ xin)|ứng tuyển|apply|xin việc|xin học bổng|xin tài trợ|nộp (?:bài báo|paper)|submit')],
  ['duyet',re('xin (?:chữ ký|chữ kí|ký|kí|dấu|xác nhận|ý kiến|góp ý|duyệt|phép|nghỉ|thư|giấy|nhận xét|đánh giá)|(?:gửi|gởi|nộp|đưa|trình|nhờ|cho|đợi|chờ)(?: [^ ]+){0,8}? (?:duyệt|ký|kí|góp ý|phản biện|nhận xét|đóng dấu|xem giúp|xem hộ|sửa giúp|sửa hộ|xem qua|xem lại|đọc giúp|xác nhận)|(?:gửi|gởi|nộp|trình) (?:bản )?(?:nháp|thảo|đề cương|dự thảo|hợp đồng|báo giá|đề xuất|proposal|draft)|lấy (?:chữ ký|chữ kí|ý kiến|xác nhận|số liệu)')],
  ['tho',re('(?:gọi|kêu|thuê|đặt|hẹn|nhờ|tìm|alo) (?:thợ|người|đội|bên|dịch vụ|xe tải)|(?<!(?:tiền|giá|hợp đồng) )thuê (?!nhà của)|bảo hành|khiếu nại|hoàn tiền|tuyển (?:người|nhân|thêm)')],
  ['hang',re('đặt (?:hàng|in|may|làm|mua|bánh|hoa|sách|cỗ|đồ|thiệp|áo|quà|cọc|gạch|vật tư|nguyên liệu)|order|mua (?:online|trên mạng)|nhập hàng|(?:đem|mang|đưa|gửi|gởi)(?: [^ ]+){0,8}? (?:đi )?(?:sửa|giặt|may|in|bảo dưỡng|bảo trì|ép|đóng khung|lên khung)')],
  ['nhan',re('nhờ|xin|hỏi|(?:chờ|đợi|hóng)|chốt(?: [^ ]+){0,8}? với|xác nhận(?: [^ ]+){0,8}? với|thống nhất(?: [^ ]+){0,8}? với|hẹn lịch(?: [^ ]+){0,8}? với|liên hệ|liên lạc|mượn|vay|đòi|thu (?:tiền|nợ|công nợ)|nhắc(?: [^ ]+){0,8}? (?:trả|gửi|nộp|chuyển|thanh toán|đóng|làm)|báo giá|lấy giá')],
];
const NGO=re('nộp (?!tiền|học phí|phạt|thuế|ảnh)|(?:gửi|gởi) (?:báo cáo|bản|file|thiết kế|hồ sơ|kế hoạch|bài|đề|tài liệu|slide)|đăng ký|đăng kí|ghi danh|đặt (?:vé|phòng|bàn|lịch|chỗ|tour)|book|mời|rủ|hồ sơ|thủ tục|hợp đồng|giấy tờ|công chứng|nghiệm thu|thương lượng');
// Đầu câu là việc của tay mình thì phần sau thường chỉ là chi tiết: "Soạn mail xin nghỉ", "Đọc sách hỏi đáp".
const TU_LAM=re('^(?:thanh toán|hoàn tất|coi|soát|rà soát|kiểm tra|fix|livestream|quyết toán|nhập(?! hàng)|kiểm kê|bán|ship|giao|ký|kí|duyệt|sửa|cập nhật|làm (?:báo giá|bảng|slide|báo cáo|bài)|đọc|học|ôn|xem|nghe|soạn|viết|tập|chạy|nấu|dọn|rửa|giặt|lau|tưới|trả lời|làm bài|luyện|tìm hiểu|chuẩn bị|in|mua(?! online| trên mạng)|trả|đóng|chuyển|tính|lên kế hoạch|sắp|xếp|phơi|cắt|quét|ghi|chụp|đón|chở|đưa con|cho con)');

const XUNG='cô|thầy|anh|chị|em|bác|chú|dì|cậu|mợ|thím|dượng|ông|bà|bạn|sếp|giám đốc|bác sĩ|bs|bé|cháu|kỹ sư|luật sư|ks|ths|ts|pgs|gs';
const VAI='sếp|chủ nhà|kế toán|nhân sự|khách hàng|khách|gvhd|giáo viên chủ nhiệm|cô chủ nhiệm|thầy chủ nhiệm|tổ trưởng|trưởng phòng|giám đốc|bác sĩ|luật sư|chủ xe|chủ quán|đồng nghiệp|phụ huynh|lớp trưởng|nhà xe|nhà cung cấp|nhà in|thợ (?!sửa|làm|đến|tới|qua)[\\p{L}]+|thợ';
const NOI_NGUOI='cho|với|của|nhờ|hỏi|gặp|gọi|rủ|nhắn|mời|nhắc|chờ|đợi|xin|kêu|mượn|báo|thăm';
const NHA_RE=new RegExp('(?<=(?<!['+L+'])(?:'+NOI_NGUOI+') )(?:vợ|chồng|mẹ|má|bố|ba|ông ngoại|bà ngoại|ông nội|bà nội|ông bà|con trai|con gái)(?!['+L+'])','iu');
const TEN=new RegExp('(?<!['+L+'])(?:('+XUNG+') )((?:\\p{Lu}[\\p{Ll}\\p{M}]*)(?: \\p{Lu}[\\p{Ll}\\p{M}]*){0,2})(?!['+L+'])','u');
const TEN_DAU=new RegExp(TEN.source.replace('('+XUNG+')','('+XUNG.split('|').flatMap(x=>[x,x[0].toLocaleUpperCase('vi')+x.slice(1)]).join('|')+')'),'u');
const TRAN=new RegExp('(?<=(?<!['+L+'])(?:'+NOI_NGUOI+') )(\\p{Lu}[\\p{Ll}\\p{M}]+)(?!['+L+'])','iu');
const VAI_RE=re(VAI);
const NOI=['ngân hàng','ủy ban','uỷ ban','ubnd','phường','quận','công an','bưu điện','bệnh viện','phòng khám','thư viện','nhà thuốc','phòng công chứng','kho bạc','chi cục thuế','phòng đào tạo','văn phòng khoa'];
const KHONG_PHAI_TEN=new Set(['Tết','Noel','Excel','Word','Anh','Pháp','Nhật','Hàn','Trung','Toán','Lý','Hóa','Văn','Sử','Địa','Sinh','Facebook','Zalo','Shopee','Python','Java','Ielts','Toeic','Hà','Nội','Đà','Nẵng','Sài','Gòn','Huế']);

export function docTen(title){
  const t=' '+title;
  let m=TEN_DAU.exec(t);
  if(m){const goi=m[1].toLocaleLowerCase('vi')+' '+m[2];return {goi,khoa:goi.toLocaleLowerCase('vi'),ten:m[2].split(' ').at(-1).toLocaleLowerCase('vi'),xung:m[1].toLocaleLowerCase('vi')};}
  m=VAI_RE.exec(t);
  if(m){const goi=m[0].toLocaleLowerCase('vi');return {goi:goi==='gvhd'?'thầy cô hướng dẫn':goi,khoa:goi,ten:null,xung:null};}
  m=NHA_RE.exec(t);
  if(m){const goi=m[0].toLocaleLowerCase('vi');return {goi,khoa:goi,ten:null,xung:null};}
  // Tên trần chỉ nhận khi viết hoa và đứng ngay sau một chữ nối tới người.
  const x=TRAN.exec(t);
  if(x&&/^\p{Lu}/u.test(x[1])&&!KHONG_PHAI_TEN.has(x[1]))return {goi:x[1],khoa:x[1].toLocaleLowerCase('vi'),ten:x[1].toLocaleLowerCase('vi'),xung:null};
  return null;
}
// "Khách" hôm nay và "khách" tuần sau thường là hai người. Vai chung chung thì không nối.
const CHUNG=new Set(['khách','khách hàng','thợ','phụ huynh','đồng nghiệp','bạn']);
export const cungNguoi=(a,b)=>Boolean(a&&b&&!CHUNG.has(a.khoa)&&!CHUNG.has(b.khoa)&&(a.khoa===b.khoa||a.ten&&a.ten===b.ten&&(!a.xung||!b.xung)));
// Việc hướng tới người ấy ("cho cô Mai", "hỏi cô Mai"), khác với chỉ nhắc tên.
const TOI=re('(?:cho|với|của|nhờ|hỏi|gọi|nhắn|nhắc|xin|chờ|đợi|mượn|trả|ký|kí|đòi|báo) (?:'+XUNG+'|\\p{Lu})|(?:cho|với|của|nhờ|hỏi|gọi|nhắn|nhắc|xin|chờ|đợi|mượn|trả|báo) (?:'+VAI+'|vợ|chồng|mẹ|má|bố|ba)');
export const huongToi=title=>TOI.test(title)||/(?:chữ ký|chữ kí|ý kiến|xác nhận|giấy|thư) /iu.test(title);
export const docNoi=title=>{const t=title.toLocaleLowerCase('vi');return NOI.find(n=>re(n).test(t))??null;};
export const laBuoiGap=title=>re('^(?:gặp|họp|hẹn|cà phê|cafe|cf|ăn (?:sáng|trưa|tối)|nhậu|ghé|thăm|phỏng vấn|về thăm|qua nhà|lên gặp)').test(title.trim());

// doi: 'chac' máy khá tin là phải đợi, 'ngo' là chưa rõ, 'khong'.
export function docLoi(title){
  const t=title.normalize('NFC').trim(),ai=docTen(t),noi=docNoi(t);
  if(LOAI_TRU.test(t)||laBuoiGap(t))return {doi:'khong',kieu:null,ai,noi};
  const manh=CHAC.find(([,r])=>r.test(t));
  if(manh&&!(TU_LAM.test(t)&&manh[0]!=='giay'))return {doi:'chac',kieu:manh[0],ai,noi};
  if(!TU_LAM.test(t)&&NGO.test(t))return {doi:'ngo',kieu:/hồ sơ|đăng k|ghi danh|thủ tục/i.test(t)?'don':'duyet',ai,noi};
  return {doi:'khong',kieu:null,ai,noi};
}
const PHI=x=>{const t=1/(1+.2316419*Math.abs(x)),d=.3989423*Math.exp(-x*x/2)*t*(.3193815+t*(-.3565638+t*(1.781478+t*(-1.821256+t*1.330274))));return x>0?1-d:d;};
// Khả năng có hồi âm trong `ngay` ngày. `lech` là hệ số riêng của người ấy, học từ những lần trước.
export const kipCho=(kieu,ngay,lech=1)=>ngay<=0?0:(1-IM)*PHI(Math.log(ngay/(CHO[kieu].m*lech))/CHO[kieu].r);
// Đánh dấu xong nghĩa là đã gửi đi, còn kết quả nằm ở người khác. "Xin chữ ký" thì ngược lại: xong là đã có chữ ký.
const DI=re('^(?:gửi|gởi|nộp|trình|đưa|nhắn|mail|email|inbox|alo|đặt|order|nhờ|hỏi|ứng tuyển|apply|submit|đem|mang|gọi|kêu|thuê|liên hệ|liên lạc)');
export const xongLaMoiGui=title=>DI.test(title.trim());
const DONG_TU=['xin','nhờ','hỏi','gửi','gởi','nộp','đặt','gọi','kêu','nhắn','thuê','liên hệ','liên lạc','mượn','đòi','nhắc','trình','đem','mang','làm','ứng tuyển','order','mail','chốt','hẹn'];
export function dongTu(title){
  const t=title.trim().toLocaleLowerCase('vi'),v=DONG_TU.find(x=>t.startsWith(x+' '))??'làm';
  return v[0].toLocaleUpperCase('vi')+v.slice(1);
}
const BEN={nhan:'người ta',duyet:'người duyệt',hang:'bên làm',tho:'thợ',giay:'bên giải quyết',don:'bên xét'};
export const goiAi=loi=>(['nhan','duyet','tho'].includes(loi.kieu)?loi.ai?.goi:null)??BEN[loi.kieu]??'người ta';
