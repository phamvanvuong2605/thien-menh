// GP01 · D — Bộ vẽ nhân vật WebGL2 của phòng thử tích hợp.
// Hình học và tranh thử: dùng NGUYÊN của Luồng A (body.js: lưới lai quanh khớp; render.js: Scene → danh sách đỉnh, cùng bố cục 10 số/đỉnh).
// Chiếu sáng: công thức của Luồng C (lightmodel.shadeTexel: trời + nắng theo hướng + ánh dội) chạy trong shader, thêm viền sáng và độ phơi sáng.
// Khác bộ vẽ của A: A có một nguồn sáng cố định; ở đây nguồn sáng đổi theo giờ của cảnh và dùng chung với bóng đổ.
import {Scene} from '../../A-hoat-anh-mem/lib/render.js';
export {Scene};
const VS=`#version 300 es
in vec2 aPos;in vec2 aTex;in vec2 aRest;in vec2 aDir;in float aR;in float aFold;
uniform vec3 uView;uniform vec2 uRes;
out vec2 vTex;out vec2 vRest;out vec2 vDir;out float vR;out float vFold;
void main(){vec2 p=aPos*uView.x+uView.yz;gl_Position=vec4(p.x/uRes.x*2.-1.,1.-p.y/uRes.y*2.,0.,1.);vTex=aTex;vRest=aRest;vDir=aDir;vR=aR;vFold=aFold;}`;
const FS=`#version 300 es
precision highp float;
in vec2 vTex;in vec2 vRest;in vec2 vDir;in float vR;in float vFold;
uniform sampler2D uTex;uniform sampler2D uNrm;uniform int uLive;uniform vec3 uL;uniform vec3 uAmb;uniform vec3 uSun;uniform vec3 uBnc;uniform vec2 uBncDir;uniform vec3 uRim;
uniform vec3 uGround;uniform float uShadowK;uniform float uHandU;uniform float uFlatHands;
uniform vec3 uBaked;uniform float uExpo;uniform float uDark;uniform float uFoldOn;uniform float uGrid;uniform vec4 uTint;
out vec4 o;
// uLive: 0 = lớp vẽ sẵn sáng (chỉ nhân màu môi trường) · 1 = dải màu gốc, pháp tuyến trụ dựng từ dải · 2 = lớp cứng màu gốc + normal map · 3 = lớp cứng màu gốc, không normal map (pháp tuyến nhìn thẳng)
void main(){vec4 c=texture(uTex,vTex);if(c.a<.004)discard;vec3 col=c.rgb;
  if(uLive>=1){vec2 nxy;float nz;float form=1.;
    if(uLive==1){float s=clamp(vRest.y/max(vR,.5),-1.,1.);nz=sqrt(max(0.,1.-s*s));nxy=s*vec2(-vDir.y,vDir.x);form=.86+.14*nz; // khối mềm cho phép vẽ trong quy chuẩn mới
      if(uFlatHands>0.&&vRest.x>uHandU){nxy=vec2(0.);nz=1.;}}
    else if(uLive==2){vec3 n=texture(uNrm,vTex).xyz*2.-1.;nxy=vec2(vDir.x*n.x-vDir.y*n.y,vDir.y*n.x+vDir.x*n.y);nz=n.z;}
    else{nxy=vec2(0.);nz=1.;}
    vec3 N=normalize(vec3(nxy,nz));float ndl=max(0.,dot(N,uL));float ndb=max(0.,dot(N.xy,uBncDir));float sky=.6+.4*max(0.,-N.y);
    // tương phản cục bộ (quyết định 2 của Gate 01): giữa nắng, phía khuất sáng nhận ít trời hơn (vách hố che), phía sáng giữ nguyên
    float amb=1.-uShadowK*(1.-ndl);
    vec3 lit=uAmb*sky*amb+uSun*ndl+uBnc*ndb+uGround*max(0.,N.y);
    float rim=pow(1.-N.z,3.)*max(0.,dot(normalize(N.xy+vec2(1e-5)),normalize(uL.xy+vec2(1e-5))));
    col=col*lit*form+col*uRim*rim*1.6;
  } else col=col*uBaked;
  col*=uDark*uExpo;
  if(uFoldOn>0.&&vFold>.01){float cr=.5+.5*sin(vRest.x*2.3+vRest.y*.7);col*=1.-.42*vFold*smoothstep(.55,1.,cr);}
  if(uGrid>0.&&abs(vRest.x)+abs(vRest.y)>1e-4){ // lớp cứng (đầu, búa…) không có toạ độ dải nên không kẻ lưới
    vec2 g=abs(fract(vRest/4.+.5)-.5)*4.;vec2 fw=fwidth(vRest)*1.2;float l=1.-min(smoothstep(0.,fw.x,g.x),smoothstep(0.,fw.y,g.y));col=mix(col,vec3(.95,.85,.35),l*.85);}
  col=mix(col,uTint.rgb,uTint.a);
  o=vec4(col,c.a);}`;
export const STRIDE=10;
export class LitGL{
  constructor(canvas){const gl=this.gl=canvas.getContext('webgl2',{premultipliedAlpha:false,antialias:true,preserveDrawingBuffer:true,alpha:true});
    if(!gl)throw new Error('Trình duyệt không có WebGL2');
    const sh=(t,src)=>{const s=gl.createShader(t);gl.shaderSource(s,src);gl.compileShader(s);if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw new Error(gl.getShaderInfoLog(s));return s;};
    const p=this.p=gl.createProgram();gl.attachShader(p,sh(gl.VERTEX_SHADER,VS));gl.attachShader(p,sh(gl.FRAGMENT_SHADER,FS));gl.linkProgram(p);
    if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw new Error(gl.getProgramInfoLog(p));
    this.u=Object.fromEntries(['uView','uRes','uTex','uNrm','uGround','uShadowK','uHandU','uFlatHands','uLive','uL','uAmb','uSun','uBnc','uBncDir','uRim','uBaked','uExpo','uDark','uFoldOn','uGrid','uTint'].map(n=>[n,gl.getUniformLocation(p,n)]));
    this.vao=gl.createVertexArray();gl.bindVertexArray(this.vao);this.buf=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,this.buf);
    let off=0;for(const [n,k] of [['aPos',2],['aTex',2],['aRest',2],['aDir',2],['aR',1],['aFold',1]]){const l=gl.getAttribLocation(p,n);gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,k,gl.FLOAT,false,STRIDE*4,off*4);off+=k;}
    this.tex=new Map();this.stats={draws:0,tris:0};
  }
  // Giao diện giống GLRenderer của Luồng A để dùng được Scene.items(…,{glr}).
  texture(key,canvas){const gl=this.gl;if(this.tex.has(key))return this.tex.get(key);const t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);
    gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,false);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,canvas);gl.generateMipmap(gl.TEXTURE_2D);
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
    const o={t,w:canvas.width,h:canvas.height,bytes:canvas.width*canvas.height*4*4/3};this.tex.set(key,o);return o;}
  textureBytes(){let b=0;for(const o of this.tex.values())b+=o.bytes;return b;}
  begin(w,h){const gl=this.gl,c=gl.canvas;if(c.width!==w||c.height!==h){c.width=w;c.height=h;}gl.viewport(0,0,w,h);gl.disable(gl.SCISSOR_TEST);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT);
    gl.useProgram(this.p);gl.bindVertexArray(this.vao);gl.enable(gl.BLEND);gl.blendFuncSeparate(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA,gl.ONE,gl.ONE_MINUS_SRC_ALPHA);
    gl.uniform2f(this.u.uRes,w,h);this.stats={draws:0,tris:0};}
  // items: danh sách của Scene.items (Luồng A). sl: shaderLight(lt). view: {s,ox,oy} thế giới → điểm ảnh.
  draw(items,view,sl,{grid=false,fold=true}={}){const gl=this.gl,u=this.u;
    gl.uniform3f(u.uView,view.s,view.ox,view.oy);gl.uniform3f(u.uL,...sl.L);gl.uniform3f(u.uAmb,...sl.amb);gl.uniform3f(u.uSun,...sl.sun);gl.uniform3f(u.uBnc,...sl.bounce);
    gl.uniform2f(u.uBncDir,...sl.bounceDir);gl.uniform3f(u.uRim,...sl.rim);gl.uniform3f(u.uBaked,...sl.baked);gl.uniform1f(u.uExpo,sl.expo);
    gl.uniform1f(u.uGrid,grid?1:0);gl.uniform1f(u.uFoldOn,fold?1:0);gl.uniform3f(u.uGround,...sl.ground);gl.uniform1f(u.uShadowK,sl.shadowK);gl.uniform1f(u.uFlatHands,sl.flatHands?1:0);
    gl.uniform1i(u.uTex,0);gl.uniform1i(u.uNrm,1);
    for(const it of items){if(!it.n)continue;gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,it.nrm?it.nrm.t:it.tex.t);gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,it.tex.t);
      gl.uniform1i(u.uLive,it.mode??(it.live?1:0));gl.uniform1f(u.uHandU,it.strip&&it.strip.kind==='arm'?it.strip.x[3]:1e9);gl.uniform1f(u.uDark,it.dark??1);gl.uniform4f(u.uTint,...(it.tint||[0,0,0,0]));
      gl.bufferData(gl.ARRAY_BUFFER,it.verts.subarray(0,it.n*STRIDE),gl.STREAM_DRAW);gl.drawArrays(gl.TRIANGLES,0,it.n);this.stats.draws++;this.stats.tris+=it.n/3;}}
}
