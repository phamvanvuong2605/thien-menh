// Thân người chơi: di chuyển, bám đá, chém, đỡ, chịu gió. Mỗi cảnh giới mở thêm một động từ.
import {kep,toi,dau,giao} from './toan.js';
import {CAO,RONG,BIEN} from './the-gioi.js';
import {chieu} from './y-the.js';
export const G=2050,CHAY=335,NHAY=800,RONG_DON=30,TROI_MONG=4000;
export const NHE=[{mo:.10,ra:.07,thu:.17,x:112,y0:6,y1:104,dmg:1,luc:70,buoc:150},{mo:.09,ra:.07,thu:.17,x:122,y0:20,y1:86,dmg:1,luc:70,buoc:170},{mo:.15,ra:.08,thu:.26,x:124,y0:0,y1:128,dmg:1.5,luc:150,buoc:120}];
export const TRONG={mo:.34,ra:.09,thu:.34,x:138,y0:-8,y1:140,dmg:3,luc:240,buoc:220,nang:true};
export function taoNguoi(x,y){
  return {x,y,vx:0,vy:0,mat:1,dat:true,mauMax:5,mau:5,khiMax:3,khi:3,tt:'dung',tg:0,don:null,noi:0,noiHan:0,lao:null,laoCho:0,bam:null,vach:0,nhayHai:false,coyote:0,
    demNhay:0,demNhe:0,demTrong:0,demBo:0,thuTu:-9,thuLa:false,ta:0,treo:0,neo:null,tran:null,dapNuoc:0,mienDon:0,dong:null,vung:false,uot:false,sauSan:null,quyLuc:0,non:true,ngu:false};
}
export const cung=h=>['choang','quy','nga','ngoi-day'].includes(h.tt);
export const roiTay=h=>!cung(h)&&!h.don&&!h.lao&&!h.bam;
const doi=(h,tt)=>{if(h.tt!==tt){h.tt=tt;h.tg=0;}};
export const than=h=>({x0:h.x-RONG,x1:h.x+RONG,y0:h.y,y1:h.y+(h.tt==='toa'||h.tt==='quy'?58:h.lao?64:CAO)});
export function hopDon(h,b){return h.mat>0?{x0:h.x-18,x1:h.x+b.x,y0:h.y+b.y0,y1:h.y+b.y1}:{x0:h.x-b.x,x1:h.x+18,y0:h.y+b.y0,y1:h.y+b.y1};}

function batDon(w,h,loai){
  const y=w.the[loai],c=chieu(loai,y),b0=loai==='nhe'?NHE[h.noi]:TRONG;
  const co=c&&h.khi>=c.phi&&w.canh>=1,k=co&&c.cham_he||1,b={...b0,mo:b0.mo*k,thu:b0.thu*(k>1?1.3:1)};
  if(co)h.khi-=c.phi;
  h.don={loai,b,c:co?c:null,y:co?y:null,cap:loai==='nhe'?h.noi:3,xong:false,trungAi:null};h.tg=0;h.tt='danh';h.thuLa=false;
  if(loai==='nhe'){h.noi=(h.noi+1)%3;h.noiHan=b.mo+b.ra+b.thu+.42;}
  if(h.don.c?.batDau)h.don.c.batDau(w,h);
  w.bao('vung',{x:h.x,y:h.y,mat:h.mat,loai,cap:h.don.cap,yt:h.don.y});
}
function raDon(w,h){
  const n=h.don;n.xong=true;
  const d={loai:n.loai,y:n.y,cap:n.cap,dmg:n.b.dmg+h.ta,luc:n.b.luc,nang:n.loai==='trong',khong:!h.dat,ta:h.ta,x:h.x,mat:h.mat,...hopDon(h,n.b)};
  if(h.ta){w.bao('tra-luc',{x:h.x,y:h.y,n:h.ta,mat:h.mat});h.ta=0;}
  if(n.c?.cham)n.c.cham(w,h,d);
  const ai=w.chem(d);n.trungAi=ai;w.bao('chem',{x:h.x,y:h.y,mat:h.mat,loai:n.loai,cap:n.cap,trung:!!ai,yt:n.y});
  if(ai&&h.dat)h.khi=Math.min(h.khiMax,h.khi+.34);
}
function batLao(w,h,inp){
  const c=chieu('bo',w.the.bo),co=c&&w.canh>=1&&h.khi>=c.phi;
  if(!h.dat){if(w.canh<1)return;if(!co){if(h.khi<1)return;h.khi-=1;}}
  if(co)h.khi-=c.phi;
  const hx=(inp.phai?1:0)-(inp.trai?1:0);if(hx)h.mat=hx;
  // Né tới lần thứ ba dồn dập thì chỉ còn là chạy, không lách được đòn; lách được một đòn thật thì lấy lại hơi
  h.met=(h.met||0)+1;h.lao={dx:h.mat,dy:0,con:.25,tu:0,v:660,y:co?w.the.bo:null,hut:h.met>2.3};h.laoCho=.42;h.don=null;h.thuLa=false;h.vy=0;
  if(co&&c.lao)c.lao(w,h,inp);h.lao.dai=h.lao.con;doi(h,'lao');w.bao('lao',{x:h.x,y:h.y,mat:h.mat,dx:h.lao.dx,dy:h.lao.dy,yt:h.lao.y});
}
// Mọi vết thương đều đi qua đây. nheTay là lựa chọn dễ chịu hơn của người chơi: đau một nửa, không đổi gì khác
export function thuong(w,n){const d=n*(w.nheTay?.5:1);w.h.mau-=d;return d;}
// Đòn của thế giới lên người chơi. Trả về: 'ne' | 'dung-luc' | 'do' | 'trung' | null
export function danhNguoi(w,d){
  const h=w.h;if(h.mienDon>0||h.tt==='nga'||w.canhPhim)return null;if(!giao(than(h),d))return null;
  if(h.lao){if(h.lao.pha){if(h.lao.da!==d.nguon){h.lao.da=d.nguon;d.vaVao?.(1.5);w.bao('huc',{x:h.x,y:h.y});}return 'ne';}if(h.lao.hut)w.bao('hut-hoi',{x:h.x,y:h.y});else if(h.lao.tu<h.lao.dai*.86){if(!h.lao.ne){h.lao.ne=true;h.met=Math.max(0,h.met-1);h.mienDon=.28;w.ghi('ne');w.bao('ne',{x:h.x,y:h.y});}return 'ne';}}
  const mat=d.x===undefined||dau(d.x-h.x)===h.mat||Math.abs(d.x-h.x)<14;
  if(h.thuLa&&mat){
    const c=chieu('thu',w.the.thu),co=w.canh>=1&&c;
    if(w.t-h.thuTu<(w.nheTay?.27:.20)){h.khi=Math.min(h.khiMax,h.khi+1);h.mienDon=.25;w.ghi('do-dung');w.bao('do-dung',{x:h.x+h.mat*40,y:h.y+64,mat:h.mat,nguon:d.nguon});d.bat?.();if(co){c.do?.(w,h,d);if(c.dungLuc&&h.khi>=c.phi)c.dungLuc(w,h,d);}w.sauDo?.(d);return 'dung-luc';}
    h.mienDon=.22;if(co)c.do?.(w,h,d);
    if(h.vung&&h.khi>=(d.nang?1:.5)){h.khi-=d.nang?1:.5;w.bao('do',{x:h.x+h.mat*40,y:h.y+60,vung:true});return 'do';}
    const phi=d.phi??(d.nang?1.5:.75);if(h.khi>=phi){h.khi-=phi;h.vx=-h.mat*(d.nang?420:240);w.bao('do',{x:h.x+h.mat*40,y:h.y+60,nang:d.nang});return 'do';}
    h.khi=0;w.bao('vo-the',{x:h.x,y:h.y});
  }
  const mat_=thuong(w,d.dmg);h.mienDon=.85;h.don=null;h.bam=null;h.lao=null;h.thuLa=false;h.tran=null;h.dong=null;h.vach=0;
  const m=d.x===undefined?-h.mat:dau(h.x-d.x);h.vx=m*(d.nang?430:270);h.vy=d.nang?330:190;h.dat=false;
  w.bao('trung',{x:h.x,y:h.y+60,dmg:mat_,nguon:d.nguon});
  if(h.mau<=0){h.mau=0;doi(h,'nga');h.tg=0;w.guc(d.nguon);}else doi(h,'choang');
  return 'trung';
}
export function buocNguoi(w,inp,dt){
  const h=w.h,tr=w.truoc,dh=w.dh,vua=k=>inp[k]&&!tr[k];
  for(const k of ['laoCho','mienDon','treo','dapNuoc','coyote','demNhay','demNhe','demTrong','demBo','noiHan'])h[k]=Math.max(0,h[k]-dt);h.met=Math.max(0,(h.met||0)-dt*.9);
  if(h.tran&&!h.don)h.tran=null; // nhát Trấn Sơn bị ngắt giữa chừng thì cú rơi cũng hết
  if(h.noiHan<=0)h.noi=0;h.tg+=dt;h.vung=false;h.dong=null;
  if(h.neo){h.neo.con-=dt;if(h.neo.con<=0)h.neo=null;}
  if(vua('nhay'))h.demNhay=.13;if(vua('nhe'))h.demNhe=.2;if(vua('trong'))h.demTrong=.2;if(vua('bo'))h.demBo=.14;
  const hx=(inp.phai?1:0)-(inp.trai?1:0),gio=w.gioTai(h.x,h.y+50),lucGio=Math.hypot(gio.x,gio.y);
  const khoa=w.canhPhim;
  if(h.dat&&!h.don&&h.tt!=='lao')h.khi=Math.min(h.khiMax,h.khi+dt*(h.tt==='toa'?1.6:h.thuLa?.25:.62));
  // Gió rồng: người chưa có khí thì bị ép quỳ, có khí thì đứng được, thủ thì vững
  const ap=gio.ap||0;
  if(h.dat&&ap>.5&&!khoa){
    const chiu=w.canh>=1||(h.tt==='toa');
    if(!chiu&&h.tt!=='quy'){h.don=null;h.lao=null;h.thuLa=false;doi(h,'quy');w.bao('quy',{x:h.x,y:h.y});}
  }
  if(h.tt==='quy'){
    if(vua('nhay')||vua('trai')||vua('phai')||vua('nhe')||vua('trong'))h.quyLuc=1;h.quyLuc=Math.max(0,h.quyLuc-dt*1.4);
    h.vx=toi(h.vx,gio.x*.05,900*dt);if(ap<.35&&h.tg>.6)doi(h,'dung');
  }
  if(h.tt==='choang'&&h.dat&&h.tg>.34)doi(h,'dung');
  if(h.tt==='nga'){h.vx=toi(h.vx,0,900*dt);}
  if(w.canh>=3&&vua('bay')&&!khoa&&!cung(h)&&!h.bam&&w.noi==='nui'){h.ngu=!h.ngu;h.lao=h.don=h.tran=null;h.thuLa=false;if(h.ngu){h.dat=false;h.vy=Math.max(h.vy,260);doi(h,'ngu');}else doi(h,'roi');w.bao(h.ngu?'len-kiem':'xuong-kiem',{x:h.x,y:h.y});}
  if(h.ngu){if(h.demNhe>0||h.demTrong>0||cung(h)){h.ngu=false;if(!cung(h))doi(h,'roi');}else return bay(w,h,inp,hx,gio,dt);}
  const tu=roiTay(h)&&!khoa;
  // Tĩnh tọa: chỉ khi đứng yên trên đất
  if(tu&&h.dat&&inp.xuong&&!hx&&!h.thuLa&&h.tt!=='toa'&&Math.abs(h.vx)<60&&!(vua('nhay')||h.demNhay>0)){h.xuongGiu=(h.xuongGiu||0)+dt;if(h.xuongGiu>.22){doi(h,'toa');h.vx=0;w.bao('toa',{x:h.x,y:h.y});}}else if(!inp.xuong)h.xuongGiu=0;
  if(h.tt==='toa'){
    h.vx=toi(h.vx,ap>.5&&w.canh<1?gio.x*.06:0,1200*dt);
    if(!w.nhip&&(hx||h.demNhay>0||vua('nhe')||vua('trong')||vua('thu')||vua('bo'))){doi(h,'dung');h.demNhay=0;h.demNhe=0;h.demTrong=0;w.bao('dung-day',{});}
  }
  const ngoi=h.tt==='toa';
  // Thủ
  const thuGiu=inp.thu&&!khoa&&!ngoi&&!cung(h)&&!h.don&&!h.lao&&!h.bam;
  if(thuGiu){if(!h.thuLa){h.thuLa=true;h.thuTu=w.t;w.bao('thu',{x:h.x,y:h.y});}const c=chieu('thu',w.the.thu);if(c?.giu&&w.canh>=1&&h.khi>0&&!h.kiet){c.giu(w,h,dt);if(h.khi<=0)h.kiet=true;}}else{h.thuLa=false;h.kiet=false;}
  // Bộ (và về lại bóng cũ)
  if(h.demBo>0&&!khoa&&!cung(h)&&!h.bam&&!ngoi){
    if(h.neo&&h.neo.con<2.72){w.bao('quy-anh',{x:h.x,y:h.y,x2:h.neo.x,y2:h.neo.y});h.x=h.neo.x;h.y=h.neo.y;h.vx=0;h.vy=0;h.neo=null;h.demBo=0;h.lao=null;h.don=null;h.mienDon=.2;h.laoCho=.3;h.sauSan=null;if(dh.dong){const s=dh.san(h.x,h.y,400,0);if(s)h.y=s.y;}w.ghi('quy-anh');}
    else if(h.laoCho<=0&&(!h.don||h.don.xong)){batLao(w,h,inp);h.demBo=0;}
  }
  // Chém
  if(!khoa&&!cung(h)&&!h.lao&&!h.bam&&!ngoi){
    const san=!h.don||(h.don.xong&&h.tg>h.don.b.mo+h.don.b.ra+h.don.b.thu*.45);
    if(san&&h.demTrong>0){if(hx)h.mat=hx;h.demTrong=0;batDon(w,h,'trong');}
    else if(san&&h.demNhe>0){if(hx)h.mat=hx;h.demNhe=0;batDon(w,h,'nhe');}
  }
  if(h.don){
    const b=h.don.b;
    if(h.tran){h.vy=-1500;if(h.dat){const cao=h.tran.y-h.y;h.tran=null;h.don.xong=true;h.tg=b.mo+b.ra;w.themVat({loai:'chan',x:h.x,y:h.y,song:.4,r:150+Math.min(150,cao*.3),dmg:2+Math.min(4,cao/220)});w.bao('tran-son',{x:h.x,y:h.y,cao});}}
    else{if(!h.don.xong&&h.tg>=b.mo){raDon(w,h);if(h.dat)h.vx=h.mat*(hx===h.mat?b.buoc*1.7:b.buoc);}if(h.tg>b.mo+b.ra+b.thu){h.don=null;doi(h,h.dat?'dung':'roi');}}
  }
  // Nhảy: đất → đạp vách → đạp khí
  const nang=h.don&&h.dat&&h.don.loai==='trong'&&h.don.xong&&h.tg<h.don.b.mo+h.don.b.ra+h.don.b.thu*.6; // vung nặng xong phải thu tay đã rồi mới bật lên được
  if(h.demNhay>0&&!khoa&&!cung(h)&&!h.bam&&!ngoi&&!h.tran&&!nang){
    if((h.dat||h.coyote>0)&&!(inp.xuong&&h.sauSan?.ke)){h.vy=NHAY;h.dat=false;h.coyote=0;h.demNhay=0;h.lao=null;if(h.don?.xong)h.don=null;h.nhayHai=w.canh>=1;h.vx+=gio.x*.12;doi(h,h.don?'danh':'nhay');w.bao('nhay',{x:h.x,y:h.y});}
    else if(h.dat&&inp.xuong&&h.sauSan?.ke){h.y-=10;h.dat=false;h.boKe=.2;h.demNhay=0;h.vy=-60;doi(h,'roi');}
    else if(h.vach&&w.canh>=1){h.vy=NHAY*.95;h.vx=-h.vach*400;h.mat=-h.vach;h.vach=0;h.demNhay=0;h.nhayHai=true;h.trieu=false;h.khoaVach=.14;doi(h,'nhay');w.bao('dap-vach',{x:h.x,y:h.y,mat:h.mat});}
    else if(w.canh>=1&&h.nhayHai&&h.khi>=.75){h.khi-=.75;h.vy=NHAY*.93;h.nhayHai=false;h.demNhay=0;if(h.don?.xong)h.don=null;if(hx)h.mat=hx;doi(h,h.don?'danh':'nhay');w.bao('dap-khi',{x:h.x,y:h.y});}
  }
  h.boKe=Math.max(0,(h.boKe||0)-dt);h.khoaVach=Math.max(0,(h.khoaVach||0)-dt);
  if(!inp.nhay&&h.vy>330&&h.tt==='nhay'&&!h.dat)h.vy=toi(h.vy,330,5200*dt);
  // Bám mép đá
  if(h.bam){const b=h.bam;b.t+=dt;const k=kep(b.t/.3,0,1);h.x=b.x0+(b.x-b.x0)*Math.max(0,k*1.6-.6);h.y=b.y0+(b.y-b.y0)*Math.min(1,k*1.35);if(k>=1){h.x=b.x;h.y=b.y;h.bam=null;h.dat=true;h.trieu=false;h.vx=h.vy=0;doi(h,'dung');}return;}
  // Vận tốc ngang
  let vMax=CHAY*(h.thuLa?.38:1)*(h.uot?.72:1);
  const luot=!h.dat&&!khoa&&!cung(h)&&!h.lao&&!h.don&&(h.tt==='luot'||h.vy<=Math.max(60,gio.y*.95))&&(w.canh>=2&&inp.nhay&&(h.tt==='luot'||h.tg>.05)||h.dong==='nghenh');
  if(h.lao){const l=h.lao;l.tu+=dt;l.con-=dt;const v=l.v*(1-.45*kep(l.tu/l.dai,0,1)**2);h.vx=l.dx*v;h.vy=l.dy*v;if(l.con<=0){h.lao=null;h.vx*=.55;h.vy*=.4;doi(h,h.dat?'dung':'roi');}}
  else if(h.vung||h.tran){h.vx=0;}
  else if(h.dat){
    const muc=(cung(h)||ngoi||khoa&&!w.tuDi)?(h.tt==='quy'?h.vx:0):h.don?h.vx*.0:hx*vMax,day=gio.x*(h.tt==='quy'||ngoi||h.thuLa?0:hx?.30:.05)*(w.canh>=1?.8:1);
    if(h.tt!=='quy')h.vx=toi(h.vx,muc+day,(h.don?900:hx?3000:2600)*dt);
    if(!h.don&&hx&&!cung(h)&&!ngoi&&!h.thuLa)h.mat=hx;
  }else{
    const keo=luot?1.0:.62,muc=hx*(luot?440:vMax)+gio.x*keo;if(h.khoaVach<=0||cung(h))h.vx=toi(h.vx,cung(h)?h.vx*.98:muc,(luot?1100:h.tt==='choang'?200:1900)*dt);
    if(!h.don&&hx&&!cung(h)&&!h.vach)h.mat=hx;
  }
  // Vận tốc dọc
  if(!h.dat&&!h.lao&&!h.tran){
    if(luot){if(h.tt!=='luot'){doi(h,'luot');w.bao('luot',{x:h.x,y:h.y});}const roi=h.dong==='nghenh'&&w.canh<2?-105:-84;h.vy=toi(h.vy,gio.y>0?gio.y*.95:roi+Math.min(0,gio.y),2600*dt);}
    else{if(h.tt==='luot')doi(h,'roi');h.vy-=G*dt*(h.treo>0?.18:h.vy<0?1.12:1);if(gio.y>0)h.vy+=gio.y*(w.canh>=1?2.2:1.2)*dt;h.vy=Math.max(h.vy,h.vach?-130:-1250);}
  }else if(h.dat)h.vy=0;
  // Trên cao hơi mỏng: càng gần TROI_MONG đà lên càng nhỏ, tới đó thì hết. Mỗi bước không bao giờ vượt quá khoảng còn lại,
  // nên dù ghép chiêu thế nào người chưa ngự kiếm cũng không lên quá TROI_MONG. Vân Đài nằm trên mức ấy, xa hơn tầm bám mép.
  if(w.noi==='nui'&&w.canh<3&&h.y>TROI_MONG-500){const tran=Math.max(0,TROI_MONG-h.y)*5;if(h.vy>tran){if(h.vy>tran+60&&w.dauTien('troi-mong'))w.bao('troi-mong',{x:h.x,y:h.y});h.vy=tran;}}
  dichChuyen(w,h,inp,hx,dt);
  if(!h.dat&&!h.don&&!h.lao&&!cung(h)&&h.tt!=='luot')doi(h,h.vy>40?'nhay':'roi');
  else if(h.dat&&!h.don&&!h.lao&&!cung(h)&&h.tt!=='toa')doi(h,h.thuLa?'thu':Math.abs(h.vx)>40&&hx?'chay':'dung');
}
// Ngự kiếm: đi được mọi hướng. Đáp xuống bằng cách giữ xuống khi chạm đất.
function bay(w,h,inp,hx,gio,dt){
  const hy=(inp.len||inp.nhay?1:0)-(inp.xuong?1:0),l=Math.hypot(hx,hy)||1,v=inp.bo?980:640,g=.35;h.khi=Math.min(h.khiMax,h.khi+dt*.5);h.tt='ngu';h.nhayHai=true;h.trieu=false;
  h.vx=toi(h.vx,(w.canhPhim?0:hx/l*v)+gio.x*g,1500*dt);h.vy=toi(h.vy,(w.canhPhim?0:hy/l*v)+gio.y*g,1500*dt);if(hx)h.mat=hx;
  const n=Math.max(1,Math.ceil(Math.max(Math.abs(h.vx),Math.abs(h.vy))*dt/9)),d=dt/n;
  for(let i=0;i<n;i++){
    const nx=kep(h.x+h.vx*d,BIEN.x0,BIEN.x1),vg=w.dh.vuong(nx,h.y,8);if(vg)h.vx=0;else h.x=nx;
    const ny=Math.min(BIEN.y1,h.y+h.vy*d);if(h.vy<=0){const s=w.dh.san(h.x,h.y,10,h.y-ny+1,!inp.xuong);if(s&&ny<=s.y){h.y=s.y;h.vy=0;if(inp.xuong){h.ngu=false;h.dat=true;h.sauSan=s;doi(h,'dung');w.bao('dap-kiem',{x:h.x,y:h.y});return;}h.y=s.y+2;}else h.y=ny;}
    else{const t=w.dh.vuong(h.x,ny,6);if(t&&t.khoi.day>h.y+CAO*.5&&t.khoi.day<=ny+CAO+2)h.vy=0;else h.y=ny;}
  }
}
function dichChuyen(w,h,inp,hx,dt){
  const dh=w.dh,n=Math.max(1,Math.ceil(Math.max(Math.abs(h.vx),Math.abs(h.vy))*dt/9)),d=dt/n;
  let vach=0;
  for(let i=0;i<n;i++){
    const nx=w.noi==='nui'?kep(h.x+h.vx*d,BIEN.x0,BIEN.x1):h.x+h.vx*d,len=h.dat?16:6,v=dh.vuong(nx,h.y,len);
    if(v&&!(h.dat&&matDoc(dh,v,nx,h.y))){vach=dau(h.vx)||0;h.vx=0;}else h.x=nx;
    if(h.dat){
      const s=dh.san(h.x,h.y,18,h.lao?26:20,false);
      if(s&&!(s.ke&&h.boKe>0)){h.y=s.y;h.sauSan=s;}else{h.dat=false;h.coyote=.11;h.sauSan=null;}
    }else{
      const y0=h.y,y1=h.y+h.vy*d;
      if(h.vy<=0){
        const s=dh.san(h.x,y0,8,y0-y1+1,h.boKe>0);let mat=s?.y??-1e9;
        const nuoc=h.dapNuoc>0?w.matNuoc(h.x):null;if(nuoc!==null&&y0>=nuoc-2&&y1<=nuoc&&nuoc>mat){h.y=nuoc;h.dat=true;h.vy=0;h.sauSan={y:nuoc,nuoc:true};chamDat(w,h);h.dat=false;h.coyote=.1;continue;}
        if(s&&y1<=mat){const roi=-h.vy;h.y=mat;h.dat=true;h.trieu=false;h.sauSan=s;h.vy=0;h.nhayHai=w.canh>=1;h.vach=0;w.bao('cham-dat',{x:h.x,y:h.y,roi});chamDat(w,h);}
        else h.y=y1;
      }else{const t=dh.vuong(h.x,y1,6);if(t&&t.khoi.day>y0+CAO*.5&&t.khoi.day<=y1+CAO+2){h.vy=0;}else h.y=y1;}
    }
  }
  if(w.noi==='nui'&&h.y>BIEN.y1){h.y=BIEN.y1;h.vy=Math.min(0,h.vy);}
  // Trượt vách và bám mép
  const huong=hx||0;h.vach=0;
  if(!h.dat&&!h.lao&&!cung(h)&&huong&&!w.canhPhim){
    const mep=dh.mepBam(h.x,h.y,huong,h.y+(h.vy>0?h.vy*h.vy/(2*G):0));
    if(mep&&!h.tran&&!(h.don&&!h.don.xong)){h.bam={t:0,x0:h.x,y0:h.y,...mep};h.don=null;h.vx=h.vy=0;h.mat=huong;h.thuLa=false;h.tt='bam';h.tg=0;w.bao('bam',{x:h.x,y:h.y});return;}
    if((vach===huong||dh.vuong(h.x+huong*5,h.y,6))&&h.vy<120&&h.khoaVach<=0)h.vach=huong;
  }
  const mn=w.matNuoc(h.x);h.uot=mn!==null&&h.y<mn-14&&h.dat;
}
// Sườn dốc vẫn đi được thì không coi là vách
function matDoc(dh,v,nx,y){return v.trong&&v.h-y<16;}
function chamDat(w,h){if(h.tt!=='danh'&&!cung(h)&&h.tt!=='lao')h.tt='dung';}
