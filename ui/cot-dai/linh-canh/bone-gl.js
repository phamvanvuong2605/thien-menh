// MD3a.1 · Mảnh xương WebGL2: chiếu sáng từ bản đồ độ cao theo vị trí mặt trời/trăng trên Thiên Bàn,
// xuyên sáng hổ phách khi nung, ánh sáng lọt qua vết nứt và quầng tỏa (mipmap) quanh mép.
// Không có WebGL2 thì trả null để trang dùng họa sư 2D của MD3a.
// MD3a.2: setAlbedo(ảnh) nạp xuong-albedo.webp; không gọi thì shader giữ màu ngà thủ tục như MD3a.1.
import {MAP_W,MAP_H} from './maps.js';

const VS=`#version 300 es
in vec2 aPos;out vec2 vUv;uniform float uScaleX;
void main(){vUv=vec2(aPos.x*.5+.5,.5-aPos.y*.5);gl_Position=vec4(aPos.x*uScaleX,aPos.y,0.,1.);}`;
const FS=`#version 300 es
precision highp float;
in vec2 vUv;out vec4 o;
uniform sampler2D uH,uM,uE,uA;
uniform vec3 uL,uLightCol,uAmb,uTint,uRim;
uniform vec2 uTexel;
uniform float uTime,uSide,uGlow,uFront,uUseA,uPillow;
float hsh(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float nz(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
  return mix(mix(hsh(i),hsh(i+vec2(1,0)),f.x),mix(hsh(i+vec2(0,1)),hsh(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float v=0.,a=.5;for(int i=0;i<5;i++){v+=a*nz(p);p*=2.03;a*=.5;}return v;}
float H(vec2 uv){return texture(uH,uv).r;}
void main(){
  float m=texture(uM,vUv).r;
  vec3 em=texture(uE,vUv).rgb;
  vec3 glowE=textureLod(uE,vUv,3.).rgb*.9+textureLod(uE,vUv,4.5).rgb*.9+textureLod(uE,vUv,6.).rgb*.7;
  vec3 amber=vec3(1.,.52,.14),jade=vec3(.42,.98,.76),white=vec3(.95,.97,1.);
  vec3 emCol=em.r*amber+em.g*jade+em.b*white;
  vec3 glowCol=glowE.r*amber+glowE.g*jade+glowE.b*white;
  // quầng ngoài xương
  if(m<.02){
    vec3 g=glowCol*uGlow*.55;float a=clamp(max(g.r,max(g.g,g.b)),0.,1.);
    o=vec4(g,a);return;
  }
  float h=H(vUv);
  vec2 e=uTexel*1.5;
  float dx=H(vUv+vec2(e.x,0))-H(vUv-vec2(e.x,0));
  float dy=H(vUv+vec2(0,e.y))-H(vUv-vec2(0,e.y));
  float micro=fbm(vUv*vec2(90.,110.))-.5;
  // MD3a.2: độ phồng theo mặt nạ mờ cho mép bo tròn có khối (uPillow=0 giữ MD3a.1)
  vec2 pe=uTexel*7.;
  float px=textureLod(uM,vUv+vec2(pe.x,0),3.2).r-textureLod(uM,vUv-vec2(pe.x,0),3.2).r;
  float py=textureLod(uM,vUv+vec2(0,pe.y),3.2).r-textureLod(uM,vUv-vec2(0,pe.y),3.2).r;
  vec3 n=normalize(vec3(-((dx+micro*.004)*13.+px*uPillow)*uSide,-((dy+micro*.004)*13.+py*uPillow),1.)); // y hướng xuống như canvas
  vec3 L=normalize(uL);
  float diff=max(dot(n,L),0.);
  float wrap=max((dot(n,L)+.35)/1.35,0.);
  vec3 V=vec3(0,0,1),R=reflect(-L,n);
  float spec=pow(max(dot(R,V),0.),uFront>.5?36.:18.)*(uFront>.5?.35:.18);
  // độ khoét: so với độ cao làm mờ xung quanh
  float blurH=textureLod(uH,vUv,3.5).r,nearH=textureLod(uH,vUv,1.5).r;
  float cavity=clamp(max((blurH-h)*4.,(nearH-h)*9.),0.,1.);
  // màu ngà: loang, ố, sâu thì sẫm ấm
  float stain=fbm(vUv*6.+3.1);
  vec3 ivory=mix(vec3(.95,.89,.76),vec3(.86,.76,.58),smoothstep(.45,.85,stain));
  ivory=mix(ivory,vec3(.98,.95,.86),smoothstep(.55,.9,h)*.4);
  // MD3a.2: màu vẽ tay (albedo) cùng UV bản đồ độ cao; mặt trước soi gương như bản đồ
  if(uUseA>.5){vec3 alb=texture(uA,vec2(uFront>.5?1.-vUv.x:vUv.x,vUv.y)).rgb;ivory=mix(ivory,alb*vec3(1.03,1.,.94),.5);ivory=mix(ivory,vec3(dot(ivory,vec3(.33))),.25);}
  ivory=mix(ivory,vec3(.36,.24,.13),cavity*.85);
  ivory*=uTint;
  vec3 col=ivory*(uAmb*(1.-cavity*.5)+uLightCol*mix(wrap,diff,.7)*.82)+uLightCol*spec*(1.-cavity);
  // mép xương tối dần (độ dày cong ra sau)
  float edge=textureLod(uM,vUv,3.).r;
  col*=mix(.55,1.,smoothstep(.35,.95,edge));
  // MD3a.2: viền hổ phách (ánh xuyên mép mỏng như tranh gốc); MD3a.1 truyền 0
  col+=uRim*(1.-smoothstep(.3,.92,edge))*(.6+.4*sin(uTime*1.3+vUv.y*9.));
  // độ dày mỏng ở mép: ánh sáng xuyên
  float thin=1.-smoothstep(.12,.55,h);
  col+=ivory*uLightCol*thin*.12;
  // xuyên sáng hổ phách khi nung (tán xạ dưới bề mặt)
  col+=amber*glowE.r*(.55+thin*.9)*vec3(1.,.85,.7);
  col+=jade*glowE.g*.25;
  col+=emCol*(.8+cavity*.8);
  col*=mix(1.,smoothstep(0.,.25,m),1.);
  o=vec4(col*m,m);
}`;

function shader(gl,type,src){
  const s=gl.createShader(type);gl.shaderSource(s,src);gl.compileShader(s);
  if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(s));
  return s;
}
export function createBoneGL(){
  const canvas=document.createElement('canvas');
  canvas.width=MAP_W;canvas.height=MAP_H;
  const gl=canvas.getContext('webgl2',{premultipliedAlpha:true,alpha:true,antialias:true,preserveDrawingBuffer:true});
  if(!gl)return null;
  let prog;
  try{
    prog=gl.createProgram();
    gl.attachShader(prog,shader(gl,gl.VERTEX_SHADER,VS));
    gl.attachShader(prog,shader(gl,gl.FRAGMENT_SHADER,FS));
    gl.linkProgram(prog);
    if(!gl.getProgramParameter(prog,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(prog));
  }catch(error){console.warn('Cốt Đài WebGL:',error);return null;}
  gl.useProgram(prog);
  const buf=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,buf);
  gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),gl.STATIC_DRAW);
  const loc=gl.getAttribLocation(prog,'aPos');gl.enableVertexAttribArray(loc);gl.vertexAttribPointer(loc,2,gl.FLOAT,false,0,0);
  const U=name=>gl.getUniformLocation(prog,name);
  const tex=['uH','uM','uE'].map((name,i)=>{
    const t=gl.createTexture();gl.activeTexture(gl.TEXTURE0+i);gl.bindTexture(gl.TEXTURE_2D,t);
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
    gl.uniform1i(U(name),i);
    return t;
  });
  gl.uniform2f(U('uTexel'),1/MAP_W,1/MAP_H);
  gl.uniform1i(U('uA'),3);gl.uniform1f(U('uUseA'),0);
  function setAlbedo(image){
    if(!image)return;
    const t=gl.createTexture();gl.activeTexture(gl.TEXTURE3);gl.bindTexture(gl.TEXTURE_2D,t);
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
    gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,image);
    gl.uniform1f(U('uUseA'),1);
  }
  function upload(maps,which=['height','mask','emit']){
    for(const [i,name] of ['height','mask','emit'].entries()){
      if(!which.includes(name))continue;
      gl.activeTexture(gl.TEXTURE0+i);gl.bindTexture(gl.TEXTURE_2D,tex[i]);
      gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,maps[name]);
      gl.generateMipmap(gl.TEXTURE_2D);
    }
  }
  // o: {scaleX, light:[x,y,z], lightCol, amb, tint, glow, front, t}
  function render(o){
    gl.viewport(0,0,MAP_W,MAP_H);
    gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT);
    gl.uniform1f(U('uScaleX'),Math.max(0.02,o.scaleX));
    gl.uniform3f(U('uL'),...o.light);
    gl.uniform3f(U('uLightCol'),...o.lightCol);
    gl.uniform3f(U('uAmb'),...o.amb);
    gl.uniform3f(U('uTint'),...(o.tint??[1,1,1]));
    gl.uniform3f(U('uRim'),...(o.rim??[0,0,0]));
    gl.uniform1f(U('uPillow'),o.pillow??0);
    gl.uniform1f(U('uGlow'),o.glow??1);
    gl.uniform1f(U('uSide'),1);
    gl.uniform1f(U('uFront'),o.front?1:0);
    gl.uniform1f(U('uTime'),o.t??0);
    gl.drawArrays(gl.TRIANGLE_STRIP,0,4);
  }
  return {canvas,upload,render,setAlbedo,gl};
}
