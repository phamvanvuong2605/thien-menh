const outfits=[
  ['#648f75','#274e49','#e6c080','#272730'],
  ['#667c9f','#323b68','#c5c4e0','#2c2934'],
  ['#ae7554','#653f42','#ebc888','#2c2731'],
  ['#aa9a81','#635958','#dcbe87','#e8d8bd'],
  ['#9c806c','#643f47','#deb271','#312b2a'],
  ['#899f74','#426464','#efe2a8','#bab5a6']
];
function path(ctx,points,fill,edge='#233435') {
  ctx.beginPath();ctx.moveTo(...points[0]);
  for(const p of points.slice(1)) ctx.lineTo(...p);
  ctx.closePath();
  ctx.fillStyle=fill;ctx.fill();
  if(edge){ctx.strokeStyle=edge;ctx.lineWidth=1;ctx.stroke();}
}
function joint(ctx,points,fill,width) {
  ctx.beginPath();ctx.moveTo(...points[0]);
  for(const p of points.slice(1)) ctx.lineTo(...p);
  ctx.strokeStyle=fill;ctx.lineWidth=width;ctx.lineCap='round';ctx.lineJoin='round';ctx.stroke();
}
export function shadow(ctx,rx,ry,opacity=.42) {
  const glow=ctx.createRadialGradient(0,0,1,0,0,rx);
  glow.addColorStop(0,'rgba(12,25,22,'+opacity+')');
  glow.addColorStop(1,'rgba(12,25,22,0)');
  ctx.save();
  ctx.scale(1,ry/rx);ctx.fillStyle=glow;ctx.fillRect(-rx,-rx,rx*2,rx*2);
  ctx.restore();
}
// Each pose changes joint endpoints independently. The planted foot defines the projected origin.
export function figure(ctx,style,direction,phase,pose='idle') {
  const [cloth,dark,trim,hair]=outfits[style%outfits.length];
  const walking=pose==='walk', sit=pose==='meditate', reaching=pose==='talk';
  const swing=walking?Math.sin(phase)*10:0;
  const bob=sit?11:walking?-Math.abs(Math.cos(phase))*2:Math.sin(phase)*.62;
  const back=direction.y<-.38;
  const face=direction.x<-.12?-1:1;
  ctx.save();
  ctx.scale(face,1);
  shadow(ctx,sit?25:20,6,.62);
  // Feet, knees and upper body have their own pose.
  if(sit) {
    joint(ctx,[[-12,-5],[0,-9],[14,-4]],dark,10);
    joint(ctx,[[11,-4],[0,-3],[-10,-3]],cloth,5);
  } else for(const i of [-1,1]) {
    const step=i*swing, lift=walking?Math.max(0,-Math.cos(phase)*i)*6:0;
    joint(ctx,[[i*4,-29+bob],[i*4+step*.56,-15-lift*.45],[i*5+step,-3-lift]],i>0?dark:'#364249',7);
    joint(ctx,[[i*5+step,-2-lift],[i*5+step+3,-1-lift]],'#201f27',5);
  }
  ctx.translate(0,bob);
  if(style<3) {
    joint(ctx,[[-11,-39],[-19,-15]],'#272c31',4);
    joint(ctx,[[-12,-39],[-9,-46]],trim,2);
  }
  path(ctx,[[-9,-35],[8,-35],[13+swing*.16,sit?-14:-11],[3,-15],[-2,-11],[-13-swing*.16,sit?-13:-12]],dark);
  path(ctx,[[-9,-35],[0,-35],[-3,-15],[-12-swing*.16,sit?-14:-13]],cloth);
  path(ctx,[[-9,-49],[0,-53],[10,-48],[8,-30],[-8,-30]],cloth);
  if(!back) {
    joint(ctx,[[-5,-50],[3,-41],[7,-35]],trim,1.6);
    joint(ctx,[[6,-49],[0,-45]],'#e8d4b4',1.4);
  } else joint(ctx,[[0,-51],[-1,-32]],dark,1.5);
  joint(ctx,[[-8,-33],[8,-33]],dark,3);
  joint(ctx,[[3,-34],[7,-34]],trim,1.3);
  for(const i of [-1,1]) {
    const endX=i*(11+(sit?2:0))-i*swing*.37+(reaching&&i===1?6:0);
    const endY=sit?-26:reaching&&i===1?-43:-33+Math.abs(swing)*.14;
    joint(ctx,[[i*8,-47],[i*12-i*swing*.16,-40],[endX,endY]],i>0?cloth:dark,6);
    joint(ctx,[[endX,endY],[endX+1,endY+1]],'#d7b08d',3);
  }
  ctx.fillStyle=hair;
  ctx.beginPath();ctx.ellipse(-1,-60,7.7,8.8,.04,0,Math.PI*2);ctx.fill();
  if(!back){
    const skin=ctx.createLinearGradient(-6,-61,6,-55);
    skin.addColorStop(0,'#aa796c');skin.addColorStop(1,'#f0c7a0');
    ctx.fillStyle=skin;ctx.beginPath();ctx.ellipse(1,-58,5.9,6.3,-.08,0,Math.PI*2);ctx.fill();
    joint(ctx,[[3,-58],[4,-58]],'#45353a',1);
  }
  path(ctx,[[-8,-58],[-8,-65],[-1,-69],[6,-65],[7,-62],[0,-63],[-5,-58],[-5,-53]],hair,null);
  ctx.fillStyle=hair;ctx.beginPath();ctx.ellipse(-3,-68,4,3,-.45,0,Math.PI*2);ctx.fill();
  joint(ctx,[[-6,-66],[1,-66]],trim,1.2);
  if(style===5) {
    ctx.shadowColor='#ffbc5e';ctx.shadowBlur=9;ctx.fillStyle='#ffca79';ctx.fillRect(12,-33,5,8);
  }
  ctx.restore();
}
