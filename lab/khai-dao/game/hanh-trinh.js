// Hành trình: điều người chơi khao khát (vọng), điều còn chắn ở giữa, chuyện có thật của hôm nay và việc đầu tiên của lần tới.
// Không có thanh phần trăm, không có danh sách nhiệm vụ, không tính ngày vắng mặt. Mọi câu ở đây đọc từ trạng thái thật.
import {NOI,THAC,MOC} from './the-gioi.js';
const da=(w,k)=>!!w.lanDau[k],noi=id=>NOI.find(n=>n.id===id);
export const VONG=[
  {id:'rong',ten:'Kẻ đi trên trời',x:3300,y:2250,thay:w=>da(w,'rong-mom'),xong:w=>w.nang,cau:'Nó đi qua, và ta quỳ.',sau:'Nắng vẫn ở lại từ hôm ấy.'},
  {id:'dinh',ten:'Đỉnh Vân Hải',x:60,y:3420,thay:w=>da(w,'vung-mom-vong'),xong:w=>da(w,'vung-van-hai'),cau:'Chỗ cao nhất nhìn thấy được. Có một cây mai trên đó.',sau:'Từ trên đó nhìn ra, chân trời lại dời xa hơn.'},
  {id:'ong-cau',ten:'Người Ngồi Câu',x:2968,y:1700,thay:w=>da(w,'gap-cau'),xong:w=>w.thach['ong-cau'].xong,cau:'Ông không đỡ. Ông chỉ không ở đó.',sau:'Ông đã đứng dậy, và đã cười.'},
  {id:'soi',ten:'Thanh Lang Vương',x:2950,y:260,thay:w=>w.thach.soi.gap,xong:w=>w.thach.soi.quen,cau:'Hai đốm sáng trong sương. Rừng này có chủ.',sau:'Nó nhường đường. Không phải vì sợ.'},
  {id:'co-anh',ten:'Cô Ảnh',x:-2560,y:240,thay:w=>da(w,'vung-kinh-dam'),xong:w=>w.thach['co-anh'].thang,cau:'Bóng nó động trước khi nó động.',sau:'Nó đã cúi đầu, một lần, bên mặt nước.'}
];
const huyetGan=w=>{const h=w.h;return ['huyet-am','huyet-suong','huyet-thac'].filter(k=>!w.huyet.includes(k)).map(noi).sort((a,b)=>Math.hypot(a.x-h.x,a.y-h.y)-Math.hypot(b.x-h.x,b.y-h.y))[0];};
const loi=(chu,x,y,id)=>({chu,x,y,id});
// Điều còn chắn giữa người chơi và khát vọng: một câu, một nơi. Suy từ trạng thái thật, không phải kịch bản đặt sẵn.
export function chan(w,vong=w.vong){
  const len=()=>{
    if(w.canh===0){
      if(w.huyet.length<2){const n=huyetGan(w);return loi('Trong núi có những chỗ đất biết thở. Ngồi xuống đó, thở cùng nó. Hơi thở giữ lại được thì chân mới đi xa hơn.',n.x,n.y,n.id);}
      return loi('Trong người đã có hơi. Dưới lòng thác có chỗ ngồi được, nếu chịu nổi sức nước.',(THAC.x0+THAC.x1)/2,24,'loi-thac');
    }
    if(w.canh===1){
      if(w.y.length<2){
        if(!w.y.includes('phong'))return loi('Gió ở Khe Gió thổi rồi nghỉ, thổi rồi nghỉ. Nó cũng đang thở. Ngồi xuống giữa khe mà thở cùng.',1470,1656,'ngo-phong');
        if(!w.y.includes('thuy'))return loi('Đỡ đòn nặng đúng lúc, vài lần, sẽ thấy lực ấy không mất đi đâu cả. Con sói trong rừng có những cú vồ rất nặng.',2950,90,'ngo-thuy');
        return loi('Đứng thủ giữa cơn gió của kẻ đi trên trời, lâu hơn một chút nữa.',3900,1523,'ngo-son');
      }
      return loi('Giờ đã đứng được trong gió của nó. Thử ngồi xuống giữa cơn gió ấy, trên Mỏm Vọng, và thở.',3900,1523,'gio-rong');
    }
    return null;
  };
  switch(vong){
    case 'rong':return w.nang?null:len()||(w.lanDau['vung-van-hai']?loi('Đợi nó trồi lên khỏi biển mây. Rồi rời tay khỏi đá.',470,3296,'nhay'):loi('Trên Đỉnh Vân Hải, nó bay ngay dưới chân.',60,3300,'len-dinh'));
    case 'dinh':return w.lanDau['vung-van-hai']?null:len()||loi('Ở Vách Mây có những cột khí bốc lên. Giữ gió dưới tà áo thì nó đưa đi.',620,1900,'vach-may');
    case 'ong-cau':return w.thach['ong-cau'].xong?null:loi(w.thach['ong-cau'].nhich?'Điều ông đã thấy rồi thì không làm ông nhúc nhích nữa. Phải là điều chưa từng đưa ra.':'Thử chạm vào ông một lần. Chỉ một lần thôi.',2968,1563,'cau');
    case 'soi':return w.thach.soi.quen?null:loi('Nó đợi ta quay lưng. Đừng quay lưng. Cú vồ nặng, nhưng vồ xong nó phải lấy lại chân.',2950,90,'soi');
    case 'co-anh':return w.thach['co-anh'].thang?null:loi('Đừng nhìn hình. Nhìn dưới nước.',-1900,0,'co-anh');
  }
  return null;
}
export const vongThay=w=>VONG.filter(v=>v.thay(w));
export const vongXong=(w,id=w.vong)=>!!VONG.find(v=>v.id===id)?.xong(w);
// Những việc có thể là "việc đầu tiên" của lần tới: tối đa ba, lấy từ chỗ đang dở
export function viecToi(w){
  const ra=[],them=(id,chu)=>{if(!ra.some(r=>r.id===id))ra.push({id,chu});};
  const c=chan(w);if(c)them(c.id,{'huyet-am':'Ngồi thở ở gốc mai già.','huyet-suong':'Tìm chỗ đất biết thở trong rừng sâu.','huyet-thac':'Leo lên hang sau màn nước.','loi-thac':'Ngồi xuống dưới lòng thác.','ngo-phong':'Ngồi giữa Khe Gió, thở theo gió.','ngo-thuy':'Tập đỡ cú vồ của con sói cho đúng lúc.','ngo-son':'Đứng thủ giữa cơn gió của rồng.','gio-rong':'Lên Mỏm Vọng, ngồi đợi cơn gió của nó.','len-dinh':'Tìm đường lên Đỉnh Vân Hải.','nhay':'Ra mép Vân Hải. Nhảy.','vach-may':'Theo cột khí mà lên Vách Mây.',cau:'Đưa cho Người Ngồi Câu một điều ông chưa từng thấy.',soi:'Vào rừng, và không quay lưng.','co-anh':'Ra Kính Đầm, nhìn dưới nước.'}[c.id]);
  if(!w.lanDau['rong-mom'])them('mom','Leo lên chỗ cao sau thác xem cái gì bay qua.');
  if(w.thach.soi.gap&&!w.thach.soi.quen)them('soi','Vào rừng, và không quay lưng.');
  if(w.lanDau['gap-cau']&&!w.thach['ong-cau'].xong)them('cau','Đưa cho Người Ngồi Câu một điều ông chưa từng thấy.');
  if(!w.thach['co-anh'].thang)them('co-anh','Ra Kính Đầm, nhìn dưới nước.');
  const n=w.canh===0&&huyetGan(w);if(n)them(n.id,'Tìm một chỗ đất biết thở nữa.');
  if(w.canh>=1&&w.y.length<4)them('y','Tìm một ý mới.');
  if(!ra.length)them('di','Đi dạo một vòng núi, không để làm gì.');
  return ra.slice(0,3);
}
const Y_TEN={thuy:'Thủy',phong:'Phong',son:'Sơn',anh:'Ảnh'};
const MOC_CHU={huyet:m=>'Thở trọn một hơi ở '+(noi(m.id)?.ten||'một linh huyệt')+'.','canh-1':()=>'Ngồi được dưới thác. Vào Luyện Khí.','canh-2':()=>'Thở cùng cơn gió của rồng. Vào Trúc Cơ.','canh-3':()=>'Bắt được thanh kiếm giữa trời. Biết ngự kiếm.',
  'ngo-thuy':()=>'Hiểu ra một điều ở nước.','ngo-phong':()=>'Hiểu ra một điều ở gió.','ngo-son':()=>'Hiểu ra một điều ở đá.','ngo-anh':()=>'Hiểu ra một điều ở bóng.',quy:()=>'Lần đầu thấy nó bay qua. Đã quỳ.','mat-non':()=>'Gió lấy mất cái nón.','dung-vung':()=>'Nó bay qua, và lần này không quỳ.',
  'soi-nhuong':()=>'Con sói đầu đàn nhường đường.','anh-cui':()=>'Cô Ảnh cúi đầu.','cau-nhich':()=>'Người Ngồi Câu nhúc nhích.','cau-dung':()=>'Người Ngồi Câu đứng dậy.','thang-cau':()=>'Người Ngồi Câu cười.','qua-khe':()=>'Qua được Khe Gió.','len-lung':()=>'Nhảy khỏi Vân Hải. Đáp xuống lưng rồng.','rut-kiem':()=>'Rút được thanh kiếm cũ.',nang:()=>'Mây rách. Nắng xuống thung lũng.','anh-gan':()=>'Ngồi yên bên đầm. Cô Ảnh lại gần.',
  vung:m=>m.id==='am'?null:'Lần đầu tới '+({'kinh-dam':'Kính Đầm','rung-suong':'Rừng Sương','chan-thac':'Chân Thác','mom-vong':'Mỏm Vọng','khe-gio':'Khe Gió','doan-kieu':'Đoạn Kiều','vach-may':'Vách Mây','van-hai':'Đỉnh Vân Hải'}[m.id]||'một nơi mới')+'.'};
// Chuyện có thật từ lần khép ngày trước tới giờ. Việc không thành cũng là chuyện có thật, ghi như nó là.
export function chuyenHomNay(w){
  const l=[];for(const m of w.moc.slice(w.mocNgay)){const f=MOC_CHU[m.k],c=f&&f(m);if(c&&!l.includes(c))l.push(c);}
  const n=w.homNay,lan=(k,mot,nhieu)=>{const c=n[k]||0;if(c===1)l.push(mot);else if(c>1)l.push(nhieu.replace('#',c));};
  lan('nga','Ngã một lần, rồi dậy.','Ngã # lần, rồi dậy cả # lần.'.replace('cả #','cả'));lan('do-dung','Đỡ đúng lúc một đòn.','Đỡ đúng lúc # đòn.');lan('roi-khe','Rơi khỏi Khe Gió một lần.','Rơi khỏi Khe Gió # lần.');lan('hong-thac','Bị thác đẩy ra một lần.','Bị thác đẩy ra # lần.');lan('cau-moi','Đưa cho ông câu một điều mới.','Đưa cho ông câu # điều mới.');
  return l.slice(-9);
}
export function khepNgay(w,{viec=null,ngoaiKia,luc=0}={}){
  const l=chuyenHomNay(w);w.ngay=[...(w.ngay||[]),{luc,viec:l}].slice(-60);w.viec=viec&&viec.chu?{id:viec.id||'tu-viet',chu:String(viec.chu).slice(0,120)}:null;
  if(ngoaiKia!==undefined)w.ngoaiKia=ngoaiKia&&ngoaiKia.chu?{khi:String(ngoaiKia.khi||'').slice(0,80),chu:String(ngoaiKia.chu).slice(0,120),luc}:null;
  w.homNay={};w.mocNgay=w.moc.length;w.am={...MOC.am};return l;
}
export {Y_TEN};
