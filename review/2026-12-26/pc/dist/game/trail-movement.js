import {metric} from './grove-map.js';
import {trailClearings,trailCrossing,trailLinks,trailProps,trailWater,trailWaypoints} from './trail-layout.js';

const footprint=13;
const perspective=.72;
const pointAt=(p,q,t)=>({x:p.x+(q.x-p.x)*t,y:p.y+(q.y-p.y)*t});
const corridors=trailLinks.map(([a,b,width])=>[trailWaypoints[a],trailWaypoints[b],width]);
const glades=trailClearings.map(([id,width])=>[trailWaypoints[id],width]);
const anchors=Object.values(trailWaypoints);
const obstacles=trailProps.filter(prop=>prop.solid);
function distanceToSegment(point,a,b){
  const dx=b.x-a.x,dy=(b.y-a.y)/perspective;
  const t=Math.max(0,Math.min(1,((point.x-a.x)*dx+(point.y-a.y)/perspective*dy)/(dx*dx+dy*dy)));
  return metric(point,pointAt(a,b,t));
}
function inside(point,polygon){
  let hit=false;
  for(let i=0,j=polygon.length-1;i<polygon.length;j=i++){
    const [ax,ay]=polygon[i],[bx,by]=polygon[j];
    if((ay>point.y)!==(by>point.y)&&point.x<(bx-ax)*(point.y-ay)/(by-ay)+ax)hit=!hit;
  }
  return hit;
}
const footprintSamples=[[0,0],[1,0],[-1,0],[0,1],[0,-1]];
export function walkableTrail(point){
  if(!point||!Number.isFinite(point.x)||!Number.isFinite(point.y))return false;
  if(obstacles.some(prop=>metric(point,prop)<prop.solid+footprint))return false;
  return footprintSamples.every(([dx,dy])=>{
    const sample={x:point.x+dx*footprint,y:point.y+dy*footprint*perspective};
    if(inside(sample,trailWater)&&!inside(sample,trailCrossing))return false;
    return glades.some(([center,r])=>metric(sample,center)<=r)||
      corridors.some(([a,b,r])=>distanceToSegment(sample,a,b)<=r);
  });
}

export function clearTrailLine(from,to){
  const samples=Math.max(1,Math.ceil(metric(from,to)/5));
  for(let i=0;i<=samples;i++)if(!walkableTrail(pointAt(from,to,i/samples)))return false;
  return true;
}

export function stepTrail(point,heading,distance){
  if(!heading.x&&!heading.y)return point;
  const count=Math.max(1,Math.ceil(distance/5));
  const dx=heading.x*distance/count,dy=heading.y*distance/count*perspective;
  let next=point;
  for(let i=0;i<count;i++){
    const straight={x:next.x+dx,y:next.y+dy};
    if(walkableTrail(straight)){next=straight;continue;}
    const horizontal={x:next.x+dx,y:next.y};
    if(walkableTrail(horizontal))next=horizontal;
    const vertical={x:next.x,y:next.y+dy};
    if(walkableTrail(vertical))next=vertical;
  }
  return next;
}

function trailTarget(point,walkable=walkableTrail){
  if(walkable(point))return point;
  const turn=Math.PI/6;
  for(let r=10;r<=60;r+=10){
    for(let angle=0;angle<Math.PI*2-.01;angle+=turn){
      const target={x:point.x+Math.cos(angle)*r,y:point.y+Math.sin(angle)*r*perspective};
      if(walkable(target))return target;
    }
  }
}

// Find a route through the authored passages and trim only traversable corners.
const indices=Object.fromEntries(Object.keys(trailWaypoints).map((key,index)=>[key,index]));
const graph=anchors.map(()=>[]);
for(const [a,b] of trailLinks){
  const i=indices[a],j=indices[b],cost=metric(anchors[i],anchors[j]);
  graph[i].push([j,cost]);
  graph[j].push([i,cost]);
}
function smoothRoute(from,path,clear){
  const steps=[];
  for(let i=0;i<path.length;){
    let furthest=path.length-1;
    while(furthest>i&&!clear(from,path[furthest]))furthest--;
    from=path[furthest];
    steps.push(from);
    i=furthest+1;
  }
  return steps;
}
// For one temporary resident only. Existing routes without an obstacle
// remain unchanged. If he arrives beside a stationary player, allow exit.
function clearBeside(from,to,person){
  if(!clearTrailLine(from,to))return false;
  if(metric(from,to)<.005)return metric(from,person)>=person.radius;
  if(distanceToSegment(person,from,to)>=person.radius)return true;
  const start=metric(from,person);
  if(start>=person.radius||metric(to,person)<person.radius)return false;
  return distanceToSegment(person,from,to)>=start-.005;
}
export function routeTrail(from,point,avoid){
  if(!Number.isFinite(point?.x)||!Number.isFinite(point?.y)||!walkableTrail(from))return [];
  const clear=avoid?(a,b)=>clearBeside(a,b,avoid):clearTrailLine;
  const to=trailTarget(point,avoid?p=>walkableTrail(p)&&metric(p,avoid)>=avoid.radius:walkableTrail);
  if(!to)return [];
  if(clear(from,to))return [to];
  const n=anchors.length;
  const links=anchors.map((node,i)=>clear(from,node)?[i,metric(from,node)]:null).filter(Boolean);
  const exits=anchors.map(node=>clear(node,to)?metric(node,to):Infinity);
  const open=new Set(Array.from({length:n},(_,i)=>i).concat(n));
  const distance=Array(n+1).fill(Infinity),previous=[];
  for(const [i,cost] of links){distance[i]=cost;previous[i]=-1;}
  while(open.size){
    let best=-1;
    for(const i of open){if(best===-1||distance[i]<distance[best])best=i;}
    if(!Number.isFinite(distance[best]))break;
    if(best===n){
      const path=[to];
      for(let i=previous[n];i>=0;i=previous[i])path.push(anchors[i]);
      return smoothRoute(from,path.reverse(),clear);
    }
    open.delete(best);
    for(const [neighbor,cost] of [...graph[best],[n,exits[best]]]){
      if(!open.has(neighbor)||distance[best]+cost>=distance[neighbor]||avoid&&neighbor!==n&&!clear(anchors[best],anchors[neighbor]))continue;
      distance[neighbor]=distance[best]+cost;
      previous[neighbor]=best;
    }
  }
  return [];
}
