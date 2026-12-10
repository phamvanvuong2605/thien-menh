// Điều hướng đa giác chính xác cho 5 cảnh tranh vẽ TL2:
// kiểm tra điểm trong/ngoài đa giác (walkPolygons trừ holePolygons), bám mép khi bấm ngoài đường,
// tìm đường Dijkstra + làm mượt dây cung, trượt dọc cạnh khi đi bằng phím. Hoàn toàn độc lập DOM.
import {ZONES} from './zones.js';

const FOOT_HALF=4;

export function pointInPolygon(point,poly) {
  if(!point||!poly||poly.length<3)return false;
  let inside=false;
  const {x,y}=point;
  for(let i=0,j=poly.length-1;i<poly.length;j=i++){
    const xi=poly[i][0],yi=poly[i][1];
    const xj=poly[j][0],yj=poly[j][1];
    const onSeg=Math.abs((y-yi)*(xj-xi)-(x-xi)*(yj-yi))<1e-6&&
      x>=Math.min(xi,xj)-1e-6&&x<=Math.max(xi,xj)+1e-6&&
      y>=Math.min(yi,yj)-1e-6&&y<=Math.max(yi,yj)+1e-6;
    if(onSeg)return true;
    const intersect=((yi>y)!==(yj>y))&&(x<((xj-xi)*(y-yi))/(yj-yi)+xi);
    if(intersect)inside=!inside;
  }
  return inside;
}

function pointRawWalkable(z,pt) {
  if(pt.x<FOOT_HALF||pt.x>z.width-FOOT_HALF||pt.y<FOOT_HALF||pt.y>z.height-FOOT_HALF)return false;
  if(!z.walkPolygons.some(poly=>pointInPolygon(pt,poly)))return false;
  if(z.holePolygons?.some(hole=>pointInPolygon(pt,hole)))return false;
  return true;
}

export function walkableInZone(zoneId,point) {
  if(!point||!Number.isFinite(point.x)||!Number.isFinite(point.y))return false;
  const z=ZONES[zoneId];
  if(!z)return false;
  // Giữ hai mép gót chân đều nằm trong mặt đá đi được, không bao giờ thò ra nước hay mép tường.
  return pointRawWalkable(z,point)&&
    pointRawWalkable(z,{x:point.x-FOOT_HALF,y:point.y})&&
    pointRawWalkable(z,{x:point.x+FOOT_HALF,y:point.y});
}

export const metric=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
const pointAt=(p,q,t)=>({x:p.x+(q.x-p.x)*t,y:p.y+(q.y-p.y)*t});

export function clearLineInZone(zoneId,from,to) {
  const d=metric(from,to);
  const steps=Math.max(1,Math.ceil(d/4));
  for(let i=0;i<=steps;i++)if(!walkableInZone(zoneId,pointAt(from,to,i/steps)))return false;
  return true;
}

const cache=new Map();
function compiled(zoneId) {
  if(cache.has(zoneId))return cache.get(zoneId);
  const z=ZONES[zoneId];
  if(!z)throw Error('Cảnh không tồn tại: '+zoneId);
  const keys=Object.keys(z.navNodes);
  const anchors=keys.map(k=>z.navNodes[k]);
  const indexOf=Object.fromEntries(keys.map((k,i)=>[k,i]));
  const graph=anchors.map(()=>[]);
  for(const [a,b] of z.navLinks){
    const i=indexOf[a],j=indexOf[b];
    if(i===undefined||j===undefined)continue;
    const cost=metric(anchors[i],anchors[j]);
    graph[i].push([j,cost]);
    graph[j].push([i,cost]);
  }
  const built={z,anchors,graph};
  cache.set(zoneId,built);
  return built;
}

// Chiếu điểm ngoài đa giác vào vị trí gần nhất nằm chắc chắn bên trong đa giác đi được.
export function snapWalkable(zoneId,point) {
  if(walkableInZone(zoneId,point))return point;
  const {z,anchors}=compiled(zoneId);
  let best=null,bestD=Infinity;
  // Tìm điểm gần nhất trên cạnh đa giác rồi lùi 6px vào phía tâm đoạn/nút gần nhất.
  for(const poly of z.walkPolygons){
    for(let i=0,j=poly.length-1;i<poly.length;j=i++){
      const ax=poly[j][0],ay=poly[j][1],bx=poly[i][0],by=poly[i][1];
      const dx=bx-ax,dy=by-ay,len2=dx*dx+dy*dy||1;
      const t=Math.max(0,Math.min(1,((point.x-ax)*dx+(point.y-ay)*dy)/len2));
      const cx=ax+dx*t,cy=ay+dy*t;
      const d=Math.hypot(point.x-cx,point.y-cy);
      if(d>=bestD)continue;
      const len=Math.sqrt(len2);
      const nx=-dy/len,ny=dx/len;
      for(const sign of [1,-1]){
        const cand={x:cx+nx*sign*7,y:cy+ny*sign*7};
        if(walkableInZone(zoneId,cand)){best=cand;bestD=d;break;}
      }
    }
  }
  if(best&&bestD<220)return best;
  // Nếu bấm rất xa vùng đường (ví dụ giữa trời hay vách núi), chọn nút đi được gần nhất.
  let near=anchors[0],nd=Infinity;
  for(const a of anchors){
    const d=metric(point,a);
    if(d<nd&&walkableInZone(zoneId,a)){nd=d;near=a;}
  }
  return near;
}

export function stepInZone(zoneId,point,heading,distance) {
  if(!heading||(!heading.x&&!heading.y)||distance<=0)return point;
  const len=Math.hypot(heading.x,heading.y)||1;
  const nx=heading.x/len,ny=heading.y/len;
  const count=Math.max(1,Math.ceil(distance/5));
  const dx=nx*distance/count,dy=ny*distance/count;
  let next=point;
  // Góc trượt ±30° và ±60° giúp bước bằng bàn phím men theo bậc nghiêng/bờ kênh cực êm!
  const angles=[0,.52,-.52,1.05,-1.05];
  for(let i=0;i<count;i++){
    let moved=false;
    for(const ang of angles){
      const ca=Math.cos(ang),sa=Math.sin(ang);
      const sx=(dx*ca-dy*sa)*(ang===0?1:.78);
      const sy=(dx*sa+dy*ca)*(ang===0?1:.78);
      const cand={x:next.x+sx,y:next.y+sy};
      if(walkableInZone(zoneId,cand)){next=cand;moved=true;break;}
    }
    if(!moved){
      const h={x:next.x+dx,y:next.y};
      if(walkableInZone(zoneId,h))next=h;
      else{
        const v={x:next.x,y:next.y+dy};
        if(walkableInZone(zoneId,v))next=v;
      }
    }
  }
  return next;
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

export function meditateSpotNear(zoneId,point,extra=0) {
  const m=ZONES[zoneId]?.meditateSpot;
  if(!m)return null;
  return Math.hypot(point.x-m.x,point.y-m.y)<=m.r+extra?m:null;
}

export function surfaceAt(zoneId,point) {
  const z=ZONES[zoneId];
  if(!z)return 'stone';
  if(z.surfaceZones){
    for(const sz of z.surfaceZones){
      if(pointInPolygon(point,sz.polygon))return sz.kind;
    }
  }
  return z.surface||'stone';
}
