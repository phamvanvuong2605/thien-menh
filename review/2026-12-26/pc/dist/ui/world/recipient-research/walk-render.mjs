// Independent world-distance walk study. The image views are the same person.
// Footfalls are assigned positions in the actual ground artwork projection.
// No scene clock, actor spawn, fake HUD, storage or game state.
const clamp=(x,a=0,b=1)=>Math.max(a,Math.min(x,b)),lerp=(a,b,t)=>a+(b-a)*t;
const mix=(a,b,t)=>[lerp(a[0],b[0],t),lerp(a[1],b[1],t)];
const dist=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]),angle=(a,b)=>Math.atan2(b[1]-a[1],b[0]-a[0]);
const ease=x=>{const s=clamp(x);return s*s*(3-2*s)};
const project=({x,y})=>[(x-y)*43,(x+y)*23];
const width=768,height=1024,scale=.074;
const source={
 front:{
  anchor:[344,980], grip:[524,553],body:'M0 0 H768 V652 H520 Q485 687 486 703 L447 729 L320 745 L258 722 L183 689 L164 655 H0 Z',
  fingers:'M550 482 L559 514 L562 550 L550 577 L508 591 L491 561 L505 531 Z',
  left:{
   thigh:['M274 613 L376 652 L352 732 L306 822 L195 843 L163 798 L193 737 Z',[298,675],[247,804]],
   calf:['M180 786 L278 765 L299 810 L263 872 L229 945 L180 945 L181 866 L165 816 Z',[236,805],[209,925]],
   foot:['M179 902 L245 907 L263 942 L266 1000 L138 998 L129 966 Z',[209,925],[195,978]]},
  right:{
   thigh:['M360 624 L490 605 L516 673 L531 789 L490 850 L396 843 L369 780 L346 713 Z',[408,670],[461,800]],
   calf:['M407 784 L530 771 L538 822 L511 866 L520 922 L460 953 L418 925 L416 864 Z',[461,798],[476,916]],
   foot:['M449 901 L504 899 L526 933 L521 975 L470 987 L416 977 L415 941 Z',[476,916],[469,963]]}
 },
 rear:{
  anchor:[395,977],grip:[195,545],body:'M0 0 H768 V675 H528 L516 707 L472 711 L418 675 L339 659 L258 693 L211 699 L182 669 H0 Z',
  fingers:'M189 483 L219 475 L237 506 L240 532 L238 557 L210 569 L174 569 L164 544 Z',
  left:{
   thigh:['M270 556 L388 560 L401 654 L347 730 L330 820 L220 851 L206 797 L217 730 Z',[314,641],[269,804]],
   calf:['M222 783 L320 771 L345 801 L322 850 L299 928 L250 948 L218 925 L230 875 Z',[274,802],[264,917]],
   foot:['M235 896 L295 894 L315 930 L336 985 L218 1000 L215 949 Z',[264,917],[267,967]]},
  right:{
   thigh:['M417 595 L522 606 L553 679 L574 782 L548 842 L455 847 L420 765 L393 691 Z',[447,639],[499,805]],
   calf:['M450 781 L550 773 L576 816 L555 874 L564 929 L500 950 L474 917 L468 866 Z',[502,804],[523,904]],
   foot:['M502 889 L559 882 L599 901 L606 948 L549 985 L471 968 L479 931 Z',[523,904],[536,951]]}
 }
};
export function plan(points,{step=14.5,lane=3.2}={}){
 const poly=points.map(q=>Array.isArray(q)?q:project(q)),edges=[];let length=0;
 for(let i=1;i<poly.length;i++){
  const a=poly[i-1],b=poly[i],d=dist(a,b);if(d<1e-9)continue;
  const dir=[(b[0]-a[0])/d,(b[1]-a[1])/d];
  edges.push({a,b,d,dir,s:length});length+=d;
 }
 if(!edges.length)throw new Error('a walking route needs movement');
 const surface=s=>{
  const u=clamp(s,0,length),e=edges.find(q=>u<=q.s+q.d)??edges.at(-1),v=clamp((u-e.s)/e.d);
  return {p:mix(e.a,e.b,v),dir:e.dir};
 };
 const last=Math.max(1,Math.round(length/step)),stepReal=length/last;
 const site=(s,side)=>{
  const {p,dir:[vx,vy]}=surface(s),sign=side?1:-1;
  return [p[0]-vy*lane*sign,p[1]+vx*lane*sign];
 };
 const falls=[[{s:0,pos:site(0,0),side:0}],[{s:0,pos:site(0,1),side:1}]];
 let prev=0;
 for(let i=1;i<=last+1;i++){
  const side=i%2,s=i<last?i*stepReal:i===last?length-.46*stepReal:length;
  const at=i<last?s:length;
  // Each leg's flight has a unique open ground-distance interval, including
  // the two closing footfalls. At least one sole remains in support.
  falls[side].push({s,pos:site(at,side),side,flyStart:prev+(s-prev)*.13});prev=s;
 }
 return {length,step:stepReal,falls,surface};
}
export function walkAt(route,s){
 const d=clamp(s,0,route.length),{p,dir}=route.surface(d),easeStop=Math.min(clamp(d/route.step),clamp((route.length-d)/route.step));
 const feet=route.falls.map((list,side)=>{
  const u=list.findIndex(q=>q.s>d),next=list[u<0?list.length-1:u],old=list[Math.max(0,u<0?list.length-1:u-1)];
  const flyStart=next.flyStart??next.s;
  if(u<=0||d<=flyStart)return {point:old.pos,plant:old.s,z:0,side,phase:'support'};
  const t=ease((d-flyStart)/Math.max(1e-9,next.s-flyStart));
  return {point:mix(old.pos,next.pos,t),plant:next.s,z:4.0*Math.sin(Math.PI*t)*easeStop,side,phase:'swing'};
 });
 const phase=d/route.step*Math.PI,bag=Math.sin(phase)*.12*easeStop;
 return {p,dir,d,feet,bag,phase,bob:Math.sin(phase)**2*.92*easeStop};
}
function compiled(label,r){
 if(r._compiled)return r;
 for(const side of ['left','right'])for(const seg of ['thigh','calf','foot'])r[side][seg][0]=new Path2D(r[side][seg][0]);
 r.body=new Path2D(r.body);r.fingers=new Path2D(r.fingers);r._compiled=true;return r;
}
function oval(g,x,y,w,h,fill){
 g.save();g.fillStyle=fill;g.beginPath();g.ellipse(x,y,w,h,0,0,Math.PI*2);g.fill();g.restore();
}
function fromClip(g,i,view,sx,clip){
 g.clip(clip);g.drawImage(i,sx,0,width,height,0,0,width,height);
}
function patch(g,i,view,sx,{seg,a,b,stretch=true,roll=0}){
 const [clip,srcA,srcB]=seg,d=Math.max(.05,dist(a,b));
 g.save();g.translate(...a);g.rotate(angle(a,b)+roll);
 g.scale(stretch?clamp(d/dist(srcA,srcB),.046,.115):scale,scale);
 g.rotate(-angle(srcA,srcB));g.translate(-srcA[0],-srcA[1]);
 fromClip(g,i,view,sx,clip);g.restore();
}
function limb(g,im,view,x0,f,kit,bob,mirror){
 const hip=[f.side?4.8:-4.8,-29.5+bob],end=[f.local[0],f.local[1]-f.z],ankle=[end[0]+2.0,end[1]-4.15];
 const dx=ankle[0]-hip[0],dy=ankle[1]-hip[1],d=Math.hypot(dx,dy)||.01;
 const bend=Math.sqrt(Math.max(.04,15.8**2-(d/2)**2)),knee=[(hip[0]+ankle[0])*.5-dy/d*bend*.70,(hip[1]+ankle[1])*.5+dx/d*bend*.70];
 patch(g,im,view,x0,{seg:kit.thigh,a:hip,b:knee});
 patch(g,im,view,x0,{seg:kit.calf,a:knee,b:ankle});
 // Rigid shoe: end at calculated contact, not an atlas pivot drifting across
 // the projected surface. Heel lift during swing only.
 const [clip,u,v]=kit.foot;
 g.save();g.translate(...end);g.rotate(f.z>.04?Math.sin(f.z/4*Math.PI/2)*-.1:0);g.scale(scale,scale);g.translate(-v[0],-v[1]);
 fromClip(g,im,view,x0,clip);g.restore();
}
function worldBody(g,im,label,x0,view,height,clip){
 g.save();g.translate(0,height);g.scale(scale,scale);g.translate(-view.anchor[0],-view.anchor[1]);fromClip(g,im,label,x0,clip);g.restore();
}
export function closedBag(g,img,x,y,angle,kind){
 g.save();g.translate(x,y);g.rotate(angle);
 const fat=kind==='loaded'?1:.73,deep=kind==='loaded'?1:.77;
 const outline=new Path2D('M-3,-.8 Q0,-2 3,-.8 L2.6,2.4 Q4.3,5.3 6.7,9.0 Q8.5,12.6 5.3,16.1 Q0,18.1 -5.9,15.3 Q-8.8,12.6 -6.5,8.5 L-2,2.3 Z');
 g.scale(fat,deep);g.save();g.clip(outline);
 g.drawImage(img,230,453,820,800,-9,-1,18,19);
 const grad=g.createLinearGradient(-7,4,7,9);grad.addColorStop(0,'#4f301761');grad.addColorStop(.46,'#ecd0a325');grad.addColorStop(1,'#3b23172f');g.fillStyle=grad;g.fillRect(-11,-4,22,24);g.restore();
 g.beginPath();g.moveTo(-3,.6);g.quadraticCurveTo(0,1.4,3,.6);g.strokeStyle='#614824';g.lineWidth=.88;g.stroke();
 g.restore();
}
export function drawWalker(g,art,f,{kind='empty',override=null,hideProps=false}={}){
 const rear=override==='rear'||override===null&&f.dir[1]<0,label=rear?'rear':'front',view=compiled(label,source[label]),x0=rear?768:0;
 const mirror=rear?(f.dir[0]<0?-1:1):(f.dir[0]>0?-1:1);
 const feet=f.feet.map(o=>({...o,local:[(o.point[0]-f.p[0])*mirror,o.point[1]-f.p[1]]})).sort((a,b)=>a.local[1]-b.local[1]);
 g.save();g.imageSmoothingEnabled=true;g.imageSmoothingQuality='high';
 if(!hideProps) oval(g,.75,1.6,15.0,3.6,'#201a1362');
 if(!hideProps) for(const m of feet)oval(g,m.local[0]*mirror,m.local[1]+.2,4.6+m.z*.22,1.26,'rgba(29,22,12,'+(.37-m.z*.055)+')');
 g.scale(mirror,1);
 for(const m of feet)limb(g,art.walk,label,x0,m,m.side?view.right:view.left,f.bob,mirror);
 worldBody(g,art.walk,label,x0,view,f.bob,view.body);
 const grip=[(view.grip[0]-view.anchor[0])*scale, (view.grip[1]-view.anchor[1])*scale+f.bob];
 if(!hideProps)closedBag(g,art.bag,grip[0],grip[1],f.bag,kind);
 worldBody(g,art.walk,label,x0,view,f.bob,view.fingers);
 g.restore();
 return {label,mirror,grip:[grip[0]*mirror,grip[1]],kind};
}
