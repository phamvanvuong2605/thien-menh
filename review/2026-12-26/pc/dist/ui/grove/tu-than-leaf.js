// Wind glints are placed on the same authored polyline that drives the feet.
// Never draw a straight compass ray through a river, actor or mountain.
import {walkableTrail} from '../../game/trail-movement.js';
import {metric} from '../../game/grove-map.js';

export function pointAhead(hero,path,travel){
  let from=hero;
  for(const to of path){
    const length=metric(from,to);
    if(length>travel){
      const mix=travel/length;
      const point={x:from.x+mix*(to.x-from.x),y:from.y+mix*(to.y-from.y),angle:Math.atan2(to.y-from.y,to.x-from.x)};
      // The route smoother samples every five pixels; omit a glint on
      // a shaved corner, just as the foot solver skirts it.
      return walkableTrail(point)?point:null;
    }
    travel-=length;
    from=to;
  }
  return null;
}
function leaf(ctx,x,y,angle,size,azure,alpha){
  ctx.save();ctx.translate(x,y);ctx.rotate(angle);ctx.scale(size,size);ctx.globalAlpha=alpha;
  const light=ctx.createRadialGradient(0,0,1,0,0,16);
  light.addColorStop(0,azure?'#b4f8f2bb':'#ffe4a4bb');
  light.addColorStop(1,azure?'#b4f8f200':'#ffe4a400');
  ctx.fillStyle=light;ctx.fillRect(-16,-16,32,32);
  ctx.beginPath();ctx.moveTo(-7,0);ctx.quadraticCurveTo(-3,-6,10,0);ctx.quadraticCurveTo(1,4,-7,0);
  ctx.fillStyle=azure?'#a1ead7':'#ffdb83';ctx.fill();
  ctx.strokeStyle=azure?'#193d3e':'#583f1b';ctx.lineWidth=.72;ctx.stroke();
  ctx.beginPath();ctx.moveTo(-9,0);ctx.quadraticCurveTo(0,-.6,8,0);ctx.strokeStyle='#fffcea';ctx.lineWidth=.92;ctx.stroke();
  ctx.restore();
}

export function gildedWind(ctx,camera,hero,path,guide,retreat,clock,animated){
  const t=animated?clock:0;
  ctx.save();ctx.translate(camera.left,camera.top);ctx.scale(camera.scale,camera.scale);
  if(guide){
    for(let i=0;i<6;i++){
      const z=31+((t*45+26*i)%156);
      const p=pointAhead(hero,path,z);
      if(!p)continue;
      const curve=Math.sin(t*4+z*.04);
      leaf(ctx,p.x+curve*5,p.y-11-Math.cos(t*3+z*.08)*4,p.angle+curve*.54,1.15-z*.002,
        guide.mode==='back',.25+.75*Math.sin((z-31)*Math.PI/156));
    }
  }
  if(retreat&&metric(retreat,hero)<215){
    const warmth=retreat.imprint,phase=Math.sin(t*2);
    const x=retreat.x+20,y=retreat.y-10;
    ctx.beginPath();ctx.ellipse(retreat.x,retreat.y+1,21+phase,6+phase*.7,0,0,Math.PI*2);
    ctx.strokeStyle=warmth?'#f8cc83ba':'#b8eee2a3';ctx.lineWidth=1;ctx.stroke();
    // A pronounced change only for confirmed time on the chosen task.
    // No streak, grade, quotas or reveal of a task name in the world.
    leaf(ctx,x,y-16-phase*2,-.65+phase*.12,1.18,!warmth,.98);
    if(warmth){
      leaf(ctx,x+9,y-22+phase,-1.22,.77,true,.78);
      leaf(ctx,x-1,y-8+phase*.75,.4,.68,true,.9);
    }
  }
  ctx.restore();
}
