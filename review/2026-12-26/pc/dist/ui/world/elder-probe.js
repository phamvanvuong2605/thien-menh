// Presentation only. The unmirrored original idle portrait already holds a
// cane. Use precisely that cane, not a second prop or the book-bearing work cell.
const pivot={x:198,y:215},foot={x:180,y:431},size={w:214,h:460};
const shaft=[[191,217],[204,217],[206,230],[203,253],[200,273],[201,285],
  [198,306],[196,327],[194,344],[193,358],[190,376],[189,396],[186,414],
  [186,434],[175,436],[174,423],[176,403],[178,381],[179,359],[181,339],
  [182,322],[184,308],[185,292],[185,278],[187,263],[188,252],[189,231],[190,220]];
const smooth=t=>{const v=Math.max(0,Math.min(1,t));return v*v*(3-2*v);};
export function elderProbe(clock,animated){
  const u=((clock+.35)%10.6+10.6)%10.6;
  const reach=!animated?1:u<1.3?0:u<3.15?smooth((u-1.3)/1.85):u<5.3?1:u<7.05?1-smooth((u-5.3)/1.75):0;
  const angle=-.84*reach,c=Math.cos(angle),s=Math.sin(angle),px=foot.x-pivot.x,py=foot.y-pivot.y;
  return {angle,reach,contact:reach>.96,tip:{
    x:(size.w/2-(pivot.x+px*c-py*s))*74/size.h,
    y:(pivot.y+px*s+py*c-size.h)*74/size.h
  }};
}
function clipShaft(ctx){
  ctx.beginPath();shaft.forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y));ctx.closePath();
}
// Call before the common actor grade, under the original canvas mirror.
// The hand/body stay unchanged; the moving original shaft composites behind
// them. No inpainting, generated double, or independent moving collision.
export function drawElderProbeFrame(ctx,img,dw,dh,angle){
  ctx.save();ctx.scale(dw/size.w,dh/size.h);
  ctx.drawImage(img,0,0);
  if(angle!==0){
    ctx.save();ctx.globalCompositeOperation='destination-out';
    clipShaft(ctx);ctx.fill();ctx.restore();
    ctx.globalCompositeOperation='destination-over';
    ctx.translate(pivot.x,pivot.y);ctx.rotate(angle);ctx.translate(-pivot.x,-pivot.y);
    clipShaft(ctx);ctx.clip();ctx.drawImage(img,0,0);
  }
  ctx.restore();
}
