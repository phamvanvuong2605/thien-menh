import {SIZE,bridge,project,streamBank,waterAt} from './layout.js';
import {cinematic,ready} from './artwork.js';

const materialNames=['vista','moss','stone','water','cliff'];
const X=-1344,Y=-360,W=2688,H=1690;
let baked,bakedSources=-1;
function polygon(ctx,points){
  ctx.beginPath();
  points.forEach(([x,y],i)=>{
    const p=project(x,y);
    if(i)ctx.lineTo(p.x,p.y);else ctx.moveTo(p.x,p.y);
  });
  ctx.closePath();
}
function texture(ctx,img,size,color){
  ctx.fillStyle=color;
  ctx.fillRect(X,Y,W,H);
  if(!ready(img))return;
  // Mirror alternating samples so adjacent texture edges share the same pixels.
  for(let y=Math.floor(Y/size);y*size<Y+H;y++)for(let x=Math.floor(X/size);x*size<X+W;x++){
    ctx.save();
    ctx.translate((x+Math.abs(x%2))*size,(y+Math.abs(y%2))*size);
    ctx.scale(x%2?-1:1,y%2?-1:1);
    ctx.drawImage(img,0,0,size+.6,size+.6);
    ctx.restore();
  }
}
const groundEdge=[
  [-2,3],[1,-1],[8,-2],[13,-.8],[18,-2],[23,1],[26,5],[24.5,10],
  [25,15],[23.4,22],[19,25],[13,24],[9,25.3],[4,23.8],[-.7,23.4],
  [-3,19],[-2,14],[-3.8,9]
];
const riverShape=[
  ...streamBank.map(([y,x])=>[x,y]),
  ...streamBank.toReversed().map(([y,,x])=>[x,y])
];
const paths=[
  {width:103,points:[[12.8,24.5],[12.3,22.2],[11.9,20.9],[12,18.6],[11.6,16.8],[11.1,14.6],[11.5,12],[11.2,10],[11.4,8.4],[10.9,7.1]]},
  {width:77,points:[[3.65,bridge.y],[5,14.5],[6.7,14.2],[8.7,13.3],[11.5,12],[13.6,12.2],[15.8,11.6],[17,11.75]]},
  {width:58,points:[[8.8,9.8],[9.65,9.65],[10.8,10.5],[11.5,12]]},
  {width:66,points:[[11.3,10.5],[12.7,10],[14.7,9],[15.2,7.8]]},
  {width:69,points:[[12,17.6],[13.1,16.8],[14.5,16.9],[16.1,16.35],[17,16.25]]},
  {width:43,points:[[4.2,14.4],[4.65,12.9],[5.9,11.4],[7.6,10.2],[8.8,9.8]]}
];
function roadLine(ctx,points){
  const p=points.map(([x,y])=>project(x,y));
  ctx.beginPath();
  ctx.moveTo(p[0].x,p[0].y);
  for(let i=1;i<p.length-1;i++)ctx.quadraticCurveTo(p[i].x,p[i].y,(p[i].x+p[i+1].x)/2,(p[i].y+p[i+1].y)/2);
  const last=p.at(-1);
  ctx.lineTo(last.x,last.y);
}
function revealRoads(ctx,stone) {
  const start=project(11.45,11.6);
  function strokes(mult){
    ctx.lineCap='round';ctx.lineJoin='round';
    for(const path of paths) {roadLine(ctx,path.points);ctx.lineWidth=path.width*mult;ctx.stroke();}
    ctx.beginPath();ctx.ellipse(start.x,start.y,133*mult,73*mult,-.06,0,Math.PI*2);ctx.fill();
  }
  ctx.save();
  ctx.strokeStyle='#39382a91';ctx.fillStyle='#39382a91';
  strokes(1.095);ctx.restore();
  const mask=document.createElement('canvas');
  mask.width=W;mask.height=H;
  const m=mask.getContext('2d');
  m.translate(-X,-Y);texture(m,stone,195,'#a08c6a');
  m.globalCompositeOperation='destination-in';
  // All path shapes form one opaque mask, avoiding dark seams where roads cross.
  const shape=document.createElement('canvas');
  shape.width=W;shape.height=H;
  const s=shape.getContext('2d');
  s.translate(-X,-Y);s.fillStyle='#000';s.strokeStyle='#000';
  for(const path of paths){
    roadLine(s,path.points);s.lineCap='round';s.lineJoin='round';s.lineWidth=path.width;s.stroke();
  }
  s.beginPath();s.ellipse(start.x,start.y,133,73,-.06,0,Math.PI*2);s.fill();
  m.setTransform(1,0,0,1,0,0);m.drawImage(shape,0,0);
  ctx.drawImage(mask,X,Y);
}
export function terrain() {
  const layers=materialNames.map(cinematic);
  const flags=layers.reduce((n,img,i)=>n+(ready(img)?1<<i:0),0);
  if(baked&&flags===bakedSources)return baked;
  bakedSources=flags;
  const [vista,moss,stone,water,cliff]=layers;
  baked||=document.createElement('canvas');
  baked.width=W;baked.height=H;
  const ctx=baked.getContext('2d');
  ctx.translate(-X,-Y);
  ctx.fillStyle='#233833';ctx.fillRect(X,Y,W,H);
  if(ready(vista))ctx.drawImage(vista,X,Y,W,H);

  const land=document.createElement('canvas');
  land.width=W;land.height=H;
  const g=land.getContext('2d');
  g.translate(-X,-Y);
  g.save();texture(g,moss,440,'#536347');
  const sun=g.createLinearGradient(-530,100,650,900);
  sun.addColorStop(0,'#e9c28031');sun.addColorStop(.52,'#00000000');sun.addColorStop(1,'#0d2e36a6');
  g.fillStyle=sun;g.fillRect(X,Y,W,H);g.restore();

  // The same surveyed banks define the drawn water and the collision map.
  g.save();polygon(g,riverShape);g.lineWidth=24;g.strokeStyle='#66674798';g.stroke();
  g.lineWidth=9;g.strokeStyle='#343c31bc';g.stroke();g.clip();
  texture(g,water,435,'#28545b');
  const current=g.createLinearGradient(-820,250,-370,570);
  current.addColorStop(0,'#1b384b65');current.addColorStop(.46,'#8fdac025');current.addColorStop(1,'#0a343e55');
  g.fillStyle=current;g.fillRect(X,Y,W,H);g.restore();
  g.save();
  polygon(g,[[1.05,7.8],[2.4,7.08],[4.5,7.1],[4.93,8.4],[4.1,9.3],[3.45,8.15],[1.3,8.86]]);
  g.clip();texture(g,cliff,550,'#65634f');g.restore();
  revealRoads(g,stone);

  if(ready(vista)){
    const softEdge=document.createElement('canvas');
    softEdge.width=W;softEdge.height=H;
    const mask=softEdge.getContext('2d');
    mask.translate(-X,-Y);
    mask.filter='blur(44px)';
    polygon(mask,groundEdge);mask.fill();
    g.globalCompositeOperation='destination-in';g.setTransform(1,0,0,1,0,0);
    g.drawImage(softEdge,0,0);
    const edge=g.createRadialGradient(W*.5,H*.52,420,W*.5,H*.52,1010);
    edge.addColorStop(0,'#fff');edge.addColorStop(.63,'#fffffff9');edge.addColorStop(1,'#ffffff00');
    g.fillStyle=edge;g.fillRect(0,0,W,H);
    const distance=g.createLinearGradient(0,-Y-85,0,-Y+246);
    distance.addColorStop(0,'#ffffff00');distance.addColorStop(1,'#ffffff');
    g.fillStyle=distance;g.fillRect(0,0,W,H);
  }
  ctx.drawImage(land,X,Y);
  return baked;
}
export function drawTerrain(ctx){
  ctx.drawImage(terrain(),X,Y);
}
export function mapTerrain(ctx){
  // Crop the playable village from the larger environment plate.
  const ground=terrain();
  const w=SIZE*86,h=SIZE*46;
  ctx.drawImage(ground,-X-w/2,-Y,w,h,-w/2,0,w,h);
}
export function waterDetail(ctx,time) {
  for(let y=8;y<20;y+=.44)for(let x=1.8;x<4;x+=.55){
    if(!waterAt(x,y))continue;
    const p=project(x,y);
    const wave=Math.sin(time*1.5+y*.6+x*2);
    ctx.strokeStyle='rgba(178,227,211,'+(.11+.16*wave*wave)+')';ctx.lineWidth=.8;
    ctx.beginPath();ctx.moveTo(p.x-8,p.y);ctx.quadraticCurveTo(p.x,p.y+2+wave,p.x+8,p.y-1);ctx.stroke();
  }
  const p=project(2.69,8.2);
  for(let i=0;i<7;i++){
    const n=(time*.68+i*.146)%1;
    ctx.strokeStyle='rgba(220,248,233,'+(.32*(1-n))+')';ctx.lineWidth=.8;
    ctx.beginPath();ctx.ellipse(p.x,p.y+n*12,6+n*14,3+n*4,0,0,Math.PI*2);ctx.stroke();
  }
}
export function drawBridge(ctx){
  const p=project(bridge.x,bridge.y);
  const img=cinematic('bridge');
  if(ready(img)){
    const w=168,h=w*img.naturalHeight/img.naturalWidth;
    ctx.drawImage(img,p.x-w/2,p.y-h*.64,w,h);
  }else{
    ctx.strokeStyle='#ae9d7d';ctx.lineWidth=27;
    roadLine(ctx,[[1.1,bridge.y],[2.7,bridge.y],[4.4,bridge.y]]);
    ctx.stroke();
  }
}
