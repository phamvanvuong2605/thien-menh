// Ghi/đọc localStorage. Khóa riêng của Khai Đạo; phòng thử có khóa khác và không bao giờ chạm hành trình thật.
import {hopLe} from '../game/luu.js';
export const KHOA='thien-menh.lab.khai-dao.v1',KHOA_THU='thien-menh.lab.khai-dao.phong-thu.v1',KHOA_DAT='thien-menh.lab.khai-dao.thiet-dat.v1';
const lay=k=>{try{return JSON.parse(localStorage.getItem(k));}catch{return null;}},ghi=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v));return true;}catch{return false;}};
export const luuTru={
  doc(thu=false){const o=lay(thu?KHOA_THU:KHOA);if(hopLe(o))return o;const cu=lay((thu?KHOA_THU:KHOA)+'.truoc');return hopLe(cu)?cu:null;},
  ghi(o,thu=false){const k=thu?KHOA_THU:KHOA,cu=(()=>{try{return localStorage.getItem(k);}catch{return null;}})();const ok=ghi(k,o);if(ok&&cu&&!thu)try{localStorage.setItem(k+'.truoc',cu);}catch{}return ok;},
  xoa(thu=false){const k=thu?KHOA_THU:KHOA;try{localStorage.removeItem(k);localStorage.removeItem(k+'.truoc');}catch{}},
  docDat(){const o=lay(KHOA_DAT)||{};return {am:Number.isFinite(o.am)?Math.max(0,Math.min(1,o.am)):0,rung:o.rung!==false,chuLon:!!o.chuLon,nheTay:!!o.nheTay,daHoiAm:!!o.daHoiAm};},
  ghiDat(o){ghi(KHOA_DAT,o);}
};
