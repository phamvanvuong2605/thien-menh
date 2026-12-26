import {phases,skies} from './climate.js';

export function pool(ctx,x,y,rx,ry,color,strength) {
  if(strength<.01) return;
  ctx.save();ctx.translate(x,y);ctx.scale(rx,ry);
  const g=ctx.createRadialGradient(0,0,0,0,0,1);
  g.addColorStop(0,color);g.addColorStop(1,color+'00');
  ctx.globalAlpha*=strength;ctx.fillStyle=g;ctx.fillRect(-1,-1,2,2);ctx.restore();
}
export function shadow(ctx,rx,ry,opacity=.42) {
  pool(ctx,0,0,rx,ry,'#121e25',opacity);
}

const shadowImages=new WeakMap();
function silhouette(img) {
  if(shadowImages.has(img))return shadowImages.get(img);
  const plate=document.createElement('canvas');
  plate.width=Math.min(340,img.naturalWidth);
  plate.height=Math.round(plate.width*img.naturalHeight/img.naturalWidth);
  const c=plate.getContext('2d');
  c.drawImage(img,0,0,plate.width,plate.height);
  c.globalCompositeOperation='source-in';
  c.fillStyle='#14202a';c.fillRect(0,0,plate.width,plate.height);
  shadowImages.set(img,plate);
  return plate;
}
// Blur *after* the projection, otherwise a narrow source blur compresses to
// horizontal ink streaks. Cache each phase's projected soft shadow once.
const projectedShadows=new WeakMap();
function softProjection(img,phase){
  let cache=projectedShadows.get(img);if(!cache){cache=new Map();projectedShadows.set(img,cache);}
  if(cache.has(phase))return cache.get(phase);
  const source=silhouette(img),sw=source.width,sh=source.height,l=phases[phase].length;
  const pad=14,ox=sw/2+pad,oy=sw*.02+pad;
  const raw=document.createElement('canvas');raw.width=Math.ceil(sw+.46*l*sh+pad*2);raw.height=Math.ceil(.04*sw+.22*l*sh+pad*2);
  const g=raw.getContext('2d');g.setTransform(1,.04,-.46*l,-.22*l,ox,oy);g.drawImage(source,-sw/2,-sh,sw,sh);
  const blur=document.createElement('canvas');blur.width=raw.width;blur.height=raw.height;
  const c=blur.getContext('2d');c.filter=phase==='night'?'blur(6px)':'blur(4.2px)';c.drawImage(raw,0,0);
  const item={img:blur,ox,oy,sw};cache.set(phase,item);return item;
}
export function castShadow(ctx,img,width,phase,weather) {
  const light=phases[phase],sky=skies[weather],s=softProjection(img,phase),ratio=width/s.sw;
  ctx.save();ctx.globalAlpha*=light.shadow*(1-sky.cover*.74)*.65;
  ctx.drawImage(s.img,-s.ox*ratio,-s.oy*ratio,s.img.width*ratio,s.img.height*ratio);ctx.restore();
}
// Sprite-local measurements, from the upper-left of each unscaled painting.
const fixtures={
  hall:[[.278,.602],[.563,.612]],
  home:[[.62,.58],[.27,.58,'window'],[.78,.61,'window']],
  cottage:[[.548,.548],[.275,.591,'window'],[.790,.586,'window']],
  forge:[[.208,.486],[.735,.648,'fire']],
  shrine:[[.891,.455]],gate:[[.343,.526],[.622,.526]],market:[[.084,.479]]
};
export function localLightAt(p,props,phase) {
  const strength=phases[phase].lamps;
  if(strength<.1)return 0;
  let nearest=0;
  for(const {art,width,p:origin} of props){
    if(!fixtures[art])continue;
    for(const [u,,kind] of fixtures[art]){
      const lampX=origin.x+(u-.5)*width-3;
      const d=Math.hypot(p.x-lampX,(p.y-origin.y+4)*1.35);
      nearest=Math.max(nearest,(1-d/(width*(kind==='fire'?.58:.43)))*(kind==='window'?.65:1));
    }
  }
  return nearest*strength;
}
export function fixtureLight(ctx,art,w,h,phase,time,onGround=false) {
  const lamps=fixtures[art];if(!lamps)return;
  ctx.save();ctx.globalCompositeOperation='screen';
  for(const [u,v,kind] of lamps){
    const fire=kind==='fire',window=kind==='window';
    const energy=(fire?.50+phases[phase].lamps*.40:phases[phase].lamps)*(1+.035*Math.sin(time*(fire?5:1.7)+u*16));
    const x=(u-.5)*w,y=(v-1)*h;
    if(onGround){
      pool(ctx,x-3,2,w*(fire?.27:.20),h*.067,fire?'#ffa247':'#ffd083',energy*.38);
    } else {
      pool(ctx,x,y,w*(fire?.12:.085),h*.105,'#ffb652',energy*.57);
      if(window){
        ctx.save();ctx.globalAlpha*=energy*.68;ctx.fillStyle='#efaf60';
        // Three slats retain the original wooden mullions.
        for(let i=-1;i<=1;i++)ctx.fillRect(x+i*w*.016,y-h*.027,w*.009,h*.054);
        ctx.restore();
      }else pool(ctx,x,y,w*.027,h*.045,'#fff0ae',energy*.95);
    }
  }
  ctx.restore();
}
export function groundLight(ctx,phase,weather,time) {
  const p=phases[phase],s=skies[weather];
  ctx.save();
  ctx.globalAlpha=p.mix;
  ctx.fillStyle=p.ambient;ctx.fillRect(-1400,-420,2800,1840);
  ctx.globalAlpha=s.cover*.22;ctx.fillStyle='#435765';ctx.fillRect(-1400,-420,2800,1840);
  ctx.globalAlpha=1;ctx.globalCompositeOperation='screen';
  pool(ctx,-125,443,465,121,p.light,(1-s.cover)*(.085+(phase==='dusk'?.075:0)));
  pool(ctx,185,358,242,67,p.light,(1-s.cover)*.14);
  ctx.globalCompositeOperation='source-over';
  // Far bank and distant foothills retain the deepest atmospheric perspective.
  const mist=ctx.createLinearGradient(0,-250,0,420);
  const mistColor=phase==='night'?'#9eb1cb':phase==='dusk'?'#ffd2a1':'#d8efeb';
  mist.addColorStop(0,mistColor);mist.addColorStop(1,mistColor+'00');
  ctx.globalAlpha=.13+s.mist*.42+(phase==='dawn'?.19:0);ctx.fillStyle=mist;
  ctx.fillRect(-1400,-360,2800,800);
  ctx.globalAlpha=1;
  if(s.cover){
    const drift=Math.sin(time*.09)*95;
    pool(ctx,-230+drift,450,300,105,'#253941',s.cover*.22);
    pool(ctx,310+drift,765,355,150,'#263744',s.cover*.24);
  }
  ctx.restore();
}

const litSprites=new WeakMap();
export function propImage(img,phase) {
  if(phase==='day')return img;
  let cache=litSprites.get(img);
  if(!cache){cache=new Map();litSprites.set(img,cache);}
  if(cache.has(phase))return cache.get(phase);
  const plate=document.createElement('canvas');
  plate.width=Math.min(560,img.naturalWidth);
  plate.height=Math.round(plate.width*img.naturalHeight/img.naturalWidth);
  const c=plate.getContext('2d');
  c.drawImage(img,0,0,plate.width,plate.height);
  c.globalCompositeOperation='source-atop';
  const wash=c.createLinearGradient(0,0,plate.width,plate.height);
  if(phase==='night'){
    wash.addColorStop(0,'#8baec64e');wash.addColorStop(.38,'#1f384e82');wash.addColorStop(1,'#14283f94');
  }else{
    wash.addColorStop(0,phase==='dawn'?'#ffdc8c29':'#ffc27e55');
    wash.addColorStop(1,phase==='dawn'?'#64799116':'#3c32454a');
  }
  c.fillStyle=wash;c.fillRect(0,0,plate.width,plate.height);cache.set(phase,plate);
  return plate;
}

export function canopyLight(ctx,x,y,width,phase,weather,t) {
  if(phase==='night')return;
  ctx.save();ctx.translate(x,y);ctx.globalCompositeOperation='screen';
  const strength=(1-skies[weather].cover)*(phase==='dusk'?.16:.12);
  for(let i=0;i<9;i++){
    const spread=Math.sin(i*37+x)*width*.22;
    pool(ctx,spread+width*.22+Math.sin(t+i)*1.4,i*2-11,4+i%4*2,1.5+i%3,phases[phase].light,strength);
  }
  ctx.restore();
}
