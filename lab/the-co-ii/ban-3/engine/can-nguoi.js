// Việc này có một phần nằm ở tay người khác không? Đọc từ động từ đầu dòng. Chỉ nhận những mẫu chắc; không chắc thì coi như không.
// Trên 240 tên việc do người khác viết, khi bộ mẫu này nói "có" thì 86% đúng, và nó bỏ sót hơn nửa. Vì vậy vắng câu nói không có nghĩa là việc ấy không phải chờ ai.
import {docNguoi} from './doc-dong.js';
const L='\\p{L}\\p{M}',re=s=>new RegExp('(?<!['+L+'])(?:'+s+')(?!['+L+'])','iu');
const TRU=re('xin lỗi|hỏi thăm|đặt (?:báo thức|mục tiêu|câu hỏi)|gửi xe|gửi tiết kiệm|gửi (?:lời )?chúc|chờ con|đợi con|chờ mưa|đợi (?:hết )?mưa');
const TU_LAM=re('^(?:nhớ )?(?:thanh toán|hoàn tất|coi|soát|rà soát|kiểm tra|quyết toán|kiểm kê|bán|ship|giao|ký|kí|duyệt|sửa|cập nhật|làm (?:báo giá|bảng|slide|báo cáo|bài)|đọc|học|ôn|xem|nghe|soạn|viết|tập|chạy|nấu|dọn|rửa|giặt|lau|tưới|trả lời|luyện|tìm hiểu|chuẩn bị|in|mua|trả|đóng|chuyển|tính|lên kế hoạch|sắp|xếp|phơi|cắt|quét|ghi|chụp|đón|chở)');
const GIAY='hộ chiếu|visa|cccd|cmnd|căn cước|sổ đỏ|sổ hồng|bằng lái|gplx|giấy phép|khai sinh|lý lịch tư pháp|bhyt|thẻ bảo hiểm|tạm trú|vay vốn';
const MAU=[
  ['giay',re('(?:làm|xin|gia hạn|cấp|đổi|nộp|hỏi)(?: lại| đổi| hồ sơ| thủ tục| giấy)* (?:'+GIAY+')')],
  ['duyet',re('xin (?:chữ ký|chữ kí|dấu|xác nhận|ý kiến|góp ý|duyệt|phép|nghỉ|thư|giấy|nhận xét)|(?:gửi|gởi|nộp|trình) (?:bản )?(?:nháp|thảo|đề cương|dự thảo|hợp đồng|báo giá|đề xuất)')],
  ['tho',re('(?:gọi|kêu|thuê|đặt|hẹn|nhờ|tìm|alo) (?:thợ|bên|đội|dịch vụ|xe tải)|đặt (?:lại )?lịch|bảo hành|khiếu nại')],
  ['hang',re('đặt (?:hàng|in|may|làm|bánh|hoa|cỗ|thiệp|áo|quà|giò|vật tư)|order|(?:đem|mang|đưa|gửi)(?: [^ ]+){0,5}? đi (?:sửa|giặt|may|mài|in|bảo dưỡng)')],
  ['vien',re('(?:đi )?khám|xét nghiệm')],
  ['nhan',re('nhờ|hỏi|đòi (?:tiền|nợ)|mượn|liên hệ|nhắn|rủ')]
];
export function canNguoi(dong){
  const x=dong.normalize('NFC').trim();
  if(TRU.test(x)||TU_LAM.test(x))return null;
  const m=MAU.find(([,r])=>r.test(x));
  return m?{kieu:m[0],ai:docNguoi(x)?.goi??null}:null;
}
const CHO_GI={giay:'còn phải chờ nơi ấy giải quyết',duyet:'còn phải chờ {ai} xem',tho:'còn phải chờ lịch của người ta',hang:'còn phải chờ người ta làm',vien:'còn phải chờ có lịch',nhan:'còn phải chờ {ai} trả lời'};
export const choGi=c=>CHO_GI[c.kieu].replace('{ai}',c.ai??'người khác');
// Nhắn được từ nhà lúc tối, hay phải đợi sáng mai.
export const nhanDuoc=(c,dong)=>['duyet','nhan','hang','tho'].includes(c.kieu)&&!/^(?:đem|mang|đưa|đi|lên|ra|ghé|qua) /iu.test(dong);
