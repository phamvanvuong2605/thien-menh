// Follow actual native position, instead of replaying an assumed route.
// A planted shoe's anchor is immutable until that shoe takes off. Nav alone
// owns p, route changes, stopping at obstacles, and the person's lifecycle.
const clamp=(x,l=0,h=1)=>Math.max(l,Math.min(x,h));
const add=(a,b)=>[a[0]+b[0],a[1]+b[1]],sub=(a,b)=>[a[0]-b[0],a[1]-b[1]],sc=(a,s)=>[a[0]*s,a[1]*s];
const norm=a=>Math.hypot(...a),unit=(a,b)=>norm(a)>.00001?sc(a,1/norm(a)):b.slice();
const lerp=(a,b,t)=>a+(b-a)*t;
const mix=(a,b,u)=>add(sc(a,1-u),sc(b,u));
const ease=x=>{const u=clamp(x);return u*u*(3-2*u);};
const validPoint=a=>Array.isArray(a)&&a.length===2&&a.every(Number.isFinite);
export function validStrideCheckpoint(q,p,step=13.2){
 const finite=(x,max,min=-max)=>Number.isFinite(x)&&x>=min&&x<=max;
 const by=(a,r)=>validPoint(a)&&Math.hypot(a[0]-p[0],a[1]-p[1])<=r;
 if(!(q&&validPoint(p)&&validPoint(q.dir)&&Math.abs(norm(q.dir)-1)<.01&&finite(q.traveled,10000,0)&&finite(q.quiet,3600,0)&&
  finite(q.walkPhase,3000,0)&&Math.abs(q.walkPhase-q.traveled/step*Math.PI)<.001&&
  Number.isSafeInteger(q.serial)&&q.serial>=0&&q.serial<10000&&[0,1].includes(q.last)&&finite(q.velocity,200,0)&&
  finite(q.bob,1,0)&&finite(q.bag,.136)&&(q.stableRest===null||Array.isArray(q.stableRest)&&q.stableRest.length===2&&q.stableRest.every(a=>validPoint(a)&&norm(a)<15))&&
  Array.isArray(q.feet)&&q.feet.length===2&&q.feet.every((f,i)=>f?.side===i&&by(f.point,36)&&finite(f.z,5,0)&&
   Number.isSafeInteger(f.plant)&&f.plant>=0&&f.plant<=q.serial&&['support','swing'].includes(f.phase)&&
   (f.phase!=='support'||f.z===0))))return false;
 if(q.rider===null)return q.feet.every(f=>f.phase==='support');
 const r=q.rider;
 if(!(r&&[0,1].includes(r.side)&&r.id===q.serial&&finite(r.z0,5,0)&&finite(r.u,1,0)&&
  typeof r.settling==='boolean'&&r.lift===(r.settling?2:4.2)&&by(r.from,42)&&by(r.to,42)&&
  q.feet[r.side].phase==='swing'&&q.feet[r.side].plant===r.id&&q.feet[1-r.side].phase==='support'))return false;
 const pt=mix(r.from,r.to,ease(r.u)),z=Math.max(0,r.z0*(1-r.u)+Math.sin(r.u*Math.PI)*r.lift);
 return norm(sub(pt,q.feet[r.side].point))<.00001&&Math.abs(z-q.feet[r.side].z)<.00001;
}
export function createLiveStride(p0,{lane=3.7,step=13.2,initialDir=[-1,-.08],checkpoint=null}={}){
 if(!validPoint(p0)||!validPoint(initialDir)||step<4||lane<1)throw TypeError('projected ground position and valid gait geometry required');
 let p=[...p0],dir=unit(initialDir,[-1,0]),traveled=0,quiet=.24,walkPhase=0,serial=0,last=1,rider=null,velocity=0,
     bob=0,bag=0,valid=true,stableRest=null;
 let feet=Array.from({length:2},(_,side)=>({side,point:site(side,p,dir),z:0,phase:'support',plant:0}));
 if(checkpoint){
  if(!validStrideCheckpoint(checkpoint,p0))throw TypeError('invalid physical gait checkpoint');
  ({dir,traveled,quiet,walkPhase,serial,last,rider, velocity,bob,bag,stableRest,feet}=structuredClone(checkpoint));
 }
 function site(side,at,heading,lead=0,offsets=null){
  if(offsets)return add(at,offsets[side]);
  const m=side?lane:-lane;
  return add(at,[heading[0]*lead-heading[1]*m,heading[1]*lead+heading[0]*m]);
 }
 function active(old,progress){
  const {side,from,to,z0}=old,t=clamp(progress),q=ease(t),pt=mix(from,to,q),z=Math.max(0,z0*(1-t)+Math.sin(t*Math.PI)*old.lift);
  feet[side]={side,point:pt,z,phase:'swing',plant:old.id};
  if(t>=1-1e-8){
   feet[side]={side,point:[...to],z:0,phase:'support',plant:old.id};rider=null;last=side;
  }
 }
 const view=()=>({p:[...p],dir:[...dir],d:traveled,feet:feet.map(q=>({...q,point:[...q.point]})),bag,bob,phase:walkPhase,valid,stationary:quiet>.09&&!rider&&velocity<.22});
 function begin(side,where,closing=false){
  const f=feet[side];
  rider={side,from:[...f.point],to:where,z0:f.z,id:++serial,u:0,settling:closing,lift:closing?2.0:4.2};
 }
 function limit(v,max){
  const m=norm(v);
  return m>max?sc(v,max/m):v;
 }
 function choose(desired){
  const opts=feet.map((f,i)=>({side:i,delta:norm(sub(desired[i],f.point))}));
  return opts.sort((a,b)=>b.delta-a.delta)[0];
 }
 function update(next,{dt=.016,moving=true,heading=null,restOffsets=null,reducedMotion=false}={}){
  if(!validPoint(next)||!Number.isFinite(dt)||dt<0)throw TypeError('native projected next and dt required');
  dt=clamp(dt,.0001,.12);
  const v=sub(next,p),distance=norm(v);
  if(distance>11.8){valid=false;return view();}
  valid=true;p=[...next];
  const walk=distance>.0025;
  if(walk){
   const first=traveled<.0025;quiet=0;traveled+=distance;
   const target=unit(v,dir);
   // Physical route can turn/replan per frame; smooth facing but don't rebase
   // either foot. The step-clock integrates distance from the actual nav root.
   dir=first?target:unit(mix(dir,target,1-Math.exp(-dt*14)),target);
  }else{
   quiet+=dt;
   if(validPoint(heading)&&quiet>.065)dir=unit(mix(dir,unit(heading,dir),1-Math.exp(-dt*10)),dir);
  }
  if(Array.isArray(restOffsets)&&restOffsets.length===2&&restOffsets.every(validPoint))stableRest=restOffsets.map(q=>[...q]);
  else stableRest=null;
  velocity=lerp(velocity,walk?distance/dt:0,1-Math.exp(-dt*11));
  const standing=!walk&&(!moving||quiet>.07);
  if(reducedMotion){
   // Intentional accessibility mode: one planted drawing at the actual
   // navigation root, no stride, no claim of live foot-contact telemetry.
   rider=null;bag=bob=0; feet=feet.map((f,i)=>({side:i,point:site(i,p,dir,0,standing?stableRest:null),z:0,phase:'support',plant:++serial}));
   return view();
  }
  if(walk){
   if(rider?.settling){
    // Resume while closing a step. Rebase only the *airborne* foot at its
    // current position and height; the supporting foot is not moved.
    const side=rider.side;begin(side,site(side,p,dir,step*.54),false);
   }
   if(!rider)begin(1-last,site(1-last,p,dir,step*.63));
   const remaining=step*(1-rider.u),desired=site(rider.side,p,dir,remaining*.70);
   // Re-aim when trajectory changes, but never drag a planted sole or
   // chase a one-frame nav jitter near the actual contact.
   if(rider.u<.84)rider.to=add(rider.to,limit(sub(desired,rider.to),dt*35));
   rider.u=clamp(rider.u+distance/step);
   active(rider,rider.u);
  }else if(standing){
   const desired=feet.map((_,side)=>site(side,p,dir,0,stableRest));
   if(rider&&!rider.settling)begin(rider.side,desired[rider.side],true);
   if(!rider){
    const target=choose(desired);
    if(target.delta>(stableRest?.length ? .05 : 1.08))begin(target.side,desired[target.side],true);
   }
   if(rider){
    if(rider.u<.75)rider.to=add(rider.to,limit(sub(desired[rider.side],rider.to),dt*25));
    rider.u=clamp(rider.u+dt/.195);active(rider,rider.u);
   }
  }
  walkPhase=traveled/step*Math.PI;
  const desiredBob=walk?.8*Math.sin(walkPhase)**2:0,desiredBag=walk?.135*Math.sin(walkPhase)*clamp(velocity/40):0;
  bob=lerp(bob,desiredBob,1-Math.exp(-dt*14));bag=lerp(bag,desiredBag,1-Math.exp(-dt*9));
  return view();
 }
 return Object.freeze({update,view,checkpoint:()=>structuredClone({dir,traveled,quiet,walkPhase,serial,last,rider,velocity,bob,bag,stableRest,feet})});
}
