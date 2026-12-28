import {SIZE,SPAWN,SX,SY,props,tileAt,streamBank,bridge} from './layout.js';

const solid=(x,y)=>['edge','water'].includes(tileAt(x,y));
const obstacles=props.filter(o=>o.r).map(o=>({x:o.x,y:o.y,r:o.r+.16,rr:(o.r+.16)**2}));
export function walkable(p) {
  return p && Number.isFinite(p.x) && Number.isFinite(p.y) &&
    [[0,0],[.16,0],[-.16,0],[0,.16],[0,-.16]].every(([dx,dy])=>!solid(p.x+dx,p.y+dy)) &&
    obstacles.every(o=>(o.x-p.x)**2+(o.y-p.y)**2>o.rr);
}
export const recoverPosition=p=>walkable(p)?{x:p.x,y:p.y}:{...SPAWN};
export const distance=(p,q)=>Math.hypot(p.x-q.x,p.y-q.y);
export function move(p,dx,dy) {
  const steps=Math.max(1,Math.ceil(Math.hypot(dx,dy)/.08));
  let x=p.x,y=p.y;
  for(let i=0;i<steps;i++){
    const a=x+dx/steps,b=y+dy/steps;
    if(walkable({x:a,y:b})){x=a;y=b;continue;}
    if(walkable({x:a,y}))x=a;
    if(walkable({x,y:b}))y=b;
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

// Segment clearance must match the traveller's collision radius.
// Building circles are checked analytically. Stream sections are convex
// strips; clip the five body probes against each strip outside the bridge.
const probes=[[0,0],[.16,0],[-.16,0],[0,.16],[0,-.16]];
const streamStrips=[];
for(let i=1;i<streamBank.length;i++){
  const [y0,left0,right0]=streamBank[i-1],[y1,left1,right1]=streamBank[i];
  const left=(left1-left0)/(y1-y0),right=(right1-right0)/(y1-y0);
  for(const [lo,hi] of [[y0,Math.min(y1,bridge.minY)],[Math.max(y0,bridge.maxY),y1]]){
    if(hi>lo)streamStrips.push({y0,lo,hi,left0,right0,left,right});
  }
}
function crossesWater(sx,sy,ex,ey){
  if(Math.min(sx,ex)>4.2||Math.max(sx,ex)<1.3||
     Math.min(sy,ey)>20.1||Math.max(sy,ey)<7.4)return false;
  const dx=ex-sx,dy=ey-sy;
  for(let p=0;p<probes.length;p++){
    const x=sx+probes[p][0],y=sy+probes[p][1];
    for(let i=0;i<streamStrips.length;i++){
      const s=streamStrips[i];
      let enter=0,exit=1;
      // Clip against 4 half-planes a+b*t >= 0. Treat tangencies conservatively.
      let v=y-s.lo,slope=dy;
      if(Math.abs(slope)<1e-12){if(v<0)continue;}
      else if(slope>0){const t=-v/slope;if(t>enter)enter=t;}
      else{const t=-v/slope;if(t<exit)exit=t;}
      if(enter>exit)continue;

      v=s.hi-y;slope=-dy;
      if(Math.abs(slope)<1e-12){if(v<0)continue;}
      else if(slope>0){const t=-v/slope;if(t>enter)enter=t;}
      else{const t=-v/slope;if(t<exit)exit=t;}
      if(enter>exit)continue;

      v=x-s.left0-s.left*(y-s.y0);slope=dx-s.left*dy;
      if(Math.abs(slope)<1e-12){if(v<0)continue;}
      else if(slope>0){const t=-v/slope;if(t>enter)enter=t;}
      else{const t=-v/slope;if(t<exit)exit=t;}
      if(enter>exit)continue;

      v=s.right0+s.right*(y-s.y0)-x;slope=s.right*dy-dx;
      if(Math.abs(slope)<1e-12){if(v<0)continue;}
      else if(slope>0){const t=-v/slope;if(t>enter)enter=t;}
      else{const t=-v/slope;if(t<exit)exit=t;}
      if(enter<=exit)return true;
    }
  }
  return false;
}
function clearSegmentCoords(sx,sy,ex,ey){
  const dx=ex-sx,dy=ey-sy,len2=dx*dx+dy*dy;
  if(!len2)return true;
  const minX=sx<ex?sx:ex,maxX=sx>ex?sx:ex,minY=sy<ey?sy:ey,maxY=sy>ey?sy:ey;
  for(let i=0;i<obstacles.length;i++){
    const o=obstacles[i];
    if(maxX<o.x-o.r||minX>o.x+o.r||maxY<o.y-o.r||minY>o.y+o.r)continue;
    let t=((o.x-sx)*dx+(o.y-sy)*dy)/len2;
    if(t<0)t=0;else if(t>1)t=1;
    const rx=sx+t*dx-o.x,ry=sy+t*dy-o.y;
    if(rx*rx+ry*ry<=o.rr)return false;
  }
  return !crossesWater(sx,sy,ex,ey);
}
function clearSegment(start,end){
  return walkable(start)&&walkable(end)&&clearSegmentCoords(start.x,start.y,end.x,end.y);
}
function pruneRoute(start,steps){
  const result=[];
  let i=0,from=start;
  while(i<steps.length){
    let next=steps.length-1;
    while(next>i&&!clearSegmentCoords(from.x,from.y,steps[next].x,steps[next].y))next--;
    from=steps[next];
    result.push(from);
    i=next+1;
  }
  return result;
}

// Half-tile, eight-direction graph backed by flat typed arrays.
// Static terrain allows lazy caching; start and destination remain exact positions.
const gridSize=SIZE*2,totalNodes=gridSize*gridSize;
const nodeX=new Float64Array(totalNodes),nodeY=new Float64Array(totalNodes);
for(let y=0;y<gridSize;y++)for(let x=0;x<gridSize;x++){
  const id=y*gridSize+x;
  nodeX[id]=(x+.5)/2;nodeY[id]=(y+.5)/2;
}
const nodeState=new Int8Array(totalNodes); // 0: unknown, 1: walkable, -1: blocked
const edgeCache=new Array(totalNodes);
function isNodeWalkable(x,y){
  if(x<0||y<0||x>=gridSize||y>=gridSize)return -1;
  const id=y*gridSize+x;
  let st=nodeState[id];
  if(st===0){
    st=walkable({x:nodeX[id],y:nodeY[id]})?1:-1;
    nodeState[id]=st;
  }
  return st===1?id:-1;
}
const DIRS=[[-1,-1,Math.SQRT2/2],[0,-1,.5],[1,-1,Math.SQRT2/2],[-1,0,.5],[1,0,.5],[-1,1,Math.SQRT2/2],[0,1,.5],[1,1,Math.SQRT2/2]];
function neighbors(id){
  let list=edgeCache[id];
  if(list)return list;
  const gx=id%gridSize,gy=(id-gx)/gridSize,sx=nodeX[id],sy=nodeY[id];
  const ids=[],ws=[];
  for(let d=0;d<8;d++){
    const nid=isNodeWalkable(gx+DIRS[d][0],gy+DIRS[d][1]);
    if(nid>=0&&clearSegmentCoords(sx,sy,nodeX[nid],nodeY[nid])){
      ids.push(nid);ws.push(DIRS[d][2]);
    }
  }
  list={ids,ws};
  edgeCache[id]=list;
  return list;
}

// Reusable A* search scratchpad (zero Map/Set allocations per route call).
let runStamp=0;
const seenStamp=new Uint32Array(totalNodes);
const closedStamp=new Uint32Array(totalNodes);
const costArr=new Float64Array(totalNodes);
const parentArr=new Int32Array(totalNodes);
const heapId=new Int32Array(totalNodes*8);
const heapG=new Float64Array(totalNodes*8);
const heapF=new Float64Array(totalNodes*8);

export function route(start,destination){
  if(!walkable(start)||!destination||!Number.isFinite(destination.x)||!Number.isFinite(destination.y)||
     destination.x<0||destination.y<0||destination.x>=SIZE||destination.y>=SIZE)return [];
  const destX=destination.x,destY=destination.y;
  if(Math.hypot(start.x-destX,start.y-destY)<.00001)return [];
  const goalOK=walkable(destination);
  if(goalOK&&clearSegmentCoords(start.x,start.y,destX,destY))return [{x:destX,y:destY}];

  if(++runStamp===0){seenStamp.fill(0);closedStamp.fill(0);runStamp=1;}
  let heapLen=0;
  const offer=(id,g,from)=>{
    if(seenStamp[id]===runStamp&&g>=costArr[id]-1e-9)return;
    seenStamp[id]=runStamp;
    costArr[id]=g;
    parentArr[id]=from;
    const f=g+Math.hypot(nodeX[id]-destX,nodeY[id]-destY);
    let i=heapLen++;
    while(i>0){
      const p=(i-1)>>1;
      if(heapF[p]<=f)break;
      heapId[i]=heapId[p];heapG[i]=heapG[p];heapF[i]=heapF[p];
      i=p;
    }
    heapId[i]=id;heapG[i]=g;heapF[i]=f;
  };

  const gx=Math.floor(start.x*2),gy=Math.floor(start.y*2);
  for(let y=gy-2;y<=gy+2;y++)for(let x=gx-2;x<=gx+2;x++){
    const id=isNodeWalkable(x,y);
    if(id>=0&&clearSegmentCoords(start.x,start.y,nodeX[id],nodeY[id])){
      offer(id,Math.hypot(start.x-nodeX[id],start.y-nodeY[id]),-1);
    }
  }

  let best=-1,bestDistance=Math.hypot(start.x-destX,start.y-destY),exact=false;
  while(heapLen>0){
    const id=heapId[0],g=heapG[0];
    const last=--heapLen;
    if(heapLen>0){
      const lid=heapId[last],lg=heapG[last],lf=heapF[last];
      let i=0;
      while(i*2+1<heapLen){
        let j=i*2+1;
        if(j+1<heapLen&&heapF[j+1]<heapF[j])j++;
        if(heapF[j]>=lf)break;
        heapId[i]=heapId[j];heapG[i]=heapG[j];heapF[i]=heapF[j];
        i=j;
      }
      heapId[i]=lid;heapG[i]=lg;heapF[i]=lf;
    }
    if(closedStamp[id]===runStamp||g>costArr[id]+1e-9)continue;
    closedStamp[id]=runStamp;
    const d=Math.hypot(nodeX[id]-destX,nodeY[id]-destY);
    if(d<bestDistance-1e-9){best=id;bestDistance=d;}
    if(goalOK&&d<=1.5&&clearSegmentCoords(nodeX[id],nodeY[id],destX,destY)){best=id;exact=true;break;}
    const {ids,ws}=neighbors(id);
    for(let k=0;k<ids.length;k++){
      const nid=ids[k];
      if(closedStamp[nid]!==runStamp)offer(nid,g+ws[k],id);
    }
  }
  if(best<0)return [];
  const points=[];
  for(let id=best;id>=0;id=parentArr[id])points.push({x:nodeX[id],y:nodeY[id]});
  points.reverse();
  if(exact)points.push({x:destX,y:destY});
  return pruneRoute(start,points.filter(p=>distance(start,p)>.00001));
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
