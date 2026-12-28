/* THIÊN UY 02 · Khai Mục anatomical layer.
 * R2 imagery remains untouched. A locally articulated 2D mesh transfers
 * weight through the head/neck while all ground-contact vertices stay fixed.
 * Existing registered eye patches make the eyelid reveal a physical slit.
 * No time, task, save or player inputs are read here. */
const W=1000,H=667,PAD=80;
const clamp=(n,a=0,b=1)=>Math.max(a,Math.min(b,n));
const ease=(n)=>{n=clamp(n);return n*n*(3-2*n);};
const ramp=(t,a,b)=>ease((t-a)/(b-a));
const mix=(a,b,p)=>a+(b-a)*p;
const X=[0,110,220,330,440,550,670,825,1000];
const Y=[0,90,180,270,360,450,540,667];
let composite,poseCanvas,lidCanvas,cachedKey=null,cachedSlot=null;
const make=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c;};
const imageReady=(img)=>img&&img.complete&&img.naturalWidth>0;
/* One deliberate gathering of the breath, then the gaze leads the slow mass.
 * t=0..11,79..239: R2 rest; 12..27: lift/muzzle constriction;
 * 28..36: lift eyelid gradually with a pause in body movement;
 * 36..46: slow bow / release; 46..73: return to rest. */
export function lifePoseAt(t,age={breath:.35,eye:0},moving=true){
  const restBreath=moving?clamp(age.breath??.35):.35;
  const isEvent=t>=12&&t<78;
  if(!isEvent)return {active:false,headX:0,headY:0,gill: .40+.55*restBreath,closed:.15*(1-(moving?age.eye??0:0)),aperture:1,body:0,wide:0};
  const gather=ramp(t,12,25)*(1-ramp(t,35,43));
  const bow=ramp(t,35.5,42)*(1-ramp(t,50,73));
  const inhale=ramp(t,16,27)*(1-ramp(t,35,46));
  const close=ramp(t,13,25);
  const open=ramp(t,28.8,35);
  const rest=ramp(t,58,78);
  return {active:true,
    headX: 14*gather-59*bow,
    headY: -24*gather+35*bow,
    gill: mix(mix(.40+.55*restBreath,.98,inhale),.75,bow),
    closed:mix(mix(.15,1,close)*(1-ramp(open,.68,1)),.15,rest),
    aperture:mix(open,1,rest),
    body: 19*inhale+17*bow,
    wide:ramp(t,29.6,35)*(1-ramp(t,49,70)),
  };
}
function displacement(x,y,p){
  // The crown and head are a broad continuous field, attached at the neck.
  // At the planted feet (y>=540) both displacement components are exactly 0.
  const head=(1-ease((x-360)/340))*(1-ease((y-330)/190));
  const gill=Math.exp(-(((x-215)/135)**2+((y-405)/86)**2))*(1-ease((y-454)/86));
  const rib=Math.exp(-(((x-470)/205)**2+((y-355)/170)**2))*(1-ease((y-405)/135));
  const contact=1-ease((y-445)/95);
  return {x:x+p.headX*head*contact-p.body*.40*gill*contact+p.body*.24*rib*contact,
          y:y+p.headY*head*contact+p.body*.75*gill*contact-p.body*.22*rib*contact};
}
/* Exact source-to-dest affine transfer of each local triangle; clip seam expands
 * ~1.3px into neighbors to avoid subpixel cracks, without blurring anatomy.
 * Every adjacent vertex is shared; no cutout head pasted over old outline. */
function triangle(c,img,a,b,d,A,B,D){
  const ux=b.x-a.x,uy=b.y-a.y,vx=d.x-a.x,vy=d.y-a.y,det=ux*vy-uy*vx;
  if(!det)return;
  const px=B.x-A.x,py=B.y-A.y,qx=D.x-A.x,qy=D.y-A.y;
  const aa=(px*vy-qx*uy)/det,cc=(qx*ux-px*vx)/det;
  const bb=(py*vy-qy*uy)/det,dd=(qy*ux-py*vx)/det;
  const ee=A.x-aa*a.x-cc*a.y,ff=A.y-bb*a.x-dd*a.y;
  const cx=(A.x+B.x+D.x)/3,cy=(A.y+B.y+D.y)/3;
  const expand=(p)=>{const dx=p.x-cx,dy=p.y-cy,m=Math.hypot(dx,dy)||1;return [p.x+dx*1.35/m,p.y+dy*1.35/m];};
  const l=Math.max(0,Math.floor(Math.min(a.x,b.x,d.x))-3),top=Math.max(0,Math.floor(Math.min(a.y,b.y,d.y))-3);
  const w=Math.min(W,Math.ceil(Math.max(a.x,b.x,d.x))+3)-l,h=Math.min(H,Math.ceil(Math.max(a.y,b.y,d.y))+3)-top;
  c.save();c.beginPath();c.moveTo(...expand(A));c.lineTo(...expand(B));c.lineTo(...expand(D));c.closePath();c.clip();
  c.transform(aa,bb,cc,dd,ee,ff);
  c.drawImage(img,l,top,w,h,l,top,w,h);c.restore();
}
function warp(c,img,p){
  c.clearRect(0,0,c.canvas.width,c.canvas.height);
  const grid=Y.map(y=>X.map(x=>displacement(x,y,p)));
  for(let j=0;j<Y.length-1;j++)for(let i=0;i<X.length-1;i++){
    const a={x:X[i],y:Y[j]},b={x:X[i+1],y:Y[j]},d={x:X[i],y:Y[j+1]},e={x:X[i+1],y:Y[j+1]};
    const A=grid[j][i],B=grid[j][i+1],D=grid[j+1][i],E=grid[j+1][i+1];
    triangle(c,img,a,b,d,A,B,D);
    triangle(c,img,b,e,d,B,E,D);
  }
}
function applyPatches(c,{beast,closedEye,openEye,gillPatch,wideEye},p,age,moving){
  c.clearRect(0,0,W,H);c.globalAlpha=1;c.drawImage(beast,0,0,W,H);
  if(imageReady(gillPatch)){
    c.globalAlpha=p.gill;c.drawImage(gillPatch,78,316,247,182);
  }
  if(imageReady(openEye)){
    c.globalAlpha=p.active?.97:.86+.10*(moving?age.eye??0:0);
    c.drawImage(openEye,266,259,239,127);
  }
  if(imageReady(wideEye)&&p.wide>0){
    c.globalAlpha=p.wide;c.drawImage(wideEye,266,259,239,127);
  }
  if(imageReady(closedEye)&&p.closed>0){
    c.globalAlpha=p.closed;
    if(!p.active||p.aperture<=.001||p.aperture>=.99){
      c.drawImage(closedEye,268,260,235,127);
    }else{
      lidCanvas||=make(235,127);const l=lidCanvas.getContext('2d');
      l.clearRect(0,0,235,127);l.globalAlpha=1;l.globalCompositeOperation='source-over';
      l.drawImage(closedEye,0,0,235,127);
      // This slit follows the actual tilted lids in the registered R2 patch.
      // Aperture expands from the pupil, revealing the open layer beneath.
      l.globalCompositeOperation='destination-out';l.filter='blur(1px)';
      l.fillStyle='#000';l.beginPath();l.ellipse(112,65,82*(.32+.68*p.aperture),19*p.aperture,-.31,0,Math.PI*2);l.fill();
      l.filter='none';l.globalCompositeOperation='source-over';
      c.drawImage(lidCanvas,268,260,235,127);
    }
  }
  c.globalAlpha=1;
}
export function drawKhaiMucBody(ctx,{beast,closedEye,openEye,gillPatch,wideEye,x,y,w,h,age={},sonha,moving=true}){
  const raw=sonha?.t??sonha?.elapsed??sonha?.phaseSec;
  const exactT=Number.isFinite(raw)?raw:0;
  // Native controls and camera remain on their original frame clock. Only
  // this distant, deliberately slow articulated body is sampled at 12Hz.
  const slot=Math.floor(exactT*12),t=slot/12;
  const p=lifePoseAt(t,age,moving);
  ctx.save();
  if(!p.active){
    // Keep the original R2 body/glaze intact while the event is dormant.
    const bh=h*(moving?age.breathScale??1:1),top=y+h-bh;
    ctx.globalAlpha=.92;ctx.drawImage(beast,x,top,w,bh);
    if(imageReady(gillPatch)){ctx.globalAlpha=p.gill;ctx.drawImage(gillPatch,x+w*.078,top+bh*(316/667),w*.247,bh*(182/667));}
    if(imageReady(openEye)){ctx.globalAlpha=.86+.10*(moving?age.eye??0:0);ctx.drawImage(openEye,x+w*.266,top+bh*(259/667),w*.239,bh*(127/667));}
    if(imageReady(closedEye)){ctx.globalAlpha=p.closed;ctx.drawImage(closedEye,x+w*.268,top+bh*(260/667),w*.235,bh*(127/667));}
  }else{
    // Reduced motion retains meaningful eye/gill pose but omits articulated drift.
    if(!moving){p.headX=0;p.headY=0;p.body=0;}
    // Quantize just below native projected pixel size. A cached canvas prevents
    // rebuilding 112 local triangles for unchanged poses / stable gaze.
    const rounded={...p,headX:Math.round(p.headX*2)/2,headY:Math.round(p.headY*2)/2,body:Math.round(p.body*2)/2,
      gill:Math.round(p.gill*50)/50,closed:Math.round(p.closed*50)/50,aperture:Math.round(p.aperture*50)/50,wide:Math.round(p.wide*50)/50};
    // Rest breath does not defeat the 12Hz pose cache within a slot.
    // Readiness/motion toggles may invalidate the slot once, independently of t.
    const frameKey=[slot,moving,...[beast,closedEye,openEye,gillPatch,wideEye].map(imageReady)].join(':');
    const key=JSON.stringify([rounded,moving,...[beast,closedEye,openEye,gillPatch,wideEye].map(imageReady)]);
    composite||=make(W,H);poseCanvas||=make(W+2*PAD,H+2*PAD);
    if(frameKey!==cachedSlot&&key!==cachedKey){
      applyPatches(composite.getContext('2d'),{beast,closedEye,openEye,gillPatch,wideEye},rounded,age,moving);
      const c=poseCanvas.getContext('2d');c.setTransform(1,0,0,1,PAD,PAD);c.clearRect(-PAD,-PAD,W+2*PAD,H+2*PAD);warp(c,composite,rounded);cachedKey=key;
    }
    cachedSlot=frameKey;
    // Padding keeps crest and head from clipping during the weight transfer.
    ctx.globalAlpha=.92;ctx.drawImage(poseCanvas,x-w*PAD/W,y-h*PAD/H,w*(W+2*PAD)/W,h*(H+2*PAD)/H);
  }
  ctx.restore();
}
export const lifeDebug=Object.freeze({W,H,lifePoseAt,displacement});
