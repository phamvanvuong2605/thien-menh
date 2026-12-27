// Ghi/đọc localStorage. Khóa riêng của Khai Đạo; phòng thử có khóa khác và không bao giờ chạm hành trình thật.
// Nguyên tắc: không bao giờ đè lên thứ mình không đọc được. Bản hỏng hay bản của phiên bản mới hơn được cất nguyên văn sang khóa riêng.
import {hopLe,nangCap,PHIEN_BAN} from '../game/luu.js';
export const KHOA='thien-menh.lab.khai-dao.v1',KHOA_THU='thien-menh.lab.khai-dao.phong-thu.v1',KHOA_DAT='thien-menh.lab.khai-dao.thiet-dat.v1';
const layChu=k=>{try{return localStorage.getItem(k);}catch{return null;}},ghiChu=(k,v)=>{try{localStorage.setItem(k,v);return true;}catch{return false;}},hieu=c=>{try{return JSON.parse(c);}catch{return null;}};
const doc1=k=>{const c=layChu(k);if(c===null)return {tt:'trong'};const o=hieu(c);if(o&&Number.isInteger(o.phienBan)&&o.phienBan>PHIEN_BAN)return {tt:'moi-hon',c};const q=nangCap(o);return hopLe(q)?{tt:'duoc',o:q}:{tt:'hong',c};};
const catHong=(k,c)=>{const cu=layChu(k+'.hong');if(cu===c)return true;if(cu!==null)ghiChu(k+'.hong-cu',cu);return ghiChu(k+'.hong',c);};
let thayLan=0; // số lần ghi mà thẻ này thấy gần nhất; 0 là chưa có bản nào
export const luuTru={
  // {tt: 'trong' | 'duoc' | 'cuu' (đọc từ bản kề trước) | 'moi-hon' | 'hong', o, daCat}. nhin: chỉ xem, không coi là thẻ này đã nhận bản ấy
  xem(thu=false,nhin=false){const k=thu?KHOA_THU:KHOA,a=doc1(k),nho=n=>{if(!thu&&!nhin)thayLan=n;};if(a.tt==='duoc'){nho(a.o.lan|0);return a;}if(a.tt==='moi-hon')return a;nho(0);
    if(a.tt==='hong'){a.daCat=catHong(k,a.c);const b=doc1(k+'.truoc');if(b.tt==='duoc')return {tt:'cuu',o:b.o,daCat:a.daCat};}return a;},
  doc(thu=false){return this.xem(thu).o||null;},
  // 'duoc' | 'loi' (bộ nhớ đầy hoặc bị chặn) | 'the-khac' (thẻ khác vừa ghi) | 'moi-hon'
  ghi(o,thu=false){const k=thu?KHOA_THU:KHOA,cu=layChu(k),c=cu===null?null:hieu(cu);if(c&&c.phienBan>PHIEN_BAN)return 'moi-hon';
    if(!thu){if(hopLe(c)&&(c.lan|0)!==thayLan)return 'the-khac';o={...o,lan:Math.max(c?.lan|0,thayLan)+1};}
    if(cu!==null&&!hopLe(c)&&!catHong(k,cu))return 'loi';
    if(!ghiChu(k,JSON.stringify(o)))return 'loi';if(!thu){thayLan=o.lan;if(cu&&hopLe(c))ghiChu(k+'.truoc',cu);}return 'duoc';},
  catTruocKhiNap(){const c=layChu(KHOA);return c===null||ghiChu(KHOA+'.truoc-khi-nap',c);},
  docTruocKhiNap(){return layChu(KHOA+'.truoc-khi-nap');},
  giuBan(){const a=doc1(KHOA);thayLan=a.o?a.o.lan|0:0;}, // sau khi người chơi chọn thẻ này
  xoa(thu=false){const k=thu?KHOA_THU:KHOA;for(const d of ['','.truoc','.truoc-khi-nap','.hong','.hong-cu'])try{localStorage.removeItem(k+d);}catch{}if(!thu)thayLan=0;},
  docDat(){const o=hieu(layChu(KHOA_DAT))||{},it=typeof matchMedia==='function'&&matchMedia('(prefers-reduced-motion: reduce)').matches;return {am:Number.isFinite(o.am)?Math.max(0,Math.min(1,o.am)):0,rung:typeof o.rung==='boolean'?o.rung:!it,chuLon:!!o.chuLon,nheTay:!!o.nheTay,daHoiAm:!!o.daHoiAm};},
  ghiDat(o){ghiChu(KHOA_DAT,JSON.stringify(o));}
};
