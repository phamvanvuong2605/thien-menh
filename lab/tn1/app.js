// Giao diện nguyên mẫu TN1. Toàn bộ trạng thái nằm trong bộ nhớ và một khóa lab riêng
// ('thien-menh.tn1-lab'); không đọc/ghi khóa bản lưu thật 'thien-menh.save'.
import {build16h, buildNewcomer, buildReturn, buildTraces, focusGrant} from './sim/fixture-16h.js';
import {observe, thienMenhPort} from './engine/adapter-thienmenh.js';
import {read} from './engine/situation.js';
import {compile, applyBatch, undoBatch} from './engine/commands.js';
import {adviceKey, answer, answerInsight, exportLedger, feedback, newLedger, review, setPermission, SOURCES, unprotect} from './engine/ledger.js';
import {scoreExperiment} from './engine/insight.js';
import {capacityPlan, currentList} from './engine/baselines.js';
import {causeText, confidenceText, decisionText, diagnosisText, experimentText, groundText, headline, hypothesisText, insightText, LAYER, optionSummary, optionTitle, questionText, term, unknownText} from './engine/voice.js';
import {addDays, fmtDay, hours, sum} from './engine/util.js';
import {apply as hostApply} from '../../game/engine.js';
import {current, dayDate, today as todayKey} from '../../game/tasks.js';
import {decode} from '../../game/storage.js';

const LAB_KEY = 'thien-menh.tn1-lab';
// Bản sao dữ liệu của chính người chơi và Tri Nhân Lục của nó giữ riêng, để đổi sang tình huống mẫu
// hay nạp lại bản sao mới mỗi ngày không xóa mất những gì Thiên Cơ đã học. Chỉ nằm trong trình duyệt này.
const MINE_KEY = 'thien-menh.tn1-lab.mine';
const loadMine = () => { try { const m = JSON.parse(localStorage.getItem(MINE_KEY)); return m?.state && m.ledger?.version === 1 ? m : null; } catch { return null; } };
const BUILDERS = {'16h': build16h, traces: buildTraces, newcomer: buildNewcomer, return: buildReturn};
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'})[c]);
const $ = sel => document.querySelector(sel);

let S;
function fresh(scenario, reg = 'menh') {
  const f = BUILDERS[scenario]();
  return {scenario, reg, engine: 'tn2', holder: f.holder, ledger: f.ledger, day: f.day, selected: null, edits: {}, learned: null, showCompare: false, reviewOpen: false};
}
function save() {
  try {
    localStorage.setItem(LAB_KEY, JSON.stringify({scenario: S.scenario, reg: S.reg, engine: S.engine, state: S.holder.state, ledger: S.ledger, day: S.day}));
    if (S.scenario === 'mine') localStorage.setItem(MINE_KEY, JSON.stringify({state: S.holder.state, ledger: S.ledger}));
  } catch {}
}
function load() {
  try {
    const raw = JSON.parse(localStorage.getItem(LAB_KEY));
    // Với dữ liệu của tôi, "hôm nay" là ngày thật trên máy: mở lại trang hôm sau là sang ngày mới.
    if (raw?.state && raw.ledger?.version === 1) return {...fresh(raw.scenario === 'mine' ? '16h' : raw.scenario ?? '16h', raw.reg), scenario: raw.scenario ?? '16h',
      holder: {state: raw.state}, ledger: {...newLedger(), ...raw.ledger}, day: raw.scenario === 'mine' ? todayKey() : raw.day, engine: raw.engine ?? 'tn2'};
  } catch {}
  return fresh('traces');
}
function toast(msg) {
  const t = $('#toast');
  t.textContent = msg; t.hidden = false;
  clearTimeout(toast.timer); toast.timer = setTimeout(() => { t.hidden = true; }, 3800);
}

// ---------- tính ----------
function compute() {
  const obs = observe(S.holder.state, S.ledger, S.day);
  const r = read(obs, S.ledger, {tn2: S.engine !== 'tn1'});
  return {obs, r};
}
function evidenceIndex(obs) {
  const tasks = new Map(S.holder.state.tasks.map(t => [t.id, t]));
  const idx = new Map();
  for (const e of obs.evidence) {
    const t = tasks.get(e.taskId);
    if (e.type === 'actual') idx.set(e.id, `${fmtDay(e.day)} · "${t?.title ?? e.taskId}" ước ${hours(e.estimate)}, Bế quan thật ${hours(e.actual)}`);
    if (e.type === 'review') idx.set(e.id, `${fmtDay(e.day)} · tự nhìn lại: làm được ${hours(e.capacity)}`);
    if (e.type === 'completion') idx.set(e.id, `${fmtDay(e.day)} · xong "${t?.title ?? e.taskId}"${e.hour !== undefined ? ' lúc ' + e.hour + 'h' : ''}`);
    if (e.type === 'focus') idx.set(e.id, `${fmtDay(e.day)} · Bế quan ${hours(e.minutes)} cho "${t?.title ?? e.taskId}" (chưa xong)`);
    if (e.type === 'plan-outcome') idx.set(e.id, `${fmtDay(e.day)} · kế hoạch ${e.planned} việc, còn ${e.unfinished} chưa xong`);
    if (e.type === 'plan-outcome') idx.set('trace:' + e.day, `${fmtDay(e.day)} · ngày làm tới khi dừng mà vẫn còn việc: một lần đo sức làm`);
    if (e.type === 'overload-day') idx.set(e.id, `${fmtDay(e.day)} · ngày quá tải; mục tiêu nhận ${Object.values(e.goalMinutes).reduce((a, b) => a + b, 0)} phút`);
  }
  for (const i of obs.items) idx.set('item:' + i.id, `Hôm nay · ${i.title}${i.estimate ? ' · ước ' + hours(i.estimate) : ''}${i.due ? ' · hạn ' + fmtDay(i.due) : ''}`);
  for (const g of obs.goals) idx.set('goal:' + g.id, `Mục tiêu · ${g.title}${g.lastWorkedDay ? ' · lần cuối ' + fmtDay(g.lastWorkedDay) : ''}`);
  return idx;
}
const FIELDS = ['Công việc', 'Học tập', 'Sức khỏe', 'Tài chính', 'Quan hệ xã hội', 'Tinh thần'];
const SOURCE_LABEL = {tasks: 'việc', completions: 'hoàn thành', hours: 'giờ', focus: 'Bế quan', checkins: 'tự nhìn lại', setting: 'cài đặt', thienco: 'sổ Thiên Cơ'};

// Sửa phương án (người chơi được chỉnh trước khi áp dụng).
function editedOption(r, option) {
  if (!option) return null;
  const decisions = option.decisions.map(d => {
    const e = S.edits[d.itemId];
    const item = r.items.find(i => i.id === d.itemId);
    if (d.action === 'release') return e === 'release-yes' ? {...d, consent: true} : e === 'release-no' ? {...d, consent: false} : d;
    // Người chơi không đồng ý bớt một việc: việc đó trở lại kế hoạch ở kích thước đầy đủ.
    const rel = option.decisions.find(x => x.action === 'release' && x.itemId === d.itemId);
    if (rel && S.edits[d.itemId] === 'release-no' && rel.release === 'shrink') return {...d, minutes: item?.adj ?? d.minutes, edited: true};
    if (!e || e === d.action || e.startsWith('release')) return d;
    if (e === 'keep') return {...d, action: 'keep', minutes: item?.adj ?? d.full ?? d.minutes, toDay: undefined, edited: true};
    if (e === 'defer') return {...d, action: 'defer', minutes: 0, toDay: addDays(S.day, 1), edited: true};
    if (e === 'skip') return {...d, action: 'skip', minutes: 0, edited: true};
    return d;
  });
  for (const rel of decisions.filter(d => d.action === 'release' && d.consent === false && d.release !== 'shrink')) {
    const item = r.items.find(i => i.id === rel.itemId);
    if (!item) continue;
    decisions.push(item.due && item.due <= addDays(S.day, 1) ? {itemId: item.id, title: item.title, kind: item.kind, action: 'keep', minutes: item.adj, edited: true}
      : {itemId: item.id, title: item.title, kind: item.kind, action: 'defer', minutes: 0, toDay: addDays(S.day, 1), edited: true});
  }
  const used = sum(decisions, d => d.minutes ?? 0);
  return {...option, id: option.id + (Object.keys(S.edits).length ? '-sua' : ''), decisions, used, fits: used <= r.capacity.minutes,
    overtime: Math.max(0, used - r.capacity.minutes), edited: decisions.some(d => d.edited)};
}

// ---------- vẽ ----------
function bar(used, cap, parts = []) {
  const max = Math.max(used, cap) * 1.05 || 1;
  return `<div class="bar" role="img" aria-label="Tải ${hours(used)} trên sức làm ${hours(cap)}">` +
    parts.map(p => `<span class="seg ${p.cls}" style="width:${(p.m / max * 100).toFixed(2)}%" title="${esc(p.label)}: ${hours(p.m)}"></span>`).join('') +
    `<i class="capline" style="left:${(cap / max * 100).toFixed(2)}%"></i></div>`;
}
function loadParts(r) {
  const by = k => sum(r.items.filter(k), i => i.estimate ?? 45);
  const parts = [
    {cls: 'fixed', label: 'Lịch cố định', m: by(i => i.kind === 'fixed')},
    {cls: 'due', label: 'Đến hạn hôm nay', m: by(i => i.kind !== 'fixed' && i.due && i.due <= S.day)},
    {cls: 'flex', label: 'Việc khác', m: by(i => ['flex', 'deadline'].includes(i.kind) && !(i.due && i.due <= S.day))},
    {cls: 'habit', label: 'Thói quen', m: by(i => i.kind === 'habit')},
    {cls: 'goal', label: 'Bước mục tiêu', m: by(i => i.kind === 'goal-step')},
    {cls: 'bias', label: 'Phần thêm theo nhịp thật', m: Math.max(0, r.load - sum(r.items, i => i.estimate ?? 45))},
  ];
  return parts.filter(p => p.m > 0);
}
function legend(parts) {
  return '<ul class="legend">' + parts.map(p => `<li><span class="sw ${p.cls}"></span>${esc(p.label)} ${hours(p.m)}</li>`).join('') + '</ul>';
}

function viewSituation(r, obs) {
  const reg = S.reg, idx = evidenceIndex(obs);
  const parts = loadParts(r);
  const order = ['horizon', 'insufficient', 'load', 'impossible', 'due', 'capacity-change', 'trace-capacity', 'report-bias', 'bias', 'goal-starved', 'overcommit', 'overdue', 'returning', 'self-record', 'capacity-drift', 'fixed', 'chronic', 'bias-global', 'bias-prior', 'buffer'];
  const sorted = [...r.judgment.grounds].sort((a, b) => order.indexOf(a.key) - order.indexOf(b.key));
  const groundsHtml = sorted.map((g, i) => {
    const ev = g.evidence.map(id => idx.get(id)).filter(Boolean);
    const hyp = g.hyp ? r.model.hypotheses.find(h => h.id === g.hyp) : null;
    return `<li class="ground"><p>${esc(groundText(g, reg))}</p><div class="meta">` +
      (g.sources ?? []).map(s => `<span class="chip">${esc(SOURCE_LABEL[s] ?? s)}</span>`).join('') +
      (hyp ? ` <span class="chip conf">${term(reg, 'confidence')}: ${confidenceText(hyp.confidence)}</span>` : '') +
      (hyp ? ` <button type="button" class="link" data-act="hyp-wrong" data-id="${esc(hyp.id)}">Nhận định này sai</button>` : '') +
      `</div>` + (ev.length ? `<details><summary>Xem ${ev.length} bằng chứng</summary><ul class="ev">${ev.slice(0, 14).map(t => `<li>${esc(t)}</li>`).join('')}${ev.length > 14 ? `<li>… và ${ev.length - 14} mục nữa</li>` : ''}</ul></details>` : '') + '</li>';
  });
  const unknowns = r.judgment.unknowns.map(u => `<li>${esc(unknownText(u, reg))}</li>`).join('');
  const fixed = S.ledger.answers?.[S.day]?.fixed ?? [];
  return `<section class="card situation">
    <h2>${term(reg, 'situation')} · ${fmtDay(S.day)}</h2>
    <p class="headline">${esc(headline(r, reg))}</p>
    ${r.capacity.minutes ? bar(r.load, r.capacity.minutes, parts) + legend(parts) : ''}
    <p class="conf-line">${term(reg, 'confidence')} chung: <b>${confidenceText(r.judgment.confidence)}</b>${r.capacity.basis === 'learned' ? ` · sức làm học từ ${r.capacity.n} lần nhìn lại` : r.capacity.basis === 'trace' ? ` · sức làm đo từ ${r.capacity.n} ngày dấu vết` : r.capacity.basis === 'stated' ? ' · sức làm theo cài đặt' : ''}${r.meta?.p != null ? ` · khả năng phương án đề xuất xong trọn: <b>${Math.round(r.meta.p * 100)}%</b>` : ''}</p>
    ${r.meta?.regime.id === 'over-horizon' ? `<p class="regime">Sắp lại lịch không còn đủ cho bảy ngày tới. Thiên Cơ chuyển sang đề xuất bớt hoặc đổi cam kết; ${term(reg, 'you')} quyết từng việc.</p>` : ''}
    ${viewQuestions(r)}
    <h3>${term(reg, 'grounds')}</h3><ul class="grounds">${groundsHtml.slice(0, 5).join('')}</ul>
    ${groundsHtml.length > 5 ? `<details class="more"><summary>Thêm ${groundsHtml.length - 5} căn cứ</summary><ul class="grounds">${groundsHtml.slice(5).join('')}</ul></details>` : ''}
    ${unknowns ? `<h3>${term(reg, 'unknowns')}</h3><ul class="unknowns">${unknowns}</ul>` : ''}
    <details class="fixed-edit"><summary>Lịch cố định hôm nay (${fixed.length})</summary>
      <ul>${fixed.map(f => `<li>${esc(f.title)} · ${hours(f.minutes)}</li>`).join('')}</ul>
      <form data-form="fixed" class="row"><input name="title" placeholder="Ví dụ: Họp nhóm" maxlength="60" required>
        <input name="minutes" type="number" min="5" max="720" step="5" placeholder="phút" required><button>Thêm</button></form>
      <p class="note">Bản đầu tự giữ lịch cố định trong ngày. Khi Chấp Mệnh có lịch, Thiên Cơ sẽ đọc từ đó thay vì hỏi.</p>
    </details>
  </section>`;
}

function viewQuestions(r) {
  if (!r.questions.length) return '';
  const reg = S.reg;
  return `<div class="questions"><h3>Thiên Cơ hỏi</h3>` + r.questions.map(q => {
    let input = '';
    if (q.kind === 'capacity') input = `<input name="hours" type="number" min="0.5" max="20" step="0.25" placeholder="số giờ" required><button>Trả lời</button><button type="button" class="quiet" data-act="skip-cap">Bỏ qua</button>`;
    if (q.kind === 'hard') input = `<button name="hard" value="true">Hạn cứng</button><button name="hard" value="false">Lùi được</button>`;
    if (q.kind === 'goal') input = `<button name="goal" value="still">Vẫn ưu tiên</button><button name="goal" value="inactive">Tạm gác</button>`;
    if (q.kind === 'estimate') input = `<input name="minutes" type="number" min="5" max="720" step="5" placeholder="phút" required><button>Trả lời</button>`;
    if (q.kind === 'change') input = `<input name="note" maxlength="120" placeholder="Nếu muốn, ghi ngắn (không bắt buộc)"><button name="change" value="yes">Đúng, có thay đổi</button><button name="change" value="no">Không, chỉ là trùng hợp</button>`;
    if (q.kind === 'goal-want') input = `<button name="want" value="yes">Vẫn quan trọng</button><button name="want" value="no">Không còn như trước</button>`;
    if (q.kind === 'goal-block') input = `<button name="blocked" value="yes">Có, đang bị chặn</button><button name="blocked" value="no">Không</button>`;
    if (q.kind === 'aspiration') input = FIELDS.map(f => `<label class="pick"><input type="checkbox" name="asp" value="${esc(f)}"> ${esc(f)}</label>`).join('') +
      `<button>Lưu</button><button type="button" class="quiet" data-act="asp-decline">Để sau</button>`;
    return `<form class="q" data-form="answer" data-kind="${q.kind}" data-item="${esc(q.itemId ?? '')}" data-goal="${esc(q.goalId ?? '')}" data-since="${esc(q.since ?? '')}">
      <p>${esc(questionText(q, reg))}</p><div class="row">${input}</div></form>`;
  }).join('') + `<p class="note">Không trả lời vẫn có phương án; Thiên Cơ nói rõ nó đang tạm giả định điều gì.</p></div>`;
}

function viewOptions(r) {
  const reg = S.reg;
  if (!r.options.length) return `<section class="card options"><h2>${term(reg, 'options')}</h2><p>Cần biết sức làm hôm nay trước khi có phương án.</p></section>`;
  const plan = S.ledger.plans?.[S.day];
  const appliedBatch = S.ledger.decisions.find(b => b.day === S.day && !b.undone);
  if (appliedBatch && plan) return viewApplied(r, plan, appliedBatch);
  const sel = S.selected ?? r.options.find(o => o.recommended)?.id;
  return `<section class="card options"><h2>${term(reg, 'options')}</h2>` + r.options.map(o0 => {
    const open = o0.id === sel;
    const o = open ? editedOption(r, o0) : o0;
    return `<article class="option${o0.recommended ? ' rec' : ''}${open ? ' open' : ''}">
      <header><button type="button" class="opt-title" data-act="select" data-id="${esc(o0.id)}" aria-expanded="${open}">
        ${o0.recommended ? `<span class="badge">${term(reg, 'recommend')}</span>` : ''}${o0.conditional ? '<span class="badge cond">nếu hạn lùi được</span>' : ''}
        <b>${esc(optionTitle(o0, reg))}</b></button></header>
      ${bar(o.used, r.capacity.minutes, [{cls: o.fits ? 'ok' : 'over', label: 'Tải', m: o.used}])}
      <p class="sum">${esc(optionSummary(o, r.capacity.minutes, reg))}</p>
      ${open ? `<ul class="decisions">${o.decisions.map(d => decisionRow(r, d)).join('')}</ul>
        ${o.edited ? '<p class="note">Đạo hữu đã sửa phương án. Thiên Cơ giữ nguyên căn cứ, con số tải được tính lại.</p>' : ''}
        <div class="row"><button type="button" class="primary" data-act="apply" data-id="${esc(o0.id)}">Áp dụng phương án này</button>
        ${Object.keys(S.edits).length ? '<button type="button" class="quiet" data-act="clear-edits">Bỏ sửa</button>' : ''}
        ${o0.strategy !== 'keepAll' ? `<button type="button" class="link" data-act="dont" data-key="strategy:${esc(o0.strategy)}">Đừng đề xuất kiểu này nữa</button>` : ''}</div>
        <p class="note">${previewText(o)}</p>` : ''}
    </article>`;
  }).join('') + '</section>';
}

function decisionRow(r, d) {
  const item = r.items.find(i => i.id === d.itemId);
  if (d.action === 'release') {
    const v = S.edits[d.itemId] ?? '';
    return `<li class="dec release${v ? ' decided' : ''}"><span>${esc(decisionText(d, S.reg))}</span>
      <select data-act="edit" data-id="${esc(d.itemId)}" aria-label="Đồng ý bớt ${esc(d.title)}?"><option value=""${v ? '' : ' selected'}>Chọn…</option>
      <option value="release-yes"${v === 'release-yes' ? ' selected' : ''}>Đồng ý</option><option value="release-no"${v === 'release-no' ? ' selected' : ''}>Giữ lại</option></select>
      <details class="fb"><summary>Không hợp?</summary><button type="button" data-act="fb" data-key="release:${esc(d.itemId)}" data-reason="dont-suggest">Đừng đề xuất bớt việc này (14 ngày)</button></details></li>`;
  }
  const locked = !item || item.kind === 'fixed' || (item.due && item.due <= S.day) || d.action === 'add-block' || d.action === 'negotiate';
  const key = adviceKey(d);
  const choices = item?.kind === 'habit' ? [['keep', 'Giữ đủ'], [d.action === 'minimal' ? 'minimal' : '_', 'Bản ngắn'], ['skip', 'Nghỉ hôm nay']] :
    [['keep', 'Giữ'], ['defer', 'Dời']];
  const select = locked ? '' : `<select data-act="edit" data-id="${esc(d.itemId)}" aria-label="Sửa quyết định cho ${esc(d.title)}">` +
    choices.filter(c => c[0] !== '_').map(([v, l]) => `<option value="${v}"${(S.edits[d.itemId] ?? d.action) === v ? ' selected' : ''}>${l}</option>`).join('') +
    (d.action === 'defer' && !(S.edits[d.itemId]) ? '' : '') + '</select>';
  const fb = key && !locked ? `<details class="fb"><summary aria-label="Phản hồi">Không hợp?</summary>
      <button type="button" data-act="fb" data-key="${esc(key)}" data-reason="priority">Đây là ưu tiên của tôi</button>
      <button type="button" data-act="fb" data-key="${esc(key)}" data-reason="dont-suggest">Đừng đề xuất điều này (14 ngày)</button>
      ${d.goalId || item?.goalId ? `<button type="button" data-act="fb" data-key="goal-block:${esc(d.goalId ?? item.goalId)}" data-reason="goal-changed">Mục tiêu đã đổi</button>` : ''}
    </details>` : d.action === 'add-block' ? `<details class="fb"><summary>Không hợp?</summary>
      <button type="button" data-act="fb" data-key="${esc(key)}" data-reason="dont-suggest">Đừng giữ khối này (14 ngày)</button>
      <button type="button" data-act="fb" data-key="${esc(key)}" data-reason="goal-changed">Mục tiêu đã đổi</button></details>` : '';
  return `<li class="dec ${d.action}${d.edited ? ' edited' : ''}"><span>${esc(decisionText(d, S.reg))}</span>${select}${fb}</li>`;
}

function previewText(o) {
  const host = o.decisions.filter(d => d.action === 'skip' || (d.action === 'defer' && S.holder.state.tasks.find(t => t.id === d.itemId)?.period === 'once'));
  const plan = o.decisions.filter(d => ['minimal', 'add-block', 'negotiate'].includes(d.action) || (d.action === 'defer' && !host.includes(d)));
  return `Khi áp dụng: ${host.length} thay đổi vào dữ liệu Thiên Mệnh (bỏ qua hôm nay, đổi ngày bắt đầu), ${plan.length} mục chỉ ghi vào kế hoạch ngày của Thiên Cơ. Hoàn tác được.`;
}

function viewApplied(r, plan, batch) {
  const reg = S.reg;
  const steps = batch.steps.map(s => `<li>${s.planOnly ? 'Kế hoạch' : 'Dữ liệu'} · ${esc(OPS[s.cmd.op] ?? s.cmd.op)} ${esc(S.holder.state.tasks.find(t => t.id === s.cmd.taskId)?.title ?? s.cmd.goalId ?? '')}${s.cmd.toDay ? ' → ' + fmtDay(s.cmd.toDay) : ''}${s.why === 'needs-plannedDay' ? ' (nền cần trường ngày dự định)' : ''}</li>`).join('');
  const keep = plan.decisions.filter(d => ['keep', 'minimal', 'add-block'].includes(d.action));
  return `<section class="card options applied"><h2>Kế hoạch hôm nay đã chọn</h2>
    <ol class="plan">${keep.map(d => `<li>${esc(decisionText(d, reg))}</li>`).join('')}</ol>
    <p class="note">Nếu xong sớm: làm tiếp việc đã dời gần nhất. Nếu hết sức: phần cuối danh sách là phần được phép rơi.</p>
    <details><summary>Đã thay đổi gì (${batch.steps.length})</summary><ul>${steps}</ul></details>
    <div class="row"><button type="button" data-act="undo" data-id="${esc(batch.batchId)}">Hoàn tác</button>
    <button type="button" class="primary" data-act="review-open">${term(reg, 'review')} cuối ngày</button></div>
    ${S.reviewOpen ? viewReview(plan) : ''}
  </section>`;
}

function viewReview(plan) {
  const reg = S.reg;
  const rows = plan.decisions.filter(d => ['keep', 'minimal'].includes(d.action) && S.holder.state.tasks.some(t => t.id === d.itemId));
  return `<form class="review" data-form="review"><h3>${term(reg, 'review')}</h3>
    <p class="note">Đánh dấu việc đã xong. Nếu muốn, ghi số phút thật (giả lập một phiên Bế quan gắn việc). Không bắt buộc.</p>
    <ul>${rows.map(d => `<li><label><input type="checkbox" name="done" value="${esc(d.itemId)}"> ${esc(d.title)}</label>
      <input type="number" name="m:${esc(d.itemId)}" min="1" max="600" placeholder="phút thật" aria-label="Phút thật cho ${esc(d.title)}"></li>`).join('')}</ul>
    ${plan.decisions.filter(d => d.action === 'negotiate').map(d => `<label class="row"><input type="checkbox" name="negotiated" value="${esc(d.itemId)}|${esc(d.toDay)}"> Đã xin lùi được "${esc(d.title)}" tới ${fmtDay(d.toDay)} (cập nhật hạn trong Thiên Mệnh)</label>`).join('')}
    <div class="row"><label>Hôm nay làm được khoảng <input name="hours" type="number" min="0" max="20" step="0.25"> giờ</label></div>
    <div class="row"><label>Kế hoạch <select name="fit"><option value="">—</option><option value="vừa">vừa sức</option><option value="quá nhiều">quá nhiều</option><option value="quá ít">quá ít</option></select></label>
      <label><input type="checkbox" name="unusual"> Hôm nay là ngày bất thường (đừng học từ nó)</label></div>
    <button class="primary">Kết thúc ngày, sang ${fmtDay(addDays(S.day, 1))}</button>
  </form>`;
}

function viewLedger(r) {
  const reg = S.reg;
  const hs = r.model.hypotheses;
  const p = S.ledger.preferences;
  const prefs = [
    ...Object.keys(p.protected).map(id => ['protected', id, 'Luôn giữ: ' + (S.holder.state.tasks.find(t => t.id === id)?.title ?? id)]),
    ...Object.entries(S.ledger.suppress).map(([k, v]) => ['suppress', k, 'Không đề xuất: ' + k.replace(/:(.+)$/, (m, id) => ' · ' + (S.holder.state.tasks.find(t => t.id === id)?.title ?? id)) + (v === 'forever' ? '' : ' (tới ' + fmtDay(v) + ')')]),
    ...Object.keys(p.goalsInactive).map(id => ['goal', id, 'Tạm gác mục tiêu: ' + (S.holder.state.tasks.find(t => t.id === id)?.title ?? id)]),
  ];
  return `<section class="card ledger"><h2>${term(reg, 'ledger')}</h2>
    <p class="note">Mọi điều Thiên Cơ cho là hiểu về ${term(reg, 'you')}. Đây là giả thuyết về cách làm việc, không phải nhận xét về con người. Sửa, bác hay xóa đều không bị phạt.</p>
    ${S.learned ? `<div class="learned"><h3>Vừa học được</h3><ul>${S.learned.map(t => `<li>${esc(t)}</li>`).join('')}</ul></div>` : ''}
    <ul class="hyps">${hs.length ? hs.map(h => `<li class="hyp ${h.status}"><p>${esc(hypothesisText(h, reg))}</p>
      <div class="meta"><span class="chip conf">${term(reg, 'confidence')}: ${confidenceText(h.confidence)}</span><span class="chip">${h.n} lần đo</span>
      <span class="chip st">${({active: 'đang dùng', endorsed: 'đã xác nhận', retracted: 'đã rút', contested: 'đang xét'})[h.status] ?? h.status}</span></div>
      <div class="row small">${h.status === 'retracted' ? `<button type="button" data-act="hyp" data-reason="reopen" data-id="${esc(h.id)}">Dùng lại</button>` :
        `<button type="button" data-act="hyp" data-reason="agree" data-id="${esc(h.id)}">Đúng</button>
        <button type="button" data-act="hyp" data-reason="wrong" data-id="${esc(h.id)}">Sai</button>
        <button type="button" data-act="hyp" data-reason="changed" data-id="${esc(h.id)}">Tôi đã thay đổi</button>
        <button type="button" data-act="hyp" data-reason="forget" data-id="${esc(h.id)}">Quên dữ liệu cũ</button>`}</div></li>`).join('') : '<li>Chưa có nhận định riêng nào. Thiên Cơ đang dùng giả định chung và sẽ nói rõ khi dùng.</li>'}</ul>
    ${prefs.length ? `<h3>Điều ${term(reg, 'you')} đã dặn</h3><ul class="prefs">${prefs.map(([k, id, t]) => `<li>${esc(t)} <button type="button" class="link" data-act="unpref" data-kind="${k}" data-id="${esc(id)}">bỏ</button></li>`).join('')}</ul>` : ''}
    <h3>Quyền dữ liệu</h3><ul class="perms">${Object.entries(SOURCES).map(([k, label]) => `<li><label><input type="checkbox" data-act="perm" data-id="${k}"${S.ledger.permissions[k] ? ' checked' : ''}> ${esc(label)}</label></li>`).join('')}
      <li class="never">Nhật ký cá nhân: không bao giờ được đọc (không có công tắc).</li></ul>
    <div class="row small"><button type="button" data-act="export">Xuất Tri Nhân Lục</button><button type="button" class="quiet" data-act="wipe">Xóa toàn bộ hiểu biết</button></div>
  </section>`;
}

const yt = (text, reg) => reg === 'doi' ? text : String(text).replace(/(^|[\s(])bạn(?=[\s,.;:)]|$)/g, (m, a) => a + term(reg, 'you'));
const OPS = {release: 'bớt cam kết', minimal: 'làm bản tối thiểu', defer: 'dời', skip: 'bỏ qua hôm nay', 'add-block': 'giữ khối', negotiate: 'xin lùi hạn', keep: 'giữ'};

function viewInsight(r) {
  const reg = S.reg, ins = r.insight;
  if (!ins) return S.engine === 'tn1' ? '' : `<section class="card insight"><h2>Tri Nhân Đồ</h2><p class="note">Cần quyền "Lượt hoàn thành" để Thiên Cơ hình thành hiểu biết nhiều tầng.</p></section>`;
  const byLayer = l => ins.hypotheses.filter(h => h.layer === l);
  const hypRow = h => `<li class="hyp ${h.status}"><p>${esc(insightText(h, reg))}</p><div class="meta"><span class="chip conf">${term(reg, 'confidence')}: ${confidenceText(h.confidence)}</span>
    ${h.n ? `<span class="chip">${h.n} lần quan sát</span>` : ''}</div>
    ${h.prediction ? `<p class="pred">Dự đoán để tự kiểm: ${esc(yt(h.prediction.text, reg))}</p>` : ''}
    ${h.layer !== 'aspiration' && h.status !== 'question' ? `<div class="row small"><button type="button" data-act="hyp" data-reason="agree" data-id="${esc(h.id)}">Đúng</button>
      <button type="button" data-act="hyp" data-reason="wrong" data-id="${esc(h.id)}">Sai</button><button type="button" data-act="hyp" data-reason="changed" data-id="${esc(h.id)}">Tôi đã thay đổi</button></div>` : ''}
    ${h.key === 'possible' ? `<div class="row small"><button type="button" data-act="asp-add" data-id="${esc(h.value)}">Đúng, tôi muốn phát triển điều này</button></div>` : ''}
    ${h.key === 'stated' ? `<div class="row small"><button type="button" data-act="asp-remove" data-id="${esc(h.value)}">Bỏ khỏi điều tôi muốn</button></div>` : ''}</li>`;
  const sec = (l, list, empty) => `<h3>${LAYER[l][reg]}</h3>` + (list.length ? `<ul class="hyps">${list.map(hypRow).join('')}</ul>` : `<p class="note">${empty}</p>`);
  const diag = ins.diagnoses.map(d => {
    const t = diagnosisText(d, reg);
    return `<li class="diag"><p><b>${esc(d.title)}</b>: ${esc(t.verdict)}</p><p class="note">${esc(t.facts)}</p>
      <details><summary>Các nguyên nhân đang cân</summary><ul>${t.lines.map(x => `<li>${esc(x)}</li>`).join('')}</ul></details>
      ${t.treatment ? `<p>Đề xuất: ${esc(yt(t.treatment, reg))}</p>` : ''}
      <div class="row small">${d.settled ? `<button type="button" data-act="diag-accept" data-goal="${esc(d.goalId)}" data-cause="${esc(d.top)}">Đúng là vậy</button>
        <button type="button" data-act="diag-reject" data-goal="${esc(d.goalId)}" data-cause="${esc(d.top)}">Không phải ${esc(causeText(d.top))}</button>` : '<span class="note">Thiên Cơ đang hỏi thêm ở phần câu hỏi.</span>'}</div></li>`;
  }).join('');
  const exps = ins.experiments.map(e => {
    const st = S.ledger.insight?.experiments?.[e.id];
    const sc = st?.state === 'running' ? scoreExperiment(e, compute().obs.evidence, st.start, S.day) : null;
    return `<li class="exp"><p>${esc(yt(experimentText(e, reg), reg))}</p>
      ${sc ? `<p class="note">Đang thử từ ${fmtDay(st.start)}: ${sc.sessions} buổi (dự kiến tới nay ${sc.expected}).${sc.held != null ? (sc.held ? ' Dự đoán đúng.' : ' Dự đoán sai: giả thuyết gốc cần xem lại.') : ''}</p>` : ''}
      <div class="row small">${st?.state === 'running' ? `<button type="button" data-act="exp" data-id="${esc(e.id)}" data-state="stopped">Dừng thử</button>`
        : `<button type="button" data-act="exp" data-id="${esc(e.id)}" data-state="running">Bắt đầu thử</button><button type="button" class="quiet" data-act="exp" data-id="${esc(e.id)}" data-state="declined">Không phải lúc này</button>`}</div></li>`;
  }).join('');
  return `<section class="card insight"><h2>${reg === 'menh' ? 'Tri Nhân Đồ' : 'Hiểu biết nhiều tầng'}</h2>
    <p class="note">Mỗi điều dưới đây là giả thuyết có căn cứ và có dự đoán để tự kiểm, không phải phán xét. Thiên Cơ không suy diễn cảm xúc, động cơ hay sức khỏe; khát vọng chỉ do ${term(reg, 'you')} xác nhận.</p>
    ${sec('circumstance', byLayer('circumstance'), 'Chưa đủ ngày để nói về nhịp gần đây.')}
    ${sec('tendency', byLayer('tendency'), 'Chưa thấy thiên hướng nào đủ rõ. Thiên hướng cần những lần ' + term(reg, 'you') + ' được tự chọn.')}
    ${sec('aspiration', byLayer('aspiration'), 'Chưa có. Thiên Cơ sẽ hỏi một lần khi đủ dữ liệu; ' + term(reg, 'you') + ' có thể bỏ qua.')}
    <h3>${LAYER.diagnosis[reg]}</h3>${diag ? `<ul class="hyps">${diag}</ul>` : '<p class="note">Không có mục tiêu nào đình trệ.</p>'}
    <h3>${LAYER.growth[reg]}</h3>${exps ? `<ul class="hyps">${exps}</ul>` : '<p class="note">Chưa có thử nghiệm nào được đề xuất.</p>'}
  </section>`;
}

function viewCompare(r, obs) {
  const a = currentList(obs), b = capacityPlan(obs);
  const trueLoad = items => sum(items, i => r.items.find(x => x.id === i.id)?.adj ?? i.estimate ?? 0);
  return `<section class="card compare"><details${S.showCompare ? ' open' : ''} data-act="cmp"><summary>Đối chứng: cùng ngày này, cách khác sẽ ra sao?</summary>
    <div class="cols"><div><h3>Thiên Mệnh hiện hành</h3><p class="note">Danh sách theo ưu tiên rồi hạn, mỗi dòng ghi "phút dự kiến". Không cộng tổng, không biết sức làm, không đề xuất.</p>
      <ol>${a.items.map(i => `<li>${esc(i.title)}${i.estimate ? ' · ' + i.estimate + ' phút dự kiến' : ''}</li>`).join('')}</ol></div>
    <div><h3>Lập kế hoạch theo sức chứa (phổ thông)</h3>${b ? `<p class="note">Cộng ước lượng thô ${hours(b.used)} so với giờ làm tự khai ${hours(b.cap)}; dời phần ưu tiên thấp sang mai.</p>
      <ol>${b.keep.map(i => `<li>${esc(i.title)}</li>`).join('')}</ol><p>Dời: ${b.cut.map(i => esc(i.title)).join(', ') || 'không'}</p>
      <p class="warn">Theo nhịp thật đã học, kế hoạch này thực ra cần khoảng ${hours(trueLoad(b.keep))}${r.capacity.minutes ? ' trên ' + hours(r.capacity.minutes) + ' sức làm' : ''}.</p>` : '<p>Chưa đặt giờ làm.</p>'}</div></div>
  </details></section>`;
}

function render() {
  document.documentElement.dataset.reg = S.reg;
  for (const b of document.querySelectorAll('[data-reg]')) if (b.tagName === 'BUTTON') b.setAttribute('aria-pressed', String(b.dataset.reg === S.reg));
  for (const b of document.querySelectorAll('button[data-engine]')) b.setAttribute('aria-pressed', String(b.dataset.engine === S.engine));
  $('#scenario').value = S.scenario;
  if (S.scenario === 'mine') $('#scenario').querySelector('[value=mine]').disabled = false;
  let html;
  try {
    const {obs, r} = compute();
    S.last = r;
    html = `<div class="grid"><div class="col">${viewSituation(r, obs)}${viewCompare(r, obs)}</div><div class="col">${viewOptions(r)}</div><div class="col">${viewInsight(r)}${viewLedger(r)}</div></div>`;
  } catch (error) {
    html = `<section class="card"><h2>Lỗi</h2><p>${esc(error.message)}</p></section>`;
    console.error(error);
  }
  $('#app').innerHTML = html;
  save();
}

// ---------- hành động ----------
function port() { return thienMenhPort(S.holder, () => new Date(S.day + 'T09:00:00')); }
function snapshotHyps() { return new Map((S.last?.model.hypotheses ?? []).map(h => [h.id, h])); }

function act(name, el) {
  const r = S.last;
  switch (name) {
    case 'select': S.selected = el.dataset.id; S.edits = {}; break;
    case 'clear-edits': S.edits = {}; break;
    case 'apply': {
      const o0 = r.options.find(o => o.id === el.dataset.id);
      const o = editedOption(r, o0);
      if (o.decisions.some(d => d.action === 'release' && d.consent == null)) { toast('Hãy chọn Đồng ý hoặc Giữ lại cho từng đề xuất bớt cam kết trước khi áp dụng.'); return; }
      o.decisions = o.decisions.filter(d => d.action !== 'release' || d.consent);
      try {
        const res = applyBatch(port(), S.ledger, compile(S.day, o), o.decisions, r);
        S.ledger = res.ledger; S.edits = {}; S.reviewOpen = false;
        toast('Đã áp dụng. Có thể hoàn tác bất cứ lúc nào trong ngày.');
      } catch (e) { toast(e.message); }
      break;
    }
    case 'undo': S.ledger = undoBatch(port(), S.ledger, el.dataset.id).ledger; toast('Đã hoàn tác, dữ liệu trở lại như trước.'); break;
    case 'review-open': S.reviewOpen = true; break;
    case 'dont': S.ledger = feedback(S.ledger, S.day, {target: {type: 'decision', key: el.dataset.key}, reason: 'dont-suggest'}); toast('Sẽ không đề xuất kiểu này trong 14 ngày.'); break;
    case 'fb': S.ledger = feedback(S.ledger, S.day, {target: {type: 'decision', key: el.dataset.key}, reason: el.dataset.reason}); S.edits = {};
      toast(({priority: 'Đã ghi: đây là ưu tiên của đạo hữu.', 'dont-suggest': 'Sẽ không đề xuất điều này trong 14 ngày.', 'goal-changed': 'Đã ghi: mục tiêu đã đổi, thôi bảo vệ nó.'})[el.dataset.reason]); break;
    case 'hyp': case 'hyp-wrong':
      S.ledger = feedback(S.ledger, S.day, {target: {type: 'hypothesis', id: el.dataset.id}, reason: el.dataset.reason ?? 'wrong'});
      toast('Đã cập nhật. Các căn cứ và phương án đã tính lại.'); break;
    case 'unpref': S.ledger = unprotect(S.ledger, el.dataset.kind, el.dataset.id); break;
    case 'perm': S.ledger = setPermission(S.ledger, el.dataset.id, el.checked); toast(el.checked ? 'Đã cho phép nguồn này.' : 'Đã rút quyền: nguồn này không còn được dùng làm căn cứ.'); break;
    case 'skip-cap': S.ledger = answer(S.ledger, S.day, {capacityDeclined: true}); break;
    case 'asp-decline': S.ledger = answerInsight(S.ledger, S.day, {aspiration: {declined: true}}); toast('Thiên Cơ sẽ không hỏi lại trong 30 ngày.'); break;
    case 'asp-add': S.ledger = answerInsight(S.ledger, S.day, {aspiration: {fields: [el.dataset.id]}}); toast('Đã ghi điều đạo hữu muốn phát triển. Sửa hoặc bỏ được bất cứ lúc nào.'); break;
    case 'asp-remove': S.ledger = answerInsight(S.ledger, S.day, {aspiration: {remove: [el.dataset.id]}}); break;
    case 'diag-accept': S.ledger = answerInsight(S.ledger, S.day, {diagnosis: {goalId: el.dataset.goal, accept: el.dataset.cause}}); toast('Đã ghi. Cách chữa chỉ được thực hiện khi đạo hữu tự chọn.'); break;
    case 'diag-reject': S.ledger = answerInsight(S.ledger, S.day, {diagnosis: {goalId: el.dataset.goal, reject: el.dataset.cause}}); toast('Đã loại nguyên nhân này; Thiên Cơ luận lại.'); break;
    case 'exp': S.ledger = answerInsight(S.ledger, S.day, {experiment: {id: el.dataset.id, state: el.dataset.state}}); break;
    case 'export': {
      const blob = new Blob([exportLedger(S.ledger)], {type: 'application/json'});
      const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'tri-nhan-luc.json'; a.click(); URL.revokeObjectURL(a.href); return;
    }
    case 'wipe': {
      if (!S.confirmWipe) { S.confirmWipe = true; toast('Bấm "Xóa toàn bộ hiểu biết" lần nữa để xác nhận.'); return; }
      S.confirmWipe = false;
      const keep = {settings: S.ledger.settings, permissions: S.ledger.permissions, answers: S.ledger.answers};
      S.ledger = {...newLedger(), ...keep, plans: S.ledger.plans, decisions: S.ledger.decisions};
      toast('Đã xóa giả thuyết, phản hồi và lời dặn. Kế hoạch đã áp dụng hôm nay vẫn hoàn tác được.'); break;
    }
    default: return;
  }
  render();
}

function submit(form, submitter) {
  const kind = form.dataset.form;
  const fd = new FormData(form);
  try {
    if (kind === 'answer') {
      const k = form.dataset.kind, sub = submitter ?? {};
      if (k === 'capacity') S.ledger = answer(S.ledger, S.day, {capacity: Math.round(Number(fd.get('hours')) * 60)});
      if (k === 'hard') S.ledger = answer(S.ledger, S.day, {hard: {[form.dataset.item]: sub.value === 'true'}});
      if (k === 'goal') S.ledger = answer(S.ledger, S.day, {goal: {[form.dataset.goal]: sub.value}});
      if (k === 'estimate') S.ledger = answer(S.ledger, S.day, {estimate: {[form.dataset.item]: Number(fd.get('minutes'))}});
      if (k === 'change') S.ledger = answer(S.ledger, S.day, {change: {since: form.dataset.since, confirmed: sub.value === 'yes', note: fd.get('note') ?? ''}});
      if (k === 'goal-want') S.ledger = answerInsight(S.ledger, S.day, {diagnosis: {goalId: form.dataset.goal, want: sub.value}});
      if (k === 'goal-block') S.ledger = answerInsight(S.ledger, S.day, {diagnosis: {goalId: form.dataset.goal, blocked: sub.value}});
      if (k === 'aspiration') S.ledger = answerInsight(S.ledger, S.day, {aspiration: {fields: fd.getAll('asp')}});
      S.selected = null; S.edits = {};
    }
    if (kind === 'fixed') {
      const prev = S.ledger.answers?.[S.day]?.fixed ?? [];
      S.ledger = answer(S.ledger, S.day, {fixed: [...prev, {title: fd.get('title'), minutes: Number(fd.get('minutes'))}]});
    }
    if (kind === 'review') {
      const before = snapshotHyps();
      const date = new Date(S.day + 'T20:00:00');
      for (const id of fd.getAll('done')) {
        const t = S.holder.state.tasks.find(x => x.id === id);
        const m = Number(fd.get('m:' + id));
        if (m > 0) focusGrant(S.holder, t, S.day, 19, Math.round(m), id + S.day.replaceAll('-', ''));
        if (!current(S.holder.state, t, dayDate(S.day))) S.holder.state = hostApply(S.holder.state, {type: 'complete', id}, date, () => 'lab' + Date.now().toString(36)).state;
      }
      for (const v of fd.getAll('negotiated')) {
        const [id, to] = v.split('|');
        const t = S.holder.state.tasks.find(x => x.id === id);
        if (t) S.holder.state = hostApply(S.holder.state, {type: 'edit', id, data: {...t, due: to}}, date, () => 'lab' + Date.now().toString(36)).state;
      }
      const h = Number(fd.get('hours'));
      S.ledger = review(S.ledger, S.day, {capacity: h > 0 ? Math.round(h * 60) : null, fit: fd.get('fit') || null, unusual: fd.get('unusual') === 'on'});
      S.day = addDays(S.day, 1); S.reviewOpen = false; S.selected = null;
      const {r} = compute();
      const learned = [];
      for (const hNew of r.model.hypotheses) {
        const old = before.get(hNew.id);
        if (!old) learned.push('Mới: ' + hypothesisText(hNew, S.reg));
        else if (old.n !== hNew.n) learned.push(`Cập nhật: ${hypothesisText(hNew, S.reg)} (${old.n} → ${hNew.n} lần đo)`);
      }
      S.learned = learned.length ? learned : ['Không có gì mới đủ chắc để học từ hôm nay.'];
      toast('Đã sang ngày mới. Không có gì phải bù.');
    }
  } catch (e) { toast(e.message); }
  render();
}

document.addEventListener('click', e => {
  const el = e.target.closest('[data-act]');
  if (!el || el.tagName === 'SELECT' || el.tagName === 'DETAILS' || (el.tagName === 'INPUT' && el.type === 'checkbox')) return;
  act(el.dataset.act, el);
});
document.addEventListener('change', e => {
  const el = e.target;
  if (el.dataset.act === 'edit') { S.edits[el.dataset.id] = el.value; render(); }
  if (el.dataset.act === 'perm') act('perm', el);
});
document.addEventListener('toggle', e => { if (e.target.dataset?.act === 'cmp') S.showCompare = e.target.open; }, true);
document.addEventListener('submit', e => { if (e.target.dataset.form) { e.preventDefault(); submit(e.target, e.submitter); } });
for (const b of document.querySelectorAll('button[data-reg]')) b.addEventListener('click', () => { S.reg = b.dataset.reg; render(); });
for (const b of document.querySelectorAll('button[data-engine]')) b.addEventListener('click', () => { S.engine = b.dataset.engine; S.selected = null; S.edits = {}; render(); });
$('#scenario').addEventListener('change', e => {
  const m = e.target.value === 'mine' ? loadMine() : null;
  S = m ? {...fresh('16h', S.reg), scenario: 'mine', holder: {state: m.state}, ledger: {...newLedger(), ...m.ledger}, day: todayKey()} : fresh(e.target.value, S.reg);
  render();
});
// Thử với dữ liệu thật của chính mình: nạp tệp "Xuất dữ liệu" của Thiên Mệnh. Đây là BẢN SAO trong trang lab,
// không ghi ngược vào bản lưu game. Mọi tính toán chạy trên máy, không gửi đi đâu.
$('#import').addEventListener('change', async e => {
  const file = e.target.files?.[0];
  if (!file) return;
  try {
    const state = decode(await file.text());
    // Nhật ký cá nhân không bao giờ được đọc, nên cũng không giữ: bỏ hẳn khỏi bản sao trước khi lưu vào trình duyệt.
    state.diary = {};
    const prev = loadMine();
    S = {...fresh('16h', S.reg), scenario: 'mine', holder: {state}, ledger: prev ? {...newLedger(), ...prev.ledger} : newLedger(), day: todayKey()};
    $('#scenario').querySelector('[value=mine]').disabled = false;
    $('#scenario').value = 'mine';
    render();
    toast(prev ? 'Đã nạp bản sao mới. Tri Nhân Lục cũ được giữ, Thiên Cơ học tiếp từ đó. Bản lưu trong game không bị đụng tới.'
      : 'Đã nạp bản sao. Bản lưu trong game không bị đụng tới.');
  } catch (err) { toast('Không đọc được tệp: ' + err.message); }
  e.target.value = '';
});
$('#reset').addEventListener('click', () => {
  if (S.scenario === 'mine') {
    // Hai lần bấm trong 5 giây mới xóa, để không mất Tri Nhân Lục vì lỡ tay. Không dùng hộp thoại của trình duyệt.
    if (Date.now() - (S.wipeArmed ?? 0) < 5000) {
      try { localStorage.removeItem(MINE_KEY); } catch {}
      S = fresh('traces', S.reg); $('#scenario').value = 'traces'; $('#scenario').querySelector('[value=mine]').disabled = true; render();
      toast('Đã xóa bản sao dữ liệu và Tri Nhân Lục của nó khỏi trình duyệt này.'); return;
    }
    S.wipeArmed = Date.now(); toast('Bấm "Bắt đầu lại" lần nữa trong 5 giây để xóa bản sao dữ liệu của tôi và mọi điều Thiên Cơ đã học từ nó.'); return;
  }
  S = fresh(S.scenario, S.reg); render(); toast('Đã dựng lại tình huống từ đầu.'); });

S = load();
if (loadMine()) $('#scenario').querySelector('[value=mine]').disabled = false;
$('#scenario').value = S.scenario;
render();
