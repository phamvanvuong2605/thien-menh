// Trên lưng rồng: thử thách kết hợp. Mặt đất là một sống lưng đang bay; gió, sét và những đoạn thân lặn xuống mây cùng lúc.
import {kep,muot} from '../toan.js';
import {thuong} from '../nhan-vat.js';
export const DAI=6900,KIEM=6780;
export const VUC=[[1750,2320],[3550,4330],[5350,5900]];
// Thân chúi dần vào mây khi đi vào chỗ lặn; quá 40 đơn vị thì không còn gì để đứng
export const chui=d=>d*d*.0013;
// Sống lưng tại vị trí x (0 ở đuôi) và thời điểm t
export function song(x,t){
  let y=120*Math.sin(x*.0021-t*.55)+34*Math.sin(x*.0055+t*.8);
  for(const [a,b] of VUC)if(x>a&&x<b)y-=chui(Math.min(x-a,b-x));
  return y+muot(DAI-600,DAI,x)*90;
}
// Sát lưng thì lặng, càng lên cao gió càng dữ: lướt qua được một đoạn thân lặn, không lướt được từ đuôi tới đầu
const gioCao=(x,y,t)=>VUC.some(([a,b])=>x>a-40&&x<b+60)?0:muot(110,340,y-song(x,t));
export const lan=(x)=>VUC.some(([a,b])=>x>a+40&&x<b-40);
const dhRong=s=>({dong:true,san(x,y,len,xuong){if(x<0||x>DAI||lan(x))return null;const h=song(x,s.t);return h<=y+len&&h>=y-xuong?{y:h,khoi:{id:'rong'},ke:null}:null;},vuong:()=>null,mepBam:()=>null,doc:()=>0,K:[],ke:[]});
const NEO=[300,900,1500,2420,3000,3450,4430,5000,5300,6000,6400];
export const lungRong={
  id:'lung-rong',ten:'Trên lưng rồng',loai:'ket-hop',
  tao:()=>({t:0,gd:null,vao:false,lua:0,luaT:0,set:[],choSet:6,keo:0,nac:0,neo:300,lanLen:0,xong:false}),
  buoc(w,s,dt,inp){
    if(s.vao){s.vao=false;vaoLung(w,s);}
    if(w.noi==='lung-rong')chayLung(w,s,dt,inp);else if(w.noi==='roi')roi(w,s,dt);
  },
  gio(w,s,x,y,g){
    if(w.noi!=='lung-rong')return;
    if(s.gd==='chay'||s.gd==='rut'){g.x-=110+430*gioCao(x,y,s.t);if(s.lua>0){const m=Math.min(1,s.lua/.4)*Math.min(1,(s.luaDai-s.lua)/.3);g.x-=(w.h.tt==='toa'?0:s.luaManh)*kep(m,0,1);}}
    for(const [a,b] of VUC)if(x>a-60&&x<b+20)g.y+=y<song(a-60,s.t)+140?250:60; // hơi nóng bốc lên từ chỗ thân lặn
  },
  chuyen:{'len-lung':'Nhảy khỏi Vân Hải. Đáp xuống lưng rồng.','rut-kiem':'Rút được thanh kiếm cũ.'},
  lamLai(w,s){s.gd=null;s.set=[];s.lua=0;},
  luu:s=>({lanLen:s.lanLen,xong:s.xong}),nap(s,o){s.lanLen=o.lanLen|0;s.xong=!!o.xong;}
};
function vaoLung(w,s){
  const h=w.h;Object.assign(s,{t:0,gd:'chay',lua:0,luaT:4.5,set:[],choSet:9,keo:0,nac:0,neo:300});s.lanLen++;
  w.noi='lung-rong';w.dh=dhRong(s);w.vat=[];h.x=260;h.y=560;h.vx=120;h.vy=-300;h.dat=false;h.don=h.lao=h.bam=h.tran=null;h.neo=null;h.ngu=false;h.mat=1;h.tt='roi';h.mau=h.mauMax;h.khi=h.khiMax;
  w.ghi('len-lung');if(w.dauTien('len-lung'))w.kySu('len-lung');w.bao('len-lung',{lan:s.lanLen});
}
function chayLung(w,s,dt,inp){
  const h=w.h;s.t+=dt;
  // Gió lùa ngược: báo trước gần một giây
  if(s.lua>0)s.lua=Math.max(0,s.lua-dt);
  else if((s.luaT-=dt)<=0){if(!s.baoLua){s.baoLua=true;s.luaT=.95;w.bao('sap-lua',{});}else{s.baoLua=false;s.luaDai=s.lua=1.9;s.luaManh=s.gd==='rut'?760:620;s.luaT=s.gd==='rut'?1e9:4.6+w.rng()*1.6;w.bao('lua',{});}}
  // Sét chạy dọc bờm từ đầu về đuôi
  if(s.gd==='chay'&&h.x>1100&&(s.choSet-=dt)<=0){s.choSet=3.4+w.rng()*1.8;s.set.push({x:Math.min(h.x+980,DAI),v:-640});w.bao('set',{x:h.x+980});}
  for(const c of s.set){c.x+=c.v*dt;if(lan(c.x))c.v=-900;else if(c.v<-640)c.v=-640;const y=song(c.x,s.t);if(!c.da&&!lan(c.x)&&w.danh({x0:c.x-26,x1:c.x+26,y0:y-10,y1:y+44,dmg:1,x:c.x+40,nguon:'set'}))c.da=true;}
  s.set=s.set.filter(c=>c.x>h.x-900&&c.x>20);
  if(h.dat)for(const n of NEO)if(h.x>n&&n>s.neo)s.neo=n;
  // Rơi khỏi thân: gió của chính nó hất trở lại chỗ bám gần nhất
  const thap=h.x<0||h.x>DAI?-900:-560;
  if(!w.cho&&h.y<song(s.neo,s.t)+thap){h.x=s.neo;h.y=song(s.neo,s.t)+330;h.vx=0;h.vy=0;h.lao=null;h.don=null;h.tran=null;h.dat=false;h.mienDon=1;thuong(w,1);w.ghi('truot-lung');w.bao('hat-lai',{x:h.x,y:h.y});if(h.mau<=0){h.mau=0;h.tt='nga';h.tg=0;w.guc('rong');}}
  if(!h.dat&&s.gd==='chay'&&gioCao(h.x,h.y,s.t)>.6){if((s.troi=(s.troi||0)+dt)>.7&&w.dauTien('gio-cao'))w.bao('gio-cao',{});}else s.troi=0;
  h.x=kep(h.x,40,KIEM+30);if(s.gd==='mat')h.tt='giu-kiem';
  if(s.gd==='chay'&&h.x>KIEM-150&&h.dat){s.gd='rut';s.luaT=1e9;s.baoLua=false;s.set=[];w.bao('thay-kiem',{});}
  if(s.gd==='rut'){
    const gan=h.dat&&Math.abs(h.x-KIEM)<64&&!s.lua&&!s.baoLua;
    if(gan&&(inp.trong||inp.tt)){h.don=null;h.demTrong=0;h.tt='rut';h.vx=0;s.keo+=dt/1.15;if(s.keo>=1){s.keo=0;s.nac++;w.bao('nhich-kiem',{nac:s.nac});if(s.nac>=3)rutDuoc(w,s);else{s.luaT=0;}}}
    else s.keo=Math.max(0,s.keo-dt*1.6);
  }
}
function rutDuoc(w,s){
  s.gd='mat';w.h.tt='giu-kiem';w.kySu('rut-kiem');w.bao('rut-kiem',{});
  w.canhPhim={ten:'mat-rong',t:0,dai:8.5,xong:()=>{
    w.noi='roi';s.gd='roi';s.t=0;const h=w.h;w.dh={san:()=>null,vuong:()=>null,mepBam:()=>null,doc:()=>0,K:[],ke:[]};
    Object.assign(h,{x:0,y:9000,vx:0,vy:-700,dat:false,tt:'roi',tg:0,neo:null});s.kiem={x:190,y:-150,bat:0};w.bao('roi',{});}};
}
// Cú rơi: thanh kiếm rơi cùng; với tới nó là học được cách đứng lên nó
function roi(w,s,dt){
  const h=w.h,k=s.kiem;s.t+=dt;h.vy=-760;h.tt='roi';const bien=Math.max(0,1-s.t/16);
  k.x=(250*Math.sin(s.t*1.05+.8)+90*Math.sin(s.t*2.3))*bien+(1-bien)*h.x;h.x=kep(h.x,-420,420);
  if(s.t>2&&Math.abs(h.x-k.x)<52)k.bat+=dt;else k.bat=Math.max(0,k.bat-dt*.5);
  if(k.bat>.62){
    s.gd=null;s.xong=true;w.noi='nui';w.dh=w.nuiDat;Object.assign(h,{x:700,y:4150,vx:260,vy:-240,dat:false,tt:'ngu',tg:0,ngu:true,don:null,lao:null,tran:null,neo:null});
    const dau_=!w.nang;w.nang=true;w.lenCanh(3);if(dau_)w.kySu('nang');w.bao('ngu-kiem',{dau:dau_});
  }
}
