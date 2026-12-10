// Phép đi bộ, va chạm biên/vật cản và tìm đường trên cả 3 vùng của TL2.
// Áp dụng cùng mẫu toán học của game/trail-movement.js, hoàn toàn độc lập DOM.
import {ZONES} from './zones.js';

const FOOTPRINT=14;
const PERSPECTIVE=.76;
const SAMPLES=[[0,0],[1,0],[-1,0],[0,1],[0,-1]];

export const metric=(a,b)=>Math.hypot(a.x-b.x,(a.y-b.y)/PERSPECTIVE);
const pointAt=(p,q,t)=>({x:p.x+(q.x-p.x)*t,y:p.y+(q.y-p.y)*t});

function distanceToSegment(point,a,b) {
  const dx=b.x-a.x,dy=(b.y-a.y)/PERSPECTIVE;
  const denom=dx*dx+dy*dy||1;
  const t=Math.max(0,Math.min(1,((point.x-a.x)*dx+((point.y-a.y)/PERSPECTIVE)*dy)/denom));
  return metric(point,pointAt(a,b,t));
}

const cache=new Map();
function compiled(zoneId) {
  if(cache.has(zoneId))return cache.get(zoneId);
  const z=ZONES[zoneId];
  if(!z)throw Error('Vùng không tồn tại: '+zoneId);
  const keys=Object.keys(z.waypoints);
  const anchors=keys.map(k=>z.waypoints[k]);
  const indexOf=Object.fromEntries(keys.map((k,i)=>[k,i]));
  const corridors=z.links.map(([a,b,w])=>[z.waypoints[a],z.waypoints[b],w]);
  const glades=z.clearings.map(([k,r])=>[z.waypoints[k],r]);
  const graph=anchors.map(()=>[]);
  for(const [a,b] of z.links){
    const i=indexOf[a],j=indexOf[b],cost=metric(anchors[i],anchors[j]);
    graph[i].push([j,cost]);
    graph[j].push([i,cost]);
  }
  const built={z,anchors,corridors,glades,graph};
  cache.set(zoneId,built);
  return built;
}

export function walkableInZone(zoneId,point) {
  if(!point||!Number.isFinite(point.x)||!Number.isFinite(point.y))return false;
  const {z,corridors,glades}=compiled(zoneId);
  if(point.x<FOOTPRINT||point.x>z.width-FOOTPRINT||point.y<FOOTPRINT||point.y>z.height-FOOTPRINT)return false;
  for(const o of z.obstacles){
    if(o.rx&&o.ry){
      const dx=(point.x-o.x)/(o.rx+FOOTPRINT),dy=(point.y-o.y)/(o.ry+FOOTPRINT*PERSPECTIVE);
      if(dx*dx+dy*dy<1)return false;
    }else if(metric(point,o)<o.r+FOOTPRINT){
      return false;
    }
  }
  return SAMPLES.every(([dx,dy])=>{
    const sample={x:point.x+dx*FOOTPRINT,y:point.y+dy*FOOTPRINT*PERSPECTIVE};
    return glades.some(([c,r])=>metric(sample,c)<=r)||
      corridors.some(([a,b,r])=>distanceToSegment(sample,a,b)<=r);
  });
}

export function clearLineInZone(zoneId,from,to) {
  const steps=Math.max(1,Math.ceil(metric(from,to)/4));
  for(let i=0;i<=steps;i++)if(!walkableInZone(zoneId,pointAt(from,to,i/steps)))return false;
  return true;
}

export function stepInZone(zoneId,point,heading,distance) {
  if(!heading||(!heading.x&&!heading.y)||distance<=0)return point;
  const len=Math.hypot(heading.x,heading.y)||1;
  const nx=heading.x/len,ny=heading.y/len;
  const count=Math.max(1,Math.ceil(distance/6));
  const dx=nx*distance/count,dy=ny*distance/count;
  let next=point;
  for(let i=0;i<count;i++){
    const straight={x:next.x+dx,y:next.y+dy};
    if(walkableInZone(zoneId,straight)){next=straight;continue;}
    const horiz={x:next.x+dx,y:next.y};
    if(walkableInZone(zoneId,horiz)){next=horiz;continue;}
    const vert={x:next.x,y:next.y+dy};
    if(walkableInZone(zoneId,vert))next=vert;
  }
  return next;
}

export function snapWalkable(zoneId,point) {
  if(walkableInZone(zoneId,point))return point;
  const stepAngle=Math.PI/8;
  for(let r=12;r<=120;r+=12){
    for(let a=0;a<Math.PI*2-.01;a+=stepAngle){
      const candidate={x:point.x+Math.cos(a)*r,y:point.y+Math.sin(a)*r*PERSPECTIVE};
      if(walkableInZone(zoneId,candidate))return candidate;
    }
  }
  // Nếu bấm quá xa đường mòn, chọn mốc hành lang gần nhất.
  const {anchors}=compiled(zoneId);
  let best=anchors[0],bestD=Infinity;
  for(const a of anchors){
    const d=metric(point,a);
    if(d<bestD&&walkableInZone(zoneId,a)){bestD=d;best=a;}
  }
  return best;
}

function smoothRoute(zoneId,from,path) {
  const out=[];
  let cur=from;
  for(let i=0;i<path.length;){
    let furthest=path.length-1;
    while(furthest>i&&!clearLineInZone(zoneId,cur,path[furthest]))furthest--;
    cur=path[furthest];
    out.push(cur);
    i=furthest+1;
  }
  return out;
}

export function routeInZone(zoneId,from,target) {
  if(!target||!Number.isFinite(target.x)||!Number.isFinite(target.y))return [];
  const start=walkableInZone(zoneId,from)?from:snapWalkable(zoneId,from);
  const to=snapWalkable(zoneId,target);
  if(metric(start,to)<4)return [];
  if(clearLineInZone(zoneId,start,to))return [to];
  const {anchors,graph}=compiled(zoneId);
  const n=anchors.length;
  const dist=Array(n+1).fill(Infinity),prev=Array(n+1).fill(-2);
  const open=new Set(Array.from({length:n+1},(_,i)=>i));

  // Kết nối start tới mọi nút nhìn thấy (hoặc nút gần nhất nếu hẹp).
  let linked=false;
  for(let i=0;i<n;i++){
    if(clearLineInZone(zoneId,start,anchors[i])){
      dist[i]=metric(start,anchors[i]);prev[i]=-1;linked=true;
    }
  }
  if(!linked){
    let nearest=0,nd=Infinity;
    for(let i=0;i<n;i++){const d=metric(start,anchors[i]);if(d<nd){nd=d;nearest=i;}}
    dist[nearest]=nd;prev[nearest]=-1;
  }

  const exits=anchors.map(a=>clearLineInZone(zoneId,a,to)?metric(a,to):Infinity);
  if(exits.every(e=>!Number.isFinite(e))){
    let nearest=0,nd=Infinity;
    for(let i=0;i<n;i++){const d=metric(anchors[i],to);if(d<nd){nd=d;nearest=i;}}
    exits[nearest]=nd;
  }

  while(open.size){
    let best=-1;
    for(const i of open)if(best===-1||dist[i]<dist[best])best=i;
    if(best===-1||!Number.isFinite(dist[best]))break;
    if(best===n){
      const raw=[to];
      for(let i=prev[n];i>=0;i=prev[i])raw.push(anchors[i]);
      return smoothRoute(zoneId,start,raw.reverse());
    }
    open.delete(best);
    for(const [nb,cost] of [...graph[best],[n,exits[best]]]){
      if(!open.has(nb)||!Number.isFinite(cost))continue;
      const alt=dist[best]+cost;
      if(alt<dist[nb]){dist[nb]=alt;prev[nb]=best;}
    }
  }
  return [];
}

export function portalNear(zoneId,point,extra=0) {
  const z=ZONES[zoneId];
  if(!z)return null;
  for(const p of z.portals){
    if(Math.hypot(point.x-p.x,point.y-p.y)<=p.r+extra)return p;
  }
  return null;
}

export function inLookout(zoneId,point) {
  const l=ZONES[zoneId]?.lookout;
  if(!l)return false;
  return Math.hypot(point.x-l.x,point.y-l.y)<=l.r;
}
