// Normal village projection. The reader is forbidden to "learn" when only
// path heading is correct: the actually painted eye ray must meet the paper.
export const worldBoard={x:10.96,y:18.85},readingFoot={x:11.6,y:18.6};
export const actualPaper=[[-14,-35],[15,-36],[18,-14],[-16,-12]];
export const project=p=>({x:(p.x-p.y)*43,y:(p.x+p.y)*23});
export const support=[[-5.7,1.04],[6.3,-1.55]];
export const S=.086;
const minus=(a,b)=>[a[0]-b[0],a[1]-b[1]],add=(a,b)=>[a[0]+b[0],a[1]+b[1]],mult=(a,t)=>[a[0]*t,a[1]*t];
const mag=p=>Math.hypot(...p),dot=(a,b)=>a[0]*b[0]+a[1]*b[1],cross=(a,b)=>a[0]*b[1]-a[1]*b[0],r=(p,t)=>[p[0]*Math.cos(t)-p[1]*Math.sin(t),p[0]*Math.sin(t)+p[1]*Math.cos(t)];
const angle=p=>Math.atan2(p[1],p[0]);
const inside=v=>[v.x,v.y];
const diff=(a,b)=>Math.atan2(Math.sin(a-b),Math.cos(a-b));
const divide=(p,x)=>p.map(v=>v/x);
export const eyeLocal=[(1358-1458)*S,(113-858)*S], neckLocal=[(1424-1458)*S,(164-858)*S], baseDir=[-.902,.431];
export function rayToPaper(origin,unit,edges){
 const hits=[];
 for(let i=0;i<edges.length;i++){
  const a=edges[i],b=edges[(i+1)%edges.length],u=minus(b,a),p=minus(a,origin),den=cross(unit,u);
  if(Math.abs(den)<1e-8)continue;const v=cross(p,u)/den,k=cross(p,unit)/den;
  if(v>0&&k>=0&&k<=1)hits.push({d:v,k});
 }
 hits.sort((a,b)=>a.d-b.d);
 if(hits.length<2)return null;
 const enter=hits[0].d,exit=hits.at(-1).d,travel=exit-enter;
 if(travel<5)return null;
 const d=(enter+exit)*.5;return {p:add(origin,mult(unit,d)),d,travel,enter,exit};
}
export function sight(g,{board=worldBoard,stage='waiting-to-read',light=true,faceClear=true}={}){
 const b=inside(project(board)),feet=g.p,delta=minus(b,feet),mag0=mag(delta);
 const heading=mag0>0?dot(g.dir,delta)/mag0:0;
 const centre=add(delta,[.58,-24]),eye0=g?.eye??eyeLocal;
 const region=actualPaper.map(v=>add(v,delta)),hasPlant=g.stationary&&g.feet?.length===2&&g.feet.every(v=>v.phase==='support'&&v.z<.003);
 let turn=diff(angle(minus(centre,eye0)),angle(baseDir));
 turn=Math.max(-.31,Math.min(.18,turn));
 const eye=add(neckLocal,r(minus(eye0,neckLocal),turn)),dir=r(baseDir,turn),hit=rayToPaper(eye,dir,region);
 const feetAt=mag(minus(feet,inside(project(readingFoot))));
 return {eye,neck:[...neckLocal],turn,headRay:dir,hit,heading,groundVector:delta,region,feetAt,planted:hasPlant,
  valid:stage==='waiting-to-read'&&light&&faceClear&&hasPlant&&heading>.96&&feetAt<1.25&&delta[0]<-8&&!!hit};
}
