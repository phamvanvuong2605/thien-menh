// Art-only planar silhouette registration. Both endpoint images are
// independently authored, but mapped to *the same* landmarks before mixing.
// Transparent offscreen surfaces, not two actors painted into the scene.
import {p as W} from './source.mjs';
export const slot={w:63,h:83,cx:31,cy:79,s:4};
export const frames=21;export const columns=7;
const points={
 front:[[333,23],[278,64],[275,102],[285,136],[359,99],[382,143],[272,161],[365,168],[220,202],[430,205],[320,232],[194,339],[435,345],[319,388],[199,488],[432,485],[247,553],[391,561],[207,666],[423,673],[320,684]],
 rear:[[882,20],[821,67],[813,99],[831,132],[865,103],[930,146],[825,174],[928,173],[772,225],[996,238],[890,252],[785,345],[984,347],[902,382],[789,486],[996,468],[810,552],[969,557],[793,666],[990,669],[906,690]],
 profile:[[1411,25],[1364,72],[1349,128],[1376,160],[1433,110],[1492,151],[1392,179],[1477,167],[1390,217],[1534,226],[1440,265],[1394,342],[1576,343],[1487,385],[1405,487],[1557,508],[1402,579],[1548,569],[1414,671],[1579,687],[1496,706]]
};
const dirs=key=>[
 [[-31,-78],[-31,-78]],[[31,-78],[31,-78]],[[31,4],[31,4]],[[-31,4],[-31,4]],
 ...points.front.map((q,i)=>[W(q,'front'),W(points[key][i],key)])
];
const area=(a,b,c)=>(b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0]);
function circle(a,b,c,p){
 let [x,y]=a,[u,v]=b,[j,k]=c;
 const dd=2*(x*(v-k)+u*(k-y)+j*(y-v));if(Math.abs(dd)<1e-8)return false;
 const aa=x*x+y*y,bb=u*u+v*v,cc=j*j+k*k;
 const cx=(aa*(v-k)+bb*(k-y)+cc*(y-v))/dd,cy=(aa*(j-u)+bb*(x-j)+cc*(u-x))/dd;
 return (p[0]-cx)**2+(p[1]-cy)**2<=(x-cx)**2+(y-cy)**2+1e-5;
}
function triangulate(nodes){
 const m=nodes.length,q=[...nodes,[-350,-250],[350,-250],[0,400]];
 let triangles=[[m,m+1,m+2]];
 for(let i=0;i<m;i++){
  const over=triangles.filter(t=>circle(...t.map(a=>q[a]),q[i])),edges=new Map();
  for(const t of over)for(let a=0;a<3;a++){
   const u=t[a],v=t[(a+1)%3],k=u>v?v+':'+u:u+':'+v;
   if(edges.has(k))edges.delete(k);else edges.set(k,[u,v]);
  }
  triangles=triangles.filter(t=>!over.includes(t));
  for(const [a,b] of edges.values())triangles.push(area(q[a],q[b],q[i])>0?[a,b,i]:[b,a,i]);
 }
 return triangles.filter(r=>r.every(i=>i<m));
}
function prep(key){
 const directions=dirs(key),mid=directions.map(([a,b])=>[(a[0]+b[0])/2,(a[1]+b[1])/2]);
 const tri=triangulate(mid);
 for(let pass=0;pass<14;pass++){
  let bad=0;
  for(const r of tri)for(let side=0;side<2;side++){
   const d=r.map(i=>directions[i][side]);if(area(...d)>.59)continue;bad++;
   for(const i of r)if(i>3)directions[i][side]=directions[i][side].map((x,j)=>(x+mid[i][j])*.5);
  }
  if(!bad)break;
 }
 const normal=t=>directions.map(([a,b])=>[
  (a[0]+(b[0]-a[0])*t+slot.cx)*slot.s,(a[1]+(b[1]-a[1])*t+slot.cy)*slot.s]);
 const minimum=Math.min(...Array.from({length:91},(_,i)=>i/90).flatMap(t=>{const p=normal(t);return tri.map(q=>area(...q.map(i=>p[i]))/slot.s**2);}));
 return {tri,normal,minimum};
}
export const meshQuality=()=>Object.fromEntries(['rear','profile'].map(key=>{const p=prep(key);return [key,{triangles:p.tri.length,minimum:p.minimum}];}));
function canvas(){const c=document.createElement('canvas');c.width=slot.w*slot.s;c.height=slot.h*slot.s;return c}
function tx(p,q){
 const ux=p[1][0]-p[0][0],uy=p[1][1]-p[0][1],vx=p[2][0]-p[0][0],vy=p[2][1]-p[0][1],den=ux*vy-uy*vx;
 const wx=q[1][0]-q[0][0],wy=q[1][1]-q[0][1],zx=q[2][0]-q[0][0],zy=q[2][1]-q[0][1];
 const a=(wx*vy-zx*uy)/den,b=(wy*vy-zy*uy)/den,c=(zx*ux-wx*vx)/den,d=(zy*ux-wy*vx)/den;
 return [a,b,c,d,q[0][0]-a*p[0][0]-c*p[0][1],q[0][1]-b*p[0][0]-d*p[0][1]];
}
function expanded(q){
 const x=q.reduce((a,p)=>a+p[0]/3,0),y=q.reduce((a,p)=>a+p[1]/3,0);
 return q.map(a=>{const d=Math.hypot(a[0]-x,a[1]-y)||1;return [a[0]+(a[0]-x)*.88/d,a[1]+(a[1]-y)*.88/d]});
}
function map(g,img,source,target,tri){
 for(const triple of tri){
  const p=triple.map(i=>source[i]),q=triple.map(i=>target[i]),z=expanded(q);
  if(area(...p)<.08||area(...q)<.08)continue;
  g.save();g.beginPath();g.moveTo(...z[0]);g.lineTo(...z[1]);g.lineTo(...z[2]);g.closePath();g.clip();
  g.transform(...tx(p,q));g.drawImage(img,0,0);g.restore();
 }
}

// Signed contour mask removes semi-transparent duplicate outlines while
// retaining real topology of the registered two endpoints. Per-frame mock
// compiler; a future production adapter may cache these bounded poses.
function signed(img,w,h){
 const n=w*h,z=new Float32Array(n),o=new Float32Array(n);
 for(let i=0;i<n;i++){
  const a=img[4*i+3]>=128;
  z[i]=a?10000:0;o[i]=a?0:10000;
 }
 for(const d of [z,o]){
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){
   const i=y*w+x;let v=d[i];
   if(x){v=Math.min(v,d[i-1]+1);if(y)v=Math.min(v,d[i-w-1]+1.414);}
   if(y){v=Math.min(v,d[i-w]+1);if(x+1<w)v=Math.min(v,d[i-w+1]+1.414);}
   d[i]=v;
  }
  for(let y=h-1;y>=0;y--)for(let x=w-1;x>=0;x--){
   const i=y*w+x;let v=d[i];
   if(x+1<w){v=Math.min(v,d[i+1]+1);if(y+1<h)v=Math.min(v,d[i+w+1]+1.414);}
   if(y+1<h){v=Math.min(v,d[i+w]+1);if(x)v=Math.min(v,d[i+w-1]+1.414);}
   d[i]=v;
  }
 }
 for(let i=0;i<n;i++)z[i]=z[i]-o[i]+(img[4*i+3]/255-.5)*.5;
 return z;
}
export function buildBridge(stand,end,key){
 const {tri,normal:normalized}=prep(key);
 const from=canvas(),to=canvas(),a=canvas(),b=canvas(),out=canvas(),ending=[from,to].map(c=>c.getContext('2d',{willReadFrequently:false}));
 for(const [i,create] of [stand,end].entries()){
  const g=ending[i];g.translate(slot.cx*slot.s,slot.cy*slot.s);g.scale(slot.s,slot.s);create(g);
 }
 const A=a.getContext('2d',{willReadFrequently:true}),B=b.getContext('2d',{willReadFrequently:true}),C=out.getContext('2d'),l=normalized(0),r=normalized(1),store=new Map();
 return function draw(g,t,load=0){
  t=Math.min(1,Math.max(0,t));
  if(t===0||t===1){
   g.drawImage(t===0?from:to,-slot.cx,-slot.cy,slot.w,slot.h);
   return;
  }
  const step=t.toFixed(6)+","+load.toFixed(6),v=t;
  if(store.has(step)){g.drawImage(store.get(step),-slot.cx,-slot.cy,slot.w,slot.h);return;}
  const q=normalized(v,load),w=out.width,h=out.height,wipe=c=>c.clearRect(0,0,w,h);
  wipe(A);wipe(B);wipe(C);
  map(A,from,l,q,tri);map(B,to,r,q,tri);
  const aa=A.getImageData(0,0,w,h).data,bb=B.getImageData(0,0,w,h).data,node=C.createImageData(w,h),oo=node.data;
  const sa=signed(aa,w,h),sb=signed(bb,w,h);
  const faceY=-57;
  const primary=v<=.54?0:v>=.665?1:(v-.54)/.125;
  for(let i=0,j=0;i<sa.length;i++,j+=4){
    const y=Math.floor(i/w)/slot.s-slot.cy,d=sa[i]*(1-v)+sb[i]*v,k=Math.max(0,Math.min(1,(d+.66)/1.32));
    if(!k)continue;
    const v0=(y<faceY&&aa[j+3]>106&&bb[j+3]>106)?primary:v;
    const w0=(1-v0)*aa[j+3],w1=v0*bb[j+3],all=w0+w1;
    if(all<.75)continue;
    for(let l=0;l<3;l++)oo[j+l]=(w0*aa[j+l]+w1*bb[j+l])/all;
    oo[j+3]=255*k;
  }
  C.putImageData(node,0,0);
  const cache=canvas();cache.getContext('2d').drawImage(out,0,0);store.set(step,cache);if(store.size>68)store.delete(store.keys().next().value);
  g.drawImage(out,-slot.cx,-slot.cy,slot.w,slot.h);
 };
}

export function atTurn(g,art,key,t,tilt=0){
 const image=key==='rear'?art.rearAtlas:art.readAtlas,cw=slot.w*slot.s,ch=slot.h*slot.s;
 if(image?.naturalWidth!==columns*cw||image?.naturalHeight!==3*ch)return false;
 const i=Math.max(0,Math.min(frames-1,Math.round(t*(frames-1))));
 g.drawImage(image,i%columns*cw,Math.floor(i/columns)*ch,cw,ch,-slot.cx,-slot.cy,slot.w,slot.h);
 return true;
}
