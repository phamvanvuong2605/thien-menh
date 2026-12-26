// Cô Ảnh nhìn ngang: tư thế của hình và của bóng. Phần vẽ từng chiếc lông dùng lại khung xương của Kính Đầm.
import {drawHeron} from '../../nghich-thien/ui/heron-rig.js';
const kep=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),muot=(a,b,x)=>{const t=kep((x-a)/(b-a));return t*t*(3-2*t);};
const GOC={coil:0,reach:0,tu:0,tv:0,near:0,far:0,lift:1,lean:0,sink:0,lid:0,bow:0,gaze:0,ruffle:0,flung:0,look:0,swing:0,up:0,shake:0};
export function tuThe(o,t,s){
  const p={...GOC,breath:Math.sin(t*1.05)*.5+.5,sway:Math.sin(t*.43)*.6+Math.sin(t*.71+2)*.4},x=o.tg;let aim=null;
  switch(o.tt){
    case 'di':p.lift=.5+.5*Math.sin(t*2.2);p.look=.25;break;
    case 'dung':if(s.dau){p.look=.35;p.ruffle=.12;p.near=p.far=.05+.05*s.pha;}break;
    case 'mo':p.coil=muot(0,.10,x)*(1-muot(.12,.17,x));p.reach=x<.13?0:x<.2?muot(.13,.17,x):1-muot(.2,.42,x);aim=[250,64];break;
    case 'quet':{const m=muot(0,.13,x)*(1-muot(.34,.7,x));p.near=m;p.far=m;p.swing=-.6+1.4*muot(.14,.32,x);p.lean=.12*m;p.ruffle=.6*m;break;}
    case 'bo':{const m=muot(0,.16,x)*(1-muot(.66,.95,x));p.near=m;p.far=m;p.swing=x<.62?.5*Math.sin(x*17):.75;p.lift=1;p.lean=x<.5?-.10:.18;p.ruffle=.4;p.coil=muot(.4,.55,x)*(1-muot(.58,.64,x));p.reach=muot(.60,.65,x)*(1-muot(.72,.95,x));aim=[70,-6];break;}
    case 'luot':{const m=muot(0,.18,x)*(1-muot(.95,1.2,x));p.near=m;p.far=m;p.swing=.2+.28*Math.sin(x*15);p.lean=.34*m;p.sink=54*m;p.lift=1;p.reach=.35*m;aim=[230,110];break;}
    case 'hoi':{const m=1-muot(.25,.7,x);p.near=.5*m;p.far=.5*m;p.bow=.35*m;p.ruffle=.5*m;p.look=.5;break;}
    case 'gay':{const m=1-muot(.8,1.2,x);p.flung=m;p.near=.4*m;p.far=.45*m;p.ruffle=m;p.shake=m*Math.sin(x*30)*.6;break;}
    case 'lui':p.near=.6;p.far=.6;p.swing=.4*Math.sin(t*16);p.ruffle=.3;break;
    case 'cui':{const m=muot(.2,1.2,x)*(1-muot(4.2,5,x));p.bow=m;p.near=.75*muot(.1,.7,x)*(1-muot(1.4,2.6,x));p.far=p.near;p.lid=.8*m;break;}
  }
  p.aim=aim;return p;
}
export function veHac(b,T,p,o){const lop={quad:(tex,c,x0,y0,x1,y1,x2,y2,x3,y3,ca,cb,al)=>b.tu(tex,c[0],c[1],c[0]+c[2],c[1]+c[3],x0,y0,x1,y1,x2,y2,x3,y3,[...ca,al],[...cb,al],0,o.vien||0,o.chop||0,o.suong||0),
    sprite:(tex,c,x,y,w,h,{ax=.5,ay=.5,rot=0,flip=false,color=[1,1,1],tip=color,alpha=1}={})=>{const l=-ax*w,r=(1-ax)*w,t=-ay*h,bt=(1-ay)*h,C=Math.cos(rot),S=Math.sin(rot),L=flip?-l:l,R=flip?-r:r;b.tu(tex,c[0],c[1],c[0]+c[2],c[1]+c[3],x+L*C-t*S,y+L*S+t*C,x+R*C-t*S,y+R*S+t*C,x+R*C-bt*S,y+R*S+bt*C,x+L*C-bt*S,y+L*S+bt*C,[...color,alpha],[...tip,alpha],0,0,o.chop||0,o.suong||0);}};
  drawHeron(lop,T,p,{side:1,mirror:1,light:1,alpha:1,time:0,...o,aim:p.aim});}
