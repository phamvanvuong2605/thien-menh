// Isolated motion blocking. There is NO link to a game model, journal or claims.
// Pixels are drawn from two independent original paintings; ancestry is checked
// through a synthetic physical lot of 12 seeds (3 scoops of 4) only.
export const BYPASS_GATE=false;
const S=.05,BASE=[578,1414],J=[[385,404],[255,599],[109,941]],N=J.map(([x,y])=>[(x-BASE[0])*S,(y-BASE[1])*S]);
const hold=[(769-BASE[0])*S,(794-BASE[1])*S],bagW=18,bagH=18.5;
const sack={left:hold[0]-1100*bagW/1254,top:hold[1]-185*bagH/1254};
export const open=[sack.left+620*bagW/1254,sack.top+282*bagH/1254];
const hypot=(x,y)=>Math.hypot(x,y),L1=hypot(N[0][0]-N[1][0],N[0][1]-N[1][1]),L2=hypot(N[1][0]-N[2][0],N[1][1]-N[2][1]);
const clamp=(x,a=0,b=1)=>Math.max(a,Math.min(x,b)),ease=x=>{const t=clamp(x);return t*t*(3-2*t)},lerp=(a,b,t)=>a+(b-a)*t;
const mix=(a,b,t)=>a.map((p,i)=>lerp(p,b[i],t)),angle=(a,b)=>Math.atan2(b[1]-a[1],b[0]-a[0]),polar=(r,a)=>[r*Math.cos(a),r*Math.sin(a)];
const scoopX=-5.25,scoopY=2.0;
const scoopLength=hypot(scoopX,scoopY),startAngle=Math.atan2(scoopY,scoopX),endAngle=Math.atan2(2.7,4.9);
const finalVector=polar(scoopLength,endAngle);
const receive=[open[0]-finalVector[0],open[1]-6.0-finalVector[1]];
export const basketFloor=[N[2][0]+scoopX,N[2][1]+scoopY+16];
export const basketMouth=[basketFloor[0],basketFloor[1]-16];
export const rimHeight=16,capacity=12,activeSeconds=9;
function solve(to){
 const from=N[0],v=to.map((z,i)=>z-from[i]),d=Math.hypot(...v);
 if(!d||d>L1+L2+1e-6||d<Math.abs(L1-L2)-1e-6)throw Error('Unreachable grip '+JSON.stringify({to,d,L1,L2}));
 const theta=Math.atan2(v[1],v[0])+Math.acos(clamp((d*d+L1*L1-L2*L2)/(2*d*L1),-1,1));
 const elbow=polar(L1,theta).map((x,i)=>x+from[i]);
 return {to,elbow,shoulder:theta-angle(N[0],N[1]),forearm:angle(elbow,to)-angle(N[1],N[2])};
}
const start=[-20.7,-27.8];
const mid=[-15.4,-28.8],across=[-8.9,-32.4];
const scoopLocal=(g,pour)=>{const d=polar(scoopLength,lerp(startAngle,endAngle,pour));return [g[0]+d[0],g[1]+d[1]]};
export function statusAt(t){
 const z=clamp(t,0,activeSeconds),cycle=Math.min(2,Math.floor(z/3)),s=z-cycle*3;
 let grip=start,tilt=0;
 if(s<.50){
   grip=mix(start,N[2],ease(s/.50));
 }else if(s<.92){
   grip=mix(N[2],mid,ease((s-.50)/.42));
 }else if(s<1.32){
   grip=mix(mid,across,ease((s-.92)/.40));tilt=.10*ease((s-.92)/.40);
 }else if(s<1.72){
   grip=mix(across,receive,ease((s-1.32)/.40));tilt=.1+.80*ease((s-1.32)/.40);
 }else if(s<2.43){
   grip=receive;tilt=.90+.10*ease((s-1.72)/.15);
 }else{
   const q=ease((s-2.43)/.57);
   grip=mix(receive,start,q);tilt=1-q;
 }
 const r=solve(grip),b=scoopLocal(grip,tilt);
 const inScoop=[],inAir=[],inBag=[],inBasket=[];
 for(let i=0;i<capacity;i++){
  const k=Math.floor(i/4),j=i%4,loc=t-k*3,a=1.92+j*.078,bottom=a+.25;
  if(loc<.50)inBasket.push(i);
  else if(loc<a)inScoop.push(i);
  else if(loc<bottom){
   const u=(loc-a)/.25,dx=(j-1.5)*.46;
   const px=lerp(b[0]+dx,open[0]+dx*.5,u),py=lerp(b[1]-.70,open[1]+.56,u*u);
   inAir.push({id:i,x:px,y:py});
  }else inBag.push(i);
 }
 return {t:z,...r,b,tilt,inBasket,inScoop,inAir,inBag,phase:s<.50?'approach':s<1.72?'lift':s<2.43?'pour':'release'};
}
function path(q){return new Path2D(q)}
let masks;
function cutouts(){
 if(masks)return masks;
 // Align to the actual painting; join underneath the cuff and the shoulder's
 // darkest value. These are Canvas rendering masks, not overwritten images.
 masks={
  torso:path('M0 0 H1086 V1448 H0 V980 H287 L337 791 L346 746 L365 693 L380 629 L363 549 L373 528 Q388 501 396 448 Q427 365 393 326 L332 327 L304 366 H0 Z'),
  arm:path('M321 333 Q402 307 421 375 Q450 427 399 484 L365 540 L328 584 Q305 625 265 626 L190 595 L196 525 L251 397 Z'),
  fore:path('M180 539 Q253 516 314 555 Q350 587 332 646 L283 701 L242 755 L217 794 L173 833 L165 914 L138 960 L40 969 L43 815 L100 758 L126 646 Z'),
  farGrip:path('M860 652 L854 706 Q846 725 827 764 Q822 801 791 821 L757 835 L718 820 L739 791 L719 778 L745 735 L789 711 L799 671 Z'),
 };
 return masks;
}
function oval(g,x,y,w,h,f){
 g.save();g.fillStyle=f;g.beginPath();g.ellipse(x,y,w,h,0,0,Math.PI*2);g.fill();g.restore();
}
function stroke(g,color,width,...points){
 g.save();g.strokeStyle=color;g.lineWidth=width;g.beginPath();g.moveTo(...points[0]);for(const p of points.slice(1))g.lineTo(...p);g.stroke();g.restore();
}
const hint=i=>{const r=Math.sqrt(i+1),a=i*2.399963;return [Math.sin(a)*r*.89,Math.cos(a)*r*.54]};
function grain(g,x,y,i,s=1){oval(g,x,y,.81*s,.52*s,i%3?'#d4aa6a':'#fae5ac')}
function basket(g,r){
 const [x,y]=basketFloor;
 g.save();g.translate(x,y);
 oval(g,1,0,16,4,'#13181073');
 const b=g.createLinearGradient(-15,0,15,0);
 for(const [u,c] of [[0,'#613b21'],[.28,'#ffca7b'],[.64,'#b68040'],[1,'#543626']])b.addColorStop(u,c);
 g.fillStyle=b;g.beginPath();g.moveTo(-14,-16);g.lineTo(-12,-3);g.quadraticCurveTo(0,3,12,-3);g.lineTo(14,-16);g.fill();
 for(let i=-11;i<=11;i+=2)stroke(g,'#4935219c',.7,[i*1.13,-15],[i,-2]);
 for(let i=-13;i<=-5;i+=2.3)stroke(g,'#ffc88379',.8,[-12,i],[0,i+2],[12,i]);
 oval(g,0,-16,14.5,4,'#e4b46b');oval(g,0,-16,13,3.1,'#412d21');
 for(const [j,i] of r.inBasket.entries()){
  const [x,y]=hint(j);grain(g,x*2.7,-16.8+y*.8,i,1.05);
  if(j%3===0)grain(g,x*2.7+.8,-16.8+y*.8+.5,(i+1)%12,.63);
 }
 stroke(g,'#731c11',3.3,[-13,-12],[-2,-10],[7,-10],[13,-12]);
 stroke(g,'#e95839',1.8,[-13,-13],[-2,-11],[6,-11],[13,-13]);
 stroke(g,'#c43922',2.3,[3,0],[4,-11],[9,-3],[4,-11],[1,-13],[1,-10],[8,-14],[9,-11],[5,-12]);
 g.restore();
}
function scoop(g,r,alpha=1){
 const [x,y]=r.b, [sx,sy]=r.to;
 g.save();g.globalAlpha=alpha;
 stroke(g,'#503b25',1.55,[sx,sy],[x,y]);stroke(g,'#b48b53',.60,[sx,sy-.2],[x,y-.18]);
 g.translate(x,y);g.rotate(.05+.42*r.tilt);
 oval(g,.14,.58,3.55,1.66,'#6b411e');oval(g,0,-.15,3.25,1.43,'#ab7646');oval(g,0,.03,2.61,1.10,'#6e492b');
 for(const [j,i] of r.inScoop.entries()){const [x,y]=hint(j);grain(g,x*.7,y*.6,i,.77)}
 g.restore();
}
function part(g,im,clip,world=null,anchor=null,a=0){
 g.save();
 if(world){g.translate(...world);g.rotate(a);g.scale(S,S);g.translate(-anchor[0],-anchor[1]);}
 else{g.scale(S,S);g.translate(-BASE[0],-BASE[1]);}
 g.clip(clip);g.drawImage(im,0,0);g.restore();
}
export function paintPose(g,art,r,{paintBasket=null,afterBasket=null}={}){
 const m=cutouts();
 g.save();g.imageSmoothingEnabled=true;g.imageSmoothingQuality='high';
 oval(g,0,1.9,16.1,3.75,'#1b181355');oval(g,-9.1,.42,4.6,1.1,'#201b1170');oval(g,10,-1.11,5.16,1.31,'#201b1170');
 part(g,art.carrier,m.torso);
 drawBasketLayer(g,r,paintBasket,afterBasket);
 g.drawImage(art.bag,sack.left,sack.top,bagW,bagH);
 // The authored open mouth remains still. Seed art is clipped behind the lip,
 // never printed on cloth; at macro this is only dark-to-warm value change.
 g.save();g.beginPath();g.ellipse(open[0],open[1]-.05,4.52,1.1,-.17,0,Math.PI*2);g.clip();
 for(const [j,i] of r.inBag.entries()){
  const [x,y]=hint(j);grain(g,open[0]+x,open[1]+y*.36,i,.70);
 }
 g.restore();
 part(g,art.carrier,m.farGrip);
 for(const q of r.inAir)grain(g,q.x,q.y,q.id,.83);
 scoop(g,r);
 part(g,art.carrier,m.arm,N[0],J[0],r.shoulder);
 part(g,art.carrier,m.fore,r.elbow,J[1],r.forearm);
 g.restore();
 return r;
}

// Isolated timed lab only. Native hosts use paintPublic through the guarded pose controller.
export function paint(g,art,t){return paintPose(g,art,statusAt(t));}

export function drawCarrierBody(g,im,r){
 const m=cutouts();
 g.save();g.imageSmoothingEnabled=true;g.imageSmoothingQuality='high';
 part(g,im,m.torso);
 part(g,im,m.farGrip);
 part(g,im,m.arm,N[0],J[0],r.shoulder);
 part(g,im,m.fore,r.elbow,J[1],r.forearm);
 g.restore();
}
export function armPoseFor(to){return solve(to)} 
export const clasp=hold;
export const restFeet=[[-11.55,1.05],[13.15,-1.20]];
function drawBasketLayer(ctx,r,paintBasket,afterBasket){
 if(paintBasket){ctx.save();ctx.translate(...basketFloor);paintBasket(ctx,r.inBasket.length);ctx.restore();}
 else basket(ctx,r);
 if(afterBasket){ctx.save();ctx.translate(...basketFloor);afterBasket(ctx);ctx.restore();}
}
export function drawTransitionBasket(ctx,v,afterBasket=null,paintBasket=null){
 drawBasketLayer(ctx,{inBasket:Array.from({length:v.redBasket},(_,i)=>i)},paintBasket,afterBasket);
}
export function drawTransitionScoop(ctx,grip,pos,angle=0){
 scoop(ctx,{to:grip,b:pos,tilt:angle,inScoop:[]},1);
}
