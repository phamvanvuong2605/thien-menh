import {landmark} from './registered.mjs';
import {createBasketCargo} from '../cargo.mjs';
export const foot={x:7.40,y:15.71},basket={x:7.13,y:15.03};
const project=p=>({x:(p.x-p.y)*43,y:(p.x+p.y)*23}), sub=(a,b)=>({x:a.x-b.x,y:a.y-b.y});
const source=sub(project(basket),project(foot));
const cap=u=>Math.max(0,Math.min(1,u)),s=u=>cap(u)**2*(3-2*cap(u));
export const support=[{x:-9.8,y:1.03},{x:10.0,y:-4.39}];
const delta=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
const mean=(a,b)=>({x:.5*(a.x+b.x),y:.5*(a.y+b.y)});
export const rim=p=>[{x:p.x-10.5,y:p.y-15},{x:p.x+10.5,y:p.y-15}];
// One deformation of a single skin. These bounds describe material rows
// across the inked body: chin/shoulder/pelvis/knee/ankle. Shoes cannot move.
const rows=[
 [-85,-7.8,-12.5],[-58,-7.8,-12.5],[-49,-6.5,-10.55],[-42,-5.3,-9.2],
 [-34,-4.15,-7.0],[-27,-3.20,-5.35],[-21,-1.95,-3.35],[-14,-.55,-1.15],[-8,0,0],[5,0,0]
];
function row(y){
 if(y<=rows[0][0])return rows[0].slice(1);
 for(let i=1;i<rows.length;i++)if(y<=rows[i][0]){
  const [l,dx,dy]=rows[i-1],[h,ex,ey]=rows[i],u=(y-l)/(h-l);
  return [dx+(ex-dx)*u,dy+(ey-dy)*u];
 }
 return [0,0];
}
export function skinPoint(p,body){
 const [dx,dy]=row(p.y);
 const push=s((-p.y-9)/44)*body.load;
 // A counterweight, not foot translation. Width returns as chest straightens.
 const gain=1-body.extend*.043*s((-p.y-10)/38),x=p.x*gain+dx*body.extend+push*1.35,y=p.y+dy*body.extend+push*.72;
 return {x,y,gain};
}
const chest0=mean(landmark('s0',0),landmark('s1',0)),pelvis0=landmark('hip',0);
export function setBody(t,extendOverride=null){
 const u=cap(t),extend=extendOverride===null?s((u-.15)/.85):cap(extendOverride);
 const load=extendOverride===null?(u<.15?s(u/.15):1-s((u-.15)/.59)):0;
 const body={extend,load};
 const m=id=>landmark(id,extend,load);
 const shoulder=[m('s0'),m('s1')],hip=m('hip'),chest=mean(...shoulder),jaw=m('jaw'),knees=[m('k0'),m('k1')];
 // Source supported while loading against the ground. Rigged moving core,
 // not a timer on a detached basket, sets the cupped hand bridge. Both
 // amounts are measured from unweighted bones (exclude tiny settle offset).
 const unloaded=landmark('hip',extend),tallChest=mean(landmark('s0',extend),landmark('s1',extend));
 const dc=sub(tallChest,chest0),ph=sub(unloaded,pelvis0);
 const a={x:source.x+.90*dc.x+.38*ph.x,y:source.y+.99*dc.y+.13*ph.y};
 return {t:u,...body,a,shoulder,hip,chest,jaw,knees,support:[m('sole0'),m('sole1')]};
}
function elbow(S,H,i){
 const a=13.4,b=14.55,d=delta(S,H);
 if(d<=Math.abs(b-a)||d>=a+b)throw Error('impossible reach '+d);
 const u=(a*a-b*b+d*d)/(2*d),v=Math.sqrt(a*a-u*u);
 const nx=(H.x-S.x)/d,ny=(H.y-S.y)/d,p={x:S.x+nx*u,y:S.y+ny*u};
 const l={x:p.x+ny*v,y:p.y-nx*v},r={x:p.x-ny*v,y:p.y+nx*v};
 // Continuous lower elbow branch. Avoid branch flips through the collar.
 return l.y>r.y?l:r;
}
export function pose(t,extendOverride=null){
 const p=setBody(t,extendOverride),hand=rim(p.a),arm=p.shoulder.map((x,i)=>[x,elbow(x,hand[i],i),hand[i]]);
 return {...p,hand,arm};
}
export function replay(steps=90){
 const at=project(foot),origin=project(basket),add=p=>({x:p.x+at.x,y:p.y+at.y});
 let f; const custody=createBasketCargo({source:origin,destination:origin,observe:()=>f});
 let maxGrip=0,maxSole=0,maxDist=0,maxPropDelta=0,maxKnee=0,maxHip=0,old=source,oldElbows=null,maxElbowDelta=0;
 const frames=[];
 for(let i=0;i<=steps;i++){
  const p=pose(i/steps),same=delta(p.a,source)<1e-9;
  f={live:true,movingAllowed:true,actor:{role:'lam',present:true,foot:at,planted:true,shoulders:p.shoulder.map(add)},
     basketFoot:add(p.a),hands:p.hand.map(add),sourceSupported:same};
  maxPropDelta=Math.max(maxPropDelta,delta(old,p.a));old=p.a;
  if(oldElbows)for(let j=0;j<2;j++)maxElbowDelta=Math.max(maxElbowDelta,delta(oldElbows[j],p.arm[j][1]));
  oldElbows=p.arm.map(b=>b[1]);
  if(i){maxHip=Math.max(maxHip,delta(p.hip,frames[0].p.hip));for(let j=0;j<2;j++)maxKnee=Math.max(maxKnee,delta(p.knees[j],frames[0].p.knees[j]));}
  for(let j=0;j<2;j++){
   maxGrip=Math.max(maxGrip,delta(rim(f.basketFoot)[j],f.hands[j]));
   maxSole=Math.max(maxSole,delta(p.support[j],support[j]));
   maxDist=Math.max(maxDist,delta(f.actor.shoulders[j],f.hands[j]));
  }
  const e=i===0?'grip':same?null:'move-held';
  if(e&&!custody.apply(e,custody.view().revision).accepted)throw Error('ledger declined '+e+' '+i);
  frames.push({p,f,phase:custody.view().phase});
 }
 const end=custody.view(), first=frames.findIndex(f=>f.phase==='carried'),p0=frames[0].p,p1=frames.at(-1).p,bodyOnly=pose(.86,0),falseDeposit=custody.apply('support-on-destination',end.revision).accepted;
 return {frames,end,rollup:{frames:frames.length,maxGrip,maxSole,maxDist,maxPropDelta,maxKnee,maxHip,maxElbowDelta,first,bodyFrozenPropDelta:delta(bodyOnly.a,source),chestLift:p0.chest.y-p1.chest.y,jawLift:p0.jaw.y-p1.jaw.y,basketLift:p0.a.y-p1.a.y,stationaryStride:end.stride,falseDeposit}};
}
