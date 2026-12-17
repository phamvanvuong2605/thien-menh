// TRI NHÂN ĐỒ (TN2) — hiểu người chơi ở nhiều tầng, mỗi hiểu biết là một giả thuyết kiểm chứng được.
//
//   Hoàn cảnh   — điều đang xảy ra quanh người chơi: nhịp tải gần đây, sức làm vừa đổi, vừa quay lại.
//   Thiên hướng — điều người chơi thường làm khi được tự chọn: làm sớm hay sát hạn, khi rảnh hay chọn lĩnh vực nào.
//   Khát vọng   — điều người chơi muốn phát triển. CHỈ người chơi xác nhận. Thiên Cơ chỉ nêu khả năng và hỏi.
//   Luận giải   — mục tiêu đình trệ: nhiều nguyên nhân cạnh tranh, cân bằng chứng, hỏi câu phân biệt được nhiều nhất.
//   Khai lộ     — thử nghiệm nhỏ có dự đoán, thời hạn, điều kiện dừng; kết quả cập nhật giả thuyết.
//
// Mọi giả thuyết có: căn cứ (id bằng chứng), cỡ mẫu, độ tin, DỰ ĐOÁN để tự chấm, và trạng thái người chơi kiểm soát.
// Không suy diễn cảm xúc, động cơ, sức khỏe. Không đọc nhật ký.
import {addDays, diffDays, sum} from './util.js';

const conf = (n, strength) => n >= 20 && strength >= 0.75 ? 'cao' : n >= 8 && strength >= 0.6 ? 'vừa' : 'thấp';
const statusOf = (ledger, id) => ledger.hypotheses?.[id]?.status ?? 'active';
const usableEv = (ledger, id) => e => !ledger.hypotheses?.[id]?.since || e.day >= ledger.hypotheses[id].since;

export const CAUSES = ['no-slot', 'too-big', 'not-wanted', 'blocked'];

// ---------- Thiên hướng ----------
function tendencies(evidence, ledger, day) {
  const out = [];
  const pulled = evidence.filter(e => e.type === 'completion' && e.pulled && e.day < day);
  // 1. Làm sớm hay sát hạn: trong những việc tự chọn làm thêm, bao nhiêu là việc còn xa hạn.
  {
    const id = 'tend:deadline';
    const rows = pulled.filter(usableEv(ledger, id));
    const withDue = rows.filter(e => e.due);
    const early = withDue.filter(e => diffDays(e.day, e.due) >= 2);
    const flexFirst = rows.filter(e => !e.due);
    // Dấu hiệu sát hạn còn có: việc đã xếp mà chưa bắt đầu khi hạn còn ≥ 2 ngày.
    const notStarted = evidence.filter(e => e.type === 'plan-outcome' && e.day < day).flatMap(e => (e.skipped ?? []).filter(s => s.due && diffDays(e.day, s.due) >= 2 && !s.goalId));
    const n = rows.length;
    if (n >= 6 || notStarted.length >= 3) {
      const earlyShare = early.length / n, flexShare = flexFirst.length / n;
      let claim = null, strength = 0;
      const farPlanned = evidence.filter(e => e.type === 'plan-outcome' && e.day < day).length;
      if (notStarted.length >= 3 && notStarted.length / Math.max(1, farPlanned) >= 0.2) { claim = 'late'; strength = Math.min(1, 0.5 + notStarted.length / Math.max(1, farPlanned)); }
      else if (earlyShare >= 0.5 && withDue.length >= 5) { claim = 'early'; strength = earlyShare; }
      if (claim) out.push({id, layer: 'tendency', key: 'deadline-style', value: claim, n, share: claim === 'early' ? earlyShare : flexShare,
        notStarted: notStarted.length, confidence: conf(n + notStarted.length, strength), status: statusOf(ledger, id),
        evidence: [...rows.slice(-20).map(e => e.id)],
        prediction: claim === 'early' ? {key: 'early', text: 'Trong 7 ngày tới, phần lớn việc bạn tự chọn làm thêm sẽ là việc còn xa hạn.'}
          : {key: 'late', text: 'Trong 7 ngày tới, việc còn xa hạn thường sẽ chưa được bắt đầu cho tới sát hạn.'},
        sources: ['completions']});
    }
  }
  // 2. Lĩnh vực được chọn làm trước: thứ tự hoàn thành trong ngày (giờ hoàn thành, M1.5) và việc tự chọn làm thêm.
  {
    const isHabit = e => e.recurring || String(e.taskId).includes('@');
    const comps = evidence.filter(e => e.type === 'completion' && e.hour != null && e.day < day && !e.goalId && !isHabit(e));
    const byDay = {};
    for (const e of comps) (byDay[e.day] ??= []).push(e);
    const ranks = {};
    for (const xs of Object.values(byDay)) {
      if (xs.length < 3 || new Set(xs.map(e => e.field)).size < 2) continue;
      xs.forEach((e, j) => (ranks[e.field] ??= []).push({r: j / (xs.length - 1), id: e.id}));
    }
    for (const [field, rs] of Object.entries(ranks)) {
      const id = 'tend:free:' + field;
      if (rs.length < 8 || statusOf(ledger, id) === 'retracted') continue;
      const mean = sum(rs, x => x.r) / rs.length;
      if (mean > 0.3) continue;
      const strength = Math.min(1, (0.5 - mean) * 2.5);
      out.push({id, layer: 'tendency', key: 'free-choice', value: field, n: rs.length, meanRank: mean, signal: 'order',
        confidence: conf(rs.length, strength), status: statusOf(ledger, id), evidence: rs.slice(-15).map(x => x.id),
        prediction: {key: 'first', field, text: `Những ngày tới, khi có việc ${field} trong ngày, bạn thường sẽ làm nó trước.`},
        sources: ['completions', 'hours']});
    }
  }
  // 3. Khi rảnh hay chọn lĩnh vực nào: so tỷ lệ trong việc tự chọn với tỷ lệ chung.
  {
    const all = evidence.filter(e => e.type === 'completion' && !e.goalId && e.day < day && !String(e.taskId).includes('@'));
    for (const field of new Set(pulled.map(e => e.field))) {
      const id = 'tend:free:' + field;
      const rows = pulled.filter(usableEv(ledger, id));
      const k = rows.filter(e => e.field === field).length;
      const base = all.filter(e => e.field === field).length / Math.max(1, all.length);
      const share = k / Math.max(1, rows.length);
      const lift = share / Math.max(0.05, base);
      if (rows.length >= 8 && k >= 5 && lift >= 1.4 && share >= 0.4 && !out.some(h => h.id === id))
        out.push({id, layer: 'tendency', key: 'free-choice', value: field, n: rows.length, share, lift,
          confidence: conf(rows.length, Math.min(1, share * 1.2)), status: statusOf(ledger, id),
          evidence: rows.filter(e => e.field === field).slice(-15).map(e => e.id),
          prediction: {key: 'free', field, text: `Lần tới bạn có thời gian dư, việc ${field} sẽ là lựa chọn đầu tiên nhiều hơn các lĩnh vực khác.`},
          sources: ['completions']});
    }
  }
  return out.filter(h => h.status !== 'retracted');
}

// ---------- Hoàn cảnh ----------
function circumstances(evidence, ledger, day, ctx) {
  const out = [];
  const recent = Object.entries(ledger.days ?? {}).filter(([d]) => d < day && diffDays(d, day) <= 7);
  const overDays = recent.filter(([, v]) => v.state === 'overload').length;
  if (recent.length >= 4) {
    const value = overDays >= 5 ? 'chronic' : overDays >= 2 ? 'busy' : 'calm';
    out.push({id: 'circ:load', layer: 'circumstance', key: 'load-rhythm', value, n: recent.length, overDays,
      confidence: recent.length >= 6 ? 'vừa' : 'thấp', status: statusOf(ledger, 'circ:load'), evidence: recent.map(([d]) => 'day:' + d),
      prediction: {key: 'load', value, text: value === 'chronic' ? 'Nếu không đổi cam kết, tuần tới vẫn quá tải phần lớn số ngày.' : 'Tuần tới có nhịp tải tương tự tuần này.'},
      sources: ['tasks']});
  }
  if (ctx.trace?.change && ledger.hypotheses?.['cap:change']?.status !== 'retracted') {
    const c = ctx.trace.change, a = Object.values(ledger.answers ?? {}).find(x => x.change?.since === c.since);
    out.push({id: 'circ:change', layer: 'circumstance', key: 'capacity-change', value: c.factor < 1 ? 'down' : 'up', factor: c.factor, since: c.since,
      n: c.n, confidence: a?.change?.confirmed ? 'cao' : c.n >= 4 ? 'vừa' : 'thấp', confirmed: Boolean(a?.change?.confirmed), status: statusOf(ledger, 'circ:change'),
      evidence: c.evidence, prediction: {key: 'cap-level', text: 'Những ngày tới, sức làm thật ở gần mức mới này hơn mức cũ.'}, sources: ['completions', 'focus']});
  }
  if (ctx.flags?.returning) out.push({id: 'circ:return', layer: 'circumstance', key: 'returning', value: true, n: 1, confidence: 'cao',
    status: 'active', evidence: [], prediction: null, sources: ['completions']});
  return out;
}

// ---------- Luận giải: mục tiêu đình trệ ----------
function goalFacts(goal, evidence, ledger, day, window = 12) {
  const from = addDays(day, -window);
  const f = {plannedFull: 0, plannedSmall: 0, notPlanned: 0, fullDone: 0, smallDone: 0, notStarted: 0, partial: 0, days: 0, ev: []};
  for (let d = from; d < day; d = addDays(d, 1)) {
    const plan = ledger.plans?.[d];
    if (!plan) continue;
    f.days++;
    const decs = (plan.decisions ?? []).filter(x => x.goalId === goal.id && ['keep', 'minimal', 'add-block'].includes(x.action));
    const comps = evidence.filter(e => e.type === 'completion' && e.goalId === goal.id && e.day === d);
    const focus = evidence.filter(e => e.type === 'focus' && e.goalId === goal.id && e.day === d);
    if (!decs.length) { f.notPlanned++; continue; }
    const small = decs.every(x => x.action !== 'keep' || (x.minutes ?? 0) <= 30);
    small ? f.plannedSmall++ : f.plannedFull++;
    if (comps.length) { small ? f.smallDone++ : f.fullDone++; f.ev.push(...comps.map(e => e.id)); }
    else if (focus.length) { f.partial++; f.ev.push(...focus.map(e => e.id)); }
    else f.notStarted++;
  }
  return f;
}

// Khả năng của dữ liệu theo từng nguyên nhân (đơn giản, minh bạch, có thể phản biện).
function likelihoods(f) {
  const planned = f.plannedFull + f.plannedSmall;
  const doneRate = planned ? (f.fullDone + f.smallDone) / planned : 0;
  const L = {};
  L['no-slot'] = (f.notPlanned / Math.max(1, f.days)) * 0.7 + (planned ? doneRate : 0.5) * 0.3;
  L['too-big'] = f.plannedFull && f.plannedSmall ? Math.max(0.02, (f.smallDone / f.plannedSmall) - (f.fullDone / f.plannedFull)) + 0.05 : f.plannedFull ? 0.15 : 0.05;
  const silent = planned ? f.notStarted / planned : 0;
  L['not-wanted'] = 0.05 + silent * (f.plannedSmall ? 1 - f.smallDone / Math.max(1, f.plannedSmall) : 0.6);
  L['blocked'] = L['not-wanted'];
  return L;
}

function diagnose(goals, evidence, ledger, day) {
  const out = [];
  for (const g of goals) {
    const last = g.lastWorkedDay;
    const stalled = !last ? diffDays(g.created ?? day, day) >= 5 : diffDays(last, day) >= 4;
    const f = goalFacts(g, evidence, ledger, day);
    const planned = f.plannedFull + f.plannedSmall;
    const unstable = planned >= 3 && f.fullDone + f.smallDone <= planned * 0.4;
    if (!stalled && !unstable) continue;
    if (f.days < 4) continue;
    const id = 'diag:' + g.id;
    const answers = ledger.insight?.diagnoses?.[g.id]?.answers ?? {};
    const rejected = new Set(ledger.insight?.diagnoses?.[g.id]?.rejected ?? []);
    const L = likelihoods(f);
    // Câu trả lời của người chơi là bằng chứng mạnh nhất (nhưng vẫn có thể sai lệch nhỏ).
    if (answers.want === 'no') { L['not-wanted'] *= 8; L['blocked'] *= 0.3; L['no-slot'] *= 0.3; L['too-big'] *= 0.3; }
    if (answers.want === 'yes') L['not-wanted'] *= 0.1;
    if (answers.blocked === 'yes') { L['blocked'] *= 8; L['not-wanted'] *= 0.3; }
    if (answers.blocked === 'no') L['blocked'] *= 0.1;
    for (const c of rejected) L[c] = 0;
    const Z = sum(CAUSES, c => L[c]) || 1;
    const post = Object.fromEntries(CAUSES.map(c => [c, L[c] / Z]));
    const ranked = CAUSES.slice().sort((a, b) => post[b] - post[a]);
    const top = ranked[0];
    // Câu hỏi phân biệt: nếu hai nguyên nhân đầu cùng không thấy được trong dữ liệu (không còn muốn / bị chặn).
    let question = null;
    const pair = new Set(ranked.slice(0, 2));
    const asked = Object.keys(answers).length;
    if (post[top] < 0.7 && asked < 2) {
      if ((pair.has('not-wanted') || pair.has('blocked')) && !answers.want) question = {kind: 'goal-want', goalId: g.id, title: g.title};
      else if ((pair.has('blocked') || (pair.has('not-wanted') && answers.want === 'yes')) && !answers.blocked) question = {kind: 'goal-block', goalId: g.id, title: g.title};
    }
    const settled = post[top] >= 0.7 || asked >= 2;
    const treatment = settled ? {
      'no-slot': {key: 'fixed-slot', text: 'Giữ một khung cố định ngắn cho mục tiêu trong những ngày thường còn chỗ.'},
      'too-big': {key: 'smaller-step', minutes: 20, text: 'Chia bước nhỏ 20 phút; nâng dần khi đã đều.'},
      'not-wanted': {key: 'pause-goal', text: 'Tạm gác hoặc đóng mục tiêu này. Bạn quyết; có thể mở lại bất cứ lúc nào.'},
      'blocked': {key: 'unblock', text: 'Thêm một việc gỡ chặn nhỏ (liên hệ, chuẩn bị điều kiện); tạm dừng nhắc mục tiêu tới khi gỡ xong.'},
    }[top] : null;
    out.push({id, layer: 'diagnosis', goalId: g.id, title: g.title, facts: {...f, ev: undefined}, posterior: post, top, settled,
      asked, question, treatment, rejected: [...rejected], status: statusOf(ledger, id),
      confidence: post[top] >= 0.85 ? 'cao' : post[top] >= 0.6 ? 'vừa' : 'thấp', evidence: [...new Set(f.ev)].slice(-15),
      prediction: treatment ? {key: 'treat', cause: top, text: top === 'not-wanted' ? 'Nếu đúng là không còn muốn, gác lại sẽ không làm bạn thấy thiếu.' :
        `Nếu đúng nguyên nhân, sau cách chữa này mục tiêu sẽ có tiến độ ít nhất 3 trong 7 ngày tới.`} : null,
      sources: ['tasks', 'completions', ...(asked ? ['checkins'] : [])]});
  }
  return out;
}

// ---------- Khát vọng (chỉ người chơi xác nhận) và khoảng cách với nơi thời gian đi ----------
function aspirations(evidence, ledger, day, tends) {
  const out = [];
  const stated = ledger.insight?.aspirations ?? {};
  const recent = evidence.filter(e => e.type === 'completion' && e.day < day && diffDays(e.day, day) <= 14);
  const minutesBy = {};
  for (const e of recent) minutesBy[e.field] = (minutesBy[e.field] ?? 0) + (e.estimate ?? 0);
  const total = sum(Object.values(minutesBy)) || 1;
  for (const [field, a] of Object.entries(stated)) {
    if (!a?.confirmed) continue;
    const share = (minutesBy[field] ?? 0) / total;
    out.push({id: 'asp:' + field, layer: 'aspiration', key: 'stated', value: field, confirmed: true, share, gap: share < 0.1,
      confidence: 'cao', status: 'endorsed', evidence: ['answer:aspiration:' + field], sources: ['checkins'],
      prediction: share < 0.1 ? {key: 'gap', text: `Nếu giữ nhịp hiện tại, ${field} sẽ nhận dưới 10% thời gian trong hai tuần tới.`} : null});
  }
  // Khả năng chưa xác nhận: chỉ được nêu thành CÂU HỎI, không bao giờ thành nhận định.
  for (const t of tends.filter(t => t.key === 'free-choice' && t.confidence !== 'thấp')) {
    if (stated[t.value]) continue;
    out.push({id: 'asp?:' + t.value, layer: 'aspiration', key: 'possible', value: t.value, confirmed: false, asQuestion: true,
      confidence: 'thấp', status: 'question', evidence: t.evidence, sources: ['completions'], prediction: null});
  }
  return out;
}

// ---------- Khai lộ: thử nghiệm nhỏ ----------
function experiments(asps, diags, ledger, model) {
  const out = [];
  const bestPart = field => model.timeOfDay?.[field]?.part ?? null;
  for (const a of asps.filter(a => a.confirmed && a.gap)) {
    const id = 'exp:asp:' + a.value;
    out.push({id, layer: 'growth', basis: a.id, field: a.value, action: {minutes: 20, perWeek: 3, part: bestPart(a.value)},
      days: 14, prediction: {key: 'adherence', target: 4, of: 6, text: 'Ít nhất 4 trong 6 buổi đầu sẽ được làm.'},
      stop: 'Dừng nếu 2 buổi liền bị bỏ, hoặc khi bạn thấy không hợp.', state: ledger.insight?.experiments?.[id]?.state ?? 'proposed'});
  }
  for (const d of diags.filter(d => d.settled && d.top === 'too-big')) {
    const id = 'exp:step:' + d.goalId;
    out.push({id, layer: 'growth', basis: d.id, goalId: d.goalId, action: {minutes: 20, perWeek: 4}, days: 7,
      prediction: {key: 'adherence', target: 3, of: 4, text: 'Bước 20 phút sẽ được làm ít nhất 3 trong 4 lần.'},
      stop: 'Dừng nếu bước nhỏ vẫn không được bắt đầu 2 lần liền (khi đó nguyên nhân có lẽ không phải "bước quá lớn").',
      state: ledger.insight?.experiments?.[id]?.state ?? 'proposed'});
  }
  return out;
}

// Chấm thử nghiệm đã chạy: đếm buổi làm thật từ dấu vết, so với dự đoán, rồi cập nhật giả thuyết gốc.
export function scoreExperiment(exp, evidence, startDay, day) {
  const rows = evidence.filter(e => e.type === 'completion' && e.day >= startDay && e.day < day &&
    (exp.goalId ? e.goalId === exp.goalId : e.field === exp.field));
  const sessions = new Set(rows.map(e => e.day)).size;
  const elapsed = diffDays(startDay, day);
  const expected = Math.round(exp.prediction.of * Math.min(1, elapsed / exp.days));
  const done = elapsed >= exp.days || sessions >= exp.prediction.target;
  return {sessions, expected, done, held: done ? sessions >= exp.prediction.target : null, evidence: rows.map(e => e.id)};
}

export function insight({obs, ledger, model, trace, flags, day}) {
  if (ledger.permissions?.completions === false) return {hypotheses: [], diagnoses: [], experiments: [], questions: []};
  const goals = obs.goals.filter(g => !ledger.preferences?.goalsInactive?.[g.id]);
  const tends = tendencies(obs.evidence, ledger, day);
  const circ = circumstances(obs.evidence, ledger, day, {trace, flags});
  const diags = diagnose(goals, obs.evidence, ledger, day);
  const asps = aspirations(obs.evidence, ledger, day, tends);
  const exps = experiments(asps, diags, ledger, model);
  const questions = [];
  for (const d of diags) if (d.question) questions.push({id: d.question.kind + ':' + d.goalId, ...d.question, value: 12});
  const hasAsp = Object.keys(ledger.insight?.aspirations ?? {}).length > 0;
  const askedAsp = ledger.suppress?.['ask-aspiration'] && day <= ledger.suppress['ask-aspiration'];
  if (!hasAsp && !askedAsp && obs.evidence.filter(e => e.type === 'completion').length >= 15)
    questions.push({id: 'aspiration', kind: 'aspiration', value: 3});
  return {hypotheses: [...circ, ...tends, ...asps], diagnoses: diags, experiments: exps, questions};
}
