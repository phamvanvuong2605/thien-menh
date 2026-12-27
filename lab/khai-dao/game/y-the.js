// Ý × Thế. Mỗi ý gắn vào một thế làm đổi VIỆC người chơi làm được, không chỉ đổi sát thương.
// Hàm trong bảng chỉ chạm vào thế giới qua các thao tác của lõi: thêm vật, đặt vận tốc, phát sự kiện.
import {kep,dau} from './toan.js';
export const THE={
  nhe:{ten:'Chém',phim:'J'},trong:{ten:'Chém nặng',phim:'K'},thu:{ten:'Thủ',phim:'L'},bo:{ten:'Né',phim:'Shift'}
};
export const Y={
  thuy:{ten:'Thủy',mau:[.42,.86,.92],cau:'Nước không đánh trả. Nước mượn.'},
  phong:{ten:'Phong',mau:[.80,.95,.74],cau:'Gió đi được vì không giữ gì lại.'},
  son:{ten:'Sơn',mau:[.95,.74,.42],cau:'Núi không thắng gió. Núi chỉ không đi đâu cả.'},
  anh:{ten:'Ảnh',mau:[.72,.66,.98],cau:'Bóng tới trước. Thân chỉ đi theo.'}
};
const vat=(w,o)=>{w.vat.push({t:0,id:++w.dem,...o});return w.vat[w.vat.length-1];};
export const BANG={
  'nhe.thuy':{ten:'Liên Ba',phi:.5,ta:'Nhát chém đẩy đi một con sóng, bò theo mặt đất và leo cả dốc.',
    cham(w,h){vat(w,{loai:'song',x:h.x+h.mat*60,y:h.y,vx:h.mat*560,song:1,dmg:1,mat:h.mat});}},
  'trong.thuy':{ten:'Triều Dâng',phi:1,ta:'Dựng một cột nước ngay dưới chân: hất địch lên và nâng cả mình theo, mỗi lần rời đất một lần.',
    cham(w,h){vat(w,{loai:'cot-nuoc',x:h.x+h.mat*46,y:h.y,song:.55,dmg:2});if(!h.trieu){h.vy=1080;h.dat=false;h.nhayHai=true;h.trieu=true;}else h.vy=Math.max(h.vy,240);}},
  'thu.thuy':{ten:'Tá Lực',phi:0,ta:'Lực đỡ được không mất đi. Nhát chém kế tiếp trả lại nguyên vẹn.',
    do(w,h,d){h.ta=kep(h.ta+(d.nang?2:1),0,3);w.bao('ta-luc',{x:h.x,y:h.y,n:h.ta});}},
  'bo.thuy':{ten:'Đạp Thủy',phi:.5,ta:'Lướt dài hơn, và mặt nước đỡ được bàn chân.',
    lao(w,h){h.lao.con*=1.45;h.dapNuoc=1.6;}},
  'nhe.phong':{ten:'Phong Nhận',phi:.4,ta:'Chém trong không trung thì không rơi. Lưỡi gió vươn xa hơn lưỡi kiếm.',
    cham(w,h){if(!h.dat){h.vy=Math.max(h.vy,70);h.treo=.24;}vat(w,{loai:'nhan',x:h.x+h.mat*70,y:h.y+58,vx:h.mat*980,song:.24,dmg:1,mat:h.mat});}},
  'trong.phong':{ten:'Toàn Phong',phi:1,ta:'Để lại một cột gió xoáy: hút địch và mũi tên vào, nâng người đứng trong đó lên.',
    cham(w,h){vat(w,{loai:'xoay',x:h.x+h.mat*70,y:h.y,song:2.6,dmg:.5});}},
  'thu.phong':{ten:'Nghênh Phong',phi:0,ta:'Mở tà áo đón gió. Đang rơi mà thủ thì trôi, gió đi đâu theo tới đó.',
    giu(w,h){if(!h.dat)h.dong='nghenh';}},
  'bo.phong':{ten:'Thừa Phong',phi:.5,ta:'Lướt được tám hướng giữa trời. Thuận gió thì không tốn hơi.',
    lao(w,h,inp){const dx=(inp.phai?1:0)-(inp.trai?1:0),dy=(inp.len?1:0)-(inp.xuong?1:0);if(dx||dy){const l=Math.hypot(dx,dy);h.lao.dx=dx/l;h.lao.dy=dy/l;if(dy>0)h.dat=false;}
      const g=w.gioTai(h.x,h.y+50);if(g.x*h.lao.dx+g.y*h.lao.dy>120)h.khi=Math.min(h.khiMax,h.khi+.5);}},
  'nhe.son':{ten:'Thạch Kích',phi:.4,ta:'Chậm hẳn lại, nặng hẳn đi. Đánh gãy cả đòn đang ra của đối phương.',cham(w,h,d){d.dmg+=1;d.gay=true;d.luc*=2;},cham_he:1.75},
  'trong.son':{ten:'Trấn Sơn',phi:1,ta:'Trên không thì rơi thẳng như đá, xuyên mọi cơn gió; càng cao càng nặng.',
    batDau(w,h){if(!h.dat){h.tran={y:h.y};h.vy=-1500;h.vx=0;}},cham(w,h,d){d.dmg+=1;d.gay=true;if(h.dat)vat(w,{loai:'chan',x:h.x+h.mat*60,y:h.y,song:.35,r:170,dmg:2});}},
  'thu.son':{ten:'Bất Động',phi:0,ta:'Gió không xô được, đòn nặng không lay được. Mỗi đòn đỡ vẫn tốn hơi, và không bước đi đâu cả.',giu(w,h,dt){h.vung=true;h.khi=Math.max(0,h.khi-dt*.55);}},
  'bo.son':{ten:'Phá Bộ',phi:.5,ta:'Không né qua mà đi xuyên qua: húc văng thứ đang chắn đường.',
    lao(w,h){h.lao.con*=.85;h.lao.pha=true;}},
  'nhe.anh':{ten:'Tàn Kiếm',phi:.5,ta:'Nửa nhịp sau, cái bóng chém lại đúng nhát ấy, đúng chỗ ấy.',
    cham(w,h,d){vat(w,{loai:'tan',x:h.x,y:h.y,mat:h.mat,cho:.46,song:.6,dmg:d.dmg,b:h.don.b});}},
  'trong.anh':{ten:'Lưu Ảnh',phi:1,ta:'Bỏ lại một cái bóng. Đối phương đuổi theo nó; chạm vào thì nó vỡ.',
    batDau(w,h){vat(w,{loai:'moi',x:h.x,y:h.y,mat:h.mat,song:3.4,dmg:2});}},
  'thu.anh':{ten:'Hoán Vị',phi:.5,ta:'Đỡ đúng lúc thì đổi chỗ: thân ở sau lưng, bóng ở trước mặt.',
    dungLuc(w,h,d){if(d.x===undefined)return;const cu=h.x,m=dau(d.x-h.x),dich=d.x+m*86;if(w.dh.vuong(dich,h.y+6))return;vat(w,{loai:'moi',x:cu,y:h.y,mat:h.mat,song:.7,dmg:0});h.x=dich;h.mat=-m;w.bao('hoan-vi',{x:cu,y:h.y,x2:h.x});}},
  'bo.anh':{ten:'Quy Ảnh',phi:.5,ta:'Để bóng ở lại nơi vừa đi. Bấm lần nữa, dù đang rơi, là về lại đúng chỗ ấy.',
    lao(w,h){h.neo={x:h.x,y:h.y,con:3};}}
};
export const chieu=(the,y)=>y?BANG[the+'.'+y]:null;
export const loaiChieu=(the,y,them)=>the+(y?'.'+y:'')+(them?'+'+them:'');
