// Lời. Ngắn, đếm được, không giục, không khen, không giảng.
import {daysBetween,dayDate,shiftDay,today} from '../../nen/game/tasks.js';
const CHU=['không','một','hai','ba','bốn','năm','sáu','bảy','tám','chín','mười','mười một','mười hai'];
export const so=n=>CHU[n]??String(n);
export const Hoa=t=>t[0].toLocaleUpperCase('vi')+t.slice(1);
export function ngayGoi(day,d){
  const n=daysBetween(today(d),day),x=dayDate(day);
  if(n===0)return 'hôm nay';
  if(n===1)return 'ngày mai';
  const thu=x.getDay()?'thứ '+['Hai','Ba','Tư','Năm','Sáu','Bảy'][x.getDay()-1]:'Chủ nhật';
  const cuoi=shiftDay(today(d),(7-((d.getDay()+6)%7))+6); // hết tuần sau
  return n<=6?thu:day<=cuoi?thu+' tuần sau':'ngày '+x.getDate()+'/'+(x.getMonth()+1);
}
export function gio(phut){
  const h=Math.floor(phut/60),m=phut%60;
  return !h?m+' phút':so(h)+' giờ'+(m===30?' rưỡi':m?' '+m:'');
}
export const donVi=(n,dv)=>dv==='%'?n+'%':n+' '+dv;
export const ten=t=>'“'+(t.length>54?t.slice(0,53).trimEnd()+'…':t)+'”';
// Gọi một việc bằng vế đầu của chính dòng người chơi gõ, đủ để họ nhận ra.
export function goi(dong){
  const x=dong.trim(),m=/^(.+?)(?:[,;(]| - | — |\. )/u.exec(x+', '),dau=m[1].trim();
  return ten(Hoa(dau.split(/\s+/).length>=3||dau.length===x.length?dau:x));
}
