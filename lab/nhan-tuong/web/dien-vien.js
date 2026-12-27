// Diễn viên: cùng một người, nhiều bức tranh. Đi đứng dùng tranh đứng, chạy dùng tranh chạy; đổi tranh đúng nhịp chân, tan vào nhau thật ngắn.
import {PX,muot,taiTranh} from './khop2d.js';
import {taiHinh} from './hinh.js';
import {NguoiTranh} from './tranh.js';
import {NguoiChay} from './chay.js';
import {NguoiThe,MOC_THE} from './the.js';
import {NguoiNgoi} from './ngoi.js';
export const THANH_Y={xuong:'truc',tranh:{di:'thanh-y',ngoi:'thanh-y-ngoi'}};
const TAN=.11,url=f=>new URL(f,import.meta.url).href;
// h: một dòng trong bảng HINH, {xuong, tranh:{di, chay, ...}}. Trả bộ xương kèm các bức tranh.
export async function napDienVien(h){const k=Object.keys(h.tranh),[x,...t]=await Promise.all([taiHinh(url('../du-lieu/'+h.xuong)),...k.map(i=>taiTranh(url('../tranh/'+h.tranh[i])))]);x.tranh=Object.fromEntries(k.map((i,j)=>[i,t[j]]));return x;}
// Clip của xương ẩn giữ nguyên, riêng đánh, né, trúng đòn theo mốc thời gian của bộ thế vẽ tay.
export const clipTranh=(h,co)=>co.the?{...h.j.clip,...Object.fromEntries(Object.entries(MOC_THE).map(([k,v])=>[k,{...h.j.clip[k],...v}]))}:h.j.clip;
export class DienVien{
  constructor(kho,xuong,sai){this.di=new NguoiTranh(kho.di,xuong);this.chay=kho.chay?new NguoiChay(kho.chay):null;this.the=kho.the?new NguoiThe(kho.the):null;this.ngoi=kho.ngoi?new NguoiNgoi(kho.ngoi):null;this.nay=this.di;this.cu=null;this.u=1;this.L=sai*64/PX;this.traLau=this.roi=this.ha=this.tHa=0;}
  // Hạ người từ thế đứng xuống chỗ ngồi: thân trên đi thẳng xuống, tà áo dồn lại và xòe ra trên đất, để đầu của hai bức tranh trùng nhau lúc đổi tranh.
  haNguoi(dt,n){if(!this.ngoi)return;n.ngoiRieng=true;this.tHa=Math.max(0,Math.min(1,this.tHa+(n.ngoi&&n.v<.4&&!n.viec&&n.quay==null?dt/.62:-dt/.42)));const u=this.ha=muot(0,1,this.tHa);if(u<=0||![this.cu,this.nay].includes(this.di))return;
    const g=this.di,C=g.t.j.canh[g.canh],yg=C.goc[1],yh=C.khop.hong[1]+18,xc=C.goc[0],k=1-u*.85,dx=16*u;for(const l of g.lop[g.canh])for(let i=0;i<l.n;i++){const x=l.P[i*2],y=l.P[i*2+1],q=(yg-y)/(yg-yh),w=q>=1?0:q<=0?1:1-q*q*(3-2*q);l.P[i*2+1]=q>=1?y+(yg-yh)*(1-k):yg-(yg-y)*k;l.P[i*2]=x+dx*(1-w)+(x-xc)*u*.42*w;}}
  get guong(){return this.nay.guong;}get canh(){return this.nay.canh;}
  doi(k){if(k===this.nay)return;this.cu=this.nay;this.nay=k;this.u=k===this.the?1:0;k.moi?.();k.guong=this.cu.guong;if(k!==this.the)k.canh=Math.min(this.cu===this.the?0:this.cu.canh,1);}
  chon(n,dt){const w=n.viec?.ten,T=this.the;if(this.ngoi&&!w&&n.v<.4&&n.ngoi&&(this.nay===this.ngoi||this.ha>=.95))return this.ngoi;
    if(T&&(w==='kiem'||w==='ne'||w==='trung')){if(w!=='kiem')n.giu=Math.max(n.giu,1.3);this.traLau=.62;this.roi=.15;return T;}
    if(T&&this.nay===T&&n.v<.5&&!w){if(n.giu>0)return T;this.traLau-=dt;if(this.traLau>0)return T;}
    if(T&&this.nay===T&&!w&&this.roi>0&&n.v>=.5){this.roi-=dt;return T;} // đang ở thế thấp mà bước đi: đứng dậy rồi mới đổi tranh
    return this.chay&&!w&&n.wChay>=(this.nay===this.chay?.40:.55)?this.chay:this.di;}
  buoc(n,dt,o){
    this.doi(this.chon(n,dt));this.u=Math.min(1,this.u+dt/(this.nay===this.the?.075:this.nay===this.ngoi?.26:this.cu===this.ngoi?.16:TAN));if(this.u>=1)this.cu=null;const w=n.viec?.ten,k=muot(0,1,this.u),D=w==='bai'?n.dai('bai'):0,tb=n.viec?.t??0,leD=D?muot(.02,.62,tb)*(1-muot(D-.75,D-.06,tb)):0;this.le=(this.le??0)+(leD-(this.le??0))*(1-Math.exp(-dt*(leD>0?30:9)));if(this.le<.002)this.le=0;
    o={...o,le:this.le,L:this.L,kich:w==='kiem'||w==='ne'||w==='trung'?w:null,tk:n.viec?.t??0,nhat:n.viec?.doan??0,nghi:n.v<.5&&(n.giu>0||n.viec)?'thu':'tra',gap:n.v>=.5};const h=[this.cu,this.nay].includes(this.chay)&&this.u<1;this.cu?.buoc(n,dt,{...o,hoa:h?k:0,tran:this.nay===this.the?Math.sqrt(k):0});this.nay.buoc(n,dt,{...o,hoa:h?1-k:0,tran:this.cu===this.the?(1-k)*.1:0,ra:this.cu===this.the?1-k:0});this.haNguoi(dt,n);}
  // Vẽ lên ctx tại chân. Tranh mới hiện dần đè lên tranh cũ, rồi tranh cũ mới tan: không lúc nào người bị trong suốt.
  ve(ctx,hst,o,dat){const lop=(g,a)=>{if(a<=.01)return;if(g.xua){ctx.globalAlpha=a*Math.min(1,2-2*g.xua.u);dat(hst.ve(g,{...o,canh:g.xua.canh,guong:g.xua.guong??g.guong}));a*=Math.min(1,2*g.xua.u);}ctx.globalAlpha=a;dat(hst.ve(g,o));};
    if(this.cu){lop(this.cu,Math.min(1,2-2*this.u));lop(this.nay,Math.min(1,2*this.u));}else lop(this.nay,1);ctx.globalAlpha=1;if(this.the?.vet.length){const c=hst.veVet(this.the,o);if(c)dat(c);}}
}
