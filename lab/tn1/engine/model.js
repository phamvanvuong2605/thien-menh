// TRI NHÂN — mô hình hiểu biết về người chơi.
// Mỗi hiểu biết là một GIẢ THUYẾT có căn cứ (id bằng chứng), cỡ mẫu, mức tin cậy,
// và trạng thái do người chơi kiểm soát. Không có giả thuyết nào về cảm xúc, động cơ
// hay tính cách: chỉ về cách làm việc quan sát được và điều người chơi tự nói.
import {clamp, dayType, diffDays, sum, weekday} from './util.js';

// Giả định chung khi chưa có dữ liệu của người chơi: mọi người thường ước lượng thiếu.
// Chọn mức vừa phải 1,25 (nghiên cứu planning fallacy cho thấy hướng lệch ổn định,
// độ lớn thay đổi theo bối cảnh). Đây là tiên nghiệm, luôn được gắn nhãn khi dùng.
export const PRIOR = {ratio: 1.25, strength: 3, fieldStrength: 4};
const LOG_MIN = -1.2, LOG_MAX = 1.6;

export function confidenceOf(n, spread = 0) {
  if (n < 5) return 'thấp';
  if (n < 15 || spread > 0.45) return 'vừa';
  return 'cao';
}

const usable = (ev, ledger, hypId) => {
  const h = ledger.hypotheses?.[hypId];
  if (h?.status === 'retracted') return false;
  if (h?.excluded?.includes(ev.id)) return false;
  if (h?.since && ev.day < h.since) return false;
  if (ledger.reviews?.[ev.day]?.unusual) return false; // ngày người chơi đánh dấu bất thường
  return true;
};

function estimateModel(evidence, ledger) {
  const rows = evidence.filter(e => e.type === 'actual' && e.estimate > 0 && e.actual > 0);
  const logs = rows.map(e => ({...e, lr: clamp(Math.log(e.actual / e.estimate), LOG_MIN, LOG_MAX)}));
  // Lĩnh vực có nhận định bị người chơi bác thì dữ liệu của nó cũng không được chảy vào nhịp chung.
  const globalRows = logs.filter(e => usable(e, ledger, 'est:*') && ledger.hypotheses?.['est:' + e.field]?.status !== 'retracted' &&
    !(ledger.hypotheses?.['est:' + e.field]?.since && e.day < ledger.hypotheses['est:' + e.field].since));
  const mu0 = Math.log(PRIOR.ratio);
  const gMu = (PRIOR.strength * mu0 + sum(globalRows, e => e.lr)) / (PRIOR.strength + globalRows.length);
  const byField = {};
  for (const field of new Set(logs.map(e => e.field))) {
    const id = 'est:' + field;
    const rs = logs.filter(e => e.field === field && usable(e, ledger, id));
    const mu = (PRIOR.fieldStrength * gMu + sum(rs, e => e.lr)) / (PRIOR.fieldStrength + rs.length);
    const mean = rs.length ? sum(rs, e => e.lr) / rs.length : mu;
    const spread = rs.length > 1 ? Math.sqrt(sum(rs, e => (e.lr - mean) ** 2) / (rs.length - 1)) : 0;
    byField[field] = {ratio: Math.exp(mu), n: rs.length, spread, evidence: rs.map(e => e.id),
      retracted: ledger.hypotheses?.[id]?.status === 'retracted'};
  }
  return {global: {ratio: Math.exp(gMu), n: globalRows.length, evidence: globalRows.map(e => e.id)}, byField};
}

export function ratioFor(model, field) {
  const f = model.estimate.byField[field];
  if (f?.retracted) return {ratio: 1, n: 0, basis: 'retracted', evidence: []};
  if (f && f.n) return {ratio: f.ratio, n: f.n, basis: 'personal', evidence: f.evidence, hyp: 'est:' + field};
  if (model.estimate.global.n) return {ratio: model.estimate.global.ratio, n: model.estimate.global.n, basis: 'personal-global',
    evidence: model.estimate.global.evidence, hyp: 'est:*'};
  return {ratio: PRIOR.ratio, n: 0, basis: 'prior', evidence: []};
}

function capacityModel(evidence, ledger) {
  const out = {};
  for (const type of ['weekday', 'weekend']) {
    const id = 'cap:' + type;
    const rows = evidence.filter(e => e.type === 'review' && e.capacity > 0 && dayType(e.day) === type && usable(e, ledger, id))
      .sort((a, b) => b.day.localeCompare(a.day)).slice(0, 12);
    if (!rows.length) continue;
    const sorted = rows.map(r => r.capacity).sort((a, b) => a - b);
    const median = sorted.length % 2 ? sorted[(sorted.length - 1) / 2] : (sorted[sorted.length / 2 - 1] + sorted[sorted.length / 2]) / 2;
    out[type] = {minutes: median, n: rows.length, evidence: rows.map(r => r.id), hyp: id,
      retracted: ledger.hypotheses?.[id]?.status === 'retracted'};
  }
  // Sức làm theo thứ trong tuần: chỉ tách riêng khi đủ 3 lần đo cho thứ đó và khác rõ (>12%) so với nhóm ngày.
  for (let w = 0; w < 7; w++) {
    const id = 'cap:dow' + w;
    const rows = evidence.filter(e => e.type === 'review' && e.capacity > 0 && weekday(e.day) === w && usable(e, ledger, id))
      .sort((a, b) => b.day.localeCompare(a.day)).slice(0, 6);
    const group = out[[0, 6].includes(w) ? 'weekend' : 'weekday'];
    if (rows.length < 3 || !group) continue;
    const sorted = rows.map(r => r.capacity).sort((a, b) => a - b);
    const median = sorted[Math.floor(sorted.length / 2)];
    if (Math.abs(median - group.minutes) / group.minutes <= 0.12) continue;
    out['dow' + w] = {minutes: median, n: rows.length, evidence: rows.map(r => r.id), hyp: id, dow: w, group: group.minutes,
      retracted: ledger.hypotheses?.[id]?.status === 'retracted'};
  }
  return out;
}

export function capacityOn(model, day) {
  const dow = model.capacity['dow' + weekday(day)];
  if (dow && !dow.retracted) return dow;
  return model.capacity[dayType(day)];
}

function displacementModel(evidence, ledger, goals) {
  const days = evidence.filter(e => e.type === 'overload-day');
  const out = {};
  for (const g of goals) {
    const id = 'displace:' + g.id;
    const rows = days.filter(e => usable(e, ledger, id) && e.day >= (g.created ?? ''));
    if (rows.length < 3) continue;
    const starved = rows.filter(e => !(e.goalMinutes?.[g.id] > 0));
    out[g.id] = {rate: starved.length / rows.length, n: rows.length, evidence: rows.map(e => e.id), hyp: id,
      retracted: ledger.hypotheses?.[id]?.status === 'retracted'};
  }
  return out;
}

function timeOfDayModel(evidence, ledger) {
  const out = {};
  const parts = h => h < 11 ? 'sáng' : h < 14 ? 'trưa' : h < 18 ? 'chiều' : 'tối';
  for (const field of new Set(evidence.filter(e => e.type === 'completion' && e.hour !== undefined).map(e => e.field))) {
    const id = 'tod:' + field;
    const rows = evidence.filter(e => e.type === 'completion' && e.hour !== undefined && e.field === field && usable(e, ledger, id));
    if (rows.length < 8) continue;
    const counts = {};
    for (const r of rows) counts[parts(r.hour)] = (counts[parts(r.hour)] ?? 0) + 1;
    const [part, c] = Object.entries(counts).sort((a, b) => b[1] - a[1])[0];
    if (c / rows.length < 0.5) continue;
    out[field] = {part, share: c / rows.length, n: rows.length, evidence: rows.map(r => r.id), hyp: id,
      retracted: ledger.hypotheses?.[id]?.status === 'retracted'};
  }
  return out;
}

export function buildModel(evidence, ledger, goals = []) {
  const model = {
    estimate: estimateModel(evidence, ledger),
    capacity: capacityModel(evidence, ledger),
    displacement: displacementModel(evidence, ledger, goals),
    timeOfDay: timeOfDayModel(evidence, ledger),
  };
  model.variability = variabilityModel(evidence, ledger, model.capacity);
  model.hypotheses = listHypotheses(model, ledger, goals);
  return model;
}

// Danh sách giả thuyết để người chơi xem/sửa ở Tri Nhân Lục.
function listHypotheses(model, ledger, goals) {
  const hs = [];
  const status = id => ledger.hypotheses?.[id]?.status ?? 'active';
  for (const [field, f] of Object.entries(model.estimate.byField)) {
    if (f.n < 3 && status('est:' + field) === 'active') continue;
    hs.push({id: 'est:' + field, kind: 'estimate', subject: field, value: f.ratio, n: f.n,
      confidence: confidenceOf(f.n, f.spread), evidence: f.evidence, status: status('est:' + field)});
  }
  const g = model.estimate.global;
  if (g.n >= 3) hs.push({id: 'est:*', kind: 'estimate', subject: '*', value: g.ratio, n: g.n, confidence: confidenceOf(g.n),
    evidence: g.evidence, status: status('est:*')});
  for (const [type, c] of Object.entries(model.capacity)) {
    hs.push({id: c.hyp, kind: 'capacity', subject: type, dow: c.dow, group: c.group, value: c.minutes, n: c.n,
      confidence: confidenceOf(c.n + 2), evidence: c.evidence, status: status(c.hyp)});
  }
  for (const [goalId, d] of Object.entries(model.displacement)) {
    hs.push({id: d.hyp, kind: 'displacement', subject: goals.find(g => g.id === goalId)?.title ?? goalId, goalId,
      value: d.rate, n: d.n, confidence: confidenceOf(d.n + 2), evidence: d.evidence, status: status(d.hyp)});
  }
  for (const [field, t] of Object.entries(model.timeOfDay)) {
    hs.push({id: t.hyp, kind: 'time-of-day', subject: field, value: t.part, share: t.share, n: t.n,
      confidence: confidenceOf(t.n), evidence: t.evidence, status: status(t.hyp)});
  }
  for (const [id, h] of Object.entries(ledger.hypotheses ?? {})) {
    if (h.status === 'retracted' && !hs.some(x => x.id === id)) hs.push({id, kind: id.split(':')[0], subject: id.split(':')[1], n: 0,
      confidence: 'thấp', evidence: [], status: 'retracted'});
  }
  return hs;
}

// Độ dao động: sức làm thay đổi theo ngày và việc thật lệch quanh ước lượng.
// Dùng để chọn khoảng chừa (buffer) theo chính người chơi thay vì một hằng số.
export const PRIOR_VAR = {capCV: 0.1, estSD: 0.3};
function variabilityModel(evidence, ledger, capacity) {
  const capOk = e => ['cap:weekday', 'cap:weekend'].every(id => ledger.hypotheses?.[id]?.status !== 'retracted' || dayType(e.day) !== id.slice(4));
  const caps = evidence.filter(e => e.type === 'review' && e.capacity > 0 && !ledger.reviews?.[e.day]?.unusual && capOk(e));
  let capCV = PRIOR_VAR.capCV, capN = 0;
  for (const type of ['weekday', 'weekend']) {
    // Độ dao động tính quanh mức của chính thứ đó (nếu đã tách theo thứ), không quanh mức chung.
    const rows = caps.filter(e => dayType(e.day) === type);
    if (rows.length < 4) continue;
    const ref = e => capacity['dow' + weekday(e.day)]?.minutes ?? capacity[type]?.minutes ?? e.capacity;
    const rel = rows.map(e => e.capacity / ref(e) - 1);
    const sd = Math.sqrt(sum(rel, x => x ** 2) / Math.max(1, rel.length - 1));
    if (rows.length > capN) { capCV = (PRIOR_VAR.capCV * 3 + sd * rows.length) / (3 + rows.length); capN = rows.length; }
  }
  const lr = evidence.filter(e => e.type === 'actual' && e.estimate > 0 && e.actual > 0).map(e => clamp(Math.log(e.actual / e.estimate), LOG_MIN, LOG_MAX));
  let estSD = PRIOR_VAR.estSD;
  if (lr.length >= 5) {
    const m = sum(lr) / lr.length;
    estSD = (PRIOR_VAR.estSD * 3 + Math.sqrt(sum(lr, x => (x - m) ** 2) / (lr.length - 1)) * lr.length) / (3 + lr.length);
  }
  const buffer = clamp(Math.sqrt(capCV ** 2 + (estSD / 2) ** 2), 0.1, 0.3);
  return {capCV, capN, estSD, estN: lr.length, buffer};
}

export const daysSince = (day, last) => last ? diffDays(last, day) : Infinity;
