// MD1d · Kết xuất tranh vẽ tay bằng lưới biến dạng theo khung xương 2D (WebGL).
// Tranh được chia lưới; mỗi đỉnh gắn trọng số với tối đa 2 xương; khung xương tạo
// tư thế bằng FK. Shader lo hòa tan (hiện hình dâng từ chân, tan từ đầu xuống),
// bóng ma ngọc, chớp trúng đòn và tro hóa. Không có WebGL thì trả về null.

const VS=`attribute vec2 p;attribute vec2 uv;uniform vec4 box;varying vec2 v;varying vec2 q;
void main(){v=uv;q=p;gl_Position=vec4((p.x-box.x)/box.z*2.0-1.0,1.0-(p.y-box.y)/box.w*2.0,0.0,1.0);}`;
const FS=`precision mediump float;varying vec2 v;varying vec2 q;uniform sampler2D tex;
uniform float reveal,spectral,flash,ash,vanish,coreK,groundY,lit;uniform vec2 span;uniform vec3 sunL,core;
float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.0-2.0*f);
 return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
void main(){vec4 c=texture2D(tex,v);
 float y=clamp((q.y-span.x)/(span.y-span.x),0.0,1.0);
 float nz=n(q*0.045)*0.6+n(q*0.12)*0.4;
 // hiện hình: dâng từ chân (y=1) lên đầu
 float up=(1.0-y)*0.78+nz*0.22;
 float rv=reveal*1.08;
 float r=1.0-smoothstep(rv-0.03,rv+0.03,up);
 float edgeR=(1.0-smoothstep(0.0,0.05,abs(up-rv)))*step(0.001,reveal)*step(reveal,0.999);
 // tan rã: từ đầu xuống chân
 float dn=y*0.75+nz*0.25;
 float k=smoothstep(vanish-0.03,vanish+0.03,dn);
 float edgeV=(1.0-smoothstep(0.0,0.05,abs(dn-vanish)))*step(0.001,vanish);
 float a=c.a*r*k;
 vec3 col=c.rgb/max(c.a,0.001);
 // chiếu sáng trong shader (MD1e): nắng, ánh hồn hỏa từ lõi ngực, đất tối dần dưới chân, hạt sơn
 if(lit>0.5){
  float sl=clamp(sunL.x*q.x+sunL.y*q.y+sunL.z,0.0,1.0);
  col=col*(0.84+0.2*sl)+vec3(1.0,0.93,0.8)*0.06*sl;
  float cd=length(q-core.xy)/core.z;col+=vec3(0.45,1.0,0.78)*0.13*coreK*max(0.0,1.0-cd*cd);
  col*=1.0-0.36*smoothstep(groundY-110.0,groundY,q.y);
  col*=1.0+(h(floor(q*1.3))-0.5)*0.07;
 }
 float g=dot(col,vec3(0.3,0.55,0.15));
 col=mix(col,vec3(g*0.75,g*0.74,g*0.7),ash);
 col=mix(col,vec3(0.45,1.0,0.78)*(0.35+g),spectral);
 col+=vec3(flash);
 col=mix(col,vec3(0.6,1.0,0.84),clamp((edgeR+edgeV)*1.4,0.0,1.0));
 float aa=a*(1.0-spectral*0.35);
 gl_FragColor=vec4(col*aa,aa);}`;

const mat=(a,tx,ty)=>({c:Math.cos(a),s:Math.sin(a),tx,ty});

export function createSkinned(image,rig,opts={}){
  const canvas=document.createElement('canvas');
  const gl=canvas.getContext('webgl',{premultipliedAlpha:true,preserveDrawingBuffer:true,antialias:true});
  if(!gl)return null;
  const sh=(type,src)=>{const s=gl.createShader(type);gl.shaderSource(s,src);gl.compileShader(s);if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(s));return s;};
  const prog=gl.createProgram();gl.attachShader(prog,sh(gl.VERTEX_SHADER,VS));gl.attachShader(prog,sh(gl.FRAGMENT_SHADER,FS));gl.linkProgram(prog);gl.useProgram(prog);
  // Mỗi lớp (thân, kiếm…) có kết cấu và lưới riêng, không chung đỉnh: xoay mạnh không kéo giãn sang lớp khác
  const W=image.width,H=image.height,TW=2**Math.ceil(Math.log2(W)),TH=2**Math.ceil(Math.log2(H));
  const bones=rig.bones;
  const uvLoc=gl.getAttribLocation(prog,'uv'),pLoc=gl.getAttribLocation(prog,'p');
  const segDist=(p,b)=>{const [ax,ay]=b.head,[bx,by]=b.tail,dx=bx-ax,dy=by-ay,l=dx*dx+dy*dy;let t=l?((p[0]-ax)*dx+(p[1]-ay)*dy)/l:0;t=Math.max(0,Math.min(1,t));return Math.hypot(p[0]-ax-dx*t,p[1]-ay-dy*t);};
  const inPoly=(x,y,poly)=>{let c=false;for(let i=0,j=poly.length-1;i<poly.length;j=i++){const [xi,yi]=poly[i],[xj,yj]=poly[j];if((yi>y)!==(yj>y)&&x<(xj-xi)*(y-yi)/(yj-yi)+xi)c=!c;}return c;};
  const layers=rig.layers??[{name:'all'}];
  const step=opts.step??14,cols=Math.ceil(W/step),rows=Math.ceil(H/step);
  const meshes=layers.map(L=>{
    const pad=document.createElement('canvas');pad.width=TW;pad.height=TH;const px=pad.getContext('2d');px.drawImage(image,0,0);
    const cut=poly=>{px.beginPath();poly.forEach(([x,y],i)=>i?px.lineTo(x,y):px.moveTo(x,y));px.closePath();px.fill();};
    if(L.poly){px.globalCompositeOperation='destination-in';cut(L.poly);}
    for(const o of layers)if(o!==L&&o.poly&&!L.poly){px.globalCompositeOperation='destination-out';cut(o.poly);}
    px.globalCompositeOperation='source-over';
    const alpha=px.getImageData(0,0,W,H).data;
    const tex=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,tex);
    gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,true);
    gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,pad);gl.generateMipmap(gl.TEXTURE_2D);
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);
    const used=(cx,cy)=>{for(let y=Math.max(0,cy*step-2);y<Math.min(H,(cy+1)*step+2);y+=2)for(let x=Math.max(0,cx*step-2);x<Math.min(W,(cx+1)*step+2);x+=2)if(alpha[(y*W+x)*4+3]>8)return true;return false;};
    const vid=new Map(),verts=[],idx=[];
    const vert=(i,j)=>{const k=j*(cols+1)+i;if(!vid.has(k)){vid.set(k,verts.length);verts.push([Math.min(i*step,W),Math.min(j*step,H)]);}return vid.get(k);};
    for(let j=0;j<rows;j++)for(let i=0;i<cols;i++)if(used(i,j)){const a=vert(i,j),b=vert(i+1,j),c=vert(i,j+1),d=vert(i+1,j+1);idx.push(a,b,c,b,d,c);}
    const n=verts.length,bi=new Uint8Array(n*2),bw=new Float32Array(n*2),cloth=new Float32Array(n);
    verts.forEach((p,i)=>{
      if(L.bone!=null){bi[i*2]=bi[i*2+1]=L.bone;bw[i*2]=1;return;}
      let forced=null;
      for(const r of rig.regions??[])if(inPoly(p[0],p[1],r.poly)){forced=r;break;}
      let ws=bones.map((b,k)=>({k,w:Math.exp(-((segDist(p,b)/(b.reach??30))**2))*(b.bias??1)}));
      if(forced?.bones)ws=ws.filter(o=>forced.bones.includes(o.k));
      ws.sort((a,b)=>b.w-a.w);
      const a=ws[0],b=ws[1]??{k:a.k,w:0},sum=a.w+b.w||1;
      bi[i*2]=a.k;bi[i*2+1]=b.k;bw[i*2]=forced?.solo?1:a.w/sum;bw[i*2+1]=forced?.solo?0:b.w/sum;
      cloth[i]=forced?.cloth??0;
    });
    const uv=new Float32Array(n*2);verts.forEach((p,i)=>{uv[i*2]=p[0]/TW;uv[i*2+1]=p[1]/TH;});
    const pb=gl.createBuffer(),ub=gl.createBuffer(),ib=gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER,ub);gl.bufferData(gl.ARRAY_BUFFER,uv,gl.STATIC_DRAW);
    gl.bindBuffer(gl.ARRAY_BUFFER,pb);gl.bufferData(gl.ARRAY_BUFFER,n*8,gl.DYNAMIC_DRAW);
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,ib);gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,new Uint16Array(idx),gl.STATIC_DRAW);
    return {tex,pb,ub,ib,count:idx.length,verts,n,bi,bw,cloth,pos:new Float32Array(n*2)};
  });
  const U=name=>gl.getUniformLocation(prog,name);
  const u={sunL:U('sunL'),core:U('core'),coreK:U('coreK'),groundY:U('groundY'),lit:U('lit'),box:U('box'),reveal:U('reveal'),spectral:U('spectral'),flash:U('flash'),ash:U('ash'),vanish:U('vanish'),span:U('span')};
  gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);
  const total=meshes.reduce((a,m)=>a+m.count/3,0),nv=meshes.reduce((a,m)=>a+m.n,0);
  const rest=bones.map(b=>Math.atan2(b.tail[1]-b.head[1],b.tail[0]-b.head[0]));

  // FK: pose = {root:[dx,dy], rot:{tên xương: radian}}
  function solve(pose){
    const out=[];
    bones.forEach((b,k)=>{
      const d=pose.rot?.[b.name]??0;
      if(b.parent==null){const [dx,dy]=pose.root??[0,0];out[k]={head:[b.head[0]+dx,b.head[1]+dy],delta:d};return;}
      const P=out[b.parent],pb=bones[b.parent];
      const c=Math.cos(P.delta),s=Math.sin(P.delta),rx=b.head[0]-pb.head[0],ry=b.head[1]-pb.head[1];
      out[k]={head:[P.head[0]+rx*c-ry*s,P.head[1]+rx*s+ry*c],delta:P.delta+d};
    });
    out.forEach((o,k)=>{const b=bones[k],c=Math.cos(o.delta),s=Math.sin(o.delta),tx=b.tail[0]-b.head[0],ty=b.tail[1]-b.head[1];o.tail=[o.head[0]+tx*c-ty*s,o.head[1]+tx*s+ty*c];});
    return out;
  }
  // điểm trên tranh (tọa độ ảnh) sau khi biến dạng theo một xương
  const follow=(sol,k,p)=>{const b=bones[k],o=sol[k],c=Math.cos(o.delta),s=Math.sin(o.delta),x=p[0]-b.head[0],y=p[1]-b.head[1];return [o.head[0]+x*c-y*s,o.head[1]+x*s+y*c];};

  // tight: khung kết xuất ôm sát dáng hiện tại (MD1e); light: {sun:[a,b,c],core:[x,y,r],coreK,groundY}
  function render(pose,{box,scale=1,reveal=1,spectral=0,flash=0,ash=0,vanish=0,wind=0,t=0,tight=false,light=null}={}){
    const sol=solve(pose);
    for(const m of meshes)deform(m,sol,t,wind);
    let bx,by,bw2,bh;
    if(tight){let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;for(const m of meshes)for(let i=0;i<m.n;i++){const x=m.pos[i*2],y=m.pos[i*2+1];if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;if(y>y1)y1=y;}
      bx=Math.floor(x0)-6;by=Math.floor(y0)-6;bw2=Math.ceil(x1-x0)+12;bh=Math.ceil(y1-y0)+12;}
    else [bx,by,bw2,bh]=box;
    const Wp=Math.max(2,Math.round(bw2*scale)),Hp=Math.max(2,Math.round(bh*scale));
    if(tight){if(canvas.width<Wp||canvas.height<Hp){canvas.width=Math.max(canvas.width,Wp+64);canvas.height=Math.max(canvas.height,Hp+64);}}
    else if(canvas.width!==Wp||canvas.height!==Hp){canvas.width=Wp;canvas.height=Hp;}
    gl.viewport(0,canvas.height-Hp,Wp,Hp);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT);
    gl.uniform4f(u.box,bx,by,bw2,bh);gl.uniform1f(u.reveal,reveal);gl.uniform1f(u.spectral,spectral);gl.uniform1f(u.flash,flash);
    gl.uniform1f(u.ash,ash);gl.uniform1f(u.vanish,vanish);gl.uniform2f(u.span,rig.span[0],rig.span[1]);
    gl.uniform1f(u.lit,light?1:0);
    if(light){gl.uniform3f(u.sunL,...light.sun);gl.uniform3f(u.core,...light.core);gl.uniform1f(u.coreK,light.coreK);gl.uniform1f(u.groundY,light.groundY);}
    for(const m of meshes){
      gl.bindTexture(gl.TEXTURE_2D,m.tex);
      gl.bindBuffer(gl.ARRAY_BUFFER,m.ub);gl.enableVertexAttribArray(uvLoc);gl.vertexAttribPointer(uvLoc,2,gl.FLOAT,false,0,0);
      gl.bindBuffer(gl.ARRAY_BUFFER,m.pb);gl.bufferSubData(gl.ARRAY_BUFFER,0,m.pos);gl.enableVertexAttribArray(pLoc);gl.vertexAttribPointer(pLoc,2,gl.FLOAT,false,0,0);
      gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,m.ib);
      gl.drawElements(gl.TRIANGLES,m.count,gl.UNSIGNED_SHORT,0);
    }
    return {canvas,sol,follow:(k,p)=>follow(sol,k,p),rect:{sw:Wp,sh:Hp,x:bx,y:by,w:bw2,h:bh}};
  }
  function deform(m,sol,t,wind){
      const {verts,bi,bw,cloth,pos}=m;
      for(let i=0;i<m.n;i++){
        const p=verts[i];let x=0,y=0;
        for(let j=0;j<2;j++){const w=bw[i*2+j];if(!w)continue;const k=bi[i*2+j],b=bones[k],o=sol[k],c=Math.cos(o.delta),s=Math.sin(o.delta),dx=p[0]-b.head[0],dy=p[1]-b.head[1];
          x+=w*(o.head[0]+dx*c-dy*s);y+=w*(o.head[1]+dx*s+dy*c);}
        if(cloth[i]){const depth=Math.max(0,(p[1]-(rig.clothTop??0))/120);x+=cloth[i]*(Math.sin(t*1.7-p[1]*0.03)*4*depth+wind*depth*10);}
        pos[i*2]=x;pos[i*2+1]=y;
      }
  }
  return {render,canvas,triangles:total,vertices:nv,bones,solve,follow};
}
export {mat};
