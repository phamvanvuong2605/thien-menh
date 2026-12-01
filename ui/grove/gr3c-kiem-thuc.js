// GR3c · Kiếm thức: Trực Thích và Tà Trảm.
// Each form is staged from painted key poses that already exist in the project
// atlases, so the body language comes from the painting, not from warping one
// pose: a sword drawn back to the chest, then a lunge with a full arm extension for the thrust, and an
// overhead raise with a turning shoulder and a low diagonal finish for the cut.
// The GR3b jian is laid over the painted blade line of every key. Between keys
// the blade turns on the shortest arc and the figure crossfades, so the sword
// light samples one continuous path.
import {kiemThePose} from './gr3b-kiem-the.js';

export const kiemThucStyles=[
  {id:'hoanh',label:'Hoành Trảm',title:'Chém ngang GR3b'},
  {id:'thich',label:'Trực Thích',title:'Đâm kiếm lao tới'},
  {id:'ta',label:'Tà Trảm',title:'Chém chéo từ trên xuống'}
];
export const kiemThucStyle=value=>kiemThucStyles.some(style=>style.id===value)?value:'hoanh';

const clamp=value=>Math.min(1,Math.max(0,value));
const smooth=value=>{const t=clamp(value);return t*t*(3-2*t);};
const mix=(a,b,k)=>a+(b-a)*k;
const wrap=angle=>Math.atan2(Math.sin(angle),Math.cos(angle));

// Painted blade lines (hand x, y, tip x, y) and the rear heel in teal-combat cels.
// The heel of the GR3b guard cel sits at x 78, y 358.
const combat={
  2:{blade:[300,166,416,169],heel:[116,356]},
  5:{blade:[317,141,419,138],heel:[88,350]},
  6:{blade:[227,150,327,143],heel:[115,354]},
  7:{blade:[289,70,150,16],heel:[111,353]},
  8:{blade:[286,239,392,318],heel:[90,355]},
  9:{blade:[222,163,347,119],heel:[93,356]}
};

// Key poses per form. `at` places a key on the strike timeline, `shift` adds a
// small forward travel in world pixels on top of the painted stance.
const forms={
  thich:[
    {key:'guard',at:a=>a.start},
    {key:6,at:a=>mix(a.start,a.release,.7),shift:-3},
    {key:6,at:a=>a.release,shift:-3.5},
    {key:2,at:a=>mix(a.release,a.impact,.5),shift:2.5},
    {key:5,at:a=>a.impact,shift:6},
    {key:5,at:(a,hold)=>a.impact+hold+.03,shift:6},
    {key:2,at:(a,hold)=>mix(a.impact+hold,a.end,.55),shift:2},
    {key:'guard',at:a=>a.end}
  ],
  ta:[
    {key:'guard',at:a=>a.start},
    {key:7,at:a=>mix(a.start,a.release,.75),shift:-2},
    {key:7,at:a=>a.release,shift:-2.5},
    {key:9,at:a=>mix(a.release,a.impact,.45),shift:1.5},
    {key:8,at:a=>a.impact,shift:4},
    {key:8,at:(a,hold)=>a.impact+hold+.03,shift:4},
    {key:9,at:(a,hold)=>mix(a.impact+hold,a.end,.5),shift:1},
    {key:'guard',at:a=>a.end}
  ]
};

const toBlade=(hand,tip)=>{
  const x=tip[0]-hand[0],y=(tip[1]-hand[1])/.72,length=Math.hypot(x,y)||1;
  return {face:{x:x/length,y:y/length},length,grip:{x:hand[0],y:hand[1]}};
};

// One key in world-local pixels: cel, foot-aligned shift and the blade line.
function keyPose(entry,context){
  const {factor,mirror,guard}=context,side=mirror?-1:1;
  if(entry.key==='guard'){
    const {grip,face,length}=guard.blade;
    return {frame:guard.frame,shift:0,lift:0,hand:[grip.x,grip.y],
      angle:Math.atan2(face.y*.72,face.x),length:Math.hypot(face.x*length,face.y*.72*length)};
  }
  const {blade:[hx,hy,tx,ty],heel:[heelX,heelY]}=combat[entry.key];
  const shift=(78-heelX)*factor+(entry.shift??0),lift=(358-heelY)*factor;
  const hand=[((hx-218)*factor+shift)*side,(hy-358)*factor+lift];
  const tip=[((tx-218)*factor+shift)*side,(ty-358)*factor+lift];
  return {frame:{sheet:'combat',index:entry.key,blade:null,attach:false},shift,lift,hand,
    angle:Math.atan2(tip[1]-hand[1],tip[0]-hand[0]),length:Math.hypot(tip[0]-hand[0],tip[1]-hand[1])};
}

function at(form,action,time,context){
  const keys=forms[form],times=keys.map(entry=>entry.at(action,context.hold));
  let i=0;
  while(i<keys.length-2&&time>=times[i+1])i++;
  const u=clamp((time-times[i])/Math.max(1e-4,times[i+1]-times[i])),ease=smooth(u);
  const a=keyPose(keys[i],context),b=keyPose(keys[i+1],context);
  const hand=[mix(a.hand[0],b.hand[0],ease),mix(a.hand[1],b.hand[1],ease)];
  const angle=a.angle+wrap(b.angle-a.angle)*ease,length=mix(a.length,b.length,ease);
  // The figure swaps halfway with a short crossfade; same-cel holds never fade.
  const same=a.frame.sheet===b.frame.sheet&&a.frame.index===b.frame.index;
  const blend=same?0:clamp((u-.32)/.36);
  return {a,b,blend,hand,angle,length,
    shift:mix(a.shift,b.shift,ease),lift:mix(a.lift,b.lift,ease)};
}

export function kiemThucPose(form,{hero,time,side,mirror,action,sampled,hold,hands,factor,cel}){
  const guard=kiemThePose({hero,time:action.start,side,mirror,action:undefined,sampled,hold,hands,factor,cel});
  const context={factor,mirror,hold,guard};
  const now=at(form,action,time,context),before=at(form,action,time-.04,context);
  const tip=[now.hand[0]+Math.cos(now.angle)*now.length,now.hand[1]+Math.sin(now.angle)*now.length];
  const pick=pose=>pose.frame.sheet==='combat'?
    {frame:pose.frame,body:{lean:0,shift:pose.shift,sink:1,pivot:0,lift:pose.lift}}:
    {frame:pose.frame,body:guard.body};
  const first=pick(now.blend<.5?now.a:now.b),second=pick(now.blend<.5?now.b:now.a);
  const alpha=now.blend<.5?now.blend:1-now.blend;
  return {frame:first.frame,body:first.body,
    blend:alpha>.01?{frame:second.frame,body:second.body,alpha}:null,
    blade:toBlade(now.hand,tip),swing:wrap(now.angle-before.angle),form};
}
