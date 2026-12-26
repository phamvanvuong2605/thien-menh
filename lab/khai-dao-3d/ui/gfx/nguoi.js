// Thân người: chân tay từ lưới CC0, đầu, áo, tóc, nón, kiếm dựng bằng mã; vải mô phỏng theo gió.
import {XUONG,NB,ID,NAM,LUOI,NGHI,NGHI1,Dang,theGioi,m4,nhan,tq,diem,huong,haiKhop,quayTheo} from './xuong.js';
import {Vai} from './vai.js';
import {TAU,clamp,lerp,smooth} from '../../game/toan.js';
const g1=(v,c,s)=>Math.exp(-(((v-c)/s)**2));
const nut=(P,v)=>{let i=0;while(i<P.length-2&&v>P[i+1][0])i++;const a=P[i],b=P[i+1],t=clamp((v-a[0])/(b[0]-a[0])),s=t*t*(3-2*t);return a.slice(1).map((e,k)=>lerp(e,b[k+1],s));};
export const MA={ao:0,trong:1,da:2,toc:3,quan:4,giay:5,non:6,thep:7,bao:8,dai:9,mat:10,tua:11};
class Dung{ // gom đỉnh có xương
  constructor(){this.p=[];this.n=[];this.uv=[];this.j=[];this.w=[];this.m=[];this.ix=[];}
  get so(){return this.p.length/3;}
  dinh(p,uv,bones,m,n=[0,0,0]){this.p.push(...p);this.n.push(...n);this.uv.push(...uv);const b=Object.entries(bones);for(let i=0;i<4;i++){this.j.push(b[i]?ID[b[i][0]]:0);this.w.push(b[i]?Math.round(b[i][1]*255):0);}this.m.push(m);return this.so-1;}
  luoi(cot,hang,f,m,dao=false){const b=this.so;for(let j=0;j<=hang;j++)for(let i=0;i<=cot;i++){const u=i/cot,v=j/hang,r=f(u,v);this.dinh(r[0],[u,v],r[1],typeof m==='function'?m(u,v):m);}
    const x0=this.ix.length;for(let j=0;j<hang;j++)for(let i=0;i<cot;i++){const a=b+j*(cot+1)+i,c=a+cot+1;dao?this.ix.push(a,a+1,c,a+1,c+1,c):this.ix.push(a,c,a+1,a+1,c,c+1);}
    // pháp tuyến mượt, nối mép u=0/1
    const N=new Float64Array((this.so-b)*3);for(let k=x0;k<this.ix.length;k+=3){const [A,B,C]=[0,1,2].map(e=>this.ix[k+e]),q=e=>this.p.slice(e*3,e*3+3),a=q(A),bb=q(B),c=q(C),u=bb.map((v,i)=>v-a[i]),w=c.map((v,i)=>v-a[i]),n=[u[1]*w[2]-u[2]*w[1],u[2]*w[0]-u[0]*w[2],u[0]*w[1]-u[1]*w[0]];for(const e of [A,B,C])for(let i=0;i<3;i++)N[(e-b)*3+i]+=n[i];}
    const S=cot+1;for(let j=0;j<=hang;j++){const a=j*S*3,c=(j*S+cot)*3;if(Math.hypot(...[0,1,2].map(i=>this.p[b*3+a+i]-this.p[b*3+c+i]))<1e-3)for(let i=0;i<3;i++)N[a+i]=N[c+i]=N[a+i]+N[c+i];}
    for(let e=0;e<this.so-b;e++){const l=Math.hypot(N[e*3],N[e*3+1],N[e*3+2])||1;for(let i=0;i<3;i++)this.n[(b+e)*3+i]=N[e*3+i]/l;}return this;}
}
// Đầu: hàm bán kính theo góc (0 là mặt trước) và độ cao cằm→đỉnh.
const RONGD=[[-.35,.052],[-.12,.052],[0,.036],[.07,.050],[.2,.0625],[.36,.0705],[.52,.0745],[.68,.0775],[.82,.0715],[.93,.050],[1,.004]],TRUOC=[[-.35,.030],[-.12,.036],[-.02,.074],[.06,.088],[.2,.0885],[.36,.0885],[.5,.0865],[.62,.0935],[.76,.090],[.88,.068],[.96,.038],[1,.004]],SAU=[[-.35,.056],[-.05,.058],[.12,.066],[.3,.086],[.5,.101],[.66,.106],[.8,.096],[.92,.062],[1,.004]];
function dau(d,{gioiTinh=0,non=true,bui=true}){
  const O=[0,1.582,-.004],HD=.246,B={Head:1};
  d.luoi(56,46,(u,v)=>{const a=(u-.5)*TAU,y=lerp(-.35,1,Math.pow(v,.92)),[w]=nut(RONGD,y),[f]=nut(TRUOC,y),[b]=nut(SAU,y),s=Math.sin(a),c=Math.cos(a),zr=c>0?f:b,pw=c>0?.86:1;let x=Math.sign(s)*Math.pow(Math.abs(s),pw)*w,z=c*zr;const A=Math.abs(a);
    const mui=g1(a,0,.155)*(smooth(.60,.40,y)*smooth(.265,.31,y)*(.010+.016*smooth(.56,.33,y)));z+=mui;z+=g1(a,0,.09)*.004*g1(y,.52,.12);
    z-=.0085*g1(A,.44,.19)*g1(y,.50,.055);z+=.0045*g1(A,.42,.3)*g1(y,.585,.04);                 // hốc mắt, gờ mày
    z+=.0055*g1(a,0,.26)*g1(y,.215,.022)+.0065*g1(a,0,.22)*g1(y,.165,.022)-.005*g1(a,0,.24)*g1(y,.189,.008);   // môi
    z-=.004*g1(a,0,.3)*g1(y,.105,.03);const go=.004*g1(A,.95,.25)*g1(y,.38,.1);x+=Math.sign(s)*go;z+=go*.5;
    const vien=.80-.05*g1(a,0,.25)-smooth(.75,1.25,A)*.34-smooth(1.5,2.1,A)*.42,toc=smooth(vien,vien+.035,y);const ph=toc*(.0085+.0025*Math.sin(a*26+y*9));x+=s*ph;z+=c*ph;
    return[[O[0]+x,O[1]+y*HD+ph*.7*smooth(.7,1,y),O[2]+z],y<-.05?{Head:.55,neck_01:.45}:B];},MA.mat);
  // tai
  for(const s of [-1,1])d.luoi(8,6,(u,v)=>{const a=u*TAU,r=Math.sin(v*Math.PI);return[[s*(.0735+.012*Math.cos(v*Math.PI)*0+.010*r*Math.max(0,Math.cos(a))+.004),O[1]+HD*.43+Math.sin(a)*.026*r+.004*Math.cos(v*3.1),-.006+Math.cos(a)*.014*r-.01*(v-.5)],B];},MA.da,s<0);
  if(bui){d.luoi(16,10,(u,v)=>{const a=u*TAU,p=v*Math.PI,r=.036*(1+.06*Math.sin(a*5+v*8));return[[Math.sin(p)*Math.cos(a)*r,O[1]+HD*1.02+Math.cos(p)*r*1.05,-.034+Math.sin(p)*Math.sin(a)*r],B];},MA.toc);
    d.luoi(14,2,(u,v)=>{const a=-u*TAU;return[[Math.cos(a)*.030,O[1]+HD*.925+v*.016,-.033+Math.sin(a)*.030],B];},MA.dai);
    d.luoi(6,4,(u,v)=>{const a=u*TAU,x=lerp(-.085,.085,v);return[[x,O[1]+HD*1.0+Math.cos(a)*.0035,-.034+Math.sin(a)*.0035],B];},MA.thep);}
  if(non){const ng=-.10,y0=O[1]+HD*.80,H=.158,R=.292;const q=(a,r,h)=>{const x=Math.cos(a)*r,z0=Math.sin(a)*r,y1=h,cs=Math.cos(ng),sn=Math.sin(ng);return[x,y0+y1*cs-z0*sn,-.012+y1*sn+z0*cs];};
    d.luoi(48,9,(u,v)=>{const r=v*R,h=H*(1-Math.pow(v,.93))+.006*Math.sin(v*Math.PI)-.002*Math.cos(u*TAU*16)*v;return[q(-u*TAU,r+1e-4,h+.03),B];},MA.non);
    d.luoi(48,3,(u,v)=>{const r=R*(1-v*.8),h=H*(1-Math.pow(1-v*.8,.93))-(v===0?0:.014);return[q(-u*TAU,r,h+.03),B];},MA.non+.5);}
}
function thanAo(d,k){
  const R=[[.80,.158,.128,.0],[.90,.150,.120,-.004],[.985,.136,.106,-.008],[1.03,.130,.100,-.008],[1.10,.137,.104,-.004],[1.20,.152,.114,0],[1.30,.170,.121,.002],[1.38,.180,.116,-.004],[1.435,.168,.098,-.012],[1.475,.112,.080,-.012],[1.500,.074,.068,-.008],[1.535,.063,.063,-.002]];
  const tr=y=>{const P=[[.80,{pelvis:1}],[.98,{pelvis:.75,spine_01:.25}],[1.06,{pelvis:.25,spine_01:.75}],[1.17,{spine_01:.45,spine_02:.55}],[1.28,{spine_02:.6,spine_03:.4}],[1.36,{spine_03:1}],[1.47,{spine_03:.8,neck_01:.2}],[1.54,{spine_03:.35,neck_01:.65}]];let i=0;while(i<P.length-2&&y>P[i+1][0])i++;const t=clamp((y-P[i][0])/(P[i+1][0]-P[i][0])),o={};for(const [b,w] of Object.entries(P[i][1]))o[b]=(o[b]||0)+w*(1-t);for(const [b,w] of Object.entries(P[i+1][1]))o[b]=(o[b]||0)+w*t;return o;};
  d.luoi(40,26,(u,v)=>{const a=(u-.5)*TAU,y=lerp(.80,1.535,v),[w,f,z]=nut(R,y),s=Math.sin(a),c=Math.cos(a);const vai=smooth(1.30,1.42,y)*smooth(1.5,1.43,y)*Math.pow(Math.abs(s),6)*.02;return[[(Math.sign(s)*Math.pow(Math.abs(s),.9)*(w*k+vai)),y-smooth(.5,1,Math.abs(s))*smooth(1.36,1.46,y)*.02,z+c*f*(c<0?1.02:1)],tr(y)];},MA.ao);
  // đai lưng
  d.luoi(36,4,(u,v)=>{const a=(u-.5)*TAU,y=lerp(.965,1.058,v),[w,f,z]=nut(R,y),e=.010+.004*Math.sin(v*Math.PI);return[[Math.sin(a)*(w*k+e),y,z+Math.cos(a)*(f+e)],{pelvis:.5,spine_01:.5}];},MA.dai);
  // tay áo trên và bao cổ tay
  for(const s of [-1,1]){const S=s>0?'_l':'_r';
    d.luoi(18,16,(u,v)=>{const a=u*TAU*s,x=lerp(.108,.53,v),r=nut([[.108,.088],[.17,.080],[.28,.066],[.40,.062],[.47,.064],[.53,.066]],x)[0],w=smooth(.12,.215,x),e=smooth(.42,.51,x);const b={};b.spine_03=(1-w)*.55;b['clavicle'+S]=(1-w)*.45;b['upperarm'+S]=w*(1-e);b['lowerarm'+S]=w*e;for(const q in b)if(b[q]<.004)delete b[q];
      return[[s*x,1.441-.006*(1-w)+Math.cos(a)*r*(1+.05*(1-w)),-.066+Math.sin(a)*r+.03*(1-w)],b];},MA.ao);
    d.luoi(14,6,(u,v)=>{const a=u*TAU*s,x=lerp(.50,.745,v),r=lerp(.047,.036,v)*(1+.05*Math.sin(v*22));return[[s*x,1.441+Math.cos(a)*r,-.067+Math.sin(a)*r*.95],{['lowerarm'+S]:1}];},MA.trong);}
}
function tayChan(d){
  const giu=/^(hand|thigh|calf|foot|ball)/,ten=i=>XUONG[i].n,map=new Map(),{pos,nor,j,w,i:ix}=LUOI,chu=v=>{let b=0;for(let k=1;k<4;k++)if(w[v*4+k]>w[v*4+b])b=k;return ten(j[v*4+b]);};
  const lay=v=>{if(map.has(v))return map.get(v);const t=chu(v),no=/thigh/.test(t)?.016:/calf/.test(t)?.012:/foot|ball/.test(t)?.006:0,b={};let s=0;for(let k=0;k<4;k++)if(w[v*4+k]){b[ten(j[v*4+k])]=(b[ten(j[v*4+k])]||0)+w[v*4+k];s+=w[v*4+k];}for(const q in b)b[q]/=s;const n=[0,1,2].map(k=>nor[v*3+k]/127),p=[0,1,2].map(k=>pos[v*3+k]+n[k]*no),y=p[1];
    const id=d.dinh(p,[p[0]*3,y],b,/hand/.test(t)?MA.da:(/foot|ball/.test(t)||y<.36)?MA.giay:MA.quan,n);map.set(v,id);return id;};
  for(let t=0;t<ix.length;t+=3){const a=[ix[t],ix[t+1],ix[t+2]];if(a.every(v=>giu.test(chu(v))))d.ix.push(...a.map(lay));}
}
const cheo=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],don=a=>{const l=Math.hypot(...a);return a.map(v=>v/l);};
export function truKiem(){ // hệ trục kiếm trong lòng tay phải: gốc, dọc lưỡi, ngang lưỡi, mặt phẳng
  const g=NAM.r,y=don(g.truc.map((v,i)=>v+.30*g.ngon[i])),z=don(cheo(y,g.ngon)),x=cheo(y,z);return{p:g.p,x,y,z};}
export function luoiKiem(d,at,m=[MA.thep,MA.bao],bone,dai=.80,luoi=true){ // kiếm hai lưỡi: at(x,y,z) đổi tọa độ kiếm → tọa độ xương nghỉ
  const B=bone,H=(y,w,t)=>[[w,0],[0,t],[-w,0],[0,-t],[w,0]].map(e=>[e[0],y,e[1]]);
  const ong=(P,mm)=>{const N=P.length-1;d.luoi(4,N,(u,v)=>{const r=P[Math.round(v*N)],q=H(...r)[Math.round(u*4)];return[at(...q),B];},mm);};
  if(luoi)ong([[.075,.0165,.0042],[.3,.0155,.0040],[.6,.0142,.0036],[dai-.06,.0128,.0032],[dai-.02,.0085,.0024],[dai+.03,.0004,.0004]],m[0]);
  ong([[.045,.012,.010],[.052,.046,.013],[.070,.050,.012],[.080,.016,.010]],MA.dai);ong([[-.085,.0125,.011],[-.04,.0135,.012],[0,.0125,.0115],[.046,.0135,.012]],m[1]);ong([[-.108,.002,.002],[-.102,.017,.015],[-.088,.018,.016],[-.082,.010,.009]],MA.dai);
}
const VAI={
  ao:[.085,.155,.185],trong:[.50,.475,.41],da:[.52,.345,.25],toc:[.028,.03,.038],quan:[.06,.075,.095],giay:[.05,.042,.038],non:[.46,.345,.18],thep:[.62,.68,.72],bao:[.12,.07,.05],dai:[.36,.075,.05],mat:[.52,.35,.255],tua:[.42,.075,.05]};
export {VAI as BANGMAU};
let vatThan=null;
function vatNguoi(M,bang){
  const u={uB:{value:Array.from({length:NB},()=>new M.T.Matrix4())},uBang:{value:Object.values({...VAI,...bang}).map(c=>new M.T.Vector3(...c))},uAnh:{value:new M.T.Vector4(0,0,0,0)},uMat:{value:1}};
  const mau=/* glsl */`int mi=int(floor(vM+.01));alb=uBang[mi];vec3 q=vQ;
   if(mi==0){float g=nz(vUv*vec2(3.,.7)).a;alb*=.82+.36*g; // giao lĩnh: hai vạt chéo ngực
     if(vC.x>.5&&vQ.z>-.03){float y=vQ.y,x=vQ.x,x1=mix(-.105,.052,(y-1.05)/.44),x2=mix(.004,-.052,(y-1.355)/.135);
       if(y>1.355&&x<x1&&x>x2)alb=mix(uBang[1]*.86,uBang[2],smoothstep(1.425,1.435,y)*step(abs(x),.030));
       float b1=smoothstep(.0205,.0165,abs(x-x1))*step(1.05,y),b2=smoothstep(.0185,.0145,abs(x-x2))*step(1.35,y)*step(x,x1);alb=mix(alb,uBang[1],max(b1,b2));alb*=1.-.45*smoothstep(.004,.0,abs(abs(x-x1)-.0205))*step(1.05,y);}
     if(vC.x>.5&&vQ.y>1.478)alb=uBang[1]*.95;}
   else if(mi==6){float a=vUv.x*6.2832,r=vUv.y;if(fract(vM)>.2){alb*=.36;ink=.6;}else{float la=abs(fract(vUv.x*32.)-.5);float so=nz(vec2(vUv.x*9.,r*.35)).a;alb*=.70+.55*so;alb*=mix(.72,1.,smoothstep(.02,.10,la));alb*=mix(.74,1.,smoothstep(.0,.05,abs(fract(r*5.)-.5)));alb=mix(alb,vec3(.10,.09,.08),smoothstep(.965,.98,r));}}
   else if(mi==10){float a=(vUv.x-.5)*6.2832,y=mix(-.35,1.,pow(vUv.y,.92)),A=abs(a);float vien=.80-.05*exp(-pow(a/.25,2.))-smoothstep(.75,1.25,A)*.34-smoothstep(1.5,2.1,A)*.42;float toc=smoothstep(vien,vien+.02,y+.012*sin(a*40.));
     alb=mix(alb,alb*vec3(1.08,.80,.74),exp(-pow((A-.55)/.2,2.)-pow((y-.33)/.07,2.))*.5);
     float ex=(A-.43)/.175;float mat=uMat;float my=y-.500+ex*ex*.012-.004*ex;float mi1=smoothstep(.010,.004,abs(my))*step(abs(ex),1.);
     float ho=smoothstep(1.,.8,length(vec2(ex*1.02,(y-.490)/.024)));if(mat>.5){alb=mix(alb,vec3(.72,.70,.66),ho);float ir=smoothstep(.36,.28,length(vec2(ex*1.0,(y-.491)/.062)));alb=mix(alb,vec3(.035,.028,.026),ir*ho);}
     alb=mix(alb,vec3(.05,.04,.04),mi1);float br=smoothstep(.013,.006,abs(y-.588-.016*(1.-pow((A-.40)/.30,2.))+.012*smoothstep(.45,.75,A)))*smoothstep(.72,.62,A)*smoothstep(.13,.20,A);alb=mix(alb,uBang[3]*1.4,br*.92);
     float moi=smoothstep(.030,.016,abs(y-.190))*smoothstep(.30,.20,A);alb=mix(alb,vec3(.42,.17,.15),moi*.72);alb=mix(alb,vec3(.16,.06,.06),smoothstep(.0055,.002,abs(y-.189))*smoothstep(.30,.24,A));
     alb=mix(alb,uBang[3]*(.7+.9*nz(vec2(a*3.,y*.4)).a),toc);ink=mix(.55,1.,toc);}
   else if(mi==3){alb*=.6+1.1*nz(vec2(vUv.x*5.,vUv.y*.3)).a;}
   else if(mi==7){float sp=pow(max(dot(reflect(-uSun,n),normalize(uCam-vP)),0.),24.);alb*=.75+.5*n.y;phat+=vec3(1.,.97,.9)*sp*.8;}
   else if(mi==4||mi==5){alb*=.72+.6*nz(vUv*vec2(1.2,2.4)).b;}
   else alb*=.8+.4*nz(vUv*2.).b;
   phat+=uAnh.rgb*uAnh.a*pow(1.-abs(dot(n,normalize(uCam-vP))),2.2);`;
  const kd='in vec4 bj;in vec4 bw;in float mt;in float th;uniform mat4 uB[22];out float vM;out vec3 vQ;',dinh='vec4 bq=bw/dot(bw,vec4(1.));mat4 bm=uB[int(bj.x+.5)]*bq.x+uB[int(bj.y+.5)]*bq.y+uB[int(bj.z+.5)]*bq.z+uB[int(bj.w+.5)]*bq.w;vQ=P;vM=mt;vC.x=th;P=(bm*vec4(P,1.)).xyz;N=mat3(bm)*N;';
  const than=M.vatLieu({khaiDinh:kd,dinh,u,side:M.T.DoubleSide,khaiMau:'in float vM;in vec3 vQ;uniform vec3 uBang[12];uniform vec4 uAnh;uniform float uMat;',mau});
  const vai=M.vatLieu({khaiDinh:'in float ma;out float vM;',dinh:'vM=ma;',u,side:M.T.DoubleSide,khaiMau:'in float vM;uniform vec3 uBang[12];uniform vec4 uAnh;',mau:/* glsl */`int mi=int(vM+.5);bool tr=false;
   if(mi==3){alb=uBang[3]*(.55+1.3*nz(vec2(vUv.x*2.2,vUv.y*.22)).a);}
   else if(mi==9||mi==11){alb=uBang[mi]*(.8+.35*nz(vUv*vec2(1.,3.)).b);alb=mix(alb,uBang[1]*.7,smoothstep(.93,.95,vUv.y)*.6);}
   else{alb=uBang[mi]*(.80+.42*nz(vUv*vec2(2.,.9)).a);if(!gl_FrontFacing)alb=mix(alb,uBang[1]*.62,.65);float h=smoothstep(.915,.93,vUv.y);alb=mix(alb,uBang[0]*.42,h);alb=mix(alb,uBang[1]*.75,smoothstep(.012,.006,abs(vUv.y-.905)));}
   ao=mix(.62,1.,smoothstep(.0,.35,vUv.y));phat+=uAnh.rgb*uAnh.a*pow(1.-abs(dot(n,normalize(uCam-vP))),2.2);`});
  return{than,vai,u};
}
export function taoNguoi(M,{bang={},non=true,kiem=true,toc=1,rong=1,ngan=0,ten=''}={}){
  const T=M.T,d=new Dung();thanAo(d,rong);const soThan=(41*27);tayChan(d);dau(d,{non,bui:true});
  const K=truKiem(),Rr=NGHI[ID.hand_r],kd=new Dung();
  const g=new T.BufferGeometry(),dat=(d)=>{const g=new T.BufferGeometry(),A=(n,a,s)=>g.setAttribute(n,new T.BufferAttribute(a,s));A('position',new Float32Array(d.p),3);A('normal',new Float32Array(d.n),3);A('uv',new Float32Array(d.uv),2);A('bj',new Uint8Array(d.j),4);g.setAttribute('bw',new T.BufferAttribute(new Uint8Array(d.w),4,true));A('mt',new Float32Array(d.m),1);A('th',Float32Array.from({length:d.so},(_,i)=>i<soThan&&d.than?1:0),1);g.setIndex(d.ix);return g;};d.than=true;
  luoiKiem(kd,(x,y,z)=>diem(Rr,...[0,1,2].map(i=>K.p[i]+K.x[i]*x+K.y[i]*y+K.z[i]*z)),undefined,{hand_r:1});
  // bao kiếm đeo lưng
  const bd=new Dung(),gocB=[-.13,1.40,-.155],ax=don([.36,-.93,-.02]),nz=[0,0,-1],px=don(cheo(ax,nz));const tb=(x,y,z)=>[0,1,2].map(i=>gocB[i]+ax[i]*y+px[i]*x+nz[i]*z);
  bd.luoi(8,6,(u,v)=>{const a=u*TAU;return[tb(Math.cos(a)*.024,lerp(0,.80,v),Math.sin(a)*.014),{spine_02:.4,spine_03:.6}];},MA.bao);
  const cd=new Dung();luoiKiem(cd,(x,y,z)=>tb(x,.075-y,z),undefined,{spine_02:.4,spine_03:.6},.8,false); // chuôi khi tra vỏ
  const {than,vai:mv,u}=vatNguoi(M,bang),mk=g=>{const m=new T.Mesh(g,than);m.frustumCulled=false;return m;};
  const nhom=new T.Group();nhom.matrixAutoUpdate=false;const mThan=mk(dat(d)),mKiem=mk(dat(kd)),mBao=mk(dat(bd)),mChuoi=mk(dat(cd));nhom.add(mThan);if(kiem)nhom.add(mKiem,mBao,mChuoi);
  // vải
  const V=new Vai(),HX=x=>x;
  const tru=(y)=>nut([[.80,.158,.128],[.985,.140,.110],[1.035,.134,.104]],y);
  V.them({cot:34,hang:10,diemO:(i,j,uu,v)=>{const a=lerp(-3.02,3.02,uu)+Math.PI,y=1.0-v*(.70-ngan),r=lerp(.012,.15,Math.pow(v,.9)),[w,f]=[.150*rong,.122];return[Math.sin(a+Math.PI)*-1*(w+r*1.05),y,-.006+Math.cos(a+Math.PI)*-1*-(f+r*1.15)*-1];},xuong:()=> 'pelvis',nho:v=>lerp(.20,.012,smooth(0,.7,v)),ghim:(i,j)=>j===0,ma:MA.ao,cap:[0,1,2,3,4],bay:1});
  V.them({cot:3,hang:9,diemO:(i,j,uu,v)=>[(uu-.5)*.055+.055,1.0-v*.62,.118+v*.03],xuong:()=>'pelvis',nho:v=>lerp(.12,.004,v),ghim:(i,j)=>j===0,ma:MA.dai,cap:[0,1,2,4],bay:1.5});
  for(const s of [-1,1]){const S=s>0?'_l':'_r';V.them({cot:12,hang:7,kin:true,diemO:(i,j,uu,v)=>{const a=uu*TAU,x=lerp(.44,.735,v),r=lerp(.066,.165,Math.pow(v,1.1));return[s*x,1.441+.012*v+.045+(Math.cos(a)-1)*r+.02*(1-v),-.066-Math.sin(a)*r*.55*s];},xuong:()=>'lowerarm'+S,nho:(v,uu)=>lerp(.22,.008,smooth(0,.5,v))+(uu<.12||uu>.88?.16:0),ghim:(i,j)=>j===0,ma:MA.ao,cap:[s>0?5:6],bay:.8});}
  if(toc)V.them({cot:4,hang:11,diemO:(i,j,uu,v)=>[(uu-.5)*lerp(.05,.115,smooth(0,.4,v))*(1-.4*smooth(.75,1,v)),1.80-v*.62*toc,-.088-.02*smooth(0,.25,v)-.012*Math.cos((uu-.5)*3)],xuong:()=>'Head',nho:v=>lerp(.20,.006,v),ghim:(i,j)=>j<=1,ma:MA.toc,cap:[4,7,8],bay:1});
  for(const s of [-1,1])V.them({cot:3,hang:12,diemO:(i,j,uu,v)=>[(uu-.5)*.05+s*.035,1.50-v*.72,-.105-.03*smooth(0,.2,v)-.01*s],xuong:()=>'spine_03',nho:v=>lerp(.12,.003,v),ghim:(i,j)=>j===0,ma:MA.tua,cap:[4,7],bay:1.9});
  V.xong(T);const mVai=new T.Mesh(V.geo,mv);mVai.frustumCulled=false;nhom.add(mVai);M.canh.add(nhom);
  const W=Array.from({length:NB},m4),goc=m4(),dang=new Dang(),tam=new Dang(),caps=Array.from({length:9},()=>new Float32Array(7)),o1=[0,0,0],o2=[0,0,0];
  const cap=(k,a,b,r,da=[0,0,0],db=[0,0,0])=>{const c=caps[k];c.set([W[a][12]+da[0],W[a][13]+da[1],W[a][14]+da[2],W[b][12]+db[0],W[b][13]+db[1],W[b][14]+db[2],r]);};
  const me={ten,nhom,W,dang,tam,V,u,goc,mKiem,mBao,mChuoi,mThan,rutKiem(v){mKiem.visible=v;mChuoi.visible=!v;},
    hien(v){nhom.visible=v;},anh(r,g,b,a){u.uAnh.value.set(r,g,b,a);},
    // dat: vị trí chân, hướng mặt, nghiêng [ngả trước, ngả ngang]; datCao(x,z): cao mặt đất cho chân
    xuong(x,y,z,h,{nga=0,ngang=0,datCao=null,ti=1}={}){const cy=Math.cos(h/2),sy=Math.sin(h/2),cx=Math.cos(nga/2),sx=Math.sin(nga/2),cz=Math.cos(ngang/2),sz=Math.sin(ngang/2);
      // q = Ry * Rx * Rz
      const ax=sx*cz,ay=-sx*sz,az=cx*sz,aw=cx*cz;tq(goc,x,y,z,cy*ax+sy*az,cy*ay+sy*aw,cy*az-sy*ax,cy*aw-sy*ay,ti);theGioi(W,dang,goc);
      if(datCao){const L=ID.foot_l,R=ID.foot_r,hl=datCao(W[L][12],W[L][14])-y,hr=datCao(W[R][12],W[R][14])-y,a=clamp(hl,-.42,.42),b=clamp(hr,-.42,.42),mn=Math.min(a,b,0);for(const m of W)m[13]+=mn;
        for(const [e,i] of [[a-mn,['thigh_l','calf_l','foot_l','ball_l']],[b-mn,['thigh_r','calf_r','foot_r','ball_r']]])if(Math.abs(e)>.004){const [t,c,f,l]=i.map(n=>ID[n]);haiKhop(W,t,c,f,[W[f][12],W[f][13]+e,W[f][14]],[f,l]);}}
      return W;},
    xong(dt,gio,datY,t){const mm=u.uB.value;for(let i=0;i<NB;i++){nhan(o4,W[i],NGHI1[i]);mm[i].elements.set?mm[i].elements.set(o4):mm[i].fromArray(o4);}
      cap(0,ID.thigh_l,ID.calf_l,.112);cap(1,ID.thigh_r,ID.calf_r,.112);cap(2,ID.calf_l,ID.foot_l,.082);cap(3,ID.calf_r,ID.foot_r,.082);cap(4,ID.pelvis,ID.spine_03,.138);cap(5,ID.lowerarm_l,ID.hand_l,.050);cap(6,ID.lowerarm_r,ID.hand_r,.050);cap(7,ID.spine_02,ID.neck_01,.130);cap(8,ID.neck_01,ID.Head,.085);
      V.buoc(dt,W,caps,gio,datY,t);},
    datLai(){V.moi=true;},muiKiem(y=.85){const p=diem(W[ID.hand_r],...[0,1,2].map(i=>K.p[i]+K.y[i]*y));return p;},
    bo(){M.canh.remove(nhom);}};
  const o4=new Float32Array(16);return me;
}
