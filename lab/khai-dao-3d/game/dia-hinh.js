// Địa hình Vực Mây. Mọi hình dạng là hàm toán học: cùng một hàm dựng lưới vẽ và xét va chạm.
import {TAU,clamp,lerp,smooth,noise,fbm,ridge,curve,rng} from './toan.js';

export const MAY={duoi:150,tren:172};               // lớp mây che trời
export const BIEN=236;                                // vách vực
// Sông: x, z, mặt nước, nửa rộng
export const SONG=curve([[0,-172,21,9],[7,-150,20,8],[22,-118,17.5,6.5],[14,-84,14,6],[-10,-52,11,6.5],[-18,-18,8,6],[-2,14,5.2,6.5],[16,44,2.6,8],[18,72,.4,12],[20,96,0,20]],10);
export const HO={x:26,z:126,r:44,y:0};
export const AM={x:-104,z:112,y:17};                  // Am Cỏ
export const DAI={x:-74,z:86,y:17};                   // Đài Vọng
export const TRU_TROI={x:46,z:-58,r:25,top:248};

// Trụ đá: chân vặn vẹo, thân sọc đứng, đỉnh dẹt. id chỉ để tra cứu.
const T=(id,x,z,r,top,o={})=>({id,x,z,r,top,base:-6,seed:(x*7+z*13|0)&1023,flat:.72,...o});
export const TRU=[
  T('troi',46,-58,25,248,{base:4,flat:.62,taper:.52,neck:.12}),
  T('thac',-4,-222,44,96,{base:10,flat:.9,taper:.86}),
  T('thacT',-58,-214,26,82,{base:10,taper:.8}),
  T('thacD',52,-216,30,116,{base:10,taper:.7}),
  T('kheN',-150,4,23,60,{base:6,taper:.82}),
  T('kheB',-150,-86,21,74,{base:4,taper:.8}),
  T('kinh',-196,-152,40,106,{base:10,flat:.94,taper:.92}),
  T('cao1',-118,-172,14,134,{base:14,taper:.62}),
  T('cao2',-74,-128,12,163,{base:12,taper:.58}),
  T('may1',-28,-104,13,192,{base:12,taper:.55}),
  T('may2',-46,-8,10,184,{base:8,taper:.55}),
  T('may3',118,-108,18,206,{base:14,taper:.5}),
  T('may4',112,-6,11,188,{base:12,taper:.52}),
  T('may5',-6,-150,11,201,{base:16,taper:.5}),
  T('dongA',176,-64,24,122,{base:14,taper:.66}),
  T('dongB',192,18,20,96,{base:14,taper:.7}),
  T('dongC',164,96,18,70,{base:10,taper:.74}),
  T('namA',-32,168,17,54,{base:4,taper:.76}),
  T('namB',86,176,24,88,{base:4,taper:.68}),
  T('tayA',-196,74,28,118,{base:12,taper:.68}),
  T('tayB',-158,128,20,72,{base:12,taper:.72}),
  T('le1',-60,24,8,37,{base:8,taper:.6}),
  T('le2',78,40,9,48,{base:8,taper:.6}),
  T('le3',66,66,6,26,{base:4,taper:.66}),
];
for(const t of TRU)Object.assign(t,{taper:t.taper??.7,neck:t.neck??0});
// Bán kính thân trụ tại độ cao y và góc a.
export function banKinh(t,y,a){
  const u=clamp((y-t.base)/(t.top-t.base)),c=Math.cos(a),s=Math.sin(a),w=t.r;
  const than=lerp(1.02-t.neck*Math.sin(u*Math.PI),t.taper,Math.pow(u,.85))+.10*Math.pow(1-u,8)+.20*(noise(u*4.2+t.seed,1.5,13)-.5)+.07*smooth(.8,.97,u);
  const soc=ridge(c*2.3+t.seed,s*2.3+y*.005,3,3)-.5,kho=noise(c*1.4+t.seed*.7+9,s*1.4+y*.017,5)-.5,tang=noise(y*.12+t.seed,c*1.1+s*.7,7)-.5,bac=Math.abs(noise(y*.045+t.seed*3,c*.9-s*.5,9)-.5);
  const r=w*than*(1+.46*soc+.30*kho)+tang*Math.min(2.6,w*.15)-Math.min(3,w*.16)*smooth(.07,.0,bac);
  return r*(1-.35*smooth(t.top-Math.min(3.2,w*.16),t.top,y)*(1-t.flat+.2));
}
export const dinhTru=(t,x,z)=>t.top+(noise(x*.22,z*.22,t.seed)-.5)*.5-(t.id==='kinh'?.0:0);

// Kệ đá: phiến bầu dục dày, dùng làm bậc nghỉ, sân, đảo. y là mặt trên.
const K=(id,x,y,z,rx,rz,o={})=>({id,x,y,z,rx,rz,day:2.4,quay:0,...o});
export const KE=[
  K('dai',-74,17.4,86,8,6.4,{day:8}),
  K('cauCa',-17.5,1.25,96,2.6,2,{day:3}),
  K('thien1',2,22.6,-166,3.4,3,{day:3}),
  // đường quanh trụ khe nam: bậc đi bộ
  ...Array.from({length:15},(_,i)=>{const a=2.35-i*.4,r=24.5;return K('bac'+i,-150+Math.cos(a)*r,14.5+i*3.15,4+Math.sin(a)*r,4.6,3.3,{quay:-a+Math.PI/2,day:2.2,bac:1});}),
  K('kheG',-150,62,-38,3.6,3,{day:2,vo:1}),
  K('kinhB1',-172,79,-104,4,3.4,{day:3}),
  K('kinhB2',-170,87,-118,3.2,3,{day:3}),
  K('kinhB3',-164,96,-132,3.4,2.8,{day:3}),
  K('leo1',-152,113,-160,3.2,3,{day:2.6}),
  K('leo2',-134,124,-156,2.8,2.6,{day:2.6}),
  K('leo3',-98,142,-152,3,2.6,{day:2.6}),
  K('thacC',-26,58,-190,4.4,3.2,{day:3}),
  K('thacC2',-30,74,-196,3.4,3,{day:3}),
  K('troiA',22,206,-40,4.2,3.2,{day:3}),
  K('troiB',72,222,-46,3.8,3,{day:3}),
  K('troiC',60,236,-34,3.4,2.8,{day:3}),
];
// Cầu: hai đầu mút, nửa rộng, độ võng. Đoạn Kiều gãy làm hai.
export const CAU=[
  {id:'doanA',ax:-150,ay:60.3,az:-17,bx:-150,by:59.2,bz:-31,w:1.35,vong:.5},
  {id:'doanB',ax:-150,ay:74.3,az:-68,bx:-150,by:71.2,bz:-56,w:1.35,vong:.6},
  {id:'song',ax:-29,ay:9.4,az:2,bx:10,by:9.2,bz:6,w:1.5,vong:-1.2},
];
export function matCau(c,x,z){const dx=c.bx-c.ax,dz=c.bz-c.az,L2=dx*dx+dz*dz,t=((x-c.ax)*dx+(z-c.az)*dz)/L2;if(t<-.02||t>1.02)return null;
  const L=Math.sqrt(L2),n=((x-c.ax)*dz-(z-c.az)*dx)/L;if(Math.abs(n)>c.w)return null;return lerp(c.ay,c.by,t)-c.vong*4*t*(1-t);}

const songGan=(x,z)=>{let b=1e9,y=0,w=0;for(let i=0;i<SONG.length;i++){const p=SONG[i],d=(x-p[0])**2+(z-p[1])**2;if(d<b){b=d;y=p[2];w=p[3];}}return{d:Math.sqrt(b),y,w};};
export {songGan};
// Mặt đất tự nhiên (chưa kể trụ, kệ, cầu).
export function datNen(x,z){
  const r=Math.hypot(x,z),n=fbm(x*.012+3,z*.012+9,1,4),chi=fbm(x*.06,z*.06,2,3);
  let h=6+n*17+chi*3-smooth(-140,130,z)*7+smooth(60,170,-z)*9;
  h+=smooth(40,150,x)*7*(.6+n)+smooth(40,150,-x)*7;
  // vách bao
  const rr=r+fbm(x*.02,z*.02,21,3)*46-23,vach=smooth(BIEN-34,BIEN+18,rr);
  h+=vach*vach*(120+80*ridge(x*.011,z*.011,31,3));
  // sân bằng quanh Am và Đài
  for(const p of [AM,DAI]){const k=smooth(24,8,Math.hypot(x-p.x,z-p.z));h=lerp(h,p.y+(chi-.5)*.7,k);}
  // mép Đài dốc xuống hồ
  // lòng sông và hồ
  const s=songGan(x,z),bo=smooth(s.w+15,s.w*.62,s.d);h=lerp(h,s.y+.9+chi*1.1,smooth(s.w+34,s.w+5,s.d)*.85);h=lerp(h,s.y-1.7,bo);
  const dh=Math.hypot((x-HO.x)*.92,z-HO.z)+(chi-.5)*9,bh=smooth(HO.r+16,HO.r-7,dh);h=lerp(h,HO.y+1+chi,smooth(HO.r+40,HO.r+8,dh)*.7);h=lerp(h,HO.y-3.4,bh);
  return h;
}
// Mặt nước tại một điểm, hoặc -999.
export function matNuoc(x,z){
  const K0=TRU[6];if(Math.hypot(x-K0.x,z-K0.z)<27)return 106.42;
  const dh=Math.hypot((x-HO.x)*.92,z-HO.z);if(dh<HO.r+11)return HO.y;
  const s=songGan(x,z);return s.d<s.w+7?s.y:-999;
}
const o=16,luoi=new Map(),kh=(x,z)=>(Math.floor(x/o)+512)*1024+Math.floor(z/o)+512;
const them=(kind,obj,x,z,r)=>{for(let i=Math.floor((x-r)/o);i<=Math.floor((x+r)/o);i++)for(let j=Math.floor((z-r)/o);j<=Math.floor((z+r)/o);j++){const k=(i+512)*1024+j+512;if(!luoi.has(k))luoi.set(k,[]);luoi.get(k).push([kind,obj]);}};
for(const t of TRU)them(0,t,t.x,t.z,t.r*1.75);for(const k of KE)them(1,k,k.x,k.z,Math.max(k.rx,k.rz)*1.25);
for(const c of CAU)them(2,c,(c.ax+c.bx)/2,(c.az+c.bz)/2,Math.hypot(c.ax-c.bx,c.az-c.bz)/2+2);
const RONG=[];const gan=(x,z)=>luoi.get(kh(x,z))||RONG;
export function trongKe(k,x,z,them=0){const dx=x-k.x,dz=z-k.z,c=Math.cos(k.quay),s=Math.sin(k.quay),u=(dx*c+dz*s)/(k.rx+them),v=(-dx*s+dz*c)/(k.rz+them),a=Math.atan2(v,u);return Math.hypot(u,v)-(1+.13*(noise(Math.cos(a)*1.6+k.x,Math.sin(a)*1.6+k.z,11)-.5)*2);}
// Bề mặt đứng được cao nhất không vượt quá y+buoc. Trả {y,loai,obj}.
const kq={y:0,loai:'dat',obj:null};
export function mat(x,y,z,buoc=.55){
  let h=datNen(x,z),loai='dat',obj=null;const lim=y+buoc;
  for(const [k,s] of gan(x,z)){
    if(k===0){const d=Math.hypot(x-s.x,z-s.z);if(d<s.r*1.7&&s.top<=lim&&s.top>h&&d<banKinh(s,s.top,Math.atan2(z-s.z,x-s.x))){h=san(s,x,z);loai='tru';obj=s;}}
    else if(k===1){if(s.y<=lim&&s.y>h&&trongKe(s,x,z)<0){h=s.y;loai='ke';obj=s;}}
    else{const m=matCau(s,x,z);if(m!==null&&m<=lim&&m>h){h=m;loai='cau';obj=s;}}
  }
  kq.y=h;kq.loai=loai;kq.obj=obj;return kq;
}
// Mặt đỉnh trụ; đỉnh Kính Đầm lõm thành đầm nước cạn.
export function san(t,x,z){let y=t.top+(noise(x*.22,z*.22,t.seed)-.5)*.5;if(t.id==='kinh'){const d=Math.hypot(x-t.x,z-t.z);y=lerp(t.top-.05,t.top+.9+noise(x*.2,z*.2,4)*.8,smooth(24,32,d));}return y;}
// Đẩy thân người (trụ tròn bán kính r, chân y, cao cao) ra khỏi vật rắn. Trả pháp tuyến ngang nếu chạm vách.
export function dayRa(p,r=.34,cao=1.6,buoc=.5){
  let nx=0,nz=0,cham=null;
  for(const [k,s] of gan(p.x,p.z)){
    if(k===0){const dx=p.x-s.x,dz=p.z-s.z,d=Math.hypot(dx,dz)||1e-4;if(p.y+buoc<s.top&&d<s.r*1.75){const a=Math.atan2(dz,dx),R=Math.max(banKinh(s,p.y+.2,a),banKinh(s,Math.min(s.top,p.y+cao*.6),a))+r;if(d<R){nx=dx/d;nz=dz/d;p.x=s.x+nx*R;p.z=s.z+nz*R;cham=s;}}}
    else if(k===1){if(p.y+buoc<s.y&&p.y+cao>s.y-s.day){const v=trongKe(s,p.x,p.z,r);if(v<0){const dx=p.x-s.x,dz=p.z-s.z,d=Math.hypot(dx,dz)||1e-4;
      if(p.y<s.y-s.day*.55&&p.y+cao<s.y-s.day*.4){p.tran=s.y-s.day-cao;}else{const e=-v*Math.min(s.rx,s.rz);p.x+=dx/d*e;p.z+=dz/d*e;nx=dx/d;nz=dz/d;cham=s;}}}}
  }
  // vách đất quá dốc coi như tường
  const g=datNen(p.x,p.z);if(g>p.y+buoc){const e=.6,gx=datNen(p.x+e,p.z)-datNen(p.x-e,p.z),gz=datNen(p.x,p.z+e)-datNen(p.x,p.z-e),m=Math.hypot(gx,gz)||1;const sl=m/(2*e);if(sl>1.15){const b=Math.min(.6,(g-p.y)/sl);p.x-=gx/m*b;p.z-=gz/m*b;nx=-gx/m;nz=-gz/m;cham=cham||{id:'vach'};}}
  return cham?{nx,nz,obj:cham}:null;
}
export function phapTuyen(x,z,e=.7){const gx=datNen(x+e,z)-datNen(x-e,z),gz=datNen(x,z+e)-datNen(x,z-e),l=Math.hypot(gx,2*e,gz);return{x:-gx/l,y:2*e/l,z:-gz/l};}
