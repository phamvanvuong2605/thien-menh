// Vải, tóc, dải lụa: hạt Verlet nối lưới, ghim vào xương, va vào thân. Mỗi mảnh là một lưới cot × hang.
import {diem,NGHI1,ID} from './xuong.js';
import {clamp} from '../../game/toan.js';
export class Vai{
  constructor(){this.manh=[];this.x=[];this.goc=[];this.w=[];this.uv=[];this.nho=[];this.xuong=[];this.lk=[];this.ix=[];this.ma=[];this.cap=[];this.bay=[];}
  // diemO(i,j,u,v) → [x,y,z] ở tư thế nghỉ; xuong(i,j,u,v) → tên xương; nho(v) độ nhớ dáng; ghim(i,j,v) → bool
  them({cot,hang,kin=false,diemO,xuong,nho,ghim,ma,cap,bay=1,day=1}){
    const b=this.w.length,M=[],N=[];for(let j=0;j<hang;j++)for(let i=0;i<cot;i++){const u=i/(kin?cot:cot-1),v=j/(hang-1),p=diemO(i,j,u,v),bx=ID[xuong(i,j,u,v)];this.goc.push(diem(NGHI1[bx],...p));this.xuong.push(bx);this.x.push(...p);this.w.push(ghim(i,j,v)?0:1);this.nho.push(nho(v,u));this.uv.push(u,v);this.ma.push(ma);this.bay.push(bay*(.35+.65*v));}
    const id=(i,j)=>b+j*cot+(kin?(i+cot)%cot:i),cn=kin?cot:cot-1,nối=(a,c,s)=>{const L=Math.hypot(this.x[a*3]-this.x[c*3],this.x[a*3+1]-this.x[c*3+1],this.x[a*3+2]-this.x[c*3+2]);this.lk.push([a,c,L,s]);};
    for(let j=0;j<hang;j++)for(let i=0;i<cot;i++){if(j+1<hang)nối(id(i,j),id(i,j+1),1);if(i<cn)nối(id(i,j),id(i+1,j),.9);if(i<cn&&j+1<hang){nối(id(i,j),id(i+1,j+1),.35);nối(id(i+1,j),id(i,j+1),.35);}if(j+2<hang)nối(id(i,j),id(i,j+2),.25);if(i+2<=cn&&(kin||i+2<cot))nối(id(i,j),id(i+2,j),.18);}
    for(let j=0;j<hang-1;j++)for(let i=0;i<cn;i++){const a=id(i,j),c=id(i+1,j),d=id(i,j+1),e=id(i+1,j+1);this.ix.push(a,d,c,c,d,e);}
    this.manh.push({b,cot,hang,kin,cap});return this;}
  xong(T){const n=this.n=this.w.length;this.x=Float32Array.from(this.x);this.p=this.x.slice();this.d=this.x.slice();this.d0=this.x.slice();const lk=this.lk;this.la=Uint16Array.from(lk,l=>l[0]);this.lb=Uint16Array.from(lk,l=>l[1]);this.ll=Float32Array.from(lk,l=>l[2]);this.ls=Float32Array.from(lk,l=>l[3]);this.w=Float32Array.from(this.w);this.nho=Float32Array.from(this.nho);this.bay=Float32Array.from(this.bay);
    this.nor=new Float32Array(n*3);const g=this.geo=new T.BufferGeometry();this.aP=new T.BufferAttribute(new Float32Array(n*3),3).setUsage(T.DynamicDrawUsage);this.aN=new T.BufferAttribute(this.nor,3).setUsage(T.DynamicDrawUsage);g.setAttribute('position',this.aP);g.setAttribute('normal',this.aN);g.setAttribute('uv',new T.BufferAttribute(Float32Array.from(this.uv),2));g.setAttribute('ma',new T.BufferAttribute(Float32Array.from(this.ma),1));g.setIndex(new T.BufferAttribute(Uint16Array.from(this.ix),1));this.moi=true;this.du=0;return this;}
  dich(W){const o=[0,0,0];for(let i=0;i<this.n;i++){const g=this.goc[i];diem(W[this.xuong[i]],g[0],g[1],g[2],o);this.d[i*3]=o[0];this.d[i*3+1]=o[1];this.d[i*3+2]=o[2];}}
  dat(W){this.dich(W);this.x.set(this.d);this.p.set(this.d);this.d0.set(this.d);}
  // caps: danh sách [ax,ay,az,bx,by,bz,r]; gio(x,y,z,o): vận tốc không khí
  buoc(dt,W,caps,gio,dat,t,nang=9.8){
    this.d0.set(this.d);this.dich(W);const x=this.x,p=this.p,n=this.n;
    if(this.moi||Math.hypot(this.d[0]-x[0],this.d[1]-x[1],this.d[2]-x[2])>2.5){this.x.set(this.d);this.p.set(this.d);this.d0.set(this.d);this.moi=false;}
    const h=1/90;let m=Math.min(4,Math.max(1,Math.round(dt/h)));const st=dt/m,g=[0,0,0],cu=this.stCu||st;this.stCu=st;
    for(let s=1;s<=m;s++){const f=s/m;
      for(let i=0;i<n;i++){const a=i*3,tx=this.d0[a]+(this.d[a]-this.d0[a])*f,ty=this.d0[a+1]+(this.d[a+1]-this.d0[a+1])*f,tz=this.d0[a+2]+(this.d[a+2]-this.d0[a+2])*f;
        if(!this.w[i]){p[a]=x[a];p[a+1]=x[a+1];p[a+2]=x[a+2];x[a]=tx;x[a+1]=ty;x[a+2]=tz;continue;}
        const vx=(x[a]-p[a])/cu,vy=(x[a+1]-p[a+1])/cu,vz=(x[a+2]-p[a+2])/cu;gio(x[a],x[a+1],x[a+2],g);const nx=this.nor[a],ny=this.nor[a+1],nz=this.nor[a+2],rx=g[0]-vx,ry=g[1]-vy,rz=g[2]-vz,dn=Math.abs(rx*nx+ry*ny+rz*nz),k=this.bay[i],sp=Math.min(22,Math.hypot(rx,ry,rz)),q=(.55+dn*.16)*k;
        const fl=Math.sin(t*(5+sp*.8)-this.uv[i*2+1]*7+i*.05)*sp*.18*this.uv[i*2+1]*k;let ax=rx*q+nx*fl,ay=ry*q+ny*fl-nang,az=rz*q+nz*fl;const am=Math.hypot(ax,ay,az),lim=90;if(am>lim){ax*=lim/am;ay*=lim/am;az*=lim/am;}
        const dm=.992;const qx=x[a],qy=x[a+1],qz=x[a+2];x[a]+=vx*st*dm+ax*st*st;x[a+1]+=vy*st*dm+ay*st*st;x[a+2]+=vz*st*dm+az*st*st;p[a]=qx;p[a+1]=qy;p[a+2]=qz;
        const e=this.nho[i];if(e){const ee=1-Math.pow(1-e,st*60);x[a]+=(tx-x[a])*ee;x[a+1]+=(ty-x[a+1])*ee;x[a+2]+=(tz-x[a+2])*ee;}}
      for(let it=0;it<3;it++){const la=this.la,lb=this.lb,ll=this.ll,ls=this.ls,w=this.w;for(let c=0;c<la.length;c++){const a=la[c]*3,b=lb[c]*3,wa=w[la[c]],wb=w[lb[c]],ws=wa+wb;if(!ws)continue;const dx=x[b]-x[a],dy=x[b+1]-x[a+1],dz=x[b+2]-x[a+2],l=Math.sqrt(dx*dx+dy*dy+dz*dz)+1e-6,e=(l-ll[c])/l*ls[c]/ws;x[a]+=dx*e*wa;x[a+1]+=dy*e*wa;x[a+2]+=dz*e*wa;x[b]-=dx*e*wb;x[b+1]-=dy*e*wb;x[b+2]-=dz*e*wb;}
        if(it!==1)for(const mh of this.manh){const e0=mh.b,e1=mh.b+mh.cot*mh.hang;for(const ci of mh.cap){const c=caps[ci];if(!c)continue;const bx=c[3]-c[0],by=c[4]-c[1],bz=c[5]-c[2],L2=bx*bx+by*by+bz*bz+1e-6;for(let i=e0;i<e1;i++){if(!w[i])continue;const a=i*3,px=x[a]-c[0],py=x[a+1]-c[1],pz=x[a+2]-c[2],k=clamp((px*bx+py*by+pz*bz)/L2),dx=px-bx*k,dy=py-by*k,dz=pz-bz*k,d2=dx*dx+dy*dy+dz*dz;if(d2<c[6]*c[6]&&d2>1e-9){const d=Math.sqrt(d2),e=(c[6]-d)/d;x[a]+=dx*e;x[a+1]+=dy*e;x[a+2]+=dz*e;}}}
          if(dat!==null)for(let i=e0;i<e1;i++){const a=i*3+1;if(x[a]<dat+.015)x[a]=dat+.015;}}}
    }
    this.phap();this.aP.array.set(x);this.aP.needsUpdate=this.aN.needsUpdate=true;}
  phap(){const x=this.x,N=this.nor;for(const m of this.manh)for(let j=0;j<m.hang;j++)for(let i=0;i<m.cot;i++){const id=(a,b)=>(m.b+Math.max(0,Math.min(m.hang-1,b))*m.cot+(m.kin?(a+m.cot)%m.cot:Math.max(0,Math.min(m.cot-1,a))))*3,l=id(i-1,j),r=id(i+1,j),u=id(i,j-1),d=id(i,j+1),ax=x[r]-x[l],ay=x[r+1]-x[l+1],az=x[r+2]-x[l+2],bx=x[d]-x[u],by=x[d+1]-x[u+1],bz=x[d+2]-x[u+2],nx=by*az-bz*ay,ny=bz*ax-bx*az,nz=bx*ay-by*ax,L=Math.hypot(nx,ny,nz)||1,o=(m.b+j*m.cot+i)*3;N[o]=nx/L;N[o+1]=ny/L;N[o+2]=nz/L;}}
}
