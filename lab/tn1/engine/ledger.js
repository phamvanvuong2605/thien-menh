// TRI NHÂN LỤC — sổ riêng của Thiên Cơ. Không chứa việc, mục tiêu hay nhật ký của người chơi
// (những thứ đó thuộc nền quản lý). Chỉ chứa: quyền, câu trả lời của người chơi, kế hoạch ngày
// đã chọn, phản hồi, trạng thái các giả thuyết và điều người chơi bảo đừng đề xuất nữa.
import {addDays, isDay} from './util.js';

export const LEDGER_VERSION = 1;
export const SOURCES = {
  tasks: 'Việc, thói quen và mục tiêu',
  completions: 'Lượt hoàn thành',
  hours: 'Giờ hoàn thành (M1.5)',
  focus: 'Phiên Bế quan gắn việc',
  checkins: 'Câu trả lời khi hỏi đáp và hồi chiếu',
};
// Nhật ký cá nhân không phải một nguồn có thể bật. Lõi không có đường đọc nó.

export const newLedger = () => ({
  version: LEDGER_VERSION,
  settings: {capacity: null},
  permissions: Object.fromEntries(Object.keys(SOURCES).map(k => [k, true])),
  answers: {}, reviews: {}, plans: {}, days: {}, hypotheses: {}, preferences: {protected: {}, minimal: {}, goalsInactive: {}},
  suppress: {}, decisions: [], deferCount: {}, feedback: [],
  predictions: {}, insight: {aspirations: {}, diagnoses: {}, experiments: {}},
});

export function validLedger(l) {
  return l && l.version === LEDGER_VERSION && typeof l.permissions === 'object' && Array.isArray(l.decisions) &&
    Object.keys(l.answers).every(isDay) && Object.keys(l.reviews).every(isDay) &&
    Object.keys(l.permissions).every(k => Object.hasOwn(SOURCES, k));
}

const clone = l => structuredClone(l);

export function setPermission(ledger, source, on) {
  if (!Object.hasOwn(SOURCES, source)) throw Error('Nguồn dữ liệu không tồn tại.');
  const l = clone(ledger);
  l.permissions[source] = Boolean(on);
  return l;
}

export function answer(ledger, day, patch) {
  const l = clone(ledger);
  const a = l.answers[day] ??= {};
  if (patch.capacity !== undefined) {
    const m = Number(patch.capacity);
    if (!Number.isFinite(m) || m < 30 || m > 1200) throw Error('Sức làm cần trong khoảng 0,5–20 giờ.');
    a.capacity = Math.round(m);
  }
  if (patch.hard) a.hard = {...a.hard, ...patch.hard};
  if (patch.estimate) a.estimate = {...a.estimate, ...patch.estimate};
  if (patch.goal) {
    for (const [goalId, v] of Object.entries(patch.goal)) {
      if (v === 'inactive') l.preferences.goalsInactive[goalId] = day;
      else { delete l.preferences.goalsInactive[goalId]; l.suppress['ask-goal:' + goalId] = addDays(day, 14); }
    }
  }
  if (patch.capacityDeclined) a.capacityDeclined = true;
  if (patch.change) {
    // Người chơi trả lời câu hỏi "sức làm gần đây có đổi không?". Không hỏi lại cùng điểm đổi.
    a.change = {since: patch.change.since, confirmed: Boolean(patch.change.confirmed), note: String(patch.change.note ?? '').slice(0, 280)};
    l.suppress['ask-change:' + patch.change.since] = 'forever';
    if (!patch.change.confirmed) (l.hypotheses['cap:change'] ??= {}).status = 'retracted';
  }
  if (patch.fixed) {
    if (!Array.isArray(patch.fixed) || patch.fixed.length > 12 || patch.fixed.some(f => !String(f.title ?? '').trim() || !(f.minutes >= 5 && f.minutes <= 720)))
      throw Error('Lịch cố định cần tên và thời lượng 5–720 phút.');
    a.fixed = patch.fixed.map((f, i) => ({id: 'fixed-' + day + '-' + i, title: String(f.title).trim().slice(0, 60), minutes: Math.round(f.minutes)}));
  }
  return l;
}

export function setCapacity(ledger, capacity) {
  const l = clone(ledger);
  const ok = m => Number.isFinite(m) && m >= 30 && m <= 1200;
  if (capacity && !(ok(capacity.weekday) && ok(capacity.weekend))) throw Error('Giờ làm thường ngày cần trong khoảng 0,5–20 giờ.');
  l.settings.capacity = capacity ? {weekday: Math.round(capacity.weekday), weekend: Math.round(capacity.weekend)} : null;
  return l;
}

export function review(ledger, day, {capacity, fit, unusual = false}) {
  const l = clone(ledger);
  const r = l.reviews[day] ??= {};
  if (capacity != null) {
    const m = Number(capacity);
    if (!Number.isFinite(m) || m < 0 || m > 1200) throw Error('Số giờ đã làm không hợp lệ.');
    r.capacity = Math.round(m);
  }
  if (fit) r.fit = fit;
  r.unusual = Boolean(unusual);
  return l;
}

export const adviceKey = d => d.action === 'defer' ? 'defer:' + d.itemId : d.action === 'add-block' ? 'goal-block:' + d.goalId :
  ['minimal', 'skip'].includes(d.action) ? 'minimal:' + d.itemId : d.action === 'negotiate' ? 'strategy:negotiate' : null;

// Phản hồi của người chơi — nguồn học quan trọng nhất. Mỗi lý do có tác dụng cụ thể, kiểm thử được.
export function feedback(ledger, day, {target, reason, note = ''}) {
  const l = clone(ledger);
  l.feedback.push({day, target, reason, note: String(note).slice(0, 280)});
  if (target.type === 'hypothesis') {
    const h = l.hypotheses[target.id] ??= {};
    if (reason === 'agree') h.status = 'endorsed';
    else if (reason === 'wrong') h.status = 'retracted';
    else if (reason === 'changed') { h.status = 'active'; h.since = day; }
    else if (reason === 'reopen') { h.status = 'active'; }
    else if (reason === 'forget') { h.status = 'active'; h.since = addDays(day, 1); }
    if (note) h.note = String(note).slice(0, 280);
    return l;
  }
  if (target.type === 'day') {
    if (reason === 'unusual') (l.reviews[day] ??= {}).unusual = true;
    return l;
  }
  const key = target.key;
  if (!key) throw Error('Phản hồi thiếu đối tượng.');
  if (reason === 'dont-suggest') l.suppress[key] = target.forever ? 'forever' : addDays(day, 14);
  if (reason === 'priority') {
    if (key.startsWith('minimal:')) l.preferences.protected[key.slice(8)] = true;
    if (key.startsWith('defer:')) l.suppress[key] = 'forever';
    if (key.startsWith('goal-block:')) l.suppress[key] = addDays(day, 14);
  }
  if (reason === 'goal-changed' && key.startsWith('goal-block:')) l.preferences.goalsInactive[key.slice(11)] = day;
  if (reason === 'minimal-size' && key.startsWith('minimal:') && Number(target.minutes) > 0)
    l.preferences.minimal[key.slice(8)] = Math.round(Number(target.minutes));
  return l;
}

// Tri Nhân Đồ: câu trả lời về khát vọng, luận giải mục tiêu, và thử nghiệm khai lộ. Mọi thứ do người chơi quyết.
export function answerInsight(ledger, day, patch) {
  const l = clone(ledger);
  l.insight ??= {aspirations: {}, diagnoses: {}, experiments: {}};
  if (patch.aspiration) {
    if (patch.aspiration.declined) l.suppress['ask-aspiration'] = addDays(day, 30);
    for (const f of patch.aspiration.fields ?? []) l.insight.aspirations[String(f).slice(0, 40)] = {confirmed: true, day};
    for (const f of patch.aspiration.remove ?? []) delete l.insight.aspirations[f];
    l.suppress['ask-aspiration'] ??= addDays(day, 30);
  }
  if (patch.diagnosis) {
    const {goalId, want, blocked, reject, accept} = patch.diagnosis;
    const d = l.insight.diagnoses[goalId] ??= {answers: {}, rejected: []};
    if (want) d.answers.want = want === 'yes' ? 'yes' : 'no';
    if (blocked) d.answers.blocked = blocked === 'yes' ? 'yes' : 'no';
    if (reject && !d.rejected.includes(reject)) d.rejected.push(reject);
    if (accept) d.accepted = {cause: accept, day};
  }
  if (patch.experiment) {
    const {id, state} = patch.experiment;
    if (!['running', 'stopped', 'declined'].includes(state)) throw Error('Trạng thái thử nghiệm không hợp lệ.');
    const e = l.insight.experiments[id] ??= {};
    e.state = state;
    if (state === 'running') e.start = day;
    if (state !== 'running') e.end = day;
  }
  return l;
}

export function unprotect(ledger, kind, id) {
  const l = clone(ledger);
  if (kind === 'protected') delete l.preferences.protected[id];
  if (kind === 'suppress') delete l.suppress[id];
  if (kind === 'goal') delete l.preferences.goalsInactive[id];
  if (kind === 'minimal') delete l.preferences.minimal[id];
  return l;
}

export const exportLedger = l => JSON.stringify(l, null, 2);
export function importLedger(raw) {
  const l = JSON.parse(raw);
  if (!validLedger(l)) throw Error('Tệp Tri Nhân Lục không hợp lệ.');
  return l;
}
