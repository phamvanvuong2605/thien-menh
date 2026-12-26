import {groveSize} from '../../game/grove-map.js';
import {picture,ready} from '../world/artwork.js';
import {pool} from '../world/lighting.js';

export const arenaArt=(peaceful=false,reconstruction=false)=>picture('/assets/grove/'+(peaceful?'forest':reconstruction?'arena-benchmark':'arena')+'.webp');
const arenaProps=()=>picture('/assets/grove/arena-props.webp');
const propCells={
  'left-stone':[0,218,.504],'right-stone':[1,348,.495],'back-rock':[2,195,.516],
  'entry-bamboo':[3,311,.442],'east-bamboo':[4,302,.515],'west-bamboo':[4,302,.515],
  pine:[5,308,.459]
};
export function warmReconstructionArt(){arenaProps();}
export function depthProp(ctx,entity,hero){
  const sheet=arenaProps(),slot=propCells[entity.id];
  if(!slot||!ready(sheet))return false;
  const [index,pixels,root]=slot;
  const height=entity.w*pixels/364;
  const foot=entity.r*.20;
  pool(ctx,entity.r*.26,3,entity.r*1.29,entity.r*.46,'#15241a',.57);
  if(entity.y>hero.y&&Math.abs(hero.x-entity.x)<entity.w*.36&&entity.y-hero.y<height*.80)ctx.globalAlpha=.38;
  if(entity.id==='west-bamboo')ctx.scale(-1,1);
  ctx.drawImage(sheet,index*384,0,364,pixels,-entity.w*root,-height+foot,entity.w,height);
  return true;
}
export function drawArenaGround(ctx,clock,{full,animated,spots,reconstruction}){
  const preferred=arenaArt(!!spots,reconstruction);
  const ground=ready(preferred)?preferred:arenaArt(!!spots);
  if(ready(ground))ctx.drawImage(ground,0,0,groveSize.width,groveSize.height);
  if(reconstruction&&!spots){
    drawReconstructionAtmosphere(ctx,clock,full,animated);
    return;
  }
  if(!full)return;
  const wind=animated?Math.sin(clock*.52)*23:0;
  pool(ctx,874,293,191,119,'#f3e4af',.14);
  pool(ctx,222+wind,330,225,47,'#acd4be',.16);
  pool(ctx,1054-wind,441,112,62,'#a7cbb5',.13);
  if(spots||!animated)return;
  ctx.save();ctx.strokeStyle='#c4eddf54';ctx.lineWidth=1.55;
  for(let i=0;i<10;i++){
    const phase=(clock*.08+i/10)%1;
    const x=53+Math.sin(phase*6.7)*31,y=153+phase*586;
    ctx.globalAlpha=Math.sin(phase*Math.PI)*.64;
    ctx.beginPath();ctx.moveTo(x-19,y);ctx.quadraticCurveTo(x,y+6,x+14,y+1);ctx.stroke();
  }
  ctx.restore();
}

function drawReconstructionAtmosphere(ctx,clock,full,animated){
  if(!full)return;
  const drift=animated?Math.sin(clock*.26)*21:0;
  pool(ctx,120+drift,242,174,46,'#b2d3c9',.13);
  pool(ctx,863-drift,231,199,52,'#c3ded1',.12);
  pool(ctx,83+drift,616,156,35,'#adc4b7',.10);
  if(!animated)return;
  const shore=[103,148,179,187,147,119,82,60,38];
  ctx.save();ctx.lineWidth=1.2;
  for(let i=0;i<6;i++){
    const progress=(clock*.075+i/6)%1;
    const step=progress*(shore.length-1),near=Math.floor(step);
    const x=shore[near]+(shore[near+1]-shore[near])*(step-near),y=135+progress*555;
    ctx.strokeStyle='#c5e7de';ctx.globalAlpha=Math.sin(progress*Math.PI)*.26;
    ctx.beginPath();ctx.moveTo(x-7,y);ctx.quadraticCurveTo(x,y+2,x+7,y);ctx.stroke();
  }
  ctx.restore();
}
