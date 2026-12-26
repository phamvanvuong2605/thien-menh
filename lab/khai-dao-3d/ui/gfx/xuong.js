// Bộ xương người: đọc clip, trộn tư thế, tính ma trận, bẻ chân theo dốc. Không phụ thuộc trình dựng hình.
import DATA from '../../assets/nguoi.js';
const b64=s=>{if(typeof atob==='function'){const b=atob(s),u=new Uint8Array(b.length);for(let i=0;i<b.length;i++)u[i]=b.charCodeAt(i);return u;}return new Uint8Array(Buffer.from(s,'base64'));};
const raw=b64(DATA),hl=new DataView(raw.buffer,raw.byteOffset).getUint32(0,true),H=JSON.parse(new TextDecoder().decode(raw.subarray(4,4+hl))),BIN=raw.slice(4+hl).buffer;
export const XUONG=H.bones,NB=XUONG.length,ID=Object.fromEntries(XUONG.map((b,i)=>[b.n,i])),NAM=H.nam;
export const LUOI={pos:new Float32Array(BIN,H.mesh.pos,H.mesh.nv*3),nor:new Int8Array(BIN,H.mesh.nor,H.mesh.nv*3),j:new Uint8Array(BIN,H.mesh.j,H.mesh.nv*4),w:new Uint8Array(BIN,H.mesh.w,H.mesh.nv*4),i:new Uint16Array(BIN,H.mesh.i,H.mesh.ni),m:new Uint8Array(BIN,H.mesh.m,H.mesh.nv)};
export const CLIP=Object.fromEntries(Object.entries(H.clips).map(([k,c])=>[k,{n:c.n,dai:(c.n-1)/30,q:new Int16Array(BIN,c.q,c.n*NB*4),p:new Float32Array(BIN,c.p,c.n*3)}]));
export const m4=()=>{const m=new Float32Array(16);m[0]=m[5]=m[10]=m[15]=1;return m;};
export function nhan(o,a,b){for(let c=0;c<4;c++){const x=b[c*4],y=b[c*4+1],z=b[c*4+2],w=b[c*4+3];for(let r=0;r<4;r++)T16[c*4+r]=a[r]*x+a[4+r]*y+a[8+r]*z+a[12+r]*w;}o.set(T16);return o;}
const T16=new Float32Array(16);
export function tq(o,tx,ty,tz,x,y,z,w,s=1){const x2=x+x,y2=y+y,z2=z+z,xx=x*x2,xy=x*y2,xz=x*z2,yy=y*y2,yz=y*z2,zz=z*z2,wx=w*x2,wy=w*y2,wz=w*z2;o[0]=(1-yy-zz)*s;o[1]=(xy+wz)*s;o[2]=(xz-wy)*s;o[3]=0;o[4]=(xy-wz)*s;o[5]=(1-xx-zz)*s;o[6]=(yz+wx)*s;o[7]=0;o[8]=(xz+wy)*s;o[9]=(yz-wx)*s;o[10]=(1-xx-yy)*s;o[11]=0;o[12]=tx;o[13]=ty;o[14]=tz;o[15]=1;return o;}
export function nghichCung(o,m){const a=m[0],b=m[1],c=m[2],d=m[4],e=m[5],f=m[6],g=m[8],h=m[9],i=m[10],s=1/(a*a+b*b+c*c),x=m[12],y=m[13],z=m[14];o[0]=a*s;o[1]=d*s;o[2]=g*s;o[3]=0;o[4]=b*s;o[5]=e*s;o[6]=h*s;o[7]=0;o[8]=c*s;o[9]=f*s;o[10]=i*s;o[11]=0;o[12]=-(a*x+b*y+c*z)*s;o[13]=-(d*x+e*y+f*z)*s;o[14]=-(g*x+h*y+i*z)*s;o[15]=1;return o;}
export const diem=(m,x,y,z,o=[0,0,0])=>{o[0]=m[0]*x+m[4]*y+m[8]*z+m[12];o[1]=m[1]*x+m[5]*y+m[9]*z+m[13];o[2]=m[2]*x+m[6]*y+m[10]*z+m[14];return o;};
export const huong=(m,x,y,z,o=[0,0,0])=>{o[0]=m[0]*x+m[4]*y+m[8]*z;o[1]=m[1]*x+m[5]*y+m[9]*z;o[2]=m[2]*x+m[6]*y+m[10]*z;return o;};
export class Dang{ // một tư thế
  constructor(){this.q=new Float32Array(NB*4);this.p=new Float32Array(3);XUONG.forEach((b,i)=>this.q.set(b.q,i*4));this.p.set(XUONG[0].t);}
  chep(o){this.q.set(o.q);this.p.set(o.p);return this;}
  lay(ten,t,lap=true){const c=CLIP[ten];if(!c)throw Error('Thiếu clip '+ten);let f=t*30;const n=c.n-1;if(lap)f=((f%n)+n)%n;else f=Math.min(n,Math.max(0,f));const a=Math.floor(f),b=Math.min(n,a+1),k=f-a,A=a*NB*4,B=b*NB*4,q=c.q,o=this.q;
    for(let i=0;i<NB*4;i+=4){let l=0;for(let e=0;e<4;e++){const v=q[A+i+e]+(q[B+i+e]-q[A+i+e])*k;o[i+e]=v;l+=v*v;}l=1/Math.sqrt(l);o[i]*=l;o[i+1]*=l;o[i+2]*=l;o[i+3]*=l;}
    for(let e=0;e<3;e++)this.p[e]=c.p[a*3+e]+(c.p[b*3+e]-c.p[a*3+e])*k;return this;}
  tron(o,w,mat=null){if(w<=0&&!mat)return this;for(let i=0;i<NB;i++){const k=mat?w*mat[i]:w;if(k<=0)continue;const a=i*4,q=this.q,r=o.q;let d=q[a]*r[a]+q[a+1]*r[a+1]+q[a+2]*r[a+2]+q[a+3]*r[a+3],s=d<0?-1:1,l=0;for(let e=0;e<4;e++){const v=q[a+e]*(1-k)+r[a+e]*s*k;q[a+e]=v;l+=v*v;}l=1/Math.sqrt(l);for(let e=0;e<4;e++)q[a+e]*=l;}
    const k=mat?w*mat[0]:w;for(let e=0;e<3;e++)this.p[e]+=(o.p[e]-this.p[e])*k;return this;}
  xoay(ten,ax,ay,az,g){ // xoay thêm quanh trục cục bộ
    const i=ID[ten]*4,s=Math.sin(g/2),c=Math.cos(g/2),q=this.q,x=q[i],y=q[i+1],z=q[i+2],w=q[i+3],bx=ax*s,by=ay*s,bz=az*s;q[i]=w*bx+x*c+y*bz-z*by;q[i+1]=w*by-x*bz+y*c+z*bx;q[i+2]=w*bz+x*by-y*bx+z*c;q[i+3]=w*c-x*bx-y*by-z*bz;return this;}
}
export const NUATREN=Float32Array.from(XUONG,b=>/spine_01/.test(b.n)?.35:/spine_02/.test(b.n)?.7:/spine_03|neck|Head|clav|arm|hand/.test(b.n)?1:0);
export const TAYPHAI=Float32Array.from(XUONG,b=>/(clavicle|arm|hand)\w*_r$/.test(b.n)?1:0);
export const TAYTRAI=Float32Array.from(XUONG,b=>/(clavicle|arm|hand)\w*_l$/.test(b.n)?1:0);
const L=m4();
export function theGioi(W,d,goc){ // W: mảng NB ma trận
  for(let i=0;i<NB;i++){const b=XUONG[i],q=d.q,a=i*4,t=i===0?d.p:b.t;tq(L,t[0],t[1],t[2],q[a],q[a+1],q[a+2],q[a+3]);nhan(W[i],b.p<0?goc:W[b.p],L);}return W;}
export const NGHI=Array.from({length:NB},m4);theGioi(NGHI,new Dang(),m4());
export const NGHI1=NGHI.map(m=>nghichCung(m4(),m));
// Bẻ hai khớp để điểm cuối của xương c tới đích t (giữ hướng gối hiện có).
const va=[0,0,0],vb=[0,0,0],vc=[0,0,0];
export function haiKhop(W,ia,ib,ic,t,het){
  const A=W[ia],B=W[ib],C=W[ic],ax=A[12],ay=A[13],az=A[14],bx=B[12],by=B[13],bz=B[14],cx=C[12],cy=C[13],cz=C[14];
  const l1=Math.hypot(bx-ax,by-ay,bz-az),l2=Math.hypot(cx-bx,cy-by,cz-bz);let dx=t[0]-ax,dy=t[1]-ay,dz=t[2]-az,d=Math.hypot(dx,dy,dz);const dm=(l1+l2)*.998;if(d>dm){dx*=dm/d;dy*=dm/d;dz*=dm/d;d=dm;}if(d<.08)return;
  // mặt phẳng gối: từ khớp giữa hiện tại
  const ex=dx/d,ey=dy/d,ez=dz/d;let kx=bx-ax,ky=by-ay,kz=bz-az,k=kx*ex+ky*ey+kz*ez;kx-=ex*k;ky-=ey*k;kz-=ez*k;let kl=Math.hypot(kx,ky,kz);if(kl<1e-4)return;kx/=kl;ky/=kl;kz/=kl;
  const co=(l1*l1+d*d-l2*l2)/(2*l1*d),cc=Math.min(1,Math.max(-1,co)),ss=Math.sqrt(1-cc*cc);
  const nb=[ax+(ex*cc+kx*ss)*l1,ay+(ey*cc+ky*ss)*l1,az+(ez*cc+kz*ss)*l1],nc=[ax+dx,ay+dy,az+dz];
  quay(W[ia],[bx-ax,by-ay,bz-az],[nb[0]-ax,nb[1]-ay,nb[2]-az]);const B2=W[ib];quay(B2,[cx-bx,cy-by,cz-bz],[nc[0]-nb[0],nc[1]-nb[1],nc[2]-nb[2]]);B2[12]=nb[0];B2[13]=nb[1];B2[14]=nb[2];
  const mx=nc[0]-cx,my=nc[1]-cy,mz=nc[2]-cz;for(const i of het){W[i][12]+=mx;W[i][13]+=my;W[i][14]+=mz;}
}
function quay(M,a,b){const la=Math.hypot(...a),lb=Math.hypot(...b);const u=a.map(v=>v/la),v=b.map(e=>e/lb);const cx=u[1]*v[2]-u[2]*v[1],cy=u[2]*v[0]-u[0]*v[2],cz=u[0]*v[1]-u[1]*v[0],c=u[0]*v[0]+u[1]*v[1]+u[2]*v[2],k=1/(1+c+1e-6);
  const R=[c+cx*cx*k,cz+cx*cy*k,-cy+cx*cz*k,-cz+cx*cy*k,c+cy*cy*k,cx+cy*cz*k,cy+cx*cz*k,-cx+cy*cz*k,c+cz*cz*k];for(const o of [0,4,8]){const x=M[o],y=M[o+1],z=M[o+2];M[o]=R[0]*x+R[3]*y+R[6]*z;M[o+1]=R[1]*x+R[4]*y+R[7]*z;M[o+2]=R[2]*x+R[5]*y+R[8]*z;}}
export {quay as quayTheo};
