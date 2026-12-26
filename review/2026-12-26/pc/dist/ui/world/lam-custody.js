// Terminal evidence only, physical objects drawn onto the existing table.
// Same counterPixel origin as lam-sorting.js. No actor, timer, input or truth.
import {picture,ready} from './artwork.js';
const species=['a','b','c'];
const grain={a:[0,98,72,443,474],b:[0,726,65,470,489],c:[1,672,661,535,554]};
const placement=[['seen-tray',-33.8,-21.1],['tested-bare',-21.8,-20.0],['apart',-11.0,-21.2]];
let art;
export function prepLamCustody() {
 art??=['hat','bong'].map(f=>picture('/assets/lam/'+f+'.webp'));
 return art.every(ready);
}
// Re-entrant, public, read-only. Refuse incomplete/contradictory snapshots:
// the base table alone owns seeds still on cloth and no hand is shown here.
export function lamCustodyLayout(v) {
 if(!v||v.active!==false||v.scene!=='counter'||!['held','kept'].includes(v.phase)||v.holding!==null||
    !Array.isArray(v.cloth)||v.cloth.some(f=>f?.grain)||!v.placeOf||
    Object.keys(v.placeOf).length!==species.length||
    !species.every(id=>placement.some(([bin])=>v.placeOf[id]===bin)))return null;
 return placement.map(([bin,x,y])=>({bin,x,y,ids:species.filter(i=>v.placeOf[i]===bin)})).filter(r=>r.ids.length);
}
function ellipse(g,x,y,w,h,fill) {
 g.fillStyle=fill;g.beginPath();g.ellipse(x,y,w,h,0,0,Math.PI*2);g.fill();
}
function swatch(g){
 g.beginPath();g.moveTo(-6.2,-4.25);g.lineTo(5.75,-3.55);g.lineTo(6.2,3);
 g.lineTo(-5.9,3.35);g.closePath();
}
function paper(g,bin) {
 ellipse(g,.6,3.3,6.7,1.7,'#46271450');
 swatch(g);g.fillStyle='#8b653b';g.fill();
 g.translate(0,-.7);
 swatch(g);
 const p=g.createLinearGradient(0,-4,0,4);
 p.addColorStop(0,'#f6dfab');p.addColorStop(1,'#cfaa73');
 g.fillStyle=p;g.fill();
 g.strokeStyle='#906844';g.lineWidth=.4;g.stroke();
 if(bin==='seen-tray'){
  g.globalAlpha*=.8;g.drawImage(art[1],53,20,532,606,-4.8,-3.1,3.3,4.2);g.globalAlpha/=.8;
 }
}
function apart(g) {
 ellipse(g,.45,3.7,6.4,1.55,'#3b261357');
 const p=g.createLinearGradient(0,-5,0,5);
 p.addColorStop(0,'#7b582e');p.addColorStop(.46,'#d8a669');p.addColorStop(1,'#59351b');
 // Use the existing woven mother tray as the sampled texture; slight
 // foreshortening makes it a small open keeper on the edge of the table.
 ellipse(g,0,.45,6.2,3.55,p);
 g.drawImage(art[0],54,662,519,572,-6.25,-3.65,12.5,7.4);
}
export function drawLamCustody(g,v,{light='day'}={}) {
 const bins=lamCustodyLayout(v);
 if(!bins||!prepLamCustody())return false;
 g.save();
 g.translate(22.36,-7.36);
 // Match table light: no glowing text/colors, and no motion if duty is off.
 if('filter' in g&&light!=='day')g.filter=light==='night'?'brightness(.56) saturate(.70)':light==='dusk'?'brightness(.82) saturate(.90)':'brightness(.90)';
 for(const {bin,x,y,ids} of bins){
  g.save();g.translate(x,y);g.rotate(.113);g.scale(.89,.64);
  g.save();if(bin==='apart')apart(g);else paper(g,bin);g.restore();
  for(const [index,id] of ids.entries()){
   const [i,sx,sy,sw,sh]=grain[id],dx=bin==='seen-tray'?(ids.length===1?1.35:-1.1+index*2.95):(index-(ids.length-1)/2)*3.4;
   ellipse(g,dx+.45,1.6,1.85,.68,'#51372378');
   g.drawImage(art[i],sx,sy,sw,sh,dx-1.9,-2.6,3.8,4.4);
  }
  g.restore();
 }
 g.restore();
 return true;
}
