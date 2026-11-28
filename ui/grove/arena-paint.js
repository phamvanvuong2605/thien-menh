import {groveSize} from '../../game/grove-map.js';
import {picture,ready} from '../world/artwork.js';
import {pool} from '../world/lighting.js';

export const arenaArt=(peaceful=false)=>picture('/assets/grove/'+(peaceful?'forest':'arena')+'.webp');
export function drawArenaGround(ctx,clock,{full,animated,spots}){
  const ground=arenaArt(!!spots);
  if(ready(ground))ctx.drawImage(ground,0,0,groveSize.width,groveSize.height);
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
