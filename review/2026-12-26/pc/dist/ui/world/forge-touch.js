// Pure hit geometry for real, already drawn forge objects.
// No candidate teleports or starts a route. NPC/landmark pointer picks
// already resolved by scene.js keep precedence.
import {vetCanApprenticeSpot as step, vetCanBench as bench} from './vet-can-world.js';

const dist=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
export const forgeReach=1.12;
const entry=(id,at,local,label)=>({id,at,local,label});
export function forgeObjects(scene) {
 const r=scene?.props;
 if(!r)return [];
 const list=[];
 if(r.barrel==='step')list.push(entry('vessel-step',step,{x:0,y:-19},'Xem chiếc thùng'));
 if(r.barrel==='bench')list.push(entry('vessel-bench',bench,{x:0,y:-19},'Xem chiếc thùng'));
 if(r.waterOnStep)list.push(entry('spill',step,{x:5,y:0},'Xem vệt nước'));
 if(r.emptyHook)list.push(entry('rush',step,{x:6,y:-2},'Xem đoạn lạt'));
 if(r.towel)list.push(entry('cloth',bench,{x:25,y:-3},'Xem chiếc khăn'));
 if(r.fullSlip)list.push(entry('slip',bench,{x:11,y:-5},'Xem tờ cạnh bệ'));
 return list;
}
export function nearbyForgeObjects(scene,from,{scenic=false,blocked=false}={}){
 if(scenic||blocked||!from||!Number.isFinite(from.x)||!Number.isFinite(from.y))return [];
 return forgeObjects(scene).filter(x=>dist(x.at,from)<forgeReach).sort((a,b)=>
   Number(!scene.proofOpened&&b.id==='slip')-Number(!scene.proofOpened&&a.id==='slip')||Number(b.id.startsWith('vessel'))-Number(a.id.startsWith('vessel'))||dist(a.at,from)-dist(b.at,from)
 );
}
export function forgeObjectCentre(x,{project,zoom,ox,oy}){
 const p=project(x.at.x,x.at.y);
 return {x:(p.x+x.local.x)*zoom+ox,y:(p.y+x.local.y)*zoom+oy};
}
export function forgeObjectHit(list,point,projection,{touch=false,pointerClaimed=false}={}){
 if(pointerClaimed||!list.length||!point||!Number.isFinite(point.x)||!Number.isFinite(point.y))return null;
 const radius=touch?22:14;
 let best=null,min=Infinity;
 for(const t of list){
  const q=forgeObjectCentre(t,projection),dx=Math.abs(point.x-q.x),dy=Math.abs(point.y-q.y);
  if(dx>radius||dy>radius)continue;
  const score=Math.hypot(dx,dy);
  if(score<min){min=score;best=t;}
 }
 return best;
}


// The renderer's forge body hit is deliberately wider than the visible
// silhouette. When its halo meets a vessel, reserve only the core of the
// actual barrel for the object, not the rest of the NPC's padded target.
export function forgeVesselCore(list,point,projection){
 for(const t of list){
  if(!t.id.startsWith('vessel-'))continue;
  const p=forgeObjectCentre(t,projection);
  if(Math.abs(point.x-p.x)<=Math.min(10,8*projection.zoom)&&Math.abs(point.y-p.y)<=Math.min(10,8*projection.zoom))return t;
 }
 return null;
}
