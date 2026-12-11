// Đốm sáng từ đời thực: chỉ là ánh sáng. Số đốm tăng chậm dần theo căn bậc hai
// để vài trăm việc không làm rối khung cảnh. Vị trí cố định theo chỉ số đốm.
import {hash01,trailXAtY} from './geometry.js';

export const LIGHT_SEED=0x544c31;
export const LIGHT_CAP=120;
const LINEAR_UNTIL=12;
const COLORS=['#ffebb8','#f7cf86','#fff5d6'];

export function visibleLightCount(completed) {
  const n=Number.isFinite(completed)?Math.max(0,Math.floor(completed)):0;
  if(n<=LINEAR_UNTIL)return n;
  return Math.min(LIGHT_CAP,Math.round(LINEAR_UNTIL+Math.sqrt(n-LINEAR_UNTIL)*3.8));
}

// Đốm thứ i luôn ở cùng một chỗ dù tổng số là bao nhiêu.
// Trải dọc sườn núi từ chân thôn (0.93) lên tới bậc đá sườn cao (0.20), tránh vùng đỉnh đền,
// để ngay từ khung nhìn đỉnh vẫn thấy những đốm sáng men theo lối mòn từ dưới xa đi lên.
export function lightAt(i) {
  const r=k=>hash01(LIGHT_SEED,i,k);
  let y;
  if(i<5){
    // 5 đốm đầu: 2 đốm thấy ngay trên sườn cao/lưng chừng, 3 đốm quanh suối và chân thôn.
    y=[.87,.74,.56,.34,.25][i]+(r(1)-.5)*.022;
  }else if(i%3===0){
    // Một phần ba số đốm trải trên sườn cao (0.205..0.45) để thấy rõ ngay khung nhìn đầu tiên mà vẫn tránh đỉnh đền.
    y=.205+r(1)*.245;
  }else{
    // Phần lớn rải đậm dần về phía thung lũng và chân núi (0.42..0.93).
    y=.93-Math.pow(r(1),1.22)*.52;
  }
  const side=r(2)<.5?-1:1;
  const spread=.024+Math.pow(r(3),1.45)*.24;
  const x=Math.min(.93,Math.max(.07,trailXAtY(y)+side*spread));
  return {
    id:i,x,y,
    tier:i<5?0:Math.floor(r(4)*3),
    size:1.6+r(5)*1.6,
    color:COLORS[Math.floor(r(6)*COLORS.length)],
    phase:r(7)*Math.PI*2,
    rate:.38+r(8)*.42
  };
}

export function generateMountainLights(completed) {
  const count=visibleLightCount(completed);
  return Array.from({length:count},(_,i)=>lightAt(i));
}
