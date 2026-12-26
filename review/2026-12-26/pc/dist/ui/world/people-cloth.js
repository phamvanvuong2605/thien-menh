// A single stride solver, different construction for soft shoes under a
// full skirt, tucked boots, lanterns and a staff. All shapes are source-pixel
// measurements of the village atlas, not world or interaction coordinates.
const paths=new Map();
function cut(ctx,img,mask,rear=false,index=0) {
  if(!paths.has(mask))paths.set(mask,new Path2D(mask));
  ctx.save();ctx.clip(paths.get(mask));
  ctx.drawImage(img,index*280,rear?364:0,280,364,0,0,280,364);ctx.restore();
}
const outfits={
  elder:{
    robe:'M0 0 H275 V173 H208 L205 318 L203 322 L190 330 L181 333 L164 338 L159 345 L103 327 L94 314 L77 312 L54 299 L39 279 L0 281 Z',
    shoe:'M164 340 L190 332 L220 325 L225 355 L165 364 Z',
    joint:[178,359],staff:'M208 165 H232 V330 H205 Z'
  },
  keeper:{
    robe:'M0 0 H275 V150 H199 L188 205 L204 240 L213 308 L190 327 L179 333 L163 338 L133 336 L93 323 L70 316 L57 305 L0 294 Z',
    shoe:'M164 340 L185 332 L210 327 L227 348 L164 364 Z',
    joint:[177,359],lamp:'M198 149 H255 V290 H189 L199 240 L189 184 Z'
  },
  merchant:{
    hand:[179,132,-.13,.27,'M167 132 L177 107 L225 120 L250 216 L206 224 L194 193 L186 174 Z'],
    robe:'M0 0 H275 V112 L185 122 L184 159 L187 184 L191 225 L192 247 L181 241 L159 249 L136 252 L122 251 L116 259 L90 255 L81 250 H0 Z',
    shoe:'M168 325 L196 321 L238 346 L221 363 L166 364 Z',joint:[185,359],
    calf:'M150 295 L192 288 L204 333 L178 340 Z',axis:[173,298,188,331],
    thigh:'M119 257 L145 254 L173 251 L177 251 L210 282 L188 298 Q161 318 134 294 Z',hip:[144,252]
  },
  smith:{
    hand:[194,132,.02,.27,'M184 118 L197 103 L248 120 L253 226 L203 223 L197 176 L187 162 Z'],
    robe:'M0 0 H275 V109 L199 120 L188 156 L193 180 L200 201 L220 252 L190 274 L179 260 L169 265 L162 257 L155 252 L130 251 L121 250 L99 266 L81 258 L68 251 H0 Z',
    shoe:'M168 326 L197 322 L239 347 L223 362 L168 364 Z',joint:[186,359],
    calf:'M148 292 L191 287 L202 334 L178 339 Z',axis:[171,297,187,331],
    thigh:'M115 245 L177 239 L196 283 L194 296 C174 308 149 313 133 293 L119 275 Z',hip:[144,249]
  },
  ink:{
    near:[117,100,-.70,'M47 215 L45 137 L98 96 Q117 72 131 106 L129 134 L111 165 L100 182 L90 213 Z'],
    far:[168,104,.75,'M166 101 L182 93 L269 136 L253 189 L177 191 L170 159 Z'],
    robe:'M0 0 H280 V90 L177 97 L178 130 L171 153 L178 183 L190 205 L280 238 V270 L211 301 L203 303 L183 315 L153 333 L123 338 L107 313 L81 294 L65 307 L0 302 V216 L95 211 L127 146 L132 118 L113 95 L104 87 L0 86 Z',
    backNear:[169,104,.71,'M158 118 Q166 82 186 90 L266 144 L254 185 L183 188 L174 160 Z'],
    backFar:[115,104,-.71,'M58 213 L40 96 L115 92 L125 126 L115 165 L97 188 L91 214 Z'],
    back:'M0 0 H280 V80 L180 91 L160 115 L176 145 L184 201 L280 224 V252 L208 282 L197 297 L173 319 L144 327 L107 322 L78 302 L0 319 V221 L99 206 L124 149 L100 118 L90 97 L0 92 Z',
    shoe:'M119 326 L137 328 L141 333 L173 352 L157 364 L116 364 Z',joint:[127,359],soleIndex:2,
    calf:'M119 315 L137 315 L137 338 L119 338 Z',axis:[128,315,128,338]
  },
  amber:{
    near:[104,108,-.88,'M42 206 L32 127 L92 89 Q111 82 124 115 L112 154 L89 188 L71 211 Z'],
    far:[171,105,.94,'M160 113 L174 92 L238 100 L267 188 L228 194 L180 169 Z'],
    robe:'M0 0 H280 V88 L187 93 L183 109 L173 141 L181 180 L219 197 L280 202 V247 H206 L199 246 L157 201 L140 227 L110 256 L84 278 L47 264 L43 286 L21 310 L0 310 V212 L82 207 L119 150 L120 116 L108 96 L89 89 L0 91 Z',
    backNear:[170,106,.84,'M163 113 Q167 89 187 94 L252 127 L257 196 L224 201 L183 163 Z'],
    backFar:[110,112,-.76,'M42 214 L36 111 L106 94 L121 132 L79 188 L70 217 Z'],
    back:'M0 0 H280 V84 L187 92 L187 108 L176 119 L176 159 L182 192 L225 220 L280 225 V233 L199 231 L174 200 L161 234 L141 259 L121 274 L103 302 L70 281 L36 309 H0 V207 L78 204 L116 139 L98 116 L89 108 L0 104 Z',
    shoe:'M94 330 L117 331 L147 352 L138 364 L90 364 Z',joint:[106,359],soleIndex:2,
    calf:'M92 294 L118 294 L119 335 L94 335 Z',axis:[104,294,105,335],
    thigh:'M134 238 L154 204 L178 224 L203 263 Q228 282 204 292 Q185 296 179 306 Q164 307 154 285 L135 255 Z',hip:[149,219],knee:[187,287]
  }
};
function joint(ctx,img,mask,ax,ay,bx,by,x,y,tx,ty,wide=1,index=0){
  ctx.save();
  ctx.translate(x,y);ctx.rotate(Math.atan2(ty-y,tx-x));
  ctx.scale(Math.hypot(tx-x,ty-y)/Math.hypot(bx-ax,by-ay),wide);
  ctx.rotate(-Math.atan2(by-ay,bx-ax));ctx.translate(-ax,-ay);
  cut(ctx,img,mask,false,index);ctx.restore();
}
function leg(ctx,img,costume,foot,i,scale){
  const {shoe,calf,thigh,axis,hip,knee,joint:heel,soleIndex=0}=costume;
  const x=foot.x/scale+140,y=359+foot.y/scale,sign=i?-1:1;
  const swing=Math.sin(foot.s*Math.PI*2);
  const kx=140+9*sign+.58*(x-140)+foot.lift*1.9;
  const ky=(soleIndex===2?279:291)+.46*(y-359);
  if(calf){
    const thin=soleIndex===2&&!thigh;
    joint(ctx,img,calf,...axis,thin?140+sign*9:kx,thin?254:ky,x,y-(thin?23:24),thin?1.22:1,soleIndex);
  }else{
    // Under a long tunic the visible strip is the same embroidered cloth;
    // behind it a second layer keeps the ankle covered as the heel descends.
    joint(ctx,img,'M165 340 H189 V353 H165 Z',177,340,177,353,kx,ky-8,x,y-11,1.13);
  }
  if(thigh)joint(ctx,img,thigh,...hip,...(knee??axis.slice(0,2)),140+13*sign,hip[1]-13,kx,ky+4,.98);
  ctx.save();ctx.translate(x,y);ctx.rotate(.27*swing);ctx.translate(-heel[0],-heel[1]);
  cut(ctx,img,shoe,false,soleIndex);ctx.restore();
}
export function clothRig(ctx,img,style,rear,progress,feet,running=false) {
  const c=outfits[style],hero=!!c.back,scale=(hero?98:75)/364;
  const shift=Math.cos(progress*2-.5)*(running?8:3.8);
  const tilt=.017*Math.sin(progress-.4)+(running?.097:0);
  for(const i of [0,1])leg(ctx,img,c,feet[i],i,scale);
  ctx.save();ctx.translate(140,170+shift);ctx.rotate(tilt);
  ctx.translate(-140,-170);
  if(c.lamp){
    ctx.save();ctx.translate(216,149);ctx.rotate(.14*Math.sin(progress-.8));
    ctx.translate(-216,-149);cut(ctx,img,c.lamp);ctx.restore();
  }
  if(c.staff){
    const f=feet[1];
    joint(ctx,img,c.staff,220,166,217,321,220,165,215+f.x/scale*.62,348+f.y/scale*.4);
  }
  if(hero){
    const drift=Math.sin(2*progress-.72);
    ctx.transform(.96+.05*Math.cos(progress*2),0,.028*drift,1,5.4-drift*4.8,0);
  }
  const arm=([x,y,pitch,path],amount)=>{
    ctx.save();ctx.translate(x,y);ctx.rotate(pitch*amount);ctx.translate(-x,-y);
    cut(ctx,img,path,hero&&rear);ctx.restore();
  };
  const swing=.5+.49*Math.cos(progress-.23)*(rear?-1:1);
  if(c.hand){
    const [x,y,base,range,mask]=c.hand;
    arm([x,y,base+range*Math.cos(progress),mask],1);
  }
  if(hero)arm(rear?c.backFar:c.far,swing);
  cut(ctx,img,hero&&rear?c.back:c.robe,hero&&rear);
  if(hero)arm(rear?c.backNear:c.near,swing);
  ctx.restore();
}
