import {SIZE,bridge,project} from './layout.js';
import {propImage} from './lighting.js';
import {drawRiverBed,riverPath} from './water.js';
import {cinematic,picture,ready} from './artwork.js';

const materialNames=['vista','moss-quilt','stone-quilt','water-quilt','cliff'];
const lotus=()=>picture('/assets/thien-uy/san-sen.webp');
export const terrainArt=()=>[...materialNames,'bridge'].map(cinematic).concat(lotus());
const X=-1344,Y=-360,W=2688,H=1690;
let baked,bakedSky,bakedLand,bakedSources=-1;
function polygon(ctx,points){
  ctx.beginPath();
  points.forEach(([x,y],i)=>{
    const p=project(x,y);
    if(i)ctx.lineTo(p.x,p.y);else ctx.moveTo(p.x,p.y);
  });
  ctx.closePath();
}
function texture(ctx,img,color){
  ctx.fillStyle=ready(img)?ctx.createPattern(img,'repeat'):color;
  ctx.fillRect(X,Y,W,H);
}
const groundEdge=[
  [-2,3],[1,-1],[8,-2],[13,-.8],[18,-2],[23,1],[26,5],[24.5,10],
  [25,15],[23.4,22],[19,25],[13,24],[9,25.3],[4,23.8],[-.7,23.4],
  [-3,19],[-2,14],[-3.8,9]
];
export const paths=[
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
function hash(n){
  const v=Math.sin(n*123.74+.31)*8152.43;
  return v-Math.floor(v);
}
// Follow the same midpoint Bézier segments used to stroke the road. Marking a
// separate polyline makes tufts float into the path at bends.
function pathEdges(points,width,mark){
  const p=points.map(([x,y])=>project(x,y));
  let from=p[0],index=0;
  for(let i=1;i<p.length;i++){
    const ctrl=p[i],next=p[i+1];
    const to=next?{x:(ctrl.x+next.x)/2,y:(ctrl.y+next.y)/2}:ctrl;
    const steps=Math.max(2,Math.ceil(Math.hypot(to.x-from.x,to.y-from.y)/3.2));
    for(let j=0;j<steps;j++){
      const t=j/steps,k=1-t;
      const x=k*k*from.x+2*k*t*ctrl.x+t*t*to.x;
      const y=k*k*from.y+2*k*t*ctrl.y+t*t*to.y;
      const dx=k*(ctrl.x-from.x)+t*(to.x-ctrl.x);
      const dy=k*(ctrl.y-from.y)+t*(to.y-ctrl.y);
      const d=Math.hypot(dx,dy)||1;
      for(const sign of [-1,1]){
        const r=(width/2+(hash(index+.4)-.5)*7)*sign;
        mark(x-dy/d*r,y+dx/d*r,index++);
      }
    }
    from=to;
  }
}
function revealRoads(ctx,stone) {
  const start=project(11.45,11.6);
  const locations=paths.flatMap(path=>path.points.map(([x,y])=>project(x,y)));
  // The full terrain plate includes distant scenery. Only allocate the road
  // material and alpha mask around the strokes (and the courtyard).
  const left=Math.floor(Math.min(start.x-133,...locations.map(p=>p.x-60))-5);
  const top=Math.floor(Math.min(start.y-73,...locations.map(p=>p.y-60))-5);
  const width=Math.ceil(Math.max(start.x+133,...locations.map(p=>p.x+60))-left+5);
  const height=Math.ceil(Math.max(start.y+73,...locations.map(p=>p.y+60))-top+5);
  const material=document.createElement('canvas');
  material.width=width;material.height=height;
  const m=material.getContext('2d');
  m.translate(-left,-top);texture(m,stone,'#9c9276');
  const shape=document.createElement('canvas');
  shape.width=width;shape.height=height;
  const s=shape.getContext('2d');
  s.translate(-left,-top);s.lineJoin='round';s.lineCap='round';
  // A narrow feather reveals real earth below loose and missing stones.
  s.filter='blur(2.6px)';
  for(const path of paths){
    roadLine(s,path.points);s.lineWidth=path.width;s.stroke();
  }
  s.beginPath();s.ellipse(start.x,start.y,133,73,-.06,0,Math.PI*2);s.fill();
  s.filter='none';
  s.globalCompositeOperation='destination-out';
  const edgeMarks=[];
  const nick=(x,y,i)=>{
    const clustered=.5+.5*Math.sin(x*.039+y*.025);
    const r=1.3+hash(i+.5)*5.5*clustered;
    s.fillStyle='rgba(0,0,0,'+(.28+.61*hash(i+.7))+')';
    s.beginPath();s.ellipse(x,y,r*1.38,r*.72,-.26,0,Math.PI*2);s.fill();
    if(hash(i+6.31)<.13*clustered)edgeMarks.push({x,y,r});
  };
  for(const path of paths)pathEdges(path.points,path.width,nick);
  for(let i=0;i<240;i++){
    const a=i/240*Math.PI*2,rad=hash(i+.3)*.043+.978;
    nick(start.x+Math.cos(a)*133*rad,start.y+Math.sin(a)*73*rad,i);
  }
  // Fractures have a little loam and thin, short blades in the shoulder.
  for(const {x,y,r} of edgeMarks){
    ctx.fillStyle='#534e3766';ctx.beginPath();ctx.ellipse(x,y,r*1.8,r*.63,-.23,0,Math.PI*2);ctx.fill();
  }
  m.globalCompositeOperation='destination-in';m.setTransform(1,0,0,1,0,0);m.drawImage(shape,0,0);
  ctx.drawImage(material,left,top);
  ctx.lineWidth=.86;ctx.strokeStyle='#7b845acf';
  for(const {x,y,r} of edgeMarks){
    ctx.beginPath();ctx.moveTo(x-r*.53,y-r*.47);ctx.lineTo(x,y);ctx.lineTo(x+r*.26,y-r*.68);ctx.stroke();
  }
  // Scuffed earth at the stair landing ties the separate step sprite to the lane.
  const foot=project(10.7,7.88);
  ctx.save();ctx.translate(foot.x,foot.y);ctx.scale(1,.29);
  const contact=ctx.createRadialGradient(0,0,2,0,0,48);
  contact.addColorStop(0,'#4a4d3b62');contact.addColorStop(1,'#66654800');
  ctx.fillStyle=contact;ctx.fillRect(-48,-48,96,96);ctx.restore();
}
export function terrain() {
  const layers=materialNames.map(cinematic).concat(lotus());
  const flags=layers.reduce((n,img,i)=>n+(ready(img)?1<<i:0),0);
  if(baked&&flags===bakedSources)return baked;
  bakedSources=flags;
  const [vista,moss,stone,water,cliff,plaza]=layers;
  baked||=document.createElement('canvas');
  baked.width=W;baked.height=H;
  const ctx=baked.getContext('2d');
  ctx.translate(-X,-Y);
  ctx.fillStyle='#233833';ctx.fillRect(X,Y,W,H);
  if(ready(vista))ctx.drawImage(vista,X,Y,W,H);
  bakedSky||=document.createElement('canvas');bakedSky.width=W;bakedSky.height=H;
  bakedSky.getContext('2d').drawImage(baked,0,0);

  const land=bakedLand||=document.createElement('canvas');
  land.width=W;land.height=H;
  const g=land.getContext('2d');
  g.translate(-X,-Y);
  g.save();texture(g,moss,'#596a4c');
  const sun=g.createLinearGradient(-530,100,650,900);
  sun.addColorStop(0,'#e9c28031');sun.addColorStop(.52,'#00000000');sun.addColorStop(1,'#1c444c53');
  g.fillStyle=sun;g.fillRect(X,Y,W,H);g.restore();

  // The same surveyed banks define the drawn water and the collision map.
  g.save();riverPath(g);g.lineJoin='round';
  g.lineWidth=17;g.strokeStyle='#707b5c5a';g.stroke();
  g.lineWidth=5;g.strokeStyle='#45594594';g.stroke();g.clip();
  texture(g,water,'#386871');
  const current=g.createLinearGradient(-820,250,-370,570);
  current.addColorStop(0,'#16384755');current.addColorStop(.46,'#80c3ae32');current.addColorStop(1,'#19565c42');
  g.fillStyle=current;g.fillRect(X,Y,W,H);g.restore();
  drawRiverBed(g);
  // The waterfall already includes its cliff. Restrict the supplemental
  // shale to a short, feathered ledge behind it.
  if(ready(cliff)){
    const p=project(2.55,7.7);
    const shelf=document.createElement('canvas');shelf.width=166;shelf.height=68;
    const c=shelf.getContext('2d');c.drawImage(cliff,0,0,166,68);
    c.globalCompositeOperation='destination-in';c.scale(1,68/166);
    const edge=c.createRadialGradient(83,83,15,83,83,82);
    edge.addColorStop(0,'#fff');edge.addColorStop(1,'#fff0');c.fillStyle=edge;c.fillRect(0,0,166,166);
    g.drawImage(shelf,p.x-83,p.y-43);
  }
  revealRoads(g,stone);
  if(ready(plaza)){const p=project(10.1,11.4),w=238,h=w*plaza.naturalHeight/plaza.naturalWidth;g.drawImage(plaza,p.x-w/2,p.y-h/2,w,h);}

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
    // Occlusion bevel on the distant northeast side, strictly outside the walkable map (y>=1).
    // Projected iso-y = ((py/SY)-(px/SX))/2. Feather only from y=-2 to y=-0.55, no path or prop moved.
    const nx=-1/(2*43),ny=1/(2*23),nn=nx*nx+ny*ny;
    const at=v=>[-X+nx*v/nn,-Y+ny*v/nn];
    const far=g.createLinearGradient(...at(-2),...at(-.55));
    far.addColorStop(0,'#fff');far.addColorStop(1,'#ffffff00');
    g.globalCompositeOperation='destination-out';g.fillStyle=far;g.fillRect(0,0,W,H);
    g.globalCompositeOperation='source-over';
  }
  ctx.drawImage(land,X,Y);
  return baked;
}
export function drawTerrain(ctx,betweenLayers){
  const ground=terrain();
  if(!betweenLayers){ctx.drawImage(ground,X,Y);return;}
  ctx.drawImage(bakedSky,X,Y);
  betweenLayers();
  ctx.drawImage(bakedLand,X,Y);
}
export function mapTerrain(ctx){
  // Crop the playable village from the larger environment plate.
  const ground=terrain();
  const w=SIZE*86,h=SIZE*46;
  ctx.drawImage(ground,-X-w/2,-Y,w,h,-w/2,0,w,h);
}
export function drawBridge(ctx,phase='day'){
  const p=project(bridge.x,bridge.y);
  const img=cinematic('bridge');
  if(ready(img)){
    const w=168,h=w*img.naturalHeight/img.naturalWidth;
    ctx.drawImage(propImage(img,phase),p.x-w/2,p.y-h*.64,w,h);
  }else{
    ctx.strokeStyle='#ae9d7d';ctx.lineWidth=27;
    roadLine(ctx,[[1.1,bridge.y],[2.7,bridge.y],[4.4,bridge.y]]);
    ctx.stroke();
  }
}
