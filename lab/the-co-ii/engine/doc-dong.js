// Đọc một dòng người chơi tự gõ thành những điều đếm được: khoảng thời gian họ tự ghi, lời hẹn của người khác,
// ngày đóng cửa, ai có mặt. Không đoán điều gì họ không viết.
const L='\\p{L}\\p{M}\\d',re=s=>new RegExp('(?<!['+L+'])(?:'+s+')(?!['+L+'])','iu');
const XUNG='cô|thầy|anh|chị|bác|chú|em|dì|ông|bà|cậu|mợ|thím|dượng|cụ|sếp|bs|bác sĩ';
const VAI='sếp|giám đốc|kế toán|gvhd|giáo viên chủ nhiệm|cô chủ nhiệm|thầy chủ nhiệm|chủ nhà|môi giới|nhà cung cấp|nhà xe|đại lý|vựa|xưởng in|tiệm in|phòng đào tạo|bệnh viện|ngân hàng|trưởng phòng|trưởng nhóm|ban giám hiệu';
const TEN=new RegExp('(?<!['+L+'])('+XUNG+') (\\p{Lu}[\\p{L}\\p{M}]*)(?!['+L+'])','u'),VAI_RE=re('('+VAI+')');
export function docNguoi(dong){
  const m=TEN.exec(dong)??TEN.exec(dong[0]?.toLocaleLowerCase('vi')+dong.slice(1));
  if(m)return {goi:m[1].toLocaleLowerCase('vi')+' '+m[2],khoa:m[2].toLocaleLowerCase('vi'),xung:m[1].toLocaleLowerCase('vi')};
  const v=VAI_RE.exec(dong);
  return v?{goi:v[0].toLocaleLowerCase('vi'),khoa:v[0].toLocaleLowerCase('vi'),xung:null}:null;
}
const NGHIA={'bs':'bác sĩ'};
export const cungNguoi=(a,b)=>Boolean(a&&b&&a.khoa===b.khoa&&(!a.xung||!b.xung||(NGHIA[a.xung]??a.xung)===(NGHIA[b.xung]??b.xung)));

const CHU_SO={một:1,hai:2,ba:3,bốn:4,năm:5,sáu:6,bảy:7,tám:8,chín:9,mười:10},SO='(\\d{1,3}|'+Object.keys(CHU_SO).join('|')+')(?:\\s?(?:-|–|đến|tới)\\s?(\\d{1,3}))?';
// "in mất 10 ngày", "chờ 5 ngày làm việc", "cách ly 10 ngày", "hẹn 1 tuần". Lấy đầu trên của khoảng.
const KHOANG=new RegExp('(?<!['+L+'])(mất|chờ|đợi|hẹn|cần|cách ly|phải|khoảng|chừng|sau|trong|trong vòng|xử lý|ship|giao|in|may|đóng|làm|báo trước|đặt trước|ngâm|ủ|phơi)(?: (?:hết|khoảng|chừng|tầm|độ|thêm|trước|trong|hàng))* '+SO+' (ngày làm việc|ngày lv|ngày|hôm|bữa|tuần|tháng)(?!['+L+'])','iu');
export function docKhoang(dong){
  const m=KHOANG.exec(dong);
  if(!m)return null;
  const n=Number(m[3])||Number(m[2])||CHU_SO[m[2].toLocaleLowerCase('vi')],dv=m[4].toLocaleLowerCase('vi');
  if(!n||n>120)return null;
  const lamViec=/làm việc|lv/.test(dv),ngay=dv==='tuần'?n*7:dv==='tháng'?n*30:n;
  return {n,dv:lamViec?'ngày làm việc':dv,ngay,lamViec,dong:m[1].toLocaleLowerCase('vi')};
}
const pad=n=>String(n).padStart(2,'0');
// Mọi ngày viết dạng 24/1 trong dòng, đổi ra năm gần ngày ghi nhất về phía sau.
export function docNgay(dong,ghi){
  return [...dong.matchAll(/(?<![\d/])(\d{1,2})[/-](\d{1,2})(?:[/-](\d{4}))?(?![\d/])/g)].flatMap(m=>{
    const d=+m[1],t=+m[2];
    if(d<1||d>31||t<1||t>12)return [];
    let y=m[3]?+m[3]:+ghi.slice(0,4),x=y+'-'+pad(t)+'-'+pad(d);
    if(!m[3]&&Date.parse(ghi)-Date.parse(x)>60*864e5)x=(y+1)+'-'+pad(t)+'-'+pad(d);
    return Number.isNaN(Date.parse(x))||new Date(x+'T00:00Z').getUTCDate()!==d?[]:[{day:x,tu:m.index}];
  });
}
// Sau ngày này thì cửa đóng: tiệm ngưng nhận, anh giữ giá tới, xưởng nghỉ từ.
const CUA=re('ngưng nhận|ngừng nhận|hết nhận|nghỉ (?:tết|lễ|bán|làm|từ)|đóng (?:cửa|sổ|đơn|cổng)|giữ (?:giá|chỗ|hàng|cho)|hết (?:hạn|khuyến mãi|giảm giá|sale|bảo hành|hiệu lực)|khóa sổ|khoá sổ|chốt sổ|chót|cuối cùng');
const HEN=re('hẹn|hứa|bảo|nói|kêu|báo lại|trả lời|dặn');
const CHO_AI=/^(?:chờ|đợi) /iu;
const NHO=re('^(?:xin|nhờ|hỏi|đặt|thuê|mượn|gọi (?:thợ|xe|bên|nhà)|nhắn|gửi|gởi|nộp|trình|order|book|đăng ký|liên hệ|hẹn)');
const CA_NGAY=re('nguyên ngày|cả ngày|trọn ngày'),TOI_CUOI=re('tới cuối|đến cuối|tới khuya|đến khuya|cả buổi');
const BO=re('hủy|huỷ|hoãn|dời|không còn|ko còn|thôi không'),CHUAN_BI=re('^(?:nhớ )?(?:xin|mua|đặt|chuẩn bị|in|photo|lấy|làm|gửi|hỏi|soạn|thuê|nhờ|mượn|ủi|đóng|gói|sửa|ôn|tập)');

// Chữ mang nghĩa: bỏ chữ nối, số, và chữ ai cũng dùng. Hai dòng nối nhau khi cùng một cặp chữ hiếm hoặc cùng tên riêng.
const BO_CHU=new Set('và với cho của để ở tại từ tới đến trong ngoài trên dưới lên xuống ra vào qua về đi lại rồi chưa đã đang sẽ thì là mà có không ko k nhớ phải xong nốt thêm nữa cái con chiếc mấy những các này kia đó giờ ngày hôm tuần tháng sáng trưa chiều tối đêm mai nay mốt trước sau hạn lúc khi hẹn cô thầy anh chị bác chú em dì ông bà cậu mợ mình họ nó tụi bên nhà chỗ phòng một hai ba bốn năm sáu bảy tám chín mười tiếng phút người ta bị được cả hết còn mới luôn cũng nếu vì do như lần đợt phần bộ cuốn tờ bài'.split(' '));
const CHUNG_CAP=new Set(['báo cáo','công ty','cuộc họp','khách hàng','tài liệu','giấy tờ','công việc','gia đình','đi chợ','đi làm','đi học','nấu cơm','sinh nhật','cà phê','hợp đồng','đơn hàng','tiền điện','tiền nước','quần áo']);
const chuCua=s=>s.toLocaleLowerCase('vi').split(new RegExp('[^'+L+']+','u')).filter(Boolean);
export function docChu(dong){
  const cap=new Set(),tu=new Set(),ten=new Set();
  for(const doan of dong.replace(/\d+[/:h]\d*/g,' , ').split(/[^\p{L}\p{M}\d\s]+/u)){
    const c=chuCua(doan);
    c.forEach((x,i)=>{
      if(!/\p{L}/u.test(x)||BO_CHU.has(x)||x.length<2)return;
      tu.add(x);
      const y=c[i+1];
      if(y&&/\p{L}/u.test(y)&&!BO_CHU.has(y)&&!CHUNG_CAP.has(x+' '+y))cap.add(x+' '+y);
    });
    for(const m of doan.matchAll(/(?<=\S\s+)\p{Lu}[\p{L}\p{M}]+(?:\s+\p{Lu}[\p{L}\p{M}]+)+/gu))ten.add(m[0].toLocaleLowerCase('vi'));
  }
  return {cap,tu,ten};
}
const giao=(a,b)=>[...a].filter(x=>b.has(x));
export const noiNhau=(a,b)=>{const t=giao(a.ten,b.ten);if(t.length)return t[0];const c=giao(a.cap,b.cap);if(c.length)return c[0];return cungNguoi(a.nguoi,b.nguoi)?a.nguoi.goi:null;};
export function giongViec(a,b){
  const so=x=>(x.dong.match(/(?<![\d/])\d+(?![\d/hpk])/g)??[]).join(' ');
  const g=giao(a.tu,b.tu).length,nho=Math.min(a.tu.size,b.tu.size);
  return g>=2&&g/nho>=.6&&(!so(a)||!so(b)||so(a)===so(b));
}
const DO=/^(?:sáng|trưa|chiều|tối|đêm)$/;
export function docDong(dong,ghi){
  const x=dong.normalize('NFC').trim(),ngay=docNgay(x,ghi),cua=CUA.exec(x),hen=HEN.exec(x),khoang=docKhoang(x);
  // Lời hẹn chỉ tính khi có mốc đi liền phía sau: "họ hẹn trước 20/1", "cô hẹn góp ý trong 1 tuần".
  const sauHen=hen?ngay.find(n=>n.tu>hen.index):null;
  return {dong:x,ghi,nguoi:docNguoi(x),khoang,ngay:ngay.map(n=>n.day),
    dongCua:cua?ngay.find(n=>n.tu>cua.index)?.day??null:null,
    hen:sauHen?.day??(CHO_AI.test(x)&&ngay.length?ngay.at(-1).day:null),henSau:hen&&khoang&&!sauHen?khoang:null,
    cho:CHO_AI.test(x),nho:NHO.test(x)||CHO_AI.test(x),chuanBi:CHUAN_BI.test(x),caNgay:CA_NGAY.test(x),toiCuoi:TOI_CUOI.test(x),bo:BO.test(x),...docChu(x)};
}
export {DO};
