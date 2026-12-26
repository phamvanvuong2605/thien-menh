// Lớp WebGL2 mỏng: một bộ gom tứ giác, khung đệm và các chương trình đổ bóng của cảnh.
import {ATLAS} from './atlas-cells.js';
export function createGL(canvas){
  const gl=canvas.getContext('webgl2',{alpha:false,antialias:false,powerPreference:'high-performance',preserveDrawingBuffer:false});
  if(!gl)return null;
  gl.disable(gl.DEPTH_TEST);gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);
  return gl;
}
export function program(gl,vs,fs){
  const p=gl.createProgram();
  for(const [type,src] of [[gl.VERTEX_SHADER,vs],[gl.FRAGMENT_SHADER,fs]]){
    const s=gl.createShader(type);gl.shaderSource(s,'#version 300 es\nprecision highp float;\n'+src);gl.compileShader(s);
    if(!gl.getShaderParameter(s,gl.COMPILE_STATUS)&&!gl.isContextLost())throw Error(gl.getShaderInfoLog(s));
    gl.attachShader(p,s);
  }
  gl.linkProgram(p);
  if(!gl.getProgramParameter(p,gl.LINK_STATUS)&&!gl.isContextLost())throw Error(gl.getProgramInfoLog(p));
  const u={},n=gl.getProgramParameter(p,gl.ACTIVE_UNIFORMS)||0;
  for(let i=0;i<n;i++){const {name}=gl.getActiveUniform(p,i);u[name]=gl.getUniformLocation(p,name);}
  return {p,u};
}
export function imageTexture(gl,img,{repeat=false,mip=true}={}){
  const t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);
  gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,true);
  gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,img);
  gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,false);
  if(mip)gl.generateMipmap(gl.TEXTURE_2D);
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,mip?gl.LINEAR_MIPMAP_LINEAR:gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);
  for(const a of [gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T])gl.texParameteri(gl.TEXTURE_2D,a,repeat?gl.REPEAT:gl.CLAMP_TO_EDGE);
  return {t,w:img.naturalWidth||img.width,h:img.naturalHeight||img.height};
}
export function target(gl){
  const o={t:gl.createTexture(),f:gl.createFramebuffer(),w:0,h:0};
  o.size=(w,h)=>{
    if(o.w===w&&o.h===h)return;o.w=w;o.h=h;
    gl.bindTexture(gl.TEXTURE_2D,o.t);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,w,h,0,gl.RGBA,gl.UNSIGNED_BYTE,null);
    for(const [k,v] of [[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR],[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE]])gl.texParameteri(gl.TEXTURE_2D,k,v);
    gl.bindFramebuffer(gl.FRAMEBUFFER,o.f);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,o.t,0);
  };
  return o;
}
const BATCH_VS=`layout(location=0) in vec2 a;layout(location=1) in vec2 b;layout(location=2) in vec4 c;layout(location=3) in float e;
uniform vec2 size;out vec2 uv;out vec4 col;out float add;void main(){uv=b;col=c;add=e;gl_Position=vec4(a.x/size.x*2.-1.,1.-a.y/size.y*2.,0.,1.);}`;
const BATCH_FS=`in vec2 uv;in vec4 col;in float add;uniform sampler2D tex;out vec4 o;void main(){vec4 t=texture(tex,uv);o=vec4(t.rgb*col.rgb*col.a,t.a*col.a*(1.-add));}`;
const MAX=6000,STRIDE=9;
export function createBatch(gl){
  const {p,u}=program(gl,BATCH_VS,BATCH_FS),data=new Float32Array(MAX*4*STRIDE),vao=gl.createVertexArray(),vbo=gl.createBuffer(),ibo=gl.createBuffer();
  const index=new Uint16Array(MAX*6);for(let i=0;i<MAX;i++)index.set([0,1,2,0,2,3].map(k=>k+i*4),i*6);
  gl.bindVertexArray(vao);gl.bindBuffer(gl.ARRAY_BUFFER,vbo);gl.bufferData(gl.ARRAY_BUFFER,data.byteLength,gl.DYNAMIC_DRAW);
  gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,ibo);gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,index,gl.STATIC_DRAW);
  let at=0;for(const [loc,n] of [[0,2],[1,2],[2,4],[3,1]]){gl.enableVertexAttribArray(loc);gl.vertexAttribPointer(loc,n,gl.FLOAT,false,STRIDE*4,at*4);at+=n;}
  gl.bindVertexArray(null);
  let n=0,tex=null,w=1,h=1;
  const b={calls:0,quads:0};
  b.begin=(width,height)=>{w=width;h=height;n=0;tex=null;};
  b.flush=()=>{
    if(!n)return;
    gl.useProgram(p);gl.uniform2f(u.size,w,h);gl.uniform1i(u.tex,0);gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,tex.t);
    gl.bindVertexArray(vao);gl.bindBuffer(gl.ARRAY_BUFFER,vbo);gl.bufferSubData(gl.ARRAY_BUFFER,0,data,0,n*4*STRIDE);
    gl.drawElements(gl.TRIANGLES,n*6,gl.UNSIGNED_SHORT,0);gl.bindVertexArray(null);b.calls++;b.quads+=n;n=0;
  };
  // Bốn góc theo thứ tự: gốc-trên, ngọn-trên, ngọn-dưới, gốc-dưới. ca là màu cạnh gốc (u=0), cb là màu cạnh ngọn (u=1).
  b.quad=(texture,cell,x0,y0,x1,y1,x2,y2,x3,y3,ca,cb,alpha,add=0)=>{
    if(texture!==tex){b.flush();tex=texture;}
    if(n>=MAX)b.flush();
    const u0=cell[0]/texture.w,v0=cell[1]/texture.h,u1=(cell[0]+cell[2])/texture.w,v1=(cell[1]+cell[3])/texture.h;
    let i=n*4*STRIDE;const d=data;
    d[i++]=x0;d[i++]=y0;d[i++]=u0;d[i++]=v0;d[i++]=ca[0];d[i++]=ca[1];d[i++]=ca[2];d[i++]=alpha;d[i++]=add;
    d[i++]=x1;d[i++]=y1;d[i++]=u1;d[i++]=v0;d[i++]=cb[0];d[i++]=cb[1];d[i++]=cb[2];d[i++]=alpha;d[i++]=add;
    d[i++]=x2;d[i++]=y2;d[i++]=u1;d[i++]=v1;d[i++]=cb[0];d[i++]=cb[1];d[i++]=cb[2];d[i++]=alpha;d[i++]=add;
    d[i++]=x3;d[i++]=y3;d[i++]=u0;d[i++]=v1;d[i++]=ca[0];d[i++]=ca[1];d[i++]=ca[2];d[i++]=alpha;d[i++]=add;
    n++;
  };
  // Hình chữ nhật thường, có xoay quanh neo (ax, ay tính theo tỉ lệ)
  b.sprite=(texture,cell,x,y,width,height,{ax=.5,ay=.5,rot=0,flip=false,color=WHITE,tip=color,alpha=1,add=0}={})=>{
    const l=-ax*width,r=(1-ax)*width,t=-ay*height,bt=(1-ay)*height,c=Math.cos(rot),s=Math.sin(rot),L=flip?-l:l,Rr=flip?-r:r;
    b.quad(texture,cell,x+L*c-t*s,y+L*s+t*c,x+Rr*c-t*s,y+Rr*s+t*c,x+Rr*c-bt*s,y+Rr*s+bt*c,x+L*c-bt*s,y+L*s+bt*c,color,tip,alpha,add);
  };
  return b;
}
export const WHITE=[1,1,1];
export const fullCell=t=>[0,0,t.w,t.h];
export {ATLAS};

const SCREEN_VS=`const vec2 P[3]=vec2[3](vec2(-1.,-1.),vec2(3.,-1.),vec2(-1.,3.));out vec2 uv;void main(){vec2 p=P[gl_VertexID];uv=p*.5+.5;gl_Position=vec4(p,0.,1.);}`;
const HASH=`float hash(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}`;
const NOISE=HASH+`
float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){return .53*noise(p)+.27*noise(p*2.03+7.)+.14*noise(p*4.1+3.);}`;
// Mặt nước và bờ. Mỗi điểm ảnh được chiếu ngược về mặt phẳng y=0 rồi đọc trường sóng thật.
const WATER_FS=NOISE+`in vec2 uv;out vec4 o;uniform vec2 size;uniform float time,foc,pitch,horizon,calm,dark,light,moonX,far;uniform vec3 cam;uniform vec4 grid;
uniform sampler2D sky,refl,wave,stone;
float hgt(vec2 g){return texture(wave,g).r;}
float shore(float x){return 700.+34.*sin(x/190.+.6)+18.*sin(x/77.);}
void main(){vec2 px=vec2(uv.x,1.-uv.y)*size;float a=(px.x-size.x*.5)/foc,b=(size.y*.5-px.y)/foc;float s=sin(pitch),c=cos(pitch);float dy=c*b-s;
 vec3 base=texture(sky,uv).rgb;
 vec3 air=vec3(.232,.318,.350)*(.90+.26*noise(vec2(a*2.1+cam.x*.0004+time*.006,time*.02)));
 if(dy>=-.0005){o=vec4(mix(base,air,.97*exp(-dy*dy/.0022)*(.86+.14*noise(vec2(a*5.+time*.01,dy*22.)))+.0),1.);return;}
 float t=cam.y/-dy;vec2 w=vec2(cam.x+t*a,cam.z+t*(-s*b-c));float scale=foc/t;
 vec2 g=(w-grid.xy)/grid.zw;vec2 e=8./grid.zw;
 float hx=hgt(g+vec2(e.x,0.))-hgt(g-vec2(e.x,0.)),hz=hgt(g+vec2(0.,e.y))-hgt(g-vec2(0.,e.y));
 float inside=step(0.,g.x)*step(g.x,1.)*step(0.,g.y)*step(g.y,1.);vec2 n=vec2(hx,hz)*inside;
 float wind=(1.-calm);vec2 q=w*.030+vec2(time*.5,-time*.2);
 vec2 breeze=(vec2(noise(q),noise(q+31.))-.5)+.5*(vec2(noise(q*2.7-time*.3),noise(q*2.7+17.))-.5);
 float swell=noise(w*.0042+time*.035);n+=breeze*(.018+.075*swell*swell)*wind;
 float grad=length(n);
 vec2 off=vec2(n.x*78.,n.y*150.)*scale/size;off.y=-off.y;
 vec3 r=vec3(0.);float blur=min(.05,grad*.055)+.0009*wind;
 for(int i=-1;i<=1;i++){float k=float(i)*1.6;r+=texture(refl,clamp(uv+off+vec2(k*blur*.14*sin(w.x*.21+k),k*blur),.002,.998)).rgb*(i==0?.42:.29);}
 float fres=.62+.35*pow(1.-clamp(-dy*1.6,0.,1.),2.);
 vec3 deep=mix(vec3(.020,.052,.064),vec3(.030,.082,.094),fbm(w*.006));
 float sd=shore(w.x)-w.y+(fbm(w*.024)-.47)*58.;
 vec3 bed=texture(stone,w*vec2(.0021,.0030)).rgb*vec3(.30,.40,.45);
 deep=mix(bed*.55,deep,smoothstep(0.,190.,sd));
 vec3 col=mix(deep,r,fres*mix(.55,1.,smoothstep(0.,120.,sd)));
 float lean=n.y*1.0+n.x*.35;col+=vec3(.52,.66,.68)*pow(clamp(lean*1.9,0.,1.),1.6)*.40*light;
 float path=exp(-pow((px.x-moonX)/(size.x*.085),2.));float sp=noise(vec2(w.x*.050,w.y*.17)+time*vec2(.25,.8));
 col+=vec3(.80,.92,.88)*path*smoothstep(.72,.98,sp+min(.16,grad*.5))*(.10+.30*min(1.,grad*4.))*light*1.;
 // bờ
 float land=smoothstep(7.,-9.,sd),wet=smoothstep(-95.,0.,sd);
 vec3 gr=texture(stone,w*vec2(.0026,.0037)).rgb;
 if(land>0.){float lum=dot(gr,vec3(.33));float patchy=fbm(w*.013+9.);
 vec3 soil=mix(vec3(.070,.092,.096),vec3(.150,.182,.170),patchy)*(.55+lum*.95);
 soil*=1.35;{vec2 fd=(w-vec2(60.,884.))*vec2(1.,1.35);float fl=.90+.10*sin(time*9.)*sin(time*5.3);soil+=lum*(.35+patchy)*vec3(1.15,.56,.22)*fl*(1.05*exp(-dot(fd,fd)/21000.)+.30*exp(-dot(fd,fd)/120000.));}soil=mix(soil,vec3(.030,.044,.048)+r*.14,wet*.62);col=mix(col,soil,land);}
 float foam=smoothstep(10.,0.,abs(sd-4.-5.*sin(time*.7+w.x*.02)));if(foam>0.)col+=vec3(.22,.30,.31)*foam*.20*noise(w*.11+time*.15);
 if(dark>.01)col=mix(col,vec3(.028,.030,.040),dark*.82*smoothstep(560.,60.,length(w)*(1.+.35*fbm(w*.012+time*.3)))*(1.-land));
 float haze=smoothstep(800.,far,t);col=mix(col,air,haze*.97);
 o=vec4(col,1.);}`;
const POST_FS=HASH+`in vec2 uv;out vec4 o;uniform sampler2D img;uniform vec2 size;uniform float time,press,fade,hurt,cold;uniform vec2 hub;
void main(){vec2 d=uv-.5;float r=length(d*vec2(1.05,1.));vec2 k=(uv-hub)*press*.016*r;vec3 c=vec3(texture(img,uv-k).r,texture(img,uv).g,texture(img,uv+k).b);
 float l=dot(c,vec3(.3,.59,.11));c=mix(c,vec3(l)*vec3(.88,1.,1.08),press*.45+cold*.35);
 c=c*c*(3.-2.*c)*.30+c*.74;c*=1.-smoothstep(.34,.92,r)*(.44+press*.62);c=mix(c,c*vec3(.55,.42,.44),hurt*smoothstep(.15,.75,r));
 c+=(hash(uv*size+fract(time)*61.)-.5)*.014;o=vec4(c*fade,1.);}`;
const COPY_FS=`in vec2 uv;out vec4 o;uniform sampler2D img;uniform vec4 rect;uniform float flip;uniform vec3 below;void main(){vec2 p=vec2(uv.x,1.-uv.y);float y=flip>.5?2.*rect.w-p.y:p.y;
 vec2 q=vec2((p.x-rect.x)/rect.z,1.-(rect.w-y)/rect.y);vec3 c=texture(img,vec2(q.x,clamp(q.y,.002,.996))).rgb*(flip>.5?.80:1.);o=vec4(q.y>.995?below:c,1.);}`;
export function createPasses(gl){
  const water=program(gl,SCREEN_VS,WATER_FS),post=program(gl,SCREEN_VS,POST_FS),copy=program(gl,SCREEN_VS,COPY_FS),empty=gl.createVertexArray();
  const draw=(prog,textures,set)=>{
    gl.useProgram(prog.p);gl.bindVertexArray(empty);Object.entries(textures).forEach(([k,t],i)=>{gl.activeTexture(gl.TEXTURE0+i);gl.bindTexture(gl.TEXTURE_2D,t);gl.uniform1i(prog.u[k],i);});
    for(const [k,v] of Object.entries(set)){const loc=prog.u[k];if(loc===undefined)continue;Array.isArray(v)?gl['uniform'+v.length+'f'](loc,...v):gl.uniform1f(loc,v);}
    gl.disable(gl.BLEND);gl.drawArrays(gl.TRIANGLES,0,3);gl.enable(gl.BLEND);gl.activeTexture(gl.TEXTURE0);gl.bindVertexArray(null);
  };
  return {water:(t,u)=>draw(water,t,u),post:(t,u)=>draw(post,t,u),copy:(t,u)=>draw(copy,t,u)};
}
