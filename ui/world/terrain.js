import {SIZE,SX,SY,project,tileAt} from './layout.js';

const noise=(x,y,n)=>{const v=Math.sin(x*127.1+y*311.7+n*79.3)*43758.5453;return v-Math.floor(v);};
const palette={
  grass:['#466250','#4d6853','#526e56','#496550','#4d694e','#47624c'],
  stone:['#8c826a','#938a71','#998d72','#827d68','#9e9073','#948166'],
  water:['#275c5b','#2c6162','#286163','#2d6866','#316968','#316864'],
  edge:['#304c40','#355245','#355447','#385347','#385746','#325044']
};
function diamond(ctx,p) {
  ctx.beginPath();
  ctx.moveTo(p.x,p.y);
  ctx.lineTo(p.x+SX,p.y+SY);
  ctx.lineTo(p.x,p.y+SY*2);
  ctx.lineTo(p.x-SX,p.y+SY);
  ctx.closePath();
}
let baked;
export function terrain() {
  if (baked) return baked;
  baked=document.createElement('canvas');
  baked.width=SIZE*SX*2+4;
  baked.height=SIZE*SY*2+44;
  const ctx=baked.getContext('2d');
  ctx.translate(baked.width/2,0);
  for (let y=0;y<SIZE;y++) for (let x=0;x<SIZE;x++) {
    const type=tileAt(x,y);
    const p=project(x,y);
    diamond(ctx,p);
    ctx.fillStyle=palette[type][Math.floor(noise(x,y,0)*6)];
    ctx.fill();
    ctx.strokeStyle=ctx.fillStyle;ctx.lineWidth=1.5;ctx.stroke();
  }
  for (let y=0;y<SIZE;y++) for (let x=0;x<SIZE;x++) {
    const type=tileAt(x,y);
    const n=i=>noise(x,y,i);
    for (let i=0;i<24;i++) {
      const point=project(x+n(2*i),y+n(2*i+1));
      ctx.fillStyle=i%3===0?'#dce3a824':'#10271d39';
      ctx.fillRect(point.x,point.y,1+n(i+100)*2,1+n(i+101));
    }
    if (type==='grass'||type==='edge') {
      for (let i=0;i<10;i++) {
        const p=project(x+n(i+28),y+n(i+60));
        ctx.strokeStyle=i%2?'#7387559c':'#233e2ca0';
        ctx.lineWidth=1.1;
        ctx.beginPath();
        ctx.moveTo(p.x-3,p.y-4);ctx.quadraticCurveTo(p.x-1,p.y-4,p.x,p.y);
        ctx.quadraticCurveTo(p.x+1,p.y-6,p.x+4,p.y-8);ctx.stroke();
        if (n(i+134)>.91) {
          ctx.fillStyle='#d2b173b4';ctx.fillRect(p.x+2,p.y-8,2,2);
        }
      }
    }
    if (type==='stone') {
      for (let i=0;i<4;i++) {
        const p=project(x+.18+(i%2)*.44,y+.16+Math.floor(i/2)*.42);
        const s=.71+n(i+82)*.5;
        ctx.save();ctx.translate(p.x,p.y);ctx.scale(s,s);
        ctx.beginPath();ctx.moveTo(-13,-2);ctx.lineTo(-3,-9);ctx.lineTo(11,-4);ctx.lineTo(14,1);ctx.lineTo(1,8);ctx.lineTo(-10,4);ctx.closePath();
        ctx.fillStyle=i%2?'#cbb49339':'#635a4a42';ctx.fill();
        ctx.strokeStyle='#4e524633';ctx.stroke();ctx.restore();
      }
    }
  }
  for (let i=0;i<SIZE;i++) {
    for (const [a,b,fill] of [
      [project(SIZE,i),project(SIZE,i+1),'#203b36'],
      [project(i,SIZE),project(i+1,SIZE),'#2a443b']
    ]) {
      ctx.beginPath();ctx.moveTo(a.x,a.y);ctx.lineTo(b.x,b.y);ctx.lineTo(b.x,b.y+27);ctx.lineTo(a.x,a.y+27);ctx.closePath();
      ctx.fillStyle=fill;ctx.fill();
      ctx.strokeStyle='#49604a5e';ctx.stroke();
    }
  }
  return baked;
}
export function waterDetail(ctx,time) {
  for(let y=8;y<=18;y++) for(let x=1;x<=3;x++) {
    const p=project(x+.48,y+.57);
    ctx.strokeStyle='#96ded591';
    ctx.lineWidth=1;
    for (let i=0;i<3;i++) {
      ctx.globalAlpha=.18+.25*Math.pow(Math.sin(time*1.2+y+x+i),2);
      const left=p.x+Math.sin(i*8+y)*19;
      const top=p.y+(i-1)*7;
      ctx.beginPath();ctx.moveTo(left-12,top);ctx.quadraticCurveTo(left,top+3,left+11,top-1);ctx.stroke();
    }
  }
  ctx.globalAlpha=1;
}
