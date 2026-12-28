/* THIÊN MỆNH — THIÊN UY · KIẾP THÚ. Research-only native village layer.
 * A far valley and a living mountain, not a UI banner or separate boss map.
 * Deliberately independent of player state, progression, tasks and saves. */
import './kiep-thu-world.js';
import {picture,ready} from './artwork.js';
import {makeRidge,valleySize} from './kiep-thu-ridge.js';
import {drawKhaiMucBody} from './sonha-life.js';
import {drawSonhaValley} from './sonha-atmosphere.js';
const params = new URLSearchParams(location.search);
const previewRaw = params.get('thienuy-preview');
const previewNumber = previewRaw === null ? null : Number(previewRaw);
const previewAgeDays = previewNumber!==null && previewRaw.trim()!=='' && Number.isFinite(previewNumber) && previewNumber>=0 && previewNumber<=3650 ? previewNumber : null;
// Diagnostic URLs only. Ordinary play (no parameter) always displays Kiếp Thú.
const mode = params.get('thienuy');
const previewExhale=previewAgeDays!==null&&params.get('thienuy-show')==='exhale';
const previewStart=performance.now();
const landscapeOnly = mode==='landscape';
const original = mode==='original';
const off = mode==='off';
const debug = params.get('thienuy-debug') === '1';
export const horizonArt=()=>original||off?[]:[picture('/assets/thien-uy/valley.webp'),picture('/assets/thien-uy/son-mien.webp'),picture('/assets/thien-uy/eye-closed.webp'),picture('/assets/thien-uy/eye-open.webp'),picture('/assets/thien-uy/gills.webp'),picture('/assets/thien-uy/eye-khai-muc.webp')];
export const horizonReframe = !original;
export function horizonFit(view){return view==='close'?0.30:view==='scenic'?.59:.58;}
let buffer, ridge, ridgeImage;
const {width:VW,height:VH}=valleySize;
const clamp=(n,lo,hi)=>Math.max(lo,Math.min(hi,n));
function mist(ctx,x,y,w,h,alpha){
  ctx.save();ctx.translate(x,y);ctx.scale(w,h);
  const p=ctx.createRadialGradient(0,0,0,0,0,1);
  p.addColorStop(0,'rgba(198,211,199,'+alpha+')');
  p.addColorStop(.48,'rgba(190,206,193,'+(alpha*.46)+')');
  p.addColorStop(1,'rgba(190,206,193,0)');
  ctx.fillStyle=p;ctx.fillRect(-1,-1,2,2);ctx.restore();
}
export function drawKiepThu(ctx,{width,height,pixelRatio,camera,zoom,view,light,weather,moving,sonha}) {
  if(original||off)return;
  const [valley,beast,closedEye,openEye,gillPatch,wideEye]=horizonArt();if(!ready(valley))return;
  if(!ridge||ridgeImage!==valley){ridge=makeRidge(valley);ridgeImage=valley;}
  const clock=previewExhale?globalThis.KiepThuWorld.EPOCH_MS+215000+(performance.now()-previewStart):Date.now();
  const age=globalThis.KiepThuWorld.stateAt(clock,{previewAgeDays});
  const fit=horizonFit(view),h=Math.ceil(height*fit);
  const density=Math.min(1.25,pixelRatio),bw=Math.max(1,Math.ceil(width*density)),bh=Math.max(1,Math.ceil(h*density));
  buffer||=document.createElement('canvas');
  if(buffer.width!==bw||buffer.height!==bh){buffer.width=bw;buffer.height=bh;}
  const c=buffer.getContext('2d');
  c.setTransform(density,0,0,density,0,0);
  c.globalCompositeOperation='source-over';c.globalAlpha=1;c.clearRect(0,0,width,h);
  // Shallower camera response than walkable terrain: establishes distance, not a screen-fixed badge.
  const s=Math.max(width*1.12/VW,h/490);
  const ox=(width<height*.9?width*.5-1120*s:(width-VW*s)*.5)-clamp(camera.x*.048*zoom,-width*.035,width*.035);
  const oy=-s*(width<=1450?120:100)-clamp((camera.y-450)*.018,-15,15);
  c.save();c.translate(ox,oy);c.scale(s,s);c.drawImage(valley,0,0,VW,VH);
  if(!landscapeOnly&&ready(beast)){
    // A common mountain landmark is the anchor; growth changes physical extent, never camera position.
    // Angular size in a very distant, cropped view: physical growth stays in age.relativeScale.
    // Arctangent perspective projection protects the distinctive crown from leaving the frame.
    const visualScale=1+Math.atan(.9*(age.relativeScale-1))*.45;
    const height0=370*visualScale;
    const bh=height0,bw=height0*beast.naturalWidth/beast.naturalHeight;
    const cx=1210+Math.min(45,(age.relativeScale-1)*28),foot=555+(height0-370)*.75,top=foot-bh;
    drawKhaiMucBody(c,{beast,closedEye,openEye,gillPatch,wideEye,x:cx-bw/2,y:top,w:bw,h:bh,age,sonha,moving});
    // Exhalation follows the planted feet rather than scaling the whole screen.
    const drift=moving?age.mistDrift:0;
    // In the new scene the mountain and valley share this event, not the
    // old independent R2 exhalation loop. R2 diagnostic preview still works.
    const t=sonha?.t;
    const ridgeMotion=moving?(Number.isFinite(t)?{
      fogDispersal:Math.min(1,(sonha.inhale||0)*.7+(sonha.impact||0)*.3),
      wind:Math.min(1,(sonha.impact||0)*.7),
      falling:t>=37&&t<44,fallProgress:clamp((t-37)/7,0,1),
      debris:Math.min(1,(sonha.impact||0)*.52+(sonha.after||0)*.20)
    }:age.ridge):null;
    const dispersed=1-(ridgeMotion?.fogDispersal||0)*.7;
    mist(c,cx-45+drift*28,foot-54,bw*.60,55,(moving?age.mistLift:.18)*dispersed);
    if(ridgeMotion?.wind){
      const gx=cx-bw/2+bw*.24,gy=top+bh*.66;
      mist(c,gx-30-ridgeMotion.wind*55,gy+4,bw*.25,19,.21*ridgeMotion.wind);
    }
    if(ridgeMotion?.falling){
      const t=ridgeMotion.fallProgress;
      for(let i=0;i<6;i++){
        const f=Math.max(0,Math.min(1,t*(1+i*.05)-i*.025));
        const x=cx+bw*.24+i*4+f*bh*.16,y=top+bh*.58+bh*.36*f*f+i*3;
        c.fillStyle='rgba(75,87,77,'+(.60*Math.sin(Math.PI*f))+')';
        c.beginPath();c.ellipse(x,y,1.4+i%2*.7,2.2,i+f*2,0,Math.PI*2);c.fill();
      }
    }
    if(ridgeMotion?.debris)mist(c,cx+bw*.38,foot-25,bw*.24,28,ridgeMotion.debris*.23);
    mist(c,cx+140+drift*20,foot-13,bw*.51,42,.26);

  }
  drawSonhaValley(c,sonha,{VW,VH,moving,light});
  c.drawImage(ridge,0,0,VW,VH);
  c.restore();
  // Phase palettes match native village climate; no flashing or screen shake.
  const tint=light==='night'?'rgba(16,32,59,.075)':light==='dusk'?'rgba(111,68,42,.20)':light==='dawn'?'rgba(255,207,158,.075)':'rgba(219,237,220,.025)';
  c.fillStyle=tint;c.fillRect(0,0,width,h);
  if(weather!=='clear'){
    c.fillStyle='rgba(136,160,159,'+(weather==='fog'?.28:weather==='rain'?.19:.11)+')';c.fillRect(0,0,width,h);
  }
  // Feather the valley into the actual native stone, river and moss. Native props, actors,
  // interaction markers and ground shadows are still painted afterwards.
  c.globalCompositeOperation='destination-in';
  const edge=c.createLinearGradient(0,0,0,h);
  edge.addColorStop(0,'#fff');edge.addColorStop(.58,'#fff');edge.addColorStop(.76,'#ffffffbf');edge.addColorStop(.92,'#ffffff24');edge.addColorStop(1,'#ffffff00');
  c.fillStyle=edge;c.fillRect(0,0,width,h);
  c.globalCompositeOperation='source-over';
  ctx.save();ctx.setTransform(pixelRatio,0,0,pixelRatio,0,0);ctx.drawImage(buffer,0,0,bw,bh,0,0,width,h);ctx.restore();
  if(debug)window.__thienUy={age,screen:{width,height,h},camera:{x:camera.x,y:camera.y,zoom},rendered:!landscapeOnly&&ready(beast),preview:previewAgeDays};
}
export function drawPreviewWatermark(ctx,width,height){
  if(previewAgeDays===null)return;
  const caption='MÔ PHỎNG NGÀY '+previewAgeDays+' · Không ảnh hưởng bản lưu';
  ctx.save();ctx.font='500 12px system-ui,sans-serif';
  const w=ctx.measureText(caption).width+22;
  const x=Math.max(6,width/2-w/2),y=Math.max(8,Math.min(height*.15,height-110));
  ctx.fillStyle='#122821e8';ctx.fillRect(x,y,w,24);ctx.fillStyle='#d9d5b9';
  ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(caption,x+w/2,y+12);ctx.restore();
}
