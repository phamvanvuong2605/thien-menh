// Lớp WebGL2 của Khai Đạo: bộ gom tranh có ánh viền và sương, lưới đất, toàn cảnh, nước, thác và hậu kỳ.
export function taoGL(canvas){
  const gl=canvas.getContext('webgl2',{alpha:false,antialias:false,powerPreference:'high-performance'});if(!gl)return null;
  gl.disable(gl.DEPTH_TEST);gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);return gl;
}
export function chuongTrinh(gl,vs,fs){
  const p=gl.createProgram();
  for(const [k,src] of [[gl.VERTEX_SHADER,vs],[gl.FRAGMENT_SHADER,fs]]){const s=gl.createShader(k);gl.shaderSource(s,'#version 300 es\nprecision highp float;\n'+src);gl.compileShader(s);if(!gl.getShaderParameter(s,gl.COMPILE_STATUS)&&!gl.isContextLost())throw Error(gl.getShaderInfoLog(s)+src.slice(0,80));gl.attachShader(p,s);}
  gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS)&&!gl.isContextLost())throw Error(gl.getProgramInfoLog(p));
  const u={};for(let i=0,n=gl.getProgramParameter(p,gl.ACTIVE_UNIFORMS)||0;i<n;i++){const {name}=gl.getActiveUniform(p,i);u[name]=gl.getUniformLocation(p,name);}
  return {p,u};
}
export function datBien(gl,u,o){for(const k in o){const l=u[k];if(l===undefined)continue;const v=o[k];if(typeof v==='number')gl.uniform1f(l,v);else gl['uniform'+v.length+'fv'](l,v);}}
export function tranh(gl,img,{lap=false,mip=true}={}){
  const t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,true);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,img);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,false);
  if(mip)gl.generateMipmap(gl.TEXTURE_2D);
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,mip?gl.LINEAR_MIPMAP_LINEAR:gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);
  for(const a of [gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T])gl.texParameteri(gl.TEXTURE_2D,a,lap===true||lap==='x'&&a===gl.TEXTURE_WRAP_S?gl.REPEAT:gl.CLAMP_TO_EDGE);
  return {t,w:img.naturalWidth||img.width,h:img.naturalHeight||img.height};
}
// Nhiễu mây lát liền: 4 kênh là 4 tầng tần số khác nhau
export function taoNhieu(gl,n=256){
  const d=new Uint8Array(n*n*4);let s=9;const r=()=>{s=s*1103515245+12345&0x7fffffff;return s/0x7fffffff;};
  for(let c=0;c<4;c++){
    const o=new Float32Array(n*n);let a=.5,tong=0;
    for(let k=4<<c%3;k<=n/2;k*=2){const g=new Float32Array(k*k).map(r);for(let y=0;y<n;y++)for(let x=0;x<n;x++){const u=x/n*k,v=y/n*k,i=u|0,j=v|0;let f=u-i,h=v-j;f=f*f*(3-2*f);h=h*h*(3-2*h);const G=(a,b)=>g[(b%k)*k+a%k];o[y*n+x]+=a*((G(i,j)*(1-f)+G(i+1,j)*f)*(1-h)+(G(i,j+1)*(1-f)+G(i+1,j+1)*f)*h);}tong+=a;a*=.55;}
    for(let i=0;i<n*n;i++)d[i*4+c]=Math.max(0,Math.min(255,((o[i]/tong-.5)*1.5+.5)*255));
  }
  const t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,n,n,0,gl.RGBA,gl.UNSIGNED_BYTE,d);gl.generateMipmap(gl.TEXTURE_2D);
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);for(const a of [gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T])gl.texParameteri(gl.TEXTURE_2D,a,gl.REPEAT);return {t,w:n,h:n};
}
export function dem(gl){
  const o={t:gl.createTexture(),f:gl.createFramebuffer(),w:0,h:0};
  o.co=(w,h)=>{if(o.w===w&&o.h===h)return;o.w=w;o.h=h;gl.bindTexture(gl.TEXTURE_2D,o.t);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,w,h,0,gl.RGBA,gl.UNSIGNED_BYTE,null);
    for(const [k,v] of [[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR],[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE]])gl.texParameteri(gl.TEXTURE_2D,k,v);
    gl.bindFramebuffer(gl.FRAMEBUFFER,o.f);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,o.t,0);};
  return o;
}
// ── Bộ gom tranh. Mỗi góc: vị trí, uv, màu, và (cộng sáng, viền, chớp, sương)
const G_VS=`layout(location=0) in vec2 a;layout(location=1) in vec2 b;layout(location=2) in vec4 c;layout(location=3) in vec4 e;uniform vec2 size;out vec2 uv;out vec4 col;out vec4 m;void main(){uv=b;col=c;m=e;gl_Position=vec4(a.x/size.x*2.-1.,1.-a.y/size.y*2.,0.,1.);}`;
const G_FS=`in vec2 uv;in vec4 col;in vec4 m;uniform sampler2D tex;uniform vec2 px;uniform vec3 vien,suong,chop;out vec4 o;
void main(){vec4 t=texture(tex,uv);float a=t.a;vec3 c=t.rgb*col.rgb;
 if(m.y!=0.){float g=abs(m.y);vec2 d=vec2(sign(m.y)*px.x,-px.y);float b=texture(tex,uv+d*5.,.5).a+texture(tex,uv+d*11.,1.5).a;c+=vien*max(0.,a-b*.5)*g*(.55+dot(t.rgb,vec3(.9)));}
 c=mix(c,suong*a,m.w);c=mix(c,chop*a,m.z);o=vec4(c*col.a,a*col.a*(1.-m.x));}`;
const MAX=5000,B=12;
export function boGom(gl){
  const {p,u}=chuongTrinh(gl,G_VS,G_FS),d=new Float32Array(MAX*4*B),vao=gl.createVertexArray(),vbo=gl.createBuffer(),ibo=gl.createBuffer(),ix=new Uint16Array(MAX*6);
  for(let i=0;i<MAX;i++)ix.set([0,1,2,0,2,3].map(k=>k+i*4),i*6);
  gl.bindVertexArray(vao);gl.bindBuffer(gl.ARRAY_BUFFER,vbo);gl.bufferData(gl.ARRAY_BUFFER,d.byteLength,gl.DYNAMIC_DRAW);gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,ibo);gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,ix,gl.STATIC_DRAW);
  let at=0;for(const [l,n] of [[0,2],[1,2],[2,4],[3,4]]){gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,n,gl.FLOAT,false,B*4,at*4);at+=n;}gl.bindVertexArray(null);
  let n=0,tex=null,w=1,h=1,vien=[1,1,1],suong=[.6,.7,.7];const chop=[1,1,1],b={lenh:0,hinh:0};
  b.batDau=(W,H)=>{w=W;h=H;n=0;tex=null;};
  b.khi=(v,s)=>{b.xa();if(v)vien=v;if(s)suong=s;};
  b.xa=()=>{if(!n)return;gl.useProgram(p);gl.uniform2f(u.size,w,h);gl.uniform2f(u.px,1/tex.w,1/tex.h);gl.uniform3fv(u.vien,vien);gl.uniform3fv(u.suong,suong);gl.uniform3fv(u.chop,chop);gl.uniform1i(u.tex,0);gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,tex.t);gl.bindVertexArray(vao);gl.bindBuffer(gl.ARRAY_BUFFER,vbo);gl.bufferSubData(gl.ARRAY_BUFFER,0,d,0,n*4*B);gl.drawElements(gl.TRIANGLES,n*6,gl.UNSIGNED_SHORT,0);gl.bindVertexArray(null);b.lenh++;b.hinh+=n;n=0;};
  // bốn góc: gốc-trên, ngọn-trên, ngọn-dưới, gốc-dưới; ca/cb là màu [r,g,b,a] ở đầu u0 và u1
  // tứ giác với bốn góc kết cấu tự do; điểm là [x,y]
  b.tu4=(T,ua,va,ub,vb,uc,vc,ud,vd,A,B_,C,D,ca,cb,suo=0)=>{
    if(T!==tex){b.xa();tex=T;}if(n>=MAX)b.xa();let i=n*4*B;for(const [q,U,V,c] of [[A,ua,va,ca],[B_,ub,vb,cb],[C,uc,vc,cb],[D,ud,vd,ca]]){d[i++]=q[0];d[i++]=q[1];d[i++]=U/T.w;d[i++]=V/T.h;d[i++]=c[0];d[i++]=c[1];d[i++]=c[2];d[i++]=c[3];d[i++]=0;d[i++]=0;d[i++]=0;d[i++]=suo;}n++;
  };
  b.tu=(T,u0,v0,u1,v1,x0,y0,x1,y1,x2,y2,x3,y3,ca,cb,cong=0,vie=0,cho=0,suo=0)=>{
    if(T!==tex){b.xa();tex=T;}if(n>=MAX)b.xa();let i=n*4*B;const U0=u0/T.w,V0=v0/T.h,U1=u1/T.w,V1=v1/T.h;
    const g=(x,y,U,V,c)=>{d[i++]=x;d[i++]=y;d[i++]=U;d[i++]=V;d[i++]=c[0];d[i++]=c[1];d[i++]=c[2];d[i++]=c[3];d[i++]=cong;d[i++]=vie;d[i++]=cho;d[i++]=suo;};
    g(x0,y0,U0,V0,ca);g(x1,y1,U1,V0,cb);g(x2,y2,U1,V1,cb);g(x3,y3,U0,V1,ca);n++;
  };
  // Khung tranh có neo; ngã (nga) là độ lệch ngọn theo gió
  b.khung=(T,k,x,y,s,{xoay=0,lat=false,mau=TRANG,mo=1,cong=0,vien:vi=0,chop:ch=0,suong:su=0,nga=0,dan=1}={})=>{
    const [kx,ky,kw,kh,ax,ay]=k,c=Math.cos(xoay),q=Math.sin(xoay),l=(lat?ax-kw:-ax)*s,r=(lat?ax:kw-ax)*s,t=-ay*s*dan,bt=(kh-ay)*s*dan,ma=[mau[0],mau[1],mau[2],mo],u0=lat?kx+kw:kx,u1=lat?kx:kx+kw;
    b.tu(T,u0,ky,u1,ky+kh,x+l*c-t*q+nga,y+l*q+t*c,x+r*c-t*q+nga,y+r*q+t*c,x+r*c-bt*q,y+r*q+bt*c,x+l*c-bt*q,y+l*q+bt*c,ma,ma,cong,lat?-vi:vi,ch,su);
  };
  return b;
}
export const TRANG=[1,1,1];
const FULL_VS=`const vec2 P[3]=vec2[3](vec2(-1.,-1.),vec2(3.,-1.),vec2(-1.,3.));out vec2 uv;void main(){vec2 p=P[gl_VertexID];uv=p*.5+.5;gl_Position=vec4(p,0.,1.);}`;
// Máy quay dùng chung: cam = (x, y, điểm ảnh mỗi đơn vị)
const CAM=`uniform vec2 size;uniform vec3 cam;uniform float t;vec2 theGioi(vec2 uv){return cam.xy+(uv-.5)*size/cam.z;}`;
// Toàn cảnh: một bức tranh lớn trôi chậm sau ngọn núi, có mây chuyển động và ánh nắng
const NEN_FS=`in vec2 uv;out vec4 o;uniform sampler2D tex,nh;uniform vec4 khung;uniform vec2 size,troi;uniform float t,am,nang,sam,dem_,xoa,am2;uniform vec3 may;
void main(){vec2 p=vec2(uv.x,1.-uv.y);vec2 q=khung.xy+p*khung.zw;vec2 lu=(texture(nh,q*3.+vec2(t*.0021,0.)).xy-.5)*.0016;vec3 c=texture(tex,q+lu).rgb;
 float l=dot(c,vec3(.3,.59,.11));
 float m1=texture(nh,vec2(q.x*2.1+t*.0032,q.y*3.4)).r,m2=texture(nh,vec2(q.x*5.2-t*.0051,q.y*8.+.3)).g,m=smoothstep(.48,.86,m1*.62+m2*.38);
 float vung=smoothstep(.30,.42,q.y)*(1.-smoothstep(.96,1.02,q.y));c=mix(c,may*(.75+.5*m2),m*.42*vung);
 // trời sầm: mất nắng, ngả chàm; trời rách mây: nắng tràn xuống
 vec3 toi=l*vec3(.60,.80,.92)*.72;c=mix(c,toi,sam*.72);
 float chieu=smoothstep(.25,.95,q.y);c=mix(c,c*vec3(1.16,1.06,.86)+vec3(.09,.066,.02)*l,nang*(.5+.5*chieu));
 c*=1.-.13*am;c=mix(c,pow(c,vec3(1.45))*.93,am2);
 float ld=dot(c,vec3(.3,.59,.11));c=mix(c,pow(ld,1.25)*vec3(.40,.53,.70)*.80,dem_*.92); // đêm của riêng Kính Đầm
 o=vec4(c*xoa,1.);}`;
// Dải sương nằm ngang theo độ cao thế giới
const SUONG_FS=CAM+`in vec2 uv;out vec4 o;uniform sampler2D nh;uniform vec3 mau;uniform vec4 dai;uniform float p,gio;
void main(){vec2 w=cam.xy*p+(uv-.5)*size/cam.z;vec2 q=vec2(w.x/1500.-t*(.010+gio*.05),w.y/760.);float n=texture(nh,q+vec2(0.,t*.0016)).r*.6+texture(nh,q*2.7+vec2(-t*.013-gio*t*.05,.37)).g*.4;
 float h=(w.y-dai.x-(n-.5)*dai.y*1.5)/dai.y;float d=(h>0.?exp(-h*h):mix(1.,exp(-h*h*.3),dai.w))*smoothstep(.22,.80,n+.16)*dai.z;o=vec4(mau*(.86+.24*n)*d,d);}`;
// Đất đá: x,y thế giới; d sâu dưới mặt; e cách mép bên; f cách đáy
const DAT_VS=`layout(location=0) in vec2 a;layout(location=1) in vec4 b;uniform vec2 size;uniform vec3 cam;out vec2 w;out vec4 k;void main(){w=a;k=b;vec2 s=(a-cam.xy)*cam.z/size*2.;gl_Position=vec4(s,0.,1.);}`;
const DAT_FS=`in vec2 w;in vec4 k;out vec4 o;uniform sampler2D da,reu,nh;uniform vec3 anh,suong,vien;uniform float tuong,t;uniform vec2 den;
void main(){vec4 n=texture(nh,w/430.),n2=texture(nh,w/90.);float d=k.x,le=k.y-(n2.r-.35)*22.-(n.g-.5)*16.,day=k.z-(n2.g-.3)*46.-(n.r-.4)*70.;
 float a=smoothstep(-1.,2.5,le)*smoothstep(-2.,8.,day)*(tuong>.5?smoothstep(-1.,60.,d-(n.r-.3)*90.):1.);if(a<.004)discard;
 vec2 q=vec2(w.x+w.y*.18,-w.y)/640.;vec3 r=texture(da,q).rgb,r2=texture(da,q*.43+.31).rgb;r=r*(.55+.9*dot(r2,vec3(.4)));float l=dot(r,vec3(.3,.59,.11));r=mix(vec3(l),r,.62)*vec3(.93,1.,1.03);
 float tang=.82+.30*n.b;vec3 c=r*tang*1.5;
 float rk=smoothstep(46.+50.*(n.r-.5)+26.*(n2.b-.5),8.,d)*(1.-tuong);vec3 g=texture(reu,vec2(w.x,-w.y*1.7)/520.).rgb*1.55;c=mix(c,g,rk*.92);
 float dl=min(d,max(le,0.)*1.7+46.);c*=mix(1.,.20,smoothstep(8.,250.,dl+(n.r-.5)*90.));c*=mix(.62,1.,smoothstep(0.,46.,le+10.));
 c*=anh;c+=vien*(1.-tuong)*(smoothstep(9.,0.,d)*.30+smoothstep(12.,1.,le)*(.07+.07*smoothstep(260.,0.,d)))*(.5+n2.r);
 float s=tuong>.5?.40+.32*n.r:smoothstep(160.,820.,min(d,max(le,0.)*2.6+120.))*.82;s=max(s,1.-smoothstep(-30.,190.,day)*1.);c=mix(c,suong*(.82+.3*n.r),clamp(s,0.,1.)*k.w);
 vec2 ld=(w-den)/vec2(260.,190.);c+=vec3(.50,.27,.09)*exp(-dot(ld,ld))*l*1.6;
 a*=1.-smoothstep(.55,1.,1.-smoothstep(-60.,120.,day))*.0;o=vec4(c*a,a);}`;
// Mặt nước nhìn ngang: soi lại phần cảnh bên trên, có gợn và vệt sáng
const NUOC_VS=`layout(location=0) in vec2 a;uniform vec2 size;uniform vec3 cam;out vec2 w;void main(){w=a;gl_Position=vec4((a-cam.xy)*cam.z/size*2.,0.,1.);}`;
const NUOC_FS=`in vec2 w;out vec4 o;uniform sampler2D soi,nh;uniform vec2 size;uniform vec3 cam,mau,sang;uniform float mat,t,toi,x0,x1,dem;uniform vec4 gon[8];
void main(){float s=mat-w.y;if(s<0.)discard;float xa=1./(1.+s*.030);
 vec2 g=vec2(w.x/210.,s*xa/16.);float n=texture(nh,g*vec2(.5,.5)+vec2(t*.013,t*.05)).g-.5,m=texture(nh,g*vec2(1.6,1.1)+vec2(-t*.02,t*.09)).b-.5;float bien=n*.8+m*.5;
 float vong=0.;for(int i=0;i<8;i++){if(gon[i].w<=0.)continue;float r=length(vec2(w.x-gon[i].x,(s-14.)*3.4)),v=(t-gon[i].z)*190.;vong+=gon[i].w*sin((r-v)*.11)*exp(-abs(r-v)*.035)*exp(-(t-gon[i].z)*1.3);}
 bien+=vong*1.7;float dx=bien*(5.+s*.16),dy=bien*(3.+s*.10);
 vec2 p=vec2(w.x+dx,mat+s*1.18+dy+2.);vec2 u=(p-cam.xy)*cam.z/size+.5;vec3 r=texture(soi,clamp(u,vec2(.002),vec2(.998))).rgb;
 vec3 c=mix(r*.86,mau,.16+.34*smoothstep(0.,210.,s));float lr=dot(r,vec3(.3,.59,.11));c=mix(c,r,dem*smoothstep(.30,.62,lr)*.92); // ban đêm, thứ gì sáng trong nước thì giữ nguyên độ sáng: trăng, viền bóng
c+=sang*smoothstep(.20,.52,bien+.10*sin(w.x*.013+t*.4))*exp(-s*.012)*.55;c+=sang*max(0.,vong)*.34;
 c+=sang*smoothstep(5.,0.,s)*.35;c=mix(c,vec3(.012,.022,.035),toi*.5*smoothstep(0.,90.,s));
 float a=smoothstep(x0-4.,x0+26.,w.x)*(1.-smoothstep(x1-26.,x1+4.,w.x));o=vec4(c*a,a);}`;
const THAC_FS=`in vec2 w;out vec4 o;uniform sampler2D nh;uniform float t,x0,x1,mat,dinh;uniform vec3 mau,cho;
void main(){float u=(w.x-x0)/(x1-x0),y=w.y;float cong=(texture(nh,vec2(u*.6,y/900.)).r-.5)*.16;float v=t*1.05;
 float uu=u+cong*.5+.012*sin(y*.013+t*1.7);float s1=texture(nh,vec2(uu*.55,y/2600.+v*.40)).g,s2=texture(nh,vec2(uu*1.5+.3,y/1900.+v*.66)).b,s3=texture(nh,vec2(uu*3.4,y/1200.+v*1.02)).a;
 float le=smoothstep(0.,.16,u+cong*.8-.04*s1)*(1.-smoothstep(.84,1.,u+cong*.8+.04*s2));float d=smoothstep(.36,.72,s1*.38+s2*.36+s3*.32);
 float bot=smoothstep(170.,0.,y-mat)*(.35+s2*.7);float a=le*(.52+.40*d)+bot*.3*le;a=min(a,1.)*(1.-smoothstep(dinh-160.,dinh,y));vec3 c=mix(mau*vec3(.62,.80,.86),mau*1.35+.10,d*.86+bot*.35);c=min(c,vec3(.84,.92,.94));vec2 e=(w-cho.xy)/vec2(50.,74.);float re=dot(e,e);a*=1.-cho.z*exp(-re);c+=cho.z*.16*exp(-pow((sqrt(re)-1.25)*4.,2.))*step(0.,e.y);o=vec4(c*a,a)*.93;}` // nước rẽ quanh vai người ngồi;
const CHEP_FS=`in vec2 uv;out vec4 o;uniform sampler2D img;uniform float nguong;void main(){vec3 c=texture(img,uv).rgb;float l=max(c.r,max(c.g,c.b));o=vec4(c*smoothstep(nguong,nguong+.28,l),1.);}`;
const NHOE_FS=`in vec2 uv;out vec4 o;uniform sampler2D img;uniform vec2 d;void main(){vec3 c=texture(img,uv).rgb*.227;for(int i=1;i<5;i++){float f=float(i)*1.42,g=i==1?.194:i==2?.121:i==3?.054:.018;c+=(texture(img,uv+d*f).rgb+texture(img,uv-d*f).rgb)*g;}o=vec4(c,1.);}`;
const TIA_FS=`in vec2 uv;out vec4 o;uniform sampler2D img;uniform vec2 mt;void main(){vec2 d=(uv-mt)/22.;vec2 p=uv;float g=1.;vec3 c=vec3(0.);for(int i=0;i<22;i++){p-=d*.92;c+=texture(img,clamp(p,0.,1.)).rgb*g;g*=.94;}o=vec4(c/13.,1.);}`;
const HAU_FS=`in vec2 uv;out vec4 o;uniform sampler2D img,bl,tia,nh;uniform vec2 size,rung;uniform float t,toi,dau_,lanh,tiaM,den,rach,nhanh;uniform vec3 mauTia;
void main(){vec2 d=uv-.5;float r=length(d*vec2(1.,.92));vec2 k=d*(.0014+.006*dau_)*r;vec2 q=uv+rung;
 if(nhanh>0.){q+=normalize(d+1e-4)*(texture(nh,vec2(atan(d.y,d.x)*1.6,t*.9)).a-.5)*.016*nhanh*smoothstep(.15,.6,r);}
 vec3 c=vec3(texture(img,q-k).r,texture(img,q).g,texture(img,q+k).b);{vec3 sg=texture(bl,uv).rgb*.62;c+=sg*(1.-.62*smoothstep(.55,1.,dot(c,vec3(.3,.59,.11))));}c+=texture(tia,uv).rgb*mauTia*tiaM;
 float l=dot(c,vec3(.3,.59,.11));c=mix(c,vec3(l)*vec3(.86,.97,1.08),lanh);c=mix(c,c*c*(3.-2.*c),.32);
 c*=1.-smoothstep(.40,.98,r)*(.40+.35*toi);c=mix(c,c*vec3(.95,.40,.36),dau_*smoothstep(.20,.75,r));
 float g=fract(sin(dot(uv*size+fract(t)*91.,vec2(12.9898,78.233)))*43758.5453);c+=(g-.5)*.012;c=mix(c,vec3(1.,.97,.90),rach);o=vec4(c*(1.-den),1.);}`;
export function taoLuot(gl){
  const c=(vs,fs)=>chuongTrinh(gl,vs,fs),P={nen:c(FULL_VS,NEN_FS),suong:c(FULL_VS,SUONG_FS),dat:c(DAT_VS,DAT_FS),nuoc:c(NUOC_VS,NUOC_FS),thac:c(NUOC_VS,THAC_FS),chep:c(FULL_VS,CHEP_FS),nhoe:c(FULL_VS,NHOE_FS),tia:c(FULL_VS,TIA_FS),hau:c(FULL_VS,HAU_FS)},rong=gl.createVertexArray();
  const buf=gl.createBuffer(),vq=gl.createVertexArray();gl.bindVertexArray(vq);gl.bindBuffer(gl.ARRAY_BUFFER,buf);gl.bufferData(gl.ARRAY_BUFFER,32,gl.DYNAMIC_DRAW);gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0);gl.bindVertexArray(null);
  const noi=(pr,tex)=>{let i=0;for(const k in tex){gl.activeTexture(gl.TEXTURE0+i);gl.bindTexture(gl.TEXTURE_2D,tex[k].t||tex[k]);gl.uniform1i(pr.u[k],i++);}gl.activeTexture(gl.TEXTURE0);};
  return {
    day(ten,tex,u,pha=false){const pr=P[ten];gl.useProgram(pr.p);noi(pr,tex);datBien(gl,pr.u,u);gl.bindVertexArray(rong);if(!pha)gl.disable(gl.BLEND);gl.drawArrays(gl.TRIANGLES,0,3);gl.enable(gl.BLEND);gl.bindVertexArray(null);},
    o(ten,tex,u,x0,y0,x1,y1,gon){const pr=P[ten];gl.useProgram(pr.p);noi(pr,tex);datBien(gl,pr.u,u);if(gon&&pr.u['gon[0]'])gl.uniform4fv(pr.u['gon[0]'],gon);gl.bindVertexArray(vq);gl.bindBuffer(gl.ARRAY_BUFFER,buf);gl.bufferSubData(gl.ARRAY_BUFFER,0,new Float32Array([x0,y0,x1,y0,x0,y1,x1,y1]));gl.drawArrays(gl.TRIANGLE_STRIP,0,4);gl.bindVertexArray(null);},
    luoi(l,tex,u,tu=0,n=l.n){const pr=P.dat;gl.useProgram(pr.p);noi(pr,tex);datBien(gl,pr.u,u);gl.bindVertexArray(l.vao);gl.drawElements(gl.TRIANGLES,n,gl.UNSIGNED_INT,tu*4);gl.bindVertexArray(null);}
  };
}
export function taoLuoi(gl,dinh,chiSo){
  const vao=gl.createVertexArray(),v=gl.createBuffer(),i=gl.createBuffer();gl.bindVertexArray(vao);gl.bindBuffer(gl.ARRAY_BUFFER,v);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(dinh),gl.STATIC_DRAW);gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,i);gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,new Uint32Array(chiSo),gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,2,gl.FLOAT,false,24,0);gl.enableVertexAttribArray(1);gl.vertexAttribPointer(1,4,gl.FLOAT,false,24,8);gl.bindVertexArray(null);return {vao,n:chiSo.length};
}
