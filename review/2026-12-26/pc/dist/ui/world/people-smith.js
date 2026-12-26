// Articulated cutout rig. Coordinates are local pixels of the painted V4.1 atlas,
// not new locations, collision masks, time or game states. The feet and anvil
// keep the same anchors even while the shoulder transfers weight to the blow.
const SIZE_X=384,SIZE_Y=512;
const ink=new Map();
function cut(ctx,img,frame,outline){
  if(!ink.has(outline))ink.set(outline,new Path2D(outline));
  ctx.save();ctx.clip(ink.get(outline));
  ctx.drawImage(img,(frame%4)*SIZE_X,Math.floor(frame/4)*SIZE_Y,SIZE_X,SIZE_Y,0,0,SIZE_X,SIZE_Y);ctx.restore();
}
const skirt='M100 220 L205 220 L245 218 L263 251 L254 257 L300 346 L310 510 L88 510 Z';
const body='M137 123 Q144 114 166 94 L208 94 L251 109 L252 177 L247 220 L254 261 L130 260 L152 223 L137 177 Z';
const head='M132 89 L162 36 L174 25 L190 23 L242 20 L246 108 L222 104 L213 128 L201 131 L168 108 L164 93 L143 101 L132 96 Z';
const sleeve='M86 199 L91 166 L107 125 Q144 96 162 121 Q172 136 171 151 Q164 186 143 200 Q139 213 111 211 Q94 211 85 199 Z';
const forearm='M145 228 Q147 208 169 208 Q181 209 184 222 C184 239 194 242 200 258 L213 275 Q202 293 190 295 L172 273 C153 257 143 240 146 229 Z';
const grip='M178 302 L195 301 L195 292 L208 279 Q229 281 239 301 L260 301 L264 283 L297 281 L300 330 L266 335 L261 316 L238 316 Q235 330 206 325 L195 318 L176 318 Z';
const offhand='M224 116 L282 122 L306 233 L309 242 L302 258 L285 264 L278 262 L274 246 L266 237 L239 180 Z';
const tongs='M267 258 L277 242 L290 239 L309 250 L321 260 L374 254 L377 283 L268 286 Z';
// Seconds; elbow, grip, hammer pitch (degrees), bend and chin. A brief
// preparation precedes the accelerated downstroke. Hold contact for the
// existing 160 ms shared visual/audio gate; rebound and unload separately.
const keys=[
  [0,108,208,184,247,-38,0,0],
  [.24,105,209,181,244,-40,-.03,.08],
  [.63,92,180,159,182,-54,-.1,.18],
  [.95,88,141,136,103,-61,-.12,.27],
  [1.22,83,133,115,88,-56,-.12,.21],
  [1.38,84,131,119,86,-53,-.04,.18],
  [1.50,105,151,173,104,-48,.12,.34],
  [1.59,127,183,218,189,-32,.62,.73],
  [1.68,159,226,218,307,0,1,1],
  [1.84,159,226,218,307,0,1,1],
  [1.96,151,207,212,270,-8,.82,.98],
  [2.17,150,219,205,292,-4,.81,1],
  [2.58,137,225,202,289,-9,.61,.98],
  [2.97,117,216,189,260,-25,.17,.45],
  [3.4,108,208,184,247,-38,0,0],
];
export function smithKeys(seconds){
  const t=Math.min(3.4,Math.max(0,seconds));
  let i=0;while(i+2<keys.length&&t>=keys[i+1][0])i++;
  const a=keys[i],b=keys[i+1],dt=b[0]-a[0],u=(t-a[0])/dt;
  const c=keys[Math.max(0,i-1)],d=keys[Math.min(keys.length-1,i+2)];
  // Shape-preserving Hermite; zero slope at an extremum, never overshoot
  // the steel or flicker at the transition between grip and release.
  return a.slice(1).map((v,j)=>{
    const k=j+1,w=b[k],s=(w-v)/dt;
    if(s===0)return v;
    const blend=(m,n)=>m*n>0?2*m*n/(m+n):0;
    const l=i===0?0:blend((v-c[k])/(a[0]-c[0]),s);
    const r=d===b?0:blend(s,(d[k]-w)/(d[0]-b[0]));
    return v+(w-v)*(3-2*u)*u*u+dt*u*(1-u)*((1-u)*l-u*r);
  });
}
function bone(ctx,img,frame,mask,px,py,qx,qy,x,y,u,v){
  const a=Math.atan2(qy-py,qx-px),b=Math.atan2(v-y,u-x);
  const stretch=Math.hypot(u-x,v-y)/Math.hypot(qx-px,qy-py);
  ctx.save();ctx.translate(x,y);ctx.rotate(b);ctx.scale(stretch,1);
  ctx.rotate(-a);ctx.translate(-px,-py);cut(ctx,img,frame,mask);ctx.restore();
}
export function smithRig(ctx,img,seconds){
  const [ex,ey,hx,hy,deg,bend,look]=smithKeys(seconds);
  // Torso as a hip-anchored plane. The other arm, always behind the
  // apron, places the tool over the same workpiece as the falling hammer.
  const sx=139+16*bend,sy=143+13*bend;
  ctx.save();ctx.translate(233,135);ctx.scale(1,1.16);ctx.translate(-233,-135);
  cut(ctx,img,3,offhand);ctx.restore();
  ctx.save();ctx.translate(291,283);ctx.rotate(.71);ctx.scale(.83,1);ctx.translate(-295,-261);cut(ctx,img,3,tongs);ctx.restore();
  cut(ctx,img,3,skirt);
  ctx.save();ctx.translate(189,247);ctx.transform(1,0,-.15*bend,1-.10*bend,0,0);
  ctx.translate(-189,-247);cut(ctx,img,3,body);
  ctx.translate(182,100);ctx.rotate(.19+.39*look);ctx.translate(-182,-100);
  cut(ctx,img,3,head);ctx.restore();
  bone(ctx,img,0,sleeve,139,143,111,208,sx,sy,ex,ey);
  bone(ctx,img,5,forearm,163,227,217,303,ex,ey,hx,hy);
  ctx.save();ctx.translate(hx,hy);ctx.rotate(deg*Math.PI/180);ctx.translate(-218,-307);
  cut(ctx,img,5,grip);ctx.restore();
}
