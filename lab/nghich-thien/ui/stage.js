// Dựng cảnh Kính Đầm: bóng → mặt nước → vật thể → hậu kỳ. Chỉ đọc trạng thái trận, không đổi luật.
import {createGL,createBatch,createPasses,imageTexture,target,fullCell,WHITE} from './gl.js';
import {cells} from './atlas-cells.js';
import {GRID,NX,NZ,createRipples} from './ripples.js';
import {createCamera} from './camera.js';
import {drawHeron,heronPose} from './heron-rig.js';
import {heroFrame,heroUrls} from './hero-art.js';
import {SPOTS,inWater,shoreZ} from '../game/lake.js';
import {LIMITS,TINH,DAP,heroDistance,stateOf} from '../game/world.js';
const PROPS={pine:'pine',rock:'rock',stele:'stele',stone:'/assets/cinematic/stone.webp',props:'/assets/grove/arena-props.webp'};
const clamp=(n,a=0,b=1)=>Math.max(a,Math.min(b,n)),smooth=(a,b,x)=>{const t=clamp((x-a)/(b-a));return t*t*(3-2*t);};
const rnd=(i,k=0)=>{const s=Math.sin(i*91.7+k*47.3+3.1)*43758.5453;return s-Math.floor(s);};
const NIGHT=[.60,.74,.86],SHADE=[.62,.70,.74],MIST=[.50,.63,.67],BLACK=[.015,.018,.028],FIRE=[1.,.62,.30];

export async function loadArt(resolve=u=>u,progress=()=>{}){
  const urls=['atlas','sky',...Object.values(PROPS),...heroUrls],images={};let done=0;
  await Promise.all(urls.map(async url=>{const img=new Image();img.src=resolve(url);await img.decode();images[url]=img;progress(++done/urls.length);}));
  return {images,atlas:images.atlas,sky:images.sky};
}
export function createStage(canvas,art){
  const gl=createGL(canvas);if(!gl)return null;
  const batch=createBatch(gl),pass=createPasses(gl),cam=createCamera(),ripples=createRipples();
  const tex=imageTexture(gl,art.atlas),sky=imageTexture(gl,art.sky,{mip:false}),T={};
  for(const [url,img] of Object.entries(art.images))if(img!==art.atlas&&img!==art.sky)T[url]=imageTexture(gl,img,{repeat:url===PROPS.stone});
  const P=Object.fromEntries(Object.entries(PROPS).map(([k,u])=>[k,T[u]]));
  const skyT=target(gl),reflT=target(gl),mainT=target(gl),wave=gl.createTexture();
  gl.bindTexture(gl.TEXTURE_2D,wave);gl.texImage2D(gl.TEXTURE_2D,0,gl.R16F,NX,NZ,0,gl.RED,gl.FLOAT,null);
  for(const [k,v] of [[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR],[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE]])gl.texParameteri(gl.TEXTURE_2D,k,v);
  const fx=[],opts={motion:1,quality:1,cue:false,debug:false};
  let time=0,spotAt=0,pinAt=0,gait=0,acc=0,stepAt=0,dark=0,press=0,hurt=0,fade=1,calm=0,snap=0,vastAt=-99,lastHero={x:0,z:0},trail=[],info={};
  const reeds=[];
  for(let i=0;i<54;i++){const x=-930+i*35+rnd(i)*22,near=rnd(i,1),z=shoreZ(x)+(near<.6?-18-rnd(i,2)*34:30+rnd(i,2)*40);
    if(Math.abs(x-20)<230||Math.abs(x-560)<120||Math.abs(x+560)<130||Math.hypot(x,z-150)>960)continue;reeds.push({x,z,k:i%3,s:.62+rnd(i,3)*.55,flip:rnd(i,4)<.5});}
  for(let i=0;i<26;i++)reeds.push({x:-1250+rnd(i,7)*2500,z:-640-rnd(i,8)*330,k:i%3,s:.45+rnd(i,9)*rnd(i,5)*1.1,flip:i%2===0});
  const fixed=[
    {t:'pine',x:-748,z:318,w:470,color:SHADE},{t:'stele',x:-205,z:800,w:104,color:[.95,1,1]},{t:'rock',x:300,z:852,w:172,color:SHADE},{t:'rock',x:-420,z:846,w:136,color:SHADE,flip:true},
    {t:'rock',x:668,z:488,w:150,color:SHADE,flip:true},{t:'pine',x:800,z:760,w:330,color:SHADE,flip:true},{t:'rock',x:-880,z:-300,w:240,color:SHADE},{t:'rock',x:900,z:-330,w:260,color:SHADE,flip:true},{t:'pine',x:930,z:-420,w:420,color:SHADE},{t:'pine',x:-930,z:-460,w:400,color:SHADE,flip:true}
  ];
  const image=(t,x,y,w,o={})=>batch.sprite(t,fullCell(t),x,y,w,w*t.h/t.w,{ay:.985,...o});
  const flipV=(t,x,y,w,o={})=>batch.sprite(t,fullCell(t),x,y,w,-w*t.h/t.w,{ay:.985,...o});
  const add=e=>{e.at=time;fx.push(e);if(fx.length>140)fx.shift();};

  function event(w,e){
    const p=e;
    if(e.type==='contact'){
      if(e.kind==='sweep'||e.kind==='flick'){
        const s=e.side;for(let i=0;i<7;i++){const a=(-1.1+i*.36),d=130+i%3*70;ripples.push((e.kind==='flick'&&!(w.hero.x*s>0)?Math.sign(w.hero.x):s)*Math.cos(a)*d,Math.sin(a)*d,44,e.kind==='flick'?.75:1.1);}
        cam.kick(time,e.kind==='flick'?5:9);add({k:'gust',x:0,z:0,side:Math.sign(w.hero.x||s),life:.6,power:e.kind==='flick'?.7:1});
      }else{
        ripples.push(e.x,e.z,40,-1.5);ripples.push(e.x,e.z,20,1.6);add({k:'splash',x:e.x,z:e.z,life:.55,s:e.kind==='fish'?.8:1.25});
        for(let i=0;i<14;i++)add({k:'drop',x:e.x,z:e.z,vx:(rnd(i,time)-.5)*230,vz:(rnd(i,time+1)-.5)*180,vy:190+rnd(i,time+2)*260,life:.95});
        cam.kick(time,e.kind==='fish'?2.4:8);
        if(e.kind==='line'){const l=Math.hypot(e.x,e.z)||1;for(let d=80;d<LIMITS.line;d+=36)ripples.push(e.x/l*d,e.z/l*d,26,.95);add({k:'line',x:e.x/l,z:e.z/l,life:.55});}
      }
    }
    if(e.type==='reflected'&&!['sweep','flick'].includes(e.kind))ripples.push(e.x,e.z,18,-.12);
    if(e.type==='deflect'){add({k:'spark',x:e.x,z:e.z,life:.42});for(let i=0;i<9;i++)add({k:'mote',x:e.x,z:e.z,y:62,vx:(rnd(i,time)-.5)*420,vz:(rnd(i,time+3)-.5)*160,vy:90+rnd(i,time+5)*260,life:.5});ripples.push(e.x,e.z,52,.9);cam.kick(time,7);snap=.07;}
    if(e.type==='block'){add({k:'spark',x:e.x,z:e.z,life:.26,dim:.5});ripples.push(e.x,e.z,48,.9);cam.kick(time,8);}
    if(e.type==='hurt'||e.type==='felled'||e.type==='flung'){hurt=e.type==='flung'?.35:1;ripples.push(e.x,e.z,56,1.2);cam.kick(time,e.type==='flung'?8:13);if(e.type!=='flung')snap=.09;}
    if(e.type==='strike'){for(let i=0;i<(e.open?3:rnd(time)<.35?1:0);i++)add({k:'plume',x:e.x+(rnd(i,time)-.5)*40,z:e.z+4,y:110+rnd(i,time+1)*110,vx:(rnd(i,time+2)-.5)*80,vy:40,life:2.6,seed:i+time*10});cam.kick(time,e.open?3:1.2);if(e.open)snap=.035;ripples.push(0,0,30,e.open?.55:.16);}
    if(e.type==='dash'){ripples.push(e.x,e.z,40,.85*Math.max(.35,stateOf(w).ripple));}
    if(e.type==='cut'){add({k:'ink',x:e.x,z:e.z,life:1.1});ripples.push(e.x,e.z,18,.4);}
    if(e.type==='slip')cam.kick(time,6);
    if(e.type==='planted'){cam.kick(time,15);ripples.push(0,0,70,-1.6);add({k:'splash',x:52,z:4,life:.8,s:1.7});}
    if(e.type==='vast')vastAt=time;
    if(e.type==='cone'){ripples.push(p.x,p.z,24,1.1);add({k:'splash',x:p.x,z:p.z,life:.4,s:.5});}
    if(e.type==='coneShadow')ripples.push(p.x,p.z,12,-.07);
    if(e.type==='tube'){cam.kick(time,e.ok?4:e.close?6:1);if(e.ok){add({k:'spark',x:SPOTS.dap.x+34,z:SPOTS.dap.z,life:.36});snap=.05;}}
    if(e.type==='engage')add({k:'ring',life:1.2});
  }

  function update(w,dt,real){
    time+=dt;const h=w.hero,wet=inWater(h.x,h.z),s=stateOf(w),moved=Math.hypot(h.x-lastHero.x,h.z-lastHero.z);
    if(moved<80)gait+=moved*(h.running?.040:.056);lastHero={x:h.x,z:h.z};
    if(wet&&moved<80){
      stepAt+=moved;const stride=h.running?46:38;
      if(stepAt>stride){stepAt=0;ripples.push(h.x+(rnd(time*9|0)-.5)*12,h.z,h.running?30:23,(h.running?1.05:.52)*s.ripple*(h.dash?.7:1)+.03);}
      if(h.tremble>.05&&Math.sin(time*31)>.75)ripples.push(h.x+(rnd(time*77|0)-.5)*18,h.z+4,17,.26*h.tremble*s.ripple);
    }
    if(rnd(time*60|0,9)<.010*opts.motion)ripples.push(-700+rnd(time*50|0,2)*1400,-500+rnd(time*50|0,3)*1000,12,.12);
    if(w.t>spotAt&&!w.activity&&!w.heron.engaged&&!w.heron.scene){spotAt=w.t+2.4;for(const id of ['tinh','dap'])ripples.push(SPOTS[id].x,SPOTS[id].z,16,.42);}
    if(w.heron.act&&w.heron.act.kind!=='fish'&&time>pinAt)for(const hit of w.heron.act.hits)if(hit.locked&&!hit.done&&['stab','combo','line'].includes(hit.kind)){pinAt=time+.13;ripples.push(hit.x,hit.z,12,.07);} // nước run ở chỗ đã chốt
    const he=w.heron,hushing=he.hush&&w.t>he.hush.start+.1,flat=he.scene?.id==='plant'&&he.scene.placed&&w.t<he.scene.end-3;
    if(he.scene?.id==='plant'&&!he.scene.placed&&w.t>he.scene.slip&&rnd(time*60|0,5)<.5)ripples.push((rnd(time*60|0,6)-.5)*170,(rnd(time*60|0,7)-.5)*120,30,.8*(rnd(time*60|0,8)-.3));
    ripples.still(flat?1:hushing?.75:0);calm+=((flat?1:hushing?.9:w.activity?.id==='tinh'?.75*w.activity.calm:0)-calm)*Math.min(1,dt*(flat?9:2.6));
    acc+=dt;let n=0;while(acc>1/60&&n<4){ripples.step();acc-=1/60;n++;}if(n===4)acc=0;
    const boil=he.scene?.id==='plant'?smooth(he.scene.slip,he.scene.slip+1.4,w.t)*(1-smooth(he.scene.foot-.05,he.scene.foot+.35,w.t)):0;dark+=(boil-dark)*Math.min(1,dt*(boil>dark?3:14));
    press+=(clamp((h.pressure-s.steady*.55)*1.25)*(h.mode==='down'?.4:1)-press)*Math.min(1,dt*2.5);hurt*=Math.exp(-dt*1.9);
    cam.follow(w,real,time,opts.motion);
    if(h.dash&&opts.motion)trail.push({x:h.x,z:h.z,at:time,frame:heroFrame(s.outfit,h,w.t,gait,true),flip:cam.flip});trail=trail.filter(q=>time-q.at<.2);
  }
  const haze=(d,c)=>{const k=smooth(800,2600,d)*.72;return [c[0]+(MIST[0]*.52-c[0])*k,c[1]+(MIST[1]*.52-c[1])*k,c[2]+(MIST[2]*.55-c[2])*k];};

  function heroSprite(w,mirror,o={}){
    const h=w.hero,s=stateOf(w),f=o.frame??heroFrame(s.outfit,h,w.t,gait,w.heron.engaged&&heroDistance(w)<560);
    if(Math.abs(h.face.x)>.12)cam.flip=h.face.x<0;
    const flip=o.flip??cam.flip,[x,y,m]=cam.project(o.x??h.x,0,o.z??h.z),t=T[f.url],hh=f.height*m,ww=hh*f.cell[2]/f.cell[3];
    const wet=inWater(h.x,h.z),sink=wet?4*m:0,fire=smooth(260,40,Math.hypot(h.x-SPOTS.fire.x,h.z-SPOTS.fire.z)),shake=h.tremble>.05?Math.sin(time*47)*1.1*h.tremble*m*opts.motion:0;
    const c=o.color??[.74+fire*.34,.86+fire*.06,.98-fire*.18];
    if(mirror>0&&w.heron.engaged&&!o.frame)batch.sprite(tex,cells.glow,x,y-48*m,120*m,170*m,{color:[.50,.68,.72],alpha:.20,add:.85});
    batch.sprite(t,f.cell,x+shake,y+(mirror>0?sink:-sink),ww,hh*mirror,{ay:.985,flip,color:c,alpha:o.alpha??1,add:o.add??0});
    if(mirror>0&&wet&&!o.frame){const k=m*(h.mode==='down'?1.7:1);batch.sprite(tex,cells.blob,x,y+2*m,62*k,13*k,{color:[.02,.05,.06],alpha:.42});batch.sprite(tex,cells.glow,x,y+4*m,78*k,12*k,{color:[.5,.64,.68],alpha:.22,add:.7});}
    if(mirror>0&&!wet&&!o.frame)batch.sprite(tex,cells.blob,x+7*m,y+1*m,66*m,15*m,{color:BLACK,alpha:.5});
  }
  function heron(w,mirror){
    const lead=mirror<0,p=heronPose(w,lead,time),[x,y,m]=cam.project(0,0,0),flipT=clamp((w.t-w.heron.sideAt)/.26),side=w.heron.side*(flipT<1?-Math.cos(flipT*Math.PI):1);
    let aim=null;
    if(p.aim){const [ax,ay]=cam.project(p.aim.x,0,p.aim.z);aim=[(ax-x)/m/(Math.abs(side)<.2?.2*Math.sign(side||1):side),(y-ay)/m*mirror];}
    const lit=1.06+(w.heron.scene?.placed?.12:0);
    if(mirror>0){batch.sprite(tex,cells.blob,x,y+3*m,120*m,22*m,{color:[.01,.03,.04],alpha:.45});batch.sprite(tex,cells.glow,x,y+4*m,140*m,16*m,{color:[.55,.68,.7],alpha:.22,add:.7});
      for(let i=0;i<7;i++){const a=time*.35+i*.9,r=(20+i%3*16)*(1+dark*2);batch.sprite(tex,cells['puff'+i%3],x+Math.cos(a)*r*m,y+Math.sin(a)*r*.22*m,(64+dark*190)*m,(17+dark*62)*m,{rot:a*.1,color:BLACK,alpha:.34+dark*.4});}}
    return drawHeron(batch,tex,p,{x,y,scale:m,side,mirror,time,tint:[.92,1.0,1.06],light:mirror<0?lit*(1.34+.30*p.reach+.12*p.coil):lit,aim});
  }
  function drawProps(mirror,zMin,zMax){
    for(const o of sorted){
      if(o.z<zMin||o.z>=zMax)continue;
      const [x,y,m,d]=cam.project(o.x,0,o.z);if(d<80||x<-500||x>cam.W+500)continue;
      if(o.reed){
        if(mirror<0&&o.z>shoreZ(o.x))continue;
        const gust=opts.motion*(Math.sin(time*.9+o.x*.01)*.035+Math.sin(time*2.1+o.x*.03)*.02),push=lean(o),c=cells['reed'+o.k],h=250*o.s*m,ww=h*c[2]/c[3];
        const col=haze(d,[.62,.76,.82]),dx=(gust+push)*h*mirror;const l=o.flip?ww/2:-ww/2;
        batch.quad(tex,[c[0],c[1],c[2],c[3]],x+l+dx,y-h*mirror,x-l+dx,y-h*mirror,x-l,y,x+l,y,col,col,.96);
      }else{
        const t=P[o.t];if(mirror<0&&o.z>shoreZ(o.x)+40)continue;
        if(mirror>0)batch.sprite(tex,cells.blob,x+o.w*.1*m,y-3*m,o.w*1.05*m,o.w*.16*m,{color:BLACK,alpha:.55});
        (mirror>0?image:flipV)(t,x,y+(mirror>0?4*m:0),o.w*m,{flip:o.flip,color:haze(d,o.color)});
      }
    }
  }
  const sorted=[...fixed,...reeds.map(r=>({...r,reed:true}))].sort((a,b)=>a.z-b.z);
  let gustNow={at:-9,side:1};
  const lean=o=>{const k=Math.max(0,1-(time-gustNow.at)/1.6),d=Math.hypot(o.x,o.z);return k&&d<900?Math.sign(o.x||1)*.32*k*Math.sin(Math.min(1,(time-gustNow.at)*4)*Math.PI*.5)*(1-d/1100):0;};

  function training(w,mirror){
    const a=w.activity,sp=SPOTS;
    // ống trúc: luôn có mặt ở bờ phải
    {const px=sp.dap.x+78,pz=sp.dap.z-6,[x,y,m]=cam.project(px,0,pz),len=126*m;let swing=.34;
      const drop=a?.id==='dap'?(a.drop?.locked||a.drop&&w.t>a.drop.ref-.5&&(!a.last||w.t-a.last.at>.6)?a.drop:a.last&&w.t-a.last.at<.7?a.last:a.drop):null;
      if(drop){const at=mirror<0?drop.ref:drop.at,q=w.t-at;swing=q<-.5?.34:q<-.12?.34+smooth(-.5,-.14,q)*.42:q<0?.76-1.02*smooth(-.12,0,q):drop.ok?-.26+.95*smooth(0,.10,q)-.35*smooth(.12,.55,q):-.26+.6*smooth(.12,.6,q);if(mirror>0&&q<-.14)swing=.34;}
      else swing+=Math.sin(time*.8)*.02;
      const py=y-78*m*mirror;batch.sprite(tex,cells.bamboo,x,y,118*m,13*m,{ax:.0,ay:.5,rot:-Math.PI/2*mirror,color:[.46,.52,.60]});
      const ang=(Math.PI+swing)*1;const c=Math.cos(ang),s=Math.sin(ang)*mirror;
      const ex=x+c*len,ey=py+s*len,bx=x-c*len*.42,by=py-s*len*.42,nx=-s*9*m,ny=c*9*m;
      batch.quad(tex,cells.bamboo,bx+nx,by+ny,ex+nx,ey+ny,ex-nx,ey-ny,bx-nx,by-ny,[.50,.56,.66],[.50,.56,.66],1);}
    if(a?.id==='tinh'&&a.drop){
      const p=a.drop,at=mirror<0?p.ref:p.at,fall=TINH.fall,q=(w.t-(at-fall))/fall;
if(q>0&&q<1){const [x,y,m]=cam.project(p.x,0,p.z),hh=190*(1-q*q)*m;batch.sprite(tex,cells.cone,x,y-hh*mirror,30*m,36*m*mirror,{rot:q*7,color:mirror<0?[1.5,1.5,1.4]:[.86,.90,.92]});}
      // bóng quả thông: viền trăng quanh hình đang rơi trong nước, rồi một vòng sáng ở chỗ nó chạm
      if(mirror>0){const r=(w.t-(p.ref-fall))/fall;if(r>0&&r<1.4){const z=Math.min(1,r),k=r<1?.9:1-(r-1)/.4,[x,y,m]=cam.project(p.x,0,p.z),hh=190*(1-z*z)*m;
        batch.sprite(tex,cells.glow,x,y+hh,(r<1?74:112)*m,(r<1?74:38)*m,{color:[.86,.98,.96],alpha:.62*k,add:.75});if(r<1)batch.sprite(tex,cells.cone,x,y+hh,28*m,-33*m,{rot:r*7,color:[.30,.36,.38],alpha:.95});}}
    }
  }
  function threads(w){
    for(const s of w.threads){
      const near=Math.hypot(s.x-w.hero.x,s.z-w.hero.z),al=(.30+.5*smooth(620,160,near))*clamp((w.t-s.born)*.8);
      for(let i=0;i<9;i++){const b=i*11*s.size,wob=Math.sin(w.t*(s.fear?14:3.6)-i*.75+s.wave)*(3+i*1.0),x=s.x-Math.cos(s.dir)*b-Math.sin(s.dir)*wob,z=s.z-Math.sin(s.dir)*b*.85+Math.cos(s.dir)*wob;
        const [sx,sy,m]=cam.project(x,0,z),r=(17-i*1.55)*s.size*m;batch.sprite(tex,cells.blob,sx,sy,r*2.3,r*1.0,{color:BLACK,alpha:al*(1-i*.07)});}
    }
  }
  function effects(w){
    for(const e of fx){
      const q=(time-e.at)/e.life;if(q>=1)continue;const x3=e.x??0,z3=e.z??0,age=time-e.at;
      if(e.k==='splash'){const [x,y,m]=cam.project(x3,0,z3),g=Math.sin(Math.min(1,q*1.5)*Math.PI*.5),h=165*e.s*g*m;batch.sprite(tex,cells.splash,x,y+4*m,104*e.s*m*(.6+q*.7),h,{ay:1,color:[.78,.92,.95],alpha:(1-q)*.95});batch.sprite(tex,cells.puff1,x,y-30*m,190*e.s*m*(.5+q),120*e.s*m*(.5+q),{color:[.6,.74,.78],alpha:.34*(1-q)});}
      if(e.k==='drop'){const y3=e.vy*age-560*age*age;if(y3<0)continue;const [x,y,m]=cam.project(x3+e.vx*age,y3,z3+e.vz*age);batch.sprite(tex,cells.blob,x,y,3.6*m,6*m,{color:[.82,.95,.98],alpha:.85*(1-q)});}
      if(e.k==='spark'){const [x,y,m]=cam.project(x3,60,z3),k=(1-q)*(e.dim??1);batch.sprite(tex,cells.glow,x,y,240*m*(.5+q*.8),240*m*(.5+q*.8),{color:[.96,.92,.76],alpha:.42*k*k,add:1});for(let i=0;i<3;i++)batch.sprite(tex,cells.streak,x,y,(210-i*46)*m*(.5+q*.7),(8-i*1.5)*m,{rot:-.5+i*1.15,color:[1,.96,.82],alpha:.95*k,add:.9});}
      if(e.k==='mote'){const [x,y,m]=cam.project(x3+e.vx*age,(e.y??40)+e.vy*age-420*age*age,z3+e.vz*age);batch.sprite(tex,cells.glow,x,y,15*m,15*m,{color:[1,.9,.66],alpha:1-q,add:1});}
      if(e.k==='plume'){const y3=Math.max(3,e.y+e.vy*age-62*age),sw=Math.sin(age*3.4+e.seed),[x,y,m]=cam.project(x3+e.vx*age+sw*18,y3,z3);batch.sprite(tex,cells.lance,x,y,30*m,7*m*(.35+.65*Math.abs(Math.sin(age*2.6+e.seed))),{rot:sw*.8+e.seed,color:[.50,.60,.66],alpha:Math.min(.8,(1-q)*3)});}
      if(e.k==='ink'){for(let i=0;i<4;i++){const a=i*1.6+e.at,[x,y,m]=cam.project(x3+Math.cos(a)*50*q,14*q*i,z3+Math.sin(a)*30*q);batch.sprite(tex,cells['puff'+i%3],x,y,(36+70*q)*m,(20+44*q)*m,{color:BLACK,alpha:.7*(1-q)});}}
      if(e.k==='gust')for(let i=0;i<9;i++){const d=(70+q*430)*(.7+rnd(i)*.5),a=(rnd(i,2)-.5)*1.5,[x,y,m]=cam.project(e.side*Math.cos(a)*d,40+rnd(i,3)*150,Math.sin(a)*d*.8);batch.sprite(tex,cells.puff2,x,y,(130+q*190)*m,(40+q*60)*m,{rot:a*.2,color:[.66,.80,.84],alpha:.24*(1-q)*e.power});}
      if(e.k==='line')for(let i=0;i<26;i++){const d=60+i*22+rnd(i,4)*12,on=clamp(q*3.4-i*.035);if(!on)continue;const [x,y,m]=cam.project(e.x*d-e.z*(rnd(i,5)-.5)*16,0,e.z*d+e.x*(rnd(i,5)-.5)*16);batch.sprite(tex,cells.splash,x,y+3*m,(50+rnd(i,6)*46)*m,(50+rnd(i,7)*110)*on*(1-q)*m,{ay:1,rot:(rnd(i,8)-.5)*.3,flip:i%2>0,color:[.66,.82,.87],alpha:.62*(1-q)});}
    }
    for(let i=fx.length-1;i>=0;i--)if(time-fx[i].at>=fx[i].life)fx.splice(i,1);
  }
  function fire(mirror){
    const f=SPOTS.fire,[x,y,m]=cam.project(f.x,0,886),k=.86+.14*Math.sin(time*9)*Math.sin(time*5.3);
    if(mirror<0)return;
    batch.sprite(tex,cells.glow,x,y,520*m*k,190*m*k,{color:FIRE,alpha:.30,add:1});
    for(let i=0;i<5;i++)batch.sprite(P.props,[0,0,P.props.w/6,P.props.w/6*.7],x+(i-2)*15*m,y+(i%2)*5*m,30*m,20*m,{ay:.8,color:[.42,.36,.34]});
    for(let i=0;i<3;i++)batch.sprite(tex,cells.bamboo,x+(i-1)*9*m,y-4*m,48*m,7*m,{rot:-.5+i*.5,color:[.35,.22,.16]});
    for(let i=0;i<8;i++){const q=(time*(1.0+rnd(i)*.5)+rnd(i,1))%1,s=(1-q*.8)*(58+rnd(i,2)*26)*m;batch.sprite(tex,cells.glow,x+(Math.sin(time*5+i*2)*5*q+(rnd(i,3)-.5)*20*(1-q))*m,y-(10+q*62)*m,s*.9,s*1.9,{color:[1,.72-q*.42,.32-q*.26],alpha:(1-q)*.85,add:1});}
    for(let i=0;i<4;i++){const q=(time*.35+rnd(i,6))%1;batch.sprite(tex,cells.glow,x+(Math.sin(time+i*3)*26*q)*m,y-(30+q*170)*m,4*m,4*m,{color:FIRE,alpha:1-q,add:1});}
  }
  function mist(front){
    const n=opts.quality>.6?9:5;
    for(let i=0;i<n;i++){const drift=((time*(4+rnd(i)*5)*opts.motion+rnd(i,1)*2600)%2600)-1300,z=front?470+rnd(i,2)*330:-760+rnd(i,2)*420,[x,y,m]=cam.project(drift,front?12:34,z);
      batch.sprite(tex,cells['puff'+i%3],x,y,(front?620:960)*m,(front?90:210)*m,{color:MIST,alpha:front?.055:.21});}
  }
  function lamps(w){ // đèn thôn: phía hạ lưu, xa bên trái, có vệt soi trên nước
    const y0=cam.horizon(),k0=cam.foc/900,x0=cam.W*.5-(cam.x+980)*.34*k0;
    for(let i=0;i<12;i++){
      if(i>=w.lamps)continue;const x=x0+((i%6)*21+(i>5?11:0)+rnd(i)*9)*k0,y=y0+(6+(i>5?5:0)+rnd(i,2)*3)*k0,k=.8+.2*Math.sin(time*(2+rnd(i,3)*3)+i);
      batch.sprite(tex,cells.glow,x,y,17*k0,13*k0,{color:[1,.66,.30],alpha:.42*k,add:1});batch.sprite(tex,cells.glow,x,y,4.4*k0,4.4*k0,{color:[1,.88,.62],alpha:.9*k,add:1});
      batch.sprite(tex,cells.glow,x+Math.sin(time*2+i)*k0,y+15*k0,4*k0,26*k0,{color:[1,.66,.32],alpha:.26*k,add:1});}
  }
  // Mỏ trong bóng bắt trăng: một vệt sáng trỏ đúng chỗ sắp bị mổ. Nước càng đục, vệt càng tan.
  function shadowBill(w){
    const q=info.shade;if(!q?.aim||q.reach<.05||w.heron.act?.kind==='fish'&&heroDistance(w)>700)return;
    const [hx,hy]=q.head,[ax,ay]=q.aim,l=Math.hypot(ax-hx,ay-hy),d=Math.atan2(ay-hy,ax-hx),m=cam.project(0,0,0)[2],see=clamp(.25+.75*ripples.clarity(w.hero.x*.7,w.hero.z*.7,90)),k=q.reach*see*(w.heron.act.kind==='fish'?.45:1);
    if(l<4)return;
    const n=q.reach>.97?l:Math.min(l,118*m),ex=hx+Math.cos(d)*n,ey=hy+Math.sin(d)*n;
    batch.sprite(tex,cells.blob,(hx+ex)/2,(hy+ey)/2,n*1.25,26*m,{rot:d,color:[.01,.03,.04],alpha:.55*k});
    batch.sprite(tex,cells.streak,hx+Math.cos(d)*n*.5,hy+Math.sin(d)*n*.5,n*1.12,11*m,{rot:d,color:[.92,1,.98],alpha:.92*k,add:.35});
    if(q.reach>.97)batch.sprite(tex,cells.glow,ax,ay,96*m,34*m,{color:[.86,.98,.96],alpha:.62*k,add:.75});
  }
  function crack(w){ // Thủy Tuyến: vết nứt sáng chạy dần từ chân nó, xuyên qua chỗ đã chốt, tới hết tầm
    const hit=w.heron.act?.hits.find(h=>h.kind==='line'&&h.locked&&!h.done);if(!hit)return;const g=clamp((w.t-hit.ref)/(hit.at-hit.ref)/.62),l=Math.hypot(hit.x,hit.z)||1,ux=hit.x/l,uz=hit.z/l,n=17;let a=null;
    for(let i=0;i<=n;i++){const k=i/n;if(k>g)break;const s=46+k*(LIMITS.line-46),j=(rnd(i,31)-.5)*20*(i>0?1:0),b=cam.project(ux*s-uz*j,0,uz*s+ux*j);
      if(a){const dx=b[0]-a[0],dy=b[1]-a[1],len=Math.hypot(dx,dy),r=Math.atan2(dy,dx),x=(a[0]+b[0])/2,y=(a[1]+b[1])/2;batch.sprite(tex,cells.glow,x,y,len*1.9,26*b[2],{rot:r,color:[.70,.90,.92],alpha:.34,add:.8});batch.sprite(tex,cells.streak,x,y,len*1.5,6.5*b[2],{rot:r,color:[.95,1,.99],alpha:.95,add:.4});}a=b;}
  }
  function cues(w){ // trợ giúp nhìn: vạch báo chỗ mổ, bật trong Tùy chỉnh
    const a=w.heron.act;if(!opts.cue&&!opts.debug||!a||a.kind==='fish')return;
    for(const hit of a.hits){if(!hit.locked||hit.done)continue;const q=clamp((w.t-hit.ref)/(hit.at-hit.ref));
      const dot=(x,z,r=7,al=.9)=>{const [sx,sy,m]=cam.project(x,0,z);batch.sprite(tex,cells.blob,sx,sy,r*2*m,r*m,{color:[1,.80,.42],alpha:al,add:.4});};
      if(hit.kind==='line'){const l=Math.hypot(hit.x,hit.z)||1;for(let d=70;d<LIMITS.line;d+=26)dot(hit.x/l*d,hit.z/l*d,6,.3+.6*q);}
      else if(hit.kind==='sweep'||hit.kind==='flick'){const r=hit.kind==='sweep'?LIMITS.sweep:LIMITS.flick;for(let i=0;i<40;i++){const an=i/40*Math.PI*2,x=Math.cos(an)*r,z=Math.sin(an)*r;if(hit.kind==='sweep'&&x*hit.side<-34)continue;dot(x,z,5,.25+.6*q);}}
      else{const r=LIMITS.stabHit*(2-q);for(let i=0;i<18;i++){const an=i/18*Math.PI*2;dot(hit.x+Math.cos(an)*r,hit.z+Math.sin(an)*r,4.5);}}}
  }

  function vast(q){ // trải phẳng trên mặt đầm; chia lưới cả hai chiều để hình không gãy theo phối cảnh
    const c=cells.vast,n=26,mx=12,span=2300,len=span*.86,z0=-3000+q*4900,cx=150-q*130,col=[.008,.018,.026],a=.80*smooth(0,.10,q)*(1-smooth(.92,1,q));
    let last=null;
    for(let i=0;i<=n;i++){const z=z0+(i/n-.5)*len;if(z>cam.z-150)break;const row=[];
      for(let k=0;k<=mx;k++){const u=k/mx-.5;row.push(cam.project(cx+span*u+Math.sin(z*.012+time*1.3+u*5)*9,0,z));}
      if(last){const f=1-smooth(1900,4200,row[0][3]);for(let k=0;k<mx;k++){const A=last[k],B=last[k+1],C=row[k+1],D=row[k];batch.quad(tex,[c[0]+c[2]*k/mx,c[1]+c[3]*(i-1)/n,c[2]/mx,c[3]/n],A[0],A[1],B[0],B[1],C[0],C[1],D[0],D[1],col,col,a*f);}}
      last=row;}
    return a*smooth(.32,.55,q)*(1-smooth(.80,.95,q));
  }
  function draw(w){
    const W=canvas.width,H=canvas.height;cam.resize(W,H);cam.follow(w,0,time,opts.motion);
    for(const t of [skyT,reflT,mainT])t.size(W,H);
    batch.calls=batch.quads=0;const hor=cam.horizon(),bh=Math.max(H*.80,W*1.16*700/2048),bw=bh*2048/700,sx=W*.5-bw*.56-cam.x*.055*H/720;
    const vh=Math.max(hor/.70,W*1.09*700/2048),vw=vh*2048/700; // trời thật: thu nhỏ hơn bóng để thấy trọn vành trăng
    const rect=[sx/W,bh/H,bw/W,(hor+bh*.19)/H],view=[.5-vw/W*.53-cam.x*.035/W*H/720,vh/H,vw/W,(hor+vh*.30)/H],below=[.262,.352,.380];
    gl.viewport(0,0,W,H);
    const into=t=>gl.bindFramebuffer(gl.FRAMEBUFFER,t?t.f:null);
    into(skyT);pass.copy({img:sky.t},{rect:view,flip:0,below});
    into(reflT);pass.copy({img:sky.t},{rect,flip:1,below});
    const hz=w.hero.z,split=[...new Set([0,hz])].sort((a,b)=>a-b);
    batch.begin(W,H);
    const vastQ=(time-vastAt)/7.5;
    mist(false);
    const world=(mirror)=>{
      drawProps(mirror,-9999,split[0]);
      for(let i=0;i<split.length;i++){if(split[i]===0)info[mirror<0?'shade':'heron']=heron(w,mirror);if(split[i]===hz)person(w,mirror);drawProps(mirror,split[i],split[i+1]??9999);if(split[i]===hz&&mirror>0)effects(w);}
    };
    world(-1);training(w,-1);let cover=0;if(vastQ>0&&vastQ<1)cover=vast(vastQ);batch.flush();
    gl.bindTexture(gl.TEXTURE_2D,wave);gl.texSubImage2D(gl.TEXTURE_2D,0,0,0,NX,NZ,gl.RED,gl.FLOAT,ripples.data);
    into(mainT);
    pass.water({sky:skyT.t,refl:reflT.t,wave,stone:P.stone.t},{size:[W,H],time:opts.motion?time:time*.25,foc:cam.foc,pitch:cam.pitch,horizon:hor,cam:[cam.x,cam.y,cam.z],grid:[GRID.x,GRID.z,GRID.w,GRID.h],calm,dark,light:1-.8*cover,moonX:sx+bw*.683,far:3600});
    batch.begin(W,H);mist(false);lamps(w);threads(w);shadowBill(w);crack(w);cues(w);world(1);training(w,1);fire(1);mist(true);{const e=info.heron?.eye,k=w.heron.look*(1-(w.heron.hush?1:0));if(e&&k>.3){const m=cam.project(0,0,0)[2];batch.sprite(tex,cells.glow,e[0],e[1],13*m,13*m,{color:[1,.80,.42],alpha:.5*k,add:1});}}batch.flush();
    into(null);gl.viewport(0,0,W,H);
    const [cx,cy]=info.heron?.eye??[W/2,H/2];
    pass.post({img:mainT.t},{size:[W,H],time,press:press*opts.press,fade,hurt:hurt*.8,cold:calm*.5,hub:[cx/W,1-cy/H]});
  }
  opts.press=1;
  function person(w,mirror){
    if(mirror>0)for(const q of trail)heroSprite(w,1,{frame:q.frame,x:q.x,z:q.z,flip:q.flip,alpha:.30*(1-(time-q.at)/.2),color:[.55,.78,.86],add:.4});
    heroSprite(w,mirror);
    if(mirror>0&&w.hero.attack?.done&&w.t-w.hero.attack.impact<.13){const h=w.hero,[x,y,m]=cam.project(h.x+h.face.x*36,48,h.z+h.face.z*36),k=1-(w.t-h.attack.impact)/.13;batch.sprite(tex,cells.slash,x,y,150*m,86*m*(h.attack.index===1?-1:1),{ay:.6,flip:cam.flip,rot:(cam.flip?-1:1)*(.35+h.attack.index*.2),color:[.86,.97,1],alpha:k*.95,add:.6});}
  }
  return {gl,cam,opts,ripples,event:(w,e)=>{if(e.type==='contact'&&['sweep','flick'].includes(e.kind))gustNow={at:time};if(e.type==='slip'||e.type==='planted')gustNow={at:time};event(w,e);},update,draw,
    get time(){return time;},get snap(){return snap;},useSnap(dt){snap=Math.max(0,snap-dt);},set fade(v){fade=v;},get fade(){return fade;},get press(){return press;},get calm(){return calm;},get dark(){return dark;},stats:()=>({calls:batch.calls,quads:batch.quads}),clarity:()=>ripples.clarity(0,60,150)};
}
