// Đốm sáng từ đời thực: chỉ là ánh sáng. Số đốm tăng chậm dần theo căn bậc hai
// để vài trăm việc không làm rối khung cảnh. Vị trí cố định theo chỉ số đốm.
import {hash01,trailXAtY} from './geometry.js';

export const LIGHT_SEED=0x544c31;
export const LIGHT_CAP=120;
const LINEAR_UNTIL=12;
const COLORS=['#ffe2a6','#f5c77e','#fff0cc'];

export function visibleLightCount(completed) {
  const n=Number.isFinite(completed)?Math.max(0,Math.floor(completed)):0;
  if(n<=LINEAR_UNTIL)return n;
  return Math.min(LIGHT_CAP,Math.round(LINEAR_UNTIL+Math.sqrt(n-LINEAR_UNTIL)*3.8));
}

// Đốm thứ i luôn ở cùng một chỗ dù tổng số là bao nhiêu.
export function lightAt(i) {
  const r=k=>hash01(LIGHT_SEED,i,k);
  // Dồn nhiều về phía chân núi, thưa dần khi lên cao. Tránh vùng đỉnh đền.
  const y=.94-Math.pow(r(1),1.45)*.70;
  const side=r(2)<.5?-1:1;
  const spread=.018+Math.pow(r(3),1.7)*.15;
  const x=Math.min(.97,Math.max(.03,trailXAtY(y)+side*spread));
  return {
    id:i,x,y,
    tier:Math.floor(r(4)*3),
    size:1.4+r(5)*1.8,
    color:COLORS[Math.floor(r(6)*COLORS.length)],
    phase:r(7)*Math.PI*2,
    rate:.35+r(8)*.45
  };
}

export function generateMountainLights(completed) {
  const count=visibleLightCount(completed);
  return Array.from({length:count},(_,i)=>lightAt(i));
}
