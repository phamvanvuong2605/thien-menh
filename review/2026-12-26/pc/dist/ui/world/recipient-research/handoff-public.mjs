// View-only seam for a real host. The pose proposes geometry; only the
// V6 public world ledger tells the painter what is actually on each surface.
// A stale/mismatched frame is rejected; do not render a completed transfer as
// fallback. Keep the previous valid public+pose pair until they agree.
import {paintPose,capacity} from './handoff-render.mjs';
const keys=['redBasket','woodenScoop','inAir','clothBag'];
const arr=(a,b)=>Array.from({length:b-a},(_,i)=>a+i);
const point=p=>Array.isArray(p)&&p.length===2&&p.every(Number.isFinite);
export function reconcilePaint(pose,publicView){
 if(!pose||!publicView||!point(pose.to)||!point(pose.b)||!point(pose.elbow)||
   !Number.isFinite(pose.shoulder)||!Number.isFinite(pose.forearm)||
   !Number.isFinite(pose.tilt)||!Array.isArray(pose.inAir))return null;
 const [redBasket,woodenScoop,inAir,clothBag]=keys.map(k=>publicView[k]);
 if(![redBasket,woodenScoop,inAir,clothBag].every(n=>Number.isInteger(n)&&n>=0&&n<=capacity)||
   redBasket+woodenScoop+inAir+clothBag!==capacity||woodenScoop>4||inAir>4||
   ![pose.inBasket?.length,pose.inScoop?.length,pose.inAir.length,pose.inBag?.length].every((n,i)=>n===publicView[keys[i]]))return null;
 // Ledger has quantities, not identity. Seed ids here are only texture picks;
 // the model did not attach significance to any particular painted grain.
 const fall=pose.inAir.map((d,j)=>({id:redBasket+woodenScoop+j,x:d.x,y:d.y}));
 if(fall.some(q=>!Number.isFinite(q.x)||!Number.isFinite(q.y)))return null;
 return {t:pose.t,to:[...pose.to],b:[...pose.b],elbow:[...pose.elbow],shoulder:pose.shoulder,forearm:pose.forearm,tilt:pose.tilt,phase:pose.phase,
  inBasket:arr(0,redBasket),inScoop:arr(redBasket,redBasket+woodenScoop),inAir:fall,inBag:arr(capacity-clothBag,capacity)};
}
export function paintPublic(ctx,art,pose,publicView,options={}){
 const r=reconcilePaint(pose,publicView);
 if(!r)return false;
 paintPose(ctx,art,r,options);return true;
}
