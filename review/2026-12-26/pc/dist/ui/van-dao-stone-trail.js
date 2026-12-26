// Small non-colliding story prop on the existing 1280×824 lối dạo.
export function paintStoneTrace(ctx,spot,{animated},clock){
 const q=spot.drawing;
 ctx.save();
 ctx.translate(14,1);
 ctx.fillStyle='#121e1a77';ctx.beginPath();ctx.ellipse(1,3,13,3.8,0,0,2*Math.PI);ctx.fill();
 if(q.phase!=='near'){
  ctx.strokeStyle='#c5e4cfba';ctx.lineWidth=.8;
  for(let i=0;i<3;i++){
   const v=animated?Math.sin(clock*1.5+i*1.7)*2:0;
   ctx.beginPath();ctx.moveTo(-19,-3-4*i);ctx.quadraticCurveTo(-3,-6-i*3+v,4,-2-i*2);ctx.stroke();
  }
 }
 ctx.strokeStyle='#453721';ctx.fillStyle='#78614b';ctx.lineWidth=1;
 ctx.beginPath();ctx.moveTo(-3,1);ctx.lineTo(-3,-31);ctx.lineTo(1,-31);ctx.lineTo(1,1);ctx.closePath();ctx.fill();ctx.stroke();
 ctx.beginPath();ctx.moveTo(-13,-25);ctx.lineTo(9,-31);ctx.lineTo(13,-20);ctx.lineTo(-10,-14);ctx.closePath();ctx.fillStyle='#a08252';ctx.strokeStyle='#4b3a2b';ctx.fill();ctx.stroke();
 ctx.strokeStyle='#e8cc83';ctx.beginPath();ctx.arc(-6,-21,1.9,0,Math.PI*2);ctx.stroke();
 if(q.sign==='tested'){ctx.fillStyle='#f1c66f';ctx.fillRect(-2,-23,3,2);}
 if(q.phase==='tail'||q.phase==='quiet'){
  ctx.lineWidth=1.3;ctx.strokeStyle=q.plan==='wood'?'#bf8e60':'#f1cc9e';
  ctx.beginPath();ctx.moveTo(3,-25);ctx.lineTo(5,-21);ctx.moveTo(7,-26);ctx.lineTo(8,-22);ctx.stroke();
 }
 ctx.restore();
}
