import {picture,ready} from './artwork.js';

export const swordCell={w:436,h:364};
export const swordArt=type=>picture('/assets/sword/teal-'+type+'.webp');
export function swordWorldFrame(pose,direction,progress){
  const rear=direction.y<0&&['walk','run'].includes(pose);
  const img=swordArt(rear?'motion':'world');
  if(!ready(img))return null;
  const stride=Math.floor(progress/(Math.PI/2))%2;
  const index=rear?(pose==='walk'?2:4)+stride:pose==='walk'?3+stride:pose==='run'?5+stride:pose==='meditate'?2:direction.y<0?1:0;
  const {w,h}=swordCell;
  return {img,x:index%3*w,y:Math.floor(index/3)*h,w,h,height:99,quiet:pose==='idle'};
}
