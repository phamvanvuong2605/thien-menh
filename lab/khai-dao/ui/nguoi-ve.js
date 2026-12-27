// Người chơi và các hiệu ứng thế kiếm. Khung tranh chọn theo trạng thái; phần thiếu bù bằng nghiêng, kéo giãn và bóng.
import {kep,muot,tron} from '../game/toan.js';
import {Y} from '../game/y-the.js';
import {O} from './hat.js';
import {veKiemCam} from './rong-ve.js';
const NHE=[['n1a','n1a','n1b','n1c'],['n2a','n2a','n2b','n2c'],['n3a','n3a','n3b','n3c']],TRONG=['t0','t0','t1','t2'];
const mauY=y=>y?Y[y].mau:[.90,.97,1];
// Nhịp chạy theo quãng đường, không theo thời gian: bàn chân chạm đất phía trước thân 13 đơn vị rồi lùi đúng bằng quãng thân đi tới,
// đạp đất ở −35, sau đó cả người rời đất cho tới bước kế. Mỗi bước tám thế, hai bước một vòng.
const CHAM=[4,10,17,24,33,43,53]; // quãng đã đi kể từ lúc chạm đất, tới đó thì sang thế kế
export const daiBuoc=v=>kep(50+v*.18,58,118);
export function nhipChay(h,v,dt){const L=daiBuoc(v),truoc=h.phaChay||0;h.phaChay=truoc+v*dt/L;h.vuaCham=Math.floor(h.phaChay)!==Math.floor(truoc);return h.phaChay;}
function dangChay(h,v){
  const L=daiBuoc(v),p=h.phaChay||0,b=(Math.floor(p)%2+2)%2,s=(p-Math.floor(p))*L;let i=CHAM.findIndex(q=>s<q);
  if(i>=0)return {k:'chay'+(b*8+i)};
  const u=(s-53)/Math.max(1,L-53),cao=4*u*(1-u)*(3+3.5*kep((L-60)/50));return u<.62?{k:'chay'+(b*8+7),dy:-cao}:{k:'chay'+((1-b)*8),dy:-cao,xoay:-.03};
}
// Trả về {k: tên khung, xoay, dx, dy, dan}
export function khungNguoi(h,t,S){
  const v=Math.abs(h.vx);
  switch(h.tt){
    case 'nga':return {k:h.tg<.28?'choang':h.tg<.62?'nga0':h.tg<.95?'nga1':'nga2'};
    case 'quy':return {k:'quy',xoay:.015*Math.sin(t*23)};
    case 'choang':return {k:'choang'};
    case 'toa':return {k:'toa'};
    case 'bam':{const q=h.bam?h.bam.t/.3:1;return {k:q<.55?'n2c':'quy',dy:q<.55?-26:0,xoay:q<.55?-.35:0};}
    case 'lao':return {k:'lao',xoay:h.lao?-Math.atan2(h.lao.dy,Math.abs(h.lao.dx)||.01)*.7:0};
    case 'danh':{const d=h.don;if(!d)break;if(h.tran)return {k:'n3b',xoay:.42,dy:10};const b=d.b,g=h.tg,q=g<b.mo*.55?0:g<b.mo-.03?1:g<b.mo+b.ra+.05?2:3;if(d.loai==='trong'&&q<2){const u=kep(g/(b.mo-.03)),len=muot(0,.38,u),dan=muot(.38,.9,u),bat=muot(.9,1,u);return {k:u<.40?'n3a':'t0',xoay:-.05*len-.15*dan+.22*bat,dx:-4*len-13*dan+16*bat,dan:1+.03*len*(1-dan)-.09*dan+.05*bat,dy:0,rung:u>.6?(u-.6)*1.8:0};}
      return {k:(d.loai==='nhe'?NHE[d.cap]:TRONG)[q],dx:(q===2?(d.loai==='trong'?18:9):q===3?6:-6*kep(g/b.mo)),xoay:q===2&&d.loai==='trong'?.07:0,dan:1};}
    case 'thu':return {k:h.sapDo>0?'do':'thu'};
    case 'rut':return {k:'quy'};case 'giu-kiem':return {k:'troi'};
    case 'luot':return {k:'lao',xoay:-.30+kep(-h.vy/600,-.35,.35)+.05*Math.sin(t*2.6),dy:16};
    case 'ngu':return {k:v>60||Math.abs(h.vy)>60?'khi':'dung',xoay:kep(v/2600,0,.22)};
  }
  if(!h.dat){ // bật: đạp thẳng chân sau; tới đỉnh: hai chân co; rơi: chân trước dò đất; rơi lâu: dang tay
    if(h.vach)return {k:'n2c',xoay:-.25,dx:4,lat:true};
    if(!S.roiDai&&Math.abs(h.vx)<70&&h.vy<-60&&h.vy>-1000)return {k:'dung',xoay:.03*Math.sin(t*7),dan:1.05,dy:2}; // nhảy tại chỗ thì buông người rơi thẳng, không rơi trong dáng chạy
    if(h.vy>330)return {k:'chay6',xoay:-.16,dy:3,dan:1.03};if(h.vy>-60)return {k:'chay7',xoay:-.05+.0002*h.vy,dy:2};
    return h.vy<-1000?{k:'troi',dy:2}:{k:'chay0',xoay:.04+.06*muot(-500,-1000,h.vy),dy:3,dan:1.02+.02*muot(-500,-1000,h.vy)};}
  if(h.nhun>0&&h.tt!=='danh'){const q=h.nhun/.17;if(h.nhunNang)return {k:'quy',dan:.98-.06*Math.sin(Math.PI*q)};if(v<40)return {k:'dung',dan:1-.11*Math.sin(Math.PI*q)};if(v<140)return {k:'nhun',dan:1-.07*q};}
  if(v>40&&h.tt==='chay')return dangChay(h,v);
  if(h.thuLa)return {k:'thu'};
  return {k:'dung',tho:true};
}
export function veNguoi(S,w,phan){
  const {b,T,cam,KHUNG}=S,h=w.h,n=cam.k,t=S.t,dt=S.dt||0;
  if(!phan){h.vuaCham=false;if(h.dat&&(h.tt==='chay'||h.tt==='dung')){if(Math.abs(h.vx)>40)nhipChay(h,Math.abs(h.vx),dt);else h.phaChay=0;}
    if(h.dat&&h.troiTruoc>0){if(h.vyRoi<-160){h.nhun=.17;h.nhunNang=h.vyRoi<-1050;}h.phaChay=0;}h.nhun=Math.max(0,(h.nhun||0)-dt);h.troiTruoc=h.dat?0:(h.troiTruoc||0)+dt;h.vyRoi=h.dat?0:h.vy;}
  h.sapDo=Math.max(0,(S.doLuc??-9)+.18-w.t);
  const f=khungNguoi(h,t,S),k=KHUNG.nguoi[f.k],lat=(h.mat<0)!==!!f.lat,L=lat?-1:1,s=k[6]*n,sang=S.sac.tr||0,mau=S.sac.anh.map((v,i)=>Math.min(1.12-.34*sang,v*[1.34,1.27,1.22][i])*(w.canh===0?[.94,.92,.88][i]:w.canh>=2?[1.06,1.08,1.08][i]:1));
  const x=cam.X(h.x)+((f.dx||0)*L+(f.rung?Math.sin(t*80)*f.rung:0))*n,y=cam.Y(h.y)-(f.dy||0)*n,nhay=h.mienDon>0&&h.tt!=='nga'&&w.t*18%2<.7&&S.trungLuc>w.t-.8?.35:0;
  // bóng dưới chân
  if(!phan){const g=w.dh.san(h.x,h.y,4,340,false);if(g){const q=1-kep((h.y-g.y)/340);b.khung(T.hat,[...O.cham,64,64],cam.X(h.x),cam.Y(g.y)+4*n,(h.tt==='toa'?.92:.66)*n*(.5+.5*q),{mau:[0,.02,.03],mo:.48*q,dan:.20});}}
  // tàn ảnh khi lướt
  if(h.lao&&!phan){const c=mauY(h.lao.y);for(let i=1;i<4;i++)b.khung(T.nguoi,k,x-h.lao.dx*i*26*n,y+h.lao.dy*i*26*n,s,{lat,xoay:(f.xoay||0)*L,mau:c,mo:.24-.06*i,chop:.7});}
  if(h.neo&&!phan){const m=Y.anh.mau,q=.45+.2*Math.sin(t*7);b.khung(T.nguoi,KHUNG.nguoi.dung,cam.X(h.neo.x),cam.Y(h.neo.y),KHUNG.nguoi.dung[6]*n,{lat,mau:m,mo:q,chop:.55});}
  // nón lá đeo sau lưng: còn cho tới ngày gió lấy mất
  if(h.non&&!['nga','toa','bam'].includes(h.tt)){const c=KHUNG.cau.non,g=h.tt==='quy'?[-20,44]:h.tt==='chay'?[-10,62]:[-9,64];b.khung(T.cau,c,x+g[0]*L*n,y-g[1]*n,c[6]*n*.60,{xoay:(-1.32+.03*Math.sin(t*2))*L,mau:mau.map(v=>v*.72),vien:.25});}
  // khí quanh thân nằm sau lưng người: người ngoài nhìn thấy cảnh giới qua ánh sáng, không qua con số
  if(w.canh>=1&&!phan){const q=(.05+.045*w.canh)*(h.khi/h.khiMax);b.khung(T.hat,[...O.cham,64,64],x,y-50*n,1.5*n,{mau:[.72,.95,.92],mo:q*(1-.6*sang)*(.85+.15*Math.sin(t*2.2)),cong:1});}
  if(w.nhip&&!phan){const p=w.nhip,c=p.hop?[.70,1,.92]:[1,.70,.52];b.khung(T.hat,[...O.cham,64,64],x,y-50*n,(.9+p.hoa*2.2)*n,{mau:c,mo:.12+.36*p.hoa,cong:1});}
  // trên nền trời sáng, một vệt mây sẫm mỏng sau lưng tách người khỏi cảnh
  if(sang>.4&&!phan)b.khung(T.hat,[...O.cham,64,64],x,y-50*n,1.7*n,{mau:[.13,.22,.27],mo:.50*muot(.4,.9,sang)});
  const tho=f.tho?1+.008*Math.sin(t*1.7):1;
  const non=h.non&&h.tt==='toa';
  b.khung(T.nguoi,k,x,y,s,{lat,xoay:(f.xoay||0)*L,mau,vien:.42,chop:nhay+(S.nguoiChop||0),dan:tho*(f.dan||1),nga:f.tho||h.tt==='toa'?S.gioX*.01*n:0});
  if(non){const c=KHUNG.cau.non;b.khung(T.cau,c,x-24*L*n,y-6*n,c[6]*n*.8,{mau,vien:.5});}
  if(w.nhip&&!phan){const p=w.nhip,d=p.mau[p.i%p.mau.length],u=p.t/d,hit=p.i%2===0,r=hit?tron(1.5,.52,muot(0,1,u)):tron(.52,1.5,muot(0,1,u)),c=p.hop?[.70,1,.92]:[1,.70,.52];b.khung(T.hat,[...O.vong,128,128],x,y-44*n,r*n,{mau:c,mo:.34+.34*p.hoa,cong:1});b.khung(T.hat,[...O.vong,128,128],x,y-44*n,.52*n,{mau:c,mo:.10,cong:1});}
  if(h.dong==='nghenh'||h.tt==='luot'){}
  if(h.ta&&!phan)for(let i=0;i<h.ta;i++){const a=t*3+i*2.1;b.khung(T.hat,[...O.cham,64,64],x+Math.cos(a)*36*n,y-(56+Math.sin(a)*14)*n,.16*n,{mau:Y.thuy.mau,mo:.9,cong:1});}
  if(h.vung&&!phan){b.khung(T.hat,[...O.vong,128,128],x,y-46*n,.58*n,{mau:Y.son.mau,mo:.45+.15*Math.sin(t*9),cong:1});}
  if(h.tt==='ngu'&&!phan){const g=(lat?Math.PI:0)-Math.atan2(h.vy,Math.max(200,Math.abs(h.vx)))*(lat?-1:1)*.5;b.xa();const dx=Math.cos(g),dy=Math.sin(g);veKiemCam(b,S.R,cam,x+dx*84*n,y+dy*84*n+2*n,g+Math.PI,1.95,mau.map(v=>v*1.1),0,1);b.khung(T.hat,[...O.vet,128,32],x-dx*120*n,y-dy*120*n+4*n,1.2*n,{xoay:g,mau:[.7,.95,1],mo:.55,cong:1,dan:.5});}
}
export function veVat(S,w,truoc){
  const {b,T,cam,KHUNG}=S,n=cam.k,t=S.t;
  if(!truoc){for(const v of w.vat)if(v.loai==='moi'){const k=KHUNG.nguoi.thu;b.khung(T.nguoi,k,cam.X(v.x),cam.Y(v.y),k[6]*n,{lat:v.mat<0,mau:Y.anh.mau,mo:.62*Math.min(1,(v.song-v.t)*3),chop:.42});}return;}
  for(const v of w.vat){
    const x=cam.X(v.x),y=cam.Y(v.y),q=1-kep(v.t/v.song);
    if(v.loai==='song'){for(let i=0;i<3;i++)b.khung(T.hat,[...O.chem,192,250],x-i*20*v.mat*n,y-4*n,(.34-.06*i)*n,{lat:v.mat<0,xoay:-.5*v.mat,mau:Y.thuy.mau,mo:(.9-.26*i)*q**.4,cong:.6});if(S.hat.r()<.6)S.hat.them({loai:'giot',x:v.x,y:v.y+30,co:5+S.hat.r()*5,song:.5,vx:v.vx*.5,vy:120+S.hat.r()*160,g:900,mau:[.8,.97,1],mo:.9});}
    else if(v.loai==='nhan')b.khung(T.hat,[...O.chem,192,192],x,y,.36*n,{lat:v.mat<0,mau:Y.phong.mau,mo:.8*q**.5,cong:.7});
    else if(v.loai==='cot-nuoc'){const g=Math.min(1,v.t/.12),h=290*g;b.tu(T.hat,896,0,1024,250,x-56*n,y-h*n,x+56*n,y-h*n,x+44*n,y+6*n,x-44*n,y+6*n,[.45,.85,.92,.0],[.45,.85,.92,.0],.6);b.khung(T.hat,[...O.cot,64,250],x,y,1.0*n,{mau:Y.thuy.mau,mo:.75*q,cong:.5,dan:h/250});if(v.t<.3)for(let i=0;i<3;i++)S.hat.them({loai:'giot',x:v.x+(S.hat.r()-.5)*90,y:v.y+S.hat.r()*h,co:5+S.hat.r()*8,song:.7,vx:(S.hat.r()-.5)*260,vy:320+S.hat.r()*280,g:1100,mau:[.85,.98,1],mo:.95});}
    else if(v.loai==='xoay'){for(let i=0;i<9;i++){const u=(i/9+t*.9)%1,a=t*9+i*1.9,r=(26+54*u);b.khung(T.hat,[...O.vet,128,32],x+Math.cos(a)*r*n,y-(10+300*u)*n,(.55+.5*u)*n,{xoay:Math.sin(a)*.10,mau:Y.phong.mau,mo:.55*Math.sin(Math.PI*u)*Math.min(1,q*4),cong:.6,dan:.6});}}
    else if(v.loai==='chan'){b.khung(T.hat,[...O.vong,128,128],x,y-4*n,v.r/106*(1-q*.75)*n*1.25,{mau:Y.son.mau,mo:.85*q,cong:.7,dan:.30});}
    else if(v.loai==='tan'){const k=KHUNG.nguoi[v.t<v.cho?'n1a':'n1b'],m=v.t<v.cho?.40*muot(0,.12,v.t):.7*q;b.khung(T.nguoi,k,cam.X(v.x),cam.Y(v.y),k[6]*n,{lat:v.mat<0,mau:Y.anh.mau,mo:m,chop:.5});}
  }
}
// Vệt kiếm gọi từ sự kiện
export function vetKiem(S,e){
  const c=mauY(e.yt),m=e.mat,o={0:{x:12,y:58,xoay:.12,co:150,dan:.86},1:{x:44,y:54,xoay:0,co:160,dam:true},2:{x:12,y:62,xoay:.55,co:166,dan:1},3:{x:2,y:78,xoay:.2,co:168,dan:.92}}[e.cap];
  S.bayT.push({t:0,song:e.cap===3?.30:.20,x:e.x+o.x*m,y:e.y+o.y,m,c,...{xoay:o.xoay,co:o.co,dan:o.dan||1,dam:o.dam},trung:e.trung});
}
export function veVetKiem(S,dt){
  const {b,T,cam}=S,n=cam.k;for(const v of S.bayT){v.t+=dt;const q=kep(v.t/v.song),mo=(1-q)**1.2,cell=v.dam?O.chemd:O.chem,s=v.co/cell[2]*n*(1+.10*q);b.khung(T.hat,[...cell,v.dam?120:192,cell[3]/2],cam.X(v.x),cam.Y(v.y),s,{lat:v.m<0,xoay:(v.xoay+.5*q)*v.m*(v.dam?0:1),mau:v.c,mo:mo*.95,cong:.65,dan:v.dan});b.khung(T.hat,[...cell,v.dam?120:192,cell[3]/2],cam.X(v.x),cam.Y(v.y),s*.93,{lat:v.m<0,xoay:(v.xoay+.4*q)*v.m*(v.dam?0:1),mau:[1,1,1],mo:mo*.6,cong:1,dan:v.dan*.98});
    // hơi kiếm lấp từ lưỡi ra tới mép vòng, để vệt sáng dính vào thanh kiếm chứ không trôi riêng
    for(let i=1;i<6;i++)b.khung(T.hat,[...cell,v.dam?120:192,cell[3]/2],cam.X(v.x-i*2*v.m),cam.Y(v.y-i*3),s*(1-.12*i),{lat:v.m<0,xoay:(v.xoay+(.5-.10*i)*q-.05*i)*v.m*(v.dam?0:1),mau:v.c,mo:mo*(.52-.07*i),cong:.8,dan:v.dan*(1-.02*i)});}
  S.bayT=S.bayT.filter(v=>v.t<v.song);
}
