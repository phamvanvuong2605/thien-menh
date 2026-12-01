import {swordContactHold} from '../../game/grove-gr2.js';

// GR3a · Kiếm quang Hoành Trảm.
// Both styles share one geometry: the ribbon is resampled from the same pose
// function that draws the steel, so the light follows the visible blade, lands
// on the contact blade used for the hit test and never shows on the backswing.
export const swordLightStyles=[
  {id:'origin',label:'Gốc',title:'GR2.1a gốc, không có kiếm quang mới'},
  {id:'a',label:'A · Ngọc Nguyệt',title:'Ngọc Nguyệt Kiếm Quang'},
  {id:'b',label:'B · Mặc Kiếm',title:'Mặc Kiếm Ngân'}
];
export const swordLightStyle=value=>swordLightStyles.some(style=>style.id===value)?value:'a';

const life={a:.27,b:.38};
const clamp=value=>Math.min(1,Math.max(0,value));
const smooth=value=>{const t=clamp(value);return t*t*(3-2*t);};
const hash=value=>{const x=Math.sin(value*127.1+311.7)*43758.5453;return x-Math.floor(x);};
const rgba=(r,g,b,a)=>'rgba('+r+','+g+','+b+','+clamp(a).toFixed(3)+')';
const lerp=(a,b,k)=>[a[0]+(b[0]-a[0])*k,a[1]+(b[1]-a[1])*k];
const along=(point,dir,distance)=>[point[0]+dir[0]*distance,point[1]+dir[1]*distance];

// Emission opens just before release, when the forward cut begins, and stops
// in the contact hold. The cut then stays in the air while the steel recovers.
export function swordLightTimeline(action){
  return {emitStart:action.release-.012,impact:action.impact,hold:swordContactHold(action),emitEnd:action.impact+.045,tail:.17};
}
export const swordLightAlive=(action,now)=>now<=swordLightTimeline(action).emitEnd+life.b;

function samples(light,from,to,count){
  const list=[];
  for(let i=0;i<count;i++){
    const t=from+(to-from)*i/(count-1),{hand,tip,face}=light.poseAt(t);
    const dx=tip[0]-hand[0],dy=tip[1]-hand[1],length=Math.hypot(dx,dy)||1;
    list.push({t,w:i/(count-1),hand,tip,face,dir:[dx/length,dy/length]});
  }
  return list;
}

// A segment belongs to the far layer when its head blade points away from the
// camera. Runs share their boundary sample, so no segment is painted twice.
function runs(list,layer){
  const want=layer==='back',out=[];
  let start=0;
  for(let k=1;k<list.length;k++){
    const mine=(list[k].face.y<-.08)===want;
    if(mine&&!start)start=k;
    if(!mine&&start){out.push([start-1,k-1]);start=0;}
  }
  if(start)out.push([start-1,list.length-1]);
  return out;
}
// The crescent follows the path of the tip. It is sharp at the live blade tip,
// thickest just behind it and thins toward the tail. A small part reaches
// past the steel, which matches the 60 px reach of the strike.
const crescent=(sample,size)=>size*sample.w**1.3*(1-sample.w)**.4/.395;
const outer=(sample,size,extra=0)=>along(sample.tip,sample.dir,crescent(sample,size)*.22+extra);
const inner=(sample,size,extra=0)=>along(sample.tip,sample.dir,-(crescent(sample,size)+extra));
const across=(sample,size,fraction)=>{const thick=crescent(sample,size);return along(sample.tip,sample.dir,thick*.22-thick*1.22*fraction);};
function band(ctx,list,[a,b],outerPoint,innerPoint){
  ctx.beginPath();
  ctx.moveTo(...outerPoint(list[a]));
  for(let i=a+1;i<=b;i++)ctx.lineTo(...outerPoint(list[i]));
  for(let i=b;i>=a;i--)ctx.lineTo(...innerPoint(list[i]));
  ctx.closePath();
}
function path(ctx,list,a,b,at){
  ctx.beginPath();
  ctx.moveTo(...at(list[a]));
  for(let i=a+1;i<=b;i++)ctx.lineTo(...at(list[i]));
}
function ramp(ctx,list,stops){
  const tail=list[0].tip,head=list.at(-1).tip;
  const gradient=ctx.createLinearGradient(tail[0],tail[1],head[0]+.01,head[1]+.01);
  for(const [position,color] of stops)gradient.addColorStop(position,color);
  return gradient;
}

function intensity(timeline,now,action){
  const {emitStart,impact,hold,emitEnd,tail}=timeline;
  const level=now<impact?.42+.43*smooth((now-emitStart)/(impact-emitStart)):
    now<impact+hold?1:1-.55*smooth((now-impact-hold)/(tail*.8));
  return action.resolved&&!action.connected&&now>=impact?Math.min(level,.7):level;
}

// A · Ngọc Nguyệt: a jade crescent with a white cutting edge. A soft jade halo
// glows around it, dark hairlines keep both contours sharp on bright grass and
// a gold filament runs through the middle.
function jadeRibbon(ctx,list,parts,level,full){
  const size=4.2*(.75+.25*level);
  ctx.save();
  ctx.lineJoin='round';ctx.lineCap='round';
  if(full){
    ctx.globalCompositeOperation='screen';
    ctx.fillStyle=ramp(ctx,list,[[0,rgba(120,220,185,0)],[.6,rgba(140,232,200,.22*level)],[1,rgba(170,245,215,.42*level)]]);
    for(const part of parts){band(ctx,list,part,s=>outer(s,size,4.5*s.w),s=>inner(s,size,6*s.w));ctx.fill();}
    ctx.globalCompositeOperation='source-over';
  }
  ctx.strokeStyle=ramp(ctx,list,[[0,rgba(18,48,40,0)],[1,rgba(18,48,40,.38*level)]]);
  ctx.lineWidth=.8;
  for(const [a,b] of parts){path(ctx,list,a,b,s=>inner(s,size,.5));ctx.stroke();path(ctx,list,a,b,s=>outer(s,size,.6));ctx.stroke();}
  ctx.fillStyle=ramp(ctx,list,[[0,rgba(110,205,172,0)],[.4,rgba(130,222,190,.55*level)],[1,rgba(196,248,226,.96*level)]]);
  for(const part of parts){band(ctx,list,part,s=>outer(s,size),s=>inner(s,size));ctx.fill();}
  ctx.fillStyle=ramp(ctx,list,[[0,rgba(255,255,255,0)],[.5,rgba(248,255,250,.55*level)],[1,rgba(255,255,255,level)]]);
  for(const part of parts){band(ctx,list,part,s=>outer(s,size),s=>across(s,size,.45));ctx.fill();}
  ctx.strokeStyle=ramp(ctx,list,[[0,rgba(246,222,158,0)],[.55,rgba(246,222,158,.35*level)],[1,rgba(250,228,170,.75*level)]]);
  ctx.lineWidth=.7;
  for(const [a,b] of parts){path(ctx,list,a,b,s=>across(s,size,.62));ctx.stroke();}
  ctx.restore();
}

// B · Mặc Kiếm: a loaded brush stroke of ink. Bristle streaks run inside the
// stroke, the tail turns into dry-brush dashes and a white hairline marks the
// cutting edge. While drying, the ink loosens, bleeds and fades.
function inkRibbon(ctx,list,parts,level,full,seed,dry=0){
  const size=5.4*(.75+.25*level)*(1+.6*dry);
  ctx.save();
  ctx.lineJoin='round';ctx.lineCap='round';
  const tone=k=>[Math.round(9+66*k),Math.round(18+76*k),Math.round(16+70*k)];
  const [ir,ig,ib]=tone(dry);
  if(full){
    ctx.filter='blur('+(1.2+2.4*dry).toFixed(2)+'px)';
    ctx.fillStyle=ramp(ctx,list,[[0,rgba(ir,ig,ib,0)],[1,rgba(ir,ig,ib,.22*level)]]);
    for(const part of parts){band(ctx,list,part,s=>outer(s,size,1.5),s=>inner(s,size,3.5));ctx.fill();}
    ctx.filter='none';
  }
  ctx.fillStyle=ramp(ctx,list,[[0,rgba(ir,ig,ib,0)],[.3,rgba(ir,ig,ib,.35*level)],[.6,rgba(ir,ig,ib,.88*level)],[1,rgba(ir,ig,ib,.98*level)]]);
  for(const part of parts){band(ctx,list,part,s=>outer(s,size),s=>inner(s,size));ctx.fill();}
  // Dry-brush tail: dark bristles that run past the faded body.
  const split=Math.max(1,list.findIndex(s=>s.w>=.5));
  for(let j=0;j<6;j++){
    const jitter=hash(seed+j*7.13),fraction=(j+.5)/6;
    ctx.strokeStyle=ramp(ctx,list,[[0,rgba(ir,ig,ib,.06*level)],[.5,rgba(ir,ig,ib,.7*level)],[1,rgba(ir,ig,ib,0)]]);
    ctx.lineWidth=(.5+.9*jitter)*(1-.4*dry);
    ctx.setLineDash([Math.max(.5,(3+6*jitter)*(1-dry)),1+2.5*jitter+8*dry]);
    ctx.lineDashOffset=jitter*12;
    for(const [a,b] of parts){
      const end=Math.min(b,Math.max(a,split));
      if(end>a){path(ctx,list,a,end,s=>across(s,Math.max(size,4),fraction));ctx.stroke();}
    }
  }
  ctx.setLineDash([]);
  // Lighter bristle grain inside the loaded part of the stroke.
  for(let j=0;j<4;j++){
    const jitter=hash(seed+j*3.31);
    ctx.strokeStyle=ramp(ctx,list,[[0,rgba(120,146,134,0)],[.6,rgba(120,146,134,.3*level)],[1,rgba(120,146,134,.18*level)]]);
    ctx.lineWidth=.45;
    for(const [a,b] of parts){path(ctx,list,a,b,s=>across(s,size,.2+.6*(j+jitter)/4));ctx.stroke();}
  }
  if(!dry){
    ctx.strokeStyle=ramp(ctx,list,[[0,rgba(250,253,246,0)],[.5,rgba(250,253,246,.15*level)],[1,rgba(252,254,248,.95*level)]]);
    ctx.lineWidth=1.1;
    for(const [a,b] of parts){path(ctx,list,a,b,s=>outer(s,size,-.3));ctx.stroke();}
  }
  ctx.restore();
}

// The contact blade flashes along its length for the hold, then cools.
function flare(ctx,light,timeline,style,connected){
  const q=clamp((light.now-timeline.impact)/(timeline.hold+.1));
  if(light.now<timeline.impact||q>=1)return;
  const {hand,tip}=light.poseAt(timeline.impact);
  const dx=tip[0]-hand[0],dy=tip[1]-hand[1],length=Math.hypot(dx,dy)||1,dir=[dx/length,dy/length];
  const start=lerp(hand,tip,.15),end=along(tip,dir,10),fade=1-q,power=connected?1:.4;
  const stroke=()=>{ctx.beginPath();ctx.moveTo(...start);ctx.lineTo(...end);ctx.stroke();};
  ctx.save();ctx.lineCap='round';
  if(style==='a'){
    ctx.globalCompositeOperation='screen';
    ctx.strokeStyle=rgba(160,240,212,.5*fade*power);ctx.lineWidth=7*fade;stroke();
    ctx.globalCompositeOperation='source-over';
    ctx.strokeStyle=rgba(255,255,255,fade*power);ctx.lineWidth=2.4*fade**.7;stroke();
    if(connected){
      const angle=Math.atan2(dir[1],dir[0]);
      ctx.translate(...tip);ctx.rotate(angle);ctx.fillStyle=rgba(255,255,250,.95*fade);
      for(const [long,short] of [[13*(1-.4*q),1.3],[1.3,8*(1-.4*q)]]){
        ctx.beginPath();ctx.moveTo(-long,0);ctx.lineTo(0,-short);ctx.lineTo(long,0);ctx.lineTo(0,short);ctx.closePath();ctx.fill();
      }
    }
  }else{
    ctx.save();ctx.translate(1.2,1.8);
    ctx.strokeStyle=rgba(14,30,26,.6*fade*power);ctx.lineWidth=3.6*fade;stroke();
    ctx.restore();
    ctx.strokeStyle=rgba(255,255,252,fade*power);ctx.lineWidth=1.9*fade**.7;stroke();
  }
  ctx.restore();
}

// After the follow-through the jade light parts into drifting threads and motes.
// The ink dries, lightens and breaks into specks, shedding a few drops.
function dissipate(ctx,light,timeline,style,full,seed){
  const q=(light.now-timeline.emitEnd)/life[style];
  if(q<=0||q>=1)return;
  const list=samples(light,Math.max(timeline.emitStart,timeline.impact-.07),timeline.emitEnd,18);
  ctx.save();
  if(style==='a'){
    ctx.globalCompositeOperation='screen';ctx.lineCap='round';ctx.lineJoin='round';
    for(let j=0;j<4;j++){
      const r=hash(seed+j*3.7),spread=1+.05*j+.22*q*(1+.35*j),rise=-(3+4*j)*q;
      ctx.strokeStyle=rgba(230,255,242,.62*(1-q)**1.5*(1-.16*j));
      ctx.lineWidth=(1.05-.2*j)*(1-q*.7);
      ctx.setLineDash([Math.max(1.2,(9+5*r)*(1-q)),2+12*q]);
      ctx.lineDashOffset=-(26+12*r)*q*(j+1);
      path(ctx,list,Math.floor(list.length*(.15+.12*j*r)),list.length-1,s=>{const p=lerp(s.hand,s.tip,spread);return [p[0],p[1]+rise];});
      ctx.stroke();
    }
    ctx.setLineDash([]);
    if(full)for(let i=0;i<9;i++){
      const r=hash(seed+i*11.1),s=list[Math.floor(r*list.length)],p=lerp(s.hand,s.tip,1.02+.22*q*(.5+r));
      ctx.fillStyle=rgba(236,255,240,.85*(1-q));
      ctx.beginPath();ctx.arc(p[0],p[1]-(8+10*r)*q,1.4*(1-q)+.2,0,Math.PI*2);ctx.fill();
    }
  }else{
    inkRibbon(ctx,list,[[0,list.length-1]],.62*(1-q)**1.15,full,seed,q);
  }
  ctx.restore();
}

// Layers: 'back' under the body, 'front' over the body and under the steel,
// 'top' over the steel for the contact flare.
export function drawSwordLight(ctx,light,layer,style,detail){
  const {action,now,offset}=light,timeline=swordLightTimeline(action);
  if(now<timeline.emitStart||!life[style])return;
  const seed=action.start*97.3;
  ctx.save();
  ctx.translate(offset.x,offset.y);
  if(layer==='top')flare(ctx,light,timeline,style,action.resolved&&action.connected);
  else{
    const head=Math.min(now,timeline.emitEnd),from=Math.max(timeline.emitStart,now-timeline.tail);
    if(head-from>.004){
      const list=samples(light,from,head,22),parts=runs(list,layer);
      if(parts.length){
        const level=intensity(timeline,now,action);
        if(style==='a')jadeRibbon(ctx,list,parts,level,detail.full);
        else inkRibbon(ctx,list,parts,level,detail.full,seed);
      }
    }
    if(layer==='front'&&detail.animated)dissipate(ctx,light,timeline,style,detail.full,seed);
  }
  ctx.restore();
}

// Contact sprays leave along the cut: jade sparks and a glint, or ink drops
// and a white slit.
export function drawContactSpray(ctx,event,p,style){
  const {x,y}=event.swordContact,face=event.face??{x:1,y:0};
  const base=Math.atan2(face.y*.72,face.x),seed=x*3.1+y*1.7;
  ctx.save();ctx.translate(x,y);ctx.lineCap='round';
  if(style==='a'){
    ctx.globalCompositeOperation='screen';
    for(let i=0;i<8;i++){
      const r=hash(seed+i*5.3),angle=base+(r-.5)*1.9,length=(6+20*r)*(.35+.9*p),start=4+16*p*(.6+r);
      const [c,s]=[Math.cos(angle),Math.sin(angle)];
      ctx.strokeStyle=rgba(255,240,196,(1-p)**1.4*(.55+.45*r));ctx.lineWidth=1.3*(1-p)+.3;
      ctx.beginPath();ctx.moveTo(c*start,s*start);ctx.lineTo(c*(start+length),s*(start+length)+6*p*p);ctx.stroke();
    }
    if(p<.45){
      const glow=1-p/.45;
      ctx.rotate(base+Math.PI/2);ctx.fillStyle=rgba(255,255,250,.9*glow);
      for(const [long,short] of [[12*glow,1.4],[1.4,5*glow]]){
        ctx.beginPath();ctx.moveTo(-long,0);ctx.lineTo(0,-short);ctx.lineTo(long,0);ctx.lineTo(0,short);ctx.closePath();ctx.fill();
      }
    }
  }else{
    for(let i=0;i<6;i++){
      const r=hash(seed+i*5.3),angle=base+(r-.5)*1.4,distance=(8+22*r)*Math.sqrt(p);
      ctx.fillStyle=rgba(18,38,33,.7*(1-p)**1.3);
      ctx.beginPath();ctx.ellipse(Math.cos(angle)*distance,Math.sin(angle)*distance+12*p*p,(.6+1.2*r)*(1-.5*p)*1.6,(.6+1.2*r)*(1-.5*p),angle,0,Math.PI*2);ctx.fill();
    }
    if(p<.5){
      const glow=1-p/.5,c=Math.cos(base+Math.PI/2)*13*glow,s=Math.sin(base+Math.PI/2)*13*glow;
      ctx.strokeStyle=rgba(14,30,26,.55*glow);ctx.lineWidth=2.6*glow;
      ctx.beginPath();ctx.moveTo(-c+1,-s+1.5);ctx.lineTo(c+1,s+1.5);ctx.stroke();
      ctx.strokeStyle=rgba(255,255,252,glow);ctx.lineWidth=1.5*glow;
      ctx.beginPath();ctx.moveTo(-c,-s);ctx.lineTo(c,s);ctx.stroke();
    }
  }
  ctx.restore();
}
