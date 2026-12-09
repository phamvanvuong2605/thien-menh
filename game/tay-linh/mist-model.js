// Hắc Vụ theo quy luật L1, L3 trong TL1_HAC_VU_DEN_CO.md: nặng nên chảy xuống; đêm xuống thấp nhất;
// gần sáng đọng dày ở chỗ trũng; quanh trưa co về đỉnh; chiều bắt đầu cuộn xuống theo khe.
import {normalizeHour,phaseOf} from './sky.js';

// [giờ, mực xuống thấp nhất (0 đỉnh .. 1 chân núi), độ đặc quanh đỉnh, độ đọng ở chỗ trũng, tốc độ chảy]
const KEYS=[
  [0,.88,.82,.60,.52],[3,.88,.82,.64,.46],[5,.84,.72,.88,.32],[6.5,.80,.70,.90,.28],[9,.58,.78,.48,.24],
  [11,.36,.92,.22,.20],[13,.30,.94,.14,.18],[15,.34,.92,.16,.20],[17,.50,.88,.30,.56],
  [18.5,.64,.86,.44,.94],[21,.84,.84,.54,.72],[24,.88,.82,.60,.52]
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

const SUMMIT_Y=.135,POOL_Y=.755;
export function mistDensityAt(state,y) {
  const down=y<=state.descentY?1:Math.exp(-(y-state.descentY)*18);
  const fromSummit=state.summitDensity*Math.exp(-Math.max(0,y-SUMMIT_Y)*2.9)*down;
  const pooled=state.lowPoolDensity*Math.exp(-(((y-POOL_Y)/.08)**2)/2)*(state.descentY>.68?1:down);
  return Math.min(1,fromSummit+pooled);
}
export function mistLevelLabel(density) {
  if(density<.08)return 'Hắc Vụ chưa tới đây';
  if(density<.25)return 'Hắc Vụ loãng ở đây';
  if(density<.5)return 'Hắc Vụ vừa phải ở đây';
  return 'Hắc Vụ đặc ở đây';
}
