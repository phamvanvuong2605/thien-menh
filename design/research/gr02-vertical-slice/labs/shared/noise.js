// Nhiễu và ngẫu nhiên tất định. Không phụ thuộc DOM.
export function rng(seed=1){
  let s=seed>>>0||1;
  return ()=>{s^=s<<13;s>>>=0;s^=s>>>17;s^=s<<5;s>>>=0;return s/4294967296;};
}
function hash(i,seed){let h=(i*374761393+seed*668265263)>>>0;h=(h^(h>>>13))*1274126177>>>0;return ((h^(h>>>16))>>>0)/4294967296;}
const fade=t=>t*t*(3-2*t);
// Nhiễu giá trị 1 chiều, mượt.
export function noise1(x,seed=0){const i=Math.floor(x),f=x-i;return hash(i,seed)*(1-fade(f))+hash(i+1,seed)*fade(f);}
// Nhiễu phân dạng (fbm) 1 chiều, giá trị ~[0,1].
export function fbm1(x,seed=0,oct=5,gain=.5){let a=1,f=1,s=0,n=0;for(let o=0;o<oct;o++){s+=a*noise1(x*f,seed+o*17);n+=a;a*=gain;f*=2.03;}return s/n;}
function hash2(x,y,seed){return hash(x*73856093^y*19349663,seed);}
export function noise2(x,y,seed=0){
  const xi=Math.floor(x),yi=Math.floor(y),xf=fade(x-xi),yf=fade(y-yi);
  const a=hash2(xi,yi,seed),b=hash2(xi+1,yi,seed),c=hash2(xi,yi+1,seed),d=hash2(xi+1,yi+1,seed);
  return (a*(1-xf)+b*xf)*(1-yf)+(c*(1-xf)+d*xf)*yf;
}
export function fbm2(x,y,seed=0,oct=4){let a=1,f=1,s=0,n=0;for(let o=0;o<oct;o++){s+=a*noise2(x*f,y*f,seed+o*31);n+=a;a*=.5;f*=2.1;}return s/n;}
export const clamp=(v,a=0,b=1)=>v<a?a:v>b?b:v;
export const lerp=(a,b,t)=>a+(b-a)*t;
export const smooth=(a,b,x)=>{const t=clamp((x-a)/(b-a));return t*t*(3-2*t);};
