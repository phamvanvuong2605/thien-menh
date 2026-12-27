// Hành trình: điều người chơi khao khát (vọng), điều còn chắn ở giữa, chuyện có thật của hôm nay và việc đầu tiên của lần tới.
// Không có thanh phần trăm, không có danh sách nhiệm vụ, không tính ngày vắng mặt. Mọi câu ở đây đọc từ trạng thái thật.
// Khát vọng, điều còn chắn và câu chuyện của mỗi thử thách nằm trong chính mô-đun của nó (khatVong, chuyen); tệp này chỉ gom lại.
import {NOI,THAC,MOC} from './the-gioi.js';
import {THU_THACH} from './thu-thach/index.js';
const da=(w,k)=>!!w.lanDau[k],noi=id=>NOI.find(n=>n.id===id);
const DINH={id:'dinh',ten:'Đỉnh Vân Hải',x:60,y:3420,thay:w=>da(w,'vung-mom-vong'),xong:w=>da(w,'vung-van-hai'),cau:'Chỗ cao nhất nhìn thấy được. Có một cây mai trên đó.',sau:'Từ trên đó nhìn ra, chân trời lại dời xa hơn.',
  chan:(w,len)=>len()||{id:'vach-may',x:620,y:1900,chu:'Ở Vách Mây có những cột khí bốc lên. Giữ gió dưới tà áo thì nó đưa đi.',viec:'Theo cột khí mà lên Vách Mây.'}};
export const VONG=[];
const VAN_DAI={id:'van-dai',ten:'Ngọn đèn trên mây',x:4480,y:4300,thay:w=>w.nang,xong:w=>da(w,'vung-van-dai'),goi:w=>w.nang,cau:'Mây rách rồi mới thấy: xa lắm, có một ngọn đèn. Ban ngày vẫn sáng.',sau:'Ngọn đèn vẫn sáng. Người thắp nó thì không ở đó.',
  chan:()=>({id:'van-dai',x:4480,y:4200,chu:'Không có đường nào đi bộ tới đó.',viec:'Bay tới chỗ có ngọn đèn trên mây.'})};
export function gomVong(){const l=THU_THACH.filter(m=>m.khatVong).map(m=>({id:m.id,...m.khatVong}));l.splice(1,0,DINH);l.push(VAN_DAI);VONG.splice(0,VONG.length,...l);return VONG;}
gomVong();
const huyetGan=w=>{const h=w.h;return ['huyet-am','huyet-suong','huyet-thac'].filter(k=>!w.huyet.includes(k)).map(noi).sort((a,b)=>Math.hypot(a.x-h.x,a.y-h.y)-Math.hypot(b.x-h.x,b.y-h.y))[0];};
const loi=(id,x,y,chu,viec)=>({id,x,y,chu,viec});
// Điều còn chắn giữa người chơi và khát vọng: một câu, một nơi. Suy từ trạng thái thật, không phải kịch bản đặt sẵn.
const lenCanh=w=>{ // muốn tới được trên cao thì phải qua Luyện Khí rồi Trúc Cơ
  if(w.canh===0){
    if(w.huyet.length<2){const n=huyetGan(w);return loi(n.id,n.x,n.y,'Trong núi có những chỗ đất biết thở. Ngồi xuống đó, thở cùng nó. Hơi thở giữ lại được thì chân mới đi xa hơn.',{'huyet-am':'Ngồi thở ở gốc mai già.','huyet-suong':'Tìm chỗ đất biết thở trong rừng sâu.','huyet-thac':'Leo lên hang sau màn nước.'}[n.id]);}
    return loi('loi-thac',(THAC.x0+THAC.x1)/2,24,'Trong người đã có hơi. Dưới lòng thác có chỗ ngồi được, nếu chịu nổi sức nước.','Ngồi xuống dưới lòng thác.');
  }
  if(w.canh===1){
    if(w.y.length<2){
      if(!w.y.includes('phong'))return loi('ngo-phong',1470,1656,'Gió ở Khe Gió thổi rồi nghỉ, thổi rồi nghỉ. Nó cũng đang thở. Ngồi xuống giữa khe mà thở cùng.','Ngồi giữa Khe Gió, thở theo gió.');
      if(!w.y.includes('thuy'))return loi('ngo-thuy',2950,90,'Đỡ đòn nặng đúng lúc, vài lần, sẽ thấy lực ấy không mất đi đâu cả. Con sói trong rừng có những cú vồ rất nặng.','Tập đỡ cú vồ của con sói cho đúng lúc.');
      return loi('ngo-son',3900,1523,'Đứng thủ giữa cơn gió của kẻ đi trên trời, lâu hơn một chút nữa.','Đứng thủ giữa cơn gió của rồng.');
    }
    return loi('gio-rong',3900,1523,'Giờ đã đứng được trong gió của nó. Thử ngồi xuống giữa cơn gió ấy, trên Mỏm Vọng, và thở.','Lên Mỏm Vọng, ngồi đợi cơn gió của nó.');
  }
  return null;
};
export function chan(w,vong=w.vong){const v=VONG.find(q=>q.id===vong);return !v||v.xong(w)?null:v.chan(w,()=>lenCanh(w));}
export const vongThay=w=>VONG.filter(v=>v.thay(w));
export const vongXong=(w,id=w.vong)=>!!VONG.find(v=>v.id===id)?.xong(w);
// Những việc có thể là "việc đầu tiên" của lần tới: tối đa ba, lấy từ chỗ đang dở
export function viecToi(w){
  const ra=[],them=(id,chu,x=null,y=null,vong=null)=>{if(chu&&!ra.some(r=>r.id===id))ra.push({id,chu,x,y,vong});};
  const c=chan(w);if(c)them(c.id,c.viec,c.x,c.y,w.vong);
  if(!da(w,'rong-mom'))them('mom','Leo lên chỗ cao sau thác xem cái gì bay qua.',3900,1523);
  for(const v of VONG)if(v.goi?.(w)&&!v.xong(w)){const k=v.chan(w,()=>null);if(k)them(k.id,k.viec,k.x,k.y,v.id);}
  const n=w.canh===0&&huyetGan(w);if(n)them(n.id,'Tìm một chỗ đất biết thở nữa.',n.x,n.y);
  if(w.canh>=1&&w.y.length<4)them('y','Tìm một ý mới.');
  if(w.nang){them('cho-rong','Ngồi ở Mỏm Vọng, chờ nó bay qua lần nữa.',3900,1523);them('bay-lai','Bay một vòng, ghé lại chỗ từng quỳ.',3900,1523);}
  if(!ra.length)them('di','Đi dạo một vòng núi, không để làm gì.');
  return ra.slice(0,3);
}
// Việc để dành từ lần trước đã xong chưa: chỉ nhìn điều đã xảy ra trong thế giới. Việc tự viết thì chỉ người chơi biết.
export function viecXong(w,v=w.viec){
  if(!v)return false;if(v.id.startsWith('huyet-'))return w.huyet.includes(v.id);if(v.id.startsWith('ngo-'))return w.y.includes(v.id.slice(4));
  const x={'loi-thac':()=>w.canh>=1,'gio-rong':()=>w.canh>=2,'len-dinh':()=>da(w,'vung-van-hai'),'vach-may':()=>da(w,'vung-van-hai'),nhay:()=>da(w,'len-lung'),mom:()=>da(w,'rong-mom'),y:()=>w.y.length>=4,'cho-rong':()=>w.thach.rong.gd==='qua'&&w.vung==='mom-vong','bay-lai':()=>w.h.tt==='ngu'&&Math.hypot(w.h.x-3900,w.h.y-1523)<700,di:()=>Math.abs(w.h.x-w.am.x)>900}[v.id];
  if(x)return x();const q=VONG.find(q=>q.id===(v.vong||v.id)); // việc do một thử thách đặt ra: xong khi khát vọng ấy đã thành, hoặc khi điều chắn ấy không còn chắn nữa
  return !!q&&(q.xong(w)||!!v.vong&&q.chan(w,()=>null)?.id!==v.id);
}
const Y_TEN={thuy:'Thủy',phong:'Phong',son:'Sơn',anh:'Ảnh'};
const CHUYEN={__proto__:null,huyet:m=>'Thở trọn một hơi ở '+(noi(m.id)?.ten||'một linh huyệt')+'.','canh-1':()=>'Ngồi được dưới thác. Vào Luyện Khí.','canh-2':()=>'Thở cùng cơn gió của rồng. Vào Trúc Cơ.','canh-3':()=>'Bắt được thanh kiếm giữa trời. Biết ngự kiếm.',
  'ngo-thuy':()=>'Đỡ được mấy đòn nặng. Có thêm ý Thủy.','ngo-phong':()=>'Thở cùng Khe Gió. Có thêm ý Phong.','ngo-son':()=>'Đứng thủ trong gió rồng. Có thêm ý Sơn.','ngo-anh':()=>'Đứng gần Cô Ảnh. Có thêm ý Ảnh.',nang:()=>'Mây rách. Nắng xuống thung lũng.',
  vung:m=>m.id==='am'?null:'Lần đầu tới '+({'kinh-dam':'Kính Đầm','rung-suong':'Rừng Sương','chan-thac':'Chân Thác','mom-vong':'Mỏm Vọng','khe-gio':'Khe Gió','doan-kieu':'Đoạn Kiều','vach-may':'Vách Mây','van-hai':'Đỉnh Vân Hải','van-dai':'Vân Đài'}[m.id]||'một nơi mới')+'.'};
const chuyenCua=k=>CHUYEN[k]||THU_THACH.find(m=>m.chuyen&&Object.hasOwn(m.chuyen,k))?.chuyen[k];
// Chuyện có thật từ lần khép ngày trước tới giờ. Việc không thành cũng là chuyện có thật, ghi như nó là.
export function chuyenHomNay(w){
  const l=[];for(const m of w.moc.slice(w.mocNgay)){const f=chuyenCua(m.k),c=typeof f==='string'?f:f&&f(m);if(c&&!l.includes(c))l.push(c);}
  const n=w.homNay,lan=(k,mot,nhieu)=>{const c=n[k]||0;if(c===1)l.push(mot);else if(c>1)l.push(nhieu.replace('#',c));};
  lan('nga','Ngã một lần, rồi dậy.','Ngã # lần. Lần nào cũng dậy.');lan('do-dung','Đỡ đúng lúc một đòn.','Đỡ đúng lúc # đòn.');lan('roi-khe','Rơi khỏi Khe Gió một lần.','Rơi khỏi Khe Gió # lần.');lan('hong-thac','Bị thác đẩy ra một lần.','Bị thác đẩy ra # lần.');lan('cau-moi','Đưa cho ông câu một điều mới.','Đưa cho ông câu # điều mới.');
  return l.slice(-9);
}
export function khepNgay(w,{viec=null,ngoaiKia,luc=0}={}){
  const l=chuyenHomNay(w);w.ngay=[...(w.ngay||[]),{luc,viec:l}].slice(-60);w.viec=viec&&viec.chu?{id:viec.id||'tu-viet',chu:String(viec.chu).slice(0,120),x:viec.x??null,y:viec.y??null,vong:viec.vong??null}:null;
  if(ngoaiKia!==undefined)w.ngoaiKia=ngoaiKia&&ngoaiKia.chu?{khi:String(ngoaiKia.khi||'').slice(0,80),chu:String(ngoaiKia.chu).slice(0,120),luc}:null;
  w.homNay={};w.mocNgay=w.moc.length;w.am={...MOC.am};return l;
}
export {Y_TEN};
