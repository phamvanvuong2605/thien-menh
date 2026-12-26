// Thanh Vân: source poses 0 and 2 are intact. Re-assemble articulated
// layers from the current outfit at run time, rather than stretching an
// 8-frame sheet where the passing legs and trailing hems were corrupted.
const tau=Math.PI*2;
const W=280,H=364,origin=359,scale=98/H;
const paths=new Map();
function cut(ctx,img,rear,index,mask){
  if(!paths.has(mask))paths.set(mask,new Path2D(mask));
  ctx.save();ctx.clip(paths.get(mask));
  ctx.drawImage(img,W*index,rear?H:0,W,H,0,0,W,H);ctx.restore();
}
const torso=[
  'M22 0 L183 0 L182 94 L178 141 L176 184 L179 199 L98 204 L83 197 L96 159 L95 107 L89 99 L83 98 L82 88 L23 87 Z',
  'M20 0 L237 0 L192 81 L177 91 L170 116 L178 161 L180 205 L100 205 L120 143 L99 99 L52 99 Z'
];
const near=[
  'M10 130 L86 109 Q112 75 126 115 L111 153 L96 174 L79 190 L78 217 L25 213 Z',
  'M157 115 Q169 91 190 90 L267 143 L254 186 L215 182 L185 189 L178 156 Z'
];
const far=[
  'M171 92 Q201 87 253 149 L248 190 L186 199 L175 182 L165 111 Z',
  'M32 120 L101 99 L119 136 L97 177 L79 190 L74 209 L47 209 L39 154 Z'
];
const robe=[
  'M1 202 L73 218 L104 162 L175 165 L203 207 L240 270 L222 289 L200 289 L178 300 L152 318 L126 318 L105 308 L82 293 L65 295 L53 314 L4 300 Z',
  'M5 198 L76 212 L117 157 L177 157 L181 192 L239 269 L214 281 L182 300 L146 315 L116 318 L101 307 L64 286 L49 309 L2 293 Z'
];
const sole='M109 319 L129 319 L132 329 L155 346 L155 364 L101 364 Z';
const shin='M185 301 L201 293 L205 295 L219 319 L204 328 L196 322 Z';
// Return world-unit foot offsets. In the support phase s(u)=.25-u,
// which cancels root motion exactly on a straight trajectory. Both ends
// of the swing meet it with the same velocity. Opposite leg is offset π.
export function strideFeet(progress,stepVec,running=false,local=false) {
  const t=((progress/tau)%1+1)%1;
  const length=local?.92:running?1.62:1.20;
  const vx=Math.abs(stepVec?.x??43),vy=stepVec?.y??23;
  const spread=Math.max(0,1-vx/61);
  return [0,1].map(i=>{
    const u=(t+i*.5)%1,s=Math.max(0,2*u-1);
    const orbit=length*(.25-u+s*s*(3-2*s));
    const sign=i===1?-1:1;
    const x=vx*orbit+sign*(.3+spread*(local?3.5:4.9));
    const groundY=vy*orbit-sign*(1-spread)*2.0;
    const lift=Math.sin(s*Math.PI)**2*(local?5.3:running?13:7.4);
    return {x,y:groundY-lift,groundY,lift,s,planted:s===0};
  });
}
function boot(ctx,img,foot,side) {
  const x=140+foot.x/scale,y=origin+foot.y/scale;
  const lean=(x-140)/99;
  const angle=.28*Math.sin(foot.s*tau);
  const topX=140+12*(side?-1:1),topY=238;
  const lowerX=x-9*lean,lowerY=y-19;
  const dx=lowerX-topX,dy=lowerY-topY;
  ctx.save();ctx.translate(topX,topY);
  ctx.rotate(Math.atan2(dy,dx)-Math.PI/2);
  ctx.scale(1.53,Math.hypot(dx,dy)/29);ctx.rotate(.52);
  ctx.translate(-193,-297);cut(ctx,img,false,0,shin);ctx.restore();
  ctx.save();ctx.translate(x,y);ctx.scale(1.18,1.05);
  ctx.rotate(angle);
  ctx.transform(1,0,lean*.48,1,0,0);
  ctx.translate(-119,-359);

  cut(ctx,img,false,2,sole);ctx.restore();
}
function arm(ctx,img,rear,front,angle){
  const x=rear?(front?180:106):(front?111:174),y=rear?106:104;
  ctx.save();ctx.translate(x,y);ctx.rotate(angle);ctx.translate(-x,-y);
  cut(ctx,img,rear,0,(front?near:far)[+rear]);ctx.restore();
}
export function travelRig(ctx,img,rear,progress,feet,running=false){
  const swing=Math.cos(progress-.2),weight=Math.sin(progress*2-.5);
  const sway=.014*Math.sin(progress+.4);
  const lift=(running?8:4)*Math.cos(progress*2-.5);
  // The farther sleeve runs behind the torso and the closest cuff
  // occludes the sash. Only the cloth stretches, never the contact boot.
  for(const i of [0,1])boot(ctx,img,feet[i],i);
  ctx.save();ctx.translate(140,168+lift);ctx.rotate(sway+(running?.12:0));ctx.translate(-140,-168);
  const q=(rear?1-swing:1+swing)*.5;
  arm(ctx,img,rear,false,(rear?-.78:.54)*q);
  cut(ctx,img,rear,0,torso[+rear]);
  ctx.save();ctx.translate(140,169);
  const amplitude=running?1.06:.88;
  ctx.transform(amplitude+.085*Math.cos(progress*2),.013*weight,
    .05*Math.sin(progress*2-.6)-(running?.067:0),1+.012*weight,0,0);
  ctx.translate(-140,-169);cut(ctx,img,rear,0,robe[+rear]);
  ctx.restore();arm(ctx,img,rear,true,(rear?.74:-.82)*q);
  ctx.restore();
}
