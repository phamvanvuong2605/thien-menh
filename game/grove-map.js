export const groveSize={width:1280,height:824};
export const groveStart={x:648,y:595};
export const groveTrees=[
  {id:'west-bamboo',art:'bamboo',x:312,y:431,r:29,w:188},
  {id:'east-bamboo',art:'bamboo',x:1001,y:494,r:29,w:192},
  {id:'pine',art:'pine',x:1014,y:397,r:38,w:220},
  {id:'left-stone',art:'rock',x:356,y:512,r:34,w:102},
  {id:'back-rock',art:'rock',x:672,y:236,r:37,w:104},
  {id:'right-stone',art:'rock',x:930,y:567,r:32,w:111},
  {id:'entry-bamboo',art:'bamboo',x:871,y:674,r:22,w:147}
];
const boundary=[
  [326,335],[420,230],[694,198],[955,254],[1030,398],[980,576],[850,636],
  [730,645],[715,745],[567,745],[553,646],[390,619],[305,520]
];
export const metric=(a,b)=>Math.hypot(a.x-b.x,(a.y-b.y)/.72);
export function vector(x,y){
  const magnitude=Math.hypot(x,y);
  return magnitude>0.00001?{x:x/magnitude,y:y/magnitude}:{x:0,y:0};
}
export const direction=(from,to)=>vector(to.x-from.x,(to.y-from.y)/.72);
function inside(x,y){
  let yes=false;
  for(let index=0,previous=boundary.length-1;index<boundary.length;previous=index++){
    const [ax,ay]=boundary[index],[bx,by]=boundary[previous];
    if((ay>y)!==(by>y)&&x<(bx-ax)*(y-ay)/(by-ay)+ax)yes=!yes;
  }
  return yes;
}
export function walkableGrove(point,r=13){
  return [[0,0],[r,0],[-r,0],[0,r*.72],[0,-r*.72]].every(([dx,dy])=>inside(point.x+dx,point.y+dy))&&
    groveTrees.every(tree=>metric(point,tree)>tree.r+r);
}
export function stepGrove(point,heading,distance,r=13,solid=[]){
  if(!heading.x&&!heading.y)return point;
  const next={...point};
  const count=Math.max(1,Math.ceil(distance/6));
  const pass=candidate=>walkableGrove(candidate,r)&&solid.every(body=>metric(body,candidate)>body.radius+r||metric(body,candidate)>metric(body,next));
  for(let i=0;i<count;i++){
    const x={x:next.x+heading.x*distance/count,y:next.y};
    if(pass(x))next.x=x.x;
    const y={x:next.x,y:next.y+heading.y*distance/count*.72};
    if(pass(y))next.y=y.y;
  }
  return next;
}

// Ground-space sampling shares the collision scale used by walking and dashing.
export function clearGroveLine(from,to,r=3){
  const count=Math.max(1,Math.ceil(metric(from,to)/5));
  for(let i=1;i<=count;i++){
    if(!walkableGrove({x:from.x+(to.x-from.x)*i/count,y:from.y+(to.y-from.y)*i/count},r))return false;
  }
  return true;
}
