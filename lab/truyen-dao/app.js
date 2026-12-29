// Giao diện tương tác Phòng Thử Thực Chứng Truyền Đạo (lab/truyen-dao/app.js).
// Trạng thái chạy 100% trên RAM — hoàn toàn cô lập khỏi bộ nhớ lưu trữ sản phẩm chính.

import { NODE_MAP } from './engine/knowledge-graph.js';
import { EPISTEMIC_LEVELS, SLEEP_LABELS } from './engine/tri-nhan.js';
import { SCENARIOS } from './engine/scenarios.js';
import {
  STAGES,
  canAccessStage,
  completeVerification,
  decideOnStatement,
  getKnowledgeBundle,
  goToStage,
  initSession,
  isStageCompleted,
  recordPractice,
  selectKnowledgeNode,
  setDirectVoice,
  startCustomSession,
  submitFeedback,
  updateResources
} from './engine/pedagogy-loop.js';

let session = initSession('an-lost');
let uiError = '';
let editingStatementId = null;

const esc = s =>
  String(s ?? '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');

const $ = sel => document.querySelector(sel);

function renderScenarioTabs() {
  const wrap = $('#scenario-tabs');
  const cards = SCENARIOS.map(
    sc => `
    <button type="button" class="scenario-tab ${session.scenario.id === sc.id ? 'active' : ''}" data-scenario="${sc.id}">
      <span class="tab-badge">${esc(sc.badge)}</span>
      <strong>${esc(sc.name)}</strong>
      <small>${esc(sc.realmLabel)}</small>
    </button>`
  ).join('');
  const customCard = `
    <button type="button" class="scenario-tab ${session.scenario.id === 'custom-self' ? 'active' : ''}" data-action="open-custom">
      <span class="tab-badge">Tự nhập hoàn cảnh</span>
      <strong>Kiểm chứng với tình huống của chính bạn</strong>
      <small>Chạy thử Bảng kiểm nguồn lực & Tàng Kinh Các trực tiếp</small>
    </button>`;
  wrap.innerHTML = cards + customCard;
}

function renderStepper() {
  const wrap = $('#stepper');
  wrap.innerHTML = STAGES.map(st => {
    const active = session.stage === st.id;
    const done = isStageCompleted(session, st.id);
    const access = canAccessStage(session, st.id);
    return `<li>
      <button type="button" class="step-btn ${active ? 'active' : ''} ${done ? 'done' : ''}"
        data-stage="${st.id}" ${access.allowed ? '' : 'disabled'}
        title="${esc(access.allowed ? st.title : access.reason)}">
        <span class="num">${done && !active ? '✓' : st.id}</span>
        <span>${esc(st.short)}</span>
      </button>
    </li>`;
  }).join('');
}

function renderAuditSidebar() {
  const badge = $('#status-badge');
  if (session.verified) {
    badge.textContent = 'Đã kiểm chứng 3 Lớp';
    badge.className = 'status-badge ok';
  } else if (session.feasibility.energy0A) {
    badge.textContent = 'Khóa an toàn 0A';
    badge.className = 'status-badge lock';
  } else {
    badge.textContent = `Bước ${session.stage} / 6`;
    badge.className = 'status-badge';
  }

  const r = session.resources;
  const f = session.feasibility;
  $('#resource-summary').innerHTML = `
    <strong>Hồ sơ đang thử:</strong> ${esc(session.scenario.entryTrack)}<br>
    <strong>Quỹ giờ:</strong> ${r.weeklyHours}h/tuần · <strong>Giấc ngủ:</strong> ${esc(SLEEP_LABELS[r.sleepQuality] || r.sleepQuality)}<br>
    <strong>Chế độ Trực Ngôn:</strong> ${session.directVoiceOptIn ? 'Đang bật (Opt-in)' : f.energy0A ? 'Bị khóa cứng (0A)' : 'Dịu (mặc định)'}<br>
    <strong>Phương pháp bị bác:</strong> ${session.rejectedMethods.length ? session.rejectedMethods.map(id => NODE_MAP[id]?.title_world || id).join(', ') : 'Chưa có'}
  `;

  $('#audit-log').innerHTML = session.auditLog
    .slice()
    .reverse()
    .map(
      entry => `<li>
        <strong>[${esc(entry.at)}] ${esc(entry.event)}</strong>
        <small>${esc(entry.note)}</small>
      </li>`
    )
    .join('');
}

function renderStage1() {
  const sc = session.scenario;
  const r = session.resources;
  const f = session.feasibility;

  const statementsHtml = session.statements
    .map(st => {
      const meta = EPISTEMIC_LEVELS[st.epistemicLevel];
      const cls = `ep-${st.epistemicLevel}`;
      const isFact = st.epistemicLevel === 'evidenced';
      const refs = st.evidenceRefs?.length
        ? `<p class="muted"><strong>Căn cứ gốc:</strong> ${st.evidenceRefs.map(esc).join(' · ')}</p>`
        : '';
      const band = st.confidenceBand
        ? `<p class="muted"><strong>Mức tin cậy ước lượng:</strong> ${esc(st.confidenceBand)} · <strong>Phép thử:</strong> ${st.experimentDays} ngày [Tham số tạm]</p>`
        : '';
      const uu = st.unknownUnknown
        ? `<div class="card indigo"><strong>Điều có thể bạn chưa nhìn thấy (Điểm mù):</strong> ${esc(st.unknownUnknown)}</div>`
        : '';
      const correction = st.correctionNote
        ? `<div class="card gold"><strong>Ghi chú đính chính của bạn (bản gốc vẫn giữ nguyên):</strong> ${esc(st.correctionNote)}</div>`
        : '';
      const reply = st.thienCoReply
        ? `<div class="quote-box"><strong>Thiên Cơ đáp lại (${esc(st.playerDecision)}):</strong> ${esc(st.thienCoReply)}</div>`
        : '';

      const isEditing = editingStatementId === st.id;
      const editForm = isEditing
        ? `<form class="inline-edit-box" data-inline-edit="${st.id}">
            <label>
              <span>${isFact ? 'Ghi chú đính chính dữ liệu sai (bản ghi gốc được giữ nguyên song song):' : 'Điều chỉnh lại giả thuyết theo đúng thực tế của bạn:'}</span>
              <textarea name="editedText" rows="2" required>${esc(isFact ? st.correctionNote : st.text)}</textarea>
            </label>
            <div class="row-actions">
              <button type="submit" class="btn sm primary">Lưu điều chỉnh</button>
              <button type="button" class="btn sm ghost" data-cancel-edit>Hủy</button>
            </div>
          </form>`
        : '';

      const actions =
        st.epistemicLevel === 'unknown'
          ? ''
          : `<div class="row-actions">
              <button type="button" class="btn sm primary ${st.playerDecision === 'confirmed' ? 'active-choice' : ''}" data-decide="confirm" data-id="${st.id}" ${st.playerDecision === 'confirmed' ? 'disabled' : ''}>Xác nhận để kiểm thử</button>
              <button type="button" class="btn sm danger ${['rejected', 'disputed_fact'].includes(st.playerDecision) ? 'active-choice' : ''}" data-decide="reject" data-id="${st.id}" ${['rejected', 'disputed_fact'].includes(st.playerDecision) ? 'disabled' : ''}>Bác bỏ nhận định</button>
              <button type="button" class="btn sm ${['edited', 'annotated_fact'].includes(st.playerDecision) ? 'active-choice' : ''}" data-open-edit="${st.id}">${isFact ? 'Ghi chú đính chính' : 'Điều chỉnh lời'}</button>
              <button type="button" class="btn sm ghost ${st.playerDecision === 'silenced' ? 'active-choice' : ''}" data-decide="silence" data-id="${st.id}" ${st.playerDecision === 'silenced' ? 'disabled' : ''}>Chọn im lặng</button>
            </div>`;
      return `<article class="card">
        <span class="ep-badge ${cls}">${esc(meta.label)}</span>
        <p>${esc(st.text)}</p>
        ${refs}${band}${uu}${correction}${actions}${editForm}${reply}
      </article>`;
    })
    .join('');

  return `
    <p class="eyebrow">BƯỚC 1 / 6 · NHẬN DIỆN HOÀN CẢNH & NGUỒN LỰC THỰC</p>
    <h2>${esc(sc.name)}</h2>
    <p class="muted">${esc(sc.realmLabel)} · ${esc(sc.summary)}</p>

    <section class="card ${f.energy0A ? 'warn' : 'gold'}">
      <h3>Kiểm tra 4 điều kiện thực tế (Không quy ràng buộc ngoài đời về thiếu ý chí)</h3>
      <div class="grid-2">
        <label>
          <span>1. Quỹ giờ tỉnh táo/tuần</span>
          <input type="number" min="1" max="40" value="${r.weeklyHours}" data-res="weeklyHours">
        </label>
        <label>
          <span>2. Nền giấc ngủ & năng lượng</span>
          <select data-res="sleepQuality">
            <option value="ok" ${r.sleepQuality === 'ok' ? 'selected' : ''}>Ổn định</option>
            <option value="fragile" ${r.sleepQuality === 'fragile' ? 'selected' : ''}>Mỏng / dễ mệt</option>
            <option value="depleted" ${r.sleepQuality === 'depleted' ? 'selected' : ''}>Kiệt sức cấp (Kích hoạt 0A Dưỡng Thân)</option>
          </select>
        </label>
        <label>
          <span>3. Rào cản cấu trúc ngoài đời</span>
          <select data-res="structuralBarrier">
            <option value="none" ${r.structuralBarrier === 'none' ? 'selected' : ''}>Không có rào cản đặc thù lớn</option>
            <option value="shift_work" ${r.structuralBarrier === 'shift_work' ? 'selected' : ''}>Làm ca kíp 12h</option>
            <option value="family_care" ${r.structuralBarrier === 'family_care' ? 'selected' : ''}>Chăm sóc gia đình</option>
            <option value="finance_tight" ${r.structuralBarrier === 'finance_tight' ? 'selected' : ''}>Tài chính eo hẹp ($0)</option>
            <option value="noisy_env" ${r.structuralBarrier === 'noisy_env' ? 'selected' : ''}>Môi trường nhiều xao nhãng</option>
          </select>
        </label>
        <label class="checkbox-row" style="margin-top:26px;">
          <input type="checkbox" data-res-bool="hasExternalWitness" ${r.hasExternalWitness ? 'checked' : ''}>
          <span>4. Đã có người dùng, kỳ thi hoặc đồng nghiệp kiểm chứng ngoài đời</span>
        </label>
      </div>
      ${f.constraints.length ? `<p><strong>Ràng buộc phát hiện:</strong> ${f.constraints.map(esc).join(' · ')}</p>` : ''}
      ${f.adaptations.length ? `<p><strong>Điều chỉnh của hệ thống:</strong> ${f.adaptations.map(esc).join(' · ')}</p>` : ''}
      ${f.dutyOfCareNotice ? `<div class="card warn"><strong>${esc(f.dutyOfCareNotice)}</strong></div>` : ''}
      <p class="muted"><em>${esc(f.antiBlameNote)}</em></p>
      <label class="checkbox-row">
        <input type="checkbox" id="toggle-direct-voice" ${session.directVoiceOptIn ? 'checked' : ''} ${f.energy0A ? 'disabled' : ''}>
        <span>Bật chế độ <strong>Thiên Cơ Trực Ngôn</strong> (tự nguyện chất vấn thẳng — tự khóa cứng khi 0A Dưỡng Thân hoạt động)</span>
      </label>
    </section>

    <h3>Góc nhìn của Thiên Cơ (Tách 3 mức chắc chắn · Bạn toàn quyền xác nhận, bác bỏ hoặc giữ im lặng)</h3>
    ${statementsHtml}

    <div class="row-actions">
      <button type="button" class="btn primary" data-stage="2">Sang Bước 2: Mở Tàng Kinh Các & Gặp Danh Sư →</button>
    </div>
  `;
}

function renderStage2() {
  const { activeNode, prerequisiteChain, recommendations } = getKnowledgeBundle(session);
  const prereqHtml = prerequisiteChain
    .map(
      (n, idx) =>
        `${idx > 0 ? '<span aria-hidden="true">→</span>' : ''}<span class="prereq-node ${n.id === activeNode.id ? 'current' : ''}">${esc(n.title_world)} <small>(${esc(n.tier)})</small></span>`
    )
    .join('');

  const altButtons = recommendations
    .map(
      rec => `<button type="button" class="btn sm ${rec.node.id === activeNode.id ? 'primary' : ''}" data-select-node="${rec.node.id}">
        ${esc(rec.node.title_world)} (${esc(rec.node.tier)})
      </button>`
    )
    .join('');

  const mentorsHtml = session.scenario.mentors
    .map(
      m => `<article class="card">
        <p class="eyebrow">${esc(m.role)}</p>
        <h4>${esc(m.name)}</h4>
        <p class="muted"><strong>Lập trường riêng:</strong> ${esc(m.stance)}</p>
        <blockquote class="quote-box">“${esc(m.quote)}”</blockquote>
      </article>`
    )
    .join('');

  return `
    <p class="eyebrow">BƯỚC 2 / 6 · TÀNG KINH CÁC V2 & DANH SƯ ĐỐI LẬP</p>
    <h2>Tri thức đúng nút cổ chai — Không mở ngẫu nhiên</h2>
    ${session.feasibility.energy0A ? '<div class="card warn"><strong>Chốt an toàn 0A đang bật:</strong> Hệ thống đã tự động khóa mọi công pháp tăng tốc và chỉ mở tri thức phục hồi/cắt tải.</div>' : ''}
    ${session.allHypothesesRejected ? '<div class="card indigo"><strong>Chế độ tự chọn (Cấp 3):</strong> Bạn đã bác bỏ toàn bộ giả thuyết sẵn có; hãy tự chọn nút tri thức bạn thấy sát nhất dưới đây.</div>' : session.usingAltHypothesis ? '<div class="card jade"><strong>Đã đổi hướng theo phản biện của bạn:</strong> Giả thuyết ban đầu đã bị bác bỏ; Tàng Kinh Các tự động xoay sang nhánh tri thức thay thế.</div>' : ''}

    <div class="row-actions">
      <span class="muted">Nút tri thức khớp hoàn cảnh:</span>
      ${altButtons}
    </div>

    <article class="card jade">
      <p class="eyebrow">${esc(activeNode.id)} · Tầng ${esc(activeNode.tier)} · Miền ${activeNode.domains.join(', ')}</p>
      <h3>${esc(activeNode.title_world)} — ${esc(activeNode.title_plain)}</h3>
      <p><strong>Chuỗi tiên quyết:</strong></p>
      <div class="prereq-chain">${prereqHtml}</div>
      <div class="quote-box"><strong>Cổ thư (Văn Đạo):</strong> “${esc(activeNode.co_thu)}”</div>
      <details class="science-fold">
        <summary>Mở Kim thư · Bằng chứng khoa học, Phản chứng & Nguồn gốc (duyệt ${esc(activeNode.reviewed_at)})</summary>
        <p><strong>Kim thư (Khoa học):</strong> ${esc(activeNode.kim_thu)}</p>
        <p><strong>Biên giới & Phản chứng bắt buộc:</strong> ${esc(activeNode.boundary_and_counterevidence)}</p>
        <p class="muted"><strong>Nguồn gốc:</strong> ${activeNode.sources.map(esc).join(' · ')}</p>
      </details>
    </article>

    <h3>Cặp Danh Sư có quan điểm đối lập (Không ai nói thay bạn)</h3>
    <div class="grid-2">${mentorsHtml}</div>

    <div class="row-actions">
      <button type="button" class="btn ghost" data-stage="1">← Quay lại Bước 1</button>
      <button type="button" class="btn primary" data-stage="3">Sang Bước 3: Giao thức Thực hành →</button>
    </div>
  `;
}

function renderStage3() {
  const { activeNode } = getKnowledgeBundle(session);
  const p = session.scenario.practice;
  const stepsHtml = activeNode.practice_protocol.steps.map(s => `<li>${esc(s)}</li>`).join('');

  return `
    <p class="eyebrow">BƯỚC 3 / 6 · HƯỚNG DẪN THỰC HÀNH & KHÓA MỐC T0</p>
    <h2>${esc(p.title)}</h2>
    <div class="card gold">
      <strong>Khóa mốc nền bất biến (T0):</strong> ${esc(p.t0Lock)}
    </div>
    <article class="card">
      <h3>Giao thức từ nút "${esc(activeNode.title_world)}" (${activeNode.practice_protocol.duration_days} ngày [Tham số tạm])</h3>
      <p>${esc(p.instruction)}</p>
      <ol>${stepsHtml}</ol>
      <p class="muted"><strong>Quy tắc dừng lỗ (Stop-Loss):</strong> ${esc(activeNode.practice_protocol.stop_loss_rule)}</p>
    </article>
    <form id="practice-form" class="card">
      <label>
        <span>${esc(p.promptQuestion)}</span>
        <textarea id="practice-input" rows="3" placeholder="Tự viết hành động thực tế của bạn (tối thiểu 12 ký tự)...">${esc(session.practiceNote)}</textarea>
      </label>
      ${uiError ? `<p class="error-msg">${esc(uiError)}</p>` : ''}
      <div class="row-actions">
        <button type="submit" class="btn primary">Khóa T0 & Ghi nhận thực hành → Sang Bước 4</button>
        <button type="button" class="btn ghost" id="btn-fill-sample">Điền mẫu thử nhanh</button>
        <button type="button" class="btn ghost" data-stage="2">← Quay lại Bước 2</button>
      </div>
    </form>
  `;
}

function renderStage4() {
  const optionsHtml = session.scenario.feedbackOptions
    .map(
      fb => `<button type="button" class="feedback-choice ${session.selectedFeedbackId === fb.id ? 'selected' : ''}" data-feedback="${fb.id}">
        <strong>${esc(fb.label)}</strong><br>
        <small class="muted">Loại tín hiệu thực địa: ${esc(fb.kind)}</small>
      </button>`
    )
    .join('');

  return `
    <p class="eyebrow">BƯỚC 4 / 6 · NHẬN PHẢN HỒI THỰC TẾ (KHÔNG PHÁN XÉT)</p>
    <h2>Sau vài ngày thực hành ngoài đời, điều gì đã thực sự xảy ra?</h2>
    <p class="muted">Cam kết thực hành đã khóa (T0 lúc ${esc(session.t0LockedAt)}): <em>“${esc(session.practiceNote)}”</em></p>
    <label class="card">
      <span>Ghi chú thực tế ngắn của riêng bạn (tùy chọn — giúp ngữ cảnh điều chỉnh sát hơn):</span>
      <input id="feedback-custom-note" type="text" maxlength="240" value="${esc(session.feedbackCustomNote)}" placeholder="VD: Buổi sáng làm được nhưng buổi tối bị gọi đột xuất...">
    </label>
    <p>Chọn tình huống phản hồi sát thực tế nhất — hệ thống sẽ <strong>tự động chẩn đoán và đổi phương pháp</strong> ở Bước 5:</p>
    ${optionsHtml}
    <div class="row-actions">
      <button type="button" class="btn ghost" data-stage="3">← Quay lại Bước 3</button>
      ${session.selectedFeedbackId ? '<button type="button" class="btn primary" data-stage="5">Xem phương pháp đã điều chỉnh →</button>' : ''}
    </div>
  `;
}

function renderStage5() {
  const fb = session.scenario.feedbackOptions.find(f => f.id === session.selectedFeedbackId);
  const adjNode = NODE_MAP[session.adjustedNodeId] || getKnowledgeBundle(session).activeNode;

  if (!fb) {
    return `<p class="eyebrow">BƯỚC 5 / 6 · ĐIỀU CHỈNH PHƯƠNG PHÁP</p>
      <h2>Chưa có phản hồi từ Bước 4</h2>
      <p>Hãy quay lại Bước 4 chọn một tình huống phản hồi thực tế trước khi điều chỉnh phương pháp.</p>
      <button type="button" class="btn primary" data-stage="4">← Về Bước 4</button>`;
  }

  return `
    <p class="eyebrow">BƯỚC 5 / 6 · ĐIỀU CHỈNH PHƯƠNG PHÁP & CHỐNG NHẢY BỪA</p>
    <h2>Điều chỉnh theo dữ liệu phản hồi thực</h2>
    ${session.feasibility.energy0A && session.feasibility.dutyOfCareNotice ? `<div class="card warn"><strong>${esc(session.feasibility.dutyOfCareNotice)}</strong></div>` : ''}
    <div class="quote-box">“${esc(session.adjustmentVoice)}”</div>
    <article class="card jade">
      <p><strong>Chẩn đoán phản hồi:</strong> ${esc(fb.diagnosis)}</p>
      ${session.feedbackCustomNote ? `<p><strong>Ghi chú thực tế bạn đã ghi:</strong> “${esc(session.feedbackCustomNote)}”</p>` : ''}
      <p><strong>Phương pháp thay thế / bước kế tiếp:</strong> ${esc(adjNode.title_world)} (${esc(adjNode.title_plain)})</p>
      <p><strong>Hành động điều chỉnh cụ thể:</strong> ${esc(session.adjustmentNote)}</p>
      <p class="muted"><strong>Quy tắc dừng lỗ của phương pháp mới:</strong> ${esc(adjNode.practice_protocol.stop_loss_rule)}</p>
    </article>
    <div class="row-actions">
      <button type="button" class="btn ghost" data-stage="4">← Thử phản hồi khác</button>
      <button type="button" class="btn primary" data-stage="6">Sang Bước 6: Kiểm chứng Hợp đồng 3 Lớp →</button>
    </div>
  `;
}

function renderStage6() {
  const v = session.scenario.verification;
  const checksHtml = v.t1Criteria
    .map(
      (c, i) => `<label class="checkbox-row">
        <input type="checkbox" data-crit="${i}" ${session.criteriaChecked[i] ? 'checked' : ''}>
        <span>${esc(c)}</span>
      </label>`
    )
    .join('');

  return `
    <p class="eyebrow">BƯỚC 6 / 6 · HỢP ĐỒNG KIỂM CHỨNG 3 LỚP (GƯƠNG SOI DANH DỰ)</p>
    <h2>${esc(v.gateName)}</h2>

    <div class="card indigo">
      <strong>Giá trị đối chứng (Vì sao khác app thường & AI phổ thông?):</strong><br>
      ${esc(v.controlComparison)}
    </div>

    <form id="verify-form" class="card">
      <h3>Lớp 1 · Tiêu chí nhị phân khóa trước (Không chấm % giả chính xác)</h3>
      <p class="muted">Mốc T0 đã khóa bất biến lúc: <code>${esc(session.t0LockedAt)}</code></p>
      ${checksHtml}

      <h3 style="margin-top:16px;">Lớp 2 · Neo Hiện Thực bằng 1 trong 4 Loại Nhân Chứng Ngoại Sinh</h3>
      <p class="muted"><em>Nhân chứng Ngoại sinh</em> = dấu vết độc lập ngoài ứng dụng xác nhận đầu ra thật. Gợi ý: ${esc(v.externalWitnessType)}</p>
      <div class="grid-2">
        <label>
          <span>Loại Nhân chứng Ngoại sinh</span>
          <select id="witness-type">
            <option value="">-- Chọn 1 loại nhân chứng --</option>
            <option value="Kỳ thi / Mốc đo chuẩn" ${session.witnessType === 'Kỳ thi / Mốc đo chuẩn' ? 'selected' : ''}>1. Kỳ thi / Mốc đo chuẩn</option>
            <option value="Người dùng / Khách hàng thật" ${session.witnessType === 'Người dùng / Khách hàng thật' ? 'selected' : ''}>2. Người dùng / Khách hàng thật</option>
            <option value="Phát hành công khai / Commit" ${session.witnessType === 'Phát hành công khai / Commit' ? 'selected' : ''}>3. Phát hành công khai / Commit</option>
            <option value="Phản biện đồng nghiệp / Chuyên gia" ${session.witnessType === 'Phản biện đồng nghiệp / Chuyên gia' ? 'selected' : ''}>4. Phản biện đồng nghiệp / Chuyên gia</option>
          </select>
        </label>
        <label>
          <span>Con trỏ bằng chứng thực (URL, mã commit, tên người kiểm, ngày ghi)</span>
          <input id="witness-pointer" type="text" maxlength="160" value="${esc(session.witnessPointer)}" placeholder="VD: Demo gửi 3 đồng nghiệp ngày 10/01, sửa 2 lỗi thực tế">
        </label>
      </div>

      <h3 style="margin-top:16px;">Lớp 3 · Kiểm tra lệ thuộc AI (Bản Tự Bảo Vệ 3 phút Không AI)</h3>
      ${v.needsAiDefense ? '<p class="muted">Tình huống này thuộc miền dễ gặp ảo giác nhờ AI làm hộ — nếu có dùng AI, hãy khai báo trung thực để hoàn tất Bản Tự Bảo Vệ.</p>' : ''}
      ${session.aiDefenseMandatory ? '<div class="card warn"><strong>Bắt buộc Bản Tự Bảo Vệ:</strong> Ở Bước 4 bạn vừa ghi nhận có dùng AI sinh mã hộ — không thể bỏ qua bước tự giải thích không dán này.</div>' : ''}
      <label class="checkbox-row">
        <input type="checkbox" id="ai-used-check" ${session.aiUsed ? 'checked' : ''} ${session.aiDefenseMandatory ? 'disabled' : ''}>
        <span>Đầu ra T1 này có dùng AI tạo sinh hỗ trợ (bắt buộc tự gõ giải thích không dán — vô hiệu hóa Paste)</span>
      </label>
      ${
        session.aiUsed
          ? `<label>
              <span>Tự giải thích nguyên lý/quyết định cốt lõi bằng chính lời bạn (Nút dán bị vô hiệu; hệ thống lưu nguyên văn vào Giáp Cốt Lục, KHÔNG dùng AI chấm):</span>
              <textarea id="ai-defense" rows="3" placeholder="Tự gõ tối thiểu 40 ký tự và >=8 từ có nghĩa giải thích cách bạn tự làm và xử lý lỗi...">${esc(session.aiDefenseText)}</textarea>
            </label>
            <p id="paste-warning" class="error-msg">${session.aiDefensePasteBlocked > 0 ? `Đã chặn ${session.aiDefensePasteBlocked} lần dán (Paste) theo chuẩn Luyện Tâm D-08.` : ''}</p>`
          : ''
      }

      ${uiError ? `<p class="error-msg">${esc(uiError)}</p>` : ''}
      <div class="row-actions">
        <button type="submit" class="btn primary">Xác nhận Gương Soi Danh Dự (Hoàn tất vòng)</button>
        <button type="button" class="btn ghost" data-stage="5">← Quay lại Bước 5</button>
      </div>
    </form>

    ${
      session.verified
        ? `<div class="card jade">
            <h3>✓ Đã hoàn tất trọn vẹn vòng 6 bước Truyền Đạo</h3>
            <p><strong>Mốc T0 khóa lúc:</strong> <code>${esc(session.t0LockedAt)}</code> · <strong>Nhân chứng Ngoại sinh:</strong> ${esc(session.witnessType)} (${esc(session.witnessPointer)}).</p>
            <p class="muted">Lưu ý trung thực (Tầng 2 cô lập): Hoàn tất vòng thử này xác minh tính nhất quán của kiến trúc Truyền Đạo; hiệu quả thực sự trên đời thật vẫn phải chờ kiểm chứng dọc Tầng 4–5 (TD-09).</p>
          </div>`
        : ''
    }
  `;
}

function render() {
  renderScenarioTabs();
  renderStepper();
  renderAuditSidebar();

  const panel = $('#stage-panel');
  if (session.stage === 1) panel.innerHTML = renderStage1();
  else if (session.stage === 2) panel.innerHTML = renderStage2();
  else if (session.stage === 3) panel.innerHTML = renderStage3();
  else if (session.stage === 4) panel.innerHTML = renderStage4();
  else if (session.stage === 5) panel.innerHTML = renderStage5();
  else panel.innerHTML = renderStage6();

  bindStageEvents();
}

function bindStageEvents() {
  $('#stage-panel').querySelectorAll('[data-res]').forEach(el => {
    el.addEventListener('change', () => {
      const key = el.dataset.res;
      const val = el.type === 'number' ? Math.max(1, Number(el.value) || 1) : el.value;
      session = updateResources(session, { [key]: val });
      render();
    });
  });

  $('#stage-panel').querySelectorAll('[data-res-bool]').forEach(el => {
    el.addEventListener('change', () => {
      session = updateResources(session, { [el.dataset.resBool]: el.checked });
      render();
    });
  });

  const toggleVoice = $('#toggle-direct-voice');
  if (toggleVoice) {
    toggleVoice.addEventListener('change', () => {
      session = setDirectVoice(session, toggleVoice.checked);
      render();
    });
  }

  $('#stage-panel').querySelectorAll('[data-decide]').forEach(btn => {
    btn.addEventListener('click', () => {
      const decision = btn.dataset.decide;
      const statementId = btn.dataset.id;
      editingStatementId = null;
      session = decideOnStatement(session, {
        statementId,
        decision,
        reason: decision === 'reject' ? 'Người chơi chủ động bác bỏ nhận định trong phiên thử.' : ''
      });
      render();
    });
  });

  $('#stage-panel').querySelectorAll('[data-open-edit]').forEach(btn => {
    btn.addEventListener('click', () => {
      editingStatementId = btn.dataset.openEdit;
      render();
    });
  });

  $('#stage-panel').querySelectorAll('[data-cancel-edit]').forEach(btn => {
    btn.addEventListener('click', () => {
      editingStatementId = null;
      render();
    });
  });

  $('#stage-panel').querySelectorAll('[data-inline-edit]').forEach(form => {
    form.addEventListener('submit', e => {
      e.preventDefault();
      const statementId = form.dataset.inlineEdit;
      const text = new FormData(form).get('editedText');
      editingStatementId = null;
      session = decideOnStatement(session, { statementId, decision: 'edit', editedText: String(text ?? '') });
      render();
    });
  });

  $('#stage-panel').querySelectorAll('[data-select-node]').forEach(btn => {
    btn.addEventListener('click', () => {
      session = selectKnowledgeNode(session, btn.dataset.selectNode);
      render();
    });
  });

  const fillBtn = $('#btn-fill-sample');
  if (fillBtn) {
    fillBtn.addEventListener('click', () => {
      const input = $('#practice-input');
      if (input) input.value = session.scenario.practice.sampleAnswer;
    });
  }

  const practiceForm = $('#practice-form');
  if (practiceForm) {
    practiceForm.addEventListener('submit', e => {
      e.preventDefault();
      uiError = '';
      try {
        session = recordPractice(session, $('#practice-input').value, new Date().toISOString());
        render();
      } catch (err) {
        uiError = err.message;
        render();
      }
    });
  }

  const fbNoteInput = $('#feedback-custom-note');
  if (fbNoteInput) {
    fbNoteInput.addEventListener('input', () => {
      session.feedbackCustomNote = fbNoteInput.value;
    });
  }

  $('#stage-panel').querySelectorAll('[data-feedback]').forEach(btn => {
    btn.addEventListener('click', () => {
      uiError = '';
      const note = $('#feedback-custom-note')?.value ?? session.feedbackCustomNote;
      session = submitFeedback(session, btn.dataset.feedback, note);
      render();
    });
  });

  const wType = $('#witness-type');
  if (wType) {
    wType.addEventListener('change', () => {
      session.witnessType = wType.value;
    });
  }

  const wPtr = $('#witness-pointer');
  if (wPtr) {
    wPtr.addEventListener('input', () => {
      session.witnessPointer = wPtr.value;
    });
  }

  const aiCheck = $('#ai-used-check');
  if (aiCheck) {
    aiCheck.addEventListener('change', () => {
      session = {
        ...session,
        aiUsed: aiCheck.checked || session.aiDefenseMandatory,
        witnessType: $('#witness-type')?.value ?? session.witnessType,
        witnessPointer: $('#witness-pointer')?.value ?? session.witnessPointer
      };
      render();
    });
  }

  const aiDef = $('#ai-defense');
  if (aiDef) {
    aiDef.addEventListener('paste', e => {
      e.preventDefault();
      session.aiDefensePasteBlocked += 1;
      const warn = $('#paste-warning');
      if (warn) {
        warn.textContent = `Đã chặn ${session.aiDefensePasteBlocked} lần dán (Paste) theo chuẩn Luyện Tâm D-08.`;
      }
    });
    aiDef.addEventListener('input', () => {
      session.aiDefenseText = aiDef.value;
    });
  }

  $('#stage-panel').querySelectorAll('[data-crit]').forEach(el => {
    el.addEventListener('change', () => {
      const idx = Number(el.dataset.crit);
      session.criteriaChecked[idx] = el.checked;
    });
  });

  const verifyForm = $('#verify-form');
  if (verifyForm) {
    verifyForm.addEventListener('submit', e => {
      e.preventDefault();
      uiError = '';
      try {
        session = completeVerification(session, {
          witnessType: $('#witness-type').value,
          witnessPointer: $('#witness-pointer').value,
          aiUsed: $('#ai-used-check').checked || session.aiDefenseMandatory,
          aiDefenseText: $('#ai-defense')?.value ?? session.aiDefenseText,
          criteriaChecked: session.criteriaChecked
        });
        render();
      } catch (err) {
        uiError = err.message;
        render();
      }
    });
  }

  $('#stage-panel').querySelectorAll('[data-stage]').forEach(btn => {
    btn.addEventListener('click', () => {
      uiError = '';
      editingStatementId = null;
      session = goToStage(session, Number(btn.dataset.stage));
      render();
    });
  });
}

document.addEventListener('click', e => {
  const scBtn = e.target.closest('[data-scenario]');
  if (scBtn) {
    uiError = '';
    editingStatementId = null;
    session = initSession(scBtn.dataset.scenario);
    render();
    return;
  }
  const stBtn = e.target.closest('#stepper [data-stage]');
  if (stBtn && !stBtn.disabled) {
    uiError = '';
    editingStatementId = null;
    session = goToStage(session, Number(stBtn.dataset.stage));
    render();
    return;
  }
  if (e.target.closest('[data-action="open-custom"]')) {
    $('#custom-dialog').showModal();
  }
});

const customSit = $('#custom-situation');
const customGoal = $('#custom-goal');
const customHint = $('#custom-goal-hint');
const syncCustomGoalRequirement = () => {
  const isLost = customSit.value === 'lost_direction';
  customGoal.required = !isLost;
  customHint.textContent = isLost
    ? '(không bắt buộc nếu đang mất phương hướng)'
    : '(nên ghi ngắn gọn để hệ thống ghép đúng phương pháp)';
};
customSit.addEventListener('change', syncCustomGoalRequirement);
syncCustomGoalRequirement();

$('#custom-cancel').addEventListener('click', () => $('#custom-dialog').close());
$('#custom-form').addEventListener('submit', e => {
  e.preventDefault();
  const fd = new FormData(e.target);
  uiError = '';
  editingStatementId = null;
  session = startCustomSession({
    name: fd.get('name'),
    goal: fd.get('goal'),
    situation: fd.get('situation'),
    weeklyHours: Number(fd.get('weeklyHours')) || 5,
    sleepQuality: fd.get('sleepQuality'),
    structuralBarrier: fd.get('structuralBarrier'),
    hasExternalWitness: fd.get('hasExternalWitness') === 'on'
  });
  $('#custom-dialog').close();
  render();
});

$('#btn-reset').addEventListener('click', () => {
  uiError = '';
  editingStatementId = null;
  session = initSession(session.scenario);
  render();
});

$('#btn-export').addEventListener('click', () => {
  const blob = new Blob([JSON.stringify(session, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `truyen-dao-lab-${session.scenario.id}.json`;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
});

render();
