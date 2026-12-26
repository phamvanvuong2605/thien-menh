// Same S7d board, paper, and public geometry; no low-detail/posted-only swap.

export const paper=Object.freeze([[-14,-35],[15,-36],[18,-14],[-16,-12]].map(Object.freeze));
export const routeStroke=1.30;
export const glyphStroke=.64;
export const edgeMargin=1;
const eps=1e-8;
const centre={x:430,y:583};
const dot=(a,b)=>a.x*b.x+a.y*b.y;
const pair=([x,y])=>({x,y});
const corners=paper.map(pair);
const edges=corners.map((a,i)=>{
 const b=corners[(i+1)%corners.length],d=Math.hypot(b.x-a.x,b.y-a.y);
 const n={x:(a.y-b.y)/d,y:(b.x-a.x)/d};
 return {n,constant:dot(n,a)};
});
export const clearance=p=>Math.min(...edges.map(({n,constant})=>dot(n,p)-constant));

const delta=p=>({x:p.x-centre.x,y:p.y-centre.y});
function feasibleTranslation(s,required){
 // Clip a box in translation space against every paper-side half plane.
 let ps=[{x:-256,y:-256},{x:256,y:-256},{x:256,y:256},{x:-256,y:256}];
 for(const {n,constant} of edges){
  const k=constant+Math.max(...required.map(p=>p.margin-s*dot(n,p.p)));
  const sd=p=>dot(n,p)-k;
  const next=[];
  for(let i=0;i<ps.length;i++){
   const a=ps[i],b=ps[(i+1)%ps.length],fa=sd(a),fb=sd(b);
   if(fa>=-eps)next.push(a);
   if((fa>=-eps)!==(fb>=-eps)){
    const t=fa/(fa-fb);
    next.push({x:a.x+t*(b.x-a.x),y:a.y+t*(b.y-a.y)});
   }
  }
  ps=next;
  if(!ps.length)break;
 }
 return ps;
}
export function fitBoard(waySketch){
 const markers=Object.freeze([
  {id:'bank',source:waySketch.start,shape:'ring',extent:1.62},
  {id:'bridge',source:waySketch.bridge,shape:'bars',extent:2.44},
  {id:'fork',source:waySketch.turn,shape:'diamond',extent:1.94},
  {id:'gate',source:waySketch.finish,shape:'arch',extent:2.54},
 ]);
 const required=[
  ...waySketch.route.map(p=>({p:delta(p),margin:edgeMargin+routeStroke/2})),
  ...markers.map(m=>({p:delta(m.source),margin:edgeMargin+m.extent})),
 ];

 let lo=0,hi=1;
 for(let i=0;i<48;i++){
  const s=(lo+hi)/2;
  if(feasibleTranslation(s,required).length)lo=s;else hi=s;
 }
 const scale=lo*.985,polygon=feasibleTranslation(scale,required);
 const c=polygon.reduce((a,p)=>({x:a.x+p.x/polygon.length,y:a.y+p.y/polygon.length}),{x:0,y:0});
 const map=p=>({x:c.x+scale*(p.x-centre.x),y:c.y+scale*(p.y-centre.y)});
 return {scale,centre:c,map,route:waySketch.route.map(map),water:waySketch.water.map(v=>map(pair(v))),
  glyphs:markers.map(({source,...meta})=>({...meta,p:map(source)}))};
}
const trace=(ctx,ps,closed=false)=>{
 ctx.beginPath();ctx.moveTo(ps[0].x,ps[0].y);
 for(const q of ps.slice(1))ctx.lineTo(q.x,q.y);
 if(closed)ctx.closePath();
};
const glyphs={
 ring:{circle:1.22},
 // Bridge crossbars run across the route; not an arrow or a destination.
 bars:{fill:[[-1.23,-1.53],[1.23,-1.53],[1.23,1.53],[-1.23,1.53]],
  ink:[[[-.89,-1.65],[-.89,1.65]],[[.89,-1.65],[.89,1.65]]]},
 diamond:{fill:[[0,-1.58],[1.58,0],[0,1.58],[-1.58,0]],
  ink:[[[0,-1.58],[1.58,0],[0,1.58],[-1.58,0],[0,-1.58]]]},
 arch:{fill:[[-1.65,1.39],[-1.65,-1.42],[1.65,-1.42],[1.65,1.39]],
  ink:[[[-1.65,1.39],[-1.65,-1.42],[1.65,-1.42],[1.65,1.39]]]},
};
const points=p=>p.map(pair);
// Paint on the same local coordinates before worldBoard applies its existing
// carried tilt or placed position. Does not change the board, paper, or mask.
export function drawWayboardInk(ctx,art,{night=false}={}){
 ctx.save();trace(ctx,corners,true);ctx.clip();
 const colors=night?{water:'#76918a',halo:'#d7bb8d',dark:'#3e2b24',fill:'#ecd0a0'}:
  {water:'#819d92',halo:'#e6cea4',dark:'#433022',fill:'#f6e2b5'};
 ctx.fillStyle=colors.water;trace(ctx,art.water,true);ctx.fill();
 ctx.lineJoin='round';ctx.lineCap='round';
 for(const [line,color] of [[routeStroke,colors.halo],[.82,colors.dark]]){
  ctx.strokeStyle=color;ctx.lineWidth=line;trace(ctx,art.route);ctx.stroke();
 }
 for(const g of art.glyphs){
  const spec=glyphs[g.shape];ctx.save();ctx.translate(g.p.x,g.p.y);
  ctx.fillStyle=colors.fill;ctx.strokeStyle=colors.dark;ctx.lineWidth=glyphStroke;
  if(spec.circle){ctx.beginPath();ctx.arc(0,0,spec.circle,0,Math.PI*2);ctx.fill();ctx.stroke();}
  else{
   trace(ctx,points(spec.fill),true);ctx.fill();
   for(const seg of spec.ink){trace(ctx,points(seg));ctx.stroke();}
  }
  ctx.restore();
 }
 ctx.restore();
}
const csv=ps=>ps.map(p=>p.x.toFixed(3)+','+p.y.toFixed(3)).join(' ');
export function sampleSvg(art,multiplier){
 const marks=art.glyphs.map(g=>{
  const spec=glyphs[g.shape];
  return '<g transform="translate('+g.p.x.toFixed(3)+' '+g.p.y.toFixed(3)+')" stroke-linecap="round" stroke-linejoin="round">'+
   (spec.circle?'<circle r="'+spec.circle+'" fill="#f6e2b5" stroke="#433022" stroke-width="'+glyphStroke+'"/>':
    '<polygon points="'+csv(points(spec.fill))+'" fill="#f6e2b5"/>'+
    spec.ink.map(seg=>'<polyline points="'+csv(points(seg))+'" fill="none" stroke="#433022" stroke-width="'+glyphStroke+'"/>').join(''))+'</g>';
 }).join('');
 const poly=csv(corners);
 return '<svg viewBox="-23 -44 50 46" width="'+Math.round(50*multiplier)+'" height="'+Math.round(46*multiplier)+'" xmlns="http://www.w3.org/2000/svg">'+
  '<defs><clipPath id="same-paper"><polygon points="'+poly+'"/></clipPath></defs>'+
  '<path d="M-20 -39 L22 -41 L24 -10 L-21 -7Z" fill="#8c6c45" stroke="#372f26" stroke-width="1.5"/>'+
  '<polygon points="'+poly+'" fill="#e1cba0"/>'+
  '<g clip-path="url(#same-paper)"><polygon points="'+csv(art.water)+'" fill="#819d92"/>'+
  '<polyline points="'+csv(art.route)+'" stroke="#e6cea4" stroke-width="'+routeStroke+'" stroke-linecap="round" stroke-linejoin="round" fill="none"/>'+
  '<polyline points="'+csv(art.route)+'" stroke="#433022" stroke-width=".82" stroke-linecap="round" stroke-linejoin="round" fill="none"/>'+marks+'</g></svg>';
}
