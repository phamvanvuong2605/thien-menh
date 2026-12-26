// Same study: clean the recto stand body, do not paint its illustrated basket.
import {support} from './lift.mjs';
let core;
function leg(g,img,src,x,y,w,h,clip){
 g.save();g.clip(clip);
 // Each source calf/dép has its source sole row mapped into the *same*
 // support anchor of the crouch pose. Mirroring happens within each leg.
 g.translate(x+w,y);g.scale(-1,1);g.drawImage(img,...src,0,0,w,h);g.restore();
}
export function upright(g,img){
 const near=new Path2D('M-13 -37 Q-1.6 -41 2 -35 L2.4 -23 L.5 -10 L1.2 4 H-19 V-14 L-17 -24 Z');
 const far=new Path2D('M-2.5 -35 Q5 -40 15 -37 L20 -26 V3 H.8 L.3 -7 L-2.2 -17 Z');
 // Original right shoe row 846, left shoe row 878. Each leg drawn only below
 // the built-in study's basket, with a rounded sewn contour along inseam.
 leg(g,img,[683,535,216,312],-19.15,-35,21.6,support[0].y+35,near);
 leg(g,img,[518,537,198,342],-2.1,-35,22.4,support[1].y+35,far);
 // Reconstruct just the occupied strip using unoccluded matching textile,
 // not the old prop. Below is actual robe border from the same stand cell.
 g.save();g.beginPath();g.moveTo(-12,-51);g.quadraticCurveTo(0,-46,14,-51);g.quadraticCurveTo(14,-42,16,-33);g.quadraticCurveTo(2,-29,-14,-33);g.closePath();g.clip();
 g.fillStyle='#594536';g.fillRect(-18,-53,37,26);
 g.drawImage(img,402,360,77,143,-17,-49,34,18);
 // The matching pouch is a curved overlay from the original crouch painting.
 g.save();g.beginPath();g.moveTo(-15,-47);g.quadraticCurveTo(-11,-49,-6,-47);g.lineTo(-4.5,-40);g.quadraticCurveTo(-6,-35,-10,-34);g.lineTo(-15,-36);g.closePath();g.clip();
 g.drawImage(img,145,405,75,146,-16,-49,13,16);g.restore();
 g.restore();
 g.save();g.translate(-2.35,-83);g.scale(-.094,.088);g.translate(-706,-14);
 core??=new Path2D('M547 0 H912 V164 L833 181 L837 213 L827 260 L809 298 L806 334 L807 368 L801 400 Q738 416 636 405 L599 385 L607 334 L606 278 L600 241 L602 214 L563 198 L547 173 Z');
 g.clip(core);g.drawImage(img,0,0);g.restore();
}
