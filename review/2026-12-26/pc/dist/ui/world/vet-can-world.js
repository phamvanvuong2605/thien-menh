// Add to village layers, sorted at feet Y with ordinary scenery.
// Link this witness from actual forge interaction. No independent click
// routing, collision, reward animation, or second market NPC is created.
export const vetCanApprenticeSpot=Object.freeze({x:14.65,y:12.05});
export const vetCanBench=Object.freeze({x:15.52,y:12.24});
export const vetCanLoanStand=Object.freeze({x:11.68,y:9.56});
const oval=(c,x,y,rx,ry,color)=>{c.beginPath();c.ellipse(x,y,rx,ry,0,0,Math.PI*2);c.fillStyle=color;c.fill()};
const line=(c,pts,stroke,width=1)=>{c.beginPath();c.moveTo(...pts[0]);for(const p of pts.slice(1))c.lineTo(...p);c.lineWidth=width;c.lineJoin='round';c.lineCap='round';c.strokeStyle=stroke;c.stroke()};
function shape(ctx,pts,fill,border){
 ctx.beginPath();ctx.moveTo(...pts[0]);for(const p of pts.slice(1))ctx.lineTo(...p);ctx.closePath();ctx.fillStyle=fill;ctx.fill();
 if(border){ctx.strokeStyle=border;ctx.lineWidth=.75;ctx.stroke();}
}
function barrel(c,r,night){
 const wood=c.createLinearGradient(-15,-8,15,-8);wood.addColorStop(0,night?'#5f513d':'#ac8053');wood.addColorStop(.48,night?'#8e7459':'#c6a16c');wood.addColorStop(1,'#59412b');
 oval(c,0,3,16,5,'#18221966');
 shape(c,[[-14,-19],[14,-19],[11,-1],[7,2],[-10,1]],wood,'#634a34');
 oval(c,0,-18,14,4,'#b39866');oval(c,0,-18,12.2,3.1,r.full?'#8ea4a0':'#4d3c2d');
 for(const x of [-7,-1,6])line(c,[[x,-14],[x*.79,-1]],'#493e2c75',.65);
 line(c,[[-12,-12],[0,-10],[12,-13]],'#65584e',1.5);
 line(c,[[-11,-5],[0,-3],[11,-5]],'#61554c',1.3);
 c.beginPath();c.moveTo(-11,-17);c.bezierCurveTo(-17,-43,14,-44,11,-18);c.lineWidth=2.3;c.strokeStyle='#493f32';c.stroke();
 c.beginPath();c.moveTo(-11,-19);c.bezierCurveTo(-15,-41,12,-43,10,-19);c.lineWidth=1.1;c.strokeStyle='#b09c86';c.stroke();
 if(r.rim==='mended')line(c,[[-5,-34],[0,-36],[6,-34]],'#d1a467',2.6);
 else if(r.rim!=='loan')line(c,[[-5,-35],[-1,-34],[2,-36]],'#e8dcb9',1.3);
}
export function vetCanWorldLayers(ctx,{scene,project,light}){
 const r=scene?.props;if(!r)return [];
 const where=f=>project(f.x,f.y), step=where(vetCanApprenticeSpot),bench=where(vetCanBench),night=light==='night';
 const layers=[];
 function add(p,draw){layers.push({p,depth:p.y,draw})}
 if(r.barrel==='step'||r.barrel==='bench')add(r.barrel==='step'?step:bench,()=>barrel(ctx,r,night));
 if(r.waterOnStep||r.emptyHook)add(step,()=>{
   if(r.waterOnStep){
    oval(ctx,1,1,19,4.5,'#304c4a78');oval(ctx,12,2,8,2.8,'#72969360');
    line(ctx,[[3,0],[7,0],[13,1]],'#afbb9a65',.8);
   }
   if(r.emptyHook)line(ctx,[[1,-2],[6,-6],[10,-3],[7,1],[11,3]],'#988267',1.7);
 });
 if(r.towel||r.fullSlip)add(bench,()=>{
   if(r.towel){
    shape(ctx,[[16,-3],[26,-7],[34,-6],[34,-1],[22,0]],night?'#b5a18d':'#e2d4b7','#8c6f59');
    line(ctx,[[20,-3],[25,-5],[28,-4]],'#8b5845',1.2);
   }
   if(r.fullSlip){
    // Folded workshop note on the same bench, large enough to be read as a
    // piece of paper at the ordinary game camera, without a quest glow.
    shape(ctx,[[1,-6],[11,-12],[20,-7],[11,3]],night?'#bdab86':'#e2cda5','#755c44');
    line(ctx,[[5,-6],[10,-9],[14,-7]],'#846446',1.1);
    line(ctx,[[7,-3],[11,-5],[15,-4]],'#846446',.9);
   }
 });
 if(r.loanAtHall)add(where(vetCanLoanStand),()=>{
  ctx.save();ctx.scale(.75,.75);barrel(ctx,{full:false,rim:'loan'},night);
  if(r.loanReserved)line(ctx,[[-2,-31],[3,-31],[1,-25],[6,-23]],'#a94836',2);
  ctx.restore();
 });
 return layers;
}
