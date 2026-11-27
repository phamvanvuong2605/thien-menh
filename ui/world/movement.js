import {SIZE,SPAWN,SX,SY,props,tileAt,key} from './layout.js';

const solid=(x,y)=>['edge','water'].includes(tileAt(Math.floor(x),Math.floor(y)));
export function walkable(p) {
  return p && Number.isFinite(p.x) && Number.isFinite(p.y) &&
    [[0,0],[.16,0],[-.16,0],[0,.16],[0,-.16]].every(([dx,dy])=>!solid(p.x+dx,p.y+dy)) &&
    props.every(o=>!o.r || Math.hypot(o.x-p.x,o.y-p.y)>o.r+.16);
}
export const recoverPosition=p=>walkable(p)?{x:p.x,y:p.y}:{...SPAWN};
export const distance=(p,q)=>Math.hypot(p.x-q.x,p.y-q.y);
export function move(p,dx,dy) {
  const x=walkable({x:p.x+dx,y:p.y})?p.x+dx:p.x;
  const y=walkable({x,y:p.y+dy})?p.y+dy:p.y;
  return {x,y};
}
const center=(x,y)=>({x:x+.5,y:y+.5});
export function route(start,destination) {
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
  return steps.reverse().filter(point=>distance(point,start)>.07);
}
export function keyboardVector(keys) {
  const horizontal=Number(keys.has('d')||keys.has('arrowright'))-Number(keys.has('a')||keys.has('arrowleft'));
  const vertical=Number(keys.has('s')||keys.has('arrowdown'))-Number(keys.has('w')||keys.has('arrowup'));
  const x=horizontal/SX+vertical/SY,y=vertical/SY-horizontal/SX;
  const length=Math.hypot(x,y)||1;
  return {x:x/length,y:y/length};
}
export function panCamera(camera,target,width,height,zoom,dt) {
  const limit=(n,half,min,max)=>half*2>=max-min?(min+max)/2:Math.max(min+half,Math.min(max-half,n));
  const x=limit(target.x,width/(2*zoom),-SIZE*SX-50,SIZE*SX+50);
  const y=limit(target.y,height/(2*zoom),-175,2*SIZE*SY+80);
  const factor=1-Math.exp(-dt*7);
  return {x:camera.x+(x-camera.x)*factor,y:camera.y+(y-camera.y)*factor};
}
