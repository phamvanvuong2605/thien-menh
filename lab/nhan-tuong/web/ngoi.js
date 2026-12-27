// Tĩnh tọa: một bức tranh ngồi biết thở. Nền ngồi nằm yên trên đất; hơi thở đi từ bụng lên vai, đầu theo sau, dải buộc và đuôi tóc lay theo gió.
import {quanh,ap,lopSong,datLop,DONVI,muot} from './khop2d.js';
export class NguoiNgoi{
  constructor(tranh){this.t=tranh;this.guong=1;this.canh=0;this.xua=null;this.tg=0;this.vao=0;this.lop=tranh.j.canh.map(c=>c.lop.map(l=>lopSong(l)));}
  moi(){this.vao=0;this.lop[0].forEach(l=>l.dau=true);}
  buoc(n,dt,{gio=.35}={}){
    this.guong=1;this.canh=0;this.tg+=dt;this.vao+=dt;const K=this.t.j.canh[0].khop,T=this.tg*Math.PI*2/5.4,h=.5-.5*Math.cos(T+.35*Math.sin(T)),h2=.5-.5*Math.cos(T-.55); // hít nhanh hơn thở
    const lang=1-muot(0,.7,this.vao),B1=quanh(K.lung,.05*lang,[K.lung[0],K.lung[1]+7*lang],1+.006*h,1+.013*h-.02*lang),B2=quanh(K.co,.05*lang-.010*h2+.006*Math.sin(this.tg*.31),ap(B1,K.co)),B0=DONVI;
    datLop(this.lop[0][0],[B0,B1,B2],{tg:this.tg,wx:0,uy:0,bien:.9+gio*1.2,nhip:1.7,h:Math.max(dt,1e-3),doc:.3,gh:14});}
}
