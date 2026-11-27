import {cinematic,ready} from './artwork.js';
import {shadow} from './lighting.js';

const heroes=['teal','ink','amber'];
const villagers=['elder','merchant','keeper','smith'];
export function loadActors(style){
  for(const pose of ['idle','walk-a','walk-b','back','meditate'])cinematic(heroes[style]+'-'+pose);
  for(const npc of villagers)cinematic(npc);
}
export function drawActor(ctx,style,direction,phase,pose='idle'){
  const hero=style<heroes.length;
  const moving=pose==='walk';
  const back=direction.y<-.38;
  const seated=pose==='meditate';
  const frame=seated?'meditate':moving?(Math.sin(phase)>=0?'walk-a':'walk-b'):'idle';
  const name=hero?heroes[style]+'-'+(back&&!seated?'back':frame):villagers[style-heroes.length];
  const fallback=hero?heroes[style]+'-idle':name;
  let img=cinematic(name);
  if(!ready(img))img=cinematic(fallback);
  // The sprite scale is fixed to the game world rather than the source crop width.
  const height=seated&&ready(img)&&img===cinematic(name)?55:hero?81:74;
  const lift=moving?(hero?Math.abs(Math.sin(phase*2))*1.4:Math.abs(Math.sin(phase))*2.5):0;
  shadow(ctx,hero?24:22,8,.63);
  if(!ready(img))return;
  const width=height*img.naturalWidth/img.naturalHeight;
  ctx.save();
  if(direction.x<-.12)ctx.scale(-1,1);
  ctx.drawImage(img,-width/2,-height-lift,width,height);
  ctx.restore();
}
