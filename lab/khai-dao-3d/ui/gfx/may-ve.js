// Bộ dựng hình: bóng hai tầng → cảnh đặc (màu + pháp tuyến + độ sâu) → sương, mây, nét mực → lớp trong → sáng loang, giấy.
import * as T from '../../vendor/three.min.js';
import {CHUNG,BONG,SANG,DAU} from './glsl.js';
import {fbm,noise,clamp,rng} from '../../game/toan.js';
export {T};
function anhNhieu(){ // ảnh nhiễu lặp được 256², bốn kênh bốn tần số
  const n=256,d=new Uint8Array(n*n*4),r=rng(77),W=(x,y,f,s)=>{let a=.5,v=0,t=0;for(let o=0;o<4;o++){const p=f<<o,g=G[o+s*4];const X=x/n*p,Y=y/n*p,xi=X|0,yi=Y|0,u=X-xi,w=Y-yi,uu=u*u*(3-2*u),ww=w*w*(3-2*w),q=(i,j)=>g[((j%p+p)%p)*p+((i%p+p)%p)];
    v+=a*(q(xi,yi)*(1-uu)*(1-ww)+q(xi+1,yi)*uu*(1-ww)+q(xi,yi+1)*(1-uu)*ww+q(xi+1,yi+1)*uu*ww);t+=a;a*=.52;}return v/t;};
  const F=[4,8,12,24],G=[];for(let s=0;s<4;s++)for(let o=0;o<4;o++){const p=F[s]<<o;G.push(Float32Array.from({length:p*p},r));}
  for(let y=0;y<n;y++)for(let x=0;x<n;x++)for(let c=0;c<4;c++)d[(y*n+x)*4+c]=clamp((W(x,y,F[c],c)-.5)*1.55+.5)*255;
  const t=new T.DataTexture(d,n,n,T.RGBAFormat);t.wrapS=t.wrapT=T.RepeatWrapping;t.magFilter=T.LinearFilter;t.minFilter=T.LinearMipmapLinearFilter;t.generateMipmaps=true;t.needsUpdate=true;return t;
}
const C=(r,g,b)=>new T.Vector3(r,g,b);
export function taoMayVe(canvas,{chatLuong=2}={}){
  const gl=new T.WebGLRenderer({canvas,antialias:false,alpha:false,powerPreference:'high-performance',preserveDrawingBuffer:false});
  gl.outputColorSpace=T.LinearSRGBColorSpace;gl.toneMapping=T.NoToneMapping;gl.autoClear=false;gl.shadowMap.enabled=false;gl.info.autoReset=false;
  const U={uTime:{value:0},uCam:{value:C(0,0,0)},uSun:{value:C(.46,.62,.42).normalize()},uSunCol:{value:C(1.15,.86,.54)},uAmbUp:{value:C(.46,.545,.585)},uAmbDn:{value:C(.13,.175,.215)},
    uNoise:{value:anhNhieu()},uTear:{value:[0,1,2].map(()=>new T.Vector4())},uFogLo:{value:C(.155,.215,.232)},uFogHi:{value:C(.60,.475,.375)},uCeil:{value:C(.335,.405,.425)},uSkyA:{value:C(.075,.205,.335)},uSkyB:{value:C(.66,.50,.37)},
    uFogP:{value:new T.Vector4(.0085,40,.0013,0)},uWind:{value:new T.Vector4(1,0,.2,0)},uKhi:{value:0},
    uShN:{value:null},uShF:{value:null},uShNM:{value:new T.Matrix4()},uShFM:{value:new T.Matrix4()}};
  const mkSh=n=>{const r=new T.WebGLRenderTarget(n,n,{minFilter:T.NearestFilter,magFilter:T.NearestFilter,depthBuffer:true,format:T.RedFormat,type:T.UnsignedByteType});r.depthTexture=new T.DepthTexture(n,n,T.UnsignedIntType);r.depthTexture.minFilter=r.depthTexture.magFilter=T.NearestFilter;return r;};
  const shN=mkSh(2048),shF=mkSh(1024);U.uShN.value=shN.depthTexture;U.uShF.value=shF.depthTexture;
  const camN=new T.OrthographicCamera(-34,34,34,-34,1,420),camF=new T.OrthographicCamera(-330,330,330,-330,1,1500);
  const canh=new T.Scene(),trong=new T.Scene(),cam=new T.PerspectiveCamera(56,16/9,.12,2600);canh.matrixWorldAutoUpdate=trong.matrixWorldAutoUpdate=true;
  // Vật liệu của cảnh. dinh: thân hàm vec4 dat(out n,out uv) trả vị trí thế giới; mau: thân hàm mau(...).
  const KHAIBAO=/* glsl */`in vec3 position;in vec3 normal;in vec2 uv;uniform mat4 modelMatrix,viewMatrix,projectionMatrix;`;
  function vatLieu({khaiDinh='',dinh,khaiMau='',khaiCat='',mau,cat='',u={},side=T.FrontSide,bong:castable=true,offset=0}){
    const uni={...U,...u};
    const vs=(sh)=>`${sh?'precision highp float;precision highp int;precision highp sampler2D;uniform float uTime;uniform vec3 uCam;uniform vec4 uWind;uniform sampler2D uNoise;':CHUNG}
${KHAIBAO}${khaiDinh}
out vec3 vP,vN;out vec2 vUv;out vec4 vC;
void main(){vec3 P=position,N=normal;vUv=uv;vC=vec4(1.);${dinh||'P=(modelMatrix*vec4(P,1.)).xyz;N=mat3(modelMatrix)*N;'}
vP=P;vN=N;gl_Position=projectionMatrix*viewMatrix*vec4(P,1.);}`;
    const m=new T.RawShaderMaterial({glslVersion:T.GLSL3,uniforms:uni,side,vertexShader:vs(false),
      fragmentShader:`${CHUNG}${BONG}${SANG}${DAU}${khaiCat}${khaiMau}
in vec3 vP,vN;in vec2 vUv;in vec4 vC;
void main(){vec3 n=normalize(vN);if(!gl_FrontFacing)n=-n;float ao=1.,ink=1.,co=nz(vP.xz*.13+vP.y*.11).b;vec3 alb=vec3(.5),phat=vec3(0.);${cat}${mau}
vec3 c=to(alb,n,vP,ao,co)+phat;ra(c,n,ink);}`});
    if(offset){m.polygonOffset=true;m.polygonOffsetFactor=offset;m.polygonOffsetUnits=offset;}
    if(castable)m.userData.bong=new T.RawShaderMaterial({glslVersion:T.GLSL3,uniforms:uni,side:T.DoubleSide,vertexShader:vs(true),fragmentShader:`precision highp float;precision highp sampler2D;uniform sampler2D uNoise;uniform float uTime;uniform vec3 uCam;vec4 nz(vec2 p){return texture(uNoise,p);}${khaiCat}
in vec3 vP,vN;in vec2 vUv;in vec4 vC;out vec4 o;void main(){vec3 n=vN;float ao=1.;${cat}o=vec4(1.);}`});
    return m;
  }
  // Vật liệu trong suốt (nước, khí, hạt): tự so độ sâu với cảnh, tự vào sương.
  function vatTrong({khaiDinh='',dinh,khaiMau='',mau,u={},side=T.DoubleSide,cong=false,suong=true}){
    return new T.RawShaderMaterial({glslVersion:T.GLSL3,uniforms:{...U,...P0,...u},side,transparent:true,depthWrite:false,depthTest:false,blending:T.CustomBlending,blendSrc:T.OneFactor,blendDst:cong?T.OneFactor:T.OneMinusSrcAlphaFactor,blendEquation:T.AddEquation,
      vertexShader:`${CHUNG}${KHAIBAO}${khaiDinh}
out vec3 vP,vN;out vec2 vUv;out vec4 vC;void main(){vec3 P=position,N=normal;vUv=uv;vC=vec4(1.);${dinh||'P=(modelMatrix*vec4(P,1.)).xyz;N=mat3(modelMatrix)*N;'}
vP=P;vN=N;gl_Position=projectionMatrix*viewMatrix*vec4(P,1.);}`,
      fragmentShader:`${CHUNG}uniform sampler2D tDepth,tCol;uniform vec2 uRes;uniform mat4 uIVP,uVP;
float doSau(vec2 q){return texture(tDepth,q).r;}vec3 viTri(vec2 q,float d){vec4 p=uIVP*vec4(vec3(q,d)*2.-1.,1.);return p.xyz/p.w;}
${khaiMau}
in vec3 vP,vN;in vec2 vUv;in vec4 vC;out vec4 o;
void main(){vec2 sc=gl_FragCoord.xy/uRes;vec3 sau=viTri(sc,doSau(sc));float dv=length(vP-uCam),hut=length(sau-uCam)-dv;if(hut<0.)discard;vec3 n=normalize(vN);vec3 c=vec3(1.);float a=1.;
${mau}
${suong?`vec4 f=suong(uCam,vP);vec4 mm=tangMay(uCam,(vP-uCam)/dv,dv);${cong?'c*=f.a*mm.a;':'c=(c*f.a+f.rgb*(1.-f.a))*mm.a+mm.rgb;'}`:''}
o=vec4(c*a,${cong?'0.':'a'});}`});
  }
  const P0={tDepth:{value:null},tCol:{value:null},uRes:{value:new T.Vector2()},uIVP:{value:new T.Matrix4()},uVP:{value:new T.Matrix4()}};
  // Tam giác phủ màn
  const tri=new T.BufferGeometry();tri.setAttribute('position',new T.BufferAttribute(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3));
  const phuCam=new T.OrthographicCamera(-1,1,1,-1,0,1),phuCanh=new T.Scene(),phu=new T.Mesh(tri);phu.frustumCulled=false;phuCanh.add(phu);
  const man=(fs,u)=>new T.RawShaderMaterial({glslVersion:T.GLSL3,uniforms:u,depthTest:false,depthWrite:false,vertexShader:'in vec3 position;out vec2 q;void main(){q=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}',fragmentShader:fs});
  const PF={...U,...P0,tNor:{value:null},tA:{value:null},tB:{value:null},uBloom:{value:.5},uDen:{value:0},uMau:{value:0},uTrang:{value:0},uVien:{value:1},uPx:{value:1},uTia:{value:new T.Vector4()}};
  const mSuong=man(`${CHUNG}uniform sampler2D tDepth,tCol,tNor;uniform vec2 uRes;uniform mat4 uIVP;uniform float uPx;in vec2 q;out vec4 o;
vec3 vt(vec2 s,float d){vec4 p=uIVP*vec4(vec3(s,d)*2.-1.,1.);return p.xyz/p.w;}
void main(){float d=texture(tDepth,q).r;vec3 p=vt(q,d);vec3 rd=normalize(p-uCam);
 if(d>=1.){vec3 c=troi(rd);if(uCam.y<MD+4.&&rd.y>-.2)c=mix(c,uCeil,.0);o=vec4(apSuong(c,uCam,uCam+rd*1600.),1.);return;}
 vec4 col=texture(tCol,q),nr=texture(tNor,q);vec3 c=col.rgb;float L=length(p-uCam);
 // nét mực: gãy độ sâu và gãy hướng mặt, nét đậm nhạt theo thớ giấy
 vec2 e=uPx/uRes;float w=.8+.9*nz(p.xz*.05+p.y*.04).r;e*=w;float g=0.,k=0.;vec3 n0=nr.xyz*2.-1.;float lz=dot(p-uCam,rd);
 for(int i=0;i<4;i++){vec2 s=q+e*vec2(i==0?1.:i==1?-1.:0.,i==2?1.:i==3?-1.:0.);float dd=texture(tDepth,s).r;vec4 nn=texture(tNor,s);vec3 pp=vt(s,min(dd,.99999));
  g=max(g,smoothstep(.02,.055,(length(pp-uCam)-L)/L*abs(1.)-(1.-abs(dot(n0,rd)))*.010));k=max(k,smoothstep(.55,1.15,length((nn.xyz*2.-1.)-n0))*step(.01,nn.a));}
 float ink=max(g,k*.55*smoothstep(90.,20.,L))*nr.a*smoothstep(420.,60.,L);c=mix(c,c*vec3(.13,.17,.22),ink*.86);
 o=vec4(apSuong(c,uCam,p),1.);}`,PF);
  const mHa=man(`precision highp float;precision highp sampler2D;uniform sampler2D tA;uniform vec2 uRes;uniform float uDen;in vec2 q;out vec4 o;void main(){vec2 e=1./uRes;vec3 c=texture(tA,q+e*vec2(-1,-1)).rgb+texture(tA,q+e*vec2(1,-1)).rgb+texture(tA,q+e*vec2(-1,1)).rgb+texture(tA,q+e*vec2(1,1)).rgb;c*=.25;if(uDen>.5){c=min(c,vec3(6.));float l=max(c.r,max(c.g,c.b));c*=smoothstep(.82,1.5,l);}o=vec4(c,1.);}`,{tA:{value:null},uRes:{value:new T.Vector2()},uDen:{value:0}});
  const mLen=man(`precision highp float;precision highp sampler2D;uniform sampler2D tA,tB;uniform vec2 uRes;in vec2 q;out vec4 o;void main(){vec2 e=1./uRes;vec3 c=texture(tA,q).rgb*4.;for(int i=0;i<4;i++){vec2 s=vec2(i&1,i>>1)*2.-1.;c+=texture(tA,q+e*s).rgb*2.;}c+=texture(tA,q+e*vec2(2,0)).rgb+texture(tA,q-e*vec2(2,0)).rgb+texture(tA,q+e*vec2(0,2)).rgb+texture(tA,q-e*vec2(0,2)).rgb;o=vec4(c/16.*.95+texture(tB,q).rgb,1.);}`,{tA:{value:null},tB:{value:null},uRes:{value:new T.Vector2()}});
  const mCuoi=man(`precision highp float;precision highp sampler2D;uniform sampler2D tA,tB,uNoise;uniform vec2 uRes;uniform float uBloom,uDen,uMau,uTrang,uVien,uTime;uniform vec4 uTia;in vec2 q;out vec4 o;
vec3 lay(vec2 s){return texture(tA,s).rgb;}
vec3 cong(vec3 x){x=max(x,0.);return (x*(2.51*x+.03))/(x*(2.43*x+.59)+.14);}
void main(){vec2 e=1./uRes;vec3 m=lay(q);
 // khử răng cưa theo độ sáng
 vec3 a=lay(q+e*vec2(-1,-1)*.5),b=lay(q+e*vec2(1,-1)*.5),c=lay(q+e*vec2(-1,1)*.5),d=lay(q+e*vec2(1,1)*.5);vec3 L=vec3(.3,.59,.11);float la=dot(a,L),lb=dot(b,L),lc=dot(c,L),ld=dot(d,L);
 vec2 dir=vec2(-((la+lb)-(lc+ld)),(la+lc)-(lb+ld));float red=max((la+lb+lc+ld)*.03,.008);dir=clamp(dir/(min(abs(dir.x),abs(dir.y))+red),-6.,6.)*e;
 vec3 r1=.5*(lay(q+dir*(-.166))+lay(q+dir*.166));vec3 r2=r1*.5+.25*(lay(q-dir*.5)+lay(q+dir*.5));float l2=dot(r2,L),mn=min(min(la,lb),min(lc,ld)),mx=max(max(la,lb),max(lc,ld));m=(l2<mn||l2>mx)?r1:r2;
 m+=texture(tB,q).rgb*uBloom;
 if(uTia.w>0.){vec2 s=(uTia.xy-q)*.045;vec2 u=q;vec3 g=vec3(0.);float w=1.;for(int i=0;i<14;i++){u+=s;g+=texture(tB,u).rgb*w;w*=.9;}m+=g*.045*uTia.w;}
 m=cong(m*1.12);
 float l=dot(m,L);m=mix(vec3(l),m,1.10);m=mix(m,m*vec3(1.04,1.,.94)+vec3(.012,.006,-.004),.6);
 // giấy dó
 vec2 g=q*uRes/520.;float pa=texture(uNoise,g).a*.6+texture(uNoise,g*3.7).b*.4;m*=.955+.09*pa;
 float vg=length((q-.5)*vec2(1.05,.95));m*=mix(1.,smoothstep(.98,.32,vg)*.55+.45,uVien);
 m=mix(m,vec3(dot(m,L))*vec3(.92,.96,1.),uMau);m=mix(m,vec3(.025,.03,.035),uDen);m=mix(m,vec3(.96,.93,.87),uTrang);
 o=vec4(pow(max(m,0.),vec3(1./2.2)),1.);}`,PF);
  let rt,rtS,dn=[],up=[],W=0,H=0;
  function coLai(w,h,ti=1){const r=[Math.max(2,Math.round(w*ti)),Math.max(2,Math.round(h*ti))];if(r[0]===W&&r[1]===H)return;[W,H]=r;gl.setPixelRatio(1);gl.setSize(W,H,false);for(const t of [rt,rtS,...dn,...up])t?.dispose();
    rt=new T.WebGLRenderTarget(W,H,{count:2,minFilter:T.NearestFilter,magFilter:T.NearestFilter,type:T.HalfFloatType,format:T.RGBAFormat});rt.textures[1].type=T.UnsignedByteType;rt.depthTexture=new T.DepthTexture(W,H,T.UnsignedIntType);
    const o={minFilter:T.LinearFilter,magFilter:T.LinearFilter,type:T.HalfFloatType,depthBuffer:false};rtS=new T.WebGLRenderTarget(W,H,o);dn=[];up=[];let a=W,b=H;for(let i=0;i<5;i++){a=Math.max(2,a>>1);b=Math.max(2,b>>1);dn.push(new T.WebGLRenderTarget(a,b,o));up.push(new T.WebGLRenderTarget(a,b,o));}
    cam.aspect=w/h;cam.updateProjectionMatrix();PF.uPx.value=Math.max(.85,H/900);}
  const chay=(m,t)=>{phu.material=m;gl.setRenderTarget(t);gl.render(phuCanh,phuCam);};
  const tam=new T.Vector3(),v=new T.Vector3();
  function bongDo(c,t,p,xa,buoc){tam.copy(p);v.copy(U.uSun.value);c.position.copy(tam).addScaledVector(v,xa);c.up.set(0,1,0);c.lookAt(tam);c.updateMatrixWorld();
    // khóa theo ô ảnh để mép bóng không rung
    const s=(c.right-c.left)/t.width,q=new T.Vector3().copy(tam).applyMatrix4(c.matrixWorldInverse);const fx=q.x%s,fy=q.y%s;c.position.addScaledVector(new T.Vector3().setFromMatrixColumn(c.matrixWorld,0),0).add(new T.Vector3());c.updateMatrixWorld();c.matrixWorldInverse.copy(c.matrixWorld).invert();
    const doi=[];canh.traverseVisible(o=>{if(o.isMesh){const b=o.material.userData?.bong;if(b&&!(buoc&&o.userData.chiGan)){doi.push([o,o.material]);o.material=b;}else{doi.push([o,o.material,1]);o.visible=false;}}});
    gl.setRenderTarget(t);gl.clear(true,true,false);gl.render(canh,c);for(const [o,m,h] of doi){o.material=m;if(h)o.visible=true;}
    (buoc?U.uShFM:U.uShNM).value.multiplyMatrices(c.projectionMatrix,c.matrixWorldInverse);}
  let khungF=0;
  function ve(tieuDiem,{bongXa=true}={}){
    gl.info.reset();U.uCam.value.copy(cam.position);cam.updateMatrixWorld();
    if(bongXa&&(khungF++%3===0))bongDo(camF,shF,v3(tieuDiem.x*.4,60,tieuDiem.z*.4),700,true);bongDo(camN,shN,tieuDiem,200,false);
    gl.setRenderTarget(rt);gl.setClearColor(0,0);gl.clear(true,true,false);gl.render(canh,cam);
    P0.uVP.value.multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse);P0.uIVP.value.copy(P0.uVP.value).invert();P0.uRes.value.set(W,H);
    P0.tDepth.value=rt.depthTexture;P0.tCol.value=PF.tCol.value=rt.textures[0];PF.tNor.value=rt.textures[1];
    chay(mSuong,rtS);
    if(trong.children.length){P0.tCol.value=rt.textures[0];gl.setRenderTarget(rtS);gl.render(trong,cam);}
    let s=rtS.texture,sw=W,sh=H;dn.forEach((t,i)=>{mHa.uniforms.tA.value=s;mHa.uniforms.uRes.value.set(sw,sh);mHa.uniforms.uDen.value=i===0?1:0;chay(mHa,t);s=t.texture;sw=t.width;sh=t.height;});
    for(let i=3;i>=0;i--){mLen.uniforms.tA.value=i===3?dn[4].texture:up[i+1].texture;mLen.uniforms.tB.value=dn[i].texture;mLen.uniforms.uRes.value.set(dn[i+1].width,dn[i+1].height);chay(mLen,up[i]);}
    PF.tA.value=rtS.texture;PF.tB.value=up[0].texture;
    const sp=new T.Vector3().copy(cam.position).addScaledVector(U.uSun.value,900).project(cam),ti=cam.position.y>165&&sp.z<1?1:0;PF.uTia.value.set(sp.x*.5+.5,sp.y*.5+.5,0,ti*clamp(1.6-Math.max(Math.abs(sp.x),Math.abs(sp.y))));
    chay(mCuoi,null);
  }
  const v3=(x,y,z)=>new T.Vector3(x,y,z);
  return {gl,T,U,PF,P0,canh,trong,cam,vatLieu,vatTrong,coLai,ve,get w(){return W;},get h(){return H;}};
}
