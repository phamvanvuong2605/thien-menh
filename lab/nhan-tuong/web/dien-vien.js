// Diễn viên: cùng một người, nhiều bức tranh. Đi đứng dùng tranh đứng, chạy dùng tranh chạy; đổi tranh đúng nhịp chân, tan vào nhau thật ngắn.
import {PX,muot,taiTranh} from './khop2d.js';
import {taiHinh} from './hinh.js';
import {NguoiTranh} from './tranh.js';
import {NguoiChay} from './chay.js';
import {NguoiThe,MOC_THE} from './the.js';
const TAN=.11,url=f=>new URL(f,import.meta.url).href;
// h: một dòng trong bảng HINH, {xuong, tranh:{di, chay, ...}}. Trả bộ xương kèm các bức tranh.
export async function napDienVien(h){const k=Object.keys(h.tranh),[x,...t]=await Promise.all([taiHinh(url('../du-lieu/'+h.xuong)),...k.map(i=>taiTranh(url('../tranh/'+h.tranh[i])))]);x.tranh=Object.fromEntries(k.map((i,j)=>[i,t[j]]));return x;}
// Clip của xương ẩn giữ nguyên, riêng đánh, né, trúng đòn theo mốc thời gian của bộ thế vẽ tay.
export const clipTranh=(h,co)=>co.the?{...h.j.clip,...Object.fromEntries(Object.entries(MOC_THE).map(([k,v])=>[k,{...h.j.clip[k],...v}]))}:h.j.clip;
export class DienVien{
  constructor(kho,xuong,sai){this.di=new NguoiTranh(kho.di,xuong);this.chay=kho.chay?new NguoiChay(kho.chay):null;this.the=kho.the?new NguoiThe(kho.the):null;this.nay=this.di;this.cu=null;this.u=1;this.L=sai*64/PX;this.traLau=this.roi=0;}
  get guong(){return this.nay.guong;}get canh(){return this.nay.canh;}
  doi(k){if(k===this.nay)return;this.cu=this.nay;this.nay=k;this.u=k===this.the?1:0;k.moi?.();k.guong=this.cu.guong;if(k!==this.the)k.canh=Math.min(this.cu===this.the?0:this.cu.canh,1);}
  chon(n,dt){const w=n.viec?.ten,T=this.the;
    if(T&&(w==='kiem'||w==='ne'||w==='trung')){if(w!=='kiem')n.giu=Math.max(n.giu,1.3);this.traLau=.62;this.roi=.15;return T;}
    if(T&&this.nay===T&&n.v<.5&&!w){if(n.giu>0)return T;this.traLau-=dt;if(this.traLau>0)return T;}
    if(T&&this.nay===T&&!w&&this.roi>0&&n.v>=.5){this.roi-=dt;return T;} // đang ở thế thấp mà bước đi: đứng dậy rồi mới đổi tranh
    return this.chay&&!w&&n.wChay>=(this.nay===this.chay?.40:.55)?this.chay:this.di;}
  buoc(n,dt,o){
    this.doi(this.chon(n,dt));this.u=Math.min(1,this.u+dt/(this.nay===this.the?.075:TAN));if(this.u>=1)this.cu=null;const w=n.viec?.ten,k=muot(0,1,this.u);
    o={...o,L:this.L,kich:w==='kiem'||w==='ne'||w==='trung'?w:null,tk:n.viec?.t??0,nhat:n.viec?.doan??0,nghi:n.v<.5&&(n.giu>0||n.viec)?'thu':'tra',gap:n.v>=.5};const h=[this.cu,this.nay].includes(this.chay)&&this.u<1;this.cu?.buoc(n,dt,{...o,hoa:h?k:0,tran:this.nay===this.the?Math.sqrt(k):0});this.nay.buoc(n,dt,{...o,hoa:h?1-k:0,tran:this.cu===this.the?(1-k)*.1:0,ra:this.cu===this.the?1-k:0});}
  // Vẽ lên ctx tại chân. Tranh mới hiện dần đè lên tranh cũ, rồi tranh cũ mới tan: không lúc nào người bị trong suốt.
  ve(ctx,hst,o,dat){const lop=(g,a)=>{if(a<=.01)return;if(g.xua){ctx.globalAlpha=a*Math.min(1,2-2*g.xua.u);dat(hst.ve(g,{...o,canh:g.xua.canh}));a*=Math.min(1,2*g.xua.u);}ctx.globalAlpha=a;dat(hst.ve(g,o));};
    if(this.cu){lop(this.cu,Math.min(1,2-2*this.u));lop(this.nay,Math.min(1,2*this.u));}else lop(this.nay,1);ctx.globalAlpha=1;if(this.the?.vet.length){const c=hst.veVet(this.the,o);if(c)dat(c);}}
}
