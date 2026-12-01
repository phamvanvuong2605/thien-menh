// GR3d · Sức sống khi đứng yên.
// The guard painting is one flat layer, so life is added per region instead of
// scaling or warping the whole figure:
// - hair, the silk scarf and the robe tails ride a wind field on a tile mesh
//   that is rigid at their roots, with travelling waves and gusts;
// - only the chest and shoulders breathe, the legs stay planted;
// - the figure is lit on its own plate: warm key light from above, ground
//   occlusion on the legs, cool shade on the trailing side and a thin rim
//   that lifts the silhouette off the grass;
// - each foot gets its own contact shadow under the shared ground shadow.
// Regions are in pixels of the front guard cel (gr2-strike 0, facing right).

export const idleStyles=[
  {id:'gr3c',label:'GR3c',title:'Thế đứng GR3c'},
  {id:'gr3d',label:'GR3d · Sức sống',title:'Tóc, khăn, áo theo gió, nhịp thở, ánh sáng và bóng chân'}
];
export const idleStyle=value=>idleStyles.some(style=>style.id===value)?value:'gr3d';

const W=436,H=364,TILE=9;
const clamp=value=>Math.min(1,Math.max(0,value));
const smooth=value=>{const t=clamp(value);return t*t*(3-2*t);};
const hair=(x,y)=>clamp((205-x)/95)*smooth((y-78)/18)*smooth((165-y)/25);
const scarf=(x,y)=>clamp((180-x)/105)*smooth((y-95)/20)*smooth((275-y)/45);
const robe=(x,y)=>.5*smooth((x-95)/30)*clamp((230-x)/120)*smooth((y-215)/20)*smooth((305-y)/30);
const chest=(x,y)=>smooth((190-y)/70)*smooth((x-120)/40)*smooth((280-x)/30);

// Tiles that move. Everything else is drawn once, rigid, through a clip.
const tiles=[];
for(let y=0;y<H;y+=TILE)for(let x=0;x<W;x+=TILE){
  const cx=x+TILE/2,cy=y+TILE/2;
  const weights=[hair(cx,cy),scarf(cx,cy),robe(cx,cy),chest(cx,cy)];
  if(Math.max(...weights)>.02)tiles.push({x,y,cx,cy,weights});
}

function offset(tile,time){
  const [h,s,r,c]=tile.weights,{cx,cy}=tile;
  const gust=.65+.35*Math.sin(time*.83)+.12*Math.sin(time*2.3+1);
  const hairWave=time*2.6-((205-cx)+.4*(cy-80))*.045;
  const scarfWave=time*2.1-((180-cx)+.5*(cy-95))*.035+.8;
  const breath=Math.sin(time*2*Math.PI/3.4);
  return [
    h*gust*(5.5*Math.sin(hairWave)-2)+s*gust*8*Math.sin(scarfWave)+r*gust*3*Math.sin(time*2.4-cy*.05)+.4*c*breath,
    h*gust*2*Math.cos(hairWave)+s*gust*3*Math.cos(scarfWave)-1.8*c*breath
  ];
}

let plate=null,plateContext=null,rigid=null;
function rigidPath(){
  if(rigid)return rigid;
  rigid=new Path2D();
  rigid.rect(0,0,W,H);
  for(const tile of tiles)rigid.rect(tile.x,tile.y,TILE,TILE);
  return rigid;
}
function surface(){
  if(plate)return plateContext;
  plate=globalThis.document?.createElement('canvas');
  if(!plate)return null;
  plate.width=W;plate.height=H;
  plateContext=plate.getContext('2d');
  return plateContext;
}
// Draws the guard cel with moving hair, scarf, robe and chest into a context
// in cel pixels. GR3e reuses it inside its own lit plate.
export function drawLivingTiles(c,image,[sx,sy],time){
  c.save();c.clip(rigidPath(),'evenodd');c.drawImage(image,sx,sy,W,H,0,0,W,H);c.restore();
  for(const tile of tiles){
    const [dx,dy]=offset(tile,time);
    c.drawImage(image,sx+tile.x-1,sy+tile.y-1,TILE+2,TILE+2,tile.x-1+dx,tile.y-1+dy,TILE+2,TILE+2);
  }
}

// Builds the living, lit figure on its plate in cel pixels.
function paintPlate(image,source,time,full){
  const c=surface();
  if(!c)return false;
  c.globalCompositeOperation='source-over';
  c.clearRect(0,0,W,H);
  drawLivingTiles(c,image,source,time);
  if(full){
    c.globalCompositeOperation='source-atop';
    let g=c.createLinearGradient(0,60,0,210);
    g.addColorStop(0,'rgba(255,236,196,.17)');g.addColorStop(1,'rgba(255,236,196,0)');
    c.fillStyle=g;c.fillRect(0,0,W,H);
    g=c.createLinearGradient(0,265,0,360);
    g.addColorStop(0,'rgba(26,36,30,0)');g.addColorStop(1,'rgba(26,36,30,.36)');
    c.fillStyle=g;c.fillRect(0,0,W,H);
    g=c.createLinearGradient(60,0,210,0);
    g.addColorStop(0,'rgba(34,54,66,.16)');g.addColorStop(1,'rgba(34,54,66,0)');
    c.fillStyle=g;c.fillRect(0,0,W,H);
    c.globalCompositeOperation='source-over';
  }
  return true;
}

// Called inside the mirrored sprite space, like drawPosedCel.
export function drawLivingIdle(ctx,image,source,target,body,time,full){
  if(!paintPlate(image,source,time,full))return false;
  const [dx,dy,dw,dh]=target;
  ctx.save();
  ctx.translate(body.shift,body.lift??0);
  if(full){
    ctx.save();
    ctx.filter='brightness(0) invert(1) sepia(.55)';
    ctx.globalAlpha*=.4;
    ctx.drawImage(plate,dx+.9,dy-.8,dw,dh);
    ctx.restore();
  }
  ctx.drawImage(plate,dx,dy,dw,dh);
  ctx.restore();
  return true;
}

// Contact shadows under the rear and front boots of the guard cel.
export function drawFootContact(ctx,factor,mirror){
  const side=mirror?-1:1;
  for(const [x,y,size] of [[95,357,1],[268,339,.85]]){
    const px=(x-218)*factor*side,py=(y-358)*factor;
    ctx.save();ctx.translate(px,py+.6);
    ctx.fillStyle='rgba(18,26,22,.22)';ctx.beginPath();ctx.ellipse(0,0,10.5*size,3.3*size,0,0,Math.PI*2);ctx.fill();
    ctx.fillStyle='rgba(14,20,16,.5)';ctx.beginPath();ctx.ellipse(side*1.2,0,5.6*size,1.6*size,0,0,Math.PI*2);ctx.fill();
    ctx.restore();
  }
}
