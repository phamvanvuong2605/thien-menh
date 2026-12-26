// Máy quay phối cảnh thật trên mặt đầm. Ở bờ nó hạ thấp để nhìn thấy núi; trong trận nó nâng lên để đọc được bóng.
const lerp=(a,b,t)=>a+(b-a)*t,smooth=(a,b,x)=>{const t=Math.max(0,Math.min(1,(x-a)/(b-a)));return t*t*(3-2*t);};
export function createCamera(){
  const c={x:0,y:180,z:1500,pitch:.09,W:1280,H:720,foc:900,shakeAt:-9,shake:0,ready:false,mode:'play'};
  c.resize=(w,h)=>{c.W=w;c.H=h;c.foc=h>w?Math.min(h*.80,w*1.62):Math.min(h*1.25,w*.92);c.tall=h>w;};
  c.project=(x,y,z)=>{
    const dx=x-c.x,dy=y-c.y,dz=z-c.z,s=Math.sin(c.pitch),k=Math.cos(c.pitch),d=Math.max(40,-dy*s-dz*k),v=dy*k-dz*s,m=c.foc/d;
    return [c.W/2+dx*m,c.H/2-v*m,m,d];
  };
  c.horizon=()=>c.H/2-c.foc*Math.tan(c.pitch);
  c.unproject=(sx,sy)=>{const a=(sx-c.W/2)/c.foc,b=(c.H/2-sy)/c.foc,s=Math.sin(c.pitch),k=Math.cos(c.pitch),dy=k*b-s;if(dy>-.01)return null;const t=c.y/-dy;return {x:c.x+t*a,z:c.z+t*(-s*b-k)};};
  c.follow=(w,dt,time,motion=1)=>{
    const h=w.hero,d=Math.hypot(h.x,h.z),far=smooth(420,860,d),sc=w.heron.scene;
    const narrow=Math.max(0,1.25*c.H/c.foc-1); // màn hẹp: lùi xa hơn
    const close=smooth(330,120,d);let tx=h.x*lerp(c.tall?.72:.42,c.tall?.92:.60,far),depth=lerp(1030-90*close,800,far)*(1+narrow*(c.tall?.06:.25)),hy=lerp(385-55*close,196,far),pitch=lerp(.300-.050*close,.060,far),tz=lerp(Math.max(-30,h.z*.40),h.z-40,far);
    if(w.activity){tx=h.x;depth=690;hy=215;pitch=.215;tz=h.z-30;}
    if(sc?.id==='plant'){const k=smooth(sc.start,sc.slip+1.2,w.t);tx=lerp(tx,h.x*.25,k);tz=lerp(tz,30,k);hy=lerp(hy,250,k);depth=lerp(depth,1080,k);pitch=lerp(pitch,.175,k);}
    if(sc?.id==='cung'){const k=smooth(sc.start,sc.start+3,w.t);tx=lerp(tx,h.x*.5,k);depth=lerp(depth,900,k);hy=lerp(hy,150,k);pitch=lerp(pitch,.085,k);tz=lerp(tz,40,k);}
    if(c.mode==='title'){tx=-150+Math.sin(time*.05)*40*motion;depth=1050;hy=168;pitch=.045;tz=440;}
    const goal={x:tx,y:hy,z:tz+depth,pitch};
    const k=c.ready?1-Math.exp(-dt*(c.mode==='title'?1:sc?1.3:2.3)):1;c.ready=true;
    for(const id of ['x','y','z','pitch'])c['_'+id]=lerp(c['_'+id]??goal[id],goal[id],k);
    const s=Math.max(0,1-(time-c.shakeAt)/.45),j=s*s*c.shake*motion;
    c.x=c._x+Math.sin(time*71)*j;c.y=c._y+Math.sin(time*83+1)*j*.8;c.z=c._z;c.pitch=c._pitch;
  };
  c.kick=(time,power)=>{if(power>c.shake*Math.max(0,1-(time-c.shakeAt)/.45)){c.shake=power;c.shakeAt=time;}};
  return c;
}
