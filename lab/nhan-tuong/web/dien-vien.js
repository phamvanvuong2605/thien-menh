// Diễn viên: cùng một người, nhiều bức tranh. Đi đứng dùng tranh đứng, chạy dùng tranh chạy; đổi tranh đúng nhịp chân, tan vào nhau thật ngắn.
import {PX,muot,taiTranh} from './khop2d.js';
import {taiHinh} from './hinh.js';
import {NguoiTranh} from './tranh.js';
import {NguoiChay} from './chay.js';
const TAN=.11,url=f=>new URL(f,import.meta.url).href;
// h: một dòng trong bảng HINH, {xuong, tranh:{di, chay, ...}}. Trả bộ xương kèm các bức tranh.
export async function napDienVien(h){const k=Object.keys(h.tranh),[x,...t]=await Promise.all([taiHinh(url('../du-lieu/'+h.xuong)),...k.map(i=>taiTranh(url('../tranh/'+h.tranh[i])))]);x.tranh=Object.fromEntries(k.map((i,j)=>[i,t[j]]));return x;}
export class DienVien{
  constructor(kho,xuong,sai){this.di=new NguoiTranh(kho.di,xuong);this.chay=kho.chay?new NguoiChay(kho.chay):null;this.nay=this.di;this.cu=null;this.u=1;this.L=sai*64/PX;}
  get guong(){return this.nay.guong;}get canh(){return this.nay.canh;}
  doi(k){if(k===this.nay)return;this.cu=this.nay;this.nay=k;this.u=0;k.moi?.();k.guong=this.cu.guong;k.canh=this.cu.canh??0;}
  buoc(n,dt,o){
    if(this.chay)this.doi(n.viec||n.wChay<(this.nay===this.chay?.40:.55)?this.di:this.chay);
    this.u=Math.min(1,this.u+dt/TAN);if(this.u>=1)this.cu=null;const k=muot(0,1,this.u);o={...o,L:this.L};this.cu?.buoc(n,dt,{...o,hoa:k});this.nay.buoc(n,dt,{...o,hoa:1-k});}
  // Vẽ lên ctx tại chân. Tranh mới hiện dần đè lên tranh cũ, rồi tranh cũ mới tan: không lúc nào người bị trong suốt.
  ve(ctx,hst,o,dat){const lop=(g,a)=>{if(a<=.01)return;ctx.globalAlpha=a;dat(hst.ve(g,o));};if(this.cu){lop(this.cu,Math.min(1,2-2*this.u));lop(this.nay,Math.min(1,2*this.u));}else lop(this.nay,1);ctx.globalAlpha=1;}
}
