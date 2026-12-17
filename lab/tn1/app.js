// Giao diện nguyên mẫu TN1. Toàn bộ trạng thái nằm trong bộ nhớ và một khóa lab riêng
// ('thien-menh.tn1-lab'); không đọc/ghi khóa bản lưu thật 'thien-menh.save'.
import {build16h, buildNewcomer, buildReturn, focusGrant} from './sim/fixture-16h.js';
import {observe, thienMenhPort} from './engine/adapter-thienmenh.js';
import {read} from './engine/situation.js';
import {compile, applyBatch, undoBatch} from './engine/commands.js';
import {adviceKey, answer, exportLedger, feedback, newLedger, review, setPermission, SOURCES, unprotect} from './engine/ledger.js';
import {capacityPlan, currentList} from './engine/baselines.js';
import {confidenceText, decisionText, groundText, headline, hypothesisText, optionSummary, optionTitle, questionText, term, unknownText} from './engine/voice.js';
import {addDays, fmtDay, hours, sum} from './engine/util.js';
import {apply as hostApply} from '../../game/engine.js';
import {current, dayDate, today as todayKey} from '../../game/tasks.js';
import {decode} from '../../game/storage.js';

const LAB_KEY = 'thien-menh.tn1-lab';
const BUILDERS = {'16h': build16h, newcomer: buildNewcomer, return: buildReturn};
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'})[c]);
const $ = sel => document.querySelector(sel);

let S;
function fresh(scenario, reg = 'menh') {
  const f = BUILDERS[scenario]();
  return {scenario, reg, holder: f.holder, ledger: f.ledger, day: f.day, selected: null, edits: {}, learned: null, showCompare: false, reviewOpen: false};
}
function save() {
  try { localStorage.setItem(LAB_KEY, JSON.stringify({scenario: S.scenario, reg: S.reg, state: S.holder.state, ledger: S.ledger, day: S.day})); } catch {}
}
function load() {
  try {
    const raw = JSON.parse(localStorage.getItem(LAB_KEY));
    if (raw?.state && raw.ledger?.version === 1) return {...fresh(raw.scenario === 'mine' ? '16h' : raw.scenario ?? '16h', raw.reg), scenario: raw.scenario ?? '16h',
      holder: {state: raw.state}, ledger: raw.ledger, day: raw.day};
  } catch {}
  return fresh('16h');
}
function toast(msg) {
  const t = $('#toast');
  t.textContent = msg; t.hidden = false;
  clearTimeout(toast.timer); toast.timer = setTimeout(() => { t.hidden = true; }, 3800);
}

// ---------- tính ----------
function compute() {
  const obs = observe(S.holder.state, S.ledger, S.day);
  const r = read(obs, S.ledger);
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
    if (e.type === 'overload-day') idx.set(e.id, `${fmtDay(e.day)} · ngày quá tải; mục tiêu nhận ${Object.values(e.goalMinutes).reduce((a, b) => a + b, 0)} phút`);
  }
  for (const i of obs.items) idx.set('item:' + i.id, `Hôm nay · ${i.title}${i.estimate ? ' · ước ' + hours(i.estimate) : ''}${i.due ? ' · hạn ' + fmtDay(i.due) : ''}`);
  for (const g of obs.goals) idx.set('goal:' + g.id, `Mục tiêu · ${g.title}${g.lastWorkedDay ? ' · lần cuối ' + fmtDay(g.lastWorkedDay) : ''}`);
  return idx;
}
const SOURCE_LABEL = {tasks: 'việc', completions: 'hoàn thành', hours: 'giờ', focus: 'Bế quan', checkins: 'tự nhìn lại', setting: 'cài đặt', thienco: 'sổ Thiên Cơ'};

// Sửa phương án (người chơi được chỉnh trước khi áp dụng).
function editedOption(r, option) {
  if (!option) return null;
  const decisions = option.decisions.map(d => {
    const e = S.edits[d.itemId];
    if (!e || e === d.action) return d;
    const item = r.items.find(i => i.id === d.itemId);
    if (e === 'keep') return {...d, action: 'keep', minutes: item?.adj ?? d.full ?? d.minutes, toDay: undefined, edited: true};
    if (e === 'defer') return {...d, action: 'defer', minutes: 0, toDay: addDays(S.day, 1), edited: true};
    if (e === 'skip') return {...d, action: 'skip', minutes: 0, edited: true};
    return d;
  });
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
  const order = ['load', 'impossible', 'due', 'bias', 'goal-starved', 'overcommit', 'overdue', 'returning', 'capacity-drift', 'fixed', 'chronic', 'bias-global', 'bias-prior', 'buffer'];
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
    <p class="conf-line">${term(reg, 'confidence')} chung: <b>${confidenceText(r.judgment.confidence)}</b>${r.capacity.basis === 'learned' ? ` · sức làm học từ ${r.capacity.n} lần nhìn lại` : r.capacity.basis === 'stated' ? ' · sức làm theo cài đặt' : ''}</p>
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
    return `<form class="q" data-form="answer" data-kind="${q.kind}" data-item="${esc(q.itemId ?? '')}" data-goal="${esc(q.goalId ?? '')}">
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
  const steps = batch.steps.map(s => `<li>${s.planOnly ? 'Kế hoạch' : 'Dữ liệu'} · ${esc(s.cmd.op)} ${esc(S.holder.state.tasks.find(t => t.id === s.cmd.taskId)?.title ?? s.cmd.goalId ?? '')}${s.cmd.toDay ? ' → ' + fmtDay(s.cmd.toDay) : ''}${s.why === 'needs-plannedDay' ? ' (nền cần trường ngày dự định)' : ''}</li>`).join('');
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
  $('#scenario').value = S.scenario;
  if (S.scenario === 'mine') $('#scenario').querySelector('[value=mine]').disabled = false;
  let html;
  try {
    const {obs, r} = compute();
    S.last = r;
    html = `<div class="grid"><div class="col">${viewSituation(r, obs)}${viewCompare(r, obs)}</div><div class="col">${viewOptions(r)}</div><div class="col">${viewLedger(r)}</div></div>`;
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
$('#scenario').addEventListener('change', e => { S = fresh(e.target.value, S.reg); render(); });
// Thử với dữ liệu thật của chính mình: nạp tệp "Xuất dữ liệu" của Thiên Mệnh. Đây là BẢN SAO trong trang lab,
// không ghi ngược vào bản lưu game. Mọi tính toán chạy trên máy, không gửi đi đâu.
$('#import').addEventListener('change', async e => {
  const file = e.target.files?.[0];
  if (!file) return;
  try {
    const state = decode(await file.text());
    S = {...fresh('16h', S.reg), scenario: 'mine', holder: {state}, ledger: newLedger(), day: todayKey()};
    $('#scenario').querySelector('[value=mine]').disabled = false;
    render();
    toast('Đã nạp bản sao. Bản lưu trong game không bị đụng tới.');
  } catch (err) { toast('Không đọc được tệp: ' + err.message); }
  e.target.value = '';
});
$('#reset').addEventListener('click', () => {
  if (S.scenario === 'mine') { toast('Đang dùng bản sao dữ liệu của đạo hữu; chọn một tình huống mẫu để dựng lại.'); return; } S = fresh(S.scenario, S.reg); render(); toast('Đã dựng lại tình huống từ đầu.'); });

S = load();
render();
