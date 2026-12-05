// Lab01 · Lịch của Cốt Đài: can chi, tuần mười ngày, tiết khí. Hàm thuần, không lưu, không phụ thuộc DOM.
// Thời điểm trong Lab01 là "giờ tường" dạng 'YYYY-MM-DDTHH:MM' (giờ địa phương, không múi giờ):
// cùng một chuỗi cho cùng một kết quả trên mọi máy, kể cả CI chạy UTC.
export const CAN=['Giáp','Ất','Bính','Đinh','Mậu','Kỷ','Canh','Tân','Nhâm','Quý'];
export const CHI=['Tý','Sửu','Dần','Mão','Thìn','Tỵ','Ngọ','Mùi','Thân','Dậu','Tuất','Hợi'];
export const CAN_HAN='甲乙丙丁戊己庚辛壬癸';
export const CHI_HAN='子丑寅卯辰巳午未申酉戌亥';
export const THU=['CN','T2','T3','T4','T5','T6','T7'];
export const THU_DAI=['Chủ nhật','Thứ Hai','Thứ Ba','Thứ Tư','Thứ Năm','Thứ Sáu','Thứ Bảy'];

const pad=n=>String(n).padStart(2,'0');
const WALL=/^(\d{4})-(\d{2})-(\d{2})(?:T(\d{2}):(\d{2}))?$/;
// Giờ tường → mili giây (đọc như UTC, chỉ dùng để trừ nhau). Chuỗi hỏng → NaN.
export function ms(wall){
  const m=WALL.exec(wall??'');
  if(!m)return NaN;
  const [y,mo,d,h,mi]=m.slice(1).map(v=>v===undefined?0:Number(v));
  if(mo<1||mo>12||d<1||d>31||h>23||mi>59)return NaN;
  const t=Date.UTC(y,mo-1,d,h,mi);
  return new Date(t).getUTCDate()===d?t:NaN;
}
export const validWall=w=>typeof w==='string'&&w.length===16&&Number.isFinite(ms(w));
export const validDay=d=>typeof d==='string'&&d.length===10&&Number.isFinite(ms(d));
export function wallOf(t){
  const d=new Date(t);
  return d.getUTCFullYear()+'-'+pad(d.getUTCMonth()+1)+'-'+pad(d.getUTCDate())+'T'+pad(d.getUTCHours())+':'+pad(d.getUTCMinutes());
}
// Giờ tường của một Date thật trên máy người chơi.
export const nowWall=(d=new Date())=>d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate())+'T'+pad(d.getHours())+':'+pad(d.getMinutes());
export const dayOf=w=>w.slice(0,10);
export const hourOf=w=>Number(w.slice(11,13))+Number(w.slice(14,16))/60;
export const addMinutes=(w,m)=>wallOf(ms(w)+m*60000);
export const shiftDay=(day,n)=>wallOf(ms(day)+n*86400000).slice(0,10);
export const daysBetween=(a,b)=>Math.round((ms(b.slice(0,10))-ms(a.slice(0,10)))/86400000);
export const minutesBetween=(a,b)=>Math.round((ms(b)-ms(a))/60000);
export const wallAt=(day,hour)=>addMinutes(day+'T00:00',Math.round(hour*60));

// Vòng sáu mươi: 01/01/2000 là Mậu Ngọ (chỉ số 54, Giáp Tý = 0).
const ANCHOR=Date.UTC(2000,0,1),ANCHOR_I=54;
export function canChi(day){
  const n=Math.round((ms(day.slice(0,10))-ANCHOR)/86400000);
  const i=((ANCHOR_I+n)%60+60)%60;
  return {i,can:CAN[i%10],chi:CHI[i%12],ten:CAN[i%10]+' '+CHI[i%12],han:CAN_HAN[i%10]+CHI_HAN[i%12],canI:i%10,chiI:i%12};
}
export const isQuy=day=>canChi(day).canI===9;
export const isGiap=day=>canChi(day).canI===0;
// Tuần mười ngày từ ngày Giáp đến ngày Quý, mang tên ngày Giáp mở đầu.
export function tuanOf(day){
  const start=shiftDay(day.slice(0,10),-canChi(day).canI);
  return {start,end:shiftDay(start,9),ten:'Giáp '+canChi(start).chi,days:Array.from({length:10},(_,k)=>shiftDay(start,k))};
}
export const weekday=day=>new Date(ms(day.slice(0,10))).getUTCDay();
export function dayLabel(day){
  const [y,m,d]=day.slice(0,10).split('-');
  return THU[weekday(day)]+' '+Number(d)+'/'+Number(m)+(y==='2026'?'':'/'+y);
}

// Thập nhị thời thần: giờ Tý bắt đầu 23:00.
export const THOI=CHI.map((ten,k)=>({ten,han:CHI_HAN[k],from:(23+k*2)%24}));
export const thoiOf=hour=>THOI[Math.floor(((((hour%24)+24)%24)+1)%24/2)];
export const clock=hour=>{const m=Math.round(((hour%24)+24)%24*60)%1440;return pad(Math.floor(m/60))+':'+pad(m%60);};
export const clockOf=w=>w.slice(11,16);

// Kinh độ Mặt Trời biểu kiến, công thức độ chính xác thấp của Meeus (sai số dưới 0,01°).
export function sunLongitude(utcMs){
  const T=(utcMs/86400000+2440587.5-2451545)/36525;
  const rad=Math.PI/180;
  const L0=280.46646+36000.76983*T+0.0003032*T*T;
  const M=(357.52911+35999.05029*T-0.0001537*T*T)*rad;
  const C=(1.914602-0.004817*T-0.000014*T*T)*Math.sin(M)+(0.019993-0.000101*T)*Math.sin(2*M)+0.000289*Math.sin(3*M);
  const om=(125.04-1934.136*T)*rad;
  return (((L0+C-0.00569-0.00478*Math.sin(om))%360)+360)%360;
}
// Hai mươi bốn tiết khí theo kinh độ 0°, 15°, … (Xuân phân ở 0°).
export const TIET=['Xuân phân','Thanh minh','Cốc vũ','Lập hạ','Tiểu mãn','Mang chủng','Hạ chí','Tiểu thử','Đại thử','Lập thu',
  'Xử thử','Bạch lộ','Thu phân','Hàn lộ','Sương giáng','Lập đông','Tiểu tuyết','Đại tuyết','Đông chí','Tiểu hàn','Đại hàn',
  'Lập xuân','Vũ thủy','Kinh trập'];
// Tiết khí bắt đầu trong ngày (theo giờ tường ở múi giờ tz), hoặc null.
export function tietOf(day,tz=7){
  const a=ms(day.slice(0,10))-tz*3600000,b=a+86400000;
  const la=sunLongitude(a),lb=sunLongitude(b);
  const ka=Math.floor(la/15),kb=Math.floor((lb<la?lb+360:lb)/15);
  if(ka===kb)return null;
  const k=(ka+1)%24,target=k*15;
  const off=t=>((sunLongitude(t)-target+540)%360)-180;
  let lo=a,hi=b;
  for(let n=0;n<40;n++){const mid=(lo+hi)/2;if(off(lo)*off(mid)<=0)hi=mid;else lo=mid;}
  return {ten:TIET[k],k,kinh:target,at:wallOf((lo+hi)/2+tz*3600000)};
}
export const tzOf=(d=new Date())=>-d.getTimezoneOffset()/60;
