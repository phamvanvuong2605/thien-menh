import {project,unproject,tileAt} from './layout.js';
import {distance,navigationFor,recoverPosition} from './movement.js';

// World-unit projection measured at the *feet* of the four pieces of the
// painting: (70,567) post, (114..340,521..476) table, rear wall and hearth.
// Radii exclude the ordinary traveller radius (.16), added by navigationFor.
// The anvil is already inside the original shop footprint; do not block it twice.
export const stationSolids=[
  {x:15.20,y:11.88,r:.15},
  {x:15.10,y:11.34,r:.25},
  {x:15.52,y:10.71,r:.67},
  {x:16.19,y:10.13,r:.72},
  {x:17.10,y:9.44,r:1.02},
];
// Keep the visitor outside Đào's working arc, even if a blocked floor
// click resolves to the grid cell under his feet. The resident owns that space.
export const workBay={x:15.73,y:11.80,r:.53};
export const villageNavigation=navigationFor([...stationSolids,workBay]);
const {walkable}=villageNavigation;
export function workshopArrival(saved,smith){
  const finite=saved&&Number.isFinite(saved.x)&&Number.isFinite(saved.y);
  const old=finite&&tileAt(saved.x,saved.y)==='ground'?saved:recoverPosition(saved);
  // Existing saves can be exactly on the post, inside the new furniture
  // or on the smith. Only in those cases, step out to the nearest open tile.
  if(distance(old,smith)<.69)return forgeClearance(smith,smith)||old;
  if(walkable(old))return old;
  for(let r=.05;r<=2.5;r+=.05)for(let i=0;i<32;i++){
    const a=i*Math.PI/16;
    const p={x:old.x+r*Math.cos(a),y:old.y+r*Math.sin(a)};
    if(walkable(p)&&distance(p,smith)>.4)return p;
  }
  return villageNavigation.recoverPosition(old);
}
// Canvas2D only: anchor the room to existing village geometry, not a second map.
// The contact clock is shared by the actor, illumination, sparks and Web Audio.
export const FORGE_CYCLE=3.4;
export function forgeBeat(seconds,working){
  const t=working?seconds%FORGE_CYCLE:0;
  return {workTime:t,strike:t/FORGE_CYCLE,hit:t>=1.68&&t<1.84};
}

// Keep the workshop sign away from the visitor's face without displacing the
// underlying input point in world space. Projection and picking call this together.
export function forgeSign(p,hero,zoom,cameraX=0,width=Infinity){
  const beside=Math.max(38,48/zoom);
  // Tuck the label in the clear timber, away from Đào's raised hand.
  const x=p.x+(hero.x>p.x+12&&hero.x<p.x+beside*2?-beside:beside);
  if(!Number.isFinite(width)||Math.abs(p.x-cameraX)*zoom>width/2+2)return {x,y:p.y-100};
  const edge=Math.max(0,width/2-42)/zoom;
  return {x:Math.max(cameraX-edge,Math.min(cameraX+edge,x)),y:p.y-100};
}

export function forgeBodyHit(point,p,zoom){
  return Math.abs(point.x-p.x)<Math.max(13,22/zoom)&&
    point.y<p.y-4&&point.y>p.y-86;
}

// A click on someone's feet is not an instruction to stand inside them.
// Find a patch of the apron; the normal router/keyboard still own all motion.
export function forgeClearance(p,smith){
  const q=project(p.x-smith.x,p.y-smith.y);
  if(Math.abs(q.x)>=46||Math.abs(q.y)>37)return null;
  const feet=project(smith.x,smith.y);
  const left=[[-66,-9],[-55,-4],[-49,-12],[-53,6]];
  for(const [dx,dy] of left){
    const spot=unproject(feet.x+dx,feet.y+dy);
    if(walkable(spot)&&distance(spot,smith)<1.2)return spot;
  }
  return null;
}

// Rather than making an entire roof or the ancestral tree transparent when
// someone walks behind it, lift only the foliage/eaves above their silhouette.
// The offscreen layer is allocated lazily; mask operations cannot erase terrain.
export function createVeil(){
  const layers=new Map();
  return (ctx,draw,centres,scale,slot='workshop',signature='')=>{
    const targets=centres.filter(p=>Math.abs(p.x)<176&&p.y<0&&p.y>-276);
    if(!targets.length){draw(ctx);return;}
    const density=scale>1.65?2:scale>1.1?1.5:1;
    // Reuse static masked props while the two actors stand still. The
    // workshop itself is live (lantern, chimney and flame) and never cached.
    let item=layers.get(slot);
    if(!item){
      const layer=document.createElement('canvas');
      item={layer,brush:layer.getContext('2d')};
      layers.set(slot,item);
    }
    const {layer,brush}=item;
    const id=signature&&[signature,density,...targets.flatMap(p=>[
      Math.round(p.x*2),Math.round(p.y*2),p.height])].join(':');
    if(id&&item.last===id){ctx.drawImage(layer,-184,-300,368,352);return;}
    item.last=id;
    if(layer.width!==368*density||layer.height!==352*density){
      layer.width=368*density;layer.height=352*density;
    }
    brush.setTransform(density,0,0,density,184*density,300*density);
    brush.clearRect(-184,-300,368,352);
    brush.save();draw(brush);brush.restore();
    for(const p of targets){
      brush.save();
      brush.translate(p.x,p.y-p.height*.52);
      brush.scale(p.width,p.height*.86);
      const g=brush.createRadialGradient(0,0,0,0,0,1);
      g.addColorStop(0,'rgba(0,0,0,1)');g.addColorStop(.59,'rgba(0,0,0,.99)');
      g.addColorStop(.82,'rgba(0,0,0,.66)');g.addColorStop(1,'rgba(0,0,0,0)');
      brush.globalCompositeOperation='destination-out';brush.fillStyle=g;brush.fillRect(-1,-1,2,2);
      brush.restore();
    }
    ctx.drawImage(layer,-184,-300,368,352);
  };
}

