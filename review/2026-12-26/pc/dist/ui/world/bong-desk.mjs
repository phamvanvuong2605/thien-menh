// Bóng của mùa sau · surface only. No lot, secret, clock, state writer or oracle.
// Input: public view (cloth, cursor, placeOf, holding, cue, dew, last, scene).
// Output: physical verbs. Only the caller checks rev and applies a transition.
const H=640, pitch=190, Y=296, box=222, pi=Math.PI, clamp=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)), mix=(a,b,u)=>a+(b-a)*u, ease=x=>x*x*(3-2*x);
const title={a:'Hạt son',b:'Hạt sọc xanh',new:'Hạt vỏ tím',c:'Hạt vỏ tím'};
const desc=f=>f.kind==='D'?'mặt lụa khô':f.kind==='E'?'hai lá sẫm in trên lụa đọng sương':'lụa trơn đọng sương';
const random=key=>()=>((key=Math.imul(1664525,key)+1013904223>>>0)/4294967296);
const shade=(g,a=0.45,n=11,x=4,y=7)=>{const scale=g.getTransform().a;g.shadowColor='rgba(29,12,4,'+a+')';g.shadowBlur=n*scale;g.shadowOffsetX=x*scale;g.shadowOffsetY=y*scale};
const move=(g,x,y,ang,draw)=>{g.save();g.translate(x,y);if(ang)g.rotate(ang);draw();g.restore()};
const oval=(g,x,y,r,h,fill)=>{g.beginPath();g.ellipse(x,y,r,h,0,0,pi*2);g.fillStyle=fill;g.fill()};
const radial=(g,x,y,r,colors)=>{const q=g.createRadialGradient(x,y,0,x,y,r);for(const [t,c] of colors)q.addColorStop(t,c);return q};
const sprites={
 a:['hat',98,72,443,474],b:['hat',726,65,470,489],plate:['hat',54,662,519,572],leaf:['hat',648,659,571,557],
 sprout:['bong',53,20,532,606],shell:['bong',692,73,507,484],weight:['bong',55,662,549,563],new:['bong',672,661,535,554],c:['bong',672,661,535,554]};
function load(base,k){
 const image=new Image();image.decoding='async';image.src=base+k+'.webp';
 return image.decode().then(()=>[k,image]);
}
function drop(g,x,y,r,angle=0){
 move(g,x,y,angle,()=>{
  g.scale(1,.92);
  oval(g,1,r*.34,r*1.07,r*1.08,'rgba(30,27,10,.26)');
  oval(g,0,0,r,r,radial(g,-.36*r,-.42*r,1.75*r,[[0,'#fffff7'],[.11,'#edfffabf'],[.24,'#193c39a8'],[.56,'#5f949975'],[.76,'#fdf9cecd'],[.9,'#ffe9aaa9'],[1,'#364124ba']]));
  oval(g,-.27*r,-.44*r,.27*r,.19*r,'#fffef8');
  oval(g,.41*r,.53*r,.14*r,.09*r,'#fff8d7');
 });
}
function dewPocket(g,index,scale){
 const rand=random(3349+index*379);
 g.save();g.scale(scale,scale);
 for(let i=0;i<7;i++){
  const x=rand()*13-7,y=rand()*12-6;g.beginPath();
  for(let j=0;j<40;j++){
   const t=j*pi/20,r=75+rand()*14+4*Math.sin(4*t+index);
   g.lineTo(x+Math.cos(t)*r,y+Math.sin(t)*r*.95);
  }
  g.fillStyle='rgba(27,82,70,.075)';g.fill();
 }
 const shine=radial(g,0,0,97,[[0,'#93c6b732'],[.6,'#bacdc924'],[1,'#9cc4a800']]);
 oval(g,0,0,99,90,shine);
 g.restore();
}
function beads(g,index,scale=1){
 const rand=random(2351+index*49);g.save();g.scale(scale,scale);
 const p=[[-59,-35,10],[49,38,8],[58,26,4],[-49,-47,3.6],[-40,51,6],[28,-57,5.2],[-58,19,3.6],[48,-30,3]];
 for(const [x,y,r] of p)drop(g,x+rand()*10-5,y+rand()*10-5,r,rand()-.5);
 for(let i=0;i<22;i++){const t=rand()*6.28,r=48+28*rand();drop(g,r*Math.cos(t),r*Math.sin(t),rand()*2.2+.6,t*.08)}
 g.restore();
}
function xy(v,id,m){
 const pos=v.placeOf[id],k=id==='a'?-47:id==='b'?47:0;
 if(pos==='supply')return [m-152,-100,85,-.12];
 const same=Object.keys(v.placeOf).filter(x=>v.placeOf[x]===pos),offset=(same.indexOf(id)-(same.length-1)/2)*31;
 if(pos==='tray')return [m-162+k,519+(k<0?-11:5),67,.08];
 if(pos==='apart')return [m+162+offset,519,66,-.14];
 if(pos==='held')return v.scene==='trial'?[m,485,94,-.15]:[m-152,122,85,-.12];
 if(pos==='seen-tray')return [m-52+offset,480,63,.15];
 if(pos==='tested-bare')return [m+52+offset,480,63,-.22];
 const i=v.cloth.findIndex(f=>f.id===pos);
 return [m+(i-v.cursor)*pitch,Y+31,64,.18];
}
const eligible=v=>v&&v.visitor&&(v.scene==='trial'||v.scene==='joint'&&['prepare','joint-result'].includes(v.phase));
function layout(v,m){
 if(!eligible(v)) return [];
 const current=v.cloth[v.cursor],target=[],add=(id,label,x,y,w,h,act={type:id})=>target.push({id,label,x,y,w,h,act});
 const joint=v.scene==='joint';
 if(!joint&&v.holding){
  add('return','Trả vào mẹt bên trái',m-162,522,185,172);
  add('aside','Để riêng trong mẹt bên phải',m+162,522,185,172);
 }else if(!joint)for(const [id,p] of Object.entries(v.placeOf))if(p==='tray'||p==='apart'){
   const [x,y]=xy(v,id,m);add('take-'+id,'Nhấc '+title[id].toLowerCase()+(p==='apart'?', mẹt bên phải':', mẹt bên trái'),x,y,91,105,{type:'take',grain:id})
 }
 if(v.cursor>0)add('prev','Kéo nếp trái vào giữa, '+desc(v.cloth[v.cursor-1]),m-pitch,Y,172,195);
 if(v.cursor<v.cloth.length-1)add('next','Kéo nếp phải vào giữa, '+desc(v.cloth[v.cursor+1]),m+pitch,Y,172,195);
 if(!joint&&current.grain&&!v.holding)add('lift','Nhấc '+title[current.grain].toLowerCase()+' khỏi '+desc(current),m,Y,164,177);
 if(!current.grain){
  if(!joint&&v.holding)add('put','Đặt '+title[v.holding].toLowerCase()+' lên '+desc(current),m,283,167,156);
  if(!joint&&v.cue!==current.id)add('edge','Gài cữ ở nếp giữa',m,143,132,111);
  if(current.kind!=='D')add('shake','Giũ mép lụa đang ướt',m,401,145,76);
  if(current.kind==='D'&&v.dew>0)add('dew','Hứng sương trên lá sen',m+173,88,162,143);
 }
 return target;
}
function label(v){
 return 'Nếp giữa: '+desc(v.cloth[v.cursor])+'. '+v.cloth.map((f,i)=>'Nếp '+(i+1)+': '+desc(f)+(f.grain?', '+title[f.grain]:'')+(v.cue===f.id?', có cữ':'')).join('. ')+'. '+(v.dew?'Lá sen còn '+v.dew+' giọt':'Lá sen không còn giọt')+'. '+(v.holding?title[v.holding]+' đang được nhấc lên. ':'')+Object.entries(v.placeOf).map(([k,p])=>({tray:title[k]+' ở mẹt trái.',apart:title[k]+' ở mẹt phải.', 'seen-tray':title[k]+' nằm bên giấy in bóng.', 'tested-bare':title[k]+' nằm bên giấy trơn.'})[p]||'').join(' ');
}
export async function createDesk(host,{base=new URL('./assets/',import.meta.url).href,onAction=()=>{},reducedMotion}={}){
 const images=Object.fromEntries(await Promise.all(['hat','sap','lua','bong','tay'].map(k=>load(String(base).replace(/\/?$/,'/'),k))));
 const root=document.createElement('div'),canvas=document.createElement('canvas'),g=canvas.getContext('2d',{alpha:false});
 root.style.cssText='display:block;position:relative;overflow:hidden;margin:auto;width:100%;max-width:900px;touch-action:none;isolation:isolate;user-select:none;-webkit-user-select:none;-webkit-tap-highlight-color:transparent;';
 root.className='bm-desk';root.setAttribute('role','group');canvas.style.cssText='display:block;width:100%;height:auto;pointer-events:none;';canvas.setAttribute('aria-hidden','true');
 const style=document.createElement('style');style.textContent='.bm-desk button.bm-target{display:block;position:absolute;min-width:44px;min-height:44px;padding:0;margin:0;border:0;transform:translate(-50%,-50%);border-radius:25%;background:none;box-shadow:none;color:transparent;outline:0;cursor:grab;touch-action:none}.bm-desk .bm-target:focus-visible{outline:3px solid #fff3b9;box-shadow:0 0 0 5px #623312}.bm-desk button.bm-target:active{cursor:grabbing;transform:translate(-50%,-50%)}';
 style.textContent += '.bm-target[data-mark]::after{content:attr(data-mark);position:absolute;left:50%;bottom:5px;transform:translateX(-50%);white-space:nowrap;background:#493626e8;color:#fff2db;border:1px solid #fff2db70;border-radius:9px;padding:2px 6px;font:550 11px/1.2 system-ui;pointer-events:none}.bm-target[data-bm=put]{outline:1px dashed #624b32;outline-offset:-3px}.bm-target[data-bm=put]:focus-visible{outline:3px solid #fff3b9}';
 root.append(style,canvas);host.append(root);
 let W=900,m=W/2,now,old,targets=[],frame=0,t0=0,duration=0,pointer=null,drag=0,coast=0,down=0,dead=false;
 const mql=matchMedia('(prefers-reduced-motion:reduce)'),still=()=>reducedMotion??mql.matches;
 function sprite(k,x,y,w,h=w,ang=0,s=0){
  const [pic,sx,sy,sw,sh]=sprites[k];
  move(g,x,y,ang,()=>{if(s)shade(g,.48,6*s,2.7*s,4.7*s);g.drawImage(images[pic],sx,sy,sw,sh,-w/2,-h/2,w,h)});
 }
 function surface(t=performance.now()){
  cancelAnimationFrame(frame);if(!now||dead)return;
  const v=now,a=old||v,event=v.last||{},u=duration&&old&&!still()?clamp((t-t0)/duration):1,p=ease(u),q=ease(clamp(u*1.65)),glide=coast*(1-p)+drag,swipe=(a.cursor-v.cursor)*-pitch*(1-p)+glide;
  const sheltered=mix(a.sheltered?42:0,v.sheltered?42:0,p);
  const start=m-v.cursor*pitch+swipe+sheltered,shaking=event.type==='shake-dry',catching=event.type==='catch-dew',pinning=event.type==='fold-edge'||event.type==='accepted-practice'&&event.method==='fold'&&event.fold===v.cloth[v.cursor].id;
  g.setTransform(canvas.width/W,0,0,canvas.height/H,0,0);g.imageSmoothingEnabled=true;g.imageSmoothingQuality='high';
  g.drawImage(images.sap,0,0,W,H);
  // The upper pair are tools, not a readout: only available drops are present.
  const leafX=m+173;
  sprite('leaf',leafX,91,169,151,catching?Math.sin(u*pi)*.45:.12,1.9);
  const contacts=[[-12,-7,23],[22,13,13]];
  for(let j=0;j<v.dew;j++){const [x,y,r]=contacts[j]||[0,11,9];drop(g,leafX+x,91+y,r)}
  for(const [i,x] of [[0,m-162],[1,m+162]])sprite('plate',x,527,box-5,box,i?.11:-.055,1.55);
  // The entire fabric strip, stains, droplets and anything set on the strip
  // share a moving material origin. The balance and two storage dishes don't.
  const n=v.cloth.length,l=n*pitch+96,dx=start-pitch/2-48;
  const lift=shaking?(1-u)*Math.sin(u*pi*3)*22:down;
  g.save();shade(g,.58,13,5,8);g.drawImage(images.lua,0,110,2134,516,dx,Y-127+lift,l,254-lift*.7);g.restore();
  for(let i=0;i<n;i++){
   const f=v.cloth[i],x=start+i*pitch,y=Y+lift*.62;
   if(x<-110||x>W+110)continue;
   move(g,x,y,0,()=>{
    if(i){
     const b=g.createLinearGradient(-109,0,-78,0);
     for(const [stop,col] of [[0,'#fceec000'],[.28,'#fff4bb91'],[.45,'#76421c72'],[.65,'#81511b49'],[1,'#66381200']])b.addColorStop(stop,col);
     g.fillStyle=b;g.fillRect(-109,-100,31,201);
    }
    const f0=a.cloth.find(o=>o.id===f.id),active=i===v.cursor;
    let wet=f.kind==='D'?0:1;
    if(active&&catching)wet=ease(clamp((u-.46)*2.2));
    if(active&&shaking)wet=1-q;
    if(wet>.01)dewPocket(g,i,Math.sqrt(wet));
    let alpha=f.kind==='E'?1:0;
    if(active&&event.type==='place'&&f0?.kind!=='E'&&alpha)alpha=ease(clamp((u-.47)*2.2));
    if(active&&shaking&&f0?.kind==='E')alpha=1-q;
    if(alpha>0){
     g.save();g.globalAlpha=alpha;g.globalCompositeOperation='multiply';sprite('sprout',0,-4,153,171,-.075);g.restore();
    }
    if(wet>.01)beads(g,i,Math.sqrt(wet));
    if(v.cue===f.id){
     // The cữ is a folded selvedge, not another weight when the strip moves.
     g.save();
     g.translate(0,-103);
     if(pinning)g.scale(1,.05+.95*q);
     g.beginPath();g.moveTo(-54,-1);g.quadraticCurveTo(-20,16,0,34);g.quadraticCurveTo(23,19,54,1);g.lineTo(-54,-1);g.closePath();
     g.save();shade(g,.74,7,1,5);g.fillStyle='#8c562b';g.fill();g.restore();
     g.clip();g.drawImage(images.lua,710,170,442,147,-56,-4,111,43);
     const hem=g.createLinearGradient(0,0,0,35);
     hem.addColorStop(0,'#694319bb');hem.addColorStop(.28,'#85420d8a');hem.addColorStop(.8,'#85420d51');hem.addColorStop(1,'#fcdfbacc');
     g.fillStyle=hem;g.fillRect(-56,-3,113,40);g.lineWidth=4;g.strokeStyle='#d8ab66';g.stroke();g.restore();
    }
   });
  }
  const sitsOn=view=>view.cloth[view.cursor].id===view.cue;
  const pressure=mix(+sitsOn(a),+sitsOn(v),pinning?q:p);
  sprite('weight',m+(sitsOn(v)?sheltered:0),117+34*pressure-(pinning?Math.sin(u*pi)*8:0),126,126,-.06+.09*pressure,1.45);
  if(catching&&u<.57)drop(g,m+(leafX-m)*(1-u/.57),145+u*222,18-9*u);
  if(shaking&&u<.91){for(let i=0;i<9;i++){const f=i/8-.5;drop(g,m+f*(101+235*u),344+105*u+16*Math.sin(i*1.8),5*(1-u)+1)}}
  for(const [bin,dir] of [['seen-tray',-1],['tested-bare',1]])if(Object.values(v.placeOf).includes(bin)){
   move(g,m+dir*53,515,dir*.065,()=>{g.save();shade(g);g.fillStyle='#ecd3a5';g.fillRect(-44,-53,88,107);g.restore();
     g.strokeStyle='#aa884f';g.lineWidth=1.6;g.strokeRect(-39,-48,78,97);
     if(dir<0)sprite('sprout',1,7,60,68,-.08);
     g.fillStyle='#5d4028';g.font='600 17px Georgia';g.textAlign='center';g.fillText(dir<0?'Có dấu':'Chờ chín',0,43);
   });
  }
  const arm=v.scene!=='trial'||event.actor==='lam';
  for(const k of Object.keys(v.placeOf)){
   const pos=v.placeOf[k],prev=a.placeOf[k]||pos;
   if(pos==='supply')continue;
   const from=xy(a,k,m),to=xy(v,k,m),onCloth=v.cloth.some(f=>f.id===pos);
   const releasing=arm&&pos!=='held'&&prev==='held',taking=arm&&pos==='held'&&prev!=='held';
   const f=releasing?ease(clamp(u/.54)):taking?ease(clamp((u-.35)/.65)):p;
   const [xx,yy,d,ang]=to.map((val,i)=>mix(from[i],val,f)), x=xx+(onCloth?glide+sheltered:0),y=yy+(onCloth?lift*.65:0);
   sprite(k,x,y,d*.95,d,ang,pos==='held'?2.3:1);
   if(arm&&(pos==='held'||releasing&&u<1)){
    const neg=releasing?ease(clamp((u-.54)/.46)):taking?1-ease(clamp(u/.35)):0;
    move(g,x+5-34*neg,y-d*.32-590*neg,.07,()=>{
     const z=.379;
     g.save();shade(g,.33,23,11,20);
     g.drawImage(images.tay,-424*z,-1442*z,1024*z,1536*z);g.restore();
    });
   }
  }
  if(event.type==='shelter-cloth'&&event.actor==='lam'&&u<1&&!still()){
   const reach=Math.sin(Math.PI*u),shift=(1-reach)*280;
   move(g,m+sheltered+65,Y-114-shift,.055,()=>{
    const z=.29;g.save();shade(g,.28,17,7,12);
    g.drawImage(images.tay,-424*z,-1442*z,1024*z,1536*z);g.restore();
   });
  }
  if(u<1)frame=requestAnimationFrame(surface);
 }
 function rebuild(){
  if(!now)return;
  targets=layout(now,m);const focus=document.activeElement?.dataset?.bm;
  root.querySelectorAll('button.bm-target').forEach(el=>el.remove());
  root.setAttribute('aria-label',label(now));
  for(const o of targets){
   const b=document.createElement('button');b.type='button';b.className='bm-target';b.dataset.bm=o.id;
   const mark={put:'Đặt hạt',prev:'Đưa nếp vào',next:'Đưa nếp vào',...(now.scene==='joint'?{shake:'Rũ sương',dew:'Hứng sương'}:{})}[o.id];
   if(mark)b.dataset.mark=mark;
   b.setAttribute('aria-label',o.label);
   Object.assign(b.style,{left:o.x/W*100+'%',top:o.y/H*100+'%',width:o.w/W*100+'%',height:o.h/H*100+'%'});
   b.addEventListener('click',e=>{if(e.detail===0&&eligible(now))onAction({...o.act})});root.append(b);
  }
  if(focus){
   const b=root.querySelector('[data-bm="'+focus+'"]')||root.querySelector('[data-bm="put"],[data-bm="lift"]')||root.querySelector('button');
   b?.focus({preventScroll:true});
  }
 }
 function size(){
  const px=root.getBoundingClientRect().width;if(!px)return;
  W=clamp(px*H/482,600,1196);m=W/2;
  const s=clamp(devicePixelRatio||1,1.4,2.25);
  canvas.width=Math.round(px*s);canvas.height=Math.round(px*s*H/W);
  rebuild();surface();
 }
 function coords(e){
  const r=canvas.getBoundingClientRect();return {x:(e.clientX-r.left)*W/r.width,y:(e.clientY-r.top)*H/r.height}
 }
 root.addEventListener('pointerdown',e=>{
  if(!eligible(now)||e.button!==0||!e.isPrimary)return;
  const {x,y}=coords(e),id=e.target.dataset.bm;
  pointer={x,y,id,token:e.pointerId,cloth:y>=183&&y<=410,rev:now.rev};
  root.setPointerCapture(e.pointerId);
 });
 root.addEventListener('pointermove',e=>{
  const p=pointer;if(!p||p.token!==e.pointerId||!p.cloth)return;
  const {x,y}=coords(e),dx=x-p.x,dy=y-p.y;
  if(still())return;
  drag=down=0;
  if(Math.abs(dx)>Math.abs(dy))drag=clamp(dx,now.cursor<now.cloth.length-1?-pitch:0,now.cursor>0?pitch:0);
  else if(Math.abs(p.x-m)<94&&targets.some(t=>t.id==='shake'))down=clamp(dy*.32,-28,28);surface()
 });
 function end(e){
  const p=pointer;if(!p||p.token!==e.pointerId)return;
  const {x,y}=coords(e),dx=x-p.x,dy=y-p.y,dist=Math.hypot(dx,dy);
  const release=drag;
  pointer=null;drag=down=0;
  if(p.rev!==now.rev||!eligible(now)||e.type==='pointercancel'){surface();return}
  let action;
  if(p.cloth&&Math.abs(dx)>41&&Math.abs(dx)>Math.abs(dy))action=dx<0?'next':'prev';
  else if(p.cloth&&Math.abs(p.x-m)<94&&Math.abs(dy)>54&&Math.abs(dx)<Math.abs(dy)&&!now.cloth[now.cursor].grain)action='shake';
  else if(dist<37)action=p.id;
  const target=targets.find(t=>t.id===action);
  if(target){onAction({...target.act});if(now.rev!==p.rev&&now.last.type==='slide')coast=release}
  surface();
 }
 root.addEventListener('pointerup',end);root.addEventListener('pointercancel',end);
 const ro=new ResizeObserver(size);ro.observe(root);size();
 function render(v,{stillFrame=false}={}){
  old=stillFrame?null:now;now=v;coast=0;
  if(!v)return;
  t0=performance.now();duration=old&&old.rev!==v.rev&&old.cloth[0].id===v.cloth[0].id?
    (v.last?.actor==='lam'?640:v.last?.type==='catch-dew'||v.last?.type==='shake-dry'?460:290):0;
  rebuild();surface();
 }
 return {render,destroy(){dead=true;cancelAnimationFrame(frame);ro.disconnect();root.remove()}};
}
