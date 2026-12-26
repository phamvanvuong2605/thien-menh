// Lời trong phòng thử. Chỉ nêu sự việc; không khen, không dạy.
import {STATES} from '../game/states.js';
export const steps=d=>Math.max(0,Math.round((d-24)/45));
const SO=['','một','hai','ba','bốn','năm','sáu','bảy','tám','chín','mười'];
const near=n=>n<=0?'Đã đứng sát chân nó.':`Tới cách nó ${SO[n]??n} bước.`;
const looked=['Nó không quay đầu.','Nó đã nghiêng đầu.','Nó đã quay lại.','Nó đã nhìn thẳng.'];
export const nearLine=r=>near(steps(r.closest));
export const lookLine=r=>r.end==='planted'?'Nó đã đặt chân thứ hai xuống.':r.end==='cung'?'Nó đã để yên.':looked[r.respect];
export const lastLine=r=>r?`Lần trước, khi là ${STATES[r.state].name}: ${nearLine(r).toLowerCase().replace(/\.$/,'')}, ${lookLine(r).toLowerCase()}`:'';
export const REGARD=['','Nó nghiêng đầu.','Nó quay lại.','Nó nhìn thẳng vào bạn.'];
export const LAPSE={
  1:{head:'Luyện Khí',body:['Đèn dưới thôn tắt rồi lại thắp, không biết bao nhiêu lần.','Bước chân đã nhẹ. Đứng trước nó, người không còn run như trước.','Ngoài kia, nó vẫn đứng đúng chỗ ấy.']},
  2:{head:'Luyện Khí · Viên mãn',body:['Ống trúc đã mòn một vệt đúng chỗ lưỡi kiếm chạm vào.','Nước dưới chân gần như không còn gợn.','Ngoài kia, nó vẫn đứng đúng chỗ ấy.']}
};
export const NOTE='Đây là trạng thái thử nghiệm, thay cho một quãng tu luyện dài. Trong Thiên Mệnh, quãng ấy chỉ đi được bằng việc thật của bạn.';
