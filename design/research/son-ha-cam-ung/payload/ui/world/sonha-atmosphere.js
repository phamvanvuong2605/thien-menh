/* Sơn Hà Cảm Ứng — one pressure wave, many physical responses.
 * All effects evaluate the shared world-clock phase; no random/session state, storage,
 * camera control, collision or task coupling. Native sprites/path/water stay registered.
 */
import {project,streamBank} from './layout.js';
import {riverPath} from './water.js';

const clamp=(x,a=0,b=1)=>Math.max(a,Math.min(b,x));
const ss=x=>{x=clamp(x);return x*x*(3-2*x)};
const rise=(t,a,b)=>ss((t-a)/(b-a));
const bell=(t,a,b,c,d)=>rise(t,a,b)*(1-rise(t,c,d));
const finiteT=event=>Number.isFinite(event?.t)?event.t:-1000;
const tau=2*Math.PI;

function soft(ctx,x,y,rx,ry,color,alpha,rotate=0){
  if(alpha<.006)return;
  ctx.save();
  ctx.translate(x,y);ctx.rotate(rotate);ctx.scale(rx,ry);
  const g=ctx.createRadialGradient(0,0,0,0,0,1);
  g.addColorStop(0,color);g.addColorStop(.43,color);g.addColorStop(1,color+'00');
  ctx.globalAlpha*=clamp(alpha);ctx.fillStyle=g;ctx.fillRect(-1,-1,2,2);
  ctx.restore();
}

function waveDelay(x,y) {
  // The pressure source lies outside the surveyed north/east boundary.
  // Closest treetops feel the exhale first; downstream/southwest receive it later.
  return .65+clamp((510-x)/570,0,2.25)+clamp(y/450,0,2.2);
}

/** Signed, foot-anchored shear for existing trees; positive bends their canopy west. */
export function sonhaSway(event,o,time=finiteT(event)){
  const t=finiteT(event);
  const p=o?.p??project(o?.x??0,o?.y??0);
  const d=waveDelay(p.x,p.y),local=t-d;
  const f=o?.art==='bamboo'?1.0:o?.art==='spirit-tree'?.55:.68;
  const uneasy=.011*bell(t,12+d*.38,16+d*.38,19.4,22.7)*Math.sin(t*1.55+p.x/140);
  const inward=-.038*bell(local,20.9,24.3,26.7,28.7);
  const out=.144*bell(local,28.2,30.5,32.1,37.4);
  const settle=.021*bell(local,32.4,35.6,38.3,47.3)*Math.sin((local-32.5)*1.28);
  return f*(uneasy+inward+out+settle);
}
export const sonhaWind=sonhaSway;

/** Local valley painting coordinates, called after the beast and before foreground ridge. */
export function drawSonhaValley(ctx,event,{VW=1600,VH=700,moving=true,light='day'}={}){
  const t=finiteT(event);
  if(t<13||t>50)return;
  const n=light==='night';
  const sky=n?'#0d2034':'#293d43';
  const vapor=n?'#8ba9ba':'#ced8ce';
  const inward=bell(t,16,22.7,27.1,29.3);
  const out=bell(t,28,30.7,35.3,43);
  const linger=bell(t,34,37,42,50);
  const age=clamp((t-28)/11), flow=moving?age:.6;
  // Before the gaze, a narrow gap opens in the ordinary cloudbank.
  soft(ctx,VW*.74,VH*.30,VW*.35,VH*.26,sky,inward*.11, -.21);
  for(let i=0;i<4;i++){
    const y=VH*(.39+.021*i),x=VW*(.22+i*.13+.17*inward);
    soft(ctx,x,y,VW*(.19-.011*i),VH*(.034+.007*i),vapor,inward*(.046+.012*i),-.04);
  }
  // After eye opening, a wide cloud belt rolls away, not a UI flash.
  const y=VH*(.26+.23*flow);
  const x=VW*(.78-.55*flow);
  soft(ctx,x+VW*.05,y-VH*.21,VW*.46,VH*.20,sky,out*(n?.25:.4),.08);
  soft(ctx,x-VW*.20,y-VH*.20,VW*.31,VH*.13,sky,out*(n?.14:.22),.06);
  // Keep the eye and crown readable: the pale expelled mist runs along the lower valley.
  soft(ctx,x,y+VH*.13,VW*.40,VH*.073,vapor,out*.34,.025);
  soft(ctx,x-VW*.09,y+VH*.08,VW*.29,VH*.050,vapor,out*.18,-.08);
  soft(ctx,x-VW*.18,y+VH*.17,VW*.22,VH*.035,vapor,linger*.075,.09);
}

/** Optional sky-layer fallback when the caller cannot patch the valley renderer.
 * Prefer drawSonhaValley; do not apply both.
 */
export function drawSonhaSky(ctx,event,{width,height,pixelRatio=1,camera={x:0,y:0},moving=true,light='day'}={}){
  const t=finiteT(event),p=bell(t,20,27,32,42);
  if(p<=0)return;
  ctx.save();ctx.setTransform(pixelRatio,0,0,pixelRatio,0,0);
  const f=moving?clamp((t-27)/10):.65;
  soft(ctx,width*(.84-.57*f)-camera.x*.035,height*(.16+.11*f),width*.48,height*.14,
      light==='night'?'#101f34':'#304345',p*.14,.08);
  ctx.restore();
}

/** Broad pressure shadow reaches existing ground and water before actors/props. */
export function drawSonhaGround(ctx,event,{light='day',moving=true}={}){
  const t=finiteT(event);
  const f=bell(t,27.6,30.3,34.3,43);
  if(!f)return;
  const age=moving?clamp((t-28)/10):.6;
  const x=600-age*1310,y=-20+age*940;
  const shadow=light==='night'?'#14222e':'#34453e';
  soft(ctx,x,y,920,190,shadow,f*(light==='night'?.13:.24),-.12);
  soft(ctx,x+240,y-115,620,90,shadow,f*.10,-.18);
}

/** Interpolate the actual banks, so ripples cannot cross the water mask. */
function section(y,u){
  const i=streamBank.findIndex(r=>r[0]>=y);
  if(i<0)return null;
  const hi=streamBank[i],lo=streamBank[Math.max(0,i-1)];
  const f=hi===lo?0:clamp((y-lo[0])/(hi[0]-lo[0]));
  const x0=lo[1]+(hi[1]-lo[1])*f,x1=lo[2]+(hi[2]-lo[2])*f;
  return project(x0+(x1-x0)*u,y);
}
const yFirst=streamBank[0][0],yLast=streamBank.at(-1)[0];
export function drawSonhaWater(ctx,event,{light='day',moving=true}={}){
  const t=finiteT(event);
  if(t<25||t>42)return;
  const n=light==='night',glint=n?'#b7d3db':'#e6f4dc';
  ctx.save();riverPath(ctx);ctx.clip();
  // Pressure crosses the upstream water first, then travels under the bridge.
  // Offset waves are spaced in river coordinates; reduced-motion gets a static spatial cue.
  const waveT=moving?t:Math.min(40,Math.max(t,31));
  for(let j=0;j<6;j++){
    const start=27.25+j*.61,elapsed=waveT-start,y=yFirst+elapsed*1.72;
    if(elapsed<0||y>yLast+.12)continue;
    const strength=(1-j*.12)*rise(elapsed,0,.45)*(1-rise(y,yLast-.9,yLast+.12));
    // Broken, tapering crests catch light across the stream while irregular dark troughs
    // remain between them. Avoid ruled white 'laser' lines on the water.
    for(let k=0;k<3;k++){
      const u0=.025+k*.32+(j%2)*.015,u1=Math.min(.975,u0+.22+.035*Math.sin(j*3+k));
      const a=section(y,u0),b=section(y,u1),mid=section(Math.min(yLast,y+.13),(u0+u1)*.5);
      if(!(a&&b&&mid))continue;
      const left={x:a.x,y:a.y},right={x:b.x,y:b.y};
      ctx.lineWidth=(j<2?1.8:1.05)*(1-.13*k);ctx.strokeStyle=glint;
      ctx.lineCap='round';ctx.globalAlpha=strength*(n?.27:.38)*(.8+.2*Math.sin(j+k*1.5));
      ctx.beginPath();ctx.moveTo(left.x,left.y);ctx.quadraticCurveTo(mid.x,mid.y+2,right.x,right.y);ctx.stroke();
      ctx.strokeStyle=n?'#193847':'#2f6967';ctx.lineWidth=2.55;ctx.globalAlpha=strength*.14;
      ctx.beginPath();ctx.moveTo(left.x,left.y+3);ctx.quadraticCurveTo(mid.x,mid.y+5,right.x,right.y+3);ctx.stroke();
    }
  }
  const frontY=yFirst+(waveT-27.25)*1.72;
  if(frontY>=yFirst&&frontY<=yLast){
    const p=section(frontY,.52);
    if(p)soft(ctx,p.x,p.y,64,37,n?'#b6d1d3':'#c6e1d0',.18*rise(waveT,27.25,28.1)*(1-rise(frontY,yLast-.7,yLast)),.26);
  }
  // Quieter still-water suction, ahead of the first pressure wave.
  const inA=bell(t,24.8,27,28.2,30)*.075;
  if(inA)soft(ctx,-440,370,280,145,n?'#819da7':'#c7decb',inA,-.16);
  ctx.restore();
}

/** Replace ordinary gulls briefly. Distinct birds start near canopy anchors and
 * leave the valley several seconds BEFORE Khuyết Mạch opens its eye. */
export function drawSonhaBirds(ctx,event,{light='day',weather='clear',moving=true}={}){
  const t=finiteT(event);
  if(t<13||t>=48)return false;
  if(!moving||light==='night'||weather==='rain')return true;
  ctx.save();ctx.strokeStyle='#293f3e';ctx.lineWidth=1.45;ctx.lineJoin='round';
  // No objects or particles remain frozen when the flock has left.
  for(let i=0;i<9;i++){
    const launch=13.1+(i%3)*.36+Math.floor(i/3)*1.43;
    const age=t-launch;
    if(age<0||age>7.6)continue;
    const p=project(7.5+(i%3)*.94,5.1+Math.floor(i/3)*.85);
    const x=p.x-32-age*(68+i%3*5)-age*age*3.5;
    const y=p.y-100-age*(18+i%3*5)+Math.sin(age*1.6+i)*8;
    const siz=3.8+(i%3)*.7,flap=Math.sin(age*8.2+i)*siz*.66;
    ctx.globalAlpha=rise(age,0,.25)*(1-rise(age,6,7.55))*.76;
    ctx.beginPath();ctx.moveTo(x-siz*1.7,y+flap);ctx.quadraticCurveTo(x-siz*.68,y-2,x,y);
    ctx.quadraticCurveTo(x+siz*.66,y-2,x+siz*1.7,y+flap);ctx.stroke();
  }
  ctx.restore();
  return true;
}

/** Dust dispersal near the actual ground consequence; world anchored, behind markers.
 * The builder may give tracePoint = projected XY from world module. */
export function drawSonhaAir(ctx,event,{light='day',moving=true,tracePoint}={}){
  const t=finiteT(event);
  const n=light==='night',mist=n?'#a8bbc4':'#ccd3c2';
  const a=bell(t,29.4,32.4,34.8,42.8);
  if(a>0){
    const f=moving?clamp((t-30)/9):.6;
    const x=610-f*1270,y=95+f*690;
    soft(ctx,x,y,690,42,mist,a*.25,-.12);
    soft(ctx,x+230,y-65,470,25,mist,a*.11,-.11);
    // Cloud shadow touches native roof/canopy tops as the pressure passes. It is
    // narrow and follows exactly the same moving world front, never the HUD.
    soft(ctx,x+110,y-145,890,245,n?'#14222e':'#30413a',a*(n?.12:.28),-.12);
    soft(ctx,x-90,y-68,460,96,n?'#14222e':'#30413a',a*(n?.05:.09),-.13);
  }
  if(moving&&t>=29.5&&t<39.5){
    const tree=project(14.6,13.8);
    ctx.save();
    for(let i=0;i<14;i++){
      const age=t-(29.8+i*.19+(i%3)*.13);
      if(age<0||age>6.5)continue;
      // Falling flower petals originate INSIDE the Bạch Hoa canopy, then advect away.
      const x=tree.x+12+Math.sin(i*17.3)*66-37*age-4.6*age*age;
      const y=tree.y-132+Math.cos(i*13.1)*35+age*8+Math.sin(age*3+i)*9;
      ctx.save();ctx.translate(x,y);ctx.rotate(i*.73+age*2.8);
      ctx.globalAlpha=rise(age,0,.25)*(1-rise(age,5,6.5))*(n?.45:.76);
      ctx.fillStyle=i%4===0?'#b6a17b':'#f0dcc0';
      ctx.beginPath();ctx.ellipse(0,0,2.3+(i%3)*.35,1.1,0,0,tau);ctx.fill();ctx.restore();
    }
    ctx.restore();
  }
  const d=bell(t,36,38,40,45);
  tracePoint??=project(5.15,14.45);
  if(d>0&&tracePoint&&Number.isFinite(tracePoint.x)&&Number.isFinite(tracePoint.y)){
    const f=moving?clamp((t-36)/15):.55;
    const x=tracePoint.x-f*64,y=tracePoint.y-12+f*8;
    const dust=n?'#9eaca8':'#b7a585';
    soft(ctx,x,y,67+f*78,17+f*17,dust,d*.31,-.10);
    soft(ctx,x-33-f*24,y-9,44+f*43,12+f*9,dust,d*.16,-.18);
    // One short mineral plume rises from the blocked bridge approach as the
    // rock hits. Its anchored foot persists and its height decays after impact.
    const riseAge=moving?clamp((t-36)/3.7):1;
    const burst=bell(t,36,37.15,39.2,43.1);
    const px=tracePoint.x-riseAge*38,py=tracePoint.y-19-riseAge*74;
    soft(ctx,px,py,26+riseAge*52,17+riseAge*22,dust,burst*.43,-.36);
    soft(ctx,px+19,py+37,24+riseAge*21,31,dust,burst*.26,-.18);
    soft(ctx,px-22,py-20,22+riseAge*25,10+riseAge*12,dust,burst*.23,-.2);
  }
}
