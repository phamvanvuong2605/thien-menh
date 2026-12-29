import {SIZE,SPAWN,SX,SY,props,tileAt,key} from './layout.js';
import {pressureAllows,pressureBlocked,pressureActive,physicalAllows,physicalBlocked,haoRockAt} from './hao-pressure.js';
import {hazardAllows,hazardBlocked,hazardAt} from './sonha-world.js';

const solid=(x,y)=>['edge','water'].includes(tileAt(x,y));
export function walkable(p) {
  return p && Number.isFinite(p.x) && Number.isFinite(p.y) &&
    [[0,0],[.16,0],[-.16,0],[0,.16],[0,-.16]].every(([dx,dy])=>!solid(p.x+dx,p.y+dy)) &&
    props.every(o=>!o.r || Math.hypot(o.x-p.x,o.y-p.y)>o.r+.16);
}
export const recoverPosition=p=>walkable(p)?{x:p.x,y:p.y}:{...SPAWN};
export const distance=(p,q)=>Math.hypot(p.x-q.x,p.y-q.y);
export function move(p,dx,dy,profile=null) {
  const allows=(from,to)=>hazardAllows(from,to)&&physicalAllows(from,to)&&pressureAllows(from,to,profile);
  const steps=Math.max(1,Math.ceil(Math.hypot(dx,dy)/.08));
  let x=p.x,y=p.y;
  for(let i=0;i<steps;i++){
    const a=x+dx/steps,b=y+dy/steps;
    if(walkable({x:a,y:b})&&allows({x,y},{x:a,y:b})){x=a;y=b;continue;}
    if(walkable({x:a,y})&&allows({x,y},{x:a,y}))x=a;
    if(walkable({x,y:b})&&allows({x,y},{x,y:b}))y=b;
  }
  return {x,y};
}
export const villageStep=1/120;
export function movementFrame(last,now,carry=0){
  const delta=last===null?0:(now-last)/1000;
  const reset=delta<0||delta>.24;
  const dt=reset?0:Math.min(.10,delta);
  const accumulated=(reset?0:carry)+dt;
  const steps=Math.floor((accumulated+1e-9)/villageStep);
  return {dt,steps,reset,carry:Math.max(0,accumulated-steps*villageStep)};
}
export function walkingSpeed(previous,requested,dt){
  return requested===0?0:Math.min(requested,previous+38*dt);
}
export const between=(from,to,fraction)=>({x:from.x+(to.x-from.x)*fraction,y:from.y+(to.y-from.y)*fraction});
function clearSegment(start,end,fine=false,profile=null){
  const samples=Math.max(1,Math.ceil(distance(start,end)/(fine?.012:.06)));
  let from=start;
  for(let i=1;i<=samples;i++){
    const point=between(start,end,i/samples);
    if(!walkable(point)||!hazardAllows(from,point)||!physicalAllows(from,point)||!pressureAllows(from,point,profile))return false;
    // In the fine-grid research path, keep a small physical clearance at
    // the river shoulder. A discrete sample alone can miss tiny corner clips.
    // Taper near actual endpoints so a legal edge position can still exit.
    if(fine){
      const margin=Math.min(.027,distance(start,point)*.5,distance(point,end)*.5);
      if(margin>.002 && ![[margin,0],[-margin,0],[0,margin],[0,-margin]].every(([dx,dy])=>walkable({x:point.x+dx,y:point.y+dy})))return false;
    }
    from=point;
  }
  return true;
}
function pruneRoute(start,steps,fine=false,profile=null){
  const result=[];
  let i=0,from=start;
  while(i<steps.length){
    let next=steps.length-1;
    while(next>i&&!clearSegment(from,steps[next],fine,profile))next--;
    from=steps[next];
    result.push(from);
    i=next+1;
  }
  return result;
}
const center=(x,y)=>({x:x+.5,y:y+.5});
// Preserve native route exactly while the road is clear. During a spill,
// use an explicit collision-safe graph with virtual start and goal vertices.
// Every segment is verified at native path pruning resolution, including egress.
export function sonhaRecoveryRoute(start,destination,profile=null){
  if(!Number.isFinite(destination?.x)||!Number.isFinite(destination?.y))return [];
  if(destination.x<0||destination.y<0||destination.x>=SIZE||destination.y>=SIZE)return [];
  if(walkable(destination)&&!hazardBlocked(destination)&&!physicalBlocked(destination)&&!pressureBlocked(destination,profile)&&clearSegment(start,destination,true,profile))return [destination];
  // A click straight through the headwind should still advance to the last
  // reachable footing (no costly graph search and no snap at the boundary).
  if(profile&&pressureBlocked(destination,profile)){
    let last=start;const steps=Math.max(1,Math.ceil(distance(start,destination)/.025));
    for(let i=1;i<=steps;i++){
      const point=between(start,destination,i/steps);
      if(!walkable(point)||!hazardAllows(last,point)||!physicalAllows(last,point))break;
      if(!pressureAllows(last,point,profile))return distance(start,last)>.015?[last]:[];
      last=point;
    }
  }
  // Regular native half-cell centers plus quarter-grid nodes only near the spill.
  // The fine grid matters: otherwise the narrow bridge exit can be incorrectly
  // disconnected by a one-cell planner even though the player physically fits.
  const nodes=new Map();
  const nk=(x,y)=>Math.round(x*4)+':'+Math.round(y*4);
  const add=(x,y)=>{const k=nk(x,y);if(!nodes.has(k)){const p={x,y};if(walkable(p)&&!hazardBlocked(p)&&!physicalBlocked(p))nodes.set(k,p);}};
  for(let x=1.5;x<SIZE-1;x++)for(let y=1.5;y<SIZE-1;y++)add(x,y);
  for(let x=1.25;x<=7.25;x+=.25)for(let y=12.25;y<=16.75;y+=.25)add(x,y);
  const previous=new Map(), cost=new Map(), open=[], closed=new Set();
  const goalWalkable=walkable(destination)&&!hazardBlocked(destination)&&!physicalBlocked(destination)&&!pressureBlocked(destination,profile);
  const put=(k,from,g)=>{if(g+1e-9<(cost.get(k)??Infinity)){cost.set(k,g);previous.set(k,from);open.push(k);}};
  for(const [k,p] of nodes)if(distance(start,p)<=2.3&&clearSegment(start,p,true,profile))put(k,null,distance(start,p));
  let best=null,bestD=distance(start,destination),goal=null;
  const delta=[[-1,0],[1,0],[0,-1],[0,1],[-1,-1],[-1,1],[1,-1],[1,1]];
  while(open.length){
    let chosen=0,score=Infinity;
    for(let i=0;i<open.length;i++){
      const k=open[i],f=cost.get(k)+distance(nodes.get(k),destination);
      if(f<score){score=f;chosen=i;}
    }
    const k=open.splice(chosen,1)[0];
    if(closed.has(k))continue;closed.add(k);
    const p=nodes.get(k),d=distance(p,destination);
    if(d<bestD){best=k;bestD=d;}
    if(goalWalkable&&d<=1.5&&clearSegment(p,destination,true,profile)){goal=k;break;}
    for(const [dx,dy] of delta)for(const step of [1,.25]){
      const k2=nk(p.x+dx*step,p.y+dy*step),q=nodes.get(k2);
      if(!q||closed.has(k2))continue;
      const g=cost.get(k)+distance(p,q);
      if(g+1e-9<(cost.get(k2)??Infinity)&&clearSegment(p,q,true,profile))put(k2,k,g);
    }
  }
  const chosen=goal??best;if(chosen===null)return [];
  const steps=[];
  for(let k=chosen;k!==null;k=previous.get(k))steps.push(nodes.get(k));
  steps.reverse();
  if(goal!==null)steps.push(destination);
  return pruneRoute(start,steps.filter(point=>distance(point,start)>.015),true,profile);
}
export function route(start,destination,profile=null) {
  if(hazardAt().active||haoRockAt()||(profile&&pressureActive()))return sonhaRecoveryRoute(start,destination,profile);
  if (!Number.isFinite(destination.x)||!Number.isFinite(destination.y)) return [];
  const a={x:Math.floor(start.x),y:Math.floor(start.y)};
  const b={x:Math.floor(destination.x),y:Math.floor(destination.y)};
  if (b.x<0||b.y<0||b.x>=SIZE||b.y>=SIZE) return [];
  const queue=[a], previous=new Map([[key(a.x,a.y),null]]);
  let best=a, bestDistance=distance(center(a.x,a.y),destination);
  for (let i=0;i<queue.length;i++) {
    const node=queue[i];
    const d=distance(center(node.x,node.y),destination);
    if (d<bestDistance) { best=node;bestDistance=d; }
    if (node.x===b.x&&node.y===b.y) { best=node;break; }
    for (const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1]]) {
      const x=node.x+dx,y=node.y+dy,k=key(x,y);
      if (!previous.has(k)&&walkable(center(x,y))) {
        previous.set(k,node);
        queue.push({x,y});
      }
    }
  }
  const steps=[];
  const end=center(best.x,best.y);
  if (best.x===b.x&&best.y===b.y&&walkable(destination)&&
      walkable({x:destination.x,y:end.y})&&walkable({x:end.x,y:destination.y})) steps.push(destination);
  for (let node=best;node;node=previous.get(key(node.x,node.y))) steps.push(center(node.x,node.y));
  return pruneRoute(start,steps.reverse().filter(point=>distance(point,start)>.015));
}
export function keyboardVector(keys) {
  const horizontal=Number(keys.has('d')||keys.has('arrowright'))-Number(keys.has('a')||keys.has('arrowleft'));
  const vertical=Number(keys.has('s')||keys.has('arrowdown'))-Number(keys.has('w')||keys.has('arrowup'));
  const x=horizontal/SX+vertical/SY,y=vertical/SY-horizontal/SX;
  const length=Math.hypot(x,y)||1;
  return {x:x/length,y:y/length};
}
export function panCamera(camera,target,width,height,zoom,dt,minWorldY=-175) {
  const limit=(n,half,min,max)=>half*2>=max-min?(min+max)/2:Math.max(min+half,Math.min(max-half,n));
  const x=limit(target.x,width/(2*zoom),-SIZE*SX-50,SIZE*SX+50);
  const y=limit(target.y,height/(2*zoom),minWorldY,2*SIZE*SY+80);
  const factor=1-Math.exp(-dt*7);
  return {x:camera.x+(x-camera.x)*factor,y:camera.y+(y-camera.y)*factor};
}
