// Họa sĩ: kết xuất nhân vật 3D bằng nét mực và mảng màu loãng (WebGL2, không thư viện ngoài).
// Lượt 1: bóng đổ tự thân. Lượt 2: màu, pháp tuyến, độ sâu. Lượt 3: đi nét (viền, ranh chất liệu, nếp áo).
const VS_CHUNG=`#version 300 es
precision highp float;
layout(location=0) in vec3 p; layout(location=1) in vec3 n; layout(location=2) in vec2 uv;
layout(location=3) in uvec4 bi; layout(location=4) in vec4 bw; layout(location=5) in vec4 misc;
uniform vec4 uB[162];
vec3 skin(vec3 q,float w){vec4 h=vec4(q,w);vec3 r=vec3(0);
 for(int i=0;i<4;i++){int k=int(bi[i])*3;r+=bw[i]*vec3(dot(uB[k],h),dot(uB[k+1],h),dot(uB[k+2],h));}return r;}
`;
const VS_BONG=VS_CHUNG+`uniform mat4 uL;void main(){gl_Position=uL*vec4(skin(p,1.),1.);}`;
const FS_BONG=`#version 300 es
precision highp float;void main(){}`;
const FS_DEN=`#version 300 es
precision mediump float;out vec4 o;void main(){o=vec4(1.);}`;
const VS=VS_CHUNG+`uniform mat4 uV,uP,uL;out vec3 vN,vR,vW;out vec2 vUV;out vec4 vL;flat out int vM;out float vAO;out float vZ;
void main(){vec3 w=skin(p,1.);vec3 nn=normalize(skin(n,0.));vec4 v=uV*vec4(w,1.);gl_Position=uP*v;gl_Position.z+=(misc.z-misc.w)*255./4000.*2./5.9;vN=mat3(uV)*nn;vR=p;vW=w;vUV=uv;vL=uL*vec4(w,1.);vM=int(misc.x*255.+.5);vAO=misc.y;vZ=-v.z;}`;
const FS=`#version 300 es
precision highp float;precision highp int;precision highp sampler2DShadow;
in vec3 vN,vR,vW;in vec2 vUV;in vec4 vL;flat in int vM;in float vAO;in float vZ;
layout(location=0) out vec4 o0;layout(location=1) out vec4 o1;
uniform sampler2DShadow tS;uniform sampler2D tF;uniform vec3 uSun,uKey,uSky,uDat;uniform vec3 uMau[20];uniform vec3 uMuc;
uniform float uNgan,uNganMem,uThuyBa,uBan,uCu,uMatDo,uChop,uVien;uniform vec3 uMat[2];uniform float uMatR;uniform vec2 uNhin;
float h1(vec3 q){q=fract(q*.3183099+.1);q*=17.;return fract(q.x*q.y*q.z*(q.x+q.y+q.z));}
float ns(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(h1(i),h1(i+vec3(1,0,0)),f.x),mix(h1(i+vec3(0,1,0)),h1(i+vec3(1,1,0)),f.x),f.y),mix(mix(h1(i+vec3(0,0,1)),h1(i+vec3(1,0,1)),f.x),mix(h1(i+vec3(0,1,1)),h1(i+vec3(1,1,1)),f.x),f.y),f.z);}
float fb(vec3 q){return ns(q)*.5+ns(q*2.1)*.3+ns(q*4.3)*.2;}
float bong(){vec3 c=vL.xyz/vL.w*.5+.5;c.z-=.004;float s=0.;for(int i=-1;i<=1;i++)for(int j=-1;j<=1;j++)s+=texture(tS,c+vec3(vec2(i,j)*.0016,0.));return s/9.;}
void main(){
 if(vM==3&&vUV.x<-.03)discard;
 vec3 N=normalize(vN);if(!gl_FrontFacing)N=-N;
 vec3 c=uMau[vM];float ink=1.,spec=0.,gran=fb(vR*22.),w=fb(vR*vec3(7.,3.,7.));
 if(vM==0&&vUV.x>-.5){vec3 t=pow(texture(tF,vUV).rgb,vec3(2.2));c=mix(c,t*c/vec3(.815,.539,.352),uMatDo);}
 if(vM==1){ // mắt: lòng trắng ngà, tròng đen có điểm nhãn
  int s=vR.x>0.?0:1;vec3 d=normalize(vR-uMat[s]);vec3 f=normalize(vec3(uNhin.x+(s==0?.05:-.05),uNhin.y,1.));
  float a=acos(clamp(dot(d,f),-1.,1.));c=mix(vec3(.93,.90,.85),vec3(.10,.065,.05),1.-smoothstep(.40,.47,a));c=mix(c,vec3(.02),1.-smoothstep(.17,.23,a));
  vec3 g=normalize(vec3(-.30,.34,1.));c=mix(c,vec3(1.),1.-smoothstep(.05,.10,acos(clamp(dot(d,g),-1.,1.))));}
 if(vM==17){c=uMau[2]*.7;}
 if(vM==2){float s=ns(vec3(vUV.y*14.,vUV.x*2.2,vR.x*4.));c*=.72+.62*s;spec=.5*pow(max(0.,1.-abs(dot(N,normalize(vec3(.1,.55,.6)))-.78)*4.),2.);}
 if(vM==3){ // áo: vết mực dâng từ gấu và cổ tay; sợi thô khi còn phàm
  float g=vUV.x+(w-.5)*.10+(gran-.5)*.03;float k=smoothstep(1.-uNgan-uNganMem,1.-uNgan+uNganMem*.4,g);
  vec3 dam=mix(uMuc,uMuc*.72,smoothstep(.8,1.,vUV.x));c=mix(c,dam,k*.94);
  c*=1.-uCu*(.16*smoothstep(.45,.75,fb(vR*9.+4.))+.05*step(.5,fract(vR.y*170.))*step(.5,ns(vR*60.)));
  if(uThuyBa>0.&&vUV.x>.86){float a=(vUV.y*46.),b=(1.-vUV.x)*66.;float r=0.;for(int j=0;j<3;j++){float fj=float(j);vec2 q=vec2(fract(a+.5*mod(fj,2.))-.5,(b-fj*1.1-1.2)*.55);float d=length(q);r=max(r,(1.-smoothstep(.05,.09,abs(fract(d*3.2)-.5)*.32))*step(d,.52)*step(-.02,q.y));}c=mix(c,uMau[13]*1.15+.12,r*uThuyBa*.75);}}
 if(vM==6){c*=.9+.2*step(.5,fract(vUV.y*3.));c*=.93+.14*ns(vec3(vUV.x*90.,vUV.y*4.,1.));}
 if(vM==9){c*=.80+.34*ns(vec3(vR.x*14.,vR.y*90.,vR.z*14.));}
 if(vM==11){c*=.80+.30*step(.42,fract(vUV.x*17.))*.6+.16*ns(vec3(vUV.y*160.,vUV.x*3.,1.));}
 if(vM==14){c*=.74+.4*step(.4,fract(vUV.x*9.+vUV.y*2.));}
 if(vM==7||vM==5||vM==12){c*=.86+.28*w;}
 c*=.95+.10*gran;
 float nl=dot(N,uSun),sh=bong();float lit=smoothstep(-.10,.62,nl)*mix(1.,sh,.86);lit=mix(lit,smoothstep(.30,.62,lit),.35);
 float ao=mix(1.,vAO,.85)*mix(1.,smoothstep(-.05,.35,vW.y),.16);
 vec3 amb=mix(uDat,uSky,N.y*.5+.5);
 vec3 L=amb*ao+uKey*lit*mix(.75,1.,ao);
 if(vM==0){L=mix(L,vec3(dot(L,vec3(.333))),.25)+vec3(.05,.018,.0)*(1.-abs(nl));}
 vec3 col=c*L+spec*uKey*lit*.16;
 if(vM==10||vM==15){float s=pow(max(0.,dot(reflect(-uSun,N),vec3(0,0,1))),18.);col+=s*.9;}
 float rim=(vM==2||vM==17?.25:1.)*pow(1.-max(0.,N.z),2.6)*max(0.,dot(N,normalize(vec3(.75,.45,-.35))));col+=rim*uSky*uVien*ao;
 o0=vec4(col,1.);o1=vec4(N.xy*.5+.5,clamp(vZ/6.,0.,1.),(float(vM)+1.)/24.);
}`;
const VS2=`#version 300 es
in vec2 a;out vec2 t;void main(){t=a*.5+.5;gl_Position=vec4(a,0,1);}`;
const FS_NET=`#version 300 es
precision highp float;in vec2 t;out vec4 o;uniform sampler2D tC,tN;uniform highp sampler2D tD;uniform sampler2D tB;uniform float uBong,uNhoe;uniform vec2 uPx;uniform float uNet,uNep,uRung,uMo,uSo;uniform vec3 uMucNet;
float hs(vec2 q){return fract(sin(dot(q,vec2(12.9898,78.233)))*43758.5453);}
float vn(vec2 x){vec2 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(hs(i),hs(i+vec2(1,0)),f.x),mix(hs(i+vec2(0,1)),hs(i+vec2(1,1)),f.x),f.y);}
void main(){
 vec2 q=t/uPx/uNet;float n1=vn(q*.045+uSo),n2=vn(q*.045+31.+uSo);vec2 u=t+(vec2(n1,n2)-.5)*uPx*uNet*uRung;
 vec4 c=texture(tC,u);vec4 g=texture(tN,u);float id=floor(g.a*24.+.5);float z=texture(tD,u).r;
 float bm=mix(.55,1.35,vn(q*.02+7.)); // bút nặng nhẹ
 float e=0.,ed=0.,ei=0.;vec2 R=uPx*uNet*bm;
 for(int i=0;i<8;i++){float a=float(i)*.7853982;vec2 d=vec2(cos(a),sin(a));vec4 gg=texture(tN,u+d*R);float zz=texture(tD,u+d*R).r;float ii=floor(gg.a*24.+.5);
  float lt=.55+.45*step(0.,dot(d,vec2(.55,-.75)));
  if(c.a<.5&&ii>0.5)e=max(e,lt);
  if(c.a>.5&&ii>.5){if(!(id==2.||id==18.||ii==2.||ii==18.))ed=max(ed,smoothstep(uMo,uMo*2.2,z-zz)*lt);if(ii!=id&&!(id==2.||id==18.||ii==2.||ii==18.))ei=max(ei,.62);}}
 float cur=0.;if(c.a>.5){vec2 S=uPx*uNet*1.5;vec4 l=texture(tN,u-vec2(S.x,0)),r=texture(tN,u+vec2(S.x,0)),b=texture(tN,u-vec2(0,S.y)),p=texture(tN,u+vec2(0,S.y));
  float ok=step(.5,l.a*24.)*step(.5,r.a*24.)*step(.5,b.a*24.)*step(.5,p.a*24.)*step(abs(texture(tD,u-vec2(S.x,0)).r-texture(tD,u+vec2(S.x,0)).r),uMo*3.)*step(abs(texture(tD,u-vec2(0,S.y)).r-texture(tD,u+vec2(0,S.y)).r),uMo*3.);
  cur=((r.x-l.x)+(p.y-b.y))*2.*ok;}
 bool vai=(id>3.5&&id<6.5)||id==13.||id==8.;
 float nep=vai?smoothstep(.20,.62,-cur)*uNep:smoothstep(.55,1.2,-cur)*uNep*.5;float song=vai?smoothstep(.22,.7,cur)*.10:0.;
 vec3 col=c.rgb*(1.+song);
 float k=max(max(ed*.86,ei),nep*.72);if(id==3.)k*=.55;
 float al=c.a;vec3 inkc=uMucNet;
 col=mix(col,min(inkc,c.rgb*.42+inkc*.4),clamp(k,0.,1.));
 if(c.a<.5&&e>0.){al=e*.92;col=inkc;}
 col=col/(col*.10+.95);col=pow(clamp(col,0.,1.),vec3(1./2.2));
 o=vec4(col*al,al);
 if(uBong>0.&&al<.98){float b=0.;for(int i=0;i<12;i++){float a=float(i)*.5236,r=(i%3==0?.35:i%3==1?.7:1.1);b+=texture(tB,t+vec2(cos(a),sin(a))*r*uNhoe*uPx).r;}b=b/12.*uBong*(1.-al);o=vec4(o.rgb+vec3(.035,.05,.075)*b,al+b);}
}`;
const lin=h=>[1,3,5].map(i=>Math.pow(parseInt(h.slice(i,i+2),16)/255,2.2));
const mul=(a,b)=>{const o=new Float32Array(16);for(let i=0;i<4;i++)for(let j=0;j<4;j++){let s=0;for(let k=0;k<4;k++)s+=a[k*4+j]*b[i*4+k];o[i*4+j]=s;}return o;};
const ortho=(l,r,b,t,n,f)=>new Float32Array([2/(r-l),0,0,0,0,2/(t-b),0,0,0,0,-2/(f-n),0,-(r+l)/(r-l),-(t+b)/(t-b),-(f+n)/(f-n),1]);
function nhinTu(dir,center,dist){ // ma trận nhìn từ hướng dir về center
  const z=dir,ux=Math.abs(z[1])>.99?[0,0,1]:[0,1,0];
  let x=[ux[1]*z[2]-ux[2]*z[1],ux[2]*z[0]-ux[0]*z[2],ux[0]*z[1]-ux[1]*z[0]];const L=Math.hypot(...x);x=x.map(v=>v/L);
  const y=[z[1]*x[2]-z[2]*x[1],z[2]*x[0]-z[0]*x[2],z[0]*x[1]-z[1]*x[0]],e=center.map((c,i)=>c+z[i]*dist);
  const d=a=>-(a[0]*e[0]+a[1]*e[1]+a[2]*e[2]);
  return new Float32Array([x[0],y[0],z[0],0,x[1],y[1],z[1],0,x[2],y[2],z[2],0,d(x),d(y),d(z),1]);
}
export class HoaSi{
  constructor(canvas){
    this.canvas=canvas??document.createElement('canvas');
    const gl=this.gl=this.canvas.getContext('webgl2',{alpha:true,premultipliedAlpha:true,antialias:false,preserveDrawingBuffer:true});
    if(!gl)throw new Error('Trình duyệt không hỗ trợ WebGL2');
    this.pB=this.prog(VS_BONG,FS_BONG);this.pD=this.prog(VS_BONG,FS_DEN);this.pG=this.prog(VS,FS);this.pN=this.prog(VS2,FS_NET);
    this.quad=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,this.quad);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);
    this.vq=gl.createVertexArray();gl.bindVertexArray(this.vq);gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0);gl.bindVertexArray(null);
    const s=this.S=1024;this.tS=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,this.tS);gl.texStorage2D(gl.TEXTURE_2D,1,gl.DEPTH_COMPONENT24,s,s);
    for(const [k,v] of [[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR],[gl.TEXTURE_COMPARE_MODE,gl.COMPARE_REF_TO_TEXTURE],[gl.TEXTURE_COMPARE_FUNC,gl.LEQUAL],[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE]])gl.texParameteri(gl.TEXTURE_2D,k,v);
    this.fS=gl.createFramebuffer();gl.bindFramebuffer(gl.FRAMEBUFFER,this.fS);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.DEPTH_ATTACHMENT,gl.TEXTURE_2D,this.tS,0);gl.drawBuffers([gl.NONE]);
    this.kho=new WeakMap();
    this.trang=this.tex(new Uint8Array([233,198,170,255]),1,1);
  }
  prog(v,f){const gl=this.gl,p=gl.createProgram();for(const [t,s] of [[gl.VERTEX_SHADER,v],[gl.FRAGMENT_SHADER,f]]){const h=gl.createShader(t);gl.shaderSource(h,s);gl.compileShader(h);if(!gl.getShaderParameter(h,gl.COMPILE_STATUS))throw new Error(gl.getShaderInfoLog(h));gl.attachShader(p,h);}
    gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw new Error(gl.getProgramInfoLog(p));const u={};for(let i=0;i<gl.getProgramParameter(p,gl.ACTIVE_UNIFORMS);i++){const n=gl.getActiveUniform(p,i).name;u[n.replace('[0]','')]=gl.getUniformLocation(p,n);}return {p,u};}
  tex(src,w,h){const gl=this.gl,t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);if(w)gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA8,w,h,0,gl.RGBA,gl.UNSIGNED_BYTE,src);else{gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,true);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA8,gl.RGBA,gl.UNSIGNED_BYTE,src);gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,false);gl.generateMipmap(gl.TEXTURE_2D);}
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,w?gl.NEAREST:gl.LINEAR_MIPMAP_LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);return t;}
  khung(w,h){const gl=this.gl;if(this.w===w&&this.h===h)return;this.w=w;this.h=h;this.canvas.width=w;this.canvas.height=h;
    for(const t of [this.t0,this.t1,this.tD,this.tB])if(t)gl.deleteTexture(t);if(this.fG){gl.deleteFramebuffer(this.fG);gl.deleteFramebuffer(this.fB);}
    const mk=(f,filter)=>{const t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);gl.texStorage2D(gl.TEXTURE_2D,1,f,w,h);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,filter);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,filter);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);return t;};
    this.t0=mk(gl.RGBA8,gl.NEAREST);this.t1=mk(gl.RGBA8,gl.NEAREST);this.tD=mk(gl.DEPTH_COMPONENT24,gl.NEAREST);
    this.fG=gl.createFramebuffer();gl.bindFramebuffer(gl.FRAMEBUFFER,this.fG);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,this.t0,0);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT1,gl.TEXTURE_2D,this.t1,0);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.DEPTH_ATTACHMENT,gl.TEXTURE_2D,this.tD,0);gl.drawBuffers([gl.COLOR_ATTACHMENT0,gl.COLOR_ATTACHMENT1]);
    this.tB=mk(gl.RGBA8,gl.LINEAR);this.fB=gl.createFramebuffer();gl.bindFramebuffer(gl.FRAMEBUFFER,this.fB);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,this.tB,0);}
  nap(hinh){ // đưa lưới của một hình tượng lên GPU
    const gl=this.gl,m={};m.vao=gl.createVertexArray();gl.bindVertexArray(m.vao);
    const b=(d,u)=>{const x=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,x);gl.bufferData(gl.ARRAY_BUFFER,d,u);return x;};
    m.p=b(hinh.P,gl.DYNAMIC_DRAW);gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,3,gl.FLOAT,false,0,0);
    m.n=b(hinh.N,gl.DYNAMIC_DRAW);gl.enableVertexAttribArray(1);gl.vertexAttribPointer(1,3,gl.FLOAT,false,0,0);
    b(hinh.UV,gl.STATIC_DRAW);gl.enableVertexAttribArray(2);gl.vertexAttribPointer(2,2,gl.FLOAT,false,0,0);
    b(hinh.BI,gl.STATIC_DRAW);gl.enableVertexAttribArray(3);gl.vertexAttribIPointer(3,4,gl.UNSIGNED_BYTE,0,0);
    b(hinh.BW,gl.STATIC_DRAW);gl.enableVertexAttribArray(4);gl.vertexAttribPointer(4,4,gl.UNSIGNED_BYTE,true,0,0);
    b(hinh.MISC,gl.STATIC_DRAW);gl.enableVertexAttribArray(5);gl.vertexAttribPointer(5,4,gl.UNSIGNED_BYTE,true,0,0);
    const i=gl.createBuffer();gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,i);gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,hinh.I,gl.STATIC_DRAW);m.count=hinh.I.length;gl.bindVertexArray(null);this.kho.set(hinh,m);return m;}
  // v: {rong, cao, tam:[x,y] điểm chân trên khung (px), tiLe px/m, cao do camera (rad), sang:{...}, ve:{...}}
  ve(hinh,v){
    const gl=this.gl,m=this.kho.get(hinh)??this.nap(hinh),{rong:w,cao:h,tiLe,doc=.4}=v,s=v.sang,st=v.ve;this.khung(w,h);
    if(hinh.dongDinh){gl.bindBuffer(gl.ARRAY_BUFFER,m.p);gl.bufferSubData(gl.ARRAY_BUFFER,0,hinh.P,0,hinh.soDong*3);gl.bindBuffer(gl.ARRAY_BUFFER,m.n);gl.bufferSubData(gl.ARRAY_BUFFER,0,hinh.N,0,hinh.soDong*3);}
    const sun=s.huong,dl=Math.hypot(...sun),S=sun.map(x=>x/dl);
    const cy=Math.cos(doc),sy=Math.sin(doc); // camera nhìn xuống góc doc
    const V=nhinTu([0,sy,cy],[0,0,0],3);const l=-v.tam[0]/tiLe,r=(w-v.tam[0])/tiLe,t=v.tam[1]/tiLe,bt=(v.tam[1]-h)/tiLe;const P=ortho(l,r,bt,t,.1,6);
    // nắng khai theo hệ camera; đổi sang hệ thế giới để đổ bóng
    const Sw=[S[0],S[1]*cy+S[2]*sy,-S[1]*sy+S[2]*cy];const c=[hinh.goc?.[0]??0,.9,hinh.goc?.[2]??0];const L=mul(ortho(-1.25,1.25,-1.25,1.25,.1,6),nhinTu(Sw,c,3));
    gl.enable(gl.DEPTH_TEST);gl.disable(gl.BLEND);gl.disable(gl.CULL_FACE);gl.bindVertexArray(m.vao);
    gl.bindFramebuffer(gl.FRAMEBUFFER,this.fS);gl.viewport(0,0,this.S,this.S);gl.clear(gl.DEPTH_BUFFER_BIT);gl.useProgram(this.pB.p);gl.uniform4fv(this.pB.u.uB,hinh.B);gl.uniformMatrix4fv(this.pB.u.uL,false,L);gl.drawElements(gl.TRIANGLES,m.count,gl.UNSIGNED_INT,0);
    gl.bindFramebuffer(gl.FRAMEBUFFER,this.fG);gl.viewport(0,0,w,h);gl.clearBufferfv(gl.COLOR,0,[0,0,0,0]);gl.clearBufferfv(gl.COLOR,1,[.5,.5,1,0]);gl.clear(gl.DEPTH_BUFFER_BIT);
    const {p,u}=this.pG;gl.useProgram(p);gl.uniform4fv(u.uB,hinh.B);gl.uniformMatrix4fv(u.uV,false,V);gl.uniformMatrix4fv(u.uP,false,P);gl.uniformMatrix4fv(u.uL,false,L);
    gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,this.tS);gl.uniform1i(u.tS,0);gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,st.mat??this.trang);gl.uniform1i(u.tF,1);
    gl.uniform3fv(u.uSun,S);gl.uniform3fv(u.uKey,s.nang);gl.uniform3fv(u.uSky,s.troi);gl.uniform3fv(u.uDat,s.dat);gl.uniform1f(u.uVien,s.vien??.5);
    gl.uniform3fv(u.uMau,new Float32Array(st.mau.flatMap(lin)));gl.uniform3fv(u.uMuc,lin(st.muc));
    gl.uniform1f(u.uNgan,st.ngan);gl.uniform1f(u.uNganMem,st.nganMem??.18);gl.uniform1f(u.uThuyBa,st.thuyBa??0);gl.uniform1f(u.uCu,st.cu??0);gl.uniform1f(u.uMatDo,st.mat?1:0);
    gl.uniform3fv(u.uMat,new Float32Array(hinh.matTam));gl.uniform1f(u.uMatR,hinh.matR);gl.uniform2fv(u.uNhin,v.nhin??[0,0]);
    gl.drawElements(gl.TRIANGLES,m.count,gl.UNSIGNED_INT,0);
    // bóng đổ xuống mặt đất: chiếu lưới theo hướng nắng lên mặt phẳng y=0
    const D=v.bongDat??0;if(D>0){let a=Sw[0]/Sw[1],b=Sw[2]/Sw[1];{const l=Math.hypot(a,b),k=l>1.05?1.05/l:1;a*=k;b*=k;}gl.disable(gl.DEPTH_TEST);gl.bindFramebuffer(gl.FRAMEBUFFER,this.fB);gl.clearBufferfv(gl.COLOR,0,[0,0,0,0]);gl.useProgram(this.pD.p);gl.uniform4fv(this.pD.u.uB,hinh.B);gl.uniformMatrix4fv(this.pD.u.uL,false,mul(P,mul(V,new Float32Array([1,0,0,0,-a,0,-b,0,0,0,1,0,0,0,0,1]))));gl.drawElements(gl.TRIANGLES,m.count,gl.UNSIGNED_INT,0);}
    gl.bindFramebuffer(gl.FRAMEBUFFER,null);gl.viewport(0,0,w,h);gl.disable(gl.DEPTH_TEST);gl.useProgram(this.pN.p);const n=this.pN.u;
    [this.t0,this.t1,this.tD,this.tB].forEach((t,i)=>{gl.activeTexture(gl.TEXTURE0+i);gl.bindTexture(gl.TEXTURE_2D,t);});gl.uniform1i(n.tC,0);gl.uniform1i(n.tN,1);gl.uniform1i(n.tD,2);gl.uniform1i(n.tB,3);gl.uniform1f(n.uBong,D);gl.uniform1f(n.uNhoe,tiLe*.018);
    gl.uniform2f(n.uPx,1/w,1/h);gl.uniform1f(n.uNet,(v.net??1)*tiLe/300);gl.uniform1f(n.uNep,st.nep??1);gl.uniform1f(n.uRung,st.rung??1.2);gl.uniform1f(n.uMo,.035/5.9);gl.uniform1f(n.uSo,v.so??0);gl.uniform3fv(n.uMucNet,lin(st.mucNet??'#1c1a22'));
    gl.bindVertexArray(this.vq);gl.drawArrays(gl.TRIANGLES,0,3);gl.bindVertexArray(null);return this.canvas;
  }
}
export {lin,mul};
