// Chẩn đoán: vì sao Thiên Cơ chưa đạt M1. Với mỗi ngày quá tải mà kế hoạch không khả thi, tách phần vượt
// (tải thật của kế hoạch − sức thật) thành bốn phần cộng lại đúng bằng nhau:
//   cố ý vượt   = tải kế hoạch theo ước tính của Thiên Cơ − ngưỡng nó tự đặt (giữ vì hạn, không còn chỗ…)
//   đệm          = −(sức ước × đệm): phần đệm đã chừa (âm, tức là giúp)
//   ước sức sai  = sức ước − sức thật
//   ước việc sai = tải thật của kế hoạch − tải ước tính
import {runPersona, metrics} from '../sim/run.js';
import {DEV, HOLDOUT, HOLDOUT2} from '../sim/personas.js';
const all = [...DEV, ...HOLDOUT, ...HOLDOUT2];
const optimistic = process.argv.includes('--optimistic');
const key = process.argv.find(a => /^C/.test(a)) ?? 'C';
const fmt = x => (x >= 0 ? '+' : '') + Math.round(x);
const T = {n: 0, deliberate: 0, buffer: 0, cap: 0, est: 0, keep: {}};
for (const p0 of all) {
  const p = optimistic ? {...p0, reportBias: p0.stated.weekday / p0.truth.capacity.weekday} : p0;
  const r = runPersona(p, key);
  const m = metrics(r, p);
  const bad = r.log.filter(d => d.overloaded && !d.feasible && d.diag);
  const S = {deliberate: 0, buffer: 0, cap: 0, est: 0, impossible: 0, keep: {}};
  for (const d of bad) {
    const g = d.diag, target = g.capEst * (1 - g.buffer);
    S.deliberate += g.planAdj - target; S.buffer += -(g.capEst - target); S.cap += g.capEst - d.cap; S.est += d.planTrue - g.planAdj;
    if (g.mustTrue > d.cap) S.impossible++;
    if (g.planAdj > target) for (const [k, v] of Object.entries(g.keepWhy)) if (!['fits', 'fixed'].includes(k)) S.keep[k] = (S.keep[k] ?? 0) + 1;
  }
  const n = Math.max(1, bad.length);
  console.log(`${p.id}  M1 ${m.M1_feasible == null ? '—' : Math.round(m.M1_feasible * 100) + '%'}  ngày hỏng ${bad.length}/${m.overloadedDays}  bất khả ${S.impossible}` +
    `  | vượt TB/ngày: cố ý ${fmt(S.deliberate / n)}  đệm ${fmt(S.buffer / n)}  ước sức ${fmt(S.cap / n)}  ước việc ${fmt(S.est / n)} phút  | giữ vì: ${JSON.stringify(S.keep)}`);
  T.n += bad.length; T.deliberate += S.deliberate; T.buffer += S.buffer; T.cap += S.cap; T.est += S.est;
}
const n = Math.max(1, T.n);
console.log(`TỔNG ${T.n} ngày hỏng · vượt TB/ngày: cố ý ${fmt(T.deliberate / n)} · đệm ${fmt(T.buffer / n)} · ước sức ${fmt(T.cap / n)} · ước việc ${fmt(T.est / n)} phút`);
