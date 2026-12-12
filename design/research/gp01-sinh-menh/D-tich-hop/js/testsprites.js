// GP01 · D — Lớp thử theo QUY CHUẨN MỚI (màu gốc + sắc độ mềm, không có hướng sáng) cho búa. Cùng kích thước, pivot với
// paintSprite('hammer') của Luồng A, để thay thẳng. Tài sản thử vẽ bằng mã, không phải tranh Thạch Tam chính thức.
import {PPU} from '../../A-hoat-anh-mem/lib/paint.js';
import {normalFromAlpha,addDetail} from './normalmap.js';
export function paintHammerFlat(){const S=PPU*2,cv=document.createElement('canvas'),w=Math.ceil(40*S),h=Math.ceil(28*S),ax=8*S,ay=14*S;cv.width=w;cv.height=h;
  const x=cv.getContext('2d');x.translate(ax,ay);x.scale(S,S);
  // cán gỗ: màu gốc + tối nhẹ hai mép (khối mềm, đối xứng: không có hướng sáng)
  const g=x.createLinearGradient(0,-2.3,0,2.3);g.addColorStop(0,'#5a3f29');g.addColorStop(.5,'#6a4a30');g.addColorStop(1,'#5a3f29');x.fillStyle=g;x.fillRect(-5,-2.3,27,4.6);
  x.strokeStyle='rgba(60,40,25,.35)';x.lineWidth=.25;for(let i=0;i<4;i++){x.beginPath();x.moveTo(-4,-1.4+i*.9);x.quadraticCurveTo(8,-1.1+i*.85,21,-1.5+i*.95);x.stroke();}
  const s=x.createLinearGradient(16,0,28,0);s.addColorStop(0,'#646e70');s.addColorStop(.5,'#6f7a7c');s.addColorStop(1,'#646e70');x.fillStyle=s;x.fillRect(16,-11,12,22);
  x.fillStyle='rgba(40,44,44,.35)';x.fillRect(16,-11,12,1.6);x.fillRect(16,9.4,12,1.6);
  return {cv,w:w/S,h:h/S,ax:ax/S,ay:ay/S};}
export function normalCanvas(sprite,{radius=10,detail=.15}={}){const c=sprite.cv,x=c.getContext('2d'),img=x.getImageData(0,0,c.width,c.height);
  let n=normalFromAlpha(img,{radius});if(detail)n=addDetail(n,img,{k:detail});
  const o=document.createElement('canvas');o.width=c.width;o.height=c.height;o.getContext('2d').putImageData(new ImageData(n.data,c.width,c.height),0,0);return o;}
