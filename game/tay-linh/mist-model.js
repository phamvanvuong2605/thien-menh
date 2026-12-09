// Hắc Vụ theo quy luật L1, L3 trong TL1_HAC_VU_DEN_CO.md: nặng nên chảy xuống; đêm xuống thấp nhất;
// gần sáng đọng dày ở chỗ trũng; quanh trưa co về đỉnh; chiều bắt đầu cuộn xuống theo khe.
import {normalizeHour,phaseOf} from './sky.js';

// [giờ, mực xuống thấp nhất (0 đỉnh .. 1 chân núi), độ đặc quanh đỉnh, độ đọng ở chỗ trũng, tốc độ chảy]
const KEYS=[
  [0,.90,.80,.62,.50],[3,.90,.80,.66,.45],[5,.87,.72,.88,.30],[6.5,.83,.70,.90,.28],[9,.62,.78,.50,.24],
  [11,.38,.92,.24,.20],[13,.30,.95,.16,.18],[15,.33,.94,.18,.20],[17,.48,.88,.30,.55],
  [18.5,.64,.85,.45,.95],[21,.86,.82,.56,.70],[24,.90,.80,.62,.50]
];
const ease=t=>t*t*(3-2*t);
const lerp=(a,b,t)=>a+(b-a)*t;

export function mistNote(hour) {
  const h=normalizeHour(hour);
  if(h>=21||h<4)return 'Sương nằm thấp nhất, mép dưới chạm gờ thôn.';
  if(h<8)return 'Sương đọng dày ở lòng suối và chỗ trũng, chưa chịu rút.';
  if(h<11)return 'Sương rút dần khỏi ruộng thấp, lui lên theo khe.';
  if(h<15)return 'Sương co về quanh đỉnh và chân đền.';
  if(h<17)return 'Trong khe, sương bắt đầu động trở lại.';
  if(h<19.5)return 'Sương cuộn xuống theo khe, chậm mà đều.';
  return 'Sương xuống dần qua lưng chừng núi.';
}

export function mistStateAt(rawHour) {
  const hour=normalizeHour(rawHour);
  let i=0;
  while(i<KEYS.length-2&&hour>=KEYS[i+1][0])i++;
  const a=KEYS[i],b=KEYS[i+1],t=ease((hour-a[0])/(b[0]-a[0]));
  return {
    hour,phaseId:phaseOf(hour),
    descentY:lerp(a[1],b[1],t),summitDensity:lerp(a[2],b[2],t),
    lowPoolDensity:lerp(a[3],b[3],t),flowSpeed:lerp(a[4],b[4],t),
    behaviorNote:mistNote(hour)
  };
}

const SUMMIT_Y=.09,POOL_Y=.77;
// Độ đặc 0..1 của Hắc Vụ tại độ cao chuẩn hóa y trên lối mòn.
export function mistDensityAt(state,y) {
  const down=y<=state.descentY?1:Math.exp(-(y-state.descentY)*20);
  const fromSummit=state.summitDensity*Math.exp(-Math.max(0,y-SUMMIT_Y)*3.0)*down;
  const pooled=state.lowPoolDensity*Math.exp(-(((y-POOL_Y)/.075)**2)/2)*(state.descentY>.7?1:down);
  return Math.min(1,fromSummit+pooled);
}
export function mistLevelLabel(density) {
  if(density<.08)return 'Hắc Vụ chưa tới đây';
  if(density<.25)return 'Hắc Vụ loãng ở đây';
  if(density<.5)return 'Hắc Vụ vừa phải ở đây';
  return 'Hắc Vụ đặc ở đây';
}
