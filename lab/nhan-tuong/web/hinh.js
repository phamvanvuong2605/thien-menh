// Hình tượng: đọc gói dữ liệu, dựng tư thế khung xương, cộng nếp vải đã mô phỏng.
const KIEU={uint8:Uint8Array,int8:Int8Array,uint16:Uint16Array,int16:Int16Array,uint32:Uint32Array,float32:Float32Array};
export async function taiHinh(url){
  const [j,b]=await Promise.all([fetch(url+'.json').then(r=>r.json()),fetch(url+'.bin').then(r=>r.arrayBuffer())]);return new Hinh(j,b);
}
const nlerp=(o,a,ai,b,bi,t)=>{let d=a[ai]*b[bi]+a[ai+1]*b[bi+1]+a[ai+2]*b[bi+2]+a[ai+3]*b[bi+3];const s=d<0?-t:t,r=1-t;let l=0;for(let i=0;i<4;i++){o[i]=a[ai+i]*r+b[bi+i]*s;l+=o[i]*o[i];}l=1/Math.sqrt(l||1);for(let i=0;i<4;i++)o[i]*=l;return o;};
export class Hinh{
  constructor(j,buf){
    this.j=j;const g=k=>{const [o,n,t]=j.bo[k];return new KIEU[t](buf,o,n);};this.g=g;
    const n=j.dinh,p=g('P'),s=j.hi.map((h,i)=>(h-j.lo[i])/65535);this.P0=new Float32Array(n*3);for(let i=0;i<n*3;i++)this.P0[i]=p[i]*s[i%3]+j.lo[i%3];
    this.P=this.P0.slice();this.N=new Float32Array(n*3);const u=g('UV');this.UV=new Float32Array(n*2);for(let i=0;i<n*2;i++)this.UV[i]=u[i]/65535*4-1;
    this.BI=g('BI');this.BW=g('BW');this.MISC=g('MISC');this.I=new Uint32Array(g('I'));this.soVai=j.vai;this.soi=j.soi??[];this.soDong=j.vai+(j.soiN??0);this.rut=1;this.tg=0;
    this.nb=j.xuong.length;this.B=new Float32Array(162*4);this.khop=j.khop;this.matTam=j.matTam;this.matR=j.matR;this.goc=[0,0,0];
    this.ten=Object.fromEntries(j.xuong.map((k,i)=>[k,i]));this.Q=new Float32Array(this.nb*4);this.G=new Float32Array(this.nb*3);for(let i=0;i<this.nb;i++)this.Q[i*4+3]=1;
    this.phapTuyen(this.I.length);this.vaiI=0;for(let i=0;i<this.I.length;i+=3)if(this.I[i]<this.soVai)this.vaiI=i+3;
    this.nghi();if(j.coSo){this.K=j.coSo.K;const mu=g('MU');this.mu=new Float32Array(mu.length);for(let i=0;i<mu.length;i++)this.mu[i]=mu[i]/32767*j.coSo.ms;this.bas=g('BAS');this.cof=new Float32Array(this.K);}
  }
  phapTuyen(ni){const {P,N,I}=this;const nv=ni===this.I.length?P.length:this.soVai*3;N.fill(0,0,nv);
    for(let i=0;i<ni;i+=3){const a=I[i]*3,b=I[i+1]*3,c=I[i+2]*3,x1=P[b]-P[a],y1=P[b+1]-P[a+1],z1=P[b+2]-P[a+2],x2=P[c]-P[a],y2=P[c+1]-P[a+1],z2=P[c+2]-P[a+2],x=y1*z2-z1*y2,y=z1*x2-x1*z2,z=x1*y2-y1*x2;N[a]+=x;N[a+1]+=y;N[a+2]+=z;N[b]+=x;N[b+1]+=y;N[b+2]+=z;N[c]+=x;N[c+1]+=y;N[c+2]+=z;}
    for(let i=0;i<nv;i+=3){const l=1/(Math.hypot(N[i],N[i+1],N[i+2])||1);N[i]*=l;N[i+1]*=l;N[i+2]*=l;}}
  nghi(){for(let i=0;i<this.nb;i++){this.G.set(this.khop[i],i*3);}this.ma(0);}
  // khung xương: quat toàn cục so với tư thế nghỉ + vị trí khớp gốc; yaw quay cả người
  mau(clip,t){const c=this.j.clip[clip],n=c.khung;let x=t*c.fps;if(c.lap)x=((x%n)+n)%n;else x=Math.max(0,Math.min(n-1,x));const a=Math.floor(x),b=c.lap?(a+1)%n:Math.min(n-1,a+1);return {clip,a,b,f:x-a};}
  dat(ds,yaw=0,sua){ // ds: [{clip,t,w}] trộn nhiều động tác theo trọng số
    const nb=this.nb,Q=this.Q,q=[0,0,0,1],acc=new Float32Array(nb*4),tr=[0,0,0];let W=0;if(this.K)this.cof.fill(0);
    for(const d of ds){if(d.w<=0)continue;const s=this.mau(d.clip,d.t),R=this.r(d.clip),T=this.tt(d.clip);W+=d.w;
      for(let i=0;i<nb;i++){nlerp(q,R,(s.a*nb+i)*4,R,(s.b*nb+i)*4,s.f);const o=i*4,sg=(acc[o]*q[0]+acc[o+1]*q[1]+acc[o+2]*q[2]+acc[o+3]*q[3])<0?-d.w:d.w;for(let k=0;k<4;k++)acc[o+k]+=q[k]*sg;}
      for(let k=0;k<3;k++)tr[k]+=d.w*(T[s.a*3+k]*(1-s.f)+T[s.b*3+k]*s.f)/8000;if(d.dz)tr[2]+=d.w*d.dz;
      if(this.K){const C=this.c(d.clip);for(let k=0;k<this.K;k++)this.cof[k]+=d.w*(C[s.a*this.K+k]*(1-s.f)+C[s.b*this.K+k]*s.f);}}
    for(let i=0;i<nb;i++){const o=i*4,l=1/(Math.hypot(acc[o],acc[o+1],acc[o+2],acc[o+3])||1);for(let k=0;k<4;k++)Q[o+k]=acc[o+k]*l;}
    if(sua)sua(this);
    this.dungKhop([tr[0]/W,tr[1]/W,tr[2]/W]);this.traKiem();
    if(this.K){const m=this.soVai*3,{mu,bas,cof,P,P0,K}=this,sc=this.j.coSo.sc;P.set(mu);for(let k=0;k<K;k++){const v=cof[k]/W*sc[k],o=k*m;if(Math.abs(v)<1e-7)continue;for(let i=0;i<m;i++)P[i]+=v*bas[o+i];}for(let i=0;i<m;i++)P[i]+=P0[i];this.phapTuyen(this.vaiI);this.dongDinh=true;}
    this.ma(yaw);
  }
  r(k){return (this._r??={})[k]??=(()=>{const a=this.g('R_'+k),f=new Float32Array(a.length);for(let i=0;i<a.length;i++)f[i]=a[i]/32767;return f;})();}
  tt(k){return (this._t??={})[k]??=this.g('T_'+k);}
  c(k){return (this._c??={})[k]??=this.g('C_'+k);}
  dungKhop(root){const {Q,G,khop}=this,cha=this.j.cha;for(let i=0;i<this.nb;i++){const p=cha[i];if(p<0){G.set(root,i*3);continue;}const o=p*4,d=[khop[i][0]-khop[p][0],khop[i][1]-khop[p][1],khop[i][2]-khop[p][2]],r=this.xoay(Q,o,d);for(let k=0;k<3;k++)G[i*3+k]=G[p*3+k]+r[k];}}
  xoay(Q,o,v){const x=Q[o],y=Q[o+1],z=Q[o+2],w=Q[o+3],tx=2*(y*v[2]-z*v[1]),ty=2*(z*v[0]-x*v[2]),tz=2*(x*v[1]-y*v[0]);return [v[0]+w*tx+y*tz-z*ty,v[1]+w*ty+z*tx-x*tz,v[2]+w*tz+x*ty-y*tx];}
  // độ dời của gốc theo hướng trước mặt trong một động tác, tính từ khung đầu
  gocZ(clip,t){const s=this.mau(clip,t),T=this.tt(clip);return (T[s.a*3+2]*(1-s.f)+T[s.b*3+2]*s.f-T[2])/8000;}
  // quay đầu (và một phần cổ, ngực) theo hướng nhìn
  quayDau(y,x=0){const f=(k,a,b)=>{const o=this.ten[k]*4,Q=this.Q,sy=Math.sin(a/2),cy=Math.cos(a/2),q=[Q[o],Q[o+1],Q[o+2],Q[o+3]];Q[o]=cy*q[0]+sy*q[2];Q[o+1]=cy*q[1]+sy*q[3];Q[o+2]=cy*q[2]-sy*q[0];Q[o+3]=cy*q[3]-sy*q[1];};if(Math.abs(y)<.002)return;f('head',y);f('neck_01',y*.6);f('spine_03',y*.16);}
  ma(yaw){const cy=Math.cos(yaw),sy=Math.sin(yaw),{B,Q,G,khop}=this;this.yaw=yaw;const [np,nr]=this.nghieng??[0,0],cp=Math.cos(np),sp=Math.sin(np),cr=Math.cos(nr),sr=Math.sin(nr);
    for(let i=0;i<this.nb;i++){const o=i*4,h=khop[i],c=[this.xoay(Q,o,[1,0,0]),this.xoay(Q,o,[0,1,0]),this.xoay(Q,o,[0,0,1])],r=this.xoay(Q,o,h),t=[G[i*3]-r[0],G[i*3+1]-r[1],G[i*3+2]-r[2]];
      const f=v=>{const x=cr*v[0]-sr*v[1],y1=sr*v[0]+cr*v[1],y=cp*y1-sp*v[2],z=sp*y1+cp*v[2];return [cy*x+sy*z,y,-sy*x+cy*z];},a=f(c[0]),b=f(c[1]),d=f(c[2]),e=f(t);for(let k=0;k<3;k++){B[i*12+k*4]=a[k];B[i*12+k*4+1]=b[k];B[i*12+k*4+2]=d[k];B[i*12+k*4+3]=e[k];}}
  }
  // Kiếm: rut=1 nằm trong tay, rut=0 nằm ở chỗ mang (lưng hoặc hông).
  // Vỏ kiếm mượn xương Root: đi theo hông, ngả ngang khi ngồi (vo = góc nâng đuôi vỏ, radian).
  traKiem(){const v=this.j.vo,k=this.ten.kiem;if(!v||k===undefined)return;const {Q,G,khop}=this,o=v.x*4,p0q=[Q[o],Q[o+1],Q[o+2],Q[o+3]],sn=Math.sin((this.vo??0)/2),cs=Math.cos((this.vo??0)/2),a=[p0q[3]*sn+p0q[0]*cs,p0q[1]*cs+p0q[2]*sn,p0q[2]*cs-p0q[1]*sn,p0q[3]*cs-p0q[0]*sn],b=v.q;
    {const h=khop[v.x],d=this.xoay(Q,o,[v.p[0]-h[0],v.p[1]-h[1],v.p[2]-h[2]]);for(let i=0;i<4;i++)Q[i]=a[i];const e=this.xoay(Q,0,[v.p[0]-khop[0][0],v.p[1]-khop[0][1],v.p[2]-khop[0][2]]);for(let i=0;i<3;i++)G[i]=G[v.x*3+i]+d[i]-e[i];}
    if(this.rut>=1)return;
    const q=[a[3]*b[0]+a[0]*b[3]+a[1]*b[2]-a[2]*b[1],a[3]*b[1]-a[0]*b[2]+a[1]*b[3]+a[2]*b[0],a[3]*b[2]+a[0]*b[1]-a[1]*b[0]+a[2]*b[3],a[3]*b[3]-a[0]*b[0]-a[1]*b[1]-a[2]*b[2]];
    const h=khop[v.x],d=this.xoay(Q,o,[v.p[0]-h[0],v.p[1]-h[1],v.p[2]-h[2]]),p=[0,1,2].map(i=>G[v.x*3+i]+d[i]),r=this.rut,K=k*4;
    const nam=v.nam,hk=khop[k],e=[nam[0]-hk[0],nam[1]-hk[1],nam[2]-hk[2]],c0=this.xoay(Q,K,e),p0=[0,1,2].map(i=>G[k*3+i]+c0[i]);
    nlerp(this._q??=[0,0,0,1],q,0,Q,K,r);for(let i=0;i<4;i++)Q[K+i]=this._q[i];const c=this.xoay(Q,K,e);for(let i=0;i<3;i++)G[k*3+i]=p[i]*(1-r)+p0[i]*r-c[i];}
  diem(b,q){const o=b*12,B=this.B;return [B[o]*q[0]+B[o+1]*q[1]+B[o+2]*q[2]+B[o+3],B[o+4]*q[0]+B[o+5]*q[1]+B[o+6]*q[2]+B[o+7],B[o+8]*q[0]+B[o+9]*q[1]+B[o+10]*q[2]+B[o+11]];}
  // Tóc, chỉ đỏ, dải đai: sợi dẫn mô phỏng trực tiếp nên phản ứng với mọi cú xoay, dừng và gió.
  dongSoi(dt,vt=[0,0],gio=[0,0,0]){
    if(!this.soi.length)return;const h=1/120,tn=this.ten,kh=this.khop;let moi=!this.so;
    this.so??=this.soi.map((s,i)=>{const n=s.P.length,L=[];for(let k=1;k<n;k++)L.push(Math.hypot(s.P[k][0]-s.P[k-1][0],s.P[k][1]-s.P[k-1][1],s.P[k][2]-s.P[k-1][2]));return {x:new Float32Array(n*3),v:new Float32Array(n*3),L,vai:s.k===2?'toc':'dai',ph:i*2.1};});
    if(!moi&&Math.hypot(vt[0]-this.vtc[0],vt[1]-this.vtc[1])>1.2)moi=true;this.vtc=[vt[0],vt[1]];
    const W=(b,q)=>{const p=this.diem(b,q);p[0]+=vt[0];p[2]+=vt[1];return p;},hd=tn.head,c0=[(this.matTam[0][0]+this.matTam[1][0])/2,this.matTam[0][1]+.028,this.matTam[0][2]-.092];
    const khoi=[[W(hd,c0),W(hd,[c0[0],c0[1]-.045,c0[2]+.012]),.099],[W(tn.neck_01,[kh[tn.neck_01][0],kh[tn.neck_01][1]+.05,kh[tn.neck_01][2]]),W(tn.spine_03,[0,kh[tn.neck_01][1]-.05,kh[tn.neck_01][2]-.01]),.074],
      [W(tn.clavicle_l,[.135,kh[tn.upperarm_l][1]-.015,kh[tn.upperarm_l][2]]),W(tn.clavicle_r,[-.135,kh[tn.upperarm_l][1]-.015,kh[tn.upperarm_l][2]]),.092],[W(tn.spine_03,[.075,kh[tn.spine_03][1]+.02,.02]),W(tn.spine_03,[-.075,kh[tn.spine_03][1]+.02,.02]),.162],
      [W(tn.spine_01,[.05,kh[tn.spine_01][1]+.03,.02]),W(tn.spine_01,[-.05,kh[tn.spine_01][1]+.03,.02]),.150]];
    const chan=['l','r'].map(s=>[W(tn['thigh_'+s],kh[tn['thigh_'+s]]),W(tn['calf_'+s],kh[tn['calf_'+s]]),.142]).concat(['l','r'].map(s=>[W(tn['calf_'+s],kh[tn['calf_'+s]]),W(tn['foot_'+s],kh[tn['foot_'+s]]),.115]));
    const buoc=moi?50:Math.max(1,Math.min(10,Math.round(dt/h))),hh=moi?h:dt/buoc;
    this.soi.forEach((s,i)=>{const S=this.so[i],n=s.P.length,{x,v,L}=S,toc=S.vai==='toc',g=s.P.map(q=>W(s.x,q)),K=toc?khoi:(s.x===hd?khoi:chan),can=toc?4.2:4.6;
      if(moi)for(let k=0;k<n;k++){x.set(g[k],k*3);v.fill(0);}
      if(!S.g)S.g=g;const g0=S.g;S.g=g;
      for(let b=0;b<buoc;b++){const u=moi?1:(b+1)/buoc;this.tg+=hh/this.soi.length;
        for(let k=0;k<n;k++){const o=k*3;if(k<2){for(let a=0;a<3;a++)x[o+a]=(moi?g:g0)[k][a]*(1-u)+g[k][a]*u;continue;}
          const t=k/(n-1),rung=toc?.25:.7*t,w0=gio[0]+rung*Math.sin(this.tg*5.1+S.ph-k*.55),w1=gio[1]+rung*.5*Math.sin(this.tg*6.3+S.ph*1.7-k*.7),w2=gio[2]+rung*Math.sin(this.tg*4.3+S.ph*.6-k*.5),c=Math.min(1,can*hh*(.4+t));
          v[o]+=(w0-v[o])*c;v[o+1]+=(w1-v[o+1])*c-9.8*hh;v[o+2]+=(w2-v[o+2])*c;const cu=(toc?.085:.02)*(1-t)*(1-t);
          for(let a=0;a<3;a++){const q=x[o+a];x[o+a]+=v[o+a]*hh;x[o+a]+=((g0[k][a]*(1-u)+g[k][a]*u)-x[o+a])*cu;v[o+a]=q;}} // v tạm giữ vị trí cũ
        for(let r=0;r<2;r++)for(let k=1;k<n;k++){const a=k*3-3,c=k*3,dx=x[c]-x[a],dy=x[c+1]-x[a+1],dz=x[c+2]-x[a+2],l=Math.hypot(dx,dy,dz)||1e-6,e=(l-L[k-1])/l,wa=k-1<2?0:.35,wb=k<2?0:1-wa;x[a]+=dx*e*wa;x[a+1]+=dy*e*wa;x[a+2]+=dz*e*wa;x[c]-=dx*e*wb;x[c+1]-=dy*e*wb;x[c+2]-=dz*e*wb;}
        for(const [A,C,R] of K){const bx=C[0]-A[0],by=C[1]-A[1],bz=C[2]-A[2],bb=bx*bx+by*by+bz*bz||1e-9;for(let k=2;k<n;k++){const o=k*3,px=x[o]-A[0],py=x[o+1]-A[1],pz=x[o+2]-A[2],t=Math.max(0,Math.min(1,(px*bx+py*by+pz*bz)/bb)),dx=px-bx*t,dy=py-by*t,dz=pz-bz*t,d=Math.hypot(dx,dy,dz);if(d<R&&d>1e-6){const f=(R-d)/d;x[o]+=dx*f;x[o+1]+=dy*f;x[o+2]+=dz*f;}}}
        for(let k=2;k<n;k++){const o=k*3;if(x[o+1]<.01)x[o+1]=.01;for(let a=0;a<3;a++)v[o+a]=Math.max(-9,Math.min(9,(x[o+a]-v[o+a])/hh));}
      }
      // về không gian nghỉ của xương mang, rồi dựng ống dẹt quanh sợi dẫn
      const o=s.x*12,B=this.B,q=[];for(let k=0;k<n;k++){const a=x[k*3]-vt[0]-B[o+3],b=x[k*3+1]-B[o+7],c=x[k*3+2]-vt[1]-B[o+11];q.push([B[o]*a+B[o+4]*b+B[o+8]*c,B[o+1]*a+B[o+5]*b+B[o+9]*c,B[o+2]*a+B[o+6]*b+B[o+10]*c]);}
      const {P,N}=this,m=s.m;for(let k=0;k<n;k++){const a=q[Math.max(0,k-1)],b=q[Math.min(n-1,k+1)];let tx=b[0]-a[0],ty=b[1]-a[1],tz=b[2]-a[2],l=Math.hypot(tx,ty,tz)||1;tx/=l;ty/=l;tz/=l;
        const g=s.g,e=g[0]*tx+g[1]*ty+g[2]*tz;let nx=g[0]-e*tx,ny=g[1]-e*ty,nz=g[2]-e*tz;l=Math.hypot(nx,ny,nz)||1;nx/=l;ny/=l;nz/=l;const sx=ty*nz-tz*ny,sy=tz*nx-tx*nz,sz=tx*ny-ty*nx,w=s.w[k];
        for(let j=0;j<m;j++){const A=j/m*2*Math.PI,ca=Math.cos(A),sa=Math.sin(A),i3=(s.o+k*m+j)*3,z=sa*s.d;P[i3]=q[k][0]+(sx*ca+nx*z)*w;P[i3+1]=q[k][1]+(sy*ca+ny*z)*w;P[i3+2]=q[k][2]+(sz*ca+nz*z)*w;const ax=sx*ca*s.d+nx*sa,ay=sy*ca*s.d+ny*sa,az=sz*ca*s.d+nz*sa,r=-1/(Math.hypot(ax,ay,az)||1);N[i3]=ax*r;N[i3+1]=ay*r;N[i3+2]=az*r;}}
    });this.dongDinh=true;
  }
  khopTG(k){const i=this.ten[k]*3,cy=Math.cos(this.yaw),sy=Math.sin(this.yaw),x=this.G[i],z=this.G[i+2];return [cy*x+sy*z,this.G[i+1],-sy*x+cy*z];}
}
