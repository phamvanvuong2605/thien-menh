import {groveBoundary,groveTrees,insideGrove,metric,vector} from './grove-map.js';

const depth=.72;
const edgeNormals=groveBoundary.map(([ax,ay],index)=>{
  const [bx,by]=groveBoundary[(index+1)%groveBoundary.length];
  const x=bx-ax,y=(by-ay)/depth,length=x*x+y*y;
  return {ax,ay:ay/depth,x,y,length};
});
const zero={x:0,y:0};
const dot=(a,b)=>a.x*b.x+a.y*b.y;
const offset=(from,x,y)=>({x:from.x+x,y:from.y+y*depth});

function contactAt(point,radius,bodies){
  let deepest=0,normal=null;
  for(const body of bodies){
    const x=point.x-body.x,y=(point.y-body.y)/depth;
    const limit=radius+(body.r??body.radius)+.08;
    const distance=Math.hypot(x,y);
    if(limit-distance<=deepest)continue;
    deepest=limit-distance;
    normal=distance>1e-7?{x:x/distance,y:y/distance}:{x:0,y:1};
  }
  if(!insideGrove(point.x,point.y))return {x:0,y:0};
  const groundY=point.y/depth;
  for(const edge of edgeNormals){
    const x=point.x-edge.ax,y=groundY-edge.ay;
    const projected=Math.max(0,Math.min(1,(x*edge.x+y*edge.y)/edge.length));
    const nx=x-edge.x*projected,ny=y-edge.y*projected;
    const distance=Math.hypot(nx,ny);
    if(radius+.08-distance<=deepest)continue;
    deepest=radius+.08-distance;
    normal=distance>1e-7?{x:nx/distance,y:ny/distance}:vector(-edge.y,edge.x);
  }
  return normal;
}

export function sweepGrove(from,heading,distance,radius,actors=[]){
  if(distance<=1e-7||!heading.x&&!heading.y)return from;
  const colliders=[...groveTrees,...actors];
  const count=Math.ceil(distance/4.5);
  const dx=heading.x*distance/count,dy=heading.y*distance/count;
  let point=from;
  for(let i=0;i<count;i++){
    const next=offset(point,dx,dy);
    const normal=contactAt(next,radius,colliders);
    if(!normal){point=next;continue;}
    const inward=Math.min(0,dx*normal.x+dy*normal.y);
    const sliding=offset(point,dx-normal.x*inward,dy-normal.y*inward);
    if(!contactAt(sliding,radius,colliders)){point=sliding;continue;}
    let low=0,high=1;
    for(let sample=0;sample<5;sample++){
      const fraction=(low+high)/2;
      if(contactAt(offset(point,dx*fraction,dy*fraction),radius,colliders))high=fraction;
      else low=fraction;
    }
    point=offset(point,dx*low,dy*low);
  }
  return point;
}

const nudge=(value,target,max)=>value+Math.max(-max,Math.min(max,target-value));
export function driveGrove(body,heading,speed,dt,actors,{response=2600,brake=4400,immediate=false}={}){
  const velocity=body.velocity??={...zero};
  const direction=heading.x||heading.y?heading:zero;
  const rate=direction===zero||dot(direction,velocity)<0?brake:response;
  const x=direction.x*speed,y=direction.y*speed;
  velocity.x=immediate?x:nudge(velocity.x,x,rate*dt);
  velocity.y=immediate?y:nudge(velocity.y,y,rate*dt);
  const magnitude=Math.hypot(velocity.x,velocity.y);
  // Preserve the requested speed when accelerating diagonally or turning.
  if(speed&&magnitude>speed){
    velocity.x*=speed/magnitude;
    velocity.y*=speed/magnitude;
  }
  const from={x:body.x,y:body.y};
  const extent=Math.hypot(velocity.x,velocity.y)*dt;
  const next=sweepGrove(body,vector(velocity.x,velocity.y),extent,body.radius,actors);
  const moved=metric(from,next);
  body.x=next.x;body.y=next.y;
  // Remove the blocked component so the next frame never builds up inward force.
  velocity.x=(next.x-from.x)/dt;
  velocity.y=(next.y-from.y)/depth/dt;
  body.move=moved>.025;
  return {from,moved,extent};
}
export function plantGrove(body){
  if(body.velocity){body.velocity.x=0;body.velocity.y=0;}
  body.move=false;
}
