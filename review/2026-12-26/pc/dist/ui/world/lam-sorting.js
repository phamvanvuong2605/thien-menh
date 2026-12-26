// Lâm · same place, two depth passes. Both take the existing counterPixel
// (project(8.55,14.92)) as their origin. The host owns ALL motion timing and
// passes a public view only. No second actor, sample truth, storage or timers.
import {picture,ready} from './artwork.js';
const S=.046,ex=305,ey=566,tx=70,ty=722,ox=620,oy=1453;
const baseX=22.36,baseY=-7.36; // exact projected offset to work(8.65,14.5)
const atlas={a:[2,98,72,443,474],b:[2,726,65,470,489],c:[3,672,661,535,554]};
const files=['lam-sap','ban-sap','hat','bong'];
let art,paths;
export function prepLamSorting(){
 if(!art)art=files.map(k=>picture('/assets/lam/'+k+'.webp'));
 return art.every(ready);
}
const clamp=x=>Math.min(1,Math.max(0,x));
function ramp(x){const u=clamp(x);return u*u*(3-2*u)}
function skin(){
 if(paths)return paths;
 const body=new Path2D('M0 0 H1039 V1514 H0 V787 H330 V659 Q350 592 293 563 Q267 530 229 527 H0 Z');
 const sleeve=new Path2D('M0 514 H216 Q257 477 303 487 Q352 504 374 563 L378 611 L364 656 L331 780 H0 Z');
 return paths={body,sleeve};
}
function fingerAt(lift){
 const a=-.36+lift*1.68,c=Math.cos(a),d=Math.sin(a),skew=lift*.021;
 const x=ex+c*(tx-ex)-d*(ty-ey),y=ey+d*(tx-ex)+c*(ty-ey);
 return {x:(x-ox+skew*(y-oy))*S,y:(y-oy)*S,angle:a,skew};
}
const contact=fingerAt(0),clothY=contact.y+4.7;
const top={x:-51.65,y:clothY-325*.05,w:1312*.041,h:882*.05};
const tip=(f)=>({x:f.x,y:f.y+2.04});
export function lamSortingPose(v,progress=1){
 const event=v?.last??{},u=clamp(progress),f=v?.cloth?.[v.cursor],holding=v?.holding,here=f?.grain;
 // In the macro view the lift and set-down have separate approach and release.
 // Here the seed remains at the pinch point until the cloth bears its weight.
 let lift=holding?1:.20,carrier=holding,ground=here;
 if(event.actor==='lam'&&event.type==='place'&&here===event.grain){
  lift=u<.55?1-ramp(u/.55):.20*ramp((u-.55)/.45);
  if(u<.55){carrier=here;ground=null}
 }else if(event.actor==='lam'&&event.type==='lift'&&holding===event.grain){
  lift=u<.32?.20*(1-ramp(u/.32)):ramp((u-.32)/.68);
  if(u<.32){ground=holding;carrier=null}
 }else if(event.actor==='lam'&&event.type==='pick'&&holding===event.grain){
  lift=.20+.80*ramp(u);
 }else if(!holding&&['set-by-fresh-mark','set-by-bare-test','isolate'].includes(event.type)){
  lift=1-.80*ramp(u);
 }
 const finger=fingerAt(lift);
 return {lift,finger,carrier,ground,seed:carrier?tip(finger):ground?tip(contact):null,surface:{x:contact.x,y:clothY}};
}
function oval(g,x,y,w,h,col){
 g.save();g.fillStyle=col;g.beginPath();g.ellipse(x,y,w,h,0,0,Math.PI*2);g.fill();g.restore();
}
const shade=(g,x,y,w,h,o)=>oval(g,x,y,w,h,'rgba(29,18,9,'+o+')');
function setup(g,light){
 g.save();g.translate(baseX,baseY);g.imageSmoothingEnabled=true;g.imageSmoothingQuality='high';
 // The work duty normally occurs by day; only the furnishing remains at dusk.
 if('filter' in g&&light!=='day'){
   g.filter=light==='night'?'brightness(.56) saturate(.70)':light==='dusk'?'brightness(.82) saturate(.90)':'brightness(.90)';
 }
}
function part(g,p,arm){
 const {body,sleeve}=skin();
 g.save();g.scale(S,S);g.transform(1,0,p.finger.skew,1,0,0);g.translate(-ox,-oy);
 if(arm){g.translate(ex,ey);g.rotate(p.finger.angle);g.translate(-ex,-ey)}
 g.clip(arm?sleeve:body);g.drawImage(art[0],0,0);g.restore();
}
export function drawLamWorker(g,v,{progress=1,light='day'}={}){
 if(!prepLamSorting()||!v?.cloth||v.active===false)return false;
 setup(g,light);
 shade(g,0,0,15,4,.23);shade(g,-8,1,5.7,1.6,.34);shade(g,7,-.45,5.7,1.5,.32);
 part(g,lamSortingPose(v,progress),false);
 g.restore();return true;
}
function surface(g,v,u){
 // Keep the contact plane at source y=325. The frame under the silk and
 // the legs are foreshortened to meet this camera's ground at all four feet.
 const d=art[1];
 g.save();
 g.transform(1,.002/.041,0,1,0,-.002*(top.x/.041+731));
 g.drawImage(d,0,0,1312,625,top.x,top.y,top.w,31.25);
 const seam=top.y+31.25;
 g.drawImage(d,0,625,1312,257,top.x,seam-.11,top.w,7.40-seam+.11);
 g.drawImage(d,0,882,1312,317,top.x,7.40-.11,top.w,317*.022+.11);
 g.restore();
 // Cover the bright drop of the original plate with the actual V8 lotus leaf.
 // Only the public number of drops is visible. No model = no water or sample.
 g.drawImage(art[2],648,659,571,557,-40.55,-41.1,11.7,9.9);
 for(let i=0;i<(v?.dew??0);i++){
  const x=-35.94+2.74*i,y=-36.30+i*.59;
  oval(g,x,y,1.27,1.02,'#244640');oval(g,x+.18,y+.32,1,.53,'#96b68c');oval(g,x-.27,y-.31,.55,.47,'#e5fff7');
 }
 if(!v?.cloth)return;
 const e=v.last??{},now=v.cursor,stretch=e.type==='slide'?(now?1:-1)*(1-ramp(u)):0;
 for(const [i,f] of v.cloth.entries()){
  const j=i-now+stretch,x=contact.x+10.25*j+(v.sheltered?1.2:0),y=clothY-2.5+1.16*j;
  const front=i===now,kind=f.kind;
  const wet=front&&e.type==='catch-dew'?ramp(u):front&&e.type==='shake-dry'?1-ramp(u):kind==='D'?0:1;
  const ink=front&&e.type==='place'&&e.before==='F'&&kind==='E'?ramp((u-.50)/.43):
             front&&e.type==='shake-dry'&&e.before==='E'?1-ramp(u):kind==='E'?1:0;
  if(wet){
   const p=g.createRadialGradient(x,y,1,x,y,5.4);
   p.addColorStop(0,'rgba(28,100,76,'+wet*.34+')');
   p.addColorStop(.69,'rgba(28,100,76,'+wet*.29+')');
   p.addColorStop(1,'rgba(28,100,76,0)');
   oval(g,x,y,5.4,5.4,p);
   oval(g,x-3.3,y+1,.86,.75,'rgba(28,68,60,'+wet*.85+')');
   oval(g,x-3.6,y+.69,.50,.42,'rgba(236,255,244,'+wet+')');
  }
  if(ink){g.save();g.globalAlpha*=ink*.9;g.drawImage(art[3],53,20,532,606,x-4.2,y-4.6,8.4,9.4);g.restore()}
 }
}
function drawSeed(g,id,pos,elevation){
 if(!atlas[id])return;
 const [k,x,y,w,h]=atlas[id];
 shade(g,contact.x+1+elevation*1.4,clothY,2.8+elevation*1.7,1.1+elevation*.4,.40-elevation*.36);
 g.drawImage(art[k],x,y,w,h,pos.x-2.9,pos.y-2.8,5.8,5.6);
}
export function drawLamTable(g,v,{active=false,progress=1,light='day'}={}){
 if(!prepLamSorting())return false;
 const present=!!(active&&v?.cloth&&v.active!==false),style=lamSortingPose(v,present?progress:1);
 setup(g,light);
 shade(g,-24,10.4,25,6,.18);shade(g,-45.7,10.9,4,1.3,.37);shade(g,-14.1,14,4,1.4,.37);
 shade(g,-36.5,6.7,4,1.36,.28);shade(g,-4.3,10,4,1.45,.3);
 surface(g,v,present?clamp(progress):1);
 if(style.ground)drawSeed(g,style.ground,style.seed,0);
 if(present){
   if(style.carrier)drawSeed(g,style.carrier,style.seed,style.lift);
   part(g,style,true);
 }
 g.restore();return true;
}
