import {SIZE,SPAWN,SX,SY,props,architecturalSupports,tileAt,streamBank,bridge} from './layout.js';

const solid=(x,y)=>['edge','water'].includes(tileAt(x,y));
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

// The generic terrain remains usable for the reference route suite. Each
// room can supply physical supports to the same solver, including segment
// clearance, path smoothing, keyboard travel and point recovery together.
export function navigationFor(extra=[]){
  const solids=[...props,...architecturalSupports,...extra];
  function walkable(p) {
    return p && Number.isFinite(p.x) && Number.isFinite(p.y) &&
      [[0,0],[.16,0],[-.16,0],[0,.16],[0,-.16]].every(([dx,dy])=>!solid(p.x+dx,p.y+dy)) &&
      solids.every(o=>!o.r || Math.hypot(o.x-p.x,o.y-p.y)>o.r+.16);
  }
  const recoverPosition=p=>walkable(p)?{x:p.x,y:p.y}:{...SPAWN};
  const distance=(p,q)=>Math.hypot(p.x-q.x,p.y-q.y);
  function move(p,dx,dy) {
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
  // Segment clearance must match the traveller's collision radius.
  // Building circles are checked analytically. Stream sections are convex
  // strips; clip the five body probes against each strip outside the bridge.
  const probes=[[0,0],[.16,0],[-.16,0],[0,.16],[0,-.16]];
  function crossesWater(start,end){
    if(Math.min(start.x,end.x)>4.2||Math.max(start.x,end.x)<1.3||
       Math.min(start.y,end.y)>20.1||Math.max(start.y,end.y)<7.4)return false;
    for(const [ox,oy] of probes){
      const x=start.x+ox,y=start.y+oy,dx=end.x-start.x,dy=end.y-start.y;
      for(let i=1;i<streamBank.length;i++){
        const [y0,left0,right0]=streamBank[i-1], [y1,left1,right1]=streamBank[i];
        const left=(left1-left0)/(y1-y0),right=(right1-right0)/(y1-y0);
        for(const [lo,hi] of [[y0,Math.min(y1,bridge.minY)],[Math.max(y0,bridge.maxY),y1]]){
          if(hi<=lo)continue;
          let enter=0,exit=1;
          // Each inequality is a+b*t >= 0. Treat tangencies conservatively.
          const bounds=[[y-lo,dy],[hi-y,-dy],
            [x-left0-left*(y-y0),dx-left*dy],
            [right0+right*(y-y0)-x,right*dy-dx]];
          for(const [v,slope] of bounds){
            if(Math.abs(slope)<1e-12){if(v<0){enter=1;exit=0;break;}}
            else if(slope>0)enter=Math.max(enter,-v/slope);
            else exit=Math.min(exit,-v/slope);
          }
          if(enter<=exit)return true;
        }
      }
    }
    return false;
  }
  function clearSegment(start,end){
    if(!walkable(start)||!walkable(end))return false;
    const dx=end.x-start.x,dy=end.y-start.y,len2=dx*dx+dy*dy;
    if(!len2)return true;
    for(const o of solids){
      if(!o.r)continue;
      const t=Math.max(0,Math.min(1,((o.x-start.x)*dx+(o.y-start.y)*dy)/len2));
      if(Math.hypot(start.x+t*dx-o.x,start.y+t*dy-o.y)<=o.r+.16)return false;
    }
    return !crossesWater(start,end);
  }
  function pruneRoute(start,steps){
    const result=[];
    let i=0,from=start;
    while(i<steps.length){
      let next=steps.length-1;
      while(next>i&&!clearSegment(from,steps[next]))next--;
      from=steps[next];
      result.push(from);
      i=next+1;
    }
    return result;
  }
  // Half-tile, eight-direction graph. Static terrain allows lazy caching;
  // start and destination remain exact positions rather than tile centres.
  const gridSize=SIZE*2, nodes=new Map(), edges=new Map();
  const nodeAt=(x,y)=>{
    if(x<0||y<0||x>=gridSize||y>=gridSize)return null;
    const id=y*gridSize+x;
    if(!nodes.has(id)){
      const p={id,gx:x,gy:y,x:(x+.5)/2,y:(y+.5)/2};
      nodes.set(id,walkable(p)?p:null);
    }
    return nodes.get(id);
  };
  function neighbors(node){
    if(!edges.has(node.id)){
      const list=[];
      for(let dy=-1;dy<=1;dy++)for(let dx=-1;dx<=1;dx++){
        if(!dx&&!dy)continue;
        const p=nodeAt(node.gx+dx,node.gy+dy);
        if(p&&clearSegment(node,p))list.push(p);
      }
      edges.set(node.id,list);
    }
    return edges.get(node.id);
  }
  function heapPush(heap,item){
    let i=heap.length;heap.push(item);
    while(i>0){
      const p=(i-1)>>1;
      if(heap[p].f<=item.f)break;
      heap[i]=heap[p];i=p;
    }
    heap[i]=item;
  }
  function heapPop(heap){
    const first=heap[0],last=heap.pop();
    if(heap.length){
      let i=0;
      while(i*2+1<heap.length){
        let j=i*2+1;
        if(j+1<heap.length&&heap[j+1].f<heap[j].f)j++;
        if(heap[j].f>=last.f)break;
        heap[i]=heap[j];i=j;
      }
      heap[i]=last;
    }
    return first;
  }
  function route(start,destination){
    if(!walkable(start)||!destination||!Number.isFinite(destination.x)||!Number.isFinite(destination.y)||
       destination.x<0||destination.y<0||destination.x>=SIZE||destination.y>=SIZE)return [];
    if(distance(start,destination)<.00001)return [];
    const goalOK=walkable(destination);
    if(goalOK&&clearSegment(start,destination))return [{x:destination.x,y:destination.y}];
    const heap=[],cost=new Map(),parent=new Map(),closed=new Set();
    const offer=(p,g,from)=>{
      if(g>=(cost.get(p.id)??Infinity)-1e-9)return;
      cost.set(p.id,g);parent.set(p.id,from);
      heapPush(heap,{p,g,f:g+distance(p,destination)});
    };
    const gx=Math.floor(start.x*2),gy=Math.floor(start.y*2);
    for(let y=gy-2;y<=gy+2;y++)for(let x=gx-2;x<=gx+2;x++){
      const p=nodeAt(x,y);
      if(p&&clearSegment(start,p))offer(p,distance(start,p),null);
    }
    let best=null,bestDistance=distance(start,destination),exact=false;
    while(heap.length){
      const {p,g}=heapPop(heap);
      if(closed.has(p.id)||g>cost.get(p.id)+1e-9)continue;
      closed.add(p.id);
      const d=distance(p,destination);
      if(d<bestDistance-1e-9){best=p;bestDistance=d;}
      if(goalOK&&d<=1.5&&clearSegment(p,destination)){best=p;exact=true;break;}
      for(const q of neighbors(p))if(!closed.has(q.id))offer(q,g+distance(p,q),p);
    }
    if(!best)return [];
    const points=[];
    for(let p=best;p;p=parent.get(p.id))points.push({x:p.x,y:p.y});
    points.reverse();
    if(exact)points.push({x:destination.x,y:destination.y});
    return pruneRoute(start,points.filter(p=>distance(start,p)>.00001));
  }
  return {distance,move,walkable,route,recoverPosition};
}
export const {distance,move,walkable,route,recoverPosition}=navigationFor();
