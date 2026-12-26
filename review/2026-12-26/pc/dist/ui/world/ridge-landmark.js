// The post is ordinary scenery, never a quest pin. Coordinates are on existing
// walkable ground, separated from the gate's map interaction.
export const ridgePost={id:'hoi-nguyen-ridge',name:'Cọc gỗ bên cổng',panel:'ridge',x:10.39,y:20.24};
export function drawRidgePost(ctx,time,phase,wind,reduced=false){
  ctx.save();
  ctx.fillStyle='rgba(22,29,23,.32)';ctx.beginPath();ctx.ellipse(3,2,12,4.4,.13,0,Math.PI*2);ctx.fill();
  const timber=ctx.createLinearGradient(-5,0,5,0);
  timber.addColorStop(0,'#5b5040');timber.addColorStop(.36,'#77715a');timber.addColorStop(1,'#3e392d');
  ctx.fillStyle=timber;ctx.beginPath();ctx.moveTo(-4.9,0);ctx.lineTo(-5.6,-36);ctx.lineTo(-2.3,-40);ctx.lineTo(4.4,-37);ctx.lineTo(4.1,0);ctx.closePath();ctx.fill();
  ctx.strokeStyle='#423e30';ctx.lineWidth=.75;
  for(const x of [-3.1,-1.4,1.2,3]){ctx.beginPath();ctx.moveTo(x,-33+(x+3)*.4);ctx.lineTo(x+.3,-6);ctx.stroke();}
  ctx.strokeStyle='#b9ae91';ctx.globalAlpha=.81;ctx.lineWidth=1.15;for(let i=0;i<3;i++){
    let y=-25+i*4.1;ctx.beginPath();ctx.moveTo(-3.8,y+.6);ctx.lineTo(2.9,y-.5);ctx.stroke();
  }
  ctx.globalAlpha=1;
  // A faded ribbon gives the viewer a wind direction in the actual village.
  const lean=reduced?4.5:Math.sin(time*1.7)*1.1+4+wind*4.2;
  ctx.strokeStyle='#62543a';ctx.lineWidth=1.5;ctx.beginPath();ctx.moveTo(-4.5,-30);ctx.lineTo(4.4,-29);ctx.stroke();
  ctx.beginPath();ctx.moveTo(4,-29);ctx.bezierCurveTo(8,-27,5+lean,-22,7+lean,-19);
  ctx.strokeStyle=phase==='night'?'#7c5e44':'#97745a';ctx.lineWidth=2.5;ctx.stroke();
  ctx.restore();
}
