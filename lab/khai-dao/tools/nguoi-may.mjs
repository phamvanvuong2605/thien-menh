// Người chơi máy: các thao tác nhỏ ghép thành hành trình. Chỉ dùng phím như người thật; đọc trạng thái công khai của thế giới.
// Mắt trễ `tre` giây, tay lệch chừng ba phần trăm giây; thân mình thì biết ngay.
import {taoCoi,buoc,trong,DT,laySu,O_Y} from '../game/loi.js';
import {taoNgauNhien,dau} from '../game/toan.js';
import {KHOI,KE,NOI,GIO,THAC} from '../game/the-gioi.js';
import {song,VUC,KIEM} from '../game/thu-thach/lung-rong.js';
import {manhRong} from '../game/thu-thach/rong.js';
import {dangHit,doDai} from '../game/tinh-tam.js';
import {lechCua} from '../game/thu-thach/co-anh.js';
// Băng phím: mỗi bước một số nguyên, bit thứ j là phím thứ j. Phát lại trên ván cùng hạt giống thì ra đúng hành trình ấy.
export const TEN_PHIM=Object.keys(trong());
export const moPhim=n=>Object.fromEntries(TEN_PHIM.map((t,j)=>[t,!!(n>>j&1)]));
export class NguoiMay{
  constructor({seed=7,w=null,tre=.16,tay=.03}={}){this.tay=tay;this.w=w||taoCoi({seed});this.i=trong();this.su=[];this.nhat=[];this.tre=tre;this.hanh=null;this.rng=taoNgauNhien(seed*977+13);this.ao=[];this.chup=null;this.dem={};this.nga=0;this.phim=null;}
  buoc(n=1){for(let k=0;k<n;k++){this.phim?.push(TEN_PHIM.reduce((a,t,j)=>a|(this.i[t]?1<<j:0),0));buoc(this.w,this.i);for(const e of laySu(this.w)){this.dem[e.k]=(this.dem[e.k]||0)+1;if(e.k==='nga')this.nga++;this.su.push(e);if(this.su.length>4000)this.su.splice(0,2000);this.nghe?.(e);}
    if(this.chup){this.ao.push(this.chup(this.w));if(this.ao.length>Math.round(this.tre/DT)+1)this.ao.shift();}}}
  // Nhìn: từ đây `thay` là ảnh của thế giới cách nay đúng một khoảng trễ
  nhin(chup){this.chup=chup;this.ao=chup?[chup(this.w)]:[];}
  get thay(){return this.ao[0];}
  run(do_=this.tay){return (this.rng()+this.rng()+this.rng()-1.5)*do_*1.15;}
  // Quay mặt về phía x bằng một cú chạm nhẹ phím hướng
  mat(x){const d=dau(x-this.h.x);if(this.h.mat===d)return true;this.i[d>0?'phai':'trai']=true;return false;}
  huong(d){this.i.phai=d>0;this.i.trai=d<0;}
  tha(){for(const k in this.i)this.i[k]=false;}
  cho(giay){this.tha();this.buoc(Math.round(giay/DT));}
  bam(k,giay=.05){this.i[k]=true;this.buoc(Math.max(1,Math.round(giay/DT)));this.i[k]=false;this.buoc(1);}
  get h(){return this.w.h;}
  den(f,han=20){const n=Math.round(han/DT);for(let k=0;k<n;k++){if(f())return true;this.buoc();}return f();}
  // Đi bộ trên mặt đất tới hoành độ x; gặp gió ngược mạnh thì thủ hoặc đứng đợi
  di(x,han=30){const h=this.h,t=this.w.t;let ket=0;
    while(this.w.t-t<han){
      const d=x-h.x,phanh=h.vx*h.vx/5200+3;this.tha();
      if(Math.abs(d)<=phanh){this.buoc();if(Math.abs(h.vx)<4){if(Math.abs(x-h.x)<14)break;}else continue;}
      const x0=h.x;this.i[x>h.x?'phai':'trai']=true;this.buoc(2);
      if(h.dat&&Math.abs(h.x-x0)<.4&&h.tt!=='quy'&&!h.don){if(++ket>12){ket=0;this.i.nhay=true;this.buoc(30);this.i.nhay=false;}}else ket=0;
    }
    this.tha();this.buoc(6);return Math.abs(h.x-x)<=18;}
  // Lên một gờ/khối: ra mép gần nhất rồi nhảy, bám mép
  leo(k,lan=5){
    const h=this.h,x0=k.x0??k.top[0][0],x1=k.x1??k.top[k.top.length-1][0],yv=x=>k.y??(x<=x0?k.top[0][1]:k.top[k.top.length-1][1]);
    while(lan--){
      const huong=h.x<(x0+x1)/2?1:-1,mep=huong>0?x0:x1;
      const s=h.sauSan,bien=s?.ke?[s.ke.x0,s.ke.x1]:s?.khoi?[s.khoi.x0,s.khoi.x1]:[-1e9,1e9];
      const dung=huong>0?Math.min(mep-24,bien[1]-8):Math.max(mep+24,bien[0]+8);this.di(dung,8);
      this.giuGio(huong);
      this.tha();this.i[huong>0?'phai':'trai']=true;this.i.nhay=true;let hai=false;this.buoc(6);
      const giua=huong>0?Math.min(x0+90,(x0+x1)/2):Math.max(x1-90,(x0+x1)/2),tren=yv(mep);
      this.den(()=>{
        // bay về phía giữa mặt đỡ, thả phím khi đã đủ đà
        const roi=Math.max(0,h.vy)/1000+Math.sqrt(Math.max(0,2*(h.y-tren+Math.max(0,h.vy)**2/4100))/2050),toi=h.x+h.vx*Math.min(.9,roi)*.8,dx=giua-toi;
        const trongTam=h.x>x0&&h.x<x1&&h.y>tren-4;
        if(!h.bam){this.i.phai=trongTam?dx>24:huong>0;this.i.trai=trongTam?dx<-24:huong<0;}
        const thieu=!trongTam&&(h.y<tren-100||Math.abs(h.x-mep)>70);
        if(!hai&&!h.dat&&h.vy<60&&this.w.canh>=1&&thieu&&h.nhayHai){this.i.nhay=false;this.buoc(2);this.i.nhay=true;hai=true;}
        else if(!h.dat&&!h.vach&&!h.lao&&h.vy<-40&&this.w.canh>=1&&Math.abs(h.x-mep)>110&&!trongTam&&!this.daLao&&h.laoCho<=0&&h.khi>=1&&this.w.canh<2){this.daLao=true;this.i.bo=true;this.buoc(2);this.i.bo=false;}
        if(trongTam&&this.w.canh>=2)this.i.nhay=false;
        return h.dat&&h.tg>.02&&h.vy===0;},7);
      this.daLao=false;this.tha();this.buoc(10);
      if(h.dat&&h.x>x0-20&&h.x<x1+20&&Math.abs(h.y-(k.y??h.y))<40&&(k.y||h.sauSan?.khoi?.id===k.id))return true;
      if(h.y<yv()-420)return false;
    }
    return false;
  }
  // Từ Đoạn Kiều: cột khí thứ nhất → cột khí thứ hai → vòng ra mép ngoài, đạp vách mà lên Đỉnh Vân Hải.
  // duong 'gờ': từ đầu cột thứ nhất đạp khí lên gờ mây thứ ba rồi bật vách
  lenDinh(duong='cot'){
    const h=this.h,w=this.w,i=this.i,toi=(x,le=14)=>{i.phai=x-h.x>le;i.trai=x-h.x<-le;},dap=()=>{i.nhay=false;this.buoc(2);i.nhay=true;this.buoc(3);};
    const con=()=>!h.dat&&w.noi==='nui';
    if(h.y<2000&&h.dat){this.di(500,8);this.tha();i.phai=true;i.nhay=true;this.buoc(8);}
    this.den(()=>{toi(590);i.nhay=true;return h.y>2530||h.dat&&h.tg>.02;},14);if(!con())return false;
    if(duong==='cot'){
      this.den(()=>{toi(370);i.nhay=true;return h.y>3010||h.dat&&h.tg>.02;},14);if(!con())return h.y>3280;
      this.den(()=>{toi(572);i.nhay=true;return h.x>548||h.dat&&h.tg>.02;},5);if(!con())return h.y>3280;
    }else{
      this.den(()=>{toi(600);i.nhay=true;return h.vy<10&&h.y>2560||h.dat&&h.tg>.02;},5);dap();
      this.den(()=>{i.phai=true;i.trai=false;return h.dat&&h.tg>.05;},4);if(h.y<2780)return false;
      this.di(720,3);this.tha();i.trai=true;i.nhay=true;this.buoc(8);this.den(()=>h.vy<30,1);
    }
    if(h.nhayHai&&h.khi>=.75)dap();
    // ép vào vách rồi bật, tới khi bám được mép
    this.den(()=>{i.phai=false;i.trai=true;i.nhay=h.vy>0;if(h.vach&&h.vy<60){i.nhay=false;this.buoc(1);i.nhay=true;this.buoc(16);}else if(!h.vach&&h.vy<0&&h.nhayHai&&h.khi>=.75&&h.x<640)dap();return h.dat&&h.tg>.05;},6);
    this.tha();this.buoc(6);return h.y>3280;}
  giuGio(huong){const f=GIO.find(g=>g.id==='khe-gio');if(this.h.y>1460&&this.h.x>700&&this.h.x<2990&&huong<0)this.den(()=>{const p=this.w.t%f.chu;return p>f.thoi&&p<f.thoi+.35;},8);}
  // Ngồi và thở theo nhịp, với độ trễ của người thật
  tho(han=60,lechNguoi=this.tre){const w=this.w;this.tha();this.den(()=>w.h.dat,3);this.i.xuong=true;this.den(()=>w.nhip,2.5);if(!w.nhip){this.tha();return false;}const ten=w.nhip.ten,t=w.t;let cu=[];
    while(w.nhip&&w.t-t<han){cu.push(dangHit(w.nhip));if(cu.length>lechNguoi/DT)this.i.xuong=cu.shift();this.buoc();}
    this.tha();this.buoc(4);return ten;}
}
export {KHOI,KE,NOI,THAC,O_Y,song,VUC,KIEM,manhRong,lechCua,DT};
export const khoi=id=>KHOI.find(k=>k.id===id);export const ke=id=>KE.find(k=>k.id===id);export const noi=id=>NOI.find(k=>k.id===id);
