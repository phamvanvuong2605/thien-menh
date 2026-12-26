import {pool} from './lighting.js';

export const ritualSpot={x:13.65,y:15.2};
export const ritualDuration=5.85;
const step=(time,start,end)=>Math.max(0,Math.min(1,(time-start)/(end-start)));
export const riteFade=time=>step(time,.10,1.75)*(1-step(time,4.75,5.85));
export function riteTitle(time,rank,kind='Ngộ Linh'){
  if(time<1.45)return 'Lắng nghe dưới tán Bạch Hoa';
  if(time<3.52)return 'Linh khí hội tụ';
  if(time<4.25)return kind;
  return rank;
}
function ellipse(ctx,rx,ry,color,width){
  ctx.beginPath();ctx.ellipse(0,0,rx,ry,0,0,Math.PI*2);
  ctx.strokeStyle=color;ctx.lineWidth=width;ctx.stroke();
}
export function drawRiteFloor(ctx,time,full,animated){
  const strength=riteFade(time);
  const snap=animated?step(time,3.53,4.18):.79;
  ctx.save();ctx.globalAlpha=strength;
  pool(ctx,0,0,116,53,'#bdffe1',.36);
  ellipse(ctx,65,28,'#c0ead2',2);
  ellipse(ctx,46,19,'#efdb9b',1.25);
  if(full)ellipse(ctx,77,33,'#739f94',1);
  if(snap>0&&snap<1){
    ctx.globalAlpha*=1-snap;
    ellipse(ctx,68+71*snap,30+26*snap,'#f7e4b7',2.2);
    ctx.globalAlpha=strength;
  }
  ctx.strokeStyle='#daf6d0';ctx.lineWidth=1.2;
  for(let i=0;i<8;i++){
    const angle=i*Math.PI/4+(animated?time*.16:0);
    const x=Math.cos(angle)*59,y=Math.sin(angle)*25;
    ctx.beginPath();ctx.moveTo(x-5,y);ctx.lineTo(x,y-4);ctx.lineTo(x+5,y);ctx.lineTo(x,y+4);ctx.closePath();ctx.stroke();
  }
  ctx.restore();
}
export function drawRealmAura(ctx,time,full,ritual=false){
  const strength=ritual?riteFade(time):.38;
  ctx.save();
  if(full)pool(ctx,0,-19,46,43,'#8dd3b1',.32*strength);
  ctx.globalAlpha=strength*.8;
  ctx.strokeStyle=ritual?'#d9fff0':'#99cdb6';ctx.lineWidth=1.5;
  ctx.beginPath();ctx.ellipse(0,1,ritual?39:27,ritual?15:9,0,.12,2.81);ctx.stroke();
  ctx.restore();
}
export function drawRiteAir(ctx,time,full,animated){
  if(!animated)return;
  const strength=riteFade(time);
  if(strength<=0)return;
  const converge=step(time,.1,3.6);
  const release=step(time,3.58,4.60);
  ctx.save();
  const count=full?25:10;
  for(let i=0;i<count;i++){
    const angle=i*2.39996+time*(.42+i%4*.13);
    const spread=(143-i%5*11)*(1-.75*converge)+105*release;
    const x=Math.cos(angle)*spread,y=Math.sin(angle)*spread*.35-(i%7)*7-37*release;
    ctx.globalAlpha=strength*(.38+.22*Math.sin(time*2+i));
    ctx.fillStyle=i%3===0?'#fae4da':i%3===1?'#bceccf':'#f3dc9c';
    ctx.save();ctx.translate(x,y);ctx.rotate(angle*.7);ctx.beginPath();
    ctx.ellipse(0,0,i%3===0?4.7:2.9,i%3===0?2.2:1.4,0,0,Math.PI*2);ctx.fill();
    ctx.restore();
  }
  ctx.restore();
}
