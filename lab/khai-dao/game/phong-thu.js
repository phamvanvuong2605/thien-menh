// Phòng thử: dựng nhanh một giai đoạn để xem và kiểm tra. Tách khỏi hành trình thật; không có đường nào từ đây ghi ngược lại.
import {taoCoi,capNhatKhi,datY} from './loi.js';
export const GIAI_DOAN=[
  {id:'pham',ten:'Phàm nhân, ngày đầu',ta:'Đứng ở Am. Chưa có gì.',canh:0,x:-100,y:70},
  {id:'mom',ten:'Phàm nhân trên Mỏm Vọng',ta:'Kẻ đi trên trời sắp bay qua.',canh:0,x:3500,y:1560,lan:{'vung-chan-thac':true}},
  {id:'thac',ten:'Trước lòng thác',ta:'Đã mở hai linh huyệt, chưa đột phá.',canh:0,x:4640,y:40,huyet:['huyet-am','huyet-suong'],lan:{'rong-mom':true,quy:true}},
  {id:'luyen-khi',ten:'Luyện Khí, chưa có ý',ta:'Trước Khe Gió.',canh:1,x:3050,y:1575,huyet:['huyet-am','huyet-suong'],lan:{'rong-mom':true,quy:true}},
  {id:'luyen-khi-y',ten:'Luyện Khí, đủ bốn ý',ta:'Thử mọi cách ghép ý với thế. Kính Đầm ngay bên trái.',canh:1,x:-1420,y:60,huyet:['huyet-am','huyet-suong'],y_:['thuy','phong','son','anh'],the:{nhe:'phong',trong:'thuy'},lan:{'rong-mom':true,quy:true}},
  {id:'rung',ten:'Luyện Khí trong Rừng Sương',ta:'Thanh Lang Vương đang rình.',canh:1,x:2120,y:110,huyet:['huyet-am','huyet-suong'],y_:['thuy','phong'],the:{nhe:'phong',thu:'thuy'},lan:{'rong-mom':true}},
  {id:'cau',ten:'Trúc Cơ trước Người Ngồi Câu',ta:'Bốn ý, bốn thế.',canh:2,x:3240,y:1570,huyet:['huyet-am','huyet-suong','huyet-thac'],y_:['thuy','phong','son','anh'],the:{nhe:'phong',trong:'thuy',thu:'son',bo:'anh'},lan:{'rong-mom':true,quy:true}},
  {id:'van-hai',ten:'Trúc Cơ trên Đỉnh Vân Hải',ta:'Đợi nó trồi lên, rồi nhảy.',canh:2,x:60,y:3310,huyet:['huyet-am','huyet-suong','huyet-thac'],y_:['thuy','phong','son'],the:{nhe:'phong',trong:'thuy',thu:'son',bo:'phong'},lan:{'rong-mom':true,quy:true,'vung-van-hai':true},cho:4},
  {id:'ngu-kiem',ten:'Ngự Kiếm',ta:'Mây đã rách. Bay được.',canh:3,x:60,y:3310,huyet:['huyet-am','huyet-suong','huyet-thac','huyet-kieu'],y_:['thuy','phong','son','anh'],the:{nhe:'phong',trong:'thuy',thu:'son',bo:'anh'},lan:{'rong-mom':true,quy:true,'vung-van-hai':true},nang:true}
];
export function dungGiaiDoan(id,seed=7){
  const g=GIAI_DOAN.find(q=>q.id===id)||GIAI_DOAN[0],w=taoCoi({seed});
  w.canh=g.canh;w.huyet=[...(g.huyet||[])];w.y=[...(g.y_||[])];for(const [t,y] of Object.entries(g.the||{}))datY(w,t,y);Object.assign(w.lanDau,g.lan||{});if(g.canh>=1){w.lanDau['day-di']=w.lanDau['day-nhay']=w.lanDau['day-ngoi']=w.lanDau['day-tho']=true;}
  w.nang=!!g.nang;if(w.nang)w.thach['lung-rong'].xong=true;capNhatKhi(w);w.h.khi=w.h.khiMax;w.h.non=w.canh<1&&!w.lanDau.quy;const s=w.dh.san(g.x,g.y+30,60,200,false);w.h.x=g.x;w.h.y=s?s.y:g.y;if(g.cho)w.thach.rong.cho=g.cho;w.su=[];return w;
}
