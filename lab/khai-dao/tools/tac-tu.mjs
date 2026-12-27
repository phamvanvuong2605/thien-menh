// Tác tử thử thách: mỗi hàm là một cách chơi tách bạch, chỉ bấm phím và chỉ thấy điều đã xảy ra trước đó một khoảng trễ.
// kieu: goc | khong-chem-sau-giao-chien | khong-chem | nhoi-chem | chi-nhin-hinh (Cô Ảnh) | nhoi-thu (dồn phím thủ cầu may)
import {NguoiMay,DT,lechCua,KIEM,VUC,song,manhRong} from './nguoi-may.mjs';
import {dau} from '../game/toan.js';
const DO=.085; // người ta nhắm cho lúc chạm rơi vào giữa khoảng đỡ đúng .17 giây
const khongChem=k=>k==='khong-chem'||k==='khong-chem-sau-giao-chien';
// Một cú đỡ: bấm thủ khi còn `con` giây là chạm, giữ thêm một chút rồi thả
class Do{
  constructor(m){this.m=m;this.het=0;this.vua=null;this.lech=m.run();}
  // ma: tên riêng của đòn đang tới; con: ước chừng bao lâu nữa thì chạm
  nham(ma,con,x){const m=this.m;if(this.vua===ma)return false;if(con<=DO+this.lech){this.vua=ma;this.het=m.w.t+Math.max(.16,con+.10);this.lech=m.run();this.x=x;return true;}return false;}
  giu(){const m=this.m;if(m.w.t<this.het){m.i.thu=true;return true;}return false;}
}
// Dồn phím: nhả rồi bấm lại đều đặn
const nhoi=(m,k,chu=.13)=>{m.i[k]=(m.w.t%chu)<chu*.5;};
const chupSoi=w=>{const s=w.thach.soi,c=o=>({x:o.x,y:o.y,tt:o.tt,tg:o.tg,mat:o.mat,vx:o.vx,bay:o.bay,ma:o});return {...c(s),pha:s.pha,quen:s.quen,dau:s.dau,dan:s.dan.map(c)};};
// Bao lâu nữa đòn của con sói (hoặc sói con) chạm tới người
function soiSapCham(m,o,con,pha){
  const h=m.h,xa=Math.abs(o.x-h.x),t=o.tg+m.tre;
  if(con){if(o.tt==='thu-can')return .46-t+Math.max(0,(xa-87)/430);if(o.tt==='can'&&t<.3)return Math.max(0,(xa-87)/430-t);return 9;}
  if(o.tt==='thu-vo')return .56-pha*.05-t+(xa>107?.56*(1-107/xa):0);
  if(o.tt==='vo')return Math.max(0,(Math.abs(o.x+o.vx*m.tre-h.x)-107)/Math.max(60,Math.abs(o.vx)));
  if(o.tt==='thu-can')return (m.canDau===false?.24:.40)-t;
  if(o.tt==='can'&&t<.13)return 0;
  if(o.tt==='thu-len')return .24-t+.08;if(o.tt==='vuon'&&t<.42)return 0;
  return 9;
}
export function dauSoi(m,{kieu='goc',han=150,dung=null}={}){
  const w=m.w,h=m.h,s=w.thach.soi,d=new Do(m),t0=w.t,nga0=m.nga;let lao=0,danhLuc=-9,trung=0,ma='',truoc='';m.nhin(chupSoi);
  const nghe=m.nghe;m.nghe=e=>{nghe?.(e);if(e.k==='trung-dich'&&e.ai==='soi')trung++;};
  while(w.t-t0<han&&m.nga===nga0&&!(s.quen&&!s.dau)&&!dung?.()){
    const z=m.thay;m.tha();
    if(z.tt!==truoc){if(z.tt==='thu-can')m.canDau=truoc!=='can';truoc=z.tt;ma=z.tt.includes('vo')?'vo'+(z.tt==='thu-vo'?w.t:ma.slice(2)):z.tt+w.t;}
    if(kieu==='nhoi-chem'){const dx=z.x-h.x;if(Math.abs(dx)>90)m.huong(dx);else m.mat(z.x);nhoi(m,'nhe');m.buoc();continue;}
    if(h.x<1950||h.x>3560){m.huong(2760-h.x);m.buoc();continue;} // đừng lạc khỏi rừng
    // Gom những đòn sắp chạm, cái gần nhất trước
    const den=[{c:soiSapCham(m,z,false,z.pha),x:z.x,ma,nang:z.tt.includes('vo')},...z.dan.map((o,i)=>({c:soiSapCham(m,o,true),x:o.x,ma:'con'+i+Math.round((w.t-m.tre-o.tg)*10)}))].filter(a=>a.c<3).sort((a,b)=>a.c-b.c);
    const gan=den[0];
    if(kieu==='nhoi-thu'){if(z.tt==='an'){m.huong(z.x-h.x);m.buoc();continue;}m.mat(gan?gan.x:z.x);nhoi(m,'thu',.15);if(['gay','hoi'].includes(z.tt)&&(!gan||gan.c>.4)&&Math.abs(z.x-h.x)<160){m.i.thu=false;m.mat(z.x);nhoi(m,'nhe');}else if(z.tt==='gay')m.huong(z.x-h.x);m.buoc();continue;}
    if(d.giu()){m.mat(d.x);m.buoc();continue;}
    if(gan){
      const kep2=den[1]&&den[1].c-gan.c<.2&&dau(den[1].x-h.x)!==dau(gan.x-h.x);
      if(kep2&&gan.c<.09&&h.laoCho<=0&&(h.dat||w.canh>=1)){m.i.bo=true;m.huong(gan.x-h.x);m.buoc(2);continue;} // bị kẹp hai bên thì lướt ra
      if(gan.c<.55){m.mat(gan.x);if(d.nham(gan.ma,gan.c,gan.x))m.i.thu=true;m.buoc();continue;}
    }
    const conHo=['gay','hoi'].includes(z.tt),chem=!khongChem(kieu)||kieu==='khong-chem-sau-giao-chien'&&trung<1;
    if(chem){
      const muc=conHo?z:z.dan.filter(o=>o.tt!=='chay'&&Math.abs(o.x-h.x)<190).sort((a,b)=>Math.abs(a.x-h.x)-Math.abs(b.x-h.x))[0];
      if(muc){const dx=muc.x-h.x,con=(z.tt==='gay'?1.05:.62)-z.tg-m.tre;
        if(Math.abs(dx)>135)m.huong(dx);
        else if(m.mat(muc.x)&&!h.don&&w.t-danhLuc>.05){m.i[muc===z&&con>.5?'trong':'nhe']=true;danhLuc=w.t;}
        else if(h.don?.xong)nhoi(m,'nhe',.1);
        m.buoc();continue;}
    }
    // Rình nhau: luôn quay mặt về phía nó, giữ khoảng vừa
    if(z.tt==='an')m.huong(z.x-h.x);else m.mat(z.x);
    m.buoc();
  }
  m.nghe=nghe;m.nhin(null);m.tha();
  return {thang:s.quen&&!s.dau,t:w.t-t0,nga:m.nga>nga0,conDich:s.mau};
}
// Cô Ảnh. Người biết nhìn thì đếm từ lúc bóng động; người chỉ nhìn hình thì đếm từ lúc hình động.
import {DON} from "../game/thu-thach/co-anh.js";
const LENH=Object.fromEntries(Object.entries(DON).map(([k,d])=>[k,d.mo])),RA_LUOT=DON.luot.ra;
const chupAnh=w=>{const s=w.thach['co-anh'];return {x:s.x,tt:s.tt,tg:s.tg,mat:s.mat,dich:s.dich,tu:s.tu,pha:s.pha,anh:{...s.anh}};};
export function dauCoAnh(m,{kieu='goc',han=180}={}){
  const w=m.w,h=m.h,s=w.thach['co-anh'],d=new Do(m),t0=w.t,nga0=m.nga,mu=kieu.startsWith('chi-nhin-hinh');let don=null,truoc='',trung=0,duoc=-9,danhLuc=-9;m.nhin(chupAnh);
  const nghe=m.nghe,lan0=w.ky['thang-anh']||0;m.nghe=e=>{nghe?.(e);if(e.k==='trung-dich'&&e.ai==='co-anh')trung++;if(e.k==='do-dung')duoc=w.t;};
  while(w.t-t0<han&&m.nga===nga0&&(w.ky['thang-anh']||0)===lan0){
    const z=m.thay;m.tha();const dx=z.x-h.x,xa=Math.abs(dx);
    if(!s.dau){ // khơi trận: tới gần, chém một nhát vào hình
      if(kieu==='khong-chem'){if(xa>170)m.huong(dx);m.buoc();continue;}
      if(xa>120)m.huong(dx);else{m.mat(z.x);nhoi(m,'nhe',.4);}m.buoc();continue;}
    if(kieu==='nhoi-chem'){if(xa>100)m.huong(dx);else m.mat(z.x);nhoi(m,'nhe');m.buoc();continue;}
    // Đọc đòn sắp tới từ bóng (hoặc từ hình, nếu chỉ biết nhìn hình)
    const o=mu?z:z.anh,la=o.tt+'@'+Math.round((w.t-m.tre-o.tg)*30);
    if(LENH[o.tt]&&la!==truoc&&!(don&&don.loai===o.tt&&w.t-don.luc<.12)){truoc=la;const bat=w.t-m.tre-o.tg;if(mu||z.tt!==o.tt||!don)don={loai:o.tt,luc:w.t,hinh:mu?bat:bat+lechCua(z),mat:o.mat,tu:o.tu??z.x,dich:o.dich,ma:la};}
    if(!mu&&don&&z.tt===don.loai&&!don.khop){don.khop=true;don.hinh=w.t-m.tre-z.tg;don.tu=z.tu;}
    let con=9,x=z.x;
    if(don){
      const q=w.t-don.hinh,mo=LENH[don.loai];
      if(don.loai==='mo')con=xa<295&&(dau(h.x-don.tu)===don.mat||xa<20)?mo-q:9;
      else if(don.loai==='quet')con=xa<235?mo-q:9;
      else if(don.loai==='bo'){x=don.dich;con=Math.abs(h.x-don.dich)<115?mo-q:9;}
      else{const v=(don.dich-don.tu)/RA_LUOT,toi=((h.x-don.tu)*dau(v)-75)/Math.abs(v);con=toi>-.2&&toi<RA_LUOT+.05?mo+Math.max(0,toi)-q:9;x=don.tu;}
      if(q>mo+1){don=null;con=9;}else if(con<-.12)con=9;
    }
    if(d.giu()){m.mat(d.x);m.buoc();continue;}
    const chem=!khongChem(kieu)||kieu==='khong-chem-sau-giao-chien'&&trung<1;
    // Đỡ đúng rồi thì nó khựng: chém nặng ngay. Nó hụt thì chém nhẹ trong lúc nó lấy lại thế
    const khung=w.t-duoc<1.0,hoi=z.tt==='hoi'&&z.tg<.55;
    if(chem&&(khung||hoi)&&con>.42){if(xa>140)m.huong(dx);else if(m.mat(z.x)&&!h.don&&w.t-danhLuc>.05){m.i[khung&&w.t-duoc<.72?'trong':'nhe']=true;danhLuc=w.t;}else if(h.don?.xong)nhoi(m,'nhe',.1);m.buoc();continue;}
    if(con<.6){m.mat(Math.abs(x-h.x)<14?h.x+h.mat:x);if(d.nham(don.ma,con,x))m.i.thu=true;m.buoc();continue;}
    if(kieu==='chi-nhin-hinh-thu-san'&&xa<360&&z.tt==='dung'){m.mat(z.x);if(h.mat===dau(dx))m.i.thu=true;m.buoc();continue;}
    if(xa>190)m.huong(dx);else m.mat(z.x);
    m.buoc();
  }
  m.nghe=nghe;m.nhin(null);m.tha();
  return {thang:(w.ky['thang-anh']||0)>lan0,t:w.t-t0,nga:m.nga>nga0,conDich:s.mau};
}
// Người Ngồi Câu. Đưa ra từng điều khác nhau cho tới khi ông đứng dậy, rồi đấu bằng đỡ đúng và đổi chiêu.
const chupCau=w=>{const s=w.thach['ong-cau'];return {x:s.x,tt:s.tt,tg:s.tg,mat:s.mat};};
// Mỗi điều là một chuỗi thao tác của người: [tên, cần cảnh giới, cần ý ở thế nào, làm]
const danhKhong=k=>m=>{m.i.nhay=true;m.buoc(k==='trong'?38:66);m.i[k]=true;m.buoc(4);m.tha();m.den(()=>m.h.dat&&!m.h.don,2);}; // chém lúc đang rơi xuống
const danhDat=k=>m=>{m.i[k]=true;m.buoc(4);m.tha();m.den(()=>!m.h.don,2);};
export const DIEU=[
  {khoa:/^nhe\.\S+\.dat$/,lam:danhDat('nhe')},{khoa:/^trong\.\S+\.dat$/,lam:danhDat('trong')},
  {khoa:/^nhe\.\S+\.khong$/,lam:danhKhong('nhe')},{khoa:/^trong\.\S+\.khong$/,lam:danhKhong('trong')}
];
const toiCau=(m,xa=105)=>{const s=m.w.thach['ong-cau'];m.di(s.x+xa,12);m.mat(s.x);m.buoc(2);m.tha();m.buoc(3);};
export function moiCau(m,{doi=null,han=200}={}){
  const w=m.w,h=m.h,s=w.thach['ong-cau'],t0=w.t,nga0=m.nga,thu=()=>w.t-t0<han&&m.nga===nga0&&!s.dau&&!w.canhPhim&&s.nhich<9;
  const luot=()=>{ // một lượt với bộ ý đang mang: bốn cách chém, một lần đỡ đúng sợi cước, một lần lướt qua nó
    for(const d of DIEU){if(!thu())return;toiCau(m);const co=s.nhich,cat=s.tt==='ngoi';d.lam(m);
      if(s.nhich>co&&s.tt==='phan'&&cat){ // ông vừa nhúc nhích: sợi cước tới sau .42 giây
        const y=w.the.thu||'-',b=w.the.bo||'-',chuaDo=!s.loai.includes('thu.'+y+'.dung-luc'),chuaNe=!s.loai.includes('bo.'+b+'.ne');
        m.mat(s.x);m.buoc();m.tha();m.den(()=>s.tg>(chuaDo?.33:.34)||s.tt!=='phan',1);
        if(chuaDo&&!h.don){m.i.thu=true;m.buoc(22);}else if(chuaNe&&!h.don){m.i.bo=true;m.buoc(30);}m.tha();}
      m.cho(.75);}
  };
  luot();for(const f of doi||[]){if(!thu())break;f(m);luot();}
  return s.nhich;
}
export function dauCau(m,{kieu='goc',han=120}={}){
  const w=m.w,h=m.h,s=w.thach['ong-cau'],d=new Do(m),t0=w.t,nga0=m.nga;let ke='nhe',trung=0,cuoi='',ma='',truoc='',duoc=-9;m.nhin(chupCau);
  m.den(()=>s.dau,7);const nghe=m.nghe;m.nghe=e=>{nghe?.(e);if(e.k==='cau-cham'){trung++;ke=ke==='nhe'?'trong':'nhe';}if(e.k==='do-dung')duoc=w.t;};
  while(w.t-t0<han&&m.nga===nga0&&s.dau){
    const z=m.thay,dx=z.x-h.x,xa=Math.abs(dx);m.tha();if(z.tt!==truoc){truoc=z.tt;ma=z.tt+w.t;}
    if(kieu==='nhoi-chem'){if(xa>90)m.huong(dx);else m.mat(z.x);nhoi(m,'nhe');m.buoc();continue;}
    const con=z.tt==='gio-ngang'?.46-z.tg-m.tre:z.tt==='gio-cao'?.72-z.tg-m.tre:9;
    if(d.giu()){m.mat(z.x);m.buoc();continue;}
    if(con<.75&&xa<330){m.mat(z.x);if(d.nham(ma,con,z.x))m.i.thu=true;m.buoc();continue;}
    const ho=w.t-duoc<1.05||z.tt==='nghi'&&z.tg<.8;
    if(ho&&(!khongChem(kieu)||kieu==='khong-chem-sau-giao-chien'&&trung<1)){if(xa>130)m.huong(dx);else if(m.mat(z.x)&&!h.don)m.i[ke]=m.w.t%.1<.05;m.buoc();continue;}
    if(xa>260)m.huong(dx);else m.mat(z.x);m.buoc();
  }
  m.nghe=nghe;m.nhin(null);m.tha();return {thang:s.xong,t:w.t-t0,nga:m.nga>nga0,conDich:s.mau,nhich:s.nhich};
}
// Lưng rồng: chạy tới kiếm, nhảy qua đoạn thân lặn, thấp người khi gió lùa, né sét, rút kiếm giữa hai cơn gió, rồi rơi theo nó.
// kieu: goc | khong-lam (lên lưng rồi đứng yên) | nhoi (giữ phải, dồn nhảy và dồn K)
const chupLung=w=>{const s=w.thach['lung-rong'];return {t:s.t,gd:s.gd,lua:s.lua,bao:!!s.baoLua,set:s.set.map(c=>({x:c.x,v:c.v,da:c.da})),kiem:s.kiem&&{...s.kiem}};};
export function cuoiRong(m,{kieu='goc',han=240}={}){
  const w=m.w,h=m.h,s=w.thach['lung-rong'],t0=w.t,nga0=m.nga;m.nhin(chupLung);let truot=0;const nghe=m.nghe;m.nghe=e=>{nghe?.(e);if(e.k==='hat-lai')truot++;};
  while(w.t-t0<han&&m.nga===nga0&&w.noi!=='nui'){
    const z=m.thay;m.tha();
    if(w.canhPhim){m.buoc();continue;}
    if(kieu==='khong-lam'){m.buoc();continue;}
    if(w.noi==='roi'){if(kieu==='nhoi'){m.huong(1);nhoi(m,'nhay');}else if(z.kiem){const dx=z.kiem.x-h.x;if(Math.abs(dx)>16)m.huong(dx);}m.buoc();continue;}
    if(kieu==='nhoi'){m.i.phai=true;nhoi(m,'nhay',.5);nhoi(m,'trong',.3);m.buoc();continue;}
    const gio=z.bao||z.lua>.12;
    if(s.gd==='rut'){
      const dx=KIEM-h.x;if(gio){m.i.thu=h.dat;if(!h.dat)m.huong(dx);}
      else if(Math.abs(dx)>34)m.huong(dx);else m.i.trong=true;m.buoc();continue;}
    const vuc=VUC.find(([a,b])=>h.x<b-20&&h.x>a-330),mep=vuc&&vuc[0]+34;
    if(h.dat){
      const set=z.set.find(c=>!c.da&&c.x>h.x-40&&c.x+c.v*m.tre-h.x<330);
      if(vuc&&h.x>vuc[0]-150&&h.x<vuc[0]+90&&gio){m.i.thu=true;m.buoc();continue;} // đợi hết gió rồi mới nhảy vực
      m.i.phai=true;
      if(vuc&&h.x>=mep||set&&set.x+set.v*m.tre-h.x<250&&!(vuc&&h.x>vuc[0]-260)){m.i.nhay=true;m.buoc(8);continue;}
      m.buoc();continue;
    }
    // Trên không: giữ gió dưới tà áo cho tới bờ bên kia; thiếu cao thì đạp khí
    m.i.phai=true;m.i.nhay=!!vuc||h.vy>0||h.y-song(h.x,s.t)<70;
    if(vuc&&h.x>vuc[0]&&h.nhayHai&&h.vy<-60&&h.y<song(vuc[1],s.t)+40&&h.khi>=.75){m.i.nhay=false;m.buoc(2);m.i.nhay=true;m.buoc(4);continue;}
    if(vuc&&h.x>vuc[1]-120&&h.y<song(vuc[1],s.t)-20&&h.laoCho<=0&&h.khi>=1)m.i.bo=true;
    m.buoc();
  }
  m.nghe=nghe;m.nhin(null);m.tha();return {thang:w.noi==='nui'&&w.canh>=3&&m.nga===nga0,t:w.t-t0,nga:m.nga>nga0,truot};
}
// Băng qua rừng khi con sói còn rình: cứ đi, thấy nó sắp chạm thì quay lại đỡ
export function quaRung(m,x,han=60){
  const w=m.w,h=m.h,d=new Do(m),t0=w.t,nga0=m.nga;let ma='',truoc='';m.nhin(chupSoi);
  while(w.t-t0<han&&m.nga===nga0&&Math.abs(h.x-x)>24){
    const z=m.thay;m.tha();if(z.tt!==truoc){if(z.tt==='thu-can')m.canDau=truoc!=='can';truoc=z.tt;ma=z.tt.includes('vo')?'vo'+(z.tt==='thu-vo'?w.t:ma.slice(2)):z.tt+w.t;}
    if(d.giu()){m.mat(d.x);m.buoc();continue;}
    const c=soiSapCham(m,z,false,z.pha);
    if(c<.4){m.mat(z.x);if(d.nham(ma,c,z.x))m.i.thu=true;m.buoc();continue;}
    m.huong(x-h.x);m.buoc();
  }
  m.nhin(null);m.tha();return m.nga===nga0;
}
