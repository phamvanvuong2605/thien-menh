// GP01 · Luồng C — TÀI SẢN THỬ (không phải tranh Thạch Tam chính thức).
// Sinh từng lớp bộ phận bằng mã, có nét cọ, vân vải, gân tay... để kiểm tra kết xuất, ánh sáng và hiệu năng
// trên đường đi của tranh thật (ảnh bitmap gắn xương), thay vì khối vector của Lab 07.
// Mỗi lớp có 4 biến thể để so sánh cách "vẽ sẵn ánh sáng":
//   bakedX    — sáng trên-trái vẽ khi lớp DUỖI THEO TRỤC X (đúng chữ PRODUCTION_PACK mục 2, quy tắc 1–2)
//   bakedRest — sáng trên-trái vẽ ĐÚNG ở tư thế nghỉ của bộ phận (theo model sheet)
//   form      — chỉ vẽ khối đối xứng (tối hai mép, không có hướng sáng) → động cơ thêm hướng sáng lúc chạy
//   albedo    — màu gốc + chi tiết, không sáng tối; đi cùng normal map cho chiếu sáng từng điểm ảnh (WebGL)
import {BUILDS} from '../../../gr02-vertical-slice/labs/shared/tt3.js';
import {fbm2,rng} from '../../../gr02-vertical-slice/labs/shared/noise.js';
import {ORDER} from './bones.js';

const hex=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));
const M={skin:hex('#8a5f45'),cloth:hex('#5b4a3a'),pants:hex('#3f3a33'),sash:hex('#6b2f28'),steel:hex('#6f7a7c'),wood:hex('#6a4a30'),turban:hex('#4a3a2d'),dark:hex('#1d1410')};
export const VARIANTS=['bakedX','bakedRest','form','albedo'];
const clamp=(v,a=0,b=1)=>v<a?a:v>b?b:v;

// Hình học từng bộ phận (đơn vị thế giới). Capsule: đoạn [0,len] trên trục x, bán kính w; pivot ở (0,0) cục bộ.
function specs(B){const aw=B.armW,lw=B.legW;
  const cap=(len,w,mat,extra={})=>({kind:'cap',len,w,mat,...extra});
  return {
    thigh_f:cap(B.thigh,lw[0]*.95,'pants',{far:1}),shin_f:cap(B.shin,lw[1]*.78,'skin',{far:1,cuff:.0}),foot_f:{kind:'foot',len:B.foot,w:3.4,mat:'skin',far:1},
    upperArm_f:cap(B.upper,aw[0]*.92,'cloth',{far:1}),foreArm_f:cap(B.fore,aw[1]*.8,'skin',{far:1,veins:1}),chisel:cap(30,2.2,'steel',{far:0}),hand_f:cap(B.hand*1.5,B.hand*.62,'skin',{far:1,fingers:1}),
    spine1:cap(B.spine1,B.hipW+B.belly*.5,'cloth',{folds:1}),spine2:cap(B.spine2,B.chestD*.85,'cloth',{folds:1}),sash:{kind:'sash',len:7,w:B.hipW+B.belly*.5+1.2,mat:'sash'},
    thigh_n:cap(B.thigh,lw[0],'pants'),shin_n:cap(B.shin,lw[1]*.8,'skin',{cuff:1}),foot_n:{kind:'foot',len:B.foot,w:3.6,mat:'skin'},
    neck:cap(B.neck+4,7,'skin'),head:{kind:'head',r:B.head*1.12,mat:'skin'},
    upperArm_n:cap(B.upper,aw[0],'cloth'),foreArm_n:cap(B.fore,aw[1]*.85,'skin',{veins:1}),hammer:{kind:'hammer',mat:'wood'},hand_n:cap(B.hand*1.5,B.hand*.66,'skin',{fingers:1})};
}
// Vùng bao (cục bộ) của mỗi bộ phận.
function bounds(s){if(s.kind==='cap')return {x0:-s.w,y0:-s.w,x1:s.len+s.w,y1:s.w};
  if(s.kind==='foot')return {x0:-s.len*.45-3,y0:-1,x1:s.len*.6+3,y1:9};
  if(s.kind==='sash')return {x0:-1,y0:-s.w,x1:s.len+1,y1:s.w};
  if(s.kind==='head')return {x0:-s.r*1.3,y0:-s.r*1.35,x1:s.r*1.35,y1:s.r*1.15};
  return {x0:-6,y0:-12,x1:29,y1:12};}
// Mẫu một điểm: trả về null nếu ngoài hình, hoặc {n:{x,y} pháp tuyến cục bộ, mat, k (độ đậm chi tiết −1..1)}
function sample(s,x,y,seed){
  if(s.kind==='cap'||s.kind==='sash'){const qx=clamp(x,0,s.len),dx=x-qx,dy=y,d=Math.hypot(dx,dy);if(d>s.w)return null;
    let mat=s.mat,k=0;const u=x/s.len,v=y/s.w;
    if(s.cuff&&u<.14)mat='pants',k-=.2;                                  // ống quần xắn ở đầu ống chân
    if(s.veins){const vv=Math.sin(u*9+Math.sin(u*23)*.6)*.5;if(Math.abs(v-vv*.5)<.06&&u>.2&&u<.9)k-=.35;}   // gân tay
    if(s.folds){const f=Math.sin(u*14+v*5+fbm2(u*3,v*3,seed)*4);if(f>.86)k-=.45;}                         // nếp vải
    if(s.fingers&&u>.45){if(Math.abs(Math.sin((v+1)*Math.PI*2))<.12)k-=.4;}                                // khe ngón
    return {n:{x:dx/s.w,y:dy/s.w},mat,k};}
  if(s.kind==='foot'){const h=y<3?(x+s.len*.45)/(s.len*1.05):1;const top=7-7*clamp(h)*.7;if(y<top-6||y>8.5||x<-s.len*.45||x>s.len*.6)return null;
    return {n:{x:0,y:clamp((y-(top+1.5))/6,-1,1)*.9},mat:'skin',k:y>7?-.6:0};}
  if(s.kind==='head'){const r=s.r,d=Math.hypot(x,y);let face=x>r*.3&&y>-r*.4&&y<r*.95&&x<r*1.25-Math.max(0,y-r*.1)*.4;if(d>r&&!face)return null;
    const n={x:clamp(x/r,-1,1)*.9,y:clamp(y/r,-1,1)*.9};let mat='skin',k=0;
    if(y<-r*.35+Math.max(0,x)*.12||(x<-r*.85&&y<0))mat='turban',k=Math.sin(x*1.3+y*.5)*.15;       // khăn quấn + nút gáy
    if(Math.hypot((x-r*.66)/.12,(y+r*.12)/.08)<r)mat='dark';                                          // mắt nheo
    if(y>-r*.36&&y<-r*.26&&x>r*.4&&x<r*.82)k-=.7;                                                       // mày rậm
    if(Math.hypot(x-r*.45,(y-r*.68)*1.6)<r*.45)k-=.28;                                                 // râu lún phún
    return {n,mat,k};}
  // búa: cán gỗ + đầu thép vuông góc
  if(y>=-2.4&&y<=2.4&&x>=-5&&x<=18){return {n:{x:0,y:y/2.4},mat:'wood',k:Math.sin(x*1.7)*.1};}
  if(x>=17&&x<=28&&y>=-11&&y<=11){const ex=Math.min(x-17,28-x),ey=Math.min(y+11,11-y),b=Math.min(ex,ey);const n=b<1.6?{x:ex<ey?(x<22.5?-1:1)*.8:0,y:ey<=ex?(y<0?-1:1)*.8:0}:{x:0,y:0};return {n,mat:'steel',k:0};}
  return null;
}

// Tạo bộ lớp. scale: điểm ảnh trên một đơn vị thế giới (4 = xuất ở 4× như PRODUCTION_PACK). rest: {id: góc nghỉ}.
// worldLight: hướng TỚI nguồn sáng cố định khi "vẽ tay" (trên-trái 35° so với phương đứng).
export function makeTestParts({build='A',scale=4,rest={},seed=7,mk}={}){
  mk=mk||((w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c;});
  const B=BUILDS[build],SP=specs(B),R=rng(seed);const L35={x:-Math.sin(35*Math.PI/180),y:-Math.cos(35*Math.PI/180)};
  const parts={};
  for(const id of ORDER){const s=SP[id],bb=bounds(s),W=Math.ceil((bb.x1-bb.x0)*scale)+2,H=Math.ceil((bb.y1-bb.y0)*scale)+2;
    const out=Object.fromEntries([...VARIANTS,'normal'].map(v=>[v,mk(W,H)]));const imgs=Object.fromEntries(Object.entries(out).map(([k,c])=>[k,c.getContext('2d').createImageData(W,H)]));
    const ra=rest[id]??0;const Lr={x:L35.x*Math.cos(-ra)-L35.y*Math.sin(-ra),y:L35.x*Math.sin(-ra)+L35.y*Math.cos(-ra)}; // sáng thế giới quay về khung cục bộ của tư thế nghỉ
    const sd=seed+id.length*31+id.charCodeAt(0);
    for(let py=0;py<H;py++)for(let px=0;px<W;px++){
      // lấy mẫu 2×2 để mép mịn (khử răng cưa) — mép xấu là nguồn "khe" khi xoay
      let cov=0,acc=null;for(const [ox,oy] of [[.25,.25],[.75,.25],[.25,.75],[.75,.75]]){const lx=bb.x0+(px+ox-1)/scale,ly=bb.y0+(py+oy-1)/scale;const q=sample(s,lx,ly,sd);if(q){cov++;if(!acc)acc={...q,lx,ly};}}
      if(!cov)continue;const q=acc,i=(py*W+px)*4,a=cov/4*255;
      // màu gốc + nét cọ chạy dọc bộ phận (kết cấu hội họa) + chi tiết
      const stroke=(fbm2(q.lx*.35,q.ly*1.6,sd,4)-.5)*.32+(fbm2(q.lx*2.2,q.ly*2.2,sd+5,3)-.5)*.14;
      const base=M[q.mat].map(c=>c*(1+stroke+q.k*.5)*(s.far?.82:1));
      const n=q.n,nz=Math.sqrt(Math.max(0,1-n.x*n.x-n.y*n.y));
      const lam=L=>{const ll=Math.hypot(L.x,L.y,.55);return Math.max(0,(n.x*L.x+n.y*L.y+nz*.55)/ll);};
      const put=(v,c)=>{const d=imgs[v].data;d[i]=clamp(c[0],0,255);d[i+1]=clamp(c[1],0,255);d[i+2]=clamp(c[2],0,255);d[i+3]=a;};
      put('albedo',base);
      put('form',base.map(c=>c*(.62+.5*Math.pow(nz,.7))));
      put('bakedX',base.map(c=>c*(.42+.85*lam(L35))));
      put('bakedRest',base.map(c=>c*(.42+.85*lam(Lr))));
      put('normal',[(n.x*.5+.5)*255,(n.y*.5+.5)*255,nz*255]);
      void R;}
    for(const v in out)out[v].getContext('2d').putImageData(imgs[v],0,0);
    parts[id]={id,canvas:out,W,H,pivot:{x:-bb.x0*scale+1,y:-bb.y0*scale+1},scale,rest:ra,far:!!s.far,len:s.len||0,r:s.w||s.r||4};}
  return parts;
}
