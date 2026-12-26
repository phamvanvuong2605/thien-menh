// Phép tính dùng chung, không phụ thuộc trình duyệt.
export const TAU=Math.PI*2;
export const clamp=(v,a=0,b=1)=>v<a?a:v>b?b:v;
export const lerp=(a,b,t)=>a+(b-a)*t;
export const smooth=(a,b,v)=>{const t=clamp((v-a)/(b-a));return t*t*(3-2*t);};
export const damp=(a,b,k,dt)=>a+(b-a)*(1-Math.exp(-k*dt));
export const angle=a=>{a=(a+Math.PI)%TAU;if(a<0)a+=TAU;return a-Math.PI;};
export const turn=(a,b,k,dt)=>angle(a+angle(b-a)*(1-Math.exp(-k*dt)));
export const turnMax=(a,b,step)=>{const d=angle(b-a);return angle(a+clamp(d,-step,step));};
export function rng(seed){let s=seed>>>0||1;return()=>{s=s+0x6D2B79F5>>>0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};}
const hash=(x,y,s)=>{let h=Math.imul(x,374761393)+Math.imul(y,668265263)+Math.imul(s,1274126177)|0;h=Math.imul(h^h>>>13,1274126177);return((h^h>>>16)>>>0)/4294967296;};
export function noise(x,y,s=0){const xi=Math.floor(x),yi=Math.floor(y),xf=x-xi,yf=y-yi,u=xf*xf*(3-2*xf),v=yf*yf*(3-2*yf);
  const a=hash(xi,yi,s),b=hash(xi+1,yi,s),c=hash(xi,yi+1,s),d=hash(xi+1,yi+1,s);return a+(b-a)*u+(c-a)*v+(a-b-c+d)*u*v;}
export function fbm(x,y,s=0,o=4){let a=.5,r=0,n=0;for(let i=0;i<o;i++){r+=a*noise(x,y,s+i*17);n+=a;a*=.5;x*=2.03;y*=2.03;}return r/n;}
export const ridge=(x,y,s=0,o=3)=>{let a=.5,r=0,n=0;for(let i=0;i<o;i++){r+=a*(1-Math.abs(noise(x,y,s+i*17)*2-1));n+=a;a*=.5;x*=2.1;y*=2.1;}return r/n;};
export const dist2=(ax,az,bx,bz)=>Math.hypot(ax-bx,az-bz);
export const v3=(x=0,y=0,z=0)=>({x,y,z});
// Đường cong Catmull-Rom qua các điểm [x,z,...] trả về mẫu đều theo tham số.
export function curve(points,per=12){const out=[],n=points.length,P=i=>points[clamp(i,0,n-1)];
  for(let i=0;i<n-1;i++)for(let k=0;k<per;k++){const t=k/per,p0=P(i-1),p1=P(i),p2=P(i+1),p3=P(i+2);out.push(p1.map((_,c)=>.5*(2*p1[c]+(p2[c]-p0[c])*t+(2*p0[c]-5*p1[c]+4*p2[c]-p3[c])*t*t+(3*p1[c]-p0[c]-3*p2[c]+p3[c])*t*t*t)));}
  out.push(points[n-1].slice());return out;}
