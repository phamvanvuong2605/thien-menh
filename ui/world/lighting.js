export function shadow(ctx,rx,ry,opacity=.42) {
  const glow=ctx.createRadialGradient(0,0,1,0,0,rx);
  glow.addColorStop(0,'rgba(12,25,22,'+opacity+')');
  glow.addColorStop(1,'rgba(12,25,22,0)');
  ctx.save();
  ctx.scale(1,ry/rx);ctx.fillStyle=glow;ctx.fillRect(-rx,-rx,rx*2,rx*2);
  ctx.restore();
}
const shadows=new WeakMap();
function projectedShadow(img) {
  if(shadows.has(img))return shadows.get(img);
  const w=img.naturalWidth,h=img.naturalHeight,padding=12;
  const silhouette=document.createElement('canvas');
  silhouette.width=w;silhouette.height=h;
  const source=silhouette.getContext('2d');
  source.drawImage(img,0,0);source.globalCompositeOperation='source-in';
  source.fillStyle='#152121';source.fillRect(0,0,w,h);

  const plate=document.createElement('canvas');
  plate.width=Math.ceil(w+h*.51+padding*2);
  plate.height=Math.ceil(w*.12+h*.27+padding*2);
  const shadow=plate.getContext('2d');
  const x=padding+w/2,y=padding+w*.06;
  shadow.translate(x,y);
  shadow.filter='blur(4px)';
  shadow.transform(1,.12,-.51,-.27,0,0);
  shadow.drawImage(silhouette,-w/2,-h,w,h);
  const value={plate,x,y};shadows.set(img,value);
  return value;
}
export function castShadow(ctx,img,width,night){
  const {plate,x,y}=projectedShadow(img);
  const scale=width/img.naturalWidth;
  ctx.save();
  ctx.globalAlpha=night?.19:.31;
  ctx.drawImage(plate,-x*scale,-y*scale,plate.width*scale,plate.height*scale);
  ctx.restore();
}
function radial(ctx,x,y,r,inner,outer='#00000000'){
  const light=ctx.createRadialGradient(x,y,0,x,y,r);
  light.addColorStop(0,inner);light.addColorStop(1,outer);
  ctx.fillStyle=light;
}
const grades={
  night:{shade:'#10243e65',beam:'#abb5e31b',mist:'#c4e1eb20'},
  dawn:{shade:'#49424e14',beam:'#ffe0aa54',mist:'#e1f1e42f'},
  day:{shade:'#18333412',beam:'#e3c88d37',mist:'#c1dedc24'},
  dusk:{shade:'#2f233530',beam:'#ffc78842',mist:'#d1cedd27'}
};
export function atmosphere(ctx,w,h,light,time,rich){
  const {shade,beam,mist}=grades[light]??grades.day;
  ctx.fillStyle=shade;ctx.fillRect(0,0,w,h);
  if(rich){
    ctx.save();ctx.scale(1,.42);
    radial(ctx,w*.38+Math.sin(time*.13)*w*.14,h*.13/.42,w*.66,mist);
    ctx.fillRect(0,0,w,h/.42);ctx.restore();
    if(light!=='night'){
      const lightRay=ctx.createLinearGradient(w*.14,0,w*.49,h*.65);
      lightRay.addColorStop(0,'#ffe3a624');lightRay.addColorStop(1,'#ffe3a600');
      ctx.fillStyle=lightRay;
      for(const [a,b] of [[.13,.23],[.29,.34]]){
        ctx.beginPath();ctx.moveTo(w*a,-h*.1);ctx.lineTo(w*b,-h*.1);
        ctx.lineTo(w*(b+.34),h*.69);ctx.lineTo(w*(a+.27),h*.69);ctx.closePath();ctx.fill();
      }
    }
  }
  radial(ctx,w*.11,h*.01,w*.72,beam);
  ctx.fillRect(0,0,w,h);
  const vignette=ctx.createRadialGradient(w*.5,h*.46,Math.min(w,h)*.22,w*.5,h*.46,Math.max(w,h)*.69);
  vignette.addColorStop(0,'#0a1c1b00');vignette.addColorStop(.54,'#0a1c1b12');vignette.addColorStop(1,'#07131393');
  ctx.fillStyle=vignette;ctx.fillRect(0,0,w,h);
}
export function drawEmbers(ctx,w,h,time){
  for(let i=0;i<13;i++){
    const x=(i*213.37+time*(6+i%4))%w;
    const y=(i*78.23+Math.sin(time*.72+i)*19+h)%h;
    ctx.fillStyle='rgba(249,218,153,'+(.14+.15*Math.sin(time+i)**2)+')';
    ctx.beginPath();ctx.ellipse(x,y,1.2,.65,.5,0,Math.PI*2);ctx.fill();
  }
}
