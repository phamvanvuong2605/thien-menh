// GR3b · Kiếm thế mới cho Hoành Trảm.
// The painted strike cel keeps a nearly fixed body and only moves the fist, so
// the new stance is staged at render time on the same painting:
// - the blade follows a screen-space choreography (guard, coil over the shoulder,
//   a 135° accelerating cut, follow-through, settle) and still lands on the
//   contact blade chosen by the hit test;
// - the upper body bends at the waist with a seamless shear and the whole
//   figure sinks, coils back, then lunges into the cut;
// - a new jian with a ridged two-tone blade, curved gold guard, wrapped grip and
//   a swinging tassel replaces the thin steel polygon;
// - a soft cast shadow of the figure grounds the stance.

const clamp=value=>Math.min(1,Math.max(0,value));
const smooth=value=>{const t=clamp(value);return t*t*(3-2*t);};
const easeOut=value=>1-(1-clamp(value))**3;
const settle=value=>{const t=clamp(value),c=1.6;return 1+(c+1)*(t-1)**3+c*(t-1)**2;};
const mix=(a,b,k)=>a+(b-a)*k;
const wrap=angle=>Math.atan2(Math.sin(angle),Math.cos(angle));

export const kiemTheStyles=[
  {id:'gr3a',label:'GR3a',title:'Tư thế và trường kiếm GR3a'},
  {id:'gr3b',label:'GR3b · Kiếm thế mới',title:'Tư thế tích lực, xuất kiếm và trường kiếm GR3b'}
];
export const kiemTheStyle=value=>kiemTheStyles.some(style=>style.id===value)?value:'gr3b';

// The belt of the strike painting, in cel pixels. Everything above it bends.
const beltY=200;
const guardAngle=.55,coilAngle=2.35,followAngle=-.24;
const reach={guard:44,coil:46,cut:53};

// Raised angle θ above the facing direction (radians, + raises the point) and
// body staging for one instant of the strike.
function stage(action,time,hold){
  if(!action){
    const breath=Math.sin(time*2*Math.PI/2.6);
    return {theta:guardAngle+.03*breath,length:reach.guard,lean:.04,shift:0,sink:1+.004*breath,phase:'guard'};
  }
  const {start,release,impact,end}=action;
  if(time<release){
    const u=smooth((time-start)/(release-start));
    return {theta:mix(guardAngle,coilAngle,u),length:mix(reach.guard,reach.coil,u),
      lean:mix(.04,-.15,u),shift:mix(0,-3,u),sink:mix(1,.968,u),phase:'coil'};
  }
  if(time<impact){
    const u=clamp((time-release)/(impact-release)),drive=u**1.8;
    return {theta:mix(coilAngle,0,drive),length:mix(reach.coil,reach.cut,drive),
      lean:mix(-.15,.3,u**1.3),shift:mix(-3,4.5,u**1.3),sink:mix(.968,1.012,u),phase:'cut'};
  }
  if(time<impact+hold){
    const u=smooth((time-impact)/hold);
    return {theta:mix(0,followAngle,u),length:reach.cut,lean:.3,shift:4.5,sink:1.012,phase:'hold'};
  }
  const u=clamp((time-impact-hold)/Math.max(.05,end-impact-hold));
  const back=settle(u);
  return {theta:mix(followAngle,guardAngle,back),length:mix(reach.cut,reach.guard,easeOut(u)),
    lean:mix(.3,.04,easeOut(u)),shift:mix(4.5,0,easeOut(u)),sink:mix(1.012,1,easeOut(u)),phase:'recover'};
}

// Screen-space blade angle for a stage: θ is measured from the facing
// direction on screen and raised toward the top of the screen.
function screenAngle(heading,theta,mirror){
  const forward=Math.atan2(heading.y*.72,heading.x);
  return forward+(mirror?theta:-theta);
}
// The pose drawer and the light read the blade as face/length on the ground
// plane; this inverts the 0.72 depth squash so the screen direction is exact.
function bladeFromScreen(angle,length,grip){
  const x=Math.cos(angle)*length,y=Math.sin(angle)*length/.72;
  const ground=Math.hypot(x,y);
  return {face:{x:x/ground,y:y/ground},length:ground,grip};
}
const contactScreen=blade=>({
  angle:Math.atan2(blade.face.y*.72*blade.length,blade.face.x*blade.length),
  length:Math.hypot(blade.face.x*blade.length,blade.face.y*.72*blade.length)
});

// The blade lands on the contact blade during the hold, as in GR2. Sampled
// moments lead into it near the end of the cut so the light ends on it.
function contactWeight(action,time,hold,sampled){
  if(!action?.blade)return 0;
  if(action.resolved&&time>=action.impact)return 1-smooth((time-action.impact-hold)/.12);
  if(!sampled)return 0;
  return smooth((time-action.release)/(action.impact-action.release)*2-1);
}

export function kiemThePose({hero,time,side,mirror,action,sampled,hold,hands,factor,cel}){
  const heading=action?.face??hero.face;
  const now=stage(action,time,hold);
  let angle=screenAngle(heading,now.theta,mirror),length=now.length;
  const weight=contactWeight(action,time,hold,sampled);
  if(weight){
    const contact=contactScreen(action.blade);
    const forward=screenAngle(heading,now.phase==='cut'?0:now.theta,mirror);
    angle+=wrap(contact.angle-forward)*weight;
    length=mix(length,contact.length,weight);
  }
  const before=stage(action,time-.04,hold);
  const swing=wrap(screenAngle(heading,now.theta,mirror)-screenAngle(heading,before.theta,mirror));
  const wind=action?clamp((time-action.start)/(action.impact-action.start)):0;
  const recovery=action?clamp((time-action.impact-.035)/(action.end-action.impact-.035)):0;
  const resolved=action&&(sampled?action.resolved&&time>=action.impact:action.resolved);
  const frame=resolved?9+Math.floor(recovery*7):Math.min(8,Math.floor(wind*9));
  const [x,y]=hands[side][frame];
  const body={lean:now.lean,shift:now.shift,sink:now.sink,pivot:(beltY-358)*factor,idle:!action,time};
  // The fist rides on the bent torso, the lunge and the sink.
  let gx=(x-218)*factor,gy=(y-358)*factor;
  gx+=body.lean*(body.pivot-gy)+body.shift;
  gy*=body.sink;
  const grip={x:gx*(mirror?-1:1),y:gy};
  return {frame:cel('gr2-strike',side*18+frame),blade:bladeFromScreen(angle,length,grip),body,swing};
}

// Draws one cel with the torso bent at the belt. Both halves share the belt
// line exactly, so the bend has no seam.
export function drawPosedCel(ctx,image,source,target,body){
  const [sx,sy,sw,sh]=source,[dx,dy,dw,dh]=target,{lean,shift,sink,pivot}=body;
  ctx.save();
  ctx.translate(shift,body.lift??0);ctx.scale(1,sink);
  ctx.save();ctx.beginPath();ctx.rect(dx-20,pivot-.6,dw+40,dh);ctx.clip();
  ctx.drawImage(image,sx,sy,sw,sh,dx,dy,dw,dh);ctx.restore();
  ctx.save();ctx.beginPath();ctx.rect(dx-40,dy-20,dw+80,pivot-dy+20.6);ctx.clip();
  ctx.transform(1,0,-lean,1,lean*pivot,0);
  ctx.drawImage(image,sx,sy,sw,sh,dx,dy,dw,dh);ctx.restore();
  ctx.restore();
}

// A cast shadow of the figure falls behind and to the right of the hero.
export function drawCastShadow(ctx,image,source,target,body,mirror,full){
  if(!full)return;
  ctx.save();
  ctx.globalAlpha*=.2;
  ctx.filter='brightness(0) blur(1.6px)';
  ctx.transform(1,0,-.6,.3,0,0);
  if(mirror)ctx.scale(-1,1);
  drawPosedCel(ctx,image,source,target,body);
  ctx.restore();
}

// The jian: ridged blade with a lit and a shaded face, a needle point, a curved
// gold guard, a wrapped grip, a pommel and a tassel that trails the swing.
export function drawJian(ctx,line,swing=0,full=true){
  const [hx,hy]=line.hand,[tx,ty]=line.tip;
  const angle=Math.atan2(ty-hy,tx-hx),length=Math.hypot(tx-hx,ty-hy);
  ctx.save();
  ctx.translate(hx,hy);
  // Tassel hangs from the pommel and trails the motion of the blade.
  const pommel=[-Math.cos(angle)*9.6,-Math.sin(angle)*9.6];
  const hang=Math.PI/2-Math.max(-1.2,Math.min(1.2,swing*2.4));
  const cord=[pommel[0]+Math.cos(hang)*4.2,pommel[1]+Math.sin(hang)*4.2];
  ctx.strokeStyle='#d2b06a';ctx.lineWidth=.55;
  ctx.beginPath();ctx.moveTo(...pommel);ctx.lineTo(...cord);ctx.stroke();
  ctx.fillStyle='#5fa88f';ctx.beginPath();ctx.arc(cord[0],cord[1],1.15,0,Math.PI*2);ctx.fill();
  const strands=full?5:3;
  for(let i=0;i<strands;i++){
    const spread=(i-(strands-1)/2)*.11,trail=hang+spread-swing*.6;
    ctx.strokeStyle=i%2?'#2f6f62':'#3f8a78';ctx.lineWidth=.75;
    ctx.beginPath();ctx.moveTo(cord[0],cord[1]+.8);
    ctx.quadraticCurveTo(cord[0]+Math.cos(trail)*5,cord[1]+Math.sin(trail)*5,
      cord[0]+Math.cos(trail+spread)*10.5,cord[1]+Math.sin(trail+spread)*10.5);
    ctx.stroke();
  }
  ctx.rotate(angle);
  // Grip and pommel.
  ctx.fillStyle='#24312b';ctx.beginPath();ctx.roundRect?.(-9,-1.2,9,2.4,.8);if(!ctx.roundRect)ctx.rect(-9,-1.2,9,2.4);ctx.fill();
  ctx.strokeStyle='#6f7f6c';ctx.lineWidth=.35;
  for(let x=-8;x<-.5;x+=1.6){ctx.beginPath();ctx.moveTo(x,-1.2);ctx.lineTo(x+1.1,1.2);ctx.stroke();}
  ctx.fillStyle='#d8b66e';ctx.beginPath();ctx.arc(-9.6,0,1.55,0,Math.PI*2);ctx.fill();
  // Blade: lit upper face, shaded lower face, bright ridge and a needle point.
  const shoulder=length*.86;
  const lit=ctx.createLinearGradient(0,0,length,0);
  lit.addColorStop(0,'#dfe9e3');lit.addColorStop(.5,'#f6fbf7');lit.addColorStop(1,'#cfdcd5');
  ctx.fillStyle=lit;
  ctx.beginPath();ctx.moveTo(1.4,-1.45);ctx.lineTo(shoulder,-1.05);ctx.lineTo(length,0);ctx.lineTo(1.4,0);ctx.closePath();ctx.fill();
  const shade=ctx.createLinearGradient(0,0,length,0);
  shade.addColorStop(0,'#6f857b');shade.addColorStop(.6,'#8fa59b');shade.addColorStop(1,'#62776e');
  ctx.fillStyle=shade;
  ctx.beginPath();ctx.moveTo(1.4,0);ctx.lineTo(length,0);ctx.lineTo(shoulder,1.05);ctx.lineTo(1.4,1.45);ctx.closePath();ctx.fill();
  ctx.strokeStyle='#ffffff';ctx.globalAlpha*=.85;ctx.lineWidth=.32;
  ctx.beginPath();ctx.moveTo(2.5,0);ctx.lineTo(length-1.5,0);ctx.stroke();
  ctx.globalAlpha/=.85;
  ctx.strokeStyle='#33453d';ctx.lineWidth=.3;
  ctx.beginPath();ctx.moveTo(1.4,1.45);ctx.lineTo(shoulder,1.05);ctx.lineTo(length,0);ctx.stroke();
  if(full){
    // A glint travels along the blade as it turns.
    const at=4+(length-9)*(Math.sin(angle*1.7)+1)/2;
    const glint=ctx.createRadialGradient(at,-.5,0,at,-.5,3.2);
    glint.addColorStop(0,'rgba(255,255,255,.95)');glint.addColorStop(1,'rgba(255,255,255,0)');
    ctx.fillStyle=glint;ctx.fillRect(at-3.2,-3.2,6.4,6.4);
  }
  // Curved guard with wings swept toward the blade.
  ctx.fillStyle='#c9a35a';
  ctx.beginPath();ctx.moveTo(-.4,-1.2);ctx.quadraticCurveTo(.2,-3.6,2.2,-4.6);ctx.quadraticCurveTo(1.2,-2.6,1.5,-1.3);
  ctx.lineTo(1.5,1.3);ctx.quadraticCurveTo(1.2,2.6,2.2,4.6);ctx.quadraticCurveTo(.2,3.6,-.4,1.2);ctx.closePath();ctx.fill();
  ctx.fillStyle='#f2dc9f';ctx.fillRect(.15,-1.1,.55,2.2);
  ctx.restore();
}
