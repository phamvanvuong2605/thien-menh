// Art-only planar silhouette registration. Both endpoint images are
// independently authored, but mapped to *the same* landmarks before mixing.
// Transparent offscreen surfaces, not two actors painted into the scene.
export const slot={w:103,h:101,cx:51,cy:87,s:4};
const pts=[
 [-50,-85,-50,-85], [50,-85,50,-85], [50,8,50,8], [-50,8,-50,8],
 [-23,-76,-25,-74], [23,-76,20,-76], [-32,-43,-37,-43], [33,-43,34,-43],
 [-29,-11,-31,-11],[30,-11,31,-11],
 [.4,-70.8,-6.1,-70],[-5.9,-65,-11.9,-64.7],[-4.5,-60.35,-9.3,-56.9],[-2.1,-56.95,-7.75,-54.4],[7.4,-64,1.6,-63.7],[6.6,-56,-.5,-54.8],[9,-58.8,3.3,-60.5],
 [-6.8,-55.2,-12.5,-53.6],[10.4,-53.6,11.2,-54.8],[0,-47,-.5,-47.2],[16.7,-45,15.9,-46.2],[14.3,-31.6,9.55,-31],
 [-9.5,-43.6,-20.7,-46.2],[-17.5,-31,-20.7,-27.8],[-10.2,-27.8,-10.7,-30.1],
 [-4.8,-42,-7.1,-42.2],[8,-41,6.8,-42.9],[-.2,-20.4,-.8,-15],[-9.4,-20.8,-9.4,-18.4],[8.7,-19.4,10.2,-16.4],[-13.1,-17.3,-9.5,-13.4],[7,-14.7,11.2,-13.6],[-11.5,-6.5,-9.1,-5.5],[12.9,-7.5,10.7,-5.5],
 [-11.55,1.05,-11.55,1.05],[13.15,-1.20,13.15,-1.20],[-5,-62.15,-10.65,-58.5],[-2.6,-61.55,-8,-57.7],[-3.6,-58.6,-8.65,-55.55],[2.5,-60.75,-2.75,-59],[-3.4,-65,-9.2,-62.1],[-4.6,-58.7,-10.15,-56.1],[-.10,-59.55,-5.1,-57.55],[2.25,-56.45,-3.25,-54.17]];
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
const fixed=new Set([0,1,2,3,34,35]);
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
const normalized=t=>directions.map(([a,b])=>cssPt(a.map((x,j)=>x+(b[j]-x)*t)));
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
 const A=a.getContext('2d',{willReadFrequently:true}),B=b.getContext('2d',{willReadFrequently:true}),C=out.getContext('2d'),l=normalized(0),r=normalized(1),store=new Map();
 return function draw(g,t){
  t=Math.min(1,Math.max(0,t));
  if(t===0||t===1){
   g.drawImage(t===0?from:to,-slot.cx,-slot.cy,slot.w,slot.h);
   return;
  }
  const step=Math.round(t*30),v=step/30;
  if(store.has(step)){g.drawImage(store.get(step),-slot.cx,-slot.cy,slot.w,slot.h);return;}
  const q=normalized(v),w=out.width,h=out.height,wipe=c=>c.clearRect(0,0,w,h);
  wipe(A);wipe(B);wipe(C);
  map(A,from,l,q);map(B,to,r,q);
  const aa=A.getImageData(0,0,w,h).data,bb=B.getImageData(0,0,w,h).data,node=C.createImageData(w,h),oo=node.data;
  const sa=signed(aa,w,h),sb=signed(bb,w,h);
  for(let i=0,j=0;i<sa.length;i++,j+=4){
    const d=sa[i]*(1-v)+sb[i]*v,k=Math.max(0,Math.min(1,(d+.66)/1.32));if(!k)continue;
    const f=(1-v)*aa[j+3],g=v*bb[j+3],weight=f+g;
    if(weight<.5)continue;
    for(let l=0;l<3;l++)oo[j+l]=(aa[j+l]*f+bb[j+l]*g)/weight;
    oo[j+3]=255*k;
  }
  C.putImageData(node,0,0);
  const cache=canvas();cache.getContext('2d').drawImage(out,0,0);store.set(step,cache);
  g.drawImage(out,-slot.cx,-slot.cy,slot.w,slot.h);
 };
}
