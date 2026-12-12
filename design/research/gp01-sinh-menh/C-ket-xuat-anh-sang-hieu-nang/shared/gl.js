// GP01 · Luồng C — Bộ vẽ WebGL2: gộp mọi lớp của mọi nhân vật vào MỘT lần gọi vẽ từ một atlas.
// Chế độ màu: 'baked' (ảnh vẽ sẵn sáng × màu môi trường, giống đường Canvas 2D) | 'normal' (albedo + normal map,
// chiếu sáng từng điểm ảnh; pháp tuyến quay theo xương nên sáng luôn đúng hướng dù tay xoay 180°).
// Lưới: grid=[nx,ny] > [1,1] chia mỗi lớp thành lưới và trộn hai xương (cha/con) theo kiểu skinning tuyến tính trên CPU
// — chỉ để ĐO chi phí biến dạng lưới; phòng thử biến dạng thuộc Luồng A.
import {ORDER} from './bones.js';
const CHILD={thigh_f:'shin_f',shin_f:'foot_f',thigh_n:'shin_n',shin_n:'foot_n',upperArm_f:'foreArm_f',foreArm_f:'hand_f',upperArm_n:'foreArm_n',foreArm_n:'hand_n',spine1:'spine2',spine2:'neck',neck:'head'};
const VS=`#version 300 es
in vec2 aPos;in vec2 aUv;in vec2 aNuv;in vec2 aRot;in float aFar;
uniform mat3 uView;uniform mat3 uPre;out vec2 vUv;out vec2 vNuv;out vec2 vRot;out float vFar;
void main(){vec3 p=uView*(uPre*vec3(aPos,1.));gl_Position=vec4(p.xy,0.,1.);vUv=aUv;vNuv=aNuv;vRot=aRot;vFar=aFar;}`;
const FS=`#version 300 es
precision mediump float;in vec2 vUv;in vec2 vNuv;in vec2 vRot;in float vFar;
uniform sampler2D uTex;uniform int uMode;uniform float uShadowA;
uniform vec3 uAmb;uniform vec3 uSun;uniform vec3 uBounce;uniform vec2 uToL;uniform vec2 uBDir;uniform float uSunK;uniform float uBounceK;uniform float uRimK;
uniform vec3 uFog;uniform float uFogK;uniform vec3 uEnv;out vec4 o;
void main(){vec4 a=texture(uTex,vUv);if(a.a<.004)discard;
 if(uMode==2){if(a.a<.5)discard;o=vec4(0.,0.,0.,uShadowA);return;}
 vec3 alb=a.rgb/a.a;vec3 c;
 if(uMode==0){c=alb*uEnv;}
 else{vec4 nm=texture(uTex,vNuv);vec3 nn=nm.rgb/max(nm.a,.004);vec2 nl=nn.xy*2.-1.;
  vec2 n=vec2(nl.x*vRot.x-nl.y*vRot.y,nl.x*vRot.y+nl.y*vRot.x);float nz=nn.z;
  vec3 L=normalize(vec3(uToL,.55));float ndl=max(0.,dot(vec3(n,nz),L));float ndb=max(0.,dot(n,uBDir));float sky=.6+.4*max(0.,-n.y);
  c=alb*(uAmb*sky+uSun*uSunK*ndl*1.05+uBounce*uBounceK*ndb*.6);
  c+=uSun*uRimK*pow(1.-nz,2.)*max(0.,dot(n,normalize(uToL)))*.9;}
 c=mix(c,uFog,uFogK);o=vec4(c*a.a,a.a);}`;
export class GLChars{
  constructor(canvas){const gl=this.gl=canvas.getContext('webgl2',{premultipliedAlpha:true,alpha:true,antialias:false,stencil:true,preserveDrawingBuffer:true});
    if(!gl)throw new Error('Trình duyệt không có WebGL2');
    const sh=(t,s)=>{const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))throw new Error(gl.getShaderInfoLog(o));return o;};
    const p=this.p=gl.createProgram();gl.attachShader(p,sh(gl.VERTEX_SHADER,VS));gl.attachShader(p,sh(gl.FRAGMENT_SHADER,FS));gl.linkProgram(p);
    if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw new Error(gl.getProgramInfoLog(p));
    this.u={};for(const n of ['uView','uPre','uTex','uMode','uShadowA','uAmb','uSun','uBounce','uToL','uBDir','uSunK','uBounceK','uRimK','uFog','uFogK','uEnv'])this.u[n]=gl.getUniformLocation(p,n);
    this.vao=gl.createVertexArray();gl.bindVertexArray(this.vao);this.vbo=gl.createBuffer();this.ibo=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,this.vbo);gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,this.ibo);
    const F=9*4;let off=0;for(const [n,k] of [['aPos',2],['aUv',2],['aNuv',2],['aRot',2],['aFar',1]]){const l=gl.getAttribLocation(p,n);gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,k,gl.FLOAT,false,F,off);off+=k*4;}
    this.cap=0;this.v=null;this.idx=null;this.n=0;this.ni=0;this.drawCalls=0;}
  setAtlas(atlas){const gl=this.gl;this.atlas=atlas;this.tex=this.tex||gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,this.tex);
    gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,true);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,atlas.canvas);
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);gl.generateMipmap(gl.TEXTURE_2D);
    this.texBytes=Math.round(atlas.W*atlas.H*4*4/3);} // ước lượng có mipmap
  grow(nv,ni){if(nv*9<=(this.v?.length||0)&&ni<=(this.idx?.length||0))return;this.v=new Float32Array(Math.max(nv*9,(this.v?.length||0)*2));this.idx=new Uint32Array(Math.max(ni,(this.idx?.length||0)*2));}
  begin(){this.n=0;this.ni=0;}
  // Thêm một nhân vật: X từ boneXforms(), parts từ makeTestParts(). variant: lớp màu; grid: [nx,ny].
  addChar(X,parts,{variant='albedo',grid=[1,1]}={}){const A=this.atlas,[nx,ny]=grid;
    for(const id of ORDER){const xf=X[id],P=parts[id];if(!xf||xf.hidden)continue;const r=A.rects[id+':'+variant],rn=A.rects[id+':normal'];
      const nv=(nx+1)*(ny+1),nI=nx*ny*6;this.grow(this.n+nv+64,this.ni+nI+64);
      const c=Math.cos(xf.a),s=Math.sin(xf.a),sc=1/P.scale,ch=grid[0]>1&&CHILD[id]?X[CHILD[id]]:null,len=P.len;
      const cc=ch?Math.cos(ch.a):0,cs=ch?Math.sin(ch.a):0;const base=this.n,v=this.v;
      for(let j=0;j<=ny;j++)for(let i=0;i<=nx;i++){const u=i/nx,w=j/ny,lx=(u*P.W-P.pivot.x)*sc,ly=(w*P.H-P.pivot.y)*sc;
        let X0=xf.x+c*lx-s*ly,Y0=xf.y+s*lx+c*ly;
        if(ch){const t=Math.min(1,Math.max(0,(lx-(len-P.r))/(2*P.r))),k=.5*t*t*(3-2*t);if(k>0){const qx=lx-len,X1=ch.x+cc*qx-cs*ly,Y1=ch.y+cs*qx+cc*ly;X0+=(X1-X0)*k;Y0+=(Y1-Y0)*k;}}
        const o=(this.n++)*9;v[o]=X0;v[o+1]=Y0;v[o+2]=(r.x+u*r.w)/A.W;v[o+3]=(r.y+w*r.h)/A.H;v[o+4]=(rn.x+u*rn.w)/A.W;v[o+5]=(rn.y+w*rn.h)/A.H;v[o+6]=c;v[o+7]=s;v[o+8]=P.far?1:0;}
      const I=this.idx;for(let j=0;j<ny;j++)for(let i=0;i<nx;i++){const a=base+j*(nx+1)+i,b=a+1,d=a+nx+1,e=d+1;I[this.ni++]=a;I[this.ni++]=b;I[this.ni++]=d;I[this.ni++]=b;I[this.ni++]=e;I[this.ni++]=d;}}
  }
  // Vẽ: view = {x,y,w,h} vùng thế giới hiện trên canvas. lt từ lightFor(). shadow: {k, shear, sq, ground} hoặc null.
  draw(view,lt,{mode='normal',shadow=null,clear=[0,0,0,0]}={}){const gl=this.gl,u=this.u,cv=gl.canvas;this.drawCalls=0;
    gl.viewport(0,0,cv.width,cv.height);gl.clearColor(...clear);gl.clearStencil(0);gl.clear(gl.COLOR_BUFFER_BIT|gl.STENCIL_BUFFER_BIT);
    gl.useProgram(this.p);gl.bindVertexArray(this.vao);gl.bindBuffer(gl.ARRAY_BUFFER,this.vbo);gl.bufferData(gl.ARRAY_BUFFER,this.v.subarray(0,this.n*9),gl.STREAM_DRAW);
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,this.ibo);gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,this.idx.subarray(0,this.ni),gl.STREAM_DRAW);
    const sx=2/view.w,sy=-2/view.h;gl.uniformMatrix3fv(u.uView,false,[sx,0,0,0,sy,0,-1-view.x*sx,1-view.y*sy,1]);
    gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,this.tex);gl.uniform1i(u.uTex,0);
    gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);
    const n3=c=>c.map(v=>v/255);
    gl.uniform3fv(u.uAmb,n3(lt.amb).map(v=>v*lt.ambK*1.5));gl.uniform3fv(u.uSun,n3(lt.sunColor));gl.uniform3fv(u.uBounce,n3(lt.bounce));
    gl.uniform2f(u.uToL,lt.toLight.x,lt.toLight.y);gl.uniform2f(u.uBDir,lt.bounceDir.x,lt.bounceDir.y);gl.uniform1f(u.uSunK,lt.sun);gl.uniform1f(u.uBounceK,lt.bounceK);gl.uniform1f(u.uRimK,lt.rimK);
    gl.uniform3fv(u.uFog,n3(lt.fog.color));gl.uniform1f(u.uFogK,lt.fog.k);
    gl.uniform3fv(u.uEnv,lt.amb.map((a,i)=>Math.min(255,a*lt.ambK*1.35+lt.sunColor[i]*lt.sun*.28)/255));
    if(shadow&&shadow.k>.01){ // bóng đổ: cùng lưới, ma trận xiên; stencil để mỗi điểm ảnh chỉ tối một lần (không chồng đậm ở chỗ tay chân chồng nhau)
      const g=shadow.ground,sh=shadow.shear,sq=shadow.sq;gl.uniformMatrix3fv(u.uPre,false,[1,0,0,-sh/sq*0-sh,-sq,0,sh*g,g+sq*g,1]);
      gl.enable(gl.STENCIL_TEST);gl.stencilFunc(gl.EQUAL,0,0xff);gl.stencilOp(gl.KEEP,gl.KEEP,gl.INCR);
      gl.uniform1i(u.uMode,2);gl.uniform1f(u.uShadowA,shadow.k);gl.drawElements(gl.TRIANGLES,this.ni,gl.UNSIGNED_INT,0);this.drawCalls++;gl.disable(gl.STENCIL_TEST);}
    gl.uniformMatrix3fv(u.uPre,false,[1,0,0,0,1,0,0,0,1]);gl.uniform1i(u.uMode,mode==='normal'?1:0);
    gl.drawElements(gl.TRIANGLES,this.ni,gl.UNSIGNED_INT,0);this.drawCalls++;}
}
