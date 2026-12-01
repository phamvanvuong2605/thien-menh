// GR3e · Bộ kết xuất nhân vật thống nhất.
// Thanh Vân is assembled from about seven atlases painted in different batches.
// Every hero cel now goes through one renderer driven by the measured
// manifest (tools/gr3e-manifest.py):
// - colour is graded toward the GR2 guard so cels from other batches no longer
//   change saturation and brightness when the pose changes;
// - each cel is lit on its own plate: warm key light from above, ground
//   occlusion toward the measured feet, cool shade on the trailing side, and a
//   thin rim that lifts the silhouette off the grass;
// - every measured boot gets a contact shadow, darker when planted and faint
//   under a raised foot.
import {characterManifest} from './gr3e-manifest.js';
import {drawLivingTiles} from './gr3d-idle.js';

export const characterStyles=[
  {id:'gr3d',label:'GR3d',title:'Kết xuất nhân vật GR3d'},
  {id:'gr3e',label:'GR3e · Thống nhất',title:'Cân màu, chiếu sáng khối và bóng chân theo manifest cho mọi khung'}
];
export const characterStyle=value=>characterStyles.some(style=>style.id===value)?value:'gr3e';
export const characterMeta=(sheet,index)=>characterManifest[sheet]?.[index]??null;

const W=436,H=364,BELT=200;
let plate=null,plateContext=null;
function surface(){
  if(plate)return plateContext;
  plate=globalThis.document?.createElement('canvas');
  if(!plate)return null;
  plate.width=W;plate.height=H;
  plateContext=plate.getContext('2d');
  return plateContext;
}

function paint(c,image,source,meta,body,living){
  const [sx,sy]=source,[brightness,saturation]=meta.grade;
  c.globalCompositeOperation='source-over';
  c.clearRect(0,0,W,H);
  c.filter='brightness('+brightness+') saturate('+saturation+')';
  if(living)drawLivingTiles(c,image,source,body.time);
  else if(body?.lean){
    c.save();c.beginPath();c.rect(0,BELT-.6,W,H);c.clip();c.drawImage(image,sx,sy,W,H,0,0,W,H);c.restore();
    c.save();c.beginPath();c.rect(0,0,W,BELT+.6);c.clip();
    c.transform(1,0,-body.lean,1,body.lean*BELT,0);c.drawImage(image,sx,sy,W,H,0,0,W,H);c.restore();
  }else c.drawImage(image,sx,sy,W,H,0,0,W,H);
  c.filter='none';
  const [x0,y0,x1,y1]=meta.bbox,height=y1-y0,ground=Math.max(...meta.feet.map(foot=>foot[1]),y1);
  c.globalCompositeOperation='source-atop';
  let g=c.createLinearGradient(0,y0,0,y0+height*.42);
  g.addColorStop(0,'rgba(255,236,198,.16)');g.addColorStop(1,'rgba(255,236,198,0)');
  c.fillStyle=g;c.fillRect(0,0,W,H);
  g=c.createLinearGradient(0,ground-height*.3,0,ground);
  g.addColorStop(0,'rgba(24,34,28,0)');g.addColorStop(1,'rgba(24,34,28,.38)');
  c.fillStyle=g;c.fillRect(0,0,W,H);
  g=c.createLinearGradient(x0,0,(x0+x1)/2,0);
  g.addColorStop(0,'rgba(34,54,66,.17)');g.addColorStop(1,'rgba(34,54,66,0)');
  c.fillStyle=g;c.fillRect(0,0,W,H);
  c.globalCompositeOperation='source-over';
}

// Inside mirrored sprite space, like drawPosedCel. Returns false without a DOM
// or manifest entry so the caller can fall back.
export function drawCharacterCel(ctx,image,source,target,{meta,body,living,full}){
  if(!meta)return false;
  const c=surface();
  if(!c)return false;
  paint(c,image,source,meta,body,living);
  const [dx,dy,dw,dh]=target;
  ctx.save();
  if(body){ctx.translate(body.shift,body.lift??0);ctx.scale(1,body.sink??1);}
  if(full){
    ctx.save();ctx.filter='brightness(0) invert(1) sepia(.55)';ctx.globalAlpha*=.38;
    ctx.drawImage(plate,dx+.9,dy-.8,dw,dh);ctx.restore();
  }
  ctx.drawImage(plate,dx,dy,dw,dh);
  ctx.restore();
  return true;
}

// Contact shadows under each measured boot, in world-local space.
export function drawCharacterContacts(ctx,meta,body,mirror,factor){
  if(!meta?.feet?.length)return;
  const side=mirror?-1:1,shift=body?.shift??0,lift=body?.lift??0,sink=body?.sink??1;
  const ground=Math.max(...meta.feet.map(foot=>foot[1]));
  for(const [x,y,planted] of meta.feet){
    const px=((x-218)*factor+shift)*side;
    const raised=(ground-y)*factor;
    const py=(y-358)*factor*sink+lift+(planted?.5:raised);
    const fade=planted?1:Math.max(.15,.45-raised*.03);
    ctx.save();ctx.translate(px,py);
    ctx.fillStyle='rgba(18,26,22,'+(.24*fade).toFixed(3)+')';
    ctx.beginPath();ctx.ellipse(0,0,10*(planted?1:.8),3.1,0,0,Math.PI*2);ctx.fill();
    if(planted){
      ctx.fillStyle='rgba(14,20,16,.5)';
      ctx.beginPath();ctx.ellipse(0,0,5.4,1.55,0,0,Math.PI*2);ctx.fill();
    }
    ctx.restore();
  }
}
