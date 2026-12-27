// Tranh biết cử động: bức tranh giữ nguyên nét, bộ xương 3D (đi, chạy, trọng tâm, chạm đất) kéo các lớp tranh.
// Mỗi đỉnh lưới: vị trí đích theo xương 2D, cộng lò xo mềm cho tà áo, tay rủ, tóc và tua ngọc.
import {goc} from './nhan-vat.js';
import {pool,shadow} from '../../../ui/world/lighting.js';
import {PX,S,NGANG,gap,kep,tron,muot,cong,tru,doan,quanh,loXo} from './khop2d.js';
export {PX,taiTranh} from './khop2d.js';
const SAI=.84;                              // sải ngắn hơn khối 3D một chút: áo dài, bước vừa tà
export const CO=250*PX/64*SAI;                 // người vẽ nhỏ hơn thước mặt đất, nên sải chân co theo tỉ lệ này để bàn chân không trượt
const chieuP=(p,y,k=NGANG)=>{const c=Math.cos(y),s=Math.sin(y),X=c*p[0]+s*p[2],Z=-s*p[0]+c*p[2];return [X*S,(-p[1]+Z*k)*S];};
// mép trái, mép phải của lớp thân theo từng hàng lưới
function mepAo(l){if(l.ten!=='than'&&l.ten!=='sau')return {};let y0=1e9,y1=-1e9;for(let i=1;i<l.V.length;i+=2){y0=Math.min(y0,l.V[i]);y1=Math.max(y1,l.V[i]);}const m=Array.from({length:Math.round((y1-y0)/6)+1},()=>[1e9,-1e9]);for(let i=0;i<l.V.length;i+=2){const r=m[Math.round((l.V[i+1]-y0)/6)];r[0]=Math.min(r[0],l.V[i]);r[1]=Math.max(r[1],l.V[i]);}return {mep:m,y0};}
export class NguoiTranh{
  constructor(tranh,xuong){this.t=tranh;this.x=xuong;xuong.K=0;this.mat=0;this.guong=1;this.mo=1;this.xoay=1;this.trai=tranh.j.trai??0;
    this.lop=tranh.j.canh.map(c=>c.lop.map(l=>{const n=l.mem.length;return {...l,n,P:new Float32Array(n*2),D:new Float32Array(n*2),E:new Float32Array(n*2),U:new Float32Array(n*2),V0:Float32Array.from(l.V),dau:true,...mepAo(l)};}));
    xuong.dat([{clip:'dung',t:0,w:1}],0);const g=k=>{const i=xuong.ten[k]*3;return [xuong.G[i],xuong.G[i+1],xuong.G[i+2]];};this.dung=Object.fromEntries(['pelvis','neck_01','foot_l','foot_r','calf_l','calf_r'].map(k=>[k,g(k)]));this.tg=0;}
  // mat: 0 nhìn mặt, 1 nhìn lưng. canh: bức tranh đang dùng.
  get canh(){return this.mat+(this.guong<0?this.trai:0);}set canh(v){this.mat=v%2;}
  // n: NhanVat. o: {gio, vt:[dx,dy] độ dời màn hình trong khung hình này, theo pixel tranh}
  buoc(n,dt,o={}){
    this.tg+=dt;const h=this.x,y=goc(n.yaw),a=Math.abs(y);
    const cu=this.canh,cg=this.guong;if(Math.abs(y)>.12&&Math.abs(y)<3.02)this.guong=y<0?-1:1;if(this.mat===0&&a>1.72)this.mat=1;else if(this.mat===1&&a<1.42)this.mat=0;if(cu!==this.canh){this.lop[this.canh].forEach(l=>l.dau=true);if(this.trai)this.xua={canh:cu,guong:cg,u:0};}if(this.xua&&(this.xua.u+=dt/.09)>=1)this.xua=null;
    const C=this.t.j.canh[this.canh],K=C.khop,yp=C.yaw*Math.PI/180,yc=this.guong*y,yh=Math.abs(goc(yc))>Math.PI-.13?Math.PI-.13:yc;
    h.nghieng=[n.nga*.6,0];h.dat(n.tron(),0);h.nghieng=[0,0];const G=k=>{const i=h.ten[k]*3;return [h.G[i],h.G[i+1],h.G[i+2]];};
    const di=n.wDi,chay=n.wChay,yen=1-di,O=C.goc,D0=this.dung;
    // chậu hông: lên xuống, sang ngang, tính so với dáng đứng trong tranh
    const pel=G('pelvis'),q=chieuP([pel[0]-D0.pelvis[0]*yen,pel[1],pel[2]-D0.pelvis[2]],yh,.25),q0=chieuP([0,D0.pelvis[1],0],yh,.25),tho=Math.sin(this.tg*1.55),tho2=Math.sin(this.tg*1.55-.5);
    const le=C.le?(o.le??0):0,hoa=o.hoa??0,tr=o.tran??0,ra=o.ra??0,dh=[(q[0]-q0[0])*.9-16*hoa+26*ra-(C.le?.lui??0)*le,(q[1]-q0[1])*.9+34*hoa+88*tr],H=cong(K.hong,dh);
    // thân: độ ngả lấy từ cột sống của xương, chỉ dùng phần khác với lúc đứng
    const ne=G('neck_01'),v=chieuP([ne[0]-pel[0],ne[1]-pel[1],ne[2]-pel[2]],yh,.2),v0=chieuP([D0.neck_01[0]-D0.pelvis[0],D0.neck_01[1]-D0.pelvis[1],D0.neck_01[2]-D0.pelvis[2]],yh,.2);
    const nghi=(Math.atan2(v[0],-v[1])-Math.atan2(v0[0],-v0[1]))*(.35+.4*chay)+.025*di+(.19+(C.nga??0))*chay+.46*hoa+.16*tr+.045*ra+(C.le?.cui??0)*le,pt=2*Math.PI*n.pha,xoay=Math.cos(pt)*(.05*di+.05*chay*di);
    const B=[];B[0]=quanh(K.hong,nghi*.25,H);const lung=[B[0][0]*K.lung[0]+B[0][1]*K.lung[1]+B[0][4],B[0][2]*K.lung[0]+B[0][3]*K.lung[1]+B[0][5]];
    B[1]=quanh(K.lung,nghi,lung,1-xoay*.35,1+.0055*tho);const N=p=>[B[1][0]*p[0]+B[1][1]*p[1]+B[1][4],B[1][2]*p[0]+B[1][3]*p[1]+B[1][5]];
    const dau=N(K.dau),ngoanh=kep(n.nhinY*this.guong,-.6,.6);B[2]=quanh(K.dau,nghi*.35-.012*tho2*yen+(C.le?.dau??0)*le,dau,1-Math.abs(ngoanh)*.05);
    // tay: vung từ vai theo mặt phẳng trước sau của thân, khuỷu gập dần khi chạy
    const tay=(s,sg)=>{const ct=C.tay?.[s],xa=s==='t'&&!ct?.du,bt=ct?.bien??1,V=K['vai_'+s],E=K['khuyu_'+s],W=K['cotay_'+s],T=K['tay_'+s],cp=Math.cos(yp),sp=Math.sin(yp),ch=Math.cos(yp+(yh-yp)*.35),sh=Math.sin(yp+(yh-yp)*.35);
      const vung=sg*Math.cos(pt)*bt,t1=vung*(.26*di*(1-chay)+.46*chay)-(ct?.lui??.06)*chay+.012*tho*yen,t2=t1+(.10*di*(1-chay)*(1+vung)+((ct?.gap??.80)+.22*vung)*chay);
      const xo=(d,g)=>{let x=cp*d[0],z=sp*d[0],Y=-d[1];const c=Math.cos(g),s_=Math.sin(g),Y2=c*Y-s_*z*-1*0-s_*z,z2=-s_*Y+c*z;const X=ch*x+sh*z2,Z=-sh*x+ch*z2;return [X,-Y2+Z*.18-(-sp*x+cp*z)*.18];};
      // tay xa nấp sau thân: cẳng tay xoay ngay tại miệng tay áo
      const v1=N(V),ld=le&&C.le.tay===s;let e1=xa?N(E):cong(v1,xo(tru(E,V),t1)),w1=cong(e1,xo(tru(W,E),xa?t2*.55:t2)),h1=cong(w1,xo(tru(T,W),t2+.05));
      if(ld){const m=N(C.le.dich),LA=Math.hypot(...tru(E,V))*(C.le.ngan??1),LW=Math.hypot(...tru(W,E)),LT=Math.hypot(...tru(T,W)),kh=gap(v1,m,LA,LW+LT,C.le.ben??1),d=tru(m,kh),k=LW/(LW+LT),tr=(a,b)=>[tron(a[0],b[0],le),tron(a[1],b[1],le)];e1=tr(e1,kh);w1=tr(w1,[kh[0]+d[0]*k,kh[1]+d[1]*k]);h1=tr(h1,m);} // thi lễ: tay rảnh đưa sang áp lên tay cầm kiếm
      return {tren:doan(V,E,v1,e1,.7,1.08),duoi:doan(E,W,e1,w1,xa?.9:.62,1.08),ban:doan(W,T,w1,h1,.7,1.06),ru:quanh(E,t1*.30*-1*(this.canh?-1:1)*0,e1),dE:tru(e1,E)};};
    const Tp=tay('p',-1),Tt=tay('t',1);
    // chân: mắt cá, gối lấy thẳng từ xương, chiếu đúng mặt đất của game nên không trượt
    const chan=(s,r)=>{const co=p=>[p[0],p[1],p[2]*(1-(1-SAI)*di)],f=co(G('foot_'+r)),b0=G('ball_'+r),f0=G('foot_'+r),b=[b0[0],b0[1],f[2]+b0[2]-f0[2]],k=co(G('calf_'+r)),p0=D0['foot_'+r],A=K['cochan_'+s],M=K['mui_'+s],Q=K['goi_'+s],lA=cong(O,chieuP(p0,yp)),lQ=cong(O,chieuP(D0['calf_'+r],yp));
      const a1=cong(cong(O,chieuP(f,yh)),tru(A,lA).map(z=>z*yen)),k1=cong(cong(O,chieuP(k,yh,.3)),tru(Q,lQ).map(z=>z*yen));
      // mũi ủng: chạm đất thì nằm ngang, ghim xuống đất và gót xoay quanh mũi; trên không thì theo hướng bàn chân
      const d3=[b[0]-f[0],b[1]-f[1],b[2]-f[2]],ld=Math.hypot(...d3),lh=Math.hypot(d3[0],d3[2])||1,bay=muot(b[1],.02,.11),mr=[tron(d3[0]/lh,d3[0]/ld,bay),tron(0,d3[1]/ld,bay),tron(d3[2]/lh,d3[2]/ld,bay)],m3=chieuP([b[0]+mr[0]*ld*.7,b[1]+mr[1]*ld*.7,b[2]+mr[2]*ld*.7],yh),mc=cong(O,m3);
      const m1=[tron(mc[0],a1[0]+M[0]-A[0],yen*yen),tron(mc[1],a1[1]+M[1]-A[1],yen*yen)],gA=doan(A,M,a1,m1,.62,1.15),gM=doan(M,A,m1,a1,.62,1.15),bc=gA.map((v,i)=>tron(gM[i],v,Math.max(bay,yen)));
      const hx=cong(K['dui_'+s],dh);
      return {o:Y=>Y<=k1[1]?hx[0]+(k1[0]-hx[0])*kep((Y-hx[1])/Math.max(1,k1[1]-hx[1]),0,1):k1[0]+(a1[0]-k1[0])*kep((Y-k1[1])/Math.max(1,a1[1]-k1[1]),0,1),cang:doan(Q,A,k1,a1,.55,1.5),bchan:bc,d:[[dh[0],dh[1]],tru(k1,Q),tru(a1,A)]};};
    const Cp=chan('p','r'),Ct=chan('t','l');
    const I=[1,0,0,1,0,0],bo={than:[B[0],B[1],B[2],I,I,I,I,I,I],sau:[B[0],B[1],B[2],I,I,I,I,I,I],vo:[quanh(K.hong,nghi*.25+.05*Math.sin(pt)*di,H),I,I,I,I,I,I,I,I],tay_p:[I,I,I,Tp.tren,Tp.duoi,Tp.ban,Tp.ru,I,I],tay_t:[I,I,I,Tt.tren,Tt.duoi,Tt.ban,Tt.ru,I,I],tay_tr:[I,I,I,Tt.tren,Tt.duoi,Tt.ban,Tt.ru,I,I],chan_p:[I,I,I,I,I,I,I,Cp.cang,Cp.bchan],chan_t:[I,I,I,I,I,I,I,Ct.cang,Ct.bchan]};
    if(C.kiem){const g=(.045*Math.sin(pt-.6)*di+.05*Math.sin(2*pt)*chay-.05*chay+.006*tho2*yen),R=quanh(C.kiem,g,C.kiem),nhan=(A,B)=>[A[0]*B[0]+A[1]*B[2],A[0]*B[1]+A[1]*B[3],A[2]*B[0]+A[3]*B[2],A[2]*B[1]+A[3]*B[3],A[0]*B[4]+A[1]*B[5]+A[4],A[2]*B[4]+A[3]*B[5]+A[5]];bo.kiem=[nhan(B[0],R),nhan(B[1],R),I,I,I,I,I,I,I];} // bao kiếm đung đưa quanh tay cầm
    const [ux,uy]=(o.vt??[0,0]),wx=ux*this.guong,gio=o.gio??.35,hh=Math.max(dt,1e-3),nb=this.t.j.xuong.length,c0={tg:this.tg,wx,uy,bien:1.6*gio+.9*di+1.6*chay,nhip:2.1+1.8*di+3.2*chay,h:hh,gh:this.t.j.gau?27:46};
    const [TX,TY]=this.t.j.ta??[.66,.30]; // tà áo theo chân bao nhiêu phần, ngang và dọc
    const gau=this.t.j.gau; // tranh có gấu áo xé nhọn: phép nới tắt dần ở gấu. Bộ tranh cũ giữ hệ số đã cân bằng mắt
    for(const l of this.lop[this.canh]){l.an=l.ten==='tay_tr'?le<=.3:l.ten==='tay_t'&&C.le?.truoc?le>.3:false;const M=bo[l.ten],{V0,W,P,chan:c}=l;
      for(let i=0;i<l.n;i++){const x=V0[i*2],y=V0[i*2+1];let X=0,Y=0;for(let b=0;b<nb;b++){const w=W[i*nb+b];if(w){const m=M[b];X+=w*(m[0]*x+m[1]*y+m[4]);Y+=w*(m[2]*x+m[3]*y+m[5]);}}
        if(c){const w1=c[i*4],w2=c[i*4+2];if(w1+w2>.01){const f=(L,t)=>{const a=t<1?L.d[0]:L.d[1],b=t<1?L.d[1]:L.d[2],u=t<1?t:t-1;return [a[0]+(b[0]-a[0])*u-dh[0],a[1]+(b[1]-a[1])*u-dh[1]];},a=f(Cp,c[i*4+1]),b=f(Ct,c[i*4+3]);X+=TX*(w1*a[0]+w2*b[0]);Y+=TY*(w1*a[1]+w2*b[1]);}}
        if(gau&&c){const m=l.mem[i];X-=20*chay*m*m;Y-=9*chay*m*m;}
        loXo(l,i,X,Y,x,y,c0);}
      if(l.mep){ // tà áo luôn ôm ra ngoài đùi và gối vươn xa nhất: nới từng hàng vải, mép nới nhiều, giữa nới ít
        const nr=l.mep.length,xa=l.xa??=new Float32Array(nr*4),hang=l.hang??=Int32Array.from({length:l.n},(_,i)=>Math.round((V0[i*2+1]-l.y0)/6));xa.fill(0);for(let r=0;r<nr;r++){xa[r*4]=1e9;xa[r*4+1]=-1e9;}
        for(let i=0;i<l.n;i++){const r=hang[i]*4,x=P[i*2];if(x<xa[r])xa[r]=x;if(x>xa[r+1]){xa[r+1]=x;}}
        if(gau)for(let q=0;q<6;q++)for(const c of [0,1]){let t=xa[c];for(let r=1;r<nr-1;r++){const v=xa[r*4+c],w=xa[r*4+4+c];if(Math.abs(t)>1e8||Math.abs(w)>1e8){t=v;continue;}xa[r*4+c]=(t+2*v+w)/4;t=v;}}
        for(let r=0;r<nr;r++){const y=l.y0+r*6,k=gau?muot(K.hong[1]-6,K.hong[1]+50,y)*(1-muot(352,392,y)):muot(y,K.hong[1]-6,K.hong[1]+50)*(1-.42*muot(y,330,410));if(!k)continue;const Y=y+dh[1],a=Cp.o(Y),b=Ct.o(Y);xa[r*4+2]=Math.max(0,Math.max(a,b)+17+(gau?13*chay:0)-xa[r*4+1])*k*di;xa[r*4+3]=Math.max(0,xa[r*4]-Math.min(a,b)+12)*k*di;}
        for(let q=0;q<3;q++)for(const c of [2,3]){let t=xa[c];for(let r=1;r<nr-1;r++){const v=xa[r*4+c],z=(t+2*v+xa[r*4+4+c])/4;t=v;xa[r*4+c]=Math.max(z,v*.8);}}
        if(gau)for(let r=0;r<nr;r++){const k=1-muot(362,392,l.y0+r*6);xa[r*4+2]*=k;xa[r*4+3]*=k;}
        for(let i=0;i<l.n;i++){const r=hang[i]*4,g=(xa[r]+xa[r+1])/2,u=kep((P[i*2]-g)/Math.max(1,(xa[r+1]-xa[r])/2),-1,1);P[i*2]+=u>0?xa[r+2]*u**1.6:-xa[r+3]*(-u)**1.6;}}
      l.dau=false;}
  }
}
const VS=`#version 300 es
in vec2 p;in vec2 t;uniform vec4 uM;uniform vec3 uK;uniform vec2 uT;out vec2 v;out float vy;void main(){v=t*uT;vec2 q=p-uM.zw;vy=q.y;q=vec2(q.x*uM.x+q.y*uK.z,q.y*uM.y);gl_Position=vec4(uK.x*2.-1.+q.x*2.,1.-uK.y*2.-q.y*2.,0,1);}`;
const FS=`#version 300 es
precision mediump float;in vec2 v;in float vy;out vec4 o;uniform sampler2D tT;uniform vec4 uC;uniform float uB;void main(){vec4 c=texture(tT,v);if(uB>0.){float a=c.a*uB*(1.-smoothstep(-330.,-60.,-(-vy))*0.);o=vec4(vec3(.05,.075,.09)*a,a);return;}o=vec4(c.rgb*uC.rgb,c.a)*uC.a;}`;
// Vệt kiếm: nét bút lông khô kéo theo mũi kiếm. Sợi bút chạy dọc nét, mực cạn dần về đuôi, mép ngoài bắt sáng.
const VV=`#version 300 es
in vec4 a;uniform vec4 uM;uniform vec2 uK;out vec2 v;void main(){v=a.zw;vec2 q=a.xy*uM.xy;gl_Position=vec4(uK.x*2.-1.+q.x*2.,1.-uK.y*2.-q.y*2.,0,1);}`;
const FV=`#version 300 es
precision highp float;in vec2 v;out vec4 o;uniform vec4 uT;uniform vec3 uC;
float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
void main(){float s=v.x,f=v.y,t=uT.x,g=uT.y*90.;float to=n(vec2(s*2.2+g,f*17.)),min_=n(vec2(s*4.+g*2.,f*47.)),soi=.6*to+.4*min_;float a,sang;
 if(uT.w>1.5){float day=sin(3.1416*pow(s,2.1))*mix(1.,.45,t)+.02,d=abs(2.*f-1.)/day,loi=smoothstep(.30,.04,d),toa=smoothstep(1.,.3,d)*smoothstep(.46,.72,n(vec2(s*5.+g,f*38.))*.7+n(vec2(s*9.,f*80.))*.3);a=max(loi,toa*.6);sang=loi;a*=smoothstep(mix(-.05,1.05,t)-.10,mix(.35,1.35,t),s+.22*(soi-.5));}
 else{float kho=mix(.36,.70,pow(1.-s,1.1))+.34*t,than=smoothstep(.0,.6,f)*smoothstep(kho-.07,kho+.10,soi+.26*f-.04),loi=smoothstep(.70,.90,f)*smoothstep(1.,.965,f)*smoothstep(kho-.30,kho-.02,soi+.10);
  a=than*mix(.10,.44,f*f)+loi*.86*smoothstep(0.,.45,s);sang=loi*.95+than*f*f*.45;a*=smoothstep(mix(-.30,1.02,t),mix(.12,1.42,t),s+.34*(soi-.5));}
 a=clamp(a,0.,1.)*pow(1.-t,.7);vec3 c=mix(vec3(.70,.81,.74),vec3(1.,.995,.95),clamp(sang,0.,1.))*uC;o=vec4(c*a,a)*uT.z;}`;
export class HoaSiTranh{
  constructor(){const c=this.canvas=document.createElement('canvas'),gl=this.gl=c.getContext('webgl2',{alpha:true,premultipliedAlpha:true,antialias:true,preserveDrawingBuffer:true});if(!gl)throw new Error('Trình duyệt không hỗ trợ WebGL2');
    const p=this.p=gl.createProgram();for(const [t,s] of [[gl.VERTEX_SHADER,VS],[gl.FRAGMENT_SHADER,FS]]){const h=gl.createShader(t);gl.shaderSource(h,s);gl.compileShader(h);if(!gl.getShaderParameter(h,gl.COMPILE_STATUS))throw new Error(gl.getShaderInfoLog(h));gl.attachShader(p,h);}gl.bindAttribLocation(p,0,'p');gl.bindAttribLocation(p,1,'t');gl.linkProgram(p);gl.useProgram(p);
    this.u=Object.fromEntries(['uM','uK','uT','tT','uC','uB'].map(k=>[k,gl.getUniformLocation(p,k)]));this.kho=new WeakMap();this.anh=new WeakMap();gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);}
  // Vẽ riêng vệt kiếm lên khung trong suốt; trả null khi không có vệt
  veVet(g,{rong,cao,tiLe,chan=[.5,.84],mau=[1,1,1],vet=1}){const l=g.luoiVet?.();if(!l)return null;const gl=this.gl;
    if(!this.pv){const p=this.pv=gl.createProgram();for(const [t,s] of [[gl.VERTEX_SHADER,VV],[gl.FRAGMENT_SHADER,FV]]){const h=gl.createShader(t);gl.shaderSource(h,s);gl.compileShader(h);if(!gl.getShaderParameter(h,gl.COMPILE_STATUS))throw new Error(gl.getShaderInfoLog(h));gl.attachShader(p,h);}gl.bindAttribLocation(p,0,'a');gl.linkProgram(p);this.uv=Object.fromEntries(['uM','uK','uT','uC'].map(k=>[k,gl.getUniformLocation(p,k)]));this.vv=gl.createVertexArray();this.bv=gl.createBuffer();gl.bindVertexArray(this.vv);gl.bindBuffer(gl.ARRAY_BUFFER,this.bv);gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,4,gl.FLOAT,false,0,0);}
    if(this.canvas.width!==rong||this.canvas.height!==cao){this.canvas.width=rong;this.canvas.height=cao;}gl.viewport(0,0,rong,cao);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT);gl.useProgram(this.pv);gl.bindVertexArray(this.vv);gl.bindBuffer(gl.ARRAY_BUFFER,this.bv);gl.bufferData(gl.ARRAY_BUFFER,l.o,gl.DYNAMIC_DRAW);
    gl.uniform4f(this.uv.uM,tiLe/rong*g.guong,tiLe/cao,0,0);gl.uniform2f(this.uv.uK,...chan);gl.uniform4f(this.uv.uT,Math.min(1,l.tuoi),l.hat,vet,l.kieu??1);gl.uniform3f(this.uv.uC,...mau.map(v=>Math.min(1,v*1.05)));gl.drawArrays(gl.TRIANGLE_STRIP,0,l.n);gl.bindVertexArray(null);return this.canvas;}
  tex(im){let t=this.anh.get(im);const gl=this.gl;if(!t){t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,true);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA8,gl.RGBA,gl.UNSIGNED_BYTE,im);gl.generateMipmap(gl.TEXTURE_2D);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);this.anh.set(im,t);}return t;}
  gpu(l,j){let m=this.kho.get(l);if(m)return m;const gl=this.gl;m={v:gl.createVertexArray(),p:gl.createBuffer()};gl.bindVertexArray(m.v);gl.bindBuffer(gl.ARRAY_BUFFER,m.p);gl.bufferData(gl.ARRAY_BUFFER,l.P,gl.DYNAMIC_DRAW);gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0);
    const T=new Float32Array(l.n*2),ox=l.at?l.at[0]:(l.o%j.cot)*j.o[0],oy=l.at?l.at[1]:Math.floor(l.o/j.cot)*j.o[1];for(let i=0;i<l.n;i++){T[i*2]=ox+(l.V[i*2]+j.pad)*j.k;T[i*2+1]=oy+(l.V[i*2+1]+j.pad)*j.k;}const b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,T,gl.STATIC_DRAW);gl.enableVertexAttribArray(1);gl.vertexAttribPointer(1,2,gl.FLOAT,false,0,0);
    const i=gl.createBuffer();gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,i);gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,new Uint16Array(l.F),gl.STATIC_DRAW);m.n=l.F.length;gl.bindVertexArray(null);this.kho.set(l,m);return m;}
  // rong, cao: khung px; tiLe: px màn hình trên một px tranh; chan: điểm chân (tỉ lệ khung)
  ve(g,{rong,cao,tiLe,chan=[.5,.84],bong=0,nghieng=-.5,bet=.34,mau=[1,1,1],canh=g.canh,guong=g.guong}){const gl=this.gl,j=g.t.j,u=this.u,c=j.canh[canh];if(this.canvas.width!==rong||this.canvas.height!==cao){this.canvas.width=rong;this.canvas.height=cao;}
    gl.viewport(0,0,rong,cao);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT);gl.useProgram(this.p);gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,this.tex(g.t.im));gl.uniform1i(u.tT,0);gl.uniform2f(u.uT,1/j.anh[0],1/j.anh[1]);
    for(const l of g.lop[canh]){const m=this.gpu(l,j);gl.bindBuffer(gl.ARRAY_BUFFER,m.p);gl.bufferSubData(gl.ARRAY_BUFFER,0,l.P);}
    const sx=tiLe/rong*guong,sy=tiLe/cao,luot=(B,my,kx)=>{gl.uniform4f(u.uM,sx,sy*my,c.goc[0],c.goc[1]);gl.uniform3f(u.uK,chan[0],chan[1],kx);gl.uniform1f(u.uB,B);for(const l of g.lop[canh]){if(l.an)continue;const m=this.gpu(l,j),t=l.toi??1;if(!B)gl.uniform4f(u.uC,mau[0]*t,mau[1]*t,mau[2]*t,1);gl.bindVertexArray(m.v);gl.drawElements(gl.TRIANGLES,m.n,gl.UNSIGNED_SHORT,0);}};
    gl.uniform4f(u.uC,...mau,1);if(bong>0){gl.disable(gl.BLEND);gl.enable(gl.BLEND);gl.blendEquation(gl.MAX);luot(bong,bet,nghieng*tiLe/rong);gl.blendEquation(gl.FUNC_ADD);}
    luot(0,1,0);gl.bindVertexArray(null);return this.canvas;}
}
// Đặt người vào cảnh của game: khung vừa đủ cho cả bóng, bóng đổ cùng hướng và cùng độ dài với cây cối (castShadow), tiếp đất bằng đúng hai lớp bóng mà game dùng cho mọi người trong làng.
export function datVaoCanh(ctx,nt,hst,{q,ph,troi,mau,cao:tren=496}){
  const len=ph.length,tiLe=PX*q,trai=300,phai=Math.max(300,Math.ceil(70+.46*len*430)),duoi=Math.max(124,Math.ceil(30+.22*len*430)),rong=Math.ceil((trai+phai)*tiLe),cao=Math.ceil((tren+duoi)*tiLe),cx=trai/(trai+phai),san=tren/(tren+duoi),m=1-.5*troi.cover;
  pool(ctx,6*len,3,33,11,'#14222b',ph.shadow*m);shadow(ctx,22,6,.50);shadow(ctx,12,3.4,.40);
  ctx.imageSmoothingQuality='high';nt.ve(ctx,hst,{rong,cao,tiLe,chan:[cx,san],bong:ph.shadow*1.1*(1-troi.cover*.74),nghieng:-.46*len,bet:-.22*len,mau},cv=>ctx.drawImage(cv,-rong/q*cx,-cao/q*san,rong/q,cao/q));}
