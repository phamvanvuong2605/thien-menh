// Manual, public card only: the village's existing schedule, not an external
// reminder, a promise of personal growth or access to the private follow plan.
// Date derived from the native model; never advances it or records a visit.
import {vdWaterScene} from './van-dao-water.js';
const gate=screen=>screen==='home'?['gate','Đi bộ tới cổng làng']:null;
const date=day=>new Date(day*86400000).toLocaleDateString('vi-VN',{timeZone:'UTC'});
export function publicWaterReturn(publicState,{screen,now=new Date()}={}){
 if(!(now instanceof Date)||!Number.isFinite(+now)||!publicState.vdWater)return null;
 const s=vdWaterScene(publicState,now);
 if(!s||s.clockBack)return null;
 if(s.phase==='return'&&!publicState.vdWater.seenReturn)return {
  key:'water-return',title:'Lượt nước đã đổi',
  fact:s.prior?.tool==='keepCup'?'Lượt nước mới đã tới. Có thể xem chiếc bát để lại ở chân máng còn ở chỗ cũ không.':s.prior?.tool==='keepMark'?'Lượt nước mới đã tới. Tấm thẻ ghi dấu cũ vẫn ở chân máng để đối chiếu.':'Đã sang lượt chia nước tiếp theo. Có thể nhìn lại máng đá và mặt ruộng dưới chân cầu.',
  detail:screen==='home'?'Qua cổng, theo lối dạo Thanh Trúc Lâm tới chân cầu phía tây.':'Máng ở chân cầu phía tây Thanh Trúc Lâm.',
  action:gate(screen)
 };
 if(s.phase==='rest'&&Number.isInteger(s.nextDay))return {
  key:'water-rest',title:'Máng đã yên',
  fact:(s.tool==='keepCup'?'Chiếc bát còn ở chân máng. ':s.tool==='keepMark'?'Tấm thẻ còn ở chân máng. ':'')+'Lượt nước tiếp theo được hẹn ngày '+date(s.nextDay)+'. Chưa có lượt mới để xem.',
  action:null
 };
 return null;
}
