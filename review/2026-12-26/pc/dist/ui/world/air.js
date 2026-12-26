import {pool} from './lighting.js';
import {phases,skies} from './climate.js';

const fraction=n=>n-Math.floor(n);
const noise=n=>fraction(Math.sin(n*127.1+311.7)*43758.5453);
const streaks=Array.from({length:190},(_,i)=>({x:noise(i),y:noise(i+201),z:.36+noise(i+401)*.64}));
export function drawAir(ctx,w,h,phase,weather,t,{reduced=false,light=false}={}) {
  const sky=skies[weather],night=phase==='night';
  ctx.save();
  // Cool airborne moisture settles behind the foreground and fades over the path.
  if(sky.mist>.1||phase==='dawn'){
    const color=night?'#a1b8cc':phase==='dusk'?'#ffdbb1':'#dcefe9';
    const base=sky.mist*.20+(phase==='dawn'?.08:0);
    pool(ctx,w*(.27+.06*Math.sin(t*.09)),h*.20,w*.68,h*.21,color,base);
    pool(ctx,w*(.84+.04*Math.cos(t*.074)),h*.40,w*.42,h*.083,color,base*.65);
  }
  if(!night&&sky.cover<.6&&!light){
    // Feathered shafts use cross-beam gradients, without hard polygon edges.
    ctx.save();ctx.transform(1,0,.44,1,w*.14,-h*.18);
    for(const [x,size] of [[0,w*.055],[w*.1,w*.021]]){
      const g=ctx.createLinearGradient(x,0,x+size,0);
      g.addColorStop(0,'#ffddab00');g.addColorStop(.51,phases[phase].light);g.addColorStop(1,'#ffddab00');
      ctx.globalAlpha=.056*(1-sky.cover);ctx.fillStyle=g;ctx.fillRect(x,0,size,h*1.35);
    }
    ctx.restore();
  }
  if(sky.rain&&!reduced){
    const count=Math.min(streaks.length,Math.ceil(w*h/5000*(.3+.7*sky.rain)*(light?.32:1)));
    for(const [lo,hi] of [[0,.63],[.63,.85],[.85,1.01]]){
      ctx.strokeStyle=night?'#bad3ed':'#e0eceb';ctx.lineWidth=lo>.8?1.35:.78;
      ctx.globalAlpha=(.19+lo*.10)*(light?.7:1);
      ctx.beginPath();
      for(let i=0;i<count;i++){
        const drop=streaks[i];if(drop.z<lo||drop.z>=hi)continue;
        const speed=(180+drop.z*490)*(.8+.2*sky.rain);
        const x=fraction(drop.x-t*speed*.21/(w+44))*(w+44)-20;
        const y=fraction(drop.y+t*speed/(h+44))*(h+44)-22;
        const length=(5+drop.z*12)*(.65+sky.rain*.35);
        ctx.moveTo(x,y);ctx.lineTo(x-length*.21,y+length);
      }
      ctx.stroke();
    }
  }
  ctx.restore();
}
export function wildlife(ctx,phase,weather,t) {
  if((phase==='dawn'||phase==='day')&&skies[weather].rain===0){
    ctx.save();ctx.strokeStyle='#344b4acc';ctx.lineWidth=1.3;
    const flock=phase==='dawn'?6:3;
    for(let i=0;i<flock;i++){
      const x=((t*14+118*i)%1350)-700,y=110+Math.sin(i*31+t*.18)*22;
      const flap=Math.sin(t*5+i)*3-1;
      ctx.beginPath();ctx.moveTo(x-5,y+flap);ctx.quadraticCurveTo(x-2,y-1,x,y+1.5);
      ctx.quadraticCurveTo(x+2,y-1,x+5,y+flap);ctx.stroke();
    }
    ctx.restore();
  }
}
export function fireflies(ctx,phase,weather,t){
  if(phase!=='night'||skies[weather].rain)return;
  for(let i=0;i<20;i++){
    const x=-610+noise(89+i)*980+Math.sin(i+t*.55)*7;
    const y=330+noise(115+i)*440+Math.cos(i*2+t*.43)*5;
    const a=.2+.8*Math.pow(Math.sin(t*.67+i*3.4),4);
    pool(ctx,x,y,4.4,4.4,'#dbff9e',a*.65);
    ctx.fillStyle='#f5ffb9';ctx.globalAlpha=a;ctx.fillRect(x-.7,y-.7,1.4,1.4);ctx.globalAlpha=1;
  }
}
