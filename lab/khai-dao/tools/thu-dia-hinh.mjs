import {NguoiMay,khoi,ke,noi} from './nguoi-may.mjs';
const xem=(m,t)=>console.log(t.padEnd(26),'x',m.h.x|0,'y',m.h.y|0,m.h.tt,'t',m.w.t.toFixed(1));
function lenMom(m){m.di(4080);for(const k of ['bac-1','bac-2','bac-3','hang-thac','bac-5','bac-6'])if(!m.leo(ke(k))){xem(m,'HỎNG '+k);return false;}return m.leo(khoi('mom-vong'));}
for(const canh of [0,1,2]){
  const m=new NguoiMay();m.w.lanDau['rong-mom']=true;m.w.canh=canh;m.w.h.khiMax=canh?5:3;m.w.thach.soi.quen=true;m.w.thach.rong.cho=1e9;
  console.log('— cảnh',canh);console.log(lenMom(m));xem(m,'lên Mỏm Vọng');
  for(const k of ['tru-1','tru-2','tru-3','doan-kieu']){const r=m.leo(khoi(k),1);xem(m,k+' '+r);if(!r)break;}
}
// Từ trụ 3 sang Đoạn Kiều: chỉ Trúc Cơ lướt được
for(const canh of [0,1,2]){const m=new NguoiMay();const w=m.w;w.lanDau['rong-mom']=true;w.canh=canh;w.h.khiMax=canh?5:3;w.h.khi=5;w.thach.rong.cho=1e9;Object.assign(w.h,{x:1400,y:1652});
  m.cho(.2);m.di(1385);m.giuGio(-1);m.i.trai=true;m.i.nhay=true;let hai=0;m.buoc(4);m.den(()=>{const h=w.h;if(canh&&!hai&&h.vy<40){hai=1;m.i.nhay=false;m.buoc(2);m.i.nhay=true;}if(canh&&hai===1&&h.vy<0&&h.khi>=1){hai=2;m.i.bo=true;m.buoc(2);m.i.bo=false;}return h.dat;},9);xem(m,'trụ 3 → Đoạn Kiều, cảnh '+canh);
  if(canh===2){m.tha();m.buoc(5);m.di(600,3);m.i.phai=true;m.i.nhay=true;m.buoc(30);m.i.phai=false;m.den(()=>w.h.y>2200||w.h.dat,8);xem(m,'cột khí 1');}
}
