// Internal common material contract, not an implemented scene. World-pixel
// coordinates are projected from actual actor/art contact frames by host.
// An intended legacy location or story button never moves this basket.
const eps=.9, maxStep=7.4;
const d=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
const valid=a=>a&&Number.isFinite(a.x)&&Number.isFinite(a.y);
const attached=f=>Array.isArray(f.actor.shoulders)&&f.actor.shoulders.length===2&&f.actor.shoulders.every(valid)&&f.actor.shoulders.every((p,i)=>d(p,f.hands[i])<39);
const copy=a=>({x:a.x,y:a.y});
const rims=f=>[{x:f.x-10.5,y:f.y-15},{x:f.x+10.5,y:f.y-15}];
const both=(f,hands)=>Array.isArray(hands)&&hands.length===2&&hands.every(valid)&&rims(f).every((p,i)=>d(p,hands[i])<eps);
export function createBasketCargo({source,destination,observe,identity='red-tied-seed-basket',restore=null}){
 if(!valid(source)||!valid(destination)||typeof observe!=='function')throw TypeError('actual world geometry required');
 let pos=copy(source),phase='source-supported',owner='shelf',revision=0,stride=0,actor=null;
 if(restore){
  const q=restore;
  pos=copy(q.pos);phase=q.phase;owner=q.owner;revision=q.revision;stride=q.stride;actor=copy(q.actor);
 }
 const view=()=>({identity,phase,owner,pos:copy(pos),revision,stride,actor:actor&&copy(actor)});
 function apply(event,version){
  const refuse=()=>({accepted:false,state:view()});
  if(version!==revision)return refuse();
  const f=observe(event);
  if(!f?.live||!f?.movingAllowed||f.actor?.role!=='lam'||f.actor.present!==true||!valid(f.actor.foot)||!valid(f.basketFoot)||!both(f.basketFoot,f.hands)||!attached(f))return refuse();
  if(event==='grip'){
   if(phase!=='source-supported'||d(f.basketFoot,source)>eps||!f.actor.planted||!f.sourceSupported)return refuse();
   phase='gripped-at-source';owner='lam';actor=copy(f.actor.foot);
  }else if(event==='move-held'){
   if(!['gripped-at-source','carried'].includes(phase)||d(f.basketFoot,pos)>maxStep||d(f.actor.foot,actor)>maxStep)return refuse();
   if(phase==='gripped-at-source'&&f.sourceSupported&&d(f.basketFoot,source)>.1)return refuse();
   // Track actual native actor stride separately: a moving canvas prop on a
   // stationary actor is not evidence of a journey.
   stride+=d(f.actor.foot,actor);actor=copy(f.actor.foot);pos=copy(f.basketFoot);phase='carried';
  }else if(event==='support-on-destination'){
   if(phase!=='carried'||stride<8||!f.actor.planted||!f.destinationSupported||d(f.basketFoot,destination)>eps||d(f.basketFoot,pos)>maxStep)return refuse();
   pos=copy(f.basketFoot);phase='destination-supported-in-hand';
  }else if(event==='release'){
   if(phase!=='destination-supported-in-hand'||!f.actor.planted||!f.destinationSupported||d(f.basketFoot,pos)>eps)return refuse();
   // Contact at the supported floor precedes the separate release. This
   // model does not infer An's custody or recipient consent.
   phase='destination-supported';owner='ground';
  }else return refuse();
  revision++;return {accepted:true,state:view()};
 }
 return {view,apply};
}
