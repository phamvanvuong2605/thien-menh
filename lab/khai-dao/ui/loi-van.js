import {THU_THACH} from '../game/thu-thach/index.js';
// Toàn bộ chữ người chơi đọc trong lúc đi. Giữ ngắn; nói điều đang có, không dạy đời.
export const TEN_VUNG={'kinh-dam':'Kính Đầm',am:'Am Vọng Vân','rung-suong':'Rừng Sương','chan-thac':'Chân Thác','mom-vong':'Mỏm Vọng','khe-gio':'Khe Gió','doan-kieu':'Đoạn Kiều','vach-may':'Vách Mây','van-hai':'Đỉnh Vân Hải','van-dai':'Vân Đài'};
export const PHU_VUNG={'kinh-dam':'Mặt nước không soi đúng những gì ở trên nó.',am:'Một mái am, một ấm trà.','rung-suong':'Trong sương có thứ gì đi cùng.','chan-thac':'Phía trên còn cao.','mom-vong':'Từ đây nhìn thấy gần hết thung lũng.','khe-gio':'Gió thổi rồi nghỉ, thổi rồi nghỉ.','doan-kieu':'Cầu gãy đã lâu.','vach-may':'Khí bốc lên từ dưới sâu.','van-hai':'Hết núi. Còn mây.','van-dai':'Đèn còn sáng.'};
export const CANH_CHU=[null,
  {ten:'Luyện Khí',cau:'Giữa không trung vẫn còn một bước nữa.',day:{phim:'Nhảy thêm một lần khi đang ở trên không. Áp vào vách đá rồi nhảy để bật ra. Shift lướt được cả trên không.',cham:'Chạm Nhảy thêm một lần khi đang ở trên không. Áp vào vách đá rồi nhảy để bật ra. Né dùng được cả trên không.',tay:'Nhảy thêm một lần khi đang ở trên không. Áp vào vách đá rồi nhảy để bật ra. Né dùng được cả trên không.'}},
  {ten:'Trúc Cơ',cau:'Gió không còn xô người nữa. Gió đỡ người.',day:{phim:'Giữ phím nhảy khi đang rơi để cưỡi gió. Gặp cột khí thì cứ giữ.',cham:'Giữ Nhảy khi đang rơi để cưỡi gió. Gặp cột khí thì cứ giữ.',tay:'Giữ nút nhảy khi đang rơi để cưỡi gió. Gặp cột khí thì cứ giữ.'}},
  {ten:'Ngự Kiếm',cau:'Trên trời hóa ra cũng có đường.',day:{phim:'F để bước lên kiếm và bước xuống. Các phím mũi tên đi mọi hướng.',cham:'Nút Kiếm để bước lên và bước xuống. Cần trái đi mọi hướng.',tay:'Cò phải để bước lên kiếm và bước xuống.'}}];
export const NGO_CHU={thuy:'Ngộ ra Thủy',phong:'Ngộ ra Phong',son:'Ngộ ra Sơn',anh:'Ngộ ra Ảnh'};
export const NGO_HOI={thuy:'Đỡ những đòn thật nặng, đúng lúc.',phong:'Có một khe núi thở theo nhịp.',son:'Có một cơn gió không ai đứng vững được.',anh:'Có một sinh linh mà bóng đi trước hình.'};
// Chỉ dẫn hiện đúng lúc cần và tự biến mất khi đã làm được. {phím, chạm, tay cầm}
export const yen=w=>w.noi==='nui'&&THU_THACH.every(m=>!m.yen||m.yen(w.thach[m.id])); // không thử thách nào đang giao chiến
export const DAY=[
  {id:'di',khi:w=>w.t>1.2&&w.h.tt!=='quy'&&!w.lanDau['vung-rung-suong'],xong:(w,s)=>s.di>260,chu:{phim:'← → để đi. Đường vào núi ở bên phải.',cham:'Kéo cần trái để đi. Đường vào núi ở bên phải.',tay:'Cần trái để đi. Đường vào núi ở bên phải.'}},
  {id:'nhay',khi:w=>!w.lanDau['rong-mom']&&w.h.x>3880&&w.h.y<420&&w.vung==='chan-thac',xong:w=>w.h.y>560,chu:{phim:'↑ để nhảy. Chạm tới mép đá thì tự bám lên.',cham:'Nhảy. Chạm tới mép đá thì tự bám lên.',tay:'A để nhảy. Chạm tới mép đá thì tự bám lên.'}},
  {id:'danh',khi:w=>['rinh','thu-vo','thu-can','vo','ap'].includes(w.thach.soi.tt),xong:(w,s)=>s.chem>3||w.thach.soi.quen,chu:{phim:'Đừng quay lưng. J chém, K chém nặng, L thủ, Shift né.',cham:'Đừng quay lưng. Chém, Nặng, Thủ, hoặc Né.',tay:'Đừng quay lưng. X chém, Y chém nặng, LB thủ, B né.'}},
  {id:'do',khi:w=>w.thach.soi.gap&&!w.thach.soi.quen&&['thu-vo','thu-can','rinh'].includes(w.thach.soi.tt)&&w.lanDau['day-danh'],xong:w=>(w.ky['do-dung']||0)>0||w.thach.soi.quen,chu:{phim:'Bấm L đúng lúc nó tới, nó sẽ mất đà. Vồ hụt thì nó phải gượng lại.',cham:'Chạm Thủ đúng lúc nó tới, nó sẽ mất đà.',tay:'LB đúng lúc nó tới, nó sẽ mất đà.'}},
  {id:'ngoi',khi:(w,s)=>w.h.dat&&yen(w)&&s.gan?.loai==='huyet'&&!w.huyet.includes(s.gan.id)&&w.h.tt!=='toa',xong:w=>w.huyet.length>0,chu:{phim:'Chỗ này đất thở. Đứng yên, giữ ↓ để ngồi xuống.',cham:'Chỗ này đất thở. Đứng yên, kéo cần xuống để ngồi.',tay:'Chỗ này đất thở. Đứng yên, giữ xuống để ngồi.'}},
  {id:'tho',giu:true,khi:w=>!!w.nhip&&w.huyet.length<1,xong:w=>w.huyet.length>0,chu:{phim:'Vòng sáng thu lại: giữ ↓, hít vào. Vòng mở ra: thả ↓, thở ra.',cham:'Vòng sáng thu lại: kéo cần xuống, hít vào. Vòng mở ra: buông tay, thở ra.',tay:'Vòng sáng thu lại: giữ xuống, hít vào. Vòng mở ra: buông, thở ra.'}},
  {id:'vong',khi:w=>yen(w)&&w.lanDau['rong-mom']&&w.thach.rong.gd==='xa'&&w.h.dat,xong:w=>!!w.vong,chu:{phim:'V để nhìn ra xa',cham:'Nút Vọng để nhìn ra xa',tay:'Nút Back để nhìn ra xa'}},
  {id:'y',khi:w=>yen(w)&&w.y.length>0,xong:w=>w.lanDau['mo-bang'],chu:{phim:'Tab để xem ý vừa ngộ và đặt nó vào thế khác',cham:'Mở Thân để xem ý vừa ngộ và đặt nó vào thế khác',tay:'Start để xem ý vừa ngộ và đặt nó vào thế khác'}},
  {id:'lua',khi:w=>w.noi==='lung-rong'&&w.thach['lung-rong'].baoLua,xong:(w,s)=>s.quaLua>1,chu:{phim:'Gió sắp lùa. Ngồi thấp xuống (giữ ↓) hoặc thủ.',cham:'Gió sắp lùa. Kéo cần xuống để ngồi, hoặc Thủ.',tay:'Gió sắp lùa. Giữ xuống để ngồi, hoặc thủ.'}},
  {id:'rut',giu:true,khi:w=>w.noi==='lung-rong'&&w.thach['lung-rong'].gd==='rut',xong:w=>w.canh>=3,chu:{phim:'Lại sát thanh kiếm, giữ K giữa hai cơn gió',cham:'Lại sát thanh kiếm, giữ Nặng giữa hai cơn gió',tay:'Lại sát thanh kiếm, giữ Y giữa hai cơn gió'}},
  {id:'bat',giu:true,khi:w=>w.noi==='roi'&&w.thach['lung-rong'].t>1.4,xong:w=>w.canh>=3,chu:{phim:'← → với theo thanh kiếm',cham:'Kéo cần với theo thanh kiếm',tay:'Cần trái với theo thanh kiếm'}}
];
// Một câu khi có chuyện vừa xảy ra
export const KE={
  'thac-som':()=>'Nước đè xuống. Trong người còn rỗng quá.',
  'anh-vao':(e,s)=>!s.trang&&(s.trang=1,'Trên trời không có trăng.'),
  'troi-mong':()=>'Hơi mỏng dần. Lên nữa thì dưới chân phải có thứ gì để đứng.',
  'gio-cao':()=>'Trên cao gió nó thổi bạt cả người. Sát lưng thì lặng.',
  'rong-som':()=>'Hơi nó dài quá, theo không kịp. Trong người phải có sẵn hai thứ đã: nước, gió, núi, hay bóng.',
  'mat-non':()=>'Gió lấy mất cái nón.',
  'dung-vung':()=>'Lần này không quỳ.',
  'nhay-som':()=>'Nó bay ngay dưới chân. Nhưng nhảy bây giờ thì chỉ là rơi.',
  'hut-hoi':(e,s)=>s.hut++%6===0?'Né dồn dập quá, hụt hơi rồi. Chậm lại một nhịp thì mới lách được.':null,
  'soi-chai':(e,s)=>s.chai++%14===5?'Lông nó dày quá. Lúc nó còn vững chân thì chém chẳng thấm.':null,
  'tinh-lai':(e,s)=>s.tinh++%3===0?'Tỉnh lại. Trà vẫn còn ấm.':null,
  'mo-huyet':e=>({'huyet-am':'Gốc mai già và một hơi thở. Khí trong người nhiều thêm một phần.','huyet-suong':'Dưới lớp lá mục, đất cũng phập phồng. Khí lại thêm một phần.','huyet-thac':'Sau màn nước chỉ còn nghe hơi mình. Khí lại thêm một phần.'}[e.id]||'Đất thở, người thở. Khí trong người nhiều thêm một phần.'),
  'lac-nhip':()=>null,'hong-nhip':e=>e.loai==='thac'?'Nước đẩy ra. Hơi thở lạc trước, chân mới trượt sau.':'Gió đẩy ra. Hơi thở lạc trước.',
  'soi-nhuong':()=>'Nó lùi một bước, rồi cúi đầu.',
  'soi-so-tai':()=>'Nó đứng dậy. Lần này là chơi.',
  'cau-nhich':e=>e.n===1?'Ông nhúc nhích.':null,'cau-lap':(e,s)=>s.lap++%3===0?'Ông đã thấy chiêu này rồi.':null,'cau-dung':()=>'Ông đặt cần câu xuống. Rồi đứng dậy.','cau-cuoi':()=>'Ông cười, và ngồi lại chỗ cũ.','cau-gat':(e,s)=>e.lap&&s.gat++%3===0?'Cùng một chiêu, không chạm được ông hai lần liền.':null,
  'anh-vao':()=>null,'anh-truot':(e,s)=>s.truot++%4===0?'Chém trúng hình. Hình chỉ là nước.':null,'anh-cui':()=>'Cô Ảnh cúi đầu.',
  'len-lung':e=>e.lan===1?'Dưới chân là vảy, và cả một bầu trời đang chạy.':null,'thay-kiem':()=>'Một thanh kiếm cũ, cắm ở đây đã lâu.','nhich-kiem':e=>e.nac===1?'Nhúc nhích rồi.':null,'hat-lai':(e,s)=>s.hat++%4===0?'Gió của chính nó hất trở lại.':null,
  'roi-khe':e=>e.lan===1?'Rơi xuống rừng. Khe Gió vẫn thổi ở trên kia.':null,'qua-khe':()=>null,
  'ngoi-doi':()=>'Gió đổi chiều. Nó sắp qua.'
};
export const MAT_RONG=[[2.2,'Nó quay lại nhìn.'],[5.2,'Lâu lắm rồi mới có người rút cái đó ra.']];
export const NANG=['Mây rách một đường dài.','Nắng xuống tới Am, rồi ở lại.'];
