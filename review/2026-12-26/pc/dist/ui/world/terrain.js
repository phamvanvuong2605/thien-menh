// Hội Nguyên 04 • Tân Sinh. The terrain survey is the coordinate contract
// between the painter, movement, the crossing and the existing lamp ritual.
// In particular the first lane remains in its original index and direction.
import {SIZE,bridge,project} from './layout.js';
import {propImage} from './lighting.js';
import {cinematic,picture,ready} from './artwork.js';

export const paths=[
  {width:103,points:[[12.8,24.5],[12.3,22.2],[11.9,20.9],[12,18.6],[11.6,16.8],[11.1,14.6],[11.5,12],[11.2,10],[11.4,8.4],[10.9,7.1]]},
  {width:77,points:[[3.65,bridge.y],[5,14.5],[6.7,14.2],[8.7,13.3],[11.5,12],[13.6,12.2],[15.8,11.6],[17,11.75]]},
  {width:58,points:[[8.8,9.8],[9.65,9.65],[10.8,10.5],[11.5,12]]},
  {width:66,points:[[11.3,10.5],[12.7,10],[14.7,9],[15.2,7.8]]},
  {width:65,points:[[12,17.6],[13.1,16.8],[14.5,16.9],[15.8,17.3],[17.3,17.3],[18.2,17.05]]},
  {width:43,points:[[4.2,14.4],[4.65,12.9],[5.9,11.4],[7.6,10.2],[8.8,9.8]]},
  {width:31,points:[[9.4,9.7],[9.1,8.4],[8.5,7.8],[6.8,7.2],[5.7,5.85]]},
  {width:35,points:[[14.9,9.1],[15.7,8.7],[16.7,8.0],[17.4,6.3],[18.2,5.3]]}
];
// Golden valley, close courtyard, and bank registration are prepared once
// during artwork export, not per frame. 4/3 native texels per world unit;
// overscan covers the widest scenic frame (2530 × 1510 at the camera clamp).
const X=-1296,Y=-348,W=2592,H=1560;
const land=()=>picture('/assets/tan-sinh/landscape/khoi-nguyen.webp');
const moon=()=>picture('/assets/tan-sinh/landscape/tay-linh.webp');
const thumbnail=()=>picture('/assets/tan-sinh/landscape/valley.webp');
export const terrainArt=()=>[thumbnail(),land(),moon(),cinematic('bridge'),cinematic('water-quilt')];

export function terrain(phase='day'){
  if(phase==='night'&&ready(moon()))return moon();
  const image=land();
  return ready(image)?image:thumbnail();
}
export function drawTerrain(ctx,phase='day'){
  const plate=terrain(phase);
  if(!ready(plate))return;
  ctx.drawImage(plate,X,Y,W,H);
  // Keep the scene usable at night during decode or a recoverable transfer
  // failure. The dedicated night painting replaces this wash when ready.
  if(phase==='night'&&!ready(moon())){
    ctx.save();ctx.fillStyle='#1026418f';ctx.fillRect(X,Y,W,H);ctx.restore();
  }
}
export function mapTerrain(ctx){
  const plate=ready(thumbnail())?thumbnail():land();
  if(!ready(plate))return;
  const w=SIZE*86,h=SIZE*46,sx=plate.naturalWidth/W,sy=plate.naturalHeight/H;
  ctx.drawImage(plate,(-X-w/2)*sx,-Y*sy,w*sx,h*sy,-w/2,0,w,h);
}
export function drawBridge(ctx,phase='day'){
  const p=project(bridge.x,bridge.y);
  const img=cinematic('bridge');
  if(ready(img)){
    const w=168,h=w*img.naturalHeight/img.naturalWidth;
    // The deck center, not the lower masonry, must meet the traveller's feet.
    // Widen it about the projected route so side-to-side movement stays on
    // the surface while both stair ends retain the original survey line.
    ctx.save();ctx.translate(p.x,p.y);
    ctx.transform(1,-.28*23/43,0,1.28,0,0);
    ctx.drawImage(propImage(img,phase),-w/2,-h*.365,w,h);
    ctx.restore();
  }else{
    const a=project(1.1,bridge.y),b=project(4.4,bridge.y);
    ctx.strokeStyle='#ae9d7d';ctx.lineWidth=27;
    ctx.beginPath();ctx.moveTo(a.x,a.y);ctx.lineTo(b.x,b.y);ctx.stroke();
  }
}
