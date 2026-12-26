// Dựng lưới địa hình, trụ đá, kệ, cầu từ chính các hàm của game/dia-hinh.js.
import {TRU,KE,CAU,SONG,HO,BIEN,banKinh,datNen,matCau,matNuoc,songGan,san,dinhTru} from '../../game/dia-hinh.js';
import {TAU,clamp,lerp,smooth,noise,fbm} from '../../game/toan.js';
export function taiAnh(T,src,{lap=true,mip=true}={}){return new Promise((ok,no)=>{const i=new Image();i.onload=()=>{const t=new T.Texture(i);t.colorSpace=T.NoColorSpace;if(lap)t.wrapS=t.wrapT=T.RepeatWrapping;t.generateMipmaps=mip;t.minFilter=mip?T.LinearMipmapLinearFilter:T.LinearFilter;t.magFilter=T.LinearFilter;t.anisotropy=4;t.flipY=false;t.needsUpdate=true;ok(t);};i.onerror=no;i.src=src;});}
const geo=(T,p,n,uv,ix,extra)=>{const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(new Float32Array(p),3));g.setAttribute('normal',new T.BufferAttribute(new Float32Array(n),3));g.setAttribute('uv',new T.BufferAttribute(new Float32Array(uv),2));if(extra)g.setAttribute('ao',new T.BufferAttribute(new Float32Array(extra),1));g.setIndex(p.length/3>65535?new T.BufferAttribute(new Uint32Array(ix),1):new T.BufferAttribute(new Uint16Array(ix),1));return g;};
export {geo};
// độ tối quanh chân trụ, dưới kệ
function aoDat(x,z){let a=1;for(const t of TRU){const d=Math.hypot(x-t.x,z-t.z);if(d<t.r*2.4)a*=lerp(.42,1,smooth(t.r*.95,t.r*2.1,d));}return a;}
export const DA_MAU=/* glsl */`
uniform sampler2D tVach,tDa,tReu;
vec3 bamat(sampler2D t,vec3 p,vec3 n,float s){vec3 w=pow(abs(n),vec3(3.));w/=w.x+w.y+w.z;return texture(t,p.zy*s).rgb*w.x+texture(t,p.xz*s).rgb*w.y+texture(t,p.xy*s).rgb*w.z;}
vec3 vachDa(vec3 p,vec3 n,out float dam){
  vec3 q=p*vec3(1.,.46,1.);float a=dot(bamat(tVach,q,n,.031),vec3(.33)),b=dot(bamat(tVach,q.zyx,n,.0083),vec3(.33)),c=dot(bamat(tDa,p,n,.17),vec3(.33));
  float l=a*.9+b*1.1+c*.35;l=(l-.62)*1.25+.5;                        // thớ đá
  float s1=nz(vec2(p.x*.021+p.z*.017,p.y*.0032)).b,s2=nz(vec2(p.x*.07-p.z*.06,p.y*.008)).a;     // vệt nước chảy dọc
  float vet=smoothstep(.50,.76,s1*.6+s2*.45);
  vec3 lanh=vec3(.255,.315,.345),am=vec3(.60,.545,.43),c0=mix(lanh,am,smoothstep(.2,.95,l+(s1-.5)*.7));
  c0*=mix(.62,1.26,smoothstep(.05,.95,l));c0=mix(c0,vec3(.115,.15,.17),vet*.58);
  // lam lục khoáng ở mặt hướng trời
  dam=smoothstep(.34,.78,n.y+(a-.35)*.9+(s2-.5)*.4);
  vec3 reu=mix(vec3(.13,.27,.235),vec3(.33,.43,.22),smoothstep(.2,.55,dot(bamat(tReu,p,n,.09),vec3(.33))*1.4));
  float cao=smoothstep(150.,200.,p.y);reu=mix(reu,mix(vec3(.17,.40,.40),vec3(.50,.50,.24),l),cao*.75);
  return mix(c0,reu,dam*.86);}
`;
export async function dungNui(M,{anh}){
  const {T,canh,vatLieu}=M;const [tV,tD,tR]=await Promise.all([taiAnh(T,anh.vach),taiAnh(T,anh.da),taiAnh(T,anh.reu)]);
  const u={tVach:{value:tV},tDa:{value:tD},tReu:{value:tR}};
  const khaiDinh='in float ao;out float vAo;',vao='vAo=ao;P=(modelMatrix*vec4(P,1.)).xyz;N=mat3(modelMatrix)*N;';
  const mDa=vatLieu({khaiDinh,dinh:vao,khaiMau:DA_MAU+'in float vAo;',u,mau:'float dd;alb=vachDa(vP,n,dd);ao=vAo;co=nz(vec2(vP.x+vP.z,vP.y*.35)*.045).a;'});
  const mDat=vatLieu({khaiDinh,dinh:vao,khaiMau:DA_MAU+'in float vAo;',u,mau:`float dd;vec3 v=vachDa(vP,n,dd);float g=dot(texture(tReu,vP.xz*.085).rgb,vec3(.33)),g2=dot(texture(tReu,vP.zx*.021).rgb,vec3(.33)),k=nz(vP.xz*.011).g;
    vec3 co1=mix(vec3(.12,.215,.16),vec3(.36,.42,.205),smoothstep(.14,.5,g*.8+g2*.7+(k-.5)*.5));co1=mix(co1,vec3(.42,.36,.24),smoothstep(.56,.80,nz(vP.xz*.027).a)*.55);
    float uot=vUv.x;vec3 soi=mix(vec3(.16,.185,.185),vec3(.46,.43,.36),dot(texture(tDa,vP.xz*.16).rgb,vec3(.33))*1.5);co1=mix(co1,soi,uot);
    alb=mix(v,co1,smoothstep(.60,.80,n.y));ao=vAo;co=nz(vP.xz*.06).b;`});
  // đất
  {const R=300,N=250,p=[],n=[],uv=[],ix=[],ao=[],H=new Float32Array((N+1)*(N+1)),st=2*R/N;for(let j=0;j<=N;j++)for(let i=0;i<=N;i++)H[j*(N+1)+i]=datNen(-R+i*st,-R+j*st);
   const h=(i,j)=>H[clamp(j,0,N)*(N+1)+clamp(i,0,N)];
   for(let j=0;j<=N;j++)for(let i=0;i<=N;i++){const x=-R+i*st,z=-R+j*st,y=h(i,j);let a=h(i-1,j)-h(i+1,j),b=h(i,j-1)-h(i,j+1),l=Math.hypot(a,2*st,b);p.push(x,y,z);n.push(a/l,2*st/l,b/l);
     const s=songGan(x,z),dh=Math.hypot((x-HO.x)*.92,z-HO.z),bo=Math.max(smooth(s.w+7,s.w-1,s.d),smooth(HO.r+10,HO.r,dh))*smooth(5.5,1.5,y-(s.d<s.w+12?s.y:0));uv.push(bo,0);
     const cong=(h(i-2,j)+h(i+2,j)+h(i,j-2)+h(i,j+2))/4-y;ao.push(aoDat(x,z)*clamp(1-cong*.06,.45,1.08));}
   for(let j=0;j<N;j++)for(let i=0;i<N;i++){const a=j*(N+1)+i;ix.push(a,a+N+1,a+1,a+1,a+N+1,a+N+2);}
   const m=new T.Mesh(geo(T,p,n,uv,ix,ao),mDat);m.name='dat';m.frustumCulled=false;canh.add(m);
   // ảnh độ cao cho cỏ
   const S=512,d=new Float32Array(S*S*2);for(let j=0;j<S;j++)for(let i=0;i<S;i++){const x=(i+.5)/S*560-280,z=(j+.5)/S*560-280,y=datNen(x,z),g=Math.max(Math.abs(datNen(x+1,z)-y),Math.abs(datNen(x,z+1)-y)),s=songGan(x,z),w=matNuoc(x,z);
     let k=smooth(.85,.35,g)*smooth(w+.25,w+1.4,y)*smooth(s.w+1.5,s.w+6,s.d)*(.35+.65*smooth(.35,.62,fbm(x*.03,z*.03,44,2)));if(aoDat(x,z)<.6)k*=.3;d[(j*S+i)*2]=y;d[(j*S+i)*2+1]=k;}
   const t=new T.DataTexture(d,S,S,T.RGFormat,T.FloatType);t.magFilter=t.minFilter=T.NearestFilter;t.needsUpdate=true;M.caoDo=t;}
  // trụ
  for(const t of TRU){const A=t.r>28?112:t.r>15?84:60,rows=[];let y=Math.max(t.base,-4);const dy=Math.max(1.6,Math.min(3.2,t.r*.14));while(y<t.top-3.4){rows.push(y);y+=dy;}for(const e of [3.2,2.2,1.4,.8,.35,.1,0])rows.push(t.top-e);
    const p=[],n=[],uv=[],ao=[],ix=[],R=(j,i)=>banKinh(t,rows[clamp(j,0,rows.length-1)],i/A*TAU);
    rows.forEach((yy,j)=>{for(let i=0;i<=A;i++){const a=i/A*TAU,r=R(j,i),c=Math.cos(a),s=Math.sin(a);p.push(t.x+c*r,yy,t.z+s*r);const rl=R(j,i-1),rr=R(j,i+1),e=TAU/A;const dt=(rr-rl)/(2*e),y0=rows[Math.max(0,j-1)],y1=rows[Math.min(rows.length-1,j+1)],dr=(R(j+1,i)-R(j-1,i))/Math.max(.05,y1-y0);
      let nx=c*r+s*dt,nz=s*r-c*dt,ny=-dr*r;const l=Math.hypot(nx,ny,nz)||1;n.push(nx/l,ny/l,nz/l);uv.push(i/A,yy);
      let tb=0;for(const q of [-5,-2,2,5])tb+=R(j,i+q);const hoc=clamp((tb/4-r)/(t.r*.16),0,1);ao.push((1-.55*hoc)*lerp(.55,1,smooth(datNen(p.at(-3),p.at(-1))-1,datNen(p.at(-3),p.at(-1))+12,yy)));}});
    for(let j=0;j<rows.length-1;j++)for(let i=0;i<A;i++){const a=j*(A+1)+i,b=a+A+1;ix.push(a,b,a+1,a+1,b,b+1);}
    // mặt đỉnh
    const K=t.r>28?14:8,b0=p.length/3;for(let k=0;k<=K;k++)for(let i=0;i<=A;i++){const a=i/A*TAU,r=banKinh(t,t.top,a)*(1-k/K),x=t.x+Math.cos(a)*r,z=t.z+Math.sin(a)*r,h=k===0?t.top:san(t,x,z);p.push(x,h,z);const e=.8,gx=san(t,x+e,z)-san(t,x-e,z),gz=san(t,x,z+e)-san(t,x,z-e),l=Math.hypot(gx,2*e,gz);n.push(-gx/l,2*e/l,-gz/l);uv.push(0,1);ao.push(.95);}
    for(let k=0;k<K;k++)for(let i=0;i<A;i++){const a=b0+k*(A+1)+i,b=a+A+1;ix.push(a,b,a+1,a+1,b,b+1);}
    const m=new T.Mesh(geo(T,p,n,uv,ix,ao),mDa);m.name='tru:'+t.id;canh.add(m);}
  // kệ đá
  {const p=[],n=[],uv=[],ao=[],ix=[];for(const k of KE){const A=26,R=[[0,0,1],[.55,0,1],[.93,0,1],[1,-.16,.95],[1.03,-.42,.8],[.96,-.72,.6],[.74,-1,.45],[.3,-1.28,.35],[0,-1.36,.3]],b=p.length/3;
     R.forEach(([rr,yy,o],j)=>{for(let i=0;i<=A;i++){const a=i/A*TAU,w=1+.13*(noise(Math.cos(a)*1.6+k.x,Math.sin(a)*1.6+k.z,11)-.5)*2+(j>2?.16*(noise(i*.9+k.x,j*2.3,8)-.5):0),cx=Math.cos(a)*k.rx*rr*w,cz=Math.sin(a)*k.rz*rr*w,c=Math.cos(k.quay),s=Math.sin(k.quay);p.push(k.x+cx*c-cz*s,k.y+yy*k.day+(j>4?(noise(cx,cz,3)-.5)*k.day*.5:0),k.z+cx*s+cz*c);n.push(0,0,0);uv.push(0,1);ao.push(o);}});
     for(let j=0;j<R.length-1;j++)for(let i=0;i<A;i++){const a=b+j*(A+1)+i,c=a+A+1;ix.push(a,a+1,c,a+1,c+1,c);}}
   const g=geo(T,p,n,uv,ix,ao);g.computeVertexNormals();const m=new T.Mesh(g,mDa);m.name='ke';canh.add(m);}
  // cầu ván
  {const p=[],n=[],uv=[],ao=[],ix=[];const hop=(c,ux,uy,uz,o=1)=>{const V=[[-1,-1,-1],[1,-1,-1],[1,1,-1],[-1,1,-1],[-1,-1,1],[1,-1,1],[1,1,1],[-1,1,1]],F=[[0,3,2,1],[4,5,6,7],[0,1,5,4],[3,7,6,2],[0,4,7,3],[1,2,6,5]],NN=[[0,0,-1],[0,0,1],[0,-1,0],[0,1,0],[-1,0,0],[1,0,0]];F.forEach((f,q)=>{const b=p.length/3;for(const i of f){const v=V[i];p.push(...[0,1,2].map(k=>c[k]+ux[k]*v[0]+uy[k]*v[1]+uz[k]*v[2]));const w=[0,1,2].map(k=>ux[k]*NN[q][0]+uy[k]*NN[q][1]+uz[k]*NN[q][2]),l=Math.hypot(...w);n.push(...w.map(e=>e/l));uv.push(v[0],v[2]);ao.push(q===2?.5:o);}ix.push(b,b+1,b+2,b,b+2,b+3);});};
   for(const c of CAU){const dx=c.bx-c.ax,dz=c.bz-c.az,L=Math.hypot(dx,dz),ex=dx/L,ez=dz/L,N=Math.round(L/.42);for(let i=0;i<=N;i++){const t=i/N,x=c.ax+dx*t,z=c.az+dz*t,y=matCau(c,x,z)??c.ay,k=noise(i*3.7,c.ax,5);if(k<.12&&c.id!=='song'&&i>2)continue;hop([x,y-.07,z],[ez*c.w*(.94+k*.12),(k-.5)*.05,-ex*c.w*(.94+k*.12)],[0,.045,0],[ex*.17,(noise(i,2,9)-.5)*.03,ez*.17],.75+k*.4);
       if(i%5===0||i===N)for(const s of [-1,1])hop([x+ez*c.w*s*1.02,y+.42,z-ex*c.w*s*1.02],[.055,0,0],[(k-.5)*.08,.55,0],[0,0,.055],.8);}
     for(const s of [-1,1])for(let i=0;i<N;i++){const a=i/N,b=(i+1)/N,q=t=>{const x=c.ax+dx*t+ez*c.w*s*1.02,z=c.az+dz*t-ex*c.w*s*1.02,y=lerp(c.ay,c.by,t)-c.vong*4*t*(1-t)+.88-.09*Math.sin(((t*N)%5)/5*Math.PI);return[x,y,z];},A=q(a),B=q(b);hop([0,1,2].map(k=>(A[k]+B[k])/2),[.022*ez,0,-.022*ex],[0,.022,0],[0,1,2].map(k=>(B[k]-A[k])/2),.8);}}
   const mGo=vatLieu({khaiDinh,dinh:vao,khaiMau:'in float vAo;',mau:'float v=nz(vP.xz*vec2(.9,.23)+vP.y).a;alb=mix(vec3(.20,.165,.13),vec3(.44,.37,.27),v);alb=mix(alb,vec3(.16,.26,.20),smoothstep(.55,.8,nz(vP.xz*.3).b)*.6*step(.5,n.y));ao=vAo;'});
   const m=new T.Mesh(geo(T,p,n,uv,ix,ao),mGo);m.name='cau';canh.add(m);M.mGo=mGo;}
  M.mDa=mDa;M.uDa=u;return M;
}
