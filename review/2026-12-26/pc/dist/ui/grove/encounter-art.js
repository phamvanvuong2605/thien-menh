import {drawWaterWitness} from '../world/van-dao-water-props.js';
import {cinematic,picture,ready,scenery} from '../world/artwork.js';
import {pool,shadow} from '../world/lighting.js';

function planted(ctx,clock,animated){
  ctx.fillStyle='#dbefb0';
  for(let i=0;i<5;i++){
    const time=animated?(clock*.34+i*.21)%1:.4+i*.10;
    ctx.globalAlpha=.56*Math.sin(Math.PI*time);
    ctx.beginPath();
    ctx.arc(Math.sin(time*5+i)*8+(i-2)*5,-12-time*35,1.6-(i%2)*.4,0,Math.PI*2);
    ctx.fill();
  }
  ctx.globalAlpha=1;
}
function reserveSign(ctx){
  ctx.fillStyle='#5c4933';ctx.fillRect(18,-19,3,18);
  ctx.fillStyle='#aa8b59';ctx.fillRect(9,-27,20,11);
  ctx.strokeStyle='#756244';ctx.lineWidth=1;ctx.strokeRect(9,-27,20,11);
}
export function drawEncounter(ctx,spot,near,clock,{full,animated}){
  if(spot.id==='vdWaterBank'){drawWaterWitness(ctx,spot.waterWitness,near,clock,animated);return;}
  const sluice=spot.id==='sluice';
  const bank=spot.id==='stream', emptyBank=bank&&spot.node==='helped';
  const quiet=spot.art==='quiet',herbs=spot.id==='herbs',picked=spot.node==='harvested';
  const item=['dewLeaf','oldIron','tornPage'].includes(spot.art),wolf=spot.art==='wolf';
  const removed=wolf&&['aided','traced','missed'].includes(spot.node)||spot.id==='rootblade'&&spot.node==='carried'||
    spot.id==='oldpage'&&spot.node==='carried';
  const img=wolf?picture('/assets/grove/wolf-life.webp'):item?picture('/assets/art/'+spot.art+'.webp'):
    emptyBank||quiet?scenery('rock'):cinematic(spot.art);
  const height=bank?emptyBank?30:67:herbs?picked?24:38:quiet?32:sluice?49:item?31:wolf?55:86;
  if(full){
    if(herbs&&!picked)pool(ctx,0,-14,36,22,'#b8d98f',.22);
    if(spot.id==='stele')pool(ctx,-4,-55,39,62,'#ffe2a0',.15);
    if(sluice)pool(ctx,0,-12,36,18,'#9bdccc',.17);
    if(quiet)pool(ctx,-14,-3,42,15,'#e6dfac',.18);
  }
  if(!removed&&ready(img)){
    const width=wolf?height*320/303:height*img.naturalWidth/img.naturalHeight;
    shadow(ctx,Math.max(16,width*.36),6,.62);
    if(wolf)ctx.drawImage(img,320*5,0,320,303,-width/2,-height,width,height);
    else ctx.drawImage(img,-width/2,-height,width,height);
  }
  if(herbs&&!picked&&full)planted(ctx,clock,animated);
  if(spot.node==='reserved')reserveSign(ctx);
  if(sluice&&spot.watered){
    // The wet soil is a lasting witness; do not replay the act every time someone walks past.
    ctx.fillStyle='#42714b';ctx.beginPath();ctx.ellipse(21,10,15,5,-.2,0,Math.PI*2);ctx.fill();
    ctx.strokeStyle='#8abdb094';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(1,-3);
    ctx.quadraticCurveTo(15,0,21,9);ctx.stroke();
  }
  if(sluice&&near){
    const wave=animated?Math.sin(clock*2)*3:0;
    ctx.strokeStyle='#a4d6bbad';ctx.lineWidth=1.2;ctx.beginPath();
    ctx.ellipse(12,0,21+wave,5,0,.1,Math.PI*.87);ctx.stroke();
  }
  if(near){
    const pulse=full&&animated?.12*Math.sin(clock*3):0;
    ctx.strokeStyle=spot.known?'#9bd6b9':'#f0ce8e';ctx.lineWidth=1.55;
    ctx.globalAlpha=.76+pulse;
    ctx.beginPath();ctx.ellipse(0,2,22,8,0,0,Math.PI*2);ctx.stroke();
    ctx.globalAlpha=1;
  }
}
