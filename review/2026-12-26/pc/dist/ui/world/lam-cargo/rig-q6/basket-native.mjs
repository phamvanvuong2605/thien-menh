function dot(ctx,x,y,w,h,fill){
  ctx.beginPath();ctx.ellipse(x,y,w,h,0,0,Math.PI*2);ctx.fillStyle=fill;ctx.fill();
}
function stroke(ctx,color,width,...points){
  ctx.strokeStyle=color;ctx.lineWidth=width;ctx.beginPath();ctx.moveTo(...points[0]);
  for(const p of points.slice(1))ctx.lineTo(...p);ctx.stroke();
}
export function basket(ctx,empty,night,attachedTag=false,qty=empty?0:12,grounded=true){
  if(grounded)dot(ctx,1,0,16,4,'#13181073');
  const b=ctx.createLinearGradient(-15,0,15,0);
  b.addColorStop(0,'#613b21');b.addColorStop(.28,night?'#b78f5b':'#ffca7b');
  b.addColorStop(.64,night?'#715235':'#b68040');b.addColorStop(1,'#543626');
  ctx.fillStyle=b;ctx.beginPath();ctx.moveTo(-14,-16);ctx.lineTo(-12,-3);
  ctx.quadraticCurveTo(0,3,12,-3);ctx.lineTo(14,-16);ctx.fill();
  for(let i=-11;i<=11;i+=2)stroke(ctx,'#4935219c',.7,[i*1.13,-15],[i,-2]);
  for(let i=-13;i<=-5;i+=2.3)stroke(ctx,'#ffc88379',.8,[-12,i],[0,i+2],[12,i]);
  dot(ctx,0,-16,14.5,4,night?'#a57e4b':'#e4b46b');dot(ctx,0,-16,13,3.1,'#412d21');
  if(!empty)for(let i=0;i<Math.round(29*Math.max(0,Math.min(12,qty))/12);i++){
    const r=Math.sqrt(i),a=i*2.4;
    dot(ctx,Math.sin(a)*r*2,-17+r*Math.cos(a)*.6,1.55,.95,i%3?'#be8e47':'#f3d18d');
  }
  stroke(ctx,'#731c11',3.3,[-13,-12],[-2,-10],[7,-10],[13,-12]);
  stroke(ctx,'#e95839',1.8,[-13,-13],[-2,-11],[6,-11],[13,-13]);
  stroke(ctx,'#c43922',2.3,[3,0],[4,-11],[9,-3],[4,-11],[1,-13],[1,-10],[5,-11],[8,-14],[9,-11],[5,-11]);
  if(attachedTag)drawJoinedBasketTag(ctx,night);
}
export function paintRecipientBasket(ctx,qty,night){basket(ctx,qty===0,night,false,qty);}
