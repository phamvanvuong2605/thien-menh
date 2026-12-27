// Lõi thế giới Khai Đạo. Bước cố định, có hạt giống, không biết gì về màn hình; giao diện chỉ đọc trạng thái và sự kiện.
import {taoNgauNhien,kep,giao,dau} from './toan.js';
import {GIO,NUOC,NOI,MOC,THAC,vungTai,nhipGio} from './the-gioi.js';
import {taoDiaHinh} from './dia-hinh.js';
import {taoNguoi,buocNguoi,danhNguoi} from './nhan-vat.js';
import {taoNhip,buocNhip} from './tinh-tam.js';
import {loaiChieu} from './y-the.js';
import {THU_THACH} from './thu-thach/index.js';
export const DT=1/120;
export const CANH=['Phàm nhân','Luyện Khí','Trúc Cơ','Ngự Kiếm'];
export const O_Y=[0,2,4,4]; // số thế được mang ý ở mỗi cảnh giới
const PHIM=['trai','phai','len','xuong','nhay','nhe','trong','thu','bo','tt','bay'];
export const trong=()=>Object.fromEntries(PHIM.map(k=>[k,false]));
export function taoCoi({seed=7,nap=null}={}){
  const w={t:0,dem:0,rng:taoNgauNhien(seed),dh:null,h:null,noi:'nui',canh:0,huyet:[],y:[],the:{nhe:null,trong:null,thu:null,bo:null},vat:[],su:[],truoc:trong(),nhip:null,canhPhim:null,cho:null,
    thach:{},ky:{},homNay:{},moc:[],dauChan:new Set(),dauMoi:null,vong:null,nang:false,lanDau:{},mocNgay:0,ngoaiKia:null,nheTay:false,am:{...MOC.am},anToan:{...MOC.am}};
  w.nuiDat=taoDiaHinh();w.dh=w.nuiDat;w.h=taoNguoi(MOC.am.x-40,MOC.am.y);
  w.bao=(k,o={})=>{w.su.push({k,t:w.t,...o});};
  w.ghi=(k,o)=>{w.ky[k]=(w.ky[k]||0)+1;w.homNay[k]=(w.homNay[k]||0)+1;return w.ky[k];};
  w.dauTien=(k)=>{if(w.lanDau[k])return false;w.lanDau[k]=true;return true;};
  w.kySu=(k,o={})=>{if(w.moc.length>220){w.moc.splice(0,20);w.mocNgay=Math.max(0,w.mocNgay-20);}w.moc.push({k,...o});w.bao('ky-su',{ten:k,...o});};
  w.themVat=o=>{const v={t:0,id:++w.dem,...o};w.vat.push(v);return v;};
  w.gioTai=(x,y)=>gioTai(w,x,y);
  w.matNuoc=x=>{if(w.noi!=='nui')return null;for(const n of NUOC)if(x>n.x0&&x<n.x1)return n.y;return null;};
  w.chem=d=>chem(w,d);
  w.danh=d=>danhNguoi(w,d);
  w.vaBong=hop=>vaBong(w,hop);
  w.sauDo=d=>{if(d.nang&&w.canh>=1&&w.ghi('do-nang')>=3)w.ngo('thuy');};
  w.mucTieu=()=>{const m=w.vat.find(v=>v.loai==='moi');return m?{x:m.x,y:m.y,moi:m}:{x:w.h.x,y:w.h.y,vx:w.h.vx};};
  w.guc=nguon=>{w.ghi('nga');w.ky['nga-'+nguon]=(w.ky['nga-'+nguon]||0)+1;w.bao('nga',{nguon});w.cho={loai:'day',t:0,nguon};};
  w.lenCanh=c=>{if(c<=w.canh)return;w.canh=c;w.h.non=w.h.non&&c<1;capNhatKhi(w);w.h.khi=w.h.khiMax;w.h.mau=w.h.mauMax;w.kySu('canh-'+c);w.bao('dot-pha',{canh:c,x:w.h.x,y:w.h.y});};
  w.ngo=y=>{if(w.y.includes(y)||w.canh<1)return false;w.y.push(y);w.kySu('ngo-'+y);w.bao('ngo',{y,x:w.h.x,y0:w.h.y});const trongThe=['nhe','trong','thu','bo'].find(k=>!w.the[k]);if(soY(w)<O_Y[w.canh]){const uu={thuy:'trong',phong:'nhe',son:'thu',anh:'bo'}[y];w.the[w.the[uu]?trongThe:uu]=y;}return true;};
  for(const m of THU_THACH)w.thach[m.id]=m.tao(w);
  if(nap)w.nap=nap;
  return w;
}
export const soY=w=>Object.values(w.the).filter(Boolean).length;
export function datY(w,the,y){
  if(w.canh<1||y&&!w.y.includes(y))return false;
  if(y&&!w.the[the]&&soY(w)>=O_Y[w.canh])return false;
  w.the[the]=y;w.bao('dat-y',{the,y});return true;
}
export function capNhatKhi(w){w.h.khiMax=3+w.huyet.length+(w.canh>=2?1:0);}
function gioTai(w,x,y){
  const g={x:0,y:0,ap:0};
  if(w.noi==='nui')for(const f of GIO){
    if(x<f.x0||x>f.x1||y<f.y0||y>f.y1)continue;
    if(f.kieu==='nhip'){const m=nhipGio(f,w.t);g.x+=f.vx*m;g.y+=f.vy*m;}
    else{const k=kep(Math.min(x-f.x0,f.x1-x)/26,0,1);g.y+=f.vy*k;}
  }
  for(const v of w.vat)if(v.loai==='xoay'){const dx=Math.abs(x-v.x);if(dx<70&&y>v.y-20&&y<v.y+330)g.y+=520*(1-dx/90);}
  for(const m of THU_THACH)m.gio?.(w,w.thach[m.id],x,y,g);
  return g;
}
function chem(w,d){let ai=null;for(const m of THU_THACH)if(m.trungDon){const r=m.trungDon(w,w.thach[m.id],d);if(r)ai=ai||m.id;}if(ai){w.ghi('trung-'+ai);w.bao('trung-dich',{ai,x:(d.x0+d.x1)/2,y:(d.y0+d.y1)/2,dmg:d.dmg,y:d.y,yy:(d.y0+d.y1)/2,xx:kep(d.x+(d.mat||1)*60,d.x0,d.x1)});}return ai;}
function buocVat(w,dt){
  for(const v of w.vat){
    v.t+=dt;const het=()=>{v.t=1e9;};
    if(v.loai==='song'){v.x+=v.vx*dt;const s=w.dh.san(v.x,v.y,60,90,true),mn=w.matNuoc(v.x);if(mn!==null&&v.y<mn+30)v.y=mn;else if(s)v.y=s.y;else v.y-=300*dt;if(w.dh.vuong(v.x,v.y,60,30))het();danhBang(w,v,{x0:v.x-34,x1:v.x+34,y0:v.y,y1:v.y+60},'nhe.thuy',1);}
    else if(v.loai==='nhan'){v.x+=v.vx*dt;danhBang(w,v,{x0:v.x-40,x1:v.x+40,y0:v.y-22,y1:v.y+22},'nhe.phong',1);}
    else if(v.loai==='cot-nuoc'){if(v.t<.4)danhBang(w,v,{x0:v.x-52,x1:v.x+52,y0:v.y,y1:v.y+280*kep(v.t/.12,.2,1)},'trong.thuy',1,{hat:true});}
    else if(v.loai==='xoay'){v.nhip=(v.nhip||0)+dt;if(v.nhip>.45){v.nhip=0;v.trungRoi=null;}danhBang(w,v,{x0:v.x-74,x1:v.x+74,y0:v.y,y1:v.y+200},'trong.phong',1,{hut:v.x});}
    else if(v.loai==='chan'){danhBang(w,v,{x0:v.x-v.r,x1:v.x+v.r,y0:v.y-20,y1:v.y+70},'trong.son',1,{gay:true,nang:true});}
    else if(v.loai==='tan'){if(v.t>=v.cho&&!v.xong){v.xong=true;const b=v.b,m=v.mat;w.bao('tan-kiem',{x:v.x,y:v.y,mat:m});danhBang(w,v,m>0?{x0:v.x-18,x1:v.x+b.x,y0:v.y+b.y0,y1:v.y+b.y1}:{x0:v.x-b.x,x1:v.x+18,y0:v.y+b.y0,y1:v.y+b.y1},'nhe.anh',1);}}
  }
  w.vat=w.vat.filter(v=>v.t<v.song);
}
function danhBang(w,v,hop,nguon,lan,them={}){if(v.trungRoi)return;const [loai,y]=nguon.split('.');const r=w.chem({loai,y,dmg:v.dmg,luc:them.nang?200:60,x:v.x,mat:v.mat||dau(v.vx||1),vat:v.loai,...them,...hop});if(r)v.trungRoi=true;}
// Chạm vỡ bóng mồi: đối phương gọi khi đòn của chúng trúng cái bóng
function vaBong(w,hop){for(const v of w.vat)if(v.loai==='moi'&&v.dmg&&giao({x0:v.x-20,x1:v.x+20,y0:v.y,y1:v.y+96},hop)){v.t=1e9;w.bao('vo-bong',{x:v.x,y:v.y});w.chem({loai:'trong',y:'anh',dmg:v.dmg,luc:120,x:v.x,mat:1,vat:'moi',x0:v.x-90,x1:v.x+90,y0:v.y-10,y1:v.y+130});return true;}return false;}
const noiGan=(w,loai,r=70)=>NOI.find(n=>(!loai||n.loai===loai)&&Math.abs(n.x-w.h.x)<r&&Math.abs(n.y-w.h.y)<70);
export const noiQuanh=w=>w.noi==='nui'&&w.h.dat?noiGan(w,null,64):null;
function buocTinhTam(w,inp,dt){
  const h=w.h;
  if(h.tt!=='toa'){if(w.nhip){w.nhip=null;}return;}
  if(!w.nhip){
    if(h.tg<.35)return;
    const n=w.noi==='nui'&&noiGan(w,'huyet',80);
    if(n&&!w.huyet.includes(n.id))w.nhip={...taoNhip(n.id,n.nhip,{can:8.5,mat:1.6}),loai:'huyet'};
    else if(w.canh===0&&w.noi==='nui'&&h.x>THAC.x0-6&&h.x<THAC.x1+6&&h.y<80){
      if(w.huyet.length>=2)w.nhip={...taoNhip('thac',[1.6,1.6,1.25,1.25,.95,1.5,1.5,.9,1.1,1.1],{can:13,mat:1.8,truot:true}),loai:'thac'};
      else if(!w.daBaoThac){w.daBaoThac=true;w.bao('thac-som',{can:2-w.huyet.length});}
    }
    else for(const m of THU_THACH){const r=m.nhip?.(w,w.thach[m.id]);if(r){w.nhip=r;break;}}
    if(w.nhip)w.bao('vao-nhip',{ten:w.nhip.ten,loai:w.nhip.loai});
    return;
  }
  const n=w.nhip,truoc=n.i,hop=n.hop;buocNhip(n,!!inp.xuong,dt,w.nheTay?1.35:1);
  if(n.i!==truoc)w.bao('doi-hoi',{hit:n.i%2===0,hop:n.hop,loai:n.loai});if(hop&&!n.hop)w.bao('lac-nhip',{});
  const thoat=['trai','phai','nhay','bo','thu','nhe','trong'].some(k=>inp[k]&&!w.truoc[k]);
  if(n.xong){
    w.nhip=null;
    if(n.loai==='huyet'){w.huyet.push(n.ten);capNhatKhi(w);h.khi=h.khiMax;h.mau=h.mauMax;w.kySu('huyet',{id:n.ten});w.bao('mo-huyet',{id:n.ten,x:h.x,y:h.y,so:w.huyet.length});h.tt='dung';h.tg=0;}
    else if(n.loai==='thac'){w.lenCanh(1);h.tt='dung';h.tg=0;}
    else for(const m of THU_THACH)m.xongNhip?.(w,w.thach[m.id],n);
  }else if(n.hong){
    w.nhip=null;h.tt='choang';h.tg=0;h.vx=-420;h.vy=240;h.dat=false;w.ghi('hong-'+n.loai);w.bao('hong-nhip',{loai:n.loai});
  }else if(thoat){w.nhip=null;h.tt='dung';h.tg=0;w.bao('dung-day',{});}
}
export function choPhep(w){return !w.canhPhim&&!w.cho;}
export function buoc(w,inp,dt=DT){
  w.t+=dt;w.daBaoThac=w.h.tt==='toa'?w.daBaoThac:false;
  if(w.cho){ // ngã xuống rồi được đưa về
    w.cho.t+=dt;
    if(w.cho.loai==='day'&&w.cho.t>2.6){const h=w.h,cu=w.cho;w.cho=null;const ve=w.noi==='nui'?w.am:MOC.dinh;for(const m of THU_THACH)m.lamLai?.(w,w.thach[m.id]);if(w.noi!=='nui'){w.noi='nui';w.dh=w.nuiDat;}Object.assign(h,taoNguoi(ve.x,ve.y),{khiMax:h.khiMax,khi:h.khiMax,non:h.non});h.mau=h.mauMax;w.vat=[];w.bao('tinh-lai',{nguon:cu.nguon});}
  }
  if(w.canhPhim){w.canhPhim.t+=dt;if(w.canhPhim.t>=w.canhPhim.dai){const c=w.canhPhim;w.canhPhim=null;c.xong?.(w);w.bao('het-canh',{ten:c.ten});}}
  const vao=w.canhPhim&&!w.tuDi?trong():inp;
  buocNguoi(w,vao,dt);
  buocTinhTam(w,vao,dt);
  for(const m of THU_THACH)m.buoc?.(w,w.thach[m.id],dt,vao);
  buocVat(w,dt);
  const h=w.h;
  if(h.tt==='toa'&&!w.nhip&&h.tg>.5)h.mau=Math.min(h.mauMax,h.mau+dt*.7);
  // Dấu chân thật: chỉ ghi nơi bàn chân đã chạm, gom theo ô để nhớ được lâu
  // Lưới đỡ: lọt ra ngoài thế giới bằng bất cứ cách nào thì về lại chỗ đứng vững gần nhất
  if(w.noi==='nui'&&!(h.y>-700)){const c=w.choDung||w.am;Object.assign(h,{x:c.x,y:c.y,vx:0,vy:0,neo:null,lao:null,tran:null,don:null});w.ghi('luoi-do');}
  if(h.dat&&w.noi==='nui'&&h.tt!=='nga'&&!w.cho)w.choDung={x:h.x,y:h.y};
  if(h.dat&&w.noi==='nui'){const k=Math.round(h.x/36)+','+Math.round(h.y/36);if(k!==w.dauMoi){w.dauMoi=k;if(!w.dauChan.has(k)&&w.dauChan.size<6000)w.dauChan.add(k);}
    const v=vungTai(h.x,h.y).id;if(w.vung!==v){w.vung=v;const moi=w.dauTien('vung-'+v);w.bao('vung',{id:v,moi});if(moi)w.kySu('vung',{id:v});}
    if(h.y>(w.caoNhat||0)){w.caoNhat=h.y;}
  }
  if(inp.tt&&!w.truoc.tt&&choPhep(w)&&roi(h)){const n=noiQuanh(w);if(n)w.bao('cham',{id:n.id,loai:n.loai});if(n?.loai==='khac'&&w.dauTien('doc-'+n.id))w.kySu('doc',{id:n.id});if(n?.loai==='am')w.am={...MOC.am};}
  for(const k of PHIM)w.truoc[k]=!!vao[k];w.truoc.tt=!!inp.tt;
}
const roi=h=>!['choang','quy','nga'].includes(h.tt);
export const laySu=w=>{const s=w.su;w.su=[];return s;};
