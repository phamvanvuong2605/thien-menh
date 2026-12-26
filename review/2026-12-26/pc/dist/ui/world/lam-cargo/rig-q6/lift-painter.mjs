import {pose,support} from '../rig-q5/lift.mjs';
import {upright} from '../rig-q5/upright.mjs';
import {buildBridge,slot} from '../rig-q5/registered.mjs';
import {basket} from './basket-native.mjs';
const cutPath='M67 50 H352 V202 Q381 226 405 295 L453 361 L508 426 V502 L468 544 L470 718 L432 885 L295 887 L278 719 L290 644 L301 577 L266 578 L239 591 L189 582 L119 591 L92 577 L112 541 L130 503 L138 462 L148 448 L158 397 L186 375 L171 332 L135 300 L96 274 L86 231 Z M34 724 H231 L217 852 H30 Z';
const sleeveHole='M0 0 H1774 V887 H0 Z M365 254 Q391 274 380 340 Q371 416 349 483 Q330 536 298 600 Q284 626 250 625 L231 616 Q245 568 254 529 L266 476 Q258 461 269 441 Q273 391 285 344 Q303 285 331 268 Z';
let torso,sleeveMask;
const oval=(g,x,y,rx,ry,color)=>{
 g.fillStyle=color;g.beginPath();g.ellipse(x,y,rx,ry,0,0,Math.PI*2);g.fill();
};
const dir=(a,b)=>Math.atan2(b.y-a.y,b.x-a.x);
const dist=(a,b)=>Math.hypot(b.x-a.x,b.y-a.y);
const arms=[
 [{x:128,y:36},{x:66,y:146},{x:78,y:266}],
 [{x:75,y:35},{x:122,y:155},{x:46,y:266}]
];
function arm(g,img,from,to,sp,clip){
 const a=from[sp],b=from[sp+1],c=to[sp],d=to[sp+1],length=dist(c,d)/dist(a,b);
 g.save();
 g.translate(c.x,c.y);g.rotate(dir(c,d));g.scale(length,.077);g.rotate(-dir(a,b));g.translate(-a.x,-a.y);
 g.beginPath();
 if(clip==='tip')g.ellipse(b.x,b.y,30,34,0,0,Math.PI*2);
 else if(sp===0)g.rect(0,0,img.naturalWidth,b.y+8);
 else g.rect(0,a.y-8,img.naturalWidth,img.naturalHeight-a.y+8);
 g.clip();g.drawImage(img,0,0);g.restore();
}
export function firstBody(g,img,p){
 // Fixed stance from a single crouch cell. Rear shin and trousers are
 // reconstructed/obscured below the old basket; shoe bottom remains exact.
 g.save();g.scale(-.086,.086);g.translate(-247,-866);
 g.save();g.beginPath();g.moveTo(98,588);g.bezierCurveTo(140,562,235,561,287,579);g.quadraticCurveTo(314,625,269,670);g.lineTo(198,740);g.quadraticCurveTo(131,764,103,720);g.quadraticCurveTo(91,650,98,588);g.clip();
 g.drawImage(img,318,531,97,176,91,559,225,189);g.restore();
 // Paint trousers and the hidden cream undershirt from the original
 // study; the near sleeve plate and far arm replace pose-only cutoffs.
 g.save();g.beginPath();g.moveTo(188,242);g.lineTo(364,262);g.lineTo(424,410);g.lineTo(356,509);g.lineTo(153,481);g.lineTo(154,389);g.lineTo(181,340);g.closePath();g.clip();
 g.drawImage(img,198,329,85,106,142,237,284,270);g.restore();
 g.save();g.beginPath();g.moveTo(238,490);g.quadraticCurveTo(295,472,363,463);g.lineTo(356,605);g.lineTo(298,634);g.lineTo(220,608);g.closePath();g.clip();g.drawImage(img,347,525,66,111,205,461,169,180);g.restore();
 torso??=new Path2D(cutPath);sleeveMask??=new Path2D(sleeveHole);
 g.clip(torso);g.clip(sleeveMask,'evenodd');g.drawImage(img,0,0);g.restore();
}
// One premultiplied body texture, warped with the same material map used
// by the shoulder/hip/knee landmarks. No independently fading body cels.
let rig;
export function compileBody(img){return buildBridge(g=>firstBody(g,img),g=>upright(g,img));}
export const bakeFrames=61,bakeCols=8;
function oneSkin(g,art,p,slotIndex){
 const baked=art.bridge,cw=slot.w*slot.s,ch=slot.h*slot.s;
 if(slotIndex!==null&&baked?.naturalWidth===cw*bakeCols&&baked.naturalHeight===ch*8){
  const x=(slotIndex%bakeCols)*cw,y=Math.floor(slotIndex/bakeCols)*ch;
  g.drawImage(baked,x,y,cw,ch,-slot.cx,-slot.cy,slot.w,slot.h);
 }else{
  rig??=compileBody(art.body);
  rig(g,p.extend,p.load);
 }
}

export function drawLamLift(g,art,t,{debug=false,night=false,handsOverride=null,hideBasket=false}={}){
 const cell=art.bridge?Math.round(Math.min(1,Math.max(0,t))*(bakeFrames-1)):null;
 const p=pose(cell===null?t:cell/(bakeFrames-1));
 if(handsOverride&&handsOverride.length===2)p.arm=p.arm.map((line,i)=>{
  const [S,E,H]=line,P=handsOverride[i];
  const u=Math.hypot(P.x-H.x,P.y-H.y);
  if(u===0)return line;
  return [S,{x:E.x+(P.x-H.x)*.30,y:E.y+(P.y-H.y)*.30},P];
 });
 oval(g,0,1.8,16,4,'#221d15a0');
 for(const v of p.support)oval(g,v.x,v.y,5.5,1.75,'#251d15aa');
 const source=pose(0).a;
 // Ground contact precedes the actor depth pass. The basket's projected
 // off-ground height never darkens the painted pants at a later layer.
 if(!hideBasket&&p.extend>0)oval(g,p.a.x+2,source.y+2,15+p.extend*2.5,3+p.extend*.9,'rgba(20,24,16,.25)');
 else if(!hideBasket)oval(g,source.x+1,source.y,16,4,'#13181073');
 oneSkin(g,art,p,cell);
 for(let i=0;i<2;i++){arm(g,art.arms[i],arms[i],p.arm[i],0);arm(g,art.arms[i],arms[i],p.arm[i],1);}
 if(!hideBasket){g.save();g.translate(p.a.x,p.a.y);basket(g,false,night,false,12,false);g.restore();}
 for(let i=0;i<2;i++)arm(g,art.arms[i],arms[i],p.arm[i],1,'tip');
 if(debug){
  for(let i=0;i<2;i++){
   for(const [j,v] of p.arm[i].entries())oval(g,v.x,v.y,.67,.67,j===2?'#6edba0':'#ffa900');
   oval(g,p.support[i].x,p.support[i].y,.67,.67,'#6edba0');
   oval(g,p.knees[i].x,p.knees[i].y,.63,.63,'#f0b2a2');
  }
 }
 return p;
}
