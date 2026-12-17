// node lab/tn1/eval/run.mjs [dev|holdout] — chạy đối chứng trên thế giới giả lập, in bảng, ghi JSON.
import {writeFileSync} from 'node:fs';
import {DEV, HOLDOUT, HOLDOUT2} from '../sim/personas.js';
import {metrics, runPersona, STRATEGIES} from '../sim/run.js';

const set = process.argv[2] ?? 'dev';
const personas = set === 'holdout' ? HOLDOUT : set === 'holdout2' ? HOLDOUT2 : set === 'all' ? [...DEV, ...HOLDOUT, ...HOLDOUT2] : DEV;
const keys = Object.keys(STRATEGIES);
const pct = v => v == null ? '—' : (v * 100).toFixed(0) + '%';
const out = {set, generated: 'tất định theo hạt giống; không có thời gian thực', personas: {}};
for (const p of personas) {
  out.personas[p.id] = {name: p.name};
  console.log(`\n${p.id} · ${p.name}`);
  console.log('chiến lược'.padEnd(34), 'ngày QT', 'M1 khả thi', 'M2 hạn cứng', 'M3 tuyết lăn', 'M3b', 'M4 bỏ đói', 'việc xong', 'tồn');
  for (const k of keys) {
    const m = metrics(runPersona(p, k), p);
    out.personas[p.id][k] = m;
    console.log(STRATEGIES[k].label.padEnd(34), String(m.overloadedDays).padEnd(7), pct(m.M1_feasible).padEnd(10),
      (pct(m.M2_hardOnTime) + ' /' + m.hardItems + (m.M2_selfDeferredHard ? ' !' + m.M2_selfDeferredHard : '')).padEnd(11),
      (pct(m.M3_snowball) + ' /' + m.deferrals).padEnd(12), pct(m.M3b_snowballCausal).padEnd(5), String(m.M4_maxStarve).padEnd(9), String(m.tasksDone).padEnd(9), m.backlogLeft);
    if (m.M5_calibration && k === 'C') console.log('   M5 hiệu chỉnh:', JSON.stringify(m.M5_calibration), ' câu hỏi tối đa/ngày:', m.maxQuestions);
  }
}
writeFileSync(new URL(`./results-${set}.json`, import.meta.url), JSON.stringify(out, null, 1));
