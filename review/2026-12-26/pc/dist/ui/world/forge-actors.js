import {smithRig} from './people-smith.js';
import {bodyShadow,rimLight} from './people-light.js';
// Thợ rèn Đào is a local render override, never a new NPC or state owner.
import {picture,ready} from './artwork.js';
import {pool,shadow} from './lighting.js';
import {phases,skies} from './climate.js';
import {drawActor,strideFrame} from './actors.js';
const W=384,H=512,S=29/168,OX=281-18/S,OY=498;
export const DAO_CYCLE=3.4,DAO_IMPACT=1.68,DAO_CONTACT=Object.freeze({x:18,y:-29});
const sheet=()=>picture('/assets/forge/actors/dao-strike.webp');
export function loadForgeActors(){return [sheet()];}
// Fallback remains authoritative. In this slice only, replace the two
// existing corrupted passing poses with the stable drawn footfall preceding
// each. No collision, phase, facing, outfit, ritual or combat changes.
export function heroWalkSample(progress) {
  const k=strideFrame(progress);
  return k===3||k===7 ? ((k-1+.5)/8)*Math.PI*2 : null;
}
export function drawForgeHero(ctx,{hero,light='day',weather='clear',localLight=0}={}){
  if(hero?.stepVec)return false;
  if(hero?.style!==0||hero.pose!=='walk'||hero.outfit!=='traveler'||
    Math.abs(hero.x)>216||Math.abs(hero.y+34)>102)return false;
  const p=heroWalkSample(hero.phase);
  if(p==null)return false;
  drawActor(ctx,0,hero.direction,p,'walk',{phase:light,weather,localLight,outfit:hero.outfit,inspection:hero.inspection});
  return true;
}
const cuts=[[0,0],[.38,1],[.83,2],[1.20,3],[1.54,4],[1.68,5],[1.78,6],[2.035,7],[2.84,0]];
export function daoFrame(strike,contact=false){
  if(contact)return 5;
  const t=((strike%1+1)%1)*DAO_CYCLE;
  let index=0;
  for(const [at,k] of cuts)if(t+1e-9>=at)index=k;else break;
  return index;
}
let canvas,paintedKey='',paintedAsset;
function paintPose(ctx,img,k,light,weather,localLight,mirror=false){
  if(!canvas){canvas=document.createElement('canvas');canvas.width=W;canvas.height=H}
  localLight=Math.round(localLight*16)/16;
  const key=k+'|'+light+'|'+weather+'|'+localLight;
  const paint=()=>{
    bodyShadow(ctx,canvas,W,H,-OX*S,-OY*S,W*S,H*S,light,weather,localLight,mirror);
    ctx.drawImage(canvas,-OX*S,-OY*S,W*S,H*S);
  };
  if(paintedKey===key&&paintedAsset===img){
    paint();return;
  }
  paintedKey=key;paintedAsset=img;
  const ink=canvas.getContext('2d');
  ink.globalCompositeOperation='source-over';
  ink.clearRect(0,0,W,H);
  if(typeof Path2D==='function')smithRig(ink,img,k);
  else{
    const i=daoFrame(k/DAO_CYCLE);
    ink.drawImage(img,(i%4)*W,Math.floor(i/4)*H,W,H,0,0,W,H);
  }
  const cool=ink.createLinearGradient(98,50,262,472);
  switch(light){
  case 'night':cool.addColorStop(0,'#6b9ede33');cool.addColorStop(.54,'#1b354961');cool.addColorStop(1,'#15253d7a');break;
  case 'dusk':cool.addColorStop(0,'#ffc27509');cool.addColorStop(1,'#34324621');break;
  case 'dawn':cool.addColorStop(0,'#fff2c31c');cool.addColorStop(1,'#3439461a');break;
  default:cool.addColorStop(0,'#faefd104');cool.addColorStop(1,'#24354115');
  }
  ink.globalCompositeOperation='source-atop';
  ink.fillStyle=cool;ink.fillRect(0,0,W,H);
  const cover=skies[weather]?.cover??0;
  if(cover>.05){ink.fillStyle='rgba(57,64,71,'+cover*.17+')';ink.fillRect(0,0,W,H);}
  // The fire is screen-right and low. Avoid a red halo outlining the figure.
  const g=ink.createRadialGradient(321,294,10,321,294,219);
  const strength=Math.min(.28,(light==='night'?.105:.037)+localLight*.21);
  g.addColorStop(0,'rgba(255,183,91,'+strength+')');g.addColorStop(1,'#ffb75b00');
  ink.fillStyle=g;ink.fillRect(0,0,W,H);
  ink.globalCompositeOperation='source-over';
  rimLight(ink,W,H,light,weather,Math.max(localLight,.38));
  paint();
}
export function drawDao(ctx,{dao,active,light='day',weather='clear',strike=0,hit=false,talking=false,localLight=0,hero}={}){
  if(!dao||dao.pose!=='work')return false;
  const img=sheet();if(!ready(img))return false;
  const sun=phases[light]??phases.day,cover=skies[weather]?.cover??0;
  pool(ctx,6*sun.length,4,26,8,'#14222b',sun.shadow*(1-.55*cover));
  // Precise small shadows under two boots; use the identical planted
  // source origin in every key, so no centre/changing heel alignment.
  shadow(ctx,19,5,.51);
  pool(ctx,-7.1,-.6,7.5,3,'#121e25',.47);
  pool(ctx,9.9,-7.2,8.7,3.2,'#121e25',.41);
  const at=talking||!active?0:hit?DAO_IMPACT:strike*DAO_CYCLE;
  paintPose(ctx,img,at,light,weather,localLight,talking&&hero?.x<dao.x);
  return true;
}
