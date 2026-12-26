import {drawLamLift} from './lift-painter.mjs';
import {buildBridge as compileTurn,slot as turnSlot} from './turn-mesh.mjs';
import {slot as liftSlot} from '../rig-q5/registered.mjs';
import {support} from '../rig-q5/lift.mjs';
import {basket} from './basket-native.mjs';
const S=[{x:-7.4,y:-33.8},{x:6.6,y:-34.6}],K=[{x:-10,y:-19.2},{x:9,y:-23.3}],A=[{x:-9.65,y:-8.4},{x:8.3,y:-12}];
const plus=(a,b)=>({x:a.x+b.x,y:a.y+b.y}),minus=(a,b)=>({x:a.x-b.x,y:a.y-b.y});
const len=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y),ang=(a,b)=>Math.atan2(b.y-a.y,b.x-a.x);
const armSrc=[
 [{x:128,y:36},{x:66,y:146},{x:78,y:266}],
 [{x:75,y:35},{x:122,y:155},{x:46,y:266}]
];
const oval=(g,x,y,a,b,c)=>{g.fillStyle=c;g.beginPath();g.ellipse(x,y,a,b,0,0,2*Math.PI);g.fill();};
const limbBounds=[
 'M-19 -38 Q-9 -37 2 -36 L1 -29 L2 -25 L0 -18 L-2 -11 L-1 5 H-19 V-8 L-23 -20 Z',
 'M-2 -36 H19 Q22 -30 23 -21 L18 -13 L19 2 H1 L1 -12 L-1 -21 Z'
];
let legs,rearBodyMask,turner;
function atlasFrame(g,img){
 const {w,h,cx,cy,s}=liftSlot,idx=60,col=idx%8,row=Math.floor(idx/8),W=w*s,H=h*s;
 g.drawImage(img,col*W,row*H,W,H,-cx,-cy,w,h);
}
function front(g,art){
 g.save();g.beginPath();g.rect(-30,-89,60,57.5);g.clip();atlasFrame(g,art.bridge);g.restore();
}
function rear(g,art){
 g.save();g.scale(.094,.091);g.translate(-1114,-886);
 rearBodyMask??=new Path2D('M963 0 H1264 V153 L1217 202 L1230 259 L1225 328 L1219 351 L1219 373 L1223 402 L1212 449 L1220 477 L1214 535 L1193 579 L1016 579 L975 550 L982 498 L993 441 L1010 396 L998 360 L1003 317 L1000 275 L1004 225 L1019 209 L963 190 Z');
 g.clip(rearBodyMask);g.drawImage(art.body,0,0);g.restore();
}
export const turnFrames=27, turnCols=6;
export function compileTurnBody(art){return compileTurn(g=>front(g,art),g=>rear(g,art));}
function upper(g,art,p){
 g.save();g.translate(p.body.x,p.body.y);
 if(art.turn?.naturalWidth){
  const i=Math.round(p.rear*(turnFrames-1)),{w,h,cx,cy,s}=turnSlot,W=w*s,H=h*s;
  g.drawImage(art.turn,i%turnCols*W,Math.floor(i/turnCols)*H,W,H,-cx,-cy,w,h);
 }else{turner??=compileTurnBody(art);turner(g,p.rear);}
 g.restore();
}
const warp=(g,a,b,c,d,width)=>{
 const q0=ang(a,b),q1=ang(c,d),scale=len(c,d)/len(a,b);
 g.translate(c.x,c.y);g.rotate(q1);g.scale(scale,width);g.rotate(-q0);g.translate(-a.x,-a.y);
};
function armPart(g,img,from,to,seg,fingers=false){
 const a=from[seg],b=from[seg+1];
 g.save();warp(g,a,b,to[seg],to[seg+1],.077);g.beginPath();
 if(fingers)g.ellipse(b.x,b.y,30,34,0,0,2*Math.PI);
 else if(seg===0)g.rect(0,0,img.naturalWidth,b.y+8);
 else g.rect(0,a.y-8,img.naturalWidth,img.naturalHeight-a.y+8);
 g.clip();g.drawImage(img,0,0);g.restore();
}
export function legGeometry(p,i){
 const f=p.feet[i],sole={x:f.point.x,y:f.point.y-f.lift},df=minus(sole,support[i]);
 const a=plus(A[i],df),h=plus({x:S[i].x*p.hipWidth,y:S[i].y},p.body);
 // The knee follows both its load-bearing hip and the current step; stock
 // sole pixels are translated only by this shoe's ground+flight pose.
 const d0=len(h,a),L0=i?12.65:13.4,T0=i?14.0:15.8;
 const stretch=Math.max(1,(d0+1.2)/(T0+L0));
 const travel=Math.min(1,Math.hypot(df.x,df.y,p.body.y)*.48);
 const bow=2.7+f.lift*.49;
 const aw={x:h.x+(a.x-h.x)*.50+bow,y:h.y+(a.y-h.y)*.50-f.lift*.18};
 const kn={x:K[i].x+(aw.x-K[i].x)*travel,y:K[i].y+(aw.y-K[i].y)*travel};
 return {h,kn,a,sole,df,stretch};
}
let chalk;
function thighTexture(art,i){
 if(!chalk)chalk=[];
 if(chalk[i])return chalk[i];
 legs??=limbBounds.map(p=>new Path2D(p));
 const c=document.createElement('canvas');c.width=300;c.height=240;
 const g=c.getContext('2d');g.translate(150,202.5);g.scale(5,5);
 g.clip(legs[i]);atlasFrame(g,art.bridge);chalk[i]=c;return c;
}
const pixel=(p)=>({x:150+5*p.x,y:202.5+5*p.y});
function triangle(g,img,P,Q){
 const C=Q.reduce((a,b)=>({x:a.x+b.x/3,y:a.y+b.y/3}),{x:0,y:0});
 const rs=Q.map(v=>{const m=len(v,C)||1;return {x:v.x+(v.x-C.x)/m*.095,y:v.y+(v.y-C.y)/m*.095};});
 const ax=P[1].x-P[0].x,ay=P[1].y-P[0].y,bx=P[2].x-P[0].x,by=P[2].y-P[0].y,z=ax*by-ay*bx;
 const qx=Q[1].x-Q[0].x,qy=Q[1].y-Q[0].y,sx=Q[2].x-Q[0].x,sy=Q[2].y-Q[0].y;
 const a=(qx*by-sx*ay)/z,b=(qy*by-sy*ay)/z,c=(sx*ax-qx*bx)/z,d=(sy*ax-qy*bx)/z;
 g.save();g.beginPath();g.moveTo(rs[0].x,rs[0].y);g.lineTo(rs[1].x,rs[1].y);g.lineTo(rs[2].x,rs[2].y);g.closePath();g.clip();
 g.transform(a,b,c,d,Q[0].x-a*P[0].x-c*P[0].y,Q[0].y-b*P[0].x-d*P[0].y);g.drawImage(img,0,0);g.restore();
}
function skinLeg(g,art,p,i){
 const D=legGeometry(p,i),img=thighTexture(art,i);
 const X=[{p:S[i],du:-7,w:19},{p:K[i],du:0,w:17},{p:A[i],du:0,w:15},{p:support[i],du:5.1,w:15}];
 const Y=[D.h,D.kn,D.a,D.sole];
 const ring=(q,e,w)=>[{x:q.x-w,y:q.y+e},{x:q.x+w,y:q.y+e}];
 for(let j=0;j<3;j++){
  const P=[...ring(X[j].p,X[j].du,X[j].w),...ring(X[j+1].p,X[j+1].du,X[j+1].w)].map(pixel);
  const Q=[...ring(Y[j],X[j].du,X[j].w),...ring(Y[j+1],X[j+1].du,X[j+1].w)];
  triangle(g,img,[P[0],P[1],P[2]],[Q[0],Q[1],Q[2]]);
  triangle(g,img,[P[2],P[1],P[3]],[Q[2],Q[1],Q[3]]);
 }
}
const almost=(p,q)=>len(p,q)<.03;
export function paintFrame(g,art,f,{debug=false,night=false}={}){
 if(f.kind!=='walk'){
  return drawLamLift(g,art,f.p.t,{debug,night,handsOverride:f.kind==='clear'?f.hand:null});
 }
 const p=f.p,near=p.feet[0].point.y>p.feet[1].point.y?0:1;
 const stable=p.rear<.006&&Math.hypot(p.body.x,p.body.y)<.006&&p.feet.every((q,i)=>q.lift<.003&&almost(q.point,support[i]));
 if(stable)return drawLamLift(g,art,1,{debug,night});
 oval(g,p.a.x+2,1.7,16,3.2,'#16170f3a');
 for(const q of p.feet)oval(g,q.point.x,q.point.y,5.4+q.lift*.25,1.53+q.lift*.18,q.phase==='support'?'#27210f86':'#27210f49');
 // Legs share source Q5 textures without a new walker/face; rear body
 // pass is the back of that actor, registered to its own vest landmarks.
 skinLeg(g,art,p,1-near);skinLeg(g,art,p,near);upper(g,art,p);
 for(let i=0;i<2;i++){armPart(g,art.arms[i],armSrc[i],p.arm[i],0);armPart(g,art.arms[i],armSrc[i],p.arm[i],1);}
 g.save();g.translate(p.a.x,p.a.y);basket(g,false,night,false,12,false);g.restore();
 const occluded=-40+52*p.rear;
 if(p.rear>.37){
  // One native prop goes behind the actor; only torso that is actually in
  // front of it is restored within a moving solidity boundary.
  g.save();g.beginPath();g.rect(-45,-89,occluded+45,59);g.clip();upper(g,art,p);g.restore();
 }
 for(let i=0;i<2;i++){
  g.save();if(p.rear>.37&&i===0){g.beginPath();g.rect(occluded,-89,55-occluded,90);g.clip();}
  armPart(g,art.arms[i],armSrc[i],p.arm[i],1,true);g.restore();
 }
 if(debug){
  for(const q of p.feet)oval(g,q.point.x,q.point.y,.75,.75,q.phase==='support'?'#71e18a':'#edca73');
  for(const q of p.hand)oval(g,q.x,q.y,.75,.75,'#80e1af');
 }
 return p;
}
