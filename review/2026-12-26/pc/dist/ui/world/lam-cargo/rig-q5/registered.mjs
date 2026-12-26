// Art-only planar silhouette registration. Both endpoint images are
// independently authored, but mapped to *the same* landmarks before mixing.
// Transparent offscreen surfaces, not two actors painted into the scene.
import {anchors,index} from './landmarks.mjs';
export const slot={w:70,h:102,cx:34,cy:92,s:5};
const pts=anchors.map(a=>a.slice(1));
const directions=pts.map(([ax,ay,bx,by])=>[[ax,ay],[bx,by]]);
const centroid=directions.map(([a,b])=>[(a[0]+b[0])/2,(a[1]+b[1])/2]);
const coord=(p,i)=>[p[i*2],p[i*2+1]];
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
const tri=triangulate(centroid);
// Reject inversions by bringing an offending, low-area endpoint landmark
// towards its midpoint. Maintain the 4 fixed rectangle corners and soles.
const fixed=new Set([0,1,2,3,30,31,32,33]);
for(let pass=0;pass<14;pass++){
 let bad=0;
 for(const r of tri)for(let side=0;side<2;side++){
  const d=r.map(i=>directions[i][side]);
  if(area(...d)>.48)continue;
  bad++;
  for(const i of r)if(!fixed.has(i))directions[i][side]=directions[i][side].map((x,j)=>(x+centroid[i][j])*.5);
 }
 if(!bad)break;
}
export const meshQuality=()=>({nodes:pts.length,triangles:tri.length,minArea:Math.min(...tri.flatMap(r=>[0,1].map(j=>area(...r.map(i=>directions[i][j])))))});
const cssPt=([x,y])=>[(x+slot.cx)*slot.s,(y+slot.cy)*slot.s];
const push=(y)=>{const t=Math.min(1,Math.max(0,(-y-9)/44));return t*t*(3-2*t);};
function material(a,b,t,load=0){
 const x=a[0]+(b[0]-a[0])*t,y=a[1]+(b[1]-a[1])*t;
 return [x+push(y)*load*1.35,y+push(y)*load*.72];
}
export function landmark(id,t,load=0){
 const [a,b]=directions[index.get(id)];
 const [x,y]=material(a,b,t,load);return {x,y};
}
const normalized=(t,load=0)=>directions.map(([a,b])=>cssPt(material(a,b,t,load)));
export function alignedArea(steps=120){
 let min=Infinity;
 for(let i=0;i<=steps;i++){
  const q=t=>{const u=Math.max(0,Math.min(1,t));return u*u*(3-2*u);};
  const t=i/steps,u=q((t-.15)/.85),load=t<.15?q(t/.15):1-q((t-.15)/.59);
  const pts=normalized(u,load);for(const n of tri)min=Math.min(min,area(...n.map(k=>pts[k]))/(slot.s**2));
 }return min;
}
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
function map(g,img,source,target){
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
export function buildBridge(stand,crouch){
 const from=canvas(),to=canvas(),a=canvas(),b=canvas(),out=canvas(),ending=[from,to].map(c=>c.getContext('2d',{willReadFrequently:false}));
 for(const [i,create] of [stand,crouch].entries()){
  const g=ending[i];g.translate(slot.cx*slot.s,slot.cy*slot.s);g.scale(slot.s,slot.s);create(g);
 }
 const A=a.getContext('2d',{willReadFrequently:true}),B=b.getContext('2d',{willReadFrequently:true}),C=out.getContext('2d'),l=normalized(0),r=normalized(1),store=new Map(),shoe=ending[0].getImageData(0,0,from.width,from.height).data;
 const shoeContour=signed(shoe,from.width,from.height);
 return function draw(g,t,load=0){
  t=Math.min(1,Math.max(0,t));
  if(t===0&&!load){
   g.drawImage(t===0?from:to,-slot.cx,-slot.cy,slot.w,slot.h);
   return;
  }
  const step=t.toFixed(6)+","+load.toFixed(6),v=t;
  if(store.has(step)){g.drawImage(store.get(step),-slot.cx,-slot.cy,slot.w,slot.h);return;}
  const q=normalized(v,load),w=out.width,h=out.height,wipe=c=>c.clearRect(0,0,w,h);
  wipe(A);wipe(B);wipe(C);
  map(A,from,l,q);map(B,to,r,q);
  const aa=A.getImageData(0,0,w,h).data,bb=B.getImageData(0,0,w,h).data,node=C.createImageData(w,h),oo=node.data;
  const sa=signed(aa,w,h),sb=signed(bb,w,h);
  const faceY=landmark('jaw',v,load).y+1.6,hipY=landmark('hip',v,load).y;
  const plate=v<.625?0:v>.695?1:(v-.625)/.07;
  for(let i=0,j=0;i<sa.length;i++,j+=4){
    const x=(i%w)/slot.s-slot.cx,y=Math.floor(i/w)/slot.s-slot.cy,low=x<0?-12.4:-15.7;
    const p=Math.max(0,Math.min(1,(y-low+3.4)/3.4));
    if(p===1){oo[j]=shoe[j];oo[j+1]=shoe[j+1];oo[j+2]=shoe[j+2];oo[j+3]=shoe[j+3];continue;}
    const d=sa[i]*(1-v)+sb[i]*v,k=Math.max(0,Math.min(1,(d+.66)/1.32));
    const exchange=v<.42?0:v>.51?1:(v-.42)/.09;
    const shared=aa[j+3]>92&&bb[j+3]>92;
    const face=shared&&y<=faceY&&y>=faceY-21?plate:shared&&y>=hipY-6&&y<=hipY+17?exchange:v;
    const f=(1-face)*aa[j+3],g=face*bb[j+3],weight=f+g,af=k*(1-p),as=shoe[j+3]*p/255,total=af+as;
    const contour=d*(1-p)+shoeContour[i]*p,opacity=Math.max(0,Math.min(1,(contour+.66)/1.32));
    if(total<.005||opacity===0)continue;
    for(let l=0;l<3;l++){
     const dyed=weight<.5?0:(aa[j+l]*f+bb[j+l]*g)/weight;
     oo[j+l]=(dyed*af+shoe[j+l]*as)/total;
    }
    oo[j+3]=255*opacity;
  }
  C.putImageData(node,0,0);
  const cache=canvas();cache.getContext('2d').drawImage(out,0,0);store.set(step,cache);if(store.size>68)store.delete(store.keys().next().value);
  g.drawImage(out,-slot.cx,-slot.cy,slot.w,slot.h);
 };
}
