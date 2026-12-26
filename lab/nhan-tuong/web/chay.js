// Dáng chạy: tranh chạy gốc cắt thành thân, hai tay, hai chân. Chân trụ ghim xuống đất, giữa hai bước có lúc cả người rời đất.
import {goc} from './nhan-vat.js';
import {PX,NGANG,kep,tron,muot,cong,tru,ap,doan,quanh,xoay2,gap,lopSong,datLop} from './khop2d.js';
export const CO_CHAY=1.22;                  // tranh chạy vẽ nhỏ hơn tranh đứng, phóng lên cho đầu và thân bằng nhau
export const TRU=.27;                       // phần chu kỳ mà một chân đặt đất
const DAT0=62;                              // mũi chân chạm đất trước hông bao nhiêu pixel tranh
// cổ chân lúc chân bay: [phần của pha bay, trước hông, cao trên mặt đất, độ cúi bàn chân]
const BAY=[[.20,-178,112,1.25],[.42,-118,146,1.30],[.60,2,122,.72],[.78,96,96,.16],[.92,104,46,-.10]];
const hermite=(p0,p1,m0,m1,t)=>{const a=t*t,b=a*t;return (2*b-3*a+1)*p0+(b-2*a+t)*m0+(3*a-2*b)*p1+(b-a)*m1;};
// Bàn chân tại pha u của riêng nó (0 = chạm đất), quãng đường một chu kỳ L. Trả [trước, cao, cúi, đang trụ]
export function banChan(u,L,r){ // r: [dài, cao] từ mũi tới cổ chân khi đặt phẳng
  const co=(f,h,g)=>{const c=Math.cos(g),s=Math.sin(g);return [f+r[0]*c+r[1]*s,h-r[0]*s+r[1]*c];};
  const cui=w=>w<.45?-.10*(1-w/.45):1.02*((w-.45)/.55)**1.6;
  if(u<TRU){const w=u/TRU,g=cui(w),p=co(DAT0-L*u,0,g);return [p[0],p[1],g,1];}
  const d=1e-3,v0=[1-d,1].map(w=>[...co(DAT0-L*TRU*w,0,cui(w)),cui(w)]),v1=[0,d].map(w=>[...co(DAT0-L*TRU*w,0,cui(w)),cui(w)]),T=(1-TRU),q=(u-TRU)/T,k=[[0,...v0[1]],...BAY,[1,...v1[0]]];
  let i=0;while(q>k[i+1][0])i++;const a=k[i],b=k[i+1],w=b[0]-a[0],t=(q-a[0])/w,ra=[];
  for(let c=1;c<4;c++){const m=j=>j===0?(v0[1][c-1]-v0[0][c-1])/d/TRU*T*(c===1?.62:1):j===k.length-1?(v1[1][c-1]-v1[0][c-1])/d/TRU*T*.55:(k[j+1][c]-k[j-1][c])/(k[j+1][0]-k[j-1][0]);ra.push(hermite(a[c],b[c],m(i)*w,m(i+1)*w,t));}
  return [ra[0],Math.max(ra[1],8),ra[2],0];}
export class NguoiChay{
  constructor(tranh){const T=CO_CHAY;this.kho=tranh;this.canh=0;this.guong=1;this.tg=0;const nh=k=>Object.fromEntries(Object.entries(k).map(([a,p])=>[a,p.map(v=>v*T)]));
    this.t={im:tranh.im,j:{...tranh.j,canh:tranh.j.canh.map(c=>({...c,goc:[0,0]}))}};
    this.lop=tranh.j.canh.map(c=>c.lop.map(l=>{const q=lopSong(l,T);q.khop=nh(l.khop);return q;}));this.dat=tranh.j.canh.map(c=>[c.goc[0]*T,c.goc[1]*T]);}
  moi(){for(const c of this.lop)for(const l of c)l.dau=true;}
  // n: NhanVat; L: quãng đường một chu kỳ trên màn hình (pixel tranh)
  buoc(n,dt,{L=740,gio=.35,vt=[0,0],hoa=0}={}){
    this.tg+=dt;const y=goc(n.yaw),a=Math.abs(y);if(a>.12&&a<3.02)this.guong=y<0?-1:1;const cu=this.canh;if(this.canh===0&&a>1.72)this.canh=1;else if(this.canh===1&&a<1.42)this.canh=0;if(cu!==this.canh)this.lop[this.canh].forEach(l=>l.dau=true);
    const B=this.lop[this.canh],tim=k=>B.find(l=>l.ten===k),O=this.dat[this.canh],than=tim('than'),K=than.khop;
    // hướng chạy trên màn hình; khi chạy thẳng về phía người xem, chân bay vẫn xòe ngang một chút cho đúng dáng nghiêng của tranh
    const th=[Math.abs(Math.sin(y)),Math.cos(y)*NGANG],xoe=[Math.max(.62,th[0]),th[1]*.75],M=(f,h,e)=>[f*e[0],f*e[1]-h];
    const p=n.pha,w=(2*p)%1,nhun=-15*Math.cos(2*Math.PI*(w-TRU)),H=[20*hoa,-(O[1]-K.a[1])-nhun-2-26*hoa];
    const nga=kep(n.nga*.5,-.08,.12)-.44*hoa+.030*Math.cos(2*Math.PI*(w-TRU-.2)),vx=Math.sin(2*Math.PI*p);
    const t0=quanh(K.a,nga*.4,H),lung=ap(t0,K.b),t1=quanh(K.b,nga,lung,1-.035*vx,1),co=ap(t1,K.c),t2=quanh(K.c,-nga*.8+.02*Math.sin(4*Math.PI*p),co);
    const c={tg:this.tg,wx:vt[0]*this.guong,uy:vt[1],bien:2.6+gio,nhip:9.5,h:Math.max(dt,1e-3),doc:.55};
    const chan=(s,u,dx)=>{const C=tim('cang_'+s),D=tim('dui_'+s),k=C.khop,A=Math.hypot(...tru(D.khop.b,D.khop.a)),E=Math.hypot(...tru(k.b,k.a)),r=[k.b[0]-k.c[0],O[1]-k.b[1]],[f,h,g,tr]=banChan(u,L,r);
      const e=tr?th:[tron(xoe[0],th[0],muot(.88,1,u)+1-muot(TRU,TRU+.16,u)),tron(xoe[1],th[1],muot(.88,1,u)+1-muot(TRU,TRU+.16,u))],hong=[H[0]+(D.khop.a[0]-K.a[0])+dx*e[0],H[1]+(D.khop.a[1]-K.a[1])+4],m=M(f,h,e),goi=gap(hong,m,A,E,-1);
      const md=doan(D.khop.a,D.khop.b,hong,goi,.72,1.2),mc=doan(k.a,k.b,goi,m,.75,1.2),gc=Math.atan2(goi[1]-hong[1],goi[0]-hong[0]);
      // bàn chân xoay quanh cổ chân theo độ cúi
      const ban=quanh(k.b,g*Math.max(.45,th[0]),m),qu=quanh(D.khop.b,Math.atan2(m[1]-goi[1],m[0]-goi[0])-Math.atan2(k.b[1]-k.a[1],k.b[0]-k.a[0]),goi);
      datLop(C,[mc,ban],c);datLop(D,[md,qu],c);return gc;};
    const ut=p,up=(p+.5)%1,hx=u=>14*Math.cos(2*Math.PI*(u+.04));chan('t',ut,hx(ut));chan('p',up,hx(up));
    const tay=(k,u,lui,bien,kg)=>{const l=tim(k);if(!l)return;const q=l.khop,d=-Math.cos(2*Math.PI*(u+.03)),g=-(d*bien+lui),v=ap(t1,q.a),mt=quanh(q.a,g+nga,v),kh=ap(mt,q.b),e=-(kg*d-kg*.6);datLop(l,[mt,quanh(q.b,g+e+nga,kh)],c);};
    tay('tay_t',ut,-.80,.78,.35);tay('tay_p',up,...(this.canh?[-.62,.62,.30]:[.02,.34,.30]));
    const N=[t0,t1,t2];if(than.nb>3){const d=-Math.cos(2*Math.PI*(ut+.03)),v=ap(t1,K.e);N.push(quanh(K.e,-(d*.15+.02),v));}datLop(than,N,c);
  }
}
