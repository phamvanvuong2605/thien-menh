// LUẬN THẾ — đọc tình thế một ngày: sức làm, tải đã hiệu chỉnh theo chính người chơi,
// nguyên nhân quá tải, điều chưa biết, câu hỏi đáng hỏi; rồi gọi KIẾN LỘ để sinh phương án.
import {buildModel, capacityOn, daysSince, ratioFor} from './model.js';
import {buildOptions, BUFFER, suppressed} from './options.js';
import {dayType, round5, sum} from './util.js';
import {traceCapacity} from './trace.js';
import {horizon, margin, pFeasible, regime, selfCalibration} from './meta.js';
import {buildRelease} from './commit.js';
import {insight} from './insight.js';

// Các loại bằng chứng TN1 dùng. Ở chế độ TN1, bằng chứng mới (dấu vết TN2) bị lọc để giữ nguyên hành vi đã kiểm định.
const TN1_TYPES = new Set(['completion', 'actual', 'review', 'overload-day']);

export const DEFAULT_UNESTIMATED = 45;
export const STARVE_DAYS = 2; // trọn một ngày (hôm qua) mục tiêu không nhận phút nào thì hôm nay giữ một khối nhỏ (người chơi tắt được)

export function resolveCapacity(obs, ledger, model, day, {allowAsked = true, trace = null} = {}) {
  const asked = allowAsked && ledger.permissions?.checkins !== false ? ledger.answers?.[day]?.capacity : null;
  const rr = trace?.reportRatio && Math.abs(trace.reportRatio - 1) > 0.08 ? trace.reportRatio : null;
  if (asked) return {minutes: rr ? Math.round(asked / rr) : asked, basis: 'asked', reported: asked, reportRatio: rr,
    evidence: ['answer:' + day + ':capacity', ...(rr ? trace.evidence : [])]};
  if (trace?.ready) {
    const stated = obs.statedCapacity?.[dayType(day)];
    // Lời hồi chiếu (đã trừ độ lệch tự báo đo được) là phép đo trực tiếp; dấu vết là phép đo gián tiếp.
    // Gộp theo số lần đo của mỗi bên; khi có điểm đổi gần đây, dấu vết đi trước vì lời hồi chiếu cũ đã lỗi thời.
    const rev = capacityOn(model, day);
    const traced = trace.minutesOn(day);
    let minutes = traced;
    if (rev && !rev.retracted && rev.n >= 3 && !trace.change) {
      const r = rev.minutes / (trace.reportRatio ?? 1);
      minutes = Math.round((trace.n * traced + rev.n * r) / (trace.n + rev.n));
    }
    return {minutes, traced, basis: 'trace', n: trace.n, evidence: trace.evidence, hyp: 'cap:trace', stated: stated ?? null,
      change: trace.change, reportRatio: rr};
  }
  const learned = capacityOn(model, day);
  const stated = obs.statedCapacity?.[dayType(day)];
  if (learned && !learned.retracted && learned.n >= 3) {
    return {minutes: learned.minutes, basis: 'learned', n: learned.n, evidence: learned.evidence, hyp: learned.hyp,
      stated: stated ?? null};
  }
  if (stated) return {minutes: stated, basis: 'stated', evidence: ['setting:capacity:' + dayType(day)]};
  return {minutes: null, basis: 'unknown', evidence: []};
}

function adjust(item, model, ledger, day) {
  if (item.kind === 'fixed') return {...item, adj: item.estimate, ratio: 1, basis: 'fixed'};
  const own = ledger.permissions?.checkins === false ? null : ledger.answers?.[day]?.estimate?.[item.id];
  if (own) return {...item, estimate: own, adj: own, ratio: 1, basis: 'answer'};
  if (!item.estimate) return {...item, adj: DEFAULT_UNESTIMATED, ratio: 1, basis: 'unestimated'};
  const r = ratioFor(model, item.field);
  return {...item, adj: round5(item.estimate * r.ratio), ratio: r.ratio, basis: r.basis, ratioN: r.n, ratioEvidence: r.evidence, hyp: r.hyp};
}

function withAnswers(items, ledger, day) {
  if (ledger.permissions?.checkins === false) return items;
  const hard = ledger.answers?.[day]?.hard ?? {};
  return items.map(it => Object.hasOwn(hard, it.id) ? {...it, hard: hard[it.id]} : it);
}

export function read(obs0, ledger, opts = {}) {
  const tn2 = Boolean(opts.tn2);
  const obs = tn2 ? obs0 : {...obs0, evidence: obs0.evidence.filter(e => TN1_TYPES.has(e.type))};
  const day = obs.day;
  const goals = obs.goals.filter(g => !ledger.preferences?.goalsInactive?.[g.id]);
  const model = buildModel(obs.evidence, ledger, obs.goals);
  const trace = tn2 && !opts.noTrace && ledger.permissions?.completions !== false ? traceCapacity(obs.evidence, model, ledger, day) : null;
  if (trace?.ready) {
    // Dao động sức làm: lấy mức lớn hơn giữa dấu vết và lời hồi chiếu (mô hình theo thứ dễ "khớp quá" khi ít mẫu).
    const cv = model.variability.capN >= 4 ? Math.max(trace.cv, model.variability.capCV) : trace.cv;
    model.variability = {...model.variability, capCV: cv, capN: Math.max(trace.n, model.variability.capN),
      buffer: Math.min(0.3, Math.max(0.1, Math.sqrt(cv ** 2 + (model.variability.estSD / 2) ** 2)))};
  }
  const cap = resolveCapacity(obs, ledger, model, day, {trace});
  const items = withAnswers(obs.items, ledger, day).map(it => adjust(it, model, ledger, day));
  const upcoming = Object.fromEntries(Object.entries(obs.upcoming ?? {}).map(([d, xs]) => [d, xs.map(it => adjust(it, model, ledger, d))]));
  const capacityFor = d => resolveCapacity(obs, ledger, model, d, {allowAsked: false, trace}).minutes;

  const fixed = sum(items.filter(i => i.kind === 'fixed'), i => i.adj);
  const load = sum(items, i => i.adj);
  const rawLoad = sum(items, i => i.estimate ?? DEFAULT_UNESTIMATED);
  const dueToday = items.filter(i => i.kind !== 'fixed' && i.due && i.due <= day && !(daysSince(day, obs.lastActiveDay) >= 5 && obs.lastActiveDay && i.due < day));
  const mustLoad = fixed + sum(dueToday, i => i.adj);
  const starvedGoals = goals.filter(g => daysSince(day, g.lastWorkedDay ?? g.created) >= STARVE_DAYS);
  const lastActive = obs.lastActiveDay;
  const flags = {
    returning: daysSince(day, lastActive) >= 5 && lastActive != null,
    thin: obs.evidence.filter(e => e.type !== 'overload-day').length < 6,
    unestimated: items.filter(i => i.basis === 'unestimated'),
    chronic: items.filter(i => (i.deferCount ?? 0) >= 3),
  };

  // Khi người chơi vừa cho biết sức làm hôm nay, phần dao động sức làm đã được trả lời: chừa ít hơn.
  const v = model.variability;
  const buffer = cap.basis === 'asked' ? Math.max(BUFFER, v.estSD / 2) : v.buffer;
  let state;
  if (!cap.minutes) state = 'unknown-capacity';
  else if (load > cap.minutes) state = 'overload';
  else if (load > cap.minutes * (1 - buffer)) state = 'tight';
  else state = 'room';
  flags.heavy = cap.minutes ? load > cap.minutes * 1.25 : false;
  flags.impossible = cap.minutes ? mustLoad > cap.minutes : false;

  const ctx = {day, items, upcoming, ledger, model, cap: cap.minutes, capacityFor, starvedGoals, flags, state, buffer};
  const options = cap.minutes ? buildOptions(ctx) : [];
  let meta = null;
  if (tn2 && cap.minutes) {
    // Tự tri: xác suất khả thi của từng phương án theo độ tin đã tự hiệu chỉnh; nhận ra khi sắp lại không còn đủ.
    const calib = selfCalibration(ledger);
    const hz = horizon(ctx);
    const prob = o => pFeasible(margin(o.used, cap.minutes, o.decisions.filter(d => ['keep', 'minimal', 'add-block'].includes(d.action)).map(d => ({adj: d.minutes})), model.variability), calib);
    for (const o of options) o.p = prob(o);
    const rec0 = options.find(o => o.recommended);
    let reg = regime({flags, state, horizon: hz, p: rec0?.p});
    if (['over-horizon', 'rearrange-insufficient'].includes(reg.id) && !opts.noRelease && !suppressed(ledger, 'strategy:release', day)) {
      const rel = buildRelease(ctx, hz);
      if (rel) {
        rel.p = prob(rel);
        rel.recommended = false;
        options.splice(0, 0, rel);
        for (const o of options) o.recommended = false;
        // Giảm cam kết được đề xuất khi nó thật sự làm kế hoạch khả thi hơn; người chơi vẫn chọn từng việc.
        (rel.p > (rec0?.p ?? 0) + 0.05 ? rel : rec0 ?? rel).recommended = true;
      } else reg = {...reg, noLever: true};
    }
    const rec = options.find(o => o.recommended);
    meta = {calibration: calib, horizon: hz, regime: reg, p: rec?.p ?? null, margin: rec ? margin(rec.used, cap.minutes,
      rec.decisions.filter(d => ['keep', 'minimal', 'add-block'].includes(d.action)).map(d => ({adj: d.minutes})), model.variability) : null};
  }
  const ins = tn2 && !opts.noInsight ? insight({obs, ledger, model, trace, flags, day}) : null;
  const questions = chooseQuestions({ctx, obs, ledger, cap, dueToday, starvedGoals, options, tn2, meta, trace, extra: ins?.questions ?? []});

  const judgment = judge({permissions: ledger.permissions, options, buffer, variability: v, day, cap, items, load, rawLoad, fixed, dueToday, mustLoad, state, flags, model, ledger, starvedGoals, goals, meta, trace});
  return {day, state, buffer, capacity: cap, items, load, rawLoad, fixed, mustLoad, flags, model, judgment, options, questions, starvedGoals, meta, trace, insight: ins};
}

// Câu hỏi chỉ được hỏi khi câu trả lời có thể đổi phương án được đề xuất (giá trị thông tin > 0).
function chooseQuestions({ctx, ledger, cap, dueToday, starvedGoals, options, tn2, meta, trace, extra = []}) {
  const day = ctx.day, qs = [...extra];
  const asked = ledger.answers?.[day] ?? {};
  if (tn2 && meta && ['over-horizon', 'rearrange-insufficient'].includes(meta.regime.id)) {
    // Khi phải giảm cam kết, điều đáng hỏi nhất là việc nào thật sự không lùi được.
    const rel = options.find(o => o.strategy === 'release');
    for (const r of (rel?.releases ?? []).filter(r => r.due && r.hard == null).slice(0, 2))
      qs.push({id: 'hard:' + r.itemId, kind: 'hard', itemId: r.itemId, title: r.title, value: 30});
  }
  if (tn2 && trace?.change && !suppressed(ledger, 'ask-change:' + trace.change.since, day) && !ledger.answers?.[day]?.change)
    qs.push({id: 'change', kind: 'change', since: trace.change.since, factor: trace.change.factor, value: 25});
  if (!cap.minutes) qs.push({id: 'capacity', kind: 'capacity', value: Infinity});
  else if (cap.basis === 'stated' && !asked.capacityDeclined) qs.push({id: 'capacity', kind: 'capacity', value: 1, soft: true});
  else if (['learned', 'trace'].includes(cap.basis) && !asked.capacityDeclined && ['overload', 'tight'].includes(ctx.state)) {
    // Sức làm hôm nay có thể lệch khỏi trung vị. Hỏi khi lệch một độ lệch chuẩn đủ đổi phương án được chọn.
    const cv = ctx.model.variability.capCV;
    const rec0 = options.find(o => o.recommended);
    const lo = buildOptions({...ctx, cap: Math.round(cap.minutes * (1 - cv))}).find(o => o.recommended);
    const sig = o => JSON.stringify((o?.decisions ?? []).map(d => [d.itemId, d.action]));
    if (cv >= 0.08 && sig(lo) !== sig(rec0)) qs.push({id: 'capacity', kind: 'capacity', value: 20, soft: true, cv});
  }
  const rec = options.find(o => o.recommended);
  if (cap.minutes && rec) {
    for (const it of dueToday.filter(i => i.hard === null || i.hard === undefined)) {
      const alt = buildOptions({...ctx, items: ctx.items.map(x => x.id === it.id ? {...x, hard: false} : x)});
      const altRec = alt.find(o => o.recommended);
      const changes = altRec && (altRec.strategy !== rec.strategy || altRec.negotiateItem !== rec.negotiateItem);
      if (changes || options.some(o => o.negotiateItem === it.id)) qs.push({id: 'hard:' + it.id, kind: 'hard', itemId: it.id, title: it.title,
        value: Math.abs((altRec?.score ?? 0) - rec.score) + 10});
    }
    for (const it of ctx.flags.unestimated) {
      const lo = ctx.items.reduce((s, x) => s + (x.id === it.id ? 15 : x.adj), 0);
      const hi = ctx.items.reduce((s, x) => s + (x.id === it.id ? 180 : x.adj), 0);
      const t = cap.minutes * (1 - ctx.buffer);
      if ((lo <= t) !== (hi <= t)) qs.push({id: 'estimate:' + it.id, kind: 'estimate', itemId: it.id, title: it.title, value: 8});
    }
  }
  for (const g of starvedGoals) {
    if (daysSince(day, g.lastWorkedDay ?? g.created) >= 7 && !suppressed(ledger, 'ask-goal:' + g.id, day) && !extra.some(q => q.goalId === g.id))
      qs.push({id: 'goal:' + g.id, kind: 'goal', goalId: g.id, title: g.title, value: 5});
  }
  const seen = new Set();
  return qs.filter(q => !(q.kind === 'hard' && Object.hasOwn(asked.hard ?? {}, q.itemId)) && !seen.has(q.id) && seen.add(q.id))
    .sort((a, b) => b.value - a.value).slice(0, 2);
}

function judge(s) {
  const {cap, items, load, rawLoad, fixed, dueToday, mustLoad, state, flags, model, ledger, starvedGoals} = s;
  const grounds = [], unknowns = [];
  const itemEv = xs => xs.map(i => 'item:' + i.id);
  if (cap.minutes) grounds.push({key: 'load', load, cap: cap.minutes, gap: load - cap.minutes, capBasis: cap.basis, capN: cap.n,
    evidence: [...itemEv(items), ...cap.evidence], sources: ['tasks', ['learned', 'asked'].includes(cap.basis) ? 'checkins' : 'setting']});
  else unknowns.push({key: 'capacity'});
  if (s.trace?.ready && cap.basis === 'trace') grounds.push({key: 'trace-capacity', minutes: cap.minutes, n: s.trace.n, cv: s.trace.cv,
    profile: s.trace.profile, evidence: s.trace.evidence, sources: ['completions', 'focus'], hyp: 'cap:trace'});
  if (cap.reportRatio) grounds.push({key: 'report-bias', ratio: cap.reportRatio, n: s.trace.reportN, evidence: s.trace.evidence,
    sources: ['checkins', 'completions', 'focus'], hyp: 'cap:report'});
  if (s.trace?.change) grounds.push({key: 'capacity-change', since: s.trace.change.since, factor: s.trace.change.factor, n: s.trace.change.n,
    evidence: s.trace.change.evidence, sources: ['completions', 'focus'], hyp: 'cap:trace'});
  if (s.meta?.regime.id === 'over-horizon') grounds.push({key: 'horizon', load: s.meta.horizon.load, cap: s.meta.horizon.cap,
    ratio: s.meta.horizon.ratio, noLever: Boolean(s.meta.regime.noLever), evidence: itemEv(items), sources: ['tasks']});
  if (s.meta?.regime.id === 'rearrange-insufficient') grounds.push({key: 'insufficient', p: s.meta.regime.p, evidence: [], sources: ['thienco']});
  if (s.meta && s.meta.p != null) grounds.push({key: 'self-record', p: s.meta.p, n: s.meta.calibration.n, brier: s.meta.calibration.brier,
    k: s.meta.calibration.k, evidence: [], sources: ['thienco']});
  if (['learned', 'trace'].includes(cap.basis) && cap.stated && Math.abs(cap.stated - cap.minutes) / cap.minutes > 0.15)
    grounds.push({key: 'capacity-drift', stated: cap.stated, learned: cap.minutes, n: cap.n, evidence: cap.evidence, sources: ['checkins'], hyp: cap.hyp});
  if (cap.minutes) grounds.push({key: 'buffer', buffer: s.buffer, capCV: s.variability.capCV, capN: s.variability.capN,
    estSD: s.variability.estSD, estN: s.variability.estN, asked: cap.basis === 'asked',
    evidence: [], sources: [...(s.variability.capN ? ['checkins'] : []), ...(s.variability.estN >= 5 ? ['focus'] : [])]});
  if (fixed) grounds.push({key: 'fixed', minutes: fixed, count: items.filter(i => i.kind === 'fixed').length,
    evidence: itemEv(items.filter(i => i.kind === 'fixed')), sources: ['tasks']});
  if (dueToday.length) grounds.push({key: 'due', minutes: sum(dueToday, i => i.adj), titles: dueToday.map(i => i.title),
    evidence: itemEv(dueToday), sources: ['tasks']});
  // Lệch ước lượng: tách phần "thêm" do hiệu chỉnh, nói rõ đến từ dữ liệu của ai.
  const byBasis = {};
  for (const it of items.filter(i => i.ratio && i.ratio !== 1 && i.estimate)) {
    const k = it.basis === 'personal' ? it.field : it.basis;
    byBasis[k] ??= {extra: 0, ratio: it.ratio, n: it.ratioN, evidence: it.ratioEvidence ?? [], hyp: it.hyp, items: []};
    byBasis[k].extra += it.adj - it.estimate;
    byBasis[k].items.push(it);
  }
  for (const [k, b] of Object.entries(byBasis)) {
    if (Math.abs(b.extra) < 15) continue;
    grounds.push({key: k === 'prior' ? 'bias-prior' : k === 'personal-global' ? 'bias-global' : 'bias', field: k,
      fields: [...new Set(b.items.map(i => i.field))], ratio: b.ratio, n: b.n, extra: b.extra,
      evidence: [...b.evidence, ...itemEv(b.items)], sources: k === 'prior' ? ['tasks'] : ['focus'], hyp: b.hyp});
  }
  for (const g of starvedGoals) {
    const d = model.displacement[g.id];
    grounds.push({key: 'goal-starved', goalId: g.id, title: g.title, since: g.lastWorkedDay ?? null,
      days: g.lastWorkedDay ? daysSince(s.day, g.lastWorkedDay) : null,
      displacement: d && !d.retracted && d.n >= 3 ? {rate: d.rate, n: d.n} : null,
      evidence: ['goal:' + g.id, ...(d && !d.retracted ? d.evidence : [])], sources: ['tasks', ...(s.permissions?.completions !== false ? ['completions'] : []), ...(d && !d.retracted ? ['checkins'] : [])], hyp: d?.hyp});
  }
  for (const it of flags.chronic) grounds.push({key: 'chronic', itemId: it.id, title: it.title, count: it.deferCount,
    evidence: ['item:' + it.id], sources: ['thienco']});
  const noSlot = (s.options ?? []).find(o => o.recommended)?.decisions.filter(d => d.noSlot) ?? [];
  if (noSlot.length) grounds.push({key: 'overcommit', titles: noSlot.map(d => d.title), evidence: noSlot.map(d => 'item:' + d.itemId), sources: ['tasks']});
  if (flags.impossible) grounds.push({key: 'impossible', must: mustLoad, cap: cap.minutes, evidence: itemEv(dueToday), sources: ['tasks']});
  if (flags.returning) grounds.push({key: 'returning', evidence: [], sources: ['completions']});
  const overdue = items.filter(i => i.due && i.due < s.day && i.kind !== 'fixed');
  if (overdue.length) grounds.push({key: 'overdue', titles: overdue.map(i => i.title), returning: flags.returning,
    evidence: itemEv(overdue), sources: ['tasks']});
  for (const it of flags.unestimated) unknowns.push({key: 'unestimated', itemId: it.id, title: it.title});
  for (const it of dueToday.filter(i => i.hard == null)) unknowns.push({key: 'hard', itemId: it.id, title: it.title});

  const personal = grounds.filter(g => g.hyp || g.key === 'capacity-drift');
  const weakest = cap.basis === 'unknown' ? 'thấp' : flags.thin ? 'thấp' : personal.length && cap.basis !== 'stated' ? 'vừa' : 'vừa';
  const confidence = flags.thin || cap.basis === 'stated' ? 'thấp' : weakest;
  return {state, grounds, unknowns, confidence, rawLoad, load,
    retracted: Object.entries(ledger.hypotheses ?? {}).filter(([, h]) => h.status === 'retracted').map(([id]) => id)};
}
