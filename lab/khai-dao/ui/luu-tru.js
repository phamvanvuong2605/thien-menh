// Ghi/đọc localStorage. Khóa riêng của Khai Đạo; phòng thử có khóa khác và không bao giờ chạm hành trình thật.
// Nguyên tắc: không bao giờ đè lên thứ mình không đọc được. Bản hỏng hay bản của phiên bản mới hơn được cất nguyên văn sang khóa riêng.
import {hopLe,nangCap,PHIEN_BAN} from '../game/luu.js';
export const KHOA='thien-menh.lab.khai-dao.v1',KHOA_THU='thien-menh.lab.khai-dao.phong-thu.v1',KHOA_DAT='thien-menh.lab.khai-dao.thiet-dat.v1';
const layChu=k=>{try{return localStorage.getItem(k);}catch{return null;}},ghiChu=(k,v)=>{try{localStorage.setItem(k,v);return true;}catch{return false;}},hieu=c=>{try{return JSON.parse(c);}catch{return null;}};
const doc1=k=>{const c=layChu(k);if(c===null)return {tt:'trong'};const o=hieu(c);if(o&&Number.isInteger(o.phienBan)&&o.phienBan>PHIEN_BAN)return {tt:'moi-hon',c};const q=nangCap(o);return hopLe(q)?{tt:'duoc',o:q}:{tt:'hong',c};};
const catHong=(k,c)=>{const cu=layChu(k+'.hong');if(cu===c)return true;if(cu!==null)ghiChu(k+'.hong-cu',cu);return ghiChu(k+'.hong',c);};
let thayLan=0,thayMa='',thayNap=null; // số lần ghi và mã riêng của hành trình mà thẻ này thấy gần nhất; 0 là chưa có bản nào
const xaTheNao=c=>{const o=hieu(c)||{};return (o.canh|0)*100+(o.huyet?.length||0)*10+(o.y?.length||0)+Math.min(9,(o.moc?.length||0)/20);};
export const luuTru={
  // {tt: 'trong' | 'duoc' | 'cuu' (đọc từ bản kề trước) | 'moi-hon' | 'hong', o, daCat}. nhin: chỉ xem, không coi là thẻ này đã nhận bản ấy
  xem(thu=false,nhin=false){const k=thu?KHOA_THU:KHOA,a=doc1(k),nho=(n,ma='',nap=null)=>{if(!thu&&!nhin){thayLan=n;thayMa=ma;thayNap=nap;}};if(a.tt==='duoc'){nho(a.o.lan|0,a.o.ma||'',a.o.nap??null);return a;}if(a.tt==='moi-hon')return a;nho(0);
    if(a.tt==='hong'){a.daCat=catHong(k,a.c);const b=doc1(k+'.truoc');if(b.tt==='duoc')return {tt:'cuu',o:b.o,daCat:a.daCat};}return a;},
  doc(thu=false){return this.xem(thu).o||null;},
  // 'duoc' | 'loi' (bộ nhớ đầy hoặc bị chặn) | 'the-khac' (thẻ khác vừa ghi) | 'moi-hon'
  ghi(o,thu=false){const k=thu?KHOA_THU:KHOA,cu=layChu(k),c=cu===null?null:hieu(cu);if(c&&c.phienBan>PHIEN_BAN)return 'moi-hon';
    if(!thu){if(hopLe(c)&&((c.lan|0)!==thayLan||(c.ma||'')!==thayMa))return 'the-khac';o={...o,lan:Math.max(c?.lan|0,thayLan)+1,ma:thayMa||Math.random().toString(36).slice(2,12),nap:thayNap};}
    if(cu!==null&&!hopLe(c)&&!catHong(k,cu))return 'loi';
    if(!ghiChu(k,JSON.stringify(o)))return 'loi';if(!thu){thayLan=o.lan;thayMa=o.ma;if(cu&&hopLe(c))ghiChu(k+'.truoc',cu);}return 'duoc';},
  // Cất hành trình đang có trước khi thay bằng mã vừa dán. Mã dán vào mà chưa đi bước nào thì không cất, nên dán nhầm bao nhiêu mã liền nhau cũng không đẩy hành trình thật ra.
  // Giữ hai bản: hành trình gần nhất đã thật sự đi, và bản đi xa nhất trong những bản nó thay chỗ. ma là chữ sắp nạp, choi là số giây đã chơi ghi trong đó.
  catTruocKhiNap(ma,choi=0){const c=layChu(KHOA),K1=KHOA+'.truoc-khi-nap',K2=KHOA+'.xa-nhat',cu=layChu(K1),xa=layChu(K2),o=c===null?null:hieu(c),nap=ma===cu||ma===xa?null:choi;
    if(c!==null&&(!o||o.nap==null||(o.choi||0)-o.nap>20)){if(cu!==null&&(xa===null||xaTheNao(cu)>=xaTheNao(xa))&&!ghiChu(K2,cu))return false;if(!ghiChu(K1,c))return false;}thayNap=nap;return true;},
  docTruocKhiNap(){return layChu(KHOA+'.truoc-khi-nap');},
  docXaNhat(){const c=layChu(KHOA+'.xa-nhat');return c===layChu(KHOA+'.truoc-khi-nap')?null:c;},
  giuBan(){const a=doc1(KHOA);thayLan=a.o?a.o.lan|0:0;thayMa=a.o?.ma||'';thayNap=a.o?.nap??null;}, // sau khi người chơi chọn thẻ này
  xoa(thu=false){const k=thu?KHOA_THU:KHOA;for(const d of ['','.truoc','.truoc-khi-nap','.xa-nhat','.hong','.hong-cu'])try{localStorage.removeItem(k+d);}catch{}if(!thu){thayLan=0;thayMa='';thayNap=null;}},
  docDat(){const o=hieu(layChu(KHOA_DAT))||{},it=typeof matchMedia==='function'&&matchMedia('(prefers-reduced-motion: reduce)').matches;return {am:Number.isFinite(o.am)?Math.max(0,Math.min(1,o.am)):0,rung:typeof o.rung==='boolean'?o.rung:!it,chuLon:!!o.chuLon,nheTay:!!o.nheTay,daHoiAm:!!o.daHoiAm};},
  ghiDat(o){ghiChu(KHOA_DAT,JSON.stringify(o));}
};
