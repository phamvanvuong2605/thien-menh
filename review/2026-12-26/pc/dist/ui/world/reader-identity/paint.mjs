import {S,sight,support,eyeLocal,neckLocal} from './gaze.mjs';
import {v,p as world} from './source.mjs';
import {atTurn} from './registered.mjs';
export const readyReaderArt=a=>a?.body?.naturalWidth===1774&&a.body.naturalHeight===887&&a?.rearAtlas?.naturalWidth===1764&&a.rearAtlas.naturalHeight===996&&a?.readAtlas?.naturalWidth===1764&&a.readAtlas.naturalHeight===996;
const cap=x=>Math.min(1,Math.max(0,x)),s=x=>cap(x)**2*(3-2*cap(x));
const plus=(a,b)=>[a[0]+b[0],a[1]+b[1]],sub=(a,b)=>[a[0]-b[0],a[1]-b[1]],mix=(a,b,t)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t];
const oval=(g,x,y,a,b,c)=>{g.fillStyle=c;g.beginPath();g.ellipse(x,y,a,b,0,0,2*Math.PI);g.fill();};
const stock={};
function layer(key,art){
 if(stock[key])return stock[key];
 const {root,top,head}=v[key],W=320,H=356,u=4,origin=[W/2,324];
 const pair=[false,true].map(only=>{
  const c=document.createElement('canvas');c.width=W;c.height=H;const g=c.getContext('2d');
  g.translate(...origin);g.scale(u*S,u*S);g.translate(-root[0],-root[1]);g.imageSmoothingEnabled=true;
  g.clip(new Path2D(top));
  if(head){
   if(only)g.clip(new Path2D(head));
   else{
    const clip=new Path2D('M1200 0 H1660 V886 H1200 Z');clip.addPath(new Path2D(head));g.clip(clip,'evenodd');
   }
  }
  g.drawImage(art.body,0,0);
  return c;
 });
 stock[key]={body:pair[0],head:head?pair[1]:null,origin:origin.map(x=>-x/u),w:W/u,h:H/u};
 return stock[key];
}
export function profileAngle(raw){return Math.max(-.31,Math.min(.18,raw));}
export function torso(g,art,key,tilt=0,allowReadHead=true){
 const T=layer(key,art);
 g.drawImage(T.body,T.origin[0],T.origin[1],T.w,T.h);
 if(T.head&&allowReadHead){
  g.save();g.translate(...neckLocal);g.rotate(tilt);g.translate(-neckLocal[0],-neckLocal[1]);
  g.drawImage(T.head,T.origin[0],T.origin[1],T.w,T.h);g.restore();
 }
}
function tri(g,img,P,Q){
 const [a,b,c]=P,[e,f,h]=Q,ux=b[0]-a[0],uy=b[1]-a[1],vx=c[0]-a[0],vy=c[1]-a[1],det=ux*vy-uy*vx;
 const wx=f[0]-e[0],wy=f[1]-e[1],zx=h[0]-e[0],zy=h[1]-e[1],A=(wx*vy-zx*uy)/det,B=(wy*vy-zy*uy)/det,C=(zx*ux-wx*vx)/det,D=(zy*ux-wy*vx)/det;
 const mid=[(e[0]+f[0]+h[0])/3,(e[1]+f[1]+h[1])/3];
 const pts=Q.map(v=>{const p=sub(v,mid),d=Math.hypot(...p)||1;return [v[0]+.09*p[0]/d,v[1]+.09*p[1]/d];});
 g.save();g.beginPath();g.moveTo(...pts[0]);g.lineTo(...pts[1]);g.lineTo(...pts[2]);g.closePath();g.clip();
 g.transform(A,B,C,D,e[0]-a[0]*A-a[1]*C,e[1]-a[0]*B-a[1]*D);g.drawImage(img,0,0);g.restore();
}
const legs=new Map(),LW=252,LH=200,LX=126,LY=156,U=5;
function pixels(q){return [LX+q[0]*U,LY+q[1]*U];}
function material(art,key,i){
 const k=key+i;if(legs.has(k))return legs.get(k);
 const {root,legs:polys}=v[key],c=document.createElement('canvas');c.width=LW;c.height=LH;
 const g=c.getContext('2d');g.translate(LX,LY);g.scale(U*S,U*S);g.translate(-root[0],-root[1]);g.imageSmoothingEnabled=true;
 g.beginPath();g.moveTo(...polys[i][0]);for(const q of polys[i].slice(1))g.lineTo(...q);
 g.closePath();g.clip();g.drawImage(art.body,0,0);legs.set(k,c);return c;
}
export function legsFor(gait,mirror){
 const phase=gait.bob??0;
 return gait.feet.map(f=>{
  const j=f.side,rest=support[j],local=[(f.point[0]-gait.p[0])*mirror,f.point[1]-gait.p[1]],sole=[local[0],local[1]-f.z];
  return {side:j,local,sole,z:f.z,phase:f.phase,world:[gait.p[0]+sole[0]*mirror,gait.p[1]+sole[1]],bob:phase};
 });
}
function leg(g,art,key,F){
 const i=F.side,X=v[key].bones[i].map(q=>world(q,key)),footT=sub(F.sole,X[3]);
 const rest=support[i],dev=sub(F.sole,[rest[0],rest[1]]),ankle=plus(X[2],footT),hip=[rest[0]*(F.bob>.12?.86:1),-18.9-F.bob*.62];
 const tendon=plus(X[1],mix([0,-F.bob*.5],dev,.46));tendon[1]-=F.z*.18;
 const Y=[hip,tendon,ankle,F.sole],img=material(art,key,i);
 const ring=(a,e,w)=>[[a[0]-w,a[1]+e],[a[0]+w,a[1]+e]];
 const spec=[[-6,15],[0,14],[0,12],[4.6,13]];
 for(let j=0;j<3;j++){
  const xy=[...ring(X[j],...spec[j]),...ring(X[j+1],...spec[j+1])].map(pixels);
  const q=[...ring(Y[j],...spec[j]),...ring(Y[j+1],...spec[j+1])];
  tri(g,img,[xy[0],xy[1],xy[2]],[q[0],q[1],q[2]]);tri(g,img,[xy[2],xy[1],xy[3]],[q[2],q[1],q[3]]);
 }
}
export function stateAdapter(gait,ctx,memory){
 const dt=ctx.dt??1/60,heading=gait.dir,mem=memory??{rear:0,read:0,mirror:1};
 if(Math.abs(heading[0])>.19&&gait.feet.every(p=>p.phase==='support')&&mem.read<.03)mem.mirror=heading[0]>.0?-1:1;
 const looking=ctx.stage==='waiting-to-read'&&ctx.zone==='village';
 const view=sight(gait,{stage:ctx.stage,board:ctx.board,light:ctx.light,faceClear:ctx.faceClear});
 const target=looking&&view.heading>.92?1:0;
 mem.read+=(target-mem.read)*(1-Math.exp(-dt*11));
 if(mem.read<.008)mem.read=0;if(mem.read>.992)mem.read=1;
 const n=s((.17-heading[1])/.57)*(1-mem.read);
 mem.rear+=(n-mem.rear)*(1-Math.exp(-dt*13));
 if(mem.rear<.008)mem.rear=0;if(mem.rear>.992)mem.rear=1;
 const accurate=mem.read>=.976&&Math.abs(view.turn+.31)<.025&&mem.mirror===1&&view.valid;
 return {rear:mem.rear,read:mem.read,mirror:mem.mirror,sight:view,visualRead:accurate};
}
export function draw(g,art,gait,a,{guides=false}={}){
 if(!readyReaderArt(art))return {drawn:false,visualRead:false,foot:[]};
 // Keep the same front boots under the profile while reading; planted
 // shoes do not become a new cel simply because the face turned to paper.
 const F=legsFor(gait,a.mirror),chosen=a.rear>.54&&a.read<.04?'rear':'front';
 oval(g,0,1.1,13,3.0,'#20191070');
 for(const f of F)oval(g,f.local[0]*a.mirror,f.local[1],4.1+f.z*.16,1.25,'#1e1b124c');
 g.save();g.scale(a.mirror,1);
 F.sort((x,y)=>x.local[1]-y.local[1]);
 for(const f of F)leg(g,art,chosen,f);
 g.translate(0,-gait.bob*.61);
 if(a.read>.01){
  atTurn(g,art,'read',a.read,a.sight.turn);
 }else{
  atTurn(g,art,'rear',a.rear,0);
 }
 g.restore();
 if(guides&&a.read>.70&&a.mirror===1){
  const [x,y]=a.sight.eye;oval(g,x,y,.6,.6,'#ebbd65');
  const hit=a.sight.hit;if(hit){
   g.save();g.beginPath();g.moveTo(x,y);g.lineTo(...hit.p);g.strokeStyle='#ecd2aa';g.lineWidth=.35;g.stroke();oval(g,...hit.p,.72,.72,'#80ddaa');g.restore();
  }
  for(const f of F)oval(g,f.local[0]*a.mirror,f.local[1],.64,.64,f.phase==='support'?'#a6e7a7':'#ead294');
 }
 return {drawn:true,visualRead:a.visualRead,foot:F};
}
