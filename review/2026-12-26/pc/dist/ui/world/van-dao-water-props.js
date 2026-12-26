// Small physical signs, not glowing quest markers. Coordinates belong to
// the existing game canvas. Art does not decide game outcome.
const oval=(ctx,x,y,a,b,color)=>{ctx.beginPath();ctx.ellipse(x,y,a,b,0,0,2*Math.PI);ctx.fillStyle=color;ctx.fill();};
const line=(ctx,color,width,points)=>{ctx.beginPath();ctx.moveTo(...points[0]);for(const p of points.slice(1))ctx.lineTo(...p);ctx.strokeStyle=color;ctx.lineWidth=width;ctx.lineCap='round';ctx.stroke();};
function satchel(ctx,night=false){
  oval(ctx,0,1,16,4,'#10201978');
  const g=ctx.createLinearGradient(-12,-10,13,0);g.addColorStop(0,night?'#5e4934':'#ad8754');g.addColorStop(.4,night?'#9c7751':'#d5af7c');g.addColorStop(1,'#674931');
  ctx.beginPath();ctx.moveTo(-14,-8);ctx.quadraticCurveTo(-13,-17,-2,-16);ctx.quadraticCurveTo(6,-17,14,-10);ctx.quadraticCurveTo(17,-1,2,0);ctx.quadraticCurveTo(-11,0,-14,-8);ctx.fillStyle=g;ctx.fill();
  line(ctx,'#745630',1,[[-12,-8],[-3,-13],[8,-10],[13,-5]]);
  line(ctx,'#70442a',1,[[-9,-4],[-3,-9],[2,-14]]);
  line(ctx,'#a83724',2.3,[[-8,-13],[-2,-4],[3,-1],[8,-4],[1,-13],[-1,-14]]);
  line(ctx,'#df8461',1,[[-6,-13],[-1,-6],[5,-2]]);
  ctx.fillStyle='#cfb887';ctx.fillRect(6,-9,5,7);line(ctx,'#785c3a',.8,[[7,-7],[10,-4]]);
}
export function waterStoryLayers(ctx,{props,project,light}){
  if(!props)return [];
  const list=[];
  if(props.satchel){
    const [x,y]=props.satchel==='stall'?[7.79,15.07]:[11.42,9.25];
    const p=project(x,y);
    list.push({p,depth:p.y,draw:()=>satchel(ctx,light==='night')});
  }
  const papers=props.ledger?.papers??0;
  if(papers){
    // Book belongs to existing An station; add one or two rubbings beside it,
    // never a second An or an invented quest marker.
    const p=project(11.17,9.12);
    list.push({p,depth:p.y,draw:()=>{
      ctx.save();ctx.translate(-7,-2);
      oval(ctx,0,2,13,3,'#1c281d73');
      for(let i=0;i<papers;i++){ctx.save();ctx.translate(i*8,0);ctx.rotate(i?.15:-.18);
        ctx.fillStyle=light==='night'?'#a79068':'#d9c49a';ctx.fillRect(-9,-14,18,11);
        line(ctx,'#7b6547',.8,[[-6,-10],[1,-11],[6,-9]]);line(ctx,'#7b6547',.8,[[-5,-7],[4,-7]]);ctx.restore();}
      ctx.restore();
    }});
  }
  return list;
}
const shape=(ctx,points,fill,outline)=>{ctx.beginPath();ctx.moveTo(...points[0]);for(const p of points.slice(1))ctx.lineTo(...p);ctx.closePath();ctx.fillStyle=fill;ctx.fill();if(outline){ctx.strokeStyle=outline;ctx.lineWidth=1;ctx.stroke();}};
function bowl(ctx,x,y,water){
 ctx.save();ctx.translate(x,y);oval(ctx,0,1,12,3.5,'#13231c75');
 const g=ctx.createLinearGradient(-10,-5,12,1);g.addColorStop(0,'#815436');g.addColorStop(.5,'#bb8759');g.addColorStop(1,'#523c28');
 ctx.beginPath();ctx.moveTo(-11,-8);ctx.quadraticCurveTo(-7,3,0,3);ctx.quadraticCurveTo(7,3,11,-8);ctx.fillStyle=g;ctx.fill();
 oval(ctx,0,-8,11,3,'#dac18f');oval(ctx,0,-8,9,1.9,water?'#83bbae':'#49382b');ctx.restore();
}
export function drawWaterWitness(ctx,props={},near=false,clock=0,animated=true){
 // A low stone trough on the side of the west trail, at real world scale.
 oval(ctx,0,3,34,9,'#13271c88');
 shape(ctx,[[-32,-16],[-14,-25],[14,-23],[31,-12],[26,0],[-21,2]],'#626b56','#414d3d');
 shape(ctx,[[-30,-17],[-14,-23],[14,-21],[29,-12],[10,-10],[-15,-11]],'#858b70','#657058');
 shape(ctx,[[-18,-17],[-7,-20],[11,-18],[17,-14],[7,-12],[-13,-13]],'#314b40','#4c6349');
 line(ctx,'#aec0a4aa',1.1,[[-12,-17],[-1,-18],[9,-16]]);
 line(ctx,'#56634c',1,[[-22,-7],[-16,-3],[5,-4]]);
 for (const [x,y] of [[-27,-8],[18,-14],[20,-3],[-13,0]])oval(ctx,x,y,5,2,'#688354');
 if(props.wedge)shape(ctx,[[3,-15],[11,-17],[14,-13],[5,-11]],'#b18a58','#715636');
 if(props.bowl)bowl(ctx,18,6,props.plots===2);
 if(props.slat){shape(ctx,[[-2,5],[15,2],[16,8],[-1,11]],'#bb9a62','#69543b');line(ctx,'#854c30',1,[[5,5],[5,8],[9,5],[12,5]]);}
 if(props.load){ctx.save();ctx.translate(-15,11);bowl(ctx,-13,-2,false);bowl(ctx,13,-2,false);line(ctx,'#7c593e',2,[[-20,-9],[0,-11],[20,-9]]);ctx.restore();}
 // Two tiny seed patches, each with a different visible stage. No full-size
 // crop field appears on the established map; player looks closer via scene.
 for(let i=0;i<2;i++){const x=22+i*12,y=-18-i*3;oval(ctx,x,y,7,4,props.plots>i?'#54664b':'#827555');if(props.plots>i){line(ctx,'#a4bd76',1.1,[[x,y],[x,y-5],[x-3,y-7]]);line(ctx,'#a4bd76',1.1,[[x,y-3],[x+3,y-7]]);}}
 if(near){ctx.strokeStyle='#cbbd8b99';ctx.lineWidth=1.2;ctx.beginPath();ctx.ellipse(0,5,37,12,0,0,2*Math.PI);ctx.stroke();}
}
