// node lab/tn1/eval/tn2.mjs [seen|holdout] [--optimistic]
// Kiểm định TN2 theo hợp đồng design/research/tn2/01. "seen" = P1–P8 (đã dùng khi phát triển), "holdout" = P9–P11 (chạy một lần).
import {writeFileSync} from 'node:fs';
import {DEV, HOLDOUT, HOLDOUT2, HOLDOUT_TN2} from '../sim/personas.js';
import {metrics, runPersona, STRATEGIES} from '../sim/run.js';

const set = process.argv[2] ?? 'seen';
const optimistic = process.argv.includes('--optimistic');
const personas = (set === 'holdout' ? HOLDOUT_TN2 : [...DEV, ...HOLDOUT, ...HOLDOUT2]).map(p => structuredClone(p));
if (optimistic) for (const p of personas) p.reportBias = Math.max(p.reportBias ?? 1, p.stated.weekday / p.truth.capacity.weekday);
const keys = ['A', 'B2', 'B3', 'B4', 'C', 'C2', 'C2-notrace', 'C2-norelease'];
const pct = v => v == null ? '—' : (v * 100).toFixed(0) + '%';
const out = {set, optimistic, personas: {}};
const tot = Object.fromEntries(keys.map(k => [k, {K1: 0, due: 0, released: 0, done: 0}]));
const pooled = [];
for (const p of personas) {
  out.personas[p.id] = {name: p.name};
  console.log(`\n${p.id} · ${p.name}`);
  console.log('chiến lược'.padEnd(38), 'M1'.padEnd(5), 'M2'.padEnd(8), 'M3c'.padEnd(5), 'M4'.padEnd(3), 'K1 vỡ'.padEnd(6), 'buông'.padEnd(6), 'K2 sức'.padEnd(7), 'K4 Brier/ECE'.padEnd(13), 'xong');
  for (const k of keys) {
    const m = metrics(runPersona(p, k), p);
    out.personas[p.id][k] = m;
    Object.assign(tot[k], {K1: tot[k].K1 + m.K1_broken, due: tot[k].due + m.dueItems, released: tot[k].released + m.released, done: tot[k].done + m.tasksDone});
    console.log(STRATEGIES[k].label.padEnd(38), pct(m.M1_feasible).padEnd(5), (pct(m.M2_hardOnTime) + (m.M2_selfDeferredHard ? '!' + m.M2_selfDeferredHard : '')).padEnd(8),
      pct(m.M3c_contract).padEnd(5), String(m.M4_maxStarve).padEnd(3), String(m.K1_broken).padEnd(6), String(m.released).padEnd(6), pct(m.K2_capErr).padEnd(7),
      (m.K4_brier == null ? '—' : m.K4_brier.toFixed(2) + '/' + m.K4_ece.toFixed(2)).padEnd(13), m.tasksDone);
    if (k === 'C2') {
      pooled.push(...runPersona(p, k).log.filter(d => d.p != null).map(d => ({p: d.p, y: d.feasible ? 1 : 0})));
      if (m.K3.length) console.log('   K3 độ trễ nhận ra thay đổi (ngày làm việc):', JSON.stringify(m.K3));
      console.log('   K4 ngày "bảy ngày tới vượt sức":', m.K4_overHorizon, '· có phương án giảm cam kết:', m.K4_overHorizonWithRelease, '· câu hỏi tối đa/ngày:', m.maxQuestions);
      console.log('   K5 thiên hướng:', m.K5_recovered + '/' + m.K5_traits, 'nhận ra ·', JSON.stringify(m.K5_claims.map(h => `${h.key}=${h.value} (${h.confidence}) ${h.ok ? 'đúng' : 'sai'}`)), '· khát vọng khẳng định khi chưa xác nhận:', m.K5_aspAsserted);
      console.log('   K6 luận giải:', JSON.stringify(m.K6.map(d => `${d.goalId}: đoán ${d.guess}, thật ${d.truth}, hỏi ${d.asked}`)));
    }
  }
}
console.log('\nTỔNG K1 (vỡ cam kết không chủ ý) / số việc có hạn / buông có chủ ý / việc xong:');
for (const k of keys) console.log('  ', STRATEGIES[k].label.padEnd(38), tot[k].K1, '/', tot[k].due, '/', tot[k].released, '/', tot[k].done);
out.totals = tot;
const brier = pooled.reduce((s, r) => s + (r.p - r.y) ** 2, 0) / pooled.length;
let ece = 0;
for (let b = 0; b < 5; b++) { const bin = pooled.filter(r => Math.min(4, Math.floor(r.p * 5)) === b); if (bin.length) ece += bin.length / pooled.length * Math.abs(bin.reduce((s, r) => s + r.p, 0) / bin.length - bin.reduce((s, r) => s + r.y, 0) / bin.length); }
console.log(`\nK4 gộp mọi persona (Thiên Cơ TN2): Brier ${brier.toFixed(3)} · ECE ${ece.toFixed(3)} · ${pooled.length} ngày`);
out.K4_pooled = {brier, ece, n: pooled.length};
writeFileSync(new URL(`./tn2-${set}${optimistic ? '-optimistic' : ''}.json`, import.meta.url), JSON.stringify(out, null, 1));
