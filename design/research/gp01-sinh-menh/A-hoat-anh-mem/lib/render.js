// Hai bộ vẽ cho cùng một danh sách hình: WebGL2 (tam giác có kết cấu, chiếu sáng lại được) và Canvas 2D (cắt từng tam giác + drawImage).
// Mục đích đối chứng: cùng hình học, cùng tranh → khác biệt chỉ do bộ vẽ (đường nứt mảnh, chi phí).
import {STRIPS,rPos,rNeg,LIGHT,props} from './body.js';
import {paintStrip,paintSprite,stripTexSize,PPU,PAD} from './paint.js';

const VS=`#version 300 es
in vec2 aPos;in vec2 aTex;in vec2 aRest;in vec2 aDir;in float aR;in float aFold;
uniform vec3 uView;uniform vec2 uRes;
out vec2 vTex;out vec2 vRest;out vec2 vDir;out float vR;out float vFold;
void main(){vec2 p=aPos*uView.x+uView.yz;gl_Position=vec4(p.x/uRes.x*2.-1.,1.-p.y/uRes.y*2.,0.,1.);vTex=aTex;vRest=aRest;vDir=aDir;vR=aR;vFold=aFold;}`;
const FS=`#version 300 es
precision highp float;
in vec2 vTex;in vec2 vRest;in vec2 vDir;in float vR;in float vFold;
uniform sampler2D uTex;uniform int uLive;uniform vec3 uLight;uniform float uGrid;uniform float uFoldOn;uniform float uDark;uniform vec4 uTint;
out vec4 o;
void main(){vec4 c=texture(uTex,vTex);if(c.a<.004)discard;vec3 col=c.rgb;
  if(uLive==1){float s=clamp(vRest.y/max(vR,.5),-1.,1.);float nz=sqrt(max(0.,1.-s*s));vec2 nxy=s*vec2(-vDir.y,vDir.x);
    vec3 L=normalize(uLight);float d=max(0.,dot(vec3(nxy,nz),L));float b=max(0.,-dot(nxy,L.xy));col=col*(.42+.75*d)+col*vec3(.10,.07,.04)*b;}
  col*=uDark;
  if(uFoldOn>0.&&vFold>.01){float cr=.5+.5*sin(vRest.x*2.3+vRest.y*.7);col*=1.-.42*vFold*smoothstep(.55,1.,cr);}
  if(uGrid>0.){vec2 g=abs(fract(vRest/4.+.5)-.5)*4.;vec2 fw=fwidth(vRest)*1.2;float l=1.-min(smoothstep(0.,fw.x,g.x),smoothstep(0.,fw.y,g.y));col=mix(col,vec3(.95,.85,.35),l*.85);}
  col=mix(col,uTint.rgb,uTint.a);
  o=vec4(col,c.a);}`;
const STRIDE=10;
export class GLRenderer{
  constructor(canvas){const gl=this.gl=canvas.getContext('webgl2',{premultipliedAlpha:false,antialias:true,preserveDrawingBuffer:true});if(!gl)throw new Error('Không có WebGL2');
    const sh=(t,src)=>{const s=gl.createShader(t);gl.shaderSource(s,src);gl.compileShader(s);if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw new Error(gl.getShaderInfoLog(s));return s;};
    const p=this.p=gl.createProgram();gl.attachShader(p,sh(gl.VERTEX_SHADER,VS));gl.attachShader(p,sh(gl.FRAGMENT_SHADER,FS));gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw new Error(gl.getProgramInfoLog(p));
    this.u=Object.fromEntries(['uView','uRes','uTex','uLive','uLight','uGrid','uFoldOn','uDark','uTint'].map(n=>[n,gl.getUniformLocation(p,n)]));
    this.vao=gl.createVertexArray();gl.bindVertexArray(this.vao);this.buf=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,this.buf);
    let off=0;for(const [n,k] of [['aPos',2],['aTex',2],['aRest',2],['aDir',2],['aR',1],['aFold',1]]){const l=gl.getAttribLocation(p,n);gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,k,gl.FLOAT,false,STRIDE*4,off*4);off+=k;}
    this.tex=new Map();this.data=new Float32Array(STRIDE*30000);
  }
  texture(key,canvas){const gl=this.gl;if(this.tex.has(key))return this.tex.get(key);const t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);
    gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,false);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,canvas);gl.generateMipmap(gl.TEXTURE_2D);
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
    const o={t,w:canvas.width,h:canvas.height};this.tex.set(key,o);return o;}
  begin(w,h){const gl=this.gl;gl.viewport(0,0,w,h);gl.disable(gl.SCISSOR_TEST);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT);gl.useProgram(this.p);gl.bindVertexArray(this.vao);
    gl.enable(gl.BLEND);gl.blendFuncSeparate(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA,gl.ONE,gl.ONE_MINUS_SRC_ALPHA);gl.uniform2f(this.u.uRes,w,h);this.W=w;this.H=h;}
  panel(x,y,w,h,bg){const gl=this.gl;gl.enable(gl.SCISSOR_TEST);gl.scissor(x,this.H-y-h,w,h);if(bg){gl.clearColor(...bg);gl.clear(gl.COLOR_BUFFER_BIT);}}
  // items: [{tex:{t}, verts:Float32Array|array, n, live, dark, tint}]
  draw(items,view,{grid=false,fold=true,light=LIGHT}={}){const gl=this.gl;gl.uniform3f(this.u.uView,view.s,view.ox,view.oy);gl.uniform3f(this.u.uLight,light.x,light.y,light.z);
    gl.uniform1f(this.u.uGrid,grid?1:0);gl.uniform1f(this.u.uFoldOn,fold?1:0);gl.activeTexture(gl.TEXTURE0);gl.uniform1i(this.u.uTex,0);
    for(const it of items){if(!it.n)continue;gl.bindTexture(gl.TEXTURE_2D,it.tex.t);gl.uniform1i(this.u.uLive,it.live?1:0);gl.uniform1f(this.u.uDark,it.dark??1);gl.uniform4f(this.u.uTint,...(it.tint||[0,0,0,0]));
      gl.bufferData(gl.ARRAY_BUFFER,it.verts.subarray(0,it.n*STRIDE),gl.STREAM_DRAW);gl.drawArrays(gl.TRIANGLES,0,it.n);}}
}

// Chuyển nhóm hình (body.js) + lớp cứng thành danh sách vẽ. policy: 'x'|'rest'|'live'.
export class Scene{
  constructor(){this.stripTex={};this.spr={};}
  ensure(glr){ // tạo tranh thử (một lần)
    if(this.ready)return;for(const st of STRIPS)for(const pol of ['x','rest','live'])this.stripTex[st.id+pol]=paintStrip(st,pol);
    for(const k of ['head','foot','hammer','chisel','eye','pupil','lid','tail'])this.spr[k]=paintSprite(k);this.ready=true;}
  items(groups,sk,{policy='rest',glr=null,extra=[]}={}){
    const out=[];const layers=[...groups.map(g=>({z:g.z,g})),...this.propLayers(sk),...extra].sort((a,b)=>a.z-b.z);
    for(const L of layers){
      if(L.g){const g=L.g,st=g.strip,{W,H,vmin}=stripTexSize(st),T=g.tri,n=T.length,a=new Float32Array(n*STRIDE);
        for(let k=0;k<n;k++){const p=T[k],o=k*STRIDE;a[o]=p.x;a[o+1]=p.y;a[o+2]=((p.u-st.uMin)*PPU+PAD)/W;a[o+3]=((p.v+vmin)*PPU+PAD)/H;a[o+4]=p.u;a[o+5]=p.v;a[o+6]=p.dc;a[o+7]=p.ds;
          a[o+8]=p.v>=0?rPos(st,p.u):rNeg(st,p.u);a[o+9]=p.fold;}
        out.push({key:st.id+policy,canvas:this.stripTex[st.id+policy],verts:a,n,live:policy==='live',tri:T,strip:st,group:g});}
      else{const s=this.spr[L.spr],a=spriteVerts(s,L);out.push({key:'spr:'+L.spr,canvas:s.cv,verts:a,n:6,live:false,dark:L.dark,sprite:L});}
    }
    if(glr)for(const it of out)it.tex=glr.texture(it.key,it.canvas);
    return out;}
  propLayers(sk){const P=props(sk),L=[];
    const foot=(F,z,dark)=>({z,spr:'foot',x:F.a.x,y:F.a.y,a:Math.atan2(F.b.y-F.a.y,F.b.x-F.a.x),dark});
    L.push(foot(P.footF,.5,.82),foot(P.footN,4.5,1));
    L.push({z:5,spr:'head',x:P.head.x,y:P.head.y,a:P.head.a});
    if(P.chisel)L.push({z:1.5,spr:'chisel',x:P.chisel.butt.x,y:P.chisel.butt.y,a:Math.atan2(P.chisel.tip.y-P.chisel.butt.y,P.chisel.tip.x-P.chisel.butt.x)});
    L.push({z:6.5,spr:'hammer',x:P.hammer.grip.x,y:P.hammer.grip.y,a:P.hammer.ha});
    return L;}
}
export function spriteVerts(s,L){const c=Math.cos(L.a||0),sn=Math.sin(L.a||0),sx=L.sx??1,sy=L.sy??1;const a=new Float32Array(6*STRIDE);
  const P=[[0,0],[1,0],[1,1],[0,0],[1,1],[0,1]];P.forEach(([tx,ty],k)=>{const lx=(tx*s.w-s.ax)*sx,ly=(ty*s.h-s.ay)*sy,o=k*STRIDE;
    a[o]=L.x+c*lx-sn*ly;a[o+1]=L.y+sn*lx+c*ly;a[o+2]=tx;a[o+3]=ty;a[o+4]=0;a[o+5]=0;a[o+6]=c;a[o+7]=sn;a[o+8]=1;a[o+9]=0;});return a;}

// Canvas 2D: mỗi tam giác = clip + setTransform(affine kết cấu → màn hình) + drawImage. Chỉ hỗ trợ tranh nướng sáng.
export function draw2D(x,items,view,{scene}){
  for(const it of items){const img=it.canvas,W=img.width,H=img.height,a=it.verts;
    for(let k=0;k<it.n;k+=3){const o0=k*STRIDE,o1=o0+STRIDE,o2=o1+STRIDE;
      const X0=a[o0]*view.s+view.ox,Y0=a[o0+1]*view.s+view.oy,X1=a[o1]*view.s+view.ox,Y1=a[o1+1]*view.s+view.oy,X2=a[o2]*view.s+view.ox,Y2=a[o2+1]*view.s+view.oy;
      const u0=a[o0+2]*W,v0=a[o0+3]*H,u1=a[o1+2]*W,v1=a[o1+3]*H,u2=a[o2+2]*W,v2=a[o2+3]*H;
      const d=(u1-u0)*(v2-v0)-(u2-u0)*(v1-v0);if(Math.abs(d)<1e-9)continue;
      const m11=((X1-X0)*(v2-v0)-(X2-X0)*(v1-v0))/d,m12=((X2-X0)*(u1-u0)-(X1-X0)*(u2-u0))/d,m21=((Y1-Y0)*(v2-v0)-(Y2-Y0)*(v1-v0))/d,m22=((Y2-Y0)*(u1-u0)-(Y1-Y0)*(u2-u0))/d;
      x.save();x.beginPath();x.moveTo(X0,Y0);x.lineTo(X1,Y1);x.lineTo(X2,Y2);x.closePath();x.clip();
      x.setTransform(m11,m21,m12,m22,X0-m11*u0-m12*v0,Y0-m21*u0-m22*v0);if(it.dark&&it.dark!==1)x.filter=`brightness(${it.dark})`;x.drawImage(img,0,0);x.restore();}}
}
