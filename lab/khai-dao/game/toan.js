// Toán dùng chung. Không phụ thuộc trình duyệt.
export const kep=(v,a=0,b=1)=>v<a?a:v>b?b:v;
export const tron=(a,b,t)=>a+(b-a)*t;
export const muot=(a,b,v)=>{const t=kep((v-a)/(b-a),0,1);return t*t*(3-2*t);};
export const toi=(v,d,b)=>v<d?Math.min(d,v+b):Math.max(d,v-b);
export const dau=v=>v<0?-1:1;
export const giao=(a,b)=>a.x0<b.x1&&a.x1>b.x0&&a.y0<b.y1&&a.y1>b.y0;
// Nguồn ngẫu nhiên có hạt giống; trạng thái là một số nguyên nên lưu và phát lại được.
export function taoNgauNhien(seed=1){
  let s=seed>>>0||1;
  const r=()=>{s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};
  r.khoang=(a,b)=>a+(b-a)*r();r.chon=l=>l[Math.floor(r()*l.length)];return r;
}
