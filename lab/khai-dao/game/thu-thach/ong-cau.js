// Người Ngồi Câu: cường giả. Ông nhớ mọi chiêu đã gặp; chỉ điều chưa từng thấy mới làm ông nhúc nhích.
// Đủ nhiều điều mới thì ông đứng dậy, và trả lại đúng những gì người chơi từng đưa ra.
import {giao,dau,toi,kep} from '../toan.js';
export const CAN=9;
const X=2968,Y=1563,MAU=6;
const doi=(s,tt)=>{s.tt=tt;s.tg=0;};
export const khoa=d=>[d.loai,d.y||'-',d.khong?'khong':d.ta?'ta':d.vat&&d.vat!=='song'?'vat':'dat'].join('.');
// Lưỡi gió, bóng kiếm… bay ra từ một nhát chém vẫn là nhát chém ấy: một lần bấm không thể thành hai chiêu khác nhau
const HOP_LE=/^((nhe|trong)\.(-|thuy|phong|son|anh)\.(dat|khong|ta|vat)|thu\.(-|thuy|phong|son|anh)\.dung-luc|bo\.(-|thuy|phong|son|anh)\.ne)$/;
const goc=k=>k.split('.').slice(0,2).join('.');
const cungChieu=(a,b)=>a===b||!!b&&(a.endsWith('.vat')||b.endsWith('.vat'))&&goc(a)===goc(b);
export const ongCau={
  id:'ong-cau',ten:'Người Ngồi Câu',loai:'cuong-gia',yen:s=>!s.dau,
  tao:()=>({x:X,y:Y,mat:-1,loai:[],nhich:0,tt:'ngoi',tg:0,cho:0,mau:MAU,xong:false,chop:0,truoc:null,luot:0,vx:0}),
  trungDon(w,s,d){
    if(w.noi!=='nui'||!giao({x0:s.x-44,x1:s.x+44,y0:s.y,y1:s.y+100},d))return false;
    if(['len','xuong'].includes(s.tt))return false;
    const k=khoa(d);
    if(s.dau){ // đang giao đấu: chỉ trúng khi ông hở, và không trúng cùng một chiêu hai lần liền
      const ho=['nghi','gay'].includes(s.tt);
      if(ho&&!cungChieu(k,s.truoc)){s.truoc=k;s.mau-=1;s.chop=.14;s.tg+=.3;s.vx=(d.mat||1)*200;w.bao('cau-cham',{con:s.mau,x:s.x,y:s.y});if(s.mau<=0){s.dau=false;s.xong=true;doi(s,'cuoi');w.ghi('thang-cau');if(w.dauTien('thang-cau'))w.kySu('thang-cau');w.bao('cau-cuoi',{});}return true;}
      w.bao('cau-gat',{x:s.x,y:s.y,lap:ho});if(!d.vat)w.h.vx=dau(w.h.x-s.x)*260;return true;
    }
    if(s.cho>0)return true;s.cho=.5;
    if(s.loai.includes(k)){w.bao('cau-lap',{x:s.x,y:s.y});if(!d.vat){w.h.vx=dau(w.h.x-s.x||1)*330;}return true;}
    them(w,s,k);if(s.tt==='ngoi'&&s.nhich<CAN){doi(s,'phan');s.hatXong=false;}
    return true;
  },
  buoc(w,s,dt){
    if(w.noi!=='nui')return;const h=w.h;s.tg+=dt;s.cho=Math.max(0,s.cho-dt);s.chop=Math.max(0,s.chop-dt);
    const gan=Math.abs(h.x-s.x)<520&&Math.abs(h.y-s.y)<260;
    if(gan&&w.dauTien('gap-cau'))w.kySu('gap-cau');
    if(s.tt==='phan'){ // cú hất trả bằng sợi cước: không đau, chỉ đưa người ta ra xa
      if(s.tg>.42&&!s.hatXong){s.hatXong=true;const p=dau(h.x-s.x||1);w.bao('cau-hat',{x:s.x,y:s.y,p});
        const r=w.danh({x0:p>0?s.x-10:s.x-250,x1:p>0?s.x+250:s.x+10,y0:s.y-10,y1:s.y+130,x:s.x,dmg:0,nang:true,nguon:'ong-cau'});
        if(r==='dung-luc')them(w,s,'thu.'+(w.the.thu||'-')+'.dung-luc');else if(r==='ne')them(w,s,'bo.'+(w.h.lao?.y||'-')+'.ne');}
      if(s.tg>.9)doi(s,'ngoi');
    }
    if(s.nhich>=CAN&&!s.xong&&!s.dau&&s.tt==='ngoi'&&!w.canhPhim&&gan){doi(s,'len');w.bao('cau-dung',{});if(w.dauTien('cau-dung'))w.kySu('cau-dung');w.canhPhim={ten:'cau-dung',t:0,dai:4.2,xong:()=>{s.dau=true;s.mau=MAU;s.truoc=null;s.luot=0;doi(s,'di');}};}
    if(s.dau&&w.canhPhim===null)daiChien(w,s,dt,h,gan);
    if(s.tt==='cuoi'&&s.tg>4){doi(s,'ve');}
    if(s.tt==='ve'){s.vx=toi(s.vx,kep((X-s.x)*3,-160,160),600*dt);s.x+=s.vx*dt;if(Math.abs(s.x-X)<6){s.x=X;s.mat=-1;doi(s,'ngoi');}}
  },
  khatVong:{ten:'Người Ngồi Câu',x:X,y:Y+137,thay:w=>!!w.lanDau['gap-cau'],xong:w=>w.thach['ong-cau'].xong,goi:w=>!!w.lanDau['gap-cau'],cau:'Ông không đỡ. Ông chỉ không ở đó.',sau:'Ông đã đứng dậy, và đã cười.',
    chan:w=>({id:'ong-cau',x:X,y:Y,chu:w.thach['ong-cau'].nhich?'Điều ông đã thấy rồi thì không làm ông nhúc nhích nữa. Phải là điều chưa từng đưa ra.':'Thử chạm vào ông một lần. Chỉ một lần thôi.',viec:'Đưa cho Người Ngồi Câu một điều ông chưa từng thấy.'})},
  chuyen:{'cau-nhich':'Người Ngồi Câu nhúc nhích.','cau-dung':'Người Ngồi Câu đứng dậy.','thang-cau':'Người Ngồi Câu cười.'},
  lamLai(w,s){if(s.dau){s.dau=false;s.nghiTran=true;}s.x=X;s.mat=-1;s.mau=MAU;doi(s,'ngoi');},
  luu:s=>({loai:s.loai,nhich:s.nhich,xong:s.xong}),
  nap(s,o){s.loai=Array.isArray(o.loai)?[...new Set(o.loai.filter(k=>typeof k==='string'&&HOP_LE.test(k)))]:[];s.nhich=s.loai.length;s.xong=!!o.xong;}
};
function them(w,s,k){if(s.loai.includes(k))return;s.loai.push(k);s.nhich=s.loai.length;w.ghi('cau-moi');w.bao('cau-nhich',{n:s.nhich,chieu:k});if(s.nhich===1)w.kySu('cau-nhich');}
function daiChien(w,s,dt,h,gan){
  if(!gan&&(h.y<1200||Math.abs(h.x-s.x)>900)){s.dau=false;s.x=X;s.mat=-1;doi(s,'ngoi');w.bao('cau-ngoi-lai',{});return;}
  const m=w.mucTieu(),x=Math.abs(m.x-s.x);
  if(s.tt==='di'){s.mat=dau(m.x-s.x||1);const d=m.x-s.mat*190;s.vx=toi(s.vx,kep((d-s.x)*3,-250,250),1100*dt);if(s.tg>.75&&x<330){const k=s.loai[s.luot%s.loai.length];s.luot++;s.theo=k;const nang=k.startsWith('trong')||k.startsWith('bo');doi(s,nang?'gio-cao':'gio-ngang');s.vx=0;w.bao('cau-thu',{nang,y:k.split('.')[1],x:s.x,y0:s.y});}}
  else if(s.tt==='gio-ngang'||s.tt==='gio-cao'){const nang=s.tt==='gio-cao';s.vx=0;if(s.tg>(nang?.72:.46)){s.nang=nang;doi(s,'ra');s.vx=s.mat*(nang?120:320);const p=s.mat,b=nang?{r:250,y0:-10,y1:170}:{r:285,y0:20,y1:88};w.bao('cau-ra',{nang,p,x:s.x,y:s.y,y0:s.theo.split('.')[1]});
      const hb={x0:p>0?s.x-30:s.x-b.r,x1:p>0?s.x+b.r:s.x+30,y0:s.y+b.y0,y1:s.y+b.y1};if(!w.vaBong(hb))w.danh({...hb,x:s.x,dmg:nang?2:1,nang,nguon:'ong-cau',bat:()=>{doi(s,'gay');}});}}
  else if(s.tt==='ra'){s.vx=toi(s.vx,0,1200*dt);if(s.tg>.3)doi(s,s.luot%2?'di':'nghi');}
  else if(s.tt==='nghi'){s.vx=0;if(s.tg>1.05)doi(s,'di');}
  else if(s.tt==='gay'){s.vx=0;if(s.tg>1.25)doi(s,'di');}
  s.x=kep(s.x+s.vx*dt,2930,4250);const g=w.nuiDat.san(s.x,s.y,60,80,true);if(g)s.y=g.y;
}
