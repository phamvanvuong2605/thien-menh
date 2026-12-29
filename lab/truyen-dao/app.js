// Giao diện tương tác cho Nguyên mẫu Truyền Đạo Đợt 2 (4 không gian · 100% bộ nhớ tạm RAM).
// Tuyệt đối không đọc/ghi Web Storage sản phẩm hay khóa thien-menh.save (TD-INV-06).

import {
  DOMAIN_LABELS,
  KNOWLEDGE_NODES,
  NODE_MAP,
  prerequisiteChain,
  searchKnowledgeBase,
  validateKnowledgeGraph
} from './engine/knowledge-graph.js';
import { EPISTEMIC_LEVELS, SLEEP_LABELS } from './engine/tri-nhan.js';
import { DOMAIN_TRACKS, getDomainTrack } from './engine/domain-tracks.js';
import { PEDAGOGY_TOOLS, runPedagogyTool } from './engine/pedagogy-tools.js';
import { analyzeOutOfScriptProblem } from './engine/query-router.js';
import { DAY1_DOORS, SCENARIOS } from './engine/scenarios.js';
import {
  OUTCOME_STATES,
  STAGES,
  attachToolOutputToSession,
  canAccessStage,
  completeVerification,
  decideOnStatement,
  getEffectiveContext,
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

const $ = sel => document.querySelector(sel);
const esc = s =>
  String(s ?? '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');

const CONTRACT_STATUS_VI = Object.freeze({
  active: 'Đang hiệu lực',
  superseded: 'Đã thay bằng bản mới (bảo toàn T0 gốc)',
  suspended_for_0a: 'Tạm hoãn khi chuyển 0A (bảo lưu lịch sử)',
  completed_or_exited_0a: 'Đã khép chu kỳ 0A'
});

const OUTCOME_SHORT_VI = Object.freeze({
  in_progress: 'Đang thực hành',
  flow_completed_simulation: 'Hoàn tất mô phỏng luồng',
  self_reported_outcome: 'Khai báo tự thân',
  evidence_pending_review: 'Chờ thẩm định thực tế',
  verified_real_world: 'Đã chứng thực ngoài đời'
});

const LUYEN_TAM_DIM_NAMES = Object.freeze([
  '1. Thể chất và sức bền',
  '2. Khả năng tập trung',
  '3. Ý chí và kỷ luật',
  '4. Năng lực thực thi',
  '5. Khả năng phục hồi',
  '6. Trí tuệ và tư duy',
  '7. Ngộ tính và lĩnh hội',
  '8. Tâm tính và bản lĩnh (không chấm điểm)',
  '9. Lòng can đảm',
  '10. Khí chất và thần vận (hậu trưởng thành — không thi)',
  '11. Năng lực chuyên môn',
  '12. Khả năng sáng tạo',
  '13. Khả năng thích nghi',
  '14. Phán đoán và thời cơ',
  '15. Công cụ, AI và đòn bẩy',
  '16. Năng lực tự chủ',
  '17. Tạo giá trị thực tế',
  '18. Bộ 4 Cổng đột phá'
]);

function scrollToStepper() {
  const el = $('#stepper');
  if (el && typeof el.scrollIntoView === 'function') {
    el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}

let activeTab = 'journey';
let session = initSession('an-lost');
let activeInlineEditId = null;
let routerResult = null;
let selectedKbNodeId = KNOWLEDGE_NODES[0].id;
let selectedTrackId = DOMAIN_TRACKS[0].id;
let selectedToolId = PEDAGOGY_TOOLS[0].id;
let lastToolOutput = null;
let toolDraftValues = {};
let pendingCommitDraft = '';
let stageError = '';

// Giữ bản nháp Bước 6 khi gõ hoặc chuyển qua lại (không làm mất dữ liệu đang nhập)
let verifyDraft = {
  witnessType: '',
  witnessPointer: '',
  aiUsed: false,
  aiAudit: { selfDecidedPart: '', aiErrorFixed: '', constraintShiftPrediction: '' },
  criteriaChecked: []
};

function resetVerifyDraftForSession() {
  const ctx = getEffectiveContext(session);
  verifyDraft = {
    witnessType: session.witnessType || (ctx.isRecovery0A ? 'Bản ghi phục hồi 0A' : 'Phát hành công khai / Commit'),
    witnessPointer: session.witnessPointer || '',
    aiUsed: Boolean(session.aiUsed || session.aiDefenseMandatory),
    aiAudit: {
      selfDecidedPart: session.aiAudit?.selfDecidedPart || '',
      aiErrorFixed: session.aiAudit?.aiErrorFixed || '',
      constraintShiftPrediction: session.aiAudit?.constraintShiftPrediction || ''
    },
    criteriaChecked: [...session.criteriaChecked]
  };
}

function switchTab(tabId) {
  activeTab = tabId;
  document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.tab === tabId);
  });
  document.querySelectorAll('.tab-panel').forEach(panel => {
    panel.classList.toggle('active', panel.id === `tab-${tabId}`);
  });
  if (tabId === 'kb') renderKbTab();
  if (tabId === 'tracks') renderTracksTab();
  if (tabId === 'tools') renderToolsTab();
}

// ============================================================
// TAB 1: KHỞI HÀNH 5 PHÚT, ĐỊNH TUYẾN NGOÀI KỊCH BẢN & 6 BƯỚC
// ============================================================
function renderDay1DoorsAndPresets() {
  $('#day1-doors').innerHTML = DAY1_DOORS.map(
    d => `
    <button type="button" class="door-btn" data-door="${esc(d.id)}">
      <strong>${esc(d.label)}</strong>
      <span>${esc(d.description)}</span>
    </button>
  `
  ).join('');

  $('#day1-doors').querySelectorAll('.door-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const doorId = btn.dataset.door;
      if (doorId === 'lost_direction') {
        session = startCustomSession({ name: 'Người dùng thử', goal: '', situation: 'lost_direction', weeklyHours: 4, sleepQuality: 'ok' });
        stageError = '';
        activeInlineEditId = null;
        resetVerifyDraftForSession();
        renderJourney();
      } else {
        $('#cus-situation').value = doorId;
        updateCustomGoalHint();
        $('#custom-dialog').showModal();
      }
    });
  });

  $('#scenario-switcher').innerHTML = SCENARIOS.map(
    sc => `
    <button type="button" class="scenario-btn ${session.scenario.id === sc.id ? 'active' : ''}" data-sc="${esc(sc.id)}">
      ${esc(sc.badge)}
    </button>
  `
  ).join('');

  $('#scenario-switcher').querySelectorAll('.scenario-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      session = initSession(btn.dataset.sc);
      stageError = '';
      activeInlineEditId = null;
      resetVerifyDraftForSession();
      renderJourney();
    });
  });
}

function renderRouterResult() {
  const box = $('#router-result');
  if (!routerResult) {
    box.innerHTML = '';
    return;
  }
  const r = routerResult;
  const cls =
    r.status === 'out_of_scope_abstention'
      ? 'router-output out-of-scope'
      : r.status === 'low_confidence_honest_abstention'
        ? 'router-output low-conf'
        : 'router-output';

  const statusTag =
    r.status === 'out_of_scope_abstention'
      ? '<span class="badge badge-danger">Từ chối cứng · Ngoài thẩm quyền</span>'
      : r.status === 'low_confidence_honest_abstention'
        ? '<span class="badge badge-warn">Ngoài kho v1 · Thừa nhận chưa biết</span>'
        : r.status === 'needs_more_context'
          ? '<span class="badge badge-muted">Thiếu ngữ cảnh</span>'
          : '<span class="badge badge-ok">Khớp tín hiệu tất định cục bộ</span>';

  const needsMore = r.status === 'needs_more_context';
  const openDetails = r.status === 'low_confidence_honest_abstention' ? 'open' : '';

  box.innerHTML = `
    <div class="${cls}">
      <div class="card-head-row">
        <strong>Kết quả phân tích ngoài kịch bản</strong>
        ${statusTag}
      </div>
      <p>${esc(r.understoodSummary)}</p>
      ${
        r.outOfScope
          ? `<div class="duty-care-box"><strong>${esc(r.outOfScope.notice)}</strong><br/>${esc(r.outOfScope.routing)}</div>`
          : `
            ${r.blindSpotNotice ? `<p><strong>Điểm mù cần lưu ý:</strong> ${esc(r.blindSpotNotice)}</p>` : ''}
            ${
              r.matchedTrack
                ? `<p><strong>Khớp con đường chuyên môn:</strong> ${esc(r.matchedTrack.name)} <button type="button" class="btn-ghost btn-small" id="btn-router-open-track">Xem lộ trình $0</button></p>`
                : ''
            }
            <p><strong>Nút Tàng Kinh Các gợi ý:</strong> ${r.recommendedNodes
              .map(n => `<button type="button" class="chain-chip" data-open-kb="${esc(n.id)}">${esc(n.title_world)}</button>`)
              .join(' ')}</p>
            ${
              r.recommendedTool
                ? `<p><strong>Công cụ nên mở ngay:</strong> ${esc(r.recommendedTool.name)} <button type="button" class="btn-ghost btn-small" id="btn-router-open-tool">Mở công cụ</button></p>`
                : ''
            }
            <details ${openDetails}>
              <summary>Câu hỏi làm rõ &amp; Minh bạch giới hạn bộ máy</summary>
              <p class="small"><strong>Câu hỏi cần làm rõ thêm:</strong></p>
              <ul class="small">${r.clarifyingQuestions.map(q => `<li>${esc(q)}</li>`).join('')}</ul>
              <p class="small"><strong>Chạy thật tất định:</strong> ${esc(r.capabilityTransparency.deterministicRan.join(' · '))}</p>
              <p class="small"><strong>Giới hạn chưa biết:</strong> ${esc(r.capabilityTransparency.notKnownYet.join(' · '))}</p>
              <p class="small"><strong>Khi cần AI thực / chuyên gia thật:</strong> ${esc(r.capabilityTransparency.needsRealAiOrExpert.join(' · '))}</p>
              ${
                r.externalAiPromptTemplate
                  ? `
                    <div class="card-head-row" style="margin-top:8px">
                      <p class="small" style="margin:0"><strong>Mẫu câu hỏi trung lập (chép để hỏi chuyên gia hoặc AI ngoài nếu muốn):</strong></p>
                      <button type="button" class="btn-ghost btn-small" id="btn-copy-router-prompt">Sao chép mẫu câu hỏi</button>
                    </div>
                    <pre class="code-prompt">${esc(r.externalAiPromptTemplate)}</pre>
                  `
                  : ''
              }
            </details>
            ${
              needsMore
                ? ''
                : `
                  <div class="router-actions">
                    <button type="button" class="btn-primary btn-small" id="btn-router-start-session">Đưa vấn đề này vào vòng 6 bước</button>
                  </div>
                `
            }
          `
      }
    </div>
  `;

  box.querySelectorAll('[data-open-kb]').forEach(btn => {
    btn.addEventListener('click', () => {
      selectedKbNodeId = btn.dataset.openKb;
      switchTab('kb');
    });
  });
  const trackBtn = box.querySelector('#btn-router-open-track');
  if (trackBtn && r.matchedTrack) {
    trackBtn.addEventListener('click', () => {
      selectedTrackId = r.matchedTrack.id;
      switchTab('tracks');
    });
  }
  const toolBtn = box.querySelector('#btn-router-open-tool');
  if (toolBtn && r.recommendedTool) {
    toolBtn.addEventListener('click', () => {
      selectedToolId = r.recommendedTool.id;
      switchTab('tools');
    });
  }
  const copyBtn = box.querySelector('#btn-copy-router-prompt');
  if (copyBtn && r.externalAiPromptTemplate) {
    copyBtn.addEventListener('click', async () => {
      try {
        if (navigator.clipboard?.writeText) {
          await navigator.clipboard.writeText(r.externalAiPromptTemplate);
          copyBtn.textContent = 'Đã sao chép';
        } else {
          copyBtn.textContent = 'Chọn và bấm Ctrl+C ở khung dưới';
        }
      } catch {
        copyBtn.textContent = 'Chọn và bấm Ctrl+C ở khung dưới';
      }
    });
  }
  const startBtn = box.querySelector('#btn-router-start-session');
  if (startBtn) {
    startBtn.addEventListener('click', () => {
      const rawText = r.inputText || $('#router-input').value.trim();
      session = startCustomSession({
        name: 'Người dùng thử',
        goal: rawText.slice(0, 90),
        customProblemText: rawText,
        situation: r.situationGuess === 'burnout_0a' ? 'lost_direction' : r.situationGuess || 'lost_direction',
        domainTrackId: r.matchedTrack?.id || '',
        weeklyHours: session.resources.weeklyHours,
        sleepQuality: r.energy0A ? 'depleted' : session.resources.sleepQuality
      });
      stageError = '';
      pendingCommitDraft = '';
      resetVerifyDraftForSession();
      renderJourney();
      scrollToStepper();
    });
  }
}

function renderSidebar() {
  const ctx = getEffectiveContext(session);
  const outInfo = OUTCOME_STATES[session.outcomeStatus] || OUTCOME_STATES.in_progress;

  $('#profile-summary').innerHTML = `
    <div class="card-head-row">
      <h2>Hồ Sơ Phiên Hiện Hành</h2>
      <span class="badge badge-${esc(outInfo.badgeTone === 'neutral' ? 'muted' : outInfo.badgeTone)}">Bước ${session.stage} / 6</span>
    </div>
    <p><strong>${esc(session.scenario.name)}</strong></p>
    <p class="small muted">${esc(ctx.realmLabel)}</p>
    <p class="small">${esc(session.scenario.summary)}</p>
    <p class="small"><strong>Trạng thái thẩm định:</strong> ${esc(outInfo.label)}</p>
    ${
      session.preservedAchievements.length > 0
        ? `<div class="tool-finding"><strong>Thành tựu hợp lệ đã bảo lưu (${session.preservedAchievements.length}):</strong> ${session.preservedAchievements
            .map(a => esc(a.gateName))
            .join(', ')}</div>`
        : ''
    }
    ${
      session.attachedToolOutputs.length > 0
        ? `<div class="small muted">Đã gắn ${session.attachedToolOutputs.length} đầu ra công cụ truyền thụ vào phiên này.</div>`
        : ''
    }
  `;

  $('#hours-val').textContent = String(session.resources.weeklyHours);
  $('#res-hours').value = String(session.resources.weeklyHours);
  $('#res-sleep').value = session.resources.sleepQuality;
  $('#res-barrier').value = session.resources.structuralBarrier;
  $('#res-witness').checked = Boolean(session.resources.hasExternalWitness);
  $('#opt-direct-voice').checked = Boolean(session.directVoiceOptIn);
  $('#opt-direct-voice').disabled = Boolean(session.feasibility.energy0A);

  const f = session.feasibility;
  const fBox = $('#feasibility-box');
  fBox.className = `feasibility-box ${f.energy0A ? 'is-0a' : ''}`;
  fBox.innerHTML = `
    <p><strong>Trạng thái khả thi:</strong> ${esc(SLEEP_LABELS[session.resources.sleepQuality] || session.resources.sleepQuality)}</p>
    <p class="small">${esc(f.antiBlameNote)}</p>
    ${f.constraints.length ? `<ul class="small">${f.constraints.map(c => `<li>${esc(c)}</li>`).join('')}</ul>` : ''}
    ${f.adaptations.length ? `<p class="small"><strong>Thích ứng hệ thống:</strong></p><ul class="small">${f.adaptations.map(a => `<li>${esc(a)}</li>`).join('')}</ul>` : ''}
    ${f.dutyOfCareNotice ? `<div class="duty-care-box">${esc(f.dutyOfCareNotice)}</div>` : ''}
    <p class="small muted" style="margin-top:6px;margin-bottom:0">${esc(f.nonMedicalDisclaimer)}</p>
  `;

  // Lịch sử hợp đồng T0 bất biến (TD-R02-03)
  const histBox = $('#contract-history-box');
  const items = [];
  if (session.activeContract) {
    const c = session.activeContract;
    items.push(`
      <div class="contract-item active-contract">
        <strong>${esc(c.contractId)} (Đang hiệu lực · v${c.version})</strong><br/>
        <span class="muted">T0: ${esc(c.t0LockedAt)} · ${c.isRecovery0A ? '0A Phục hồi' : 'Lộ trình chính'}</span><br/>
        <span>${esc(c.practiceNote)}</span><br/>
        <span class="muted">Trạng thái: ${esc(OUTCOME_STATES[c.outcomeStatus]?.label || c.outcomeStatus)}</span>
      </div>
    `);
  } else {
    items.push('<p class="muted">Chưa có hợp đồng T0 đang hiệu lực. Khóa ở Bước 3 để bắt đầu.</p>');
  }
  for (const old of [...session.contractHistory].reverse()) {
    items.push(`
      <div class="contract-item superseded">
        <strong>${esc(old.contractId)} (${esc(CONTRACT_STATUS_VI[old.status] || old.status)})</strong><br/>
        <span class="muted">T0 gốc bảo toàn: ${esc(old.t0LockedAt)}</span><br/>
        <span>${esc(old.practiceNote)}</span>
      </div>
    `);
  }
  histBox.innerHTML = items.join('');

  $('#audit-log').innerHTML = [...session.auditLog]
    .reverse()
    .slice(0, 14)
    .map(log => `<li><strong>[${esc(log.at)}]</strong> ${esc(log.event)}<br/><span>${esc(log.note)}</span></li>`)
    .join('');
}

function renderStepper() {
  $('#stepper').innerHTML = STAGES.map(st => {
    const access = canAccessStage(session, st.id);
    const done = isStageCompleted(session, st.id);
    const active = session.stage === st.id;
    return `
      <button
        type="button"
        class="step-btn ${active ? 'active' : ''} ${done ? 'done' : ''}"
        data-step="${st.id}"
        ${access.allowed ? '' : 'disabled'}
        title="${esc(access.allowed ? st.title : access.reason)}"
      >
        ${st.id}. ${esc(st.short)}
      </button>
    `;
  }).join('');

  $('#stepper').querySelectorAll('.step-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      stageError = '';
      session = goToStage(session, Number(btn.dataset.step));
      renderJourney();
    });
  });

  const prevAllowed = session.stage > 1;
  const nextAccess = session.stage < 6 ? canAccessStage(session, session.stage + 1) : { allowed: false, reason: 'Đã ở Bước 6.' };
  $('#btn-prev').disabled = !prevAllowed;
  $('#btn-next').disabled = !nextAccess.allowed;
  $('#stage-status').textContent = nextAccess.allowed ? STAGES[session.stage - 1].title : nextAccess.reason;
}

function renderStageContent() {
  const host = $('#stage-content');
  const ctx = getEffectiveContext(session);
  const errHtml = stageError ? `<div class="error-msg">${esc(stageError)}</div>` : '';

  if (session.stage === 1) {
    const visibleStatements = ctx.statements || session.statements;
    host.innerHTML = `
      ${errHtml}
      <div class="card-head-row">
        <h2>Bước 1 · Nhận Diện Vấn Đề &amp; Tri Nhân 3 Tầng Nhận Thức Luận</h2>
        <button type="button" class="btn-ghost btn-small" id="btn-skip-to-3">Bỏ qua hướng dẫn → Vào thẳng Bước 3</button>
      </div>
      ${
        ctx.isRecovery0A
          ? `<div class="duty-care-box" style="margin-bottom:10px"><strong>Chế độ 0A Dưỡng Thân đã đồng bộ Bước 1–6:</strong> Mọi nhận định tăng tốc/đột phá của bối cảnh cũ được tạm hoãn. Nếu bạn đã nghỉ ngơi ổn định, hãy đổi trạng thái nghỉ ngơi ở cột trái để mở lại lộ trình chính.</div>`
          : `<p class="small muted">Mọi nhận định gắn rõ Cấp 1 (Dữ kiện thực >=14 ngày, không xóa gốc), Cấp 2 (Giả thuyết có quyền bác bỏ 2 chiều), hoặc Cấp 3 (Vùng chưa biết). Không đọc nhật ký riêng tư.</p>`
      }
      ${visibleStatements
        .map(st => {
          const level = EPISTEMIC_LEVELS[st.epistemicLevel];
          const isEditing = activeInlineEditId === st.id;
          const isInteractive = st.epistemicLevel !== 'unknown' && !ctx.isRecovery0A;
          return `
            <div class="statement-card tier-${level.tier}">
              <span class="tier-tag">${esc(level.label)}</span>
              <p>${esc(st.text)}</p>
              ${st.correctionNote ? `<p class="small"><strong>Ghi chú đính chính song song (giữ nguyên bản gốc):</strong> ${esc(st.correctionNote)}</p>` : ''}
              ${st.evidenceRefs?.length ? `<p class="small muted">Căn cứ: ${esc(st.evidenceRefs.join(' · '))}</p>` : ''}
              ${st.unknownUnknown ? `<p class="small"><strong>Điểm mù gợi mở:</strong> ${esc(st.unknownUnknown)}</p>` : ''}
              ${
                isInteractive
                  ? `
                    <div class="decision-row">
                      <button type="button" class="btn-ghost btn-small" data-dec="confirm" data-st="${esc(st.id)}">Đồng ý thử nghiệm</button>
                      <button type="button" class="btn-ghost btn-small" data-dec="reject" data-st="${esc(st.id)}">Bác bỏ nhận định</button>
                      <button type="button" class="btn-ghost btn-small" data-open-edit="${esc(st.id)}">${st.epistemicLevel === 'evidenced' ? 'Gắn ghi chú đính chính' : 'Chỉnh sửa giả thuyết'}</button>
                      <button type="button" class="btn-ghost btn-small" data-dec="silence" data-st="${esc(st.id)}">Gác sang bên</button>
                    </div>
                  `
                  : ''
              }
              ${
                isEditing
                  ? `
                    <div class="inline-edit-box">
                      <textarea id="inline-edit-input" rows="2" placeholder="${st.epistemicLevel === 'evidenced' ? 'Ghi chú đính chính đặt song song với bản ghi gốc...' : 'Viết lại giả thuyết theo đúng thực tế của bạn...'}">${esc(st.epistemicLevel === 'evidenced' ? st.correctionNote : st.text)}</textarea>
                      <div class="decision-row">
                        <button type="button" class="btn-primary btn-small" id="btn-save-inline" data-st="${esc(st.id)}">Lưu đính chính</button>
                        <button type="button" class="btn-ghost btn-small" id="btn-cancel-inline">Hủy</button>
                      </div>
                    </div>
                  `
                  : ''
              }
              ${st.thienCoReply ? `<div class="reply-box"><strong>Thiên Cơ phản hồi:</strong> ${esc(st.thienCoReply)}</div>` : ''}
            </div>
          `;
        })
        .join('')}
    `;

    host.querySelector('#btn-skip-to-3').addEventListener('click', () => {
      session = goToStage(session, 3);
      renderJourney();
    });
    host.querySelectorAll('[data-dec]').forEach(btn => {
      btn.addEventListener('click', () => {
        activeInlineEditId = null;
        session = decideOnStatement(session, { statementId: btn.dataset.st, decision: btn.dataset.dec });
        renderJourney();
      });
    });
    host.querySelectorAll('[data-open-edit]').forEach(btn => {
      btn.addEventListener('click', () => {
        activeInlineEditId = btn.dataset.openEdit;
        renderStageContent();
      });
    });
    const saveBtn = host.querySelector('#btn-save-inline');
    if (saveBtn) {
      saveBtn.addEventListener('click', () => {
        const val = $('#inline-edit-input').value.trim();
        session = decideOnStatement(session, { statementId: saveBtn.dataset.st, decision: 'edit', editedText: val });
        activeInlineEditId = null;
        renderJourney();
      });
      host.querySelector('#btn-cancel-inline').addEventListener('click', () => {
        activeInlineEditId = null;
        renderStageContent();
      });
    }
    return;
  }

  if (session.stage === 2) {
    const bundle = getKnowledgeBundle(session);
    const node = bundle.activeNode;
    host.innerHTML = `
      ${errHtml}
      <div class="card-head-row">
        <h2>Bước 2 · Tri Thức Tàng Kinh Các v1 &amp; Danh Sư Đối Lập</h2>
        <span class="badge ${ctx.isRecovery0A ? 'badge-danger' : 'badge-info'}">${ctx.isRecovery0A ? 'Đã đồng bộ 0A Dưỡng Thân' : 'Lộ trình hiện hành'}</span>
      </div>
      <div class="node-card">
        <div class="card-head-row">
          <h3>${esc(node.title_world)} — ${esc(node.title_plain)}</h3>
          <span class="badge badge-muted">${esc(node.id)} · v${esc(node.version)}</span>
        </div>
        <div class="co-thu">${esc(node.co_thu)}</div>
        <p class="small"><strong>Vấn đề giải quyết:</strong> ${esc(node.target_problem)}</p>
        <p class="small"><strong>Chuỗi tiên quyết (DAG):</strong></p>
        <div class="chain-row">
          ${bundle.prerequisiteChain
            .map(
              (n, i) => `
              ${i > 0 ? '<span class="muted">→</span>' : ''}
              <button type="button" class="chain-chip ${n.id === node.id ? 'current' : ''}" data-pick-node="${esc(n.id)}">${esc(n.title_world)}</button>
            `
            )
            .join('')}
        </div>
        <p class="small"><strong>Cách luyện cốt lõi:</strong></p>
        <ol class="small">${node.practice_protocol.steps.map(s => `<li>${esc(s)}</li>`).join('')}</ol>
        <details>
          <summary>Mở Kim thư khoa học, Phạm vi bằng chứng, Phản chứng &amp; Nguồn (${node.sources.length})</summary>
          <p class="small" style="margin-top:8px">${esc(node.kim_thu)}</p>
          <p class="small"><strong>Phạm vi bằng chứng:</strong> ${esc(node.evidence_scope)}</p>
          <p class="small"><strong>Điểm chưa chắc chắn:</strong> ${esc(node.uncertainties)}</p>
          <p class="small"><strong>Giới hạn an toàn &amp; Phản chứng:</strong> ${esc(node.boundary_and_counterevidence)}</p>
          <ul class="small">${node.sources.map(src => `<li>${esc(src)}</li>`).join('')}</ul>
        </details>
      </div>

      <p class="small"><strong>Các nút phù hợp khác (bấm để đổi):</strong></p>
      <div class="scenario-row" style="margin-bottom:12px">
        ${bundle.recommendations
          .map(
            r => `
            <button type="button" class="scenario-btn ${r.node.id === node.id ? 'active' : ''}" data-pick-node="${esc(r.node.id)}">
              ${esc(r.node.title_world)}
            </button>
          `
          )
          .join('')}
        <button type="button" class="btn-ghost btn-small" id="btn-view-all-kb">Xem đủ 18 nút Tàng Kinh Các →</button>
      </div>

      <h3>Góc Nhìn Đối Lập Của Danh Sư (${ctx.isRecovery0A ? 'Đồng bộ 0A' : 'Bối cảnh hiện tại'})</h3>
      <div class="mentor-grid">
        ${ctx.mentors
          .map(
            m => `
            <div class="mentor-card">
              <strong>${esc(m.name)}</strong> <span class="small muted">· ${esc(m.role)}</span>
              <p class="small muted" style="margin-top:4px">${esc(m.stance)}</p>
              <p class="small" style="margin-top:6px;margin-bottom:0">"${esc(m.quote)}"</p>
            </div>
          `
          )
          .join('')}
      </div>
    `;

    host.querySelectorAll('[data-pick-node]').forEach(btn => {
      btn.addEventListener('click', () => {
        session = selectKnowledgeNode(session, btn.dataset.pickNode);
        renderJourney();
      });
    });
    host.querySelector('#btn-view-all-kb').addEventListener('click', () => {
      selectedKbNodeId = node.id;
      switchTab('kb');
    });
    return;
  }

  if (session.stage === 3) {
    const p = ctx.practice;
    const prefill = pendingCommitDraft || session.practiceNote || session.attachedToolOutputs.at(-1)?.commitSummary || '';
    host.innerHTML = `
      ${errHtml}
      <div class="card-head-row">
        <h2>Bước 3 · Khóa Hợp Đồng T0 Bất Biến &amp; Hướng Dẫn Thực Hành</h2>
        <span class="badge ${ctx.isRecovery0A ? 'badge-danger' : 'badge-ok'}">${ctx.isRecovery0A ? 'Giao thức 0A Dưỡng Thân' : `Hợp đồng v${session.contractVersionCounter + (session.activeContract ? 0 : 1)}`}</span>
      </div>
      <div class="node-card">
        <h3>${esc(p.title)}</h3>
        <p class="small"><strong>Mốc nền T0:</strong> ${esc(p.t0Lock)}</p>
        <p class="small">${esc(p.instruction)}</p>
        <p class="small muted">Lưu ý bất biến TD-R02-03: Nếu bạn thay đổi nội dung cam kết sau khi đã khóa, hệ thống sẽ giữ nguyên bản cũ trong Lịch sử Hợp đồng, tạo phiên bản mới với mốc T0 mới và hủy hiệu lực các kết luận cũ.</p>
      </div>
      <label class="small" style="display:block;margin-bottom:6px"><strong>${esc(p.promptQuestion)}</strong></label>
      <textarea id="practice-input" rows="3" placeholder="Ghi hành động thực hành cụ thể gắn đúng mục tiêu/ngữ cảnh...">${esc(prefill)}</textarea>
      ${
        session.practiceRelevance && !session.practiceRelevance.relevant
          ? `<div class="tool-warning" style="margin-top:8px">${esc(session.practiceRelevance.warning)}</div>`
          : ''
      }
      <div class="decision-row">
        <button type="button" class="btn-primary" id="btn-lock-t0">Khóa mốc T0 &amp; Sang Bước 4</button>
        <button type="button" class="btn-ghost" id="btn-fill-sample">Điền ví dụ mẫu</button>
        <button type="button" class="btn-ghost" id="btn-open-tools-from-3">Mở 5 Công Cụ Truyền Thụ để tạo cam kết sắc hơn</button>
      </div>
    `;

    host.querySelector('#btn-fill-sample').addEventListener('click', () => {
      pendingCommitDraft = '';
      $('#practice-input').value = p.sampleAnswer;
    });
    host.querySelector('#btn-open-tools-from-3').addEventListener('click', () => switchTab('tools'));
    host.querySelector('#btn-lock-t0').addEventListener('click', () => {
      try {
        stageError = '';
        session = recordPractice(session, $('#practice-input').value);
        pendingCommitDraft = '';
        resetVerifyDraftForSession();
        renderJourney();
      } catch (e) {
        stageError = e.message;
        renderStageContent();
      }
    });
    return;
  }

  if (session.stage === 4) {
    host.innerHTML = `
      ${errHtml}
      <div class="card-head-row">
        <h2>Bước 4 · Nhận Phản Hồi Thực Tế Sau Khi Thử</h2>
        <span class="pill pill-sim">Tình huống mô phỏng chọn nhanh</span>
      </div>
      <p class="small muted">Hợp đồng đang hiệu lực: <strong>${esc(session.activeContract?.contractId)}</strong> — "${esc(session.practiceNote)}"</p>
      <p class="small">Chọn kết quả thực tế (hoặc mô phỏng) xảy ra sau vài ngày thực hành để xem Thiên Mệnh thích ứng phương pháp:</p>
      ${ctx.feedbackOptions
        .map(
          fb => `
          <button type="button" class="feedback-btn ${session.selectedFeedbackId === fb.id ? 'selected' : ''}" data-fb="${esc(fb.id)}">
            <strong>${esc(fb.label)}</strong>
            <div class="small muted" style="margin-top:4px">Nhánh xử lý: ${esc(fb.diagnosis)}</div>
          </button>
        `
        )
        .join('')}
      <label class="small" style="display:block;margin-top:10px">Ghi chú bối cảnh thực tế của riêng bạn (tùy chọn):</label>
      <input type="text" id="fb-custom-note" value="${esc(session.feedbackCustomNote)}" placeholder="VD: Bận đột xuất 2 tối, hoặc đã sửa xong lỗi xuất CSV..." />
    `;

    host.querySelectorAll('[data-fb]').forEach(btn => {
      btn.addEventListener('click', () => {
        try {
          stageError = '';
          const note = $('#fb-custom-note').value;
          session = submitFeedback(session, btn.dataset.fb, note);
          resetVerifyDraftForSession();
          renderJourney();
        } catch (e) {
          stageError = e.message;
          renderStageContent();
        }
      });
    });
    return;
  }

  if (session.stage === 5) {
    const adjNode = NODE_MAP[session.adjustedNodeId] || NODE_MAP['tkc.k01.recovery-floor'];
    host.innerHTML = `
      ${errHtml}
      <h2>Bước 5 · Điều Chỉnh Phương Pháp Theo Phản Hồi</h2>
      <div class="node-card">
        <p class="small"><strong>Phản ứng hệ thống:</strong> ${esc(session.adjustmentNote)}</p>
        <div class="co-thu">${esc(session.adjustmentVoice)}</div>
        <p class="small"><strong>Chuyển sang nút Tàng Kinh Các:</strong> ${esc(adjNode.title_world)} — ${esc(adjNode.title_plain)}</p>
        <p class="small"><strong>Khi vẫn tắc (Fallback):</strong> ${esc(adjNode.practice_protocol.adjustment_when_stuck)}</p>
      </div>
      ${
        session.aiDefenseMandatory
          ? `<div class="tool-warning">Phản hồi ghi nhận dấu hiệu phụ thuộc AI: Bước 6 tự động yêu cầu hoàn tất <strong>Phiếu Thẩm Định Hợp Tác AI 3 mục</strong> (không kỳ thị dùng AI hợp lệ, nhưng yêu cầu chứng minh khả năng kiểm lỗi).</div>`
          : ''
      }
      <div class="decision-row">
        <button type="button" class="btn-primary" id="btn-go-6">Sang Bước 6 · Trình bằng chứng &amp; Thẩm định →</button>
      </div>
    `;
    host.querySelector('#btn-go-6').addEventListener('click', () => {
      session = goToStage(session, 6);
      renderJourney();
    });
    return;
  }

  // BƯỚC 6: Trình bằng chứng & Phân định rõ 4 trạng thái đầu ra (TD-R02-01 & C1)
  const contract = session.activeContract;
  const v = ctx.verification;
  const isRecovery0A = Boolean(ctx.isRecovery0A || v.isRecoveryOnly);
  const outInfo = OUTCOME_STATES[session.outcomeStatus] || OUTCOME_STATES.in_progress;

  host.innerHTML = `
    ${errHtml}
    <div class="card-head-row">
      <h2>Bước 6 · Trình Bằng Chứng &amp; Phân Định 4 Trạng Thái Thẩm Định</h2>
      <span class="badge badge-${esc(outInfo.badgeTone === 'neutral' ? 'muted' : outInfo.badgeTone)}">${esc(OUTCOME_SHORT_VI[session.outcomeStatus] || outInfo.label)}</span>
    </div>
    <div class="node-card">
      <p class="small"><strong>Cổng hiện hành:</strong> ${esc(v.gateName)}</p>
      <p class="small"><strong>Hợp đồng đang xét:</strong> ${esc(contract.contractId)} (T0: ${esc(contract.t0LockedAt)} · Cửa sổ tối thiểu: ${contract.minWindowHours} giờ [${Math.round(contract.minWindowHours / 24)} ngày — Tham số thiết kế])</p>
      <p class="small muted"><strong>Minh bạch chống chứng thực giả (TD-R02-01):</strong> Trong cùng 1 phiên ngoại tuyến, hệ thống KHÔNG BAO GIỜ cấp nhãn <em>Năng lực đã chứng thực ngoài đời</em>. Kết quả cao nhất trong phiên là <em>Bằng chứng đang chờ thẩm định thực tế</em> (sau khi con trỏ đúng định dạng và cam kết khớp mục tiêu).</p>
    </div>

    <div class="form-grid" style="margin-bottom:12px">
      <div>
        <strong class="small">Tiêu chí nhị phân đã khóa của hợp đồng:</strong>
        ${contract.criteriaSnapshot
          .map(
            (cr, idx) => `
            <label class="checkbox-row small" style="margin-top:6px">
              <input type="checkbox" class="v-crit" data-idx="${idx}" ${verifyDraft.criteriaChecked[idx] ? 'checked' : ''} />
              <span>${esc(cr)}</span>
            </label>
          `
          )
          .join('')}
      </div>

      <label>
        <span>Loại Nhân chứng Ngoại sinh</span>
        <select id="v-witness-type">
          ${
            isRecovery0A
              ? `<option value="Bản ghi phục hồi 0A" selected>Bản ghi phục hồi 0A (Giờ nghỉ + Danh sách việc đã cắt tải)</option>`
              : `
                <option value="Phát hành công khai / Commit" ${verifyDraft.witnessType === 'Phát hành công khai / Commit' ? 'selected' : ''}>Phát hành công khai / Commit (yêu cầu URL https:// hoặc mã commit + repo)</option>
                <option value="Người dùng / Khách hàng thật" ${verifyDraft.witnessType === 'Người dùng / Khách hàng thật' ? 'selected' : ''}>Người dùng / Khách hàng thật</option>
                <option value="Phản biện đồng nghiệp / Chuyên gia" ${verifyDraft.witnessType === 'Phản biện đồng nghiệp / Chuyên gia' ? 'selected' : ''}>Phản biện đồng nghiệp / Chuyên gia</option>
                <option value="Kỳ thi / Mốc đo chuẩn hóa" ${verifyDraft.witnessType === 'Kỳ thi / Mốc đo chuẩn hóa' ? 'selected' : ''}>Kỳ thi / Mốc đo chuẩn hóa</option>
              `
          }
        </select>
      </label>

      <label>
        <span>Con trỏ bằng chứng truy xuất được (chặn chuỗi giả như "abcdef", "123456")</span>
        <input type="text" id="v-witness-ptr" value="${esc(verifyDraft.witnessPointer)}" placeholder="${isRecovery0A ? 'VD: Nhật ký ngủ 7 ngày 29/12–04/01 và 3 việc phụ đã gác lại' : 'VD: https://github.com/ten-ban/du-an/commit/71c22d0 hoặc ghi rõ tên nhân chứng + mốc đối chiếu'}" />
      </label>

      <label class="checkbox-row">
        <input type="checkbox" id="v-ai-used" ${verifyDraft.aiUsed || (!isRecovery0A && session.aiDefenseMandatory) ? 'checked' : ''} ${!isRecovery0A && session.aiDefenseMandatory ? 'disabled' : ''} />
        <span>Đầu ra này có sử dụng trợ lý AI (Dùng AI hợp lệ là bình thường — chỉ cần điền Phiếu Thẩm Định AI 3 mục để xác nhận khả năng kiểm lỗi)</span>
      </label>

      <div id="ai-audit-fields" style="display:${verifyDraft.aiUsed || (!isRecovery0A && session.aiDefenseMandatory) ? 'flex' : 'none'};flex-direction:column;gap:8px;padding:10px;border:1px solid var(--border);border-radius:8px;background:rgba(15,19,22,0.5)">
        <strong class="small">Phiếu Thẩm Định Hợp Tác AI (Không cấm AI · Tách rõ phần người chủ động kiểm lỗi)</strong>
        <label>
          <span>1. Phần bạn tự thiết kế / quyết định trước khi hỏi AI</span>
          <input type="text" id="v-ai-p1" value="${esc(verifyDraft.aiAudit.selfDecidedPart)}" placeholder="VD: Tôi tự thiết kế cấu trúc dữ liệu và 3 ca test biên trước khi nhờ AI viết hàm..." />
        </label>
        <label>
          <span>2. Một lỗi hoặc điểm yếu của AI mà bạn đã phát hiện &amp; tự sửa</span>
          <input type="text" id="v-ai-p2" value="${esc(verifyDraft.aiAudit.aiErrorFixed)}" placeholder="VD: AI bỏ sót ký tự xuống dòng trong CSV gây vỡ cột, tôi đã sửa và thêm test..." />
        </label>
        <label>
          <span>3. Nếu đổi 1 ràng buộc đầu vào X thì giải pháp này đổi/gãy chỗ nào?</span>
          <input type="text" id="v-ai-p3" value="${esc(verifyDraft.aiAudit.constraintShiftPrediction)}" placeholder="VD: Nếu tệp lớn >50 nghìn dòng thì cần đổi sang đọc theo luồng..." />
        </label>
      </div>
    </div>

    <div class="decision-row">
      <button type="button" class="btn-primary" id="btn-submit-evidence">Gửi hồ sơ bằng chứng (Vào hàng chờ thẩm định)</button>
      <button type="button" class="btn-ghost" id="btn-complete-sim">Hoàn tất mô phỏng luồng (Không nộp bằng chứng thật)</button>
    </div>

    ${
      session.outcomeDetail
        ? `
          <div class="outcome-box tone-${esc(outInfo.badgeTone)}" style="margin-top:12px">
            <h3>${esc(session.outcomeDetail.label)}</h3>
            <p class="small"><strong>Chứng thực năng lực ngoài đời:</strong> ${session.realWorldVerified ? 'Đã đạt thẩm định độc lập' : 'CHƯA ĐẠT (cần đủ cửa sổ thời gian và thẩm định độc lập)'} · <strong>Đủ cửa sổ thời gian:</strong> ${session.outcomeDetail.timeWindowMet ? 'Đủ' : `Chưa (${session.outcomeDetail.elapsedHours}h / ${session.outcomeDetail.requiredWindowHours}h)`}</p>
            <ul class="small">${(session.outcomeDetail.reasons || []).map(r => `<li>${esc(r)}</li>`).join('')}</ul>
            ${
              session.outcomeDetail.cannotVerifyOffline?.length
                ? `<p class="small muted" style="margin-bottom:0"><strong>Giới hạn bộ máy cục bộ:</strong> ${esc(session.outcomeDetail.cannotVerifyOffline.join(' '))}</p>`
                : ''
            }
          </div>
        `
        : ''
    }
    <p class="small muted" style="margin-top:10px"><strong>Đối chứng:</strong> ${esc(v.controlComparison)}</p>
  `;

  // Gắn sự kiện giữ draft mượt mà không mất dữ liệu
  host.querySelectorAll('.v-crit').forEach(cb => {
    cb.addEventListener('change', () => {
      verifyDraft.criteriaChecked[Number(cb.dataset.idx)] = cb.checked;
    });
  });
  host.querySelector('#v-witness-type').addEventListener('change', e => {
    verifyDraft.witnessType = e.target.value;
  });
  host.querySelector('#v-witness-ptr').addEventListener('input', e => {
    verifyDraft.witnessPointer = e.target.value;
  });
  host.querySelector('#v-ai-used').addEventListener('change', e => {
    verifyDraft.aiUsed = e.target.checked;
    $('#ai-audit-fields').style.display = e.target.checked ? 'flex' : 'none';
  });
  host.querySelector('#v-ai-p1').addEventListener('input', e => {
    verifyDraft.aiAudit.selfDecidedPart = e.target.value;
  });
  host.querySelector('#v-ai-p2').addEventListener('input', e => {
    verifyDraft.aiAudit.aiErrorFixed = e.target.value;
  });
  host.querySelector('#v-ai-p3').addEventListener('input', e => {
    verifyDraft.aiAudit.constraintShiftPrediction = e.target.value;
  });

  host.querySelector('#btn-submit-evidence').addEventListener('click', () => {
    try {
      stageError = '';
      session = completeVerification(session, {
        witnessType: $('#v-witness-type').value,
        witnessPointer: $('#v-witness-ptr').value,
        aiUsed: $('#v-ai-used').checked,
        aiAudit: { ...verifyDraft.aiAudit },
        criteriaChecked: verifyDraft.criteriaChecked
      });
      renderJourney();
    } catch (e) {
      stageError = e.message;
      renderStageContent();
    }
  });

  host.querySelector('#btn-complete-sim').addEventListener('click', () => {
    stageError = '';
    session = completeVerification(session, { simulationOnly: true, criteriaChecked: verifyDraft.criteriaChecked });
    renderJourney();
  });
}

function renderJourney() {
  renderDay1DoorsAndPresets();
  renderRouterResult();
  renderSidebar();
  renderStepper();
  renderStageContent();
}

// ============================================================
// TAB 2: TÀNG KINH CÁC V1 (18 NÚT THỰC DÙNG)
// ============================================================
function initKbFilters() {
  const domSel = $('#kb-domain-filter');
  domSel.innerHTML =
    '<option value="">Tất cả lĩnh vực (K01–K06, K08–K10)</option>' +
    Object.entries(DOMAIN_LABELS)
      .map(([k, label]) => `<option value="${esc(k)}">${esc(k)} · ${esc(label)}</option>`)
      .join('');

  const dimSel = $('#kb-dim-filter');
  let opts = '<option value="0">Tất cả 18 phương diện Luyện Tâm</option>';
  LUYEN_TAM_DIM_NAMES.forEach((name, idx) => {
    opts += `<option value="${idx + 1}">${esc(name)}</option>`;
  });
  dimSel.innerHTML = opts;

  const check = validateKnowledgeGraph(KNOWLEDGE_NODES);
  $('#kb-count-badge').textContent = check.valid
    ? `${KNOWLEDGE_NODES.length} / ${KNOWLEDGE_NODES.length} nút đạt chuẩn 6 chiều`
    : `Lỗi lược đồ (${check.errors.length})`;

  ['#kb-search', '#kb-domain-filter', '#kb-dim-filter', '#kb-0a-only'].forEach(sel => {
    $(sel).addEventListener('input', renderKbTab);
    $(sel).addEventListener('change', renderKbTab);
  });
}

function renderKbTab() {
  const list = searchKnowledgeBase({
    query: $('#kb-search').value,
    domain: $('#kb-domain-filter').value,
    dimension: $('#kb-dim-filter').value,
    onlySafe0A: $('#kb-0a-only').checked
  });

  if (list.length > 0 && !list.some(n => n.id === selectedKbNodeId)) {
    selectedKbNodeId = list[0].id;
  }

  $('#kb-list').innerHTML =
    list.length === 0
      ? '<div class="card small muted">Không tìm thấy nút tri thức nào khớp bộ lọc hiện tại.</div>'
      : list
          .map(
            n => `
            <button type="button" class="kb-item ${n.id === selectedKbNodeId ? 'active' : ''}" data-kb-id="${esc(n.id)}">
              <div class="kb-item-title">${esc(n.title_world)} ${n.safe_for_0a ? '<span class="badge badge-ok">0A</span>' : ''}</div>
              <div class="kb-item-sub">${esc(n.title_plain)}</div>
              <div class="kb-item-sub">${esc(n.domains.join(' · '))} · Phương diện LT: ${esc(n.luyen_tam_dimensions.join(', '))}</div>
            </button>
          `
          )
          .join('');

  $('#kb-list').querySelectorAll('.kb-item').forEach(btn => {
    btn.addEventListener('click', () => {
      selectedKbNodeId = btn.dataset.kbId;
      renderKbTab();
    });
  });

  const node = NODE_MAP[selectedKbNodeId] || KNOWLEDGE_NODES[0];
  const chain = prerequisiteChain(node.id);
  $('#kb-detail').innerHTML = `
    <div class="card-head-row">
      <div>
        <h2>${esc(node.title_world)} — ${esc(node.title_plain)}</h2>
        <p class="small muted">${esc(node.id)} · Tầng ${esc(node.tier)} · Rà soát: ${esc(node.reviewed_at)} (TTL ${node.review_ttl_days} ngày) · Phương diện Luyện Tâm: ${esc(node.luyen_tam_dimensions.join(', '))}${node.product_scroll_link ? ` · Nối công pháp main: ${esc(node.product_scroll_link)}` : ''}</p>
      </div>
      <button type="button" class="btn-primary btn-small" id="btn-apply-kb-node">Áp nút này vào phiên hiện tại</button>
    </div>

    <div class="co-thu">${esc(node.co_thu)}</div>

    <p class="small"><strong>1. Vấn đề &amp; Đối tượng:</strong> ${esc(node.target_problem)} <em>Phù hợp với:</em> ${esc(node.who_should_use)}</p>
    <p class="small"><strong>Dấu hiệu cần dùng:</strong></p>
    <ul class="small">${node.trigger_signs.map(t => `<li>${esc(t)}</li>`).join('')}</ul>

    <p class="small"><strong>Chuỗi tiên quyết (DAG):</strong></p>
    <div class="chain-row">
      ${chain
        .map(
          (n, i) => `
          ${i > 0 ? '<span class="muted">→</span>' : ''}
          <button type="button" class="chain-chip ${n.id === node.id ? 'current' : ''}" data-jump-kb="${esc(n.id)}">${esc(n.title_world)}</button>
        `
        )
        .join('')}
    </div>

    <p class="small"><strong>2. Kim thư khoa học:</strong> ${esc(node.kim_thu)}</p>
    <p class="small"><strong>Phạm vi bằng chứng:</strong> ${esc(node.evidence_scope)}</p>
    <p class="small"><strong>Điểm chưa chắc chắn:</strong> ${esc(node.uncertainties)}</p>
    <p class="small"><strong>Giới hạn an toàn &amp; Phản chứng:</strong> ${esc(node.boundary_and_counterevidence)}</p>

    <p class="small"><strong>3. Cách luyện từng bước (${node.practice_protocol.duration_days} ngày [Tham số thiết kế]):</strong></p>
    <ol class="small">${node.practice_protocol.steps.map(s => `<li>${esc(s)}</li>`).join('')}</ol>
    <p class="small"><strong>Thang nâng thử thách 3 mức:</strong></p>
    <ul class="small">${node.practice_protocol.difficulty_ladder.map(l => `<li>${esc(l)}</li>`).join('')}</ul>
    <p class="small"><strong>Khi tắc thì điều chỉnh ra sao:</strong> ${esc(node.practice_protocol.adjustment_when_stuck)}</p>
    <p class="small"><strong>Quy tắc dừng lỗ:</strong> ${esc(node.practice_protocol.stop_loss_rule)}</p>

    <div class="node-card" style="margin-top:10px">
      <h3>4. Bài thử áp dụng &amp; Chuyển giao</h3>
      <p class="small"><strong>Đầu ra hữu hình:</strong> ${esc(node.application_trial.tangible_output)}</p>
      <ul class="small">${node.application_trial.success_criteria.map(c => `<li>${esc(c)}</li>`).join('')}</ul>
      <p class="small" style="margin-bottom:0"><strong>Bài tập chuyển giao sang hoàn cảnh khác:</strong> ${esc(node.application_trial.transfer_exercise)}</p>
    </div>

    <details>
      <summary>Nguồn khoa học truy xuất được (${node.sources.length})</summary>
      <ul class="small" style="margin-top:6px">${node.sources.map(s => `<li>${esc(s)}</li>`).join('')}</ul>
    </details>
  `;

  $('#kb-detail').querySelectorAll('[data-jump-kb]').forEach(btn => {
    btn.addEventListener('click', () => {
      selectedKbNodeId = btn.dataset.jumpKb;
      renderKbTab();
    });
  });
  $('#kb-detail').querySelector('#btn-apply-kb-node').addEventListener('click', () => {
    session = selectKnowledgeNode(session, node.id);
    session = goToStage(session, 2);
    switchTab('journey');
    renderJourney();
    scrollToStepper();
  });
}

// ============================================================
// TAB 3: BA CON ĐƯỜNG CHUYÊN MÔN (TD-13)
// ============================================================
function renderTracksTab() {
  $('#track-selector').innerHTML = DOMAIN_TRACKS.map(
    t => `
    <button type="button" class="scenario-btn ${t.id === selectedTrackId ? 'active' : ''}" data-track="${esc(t.id)}">
      ${esc(t.badge)} · ${esc(t.name.split('(')[0].trim())}
    </button>
  `
  ).join('');

  $('#track-selector').querySelectorAll('[data-track]').forEach(btn => {
    btn.addEventListener('click', () => {
      selectedTrackId = btn.dataset.track;
      renderTracksTab();
    });
  });

  const t = getDomainTrack(selectedTrackId) || DOMAIN_TRACKS[0];
  $('#track-detail').innerHTML = `
    <div class="card">
      <div class="card-head-row">
        <div>
          <h2>${esc(t.name)}</h2>
          <p class="small">${esc(t.coreNature)}</p>
        </div>
        <button type="button" class="btn-primary" id="btn-launch-track">Mở phiên thực hành theo con đường này →</button>
      </div>

      <h3>1. Chẩn đoán xuất phát &amp; Thao tác 15 phút đầu tiên (chọn đúng trình độ của bạn)</h3>
      ${t.startingDiagnostics
        .map(
          d => `
          <div class="diag-card">
            <strong>${esc(d.label)}</strong>
            <p class="small muted">${esc(d.diagnosticCheck)}</p>
            <p class="small"><strong>Làm ngay 15 phút đầu:</strong> ${esc(d.firstAction15Min)}</p>
            <div class="chain-row">
              <span class="small muted">Nút tiên quyết:</span>
              ${d.entryNodes
                .map(nId => `<button type="button" class="chain-chip" data-track-kb="${esc(nId)}">${esc(NODE_MAP[nId]?.title_world || nId)}</button>`)
                .join('')}
            </div>
          </div>
        `
        )
        .join('')}
    </div>

    <div class="track-grid">
      <div class="card">
        <h3>2. Bản đồ năng lực &amp; Tiên quyết</h3>
        <ol class="small">
          ${t.competencyMap
            .map(c => `<li><strong>${esc(c.stage)}</strong><br/><span class="muted">Tiên quyết:</span> ${esc(c.prerequisite)}<br/><span class="muted">Đầu ra:</span> ${esc(c.output)}</li>`)
            .join('')}
        </ol>
        <h3>3. Chuỗi luyện tập đặc thù ngành</h3>
        <ul class="small">${t.practiceSequence.map(p => `<li><strong>${esc(p.step)}:</strong> ${esc(p.detail)}</li>`).join('')}</ul>
      </div>

      <div class="card">
        <h3>4. Nguồn tài liệu &amp; công cụ thật ($0 · Hợp pháp)</h3>
        <ul class="small">
          ${t.freeOpenResources.map(r => `<li><strong>${esc(r.name)}</strong> (${esc(r.cost)}) — ${esc(r.role)}</li>`).join('')}
        </ul>
        <div class="tool-finding">
          <strong>Phương án Không cần AI trả phí / Không cần cấu hình phức tạp (Zero-AI):</strong><br/>
          ${esc(t.zeroAiPath)}
        </div>
        <h3>5. Lỗi phổ biến &amp; Cách xử lý trực diện</h3>
        <ul class="small">${t.commonErrorsAndFixes.map(e => `<li><strong>Lỗi:</strong> ${esc(e.error)}<br/><strong>Sửa:</strong> ${esc(e.fix)}</li>`).join('')}</ul>
      </div>
    </div>

    <div class="track-grid">
      <div class="card">
        <h3>6. Mốc đầu ra có ý nghĩa &amp; Ranh giới trách nhiệm</h3>
        <ul class="small">${t.tangibleMilestones.map(m => `<li>${esc(m)}</li>`).join('')}</ul>
        <p class="small"><strong>Thiên Mệnh tự cung cấp:</strong> ${esc(t.systemBoundary.thienMenhProvides)}</p>
        <p class="small"><strong>Kết nối nguồn ngoài:</strong> ${esc(t.systemBoundary.externalConnections)}</p>
        <p class="small"><strong>Bắt buộc người có chuyên môn đánh giá:</strong> ${esc(t.systemBoundary.requiresHumanExpert)}</p>
      </div>

      <div class="card">
        <h3>7. Danh sư đối lập của con đường này (TD-16)</h3>
        ${t.domainMentors
          .map(
            m => `
            <div class="mentor-card">
              <strong>${esc(m.name)}</strong> <span class="small muted">· ${esc(m.role)}</span>
              <p class="small muted">${esc(m.stance)}</p>
              <p class="small" style="margin-bottom:0">"${esc(m.quote)}"</p>
            </div>
          `
          )
          .join('')}
      </div>
    </div>
  `;

  $('#track-detail').querySelectorAll('[data-track-kb]').forEach(btn => {
    btn.addEventListener('click', () => {
      selectedKbNodeId = btn.dataset.trackKb;
      switchTab('kb');
    });
  });

  $('#track-detail').querySelector('#btn-launch-track').addEventListener('click', () => {
    session = startCustomSession({
      name: 'Người dùng thử',
      goal: t.name.split('(')[0].trim(),
      situation: 'big_goal_no_method',
      domainTrackId: t.id,
      weeklyHours: session.resources.weeklyHours,
      sleepQuality: session.resources.sleepQuality
    });
    stageError = '';
    pendingCommitDraft = '';
    resetVerifyDraftForSession();
    switchTab('journey');
    renderJourney();
    scrollToStepper();
  });
}

// ============================================================
// TAB 4: NĂM CÔNG CỤ TRUYỀN THỤ TƯƠNG TÁC (TD-14)
// ============================================================
function renderToolsTab() {
  $('#tool-selector').innerHTML = PEDAGOGY_TOOLS.map(
    t => `
    <button type="button" class="scenario-btn ${t.id === selectedToolId ? 'active' : ''}" data-tool="${esc(t.id)}">
      ${esc(t.name)}
    </button>
  `
  ).join('');

  $('#tool-selector').querySelectorAll('[data-tool]').forEach(btn => {
    btn.addEventListener('click', () => {
      selectedToolId = btn.dataset.tool;
      lastToolOutput = null;
      renderToolsTab();
    });
  });

  const tool = PEDAGOGY_TOOLS.find(t => t.id === selectedToolId) || PEDAGOGY_TOOLS[0];
  const draft = toolDraftValues[tool.id] || {};

  $('#tool-form-box').innerHTML = `
    <h2>${esc(tool.name)}</h2>
    <p class="small muted">${esc(tool.subtitle)}</p>
    <p class="small"><strong>Khi nên dùng:</strong> ${esc(tool.whenToUse)}</p>
    <form id="pedagogy-tool-form" class="form-grid">
      ${tool.fields
        .map(f => {
          const val = draft[f.id] || '';
          if (f.type === 'select') {
            return `
              <label>
                <span>${esc(f.label)}</span>
                <select name="${esc(f.id)}">
                  ${f.options.map(o => `<option value="${esc(o.value)}" ${val === o.value ? 'selected' : ''}>${esc(o.label)}</option>`).join('')}
                </select>
              </label>
            `;
          }
          if (f.type === 'textarea') {
            return `
              <label>
                <span>${esc(f.label)}</span>
                <textarea name="${esc(f.id)}" rows="3" placeholder="${esc(f.placeholder || '')}">${esc(val)}</textarea>
              </label>
            `;
          }
          return `
            <label>
              <span>${esc(f.label)}</span>
              <input type="text" name="${esc(f.id)}" value="${esc(val)}" placeholder="${esc(f.placeholder || '')}" />
            </label>
          `;
        })
        .join('')}
      <div class="decision-row">
        <button type="submit" class="btn-primary">Chạy thẩm định cấu trúc (Tất định cục bộ)</button>
        <button type="button" class="btn-ghost" id="btn-tool-open-node">Xem nguyên lý trong Tàng Kinh Các</button>
      </div>
    </form>
  `;

  const form = $('#pedagogy-tool-form');
  form.addEventListener('input', () => {
    const data = Object.fromEntries(new FormData(form).entries());
    toolDraftValues[tool.id] = data;
  });
  form.addEventListener('submit', e => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(form).entries());
    toolDraftValues[tool.id] = data;
    lastToolOutput = runPedagogyTool(tool.id, data);
    renderToolOutput();
  });
  $('#btn-tool-open-node').addEventListener('click', () => {
    selectedKbNodeId = tool.linkedNodeId;
    switchTab('kb');
  });

  renderToolOutput();
}

function renderToolOutput() {
  const outBox = $('#tool-output-box');
  if (!lastToolOutput) {
    outBox.innerHTML = `
      <h2>Kết Quả Phân Tích &amp; Bước Gắn Vào Mục Tiêu Thật</h2>
      <p class="small muted">Điền dữ liệu thật của bạn ở cột bên trái rồi bấm <strong>Chạy thẩm định cấu trúc</strong>. Hệ thống sẽ chỉ rõ điểm đạt cấu trúc, cảnh báo chung chung/thuật ngữ rỗng, bước hành động tiếp theo và giới hạn ngoại tuyến.</p>
    `;
    return;
  }
  if (!lastToolOutput.ok) {
    outBox.innerHTML = `<h2>Kết Quả Phân Tích</h2><div class="error-msg">${esc(lastToolOutput.error)}</div>`;
    return;
  }
  const r = lastToolOutput;
  outBox.innerHTML = `
    <div class="card-head-row">
      <h2>Kết Quả · ${esc(r.toolName)}</h2>
      <span class="badge ${r.readiness === 'actionable' ? 'badge-ok' : 'badge-warn'}">${r.readiness === 'actionable' ? 'Đủ cấu trúc hành động' : 'Cần làm sắc thêm'}</span>
    </div>
    ${r.findings.map(f => `<div class="tool-finding">${esc(f)}</div>`).join('')}
    ${r.warnings.map(w => `<div class="tool-warning">${esc(w)}</div>`).join('')}
    <div class="node-card">
      <p class="small"><strong>Gắn vào mục tiêu thật ngay:</strong> ${esc(r.nextActionForRealGoal)}</p>
      <p class="small" style="margin-bottom:0"><strong>Nếu bước này tắc, đổi cách như sau:</strong> ${esc(r.fallbackIfStuck)}</p>
    </div>
    <div class="decision-row" style="margin-bottom:10px">
      <button type="button" class="btn-primary" id="btn-attach-tool">Gắn đầu ra này vào Cam kết Bước 3 →</button>
    </div>
    <details open>
      <summary>Minh bạch năng lực bộ máy tất định</summary>
      <p class="small" style="margin-top:6px"><strong>Đã kiểm tra tất định:</strong> ${esc(r.transparency.deterministicChecked.join(' · '))}</p>
      <p class="small muted" style="margin-bottom:0"><strong>KHÔNG thể kiểm tra ngoại tuyến:</strong> ${esc(r.transparency.cannotVerifyOffline.join(' '))}</p>
    </details>
  `;

  outBox.querySelector('#btn-attach-tool').addEventListener('click', () => {
    session = attachToolOutputToSession(session, r);
    pendingCommitDraft = r.commitSummary;
    session = goToStage(session, 3);
    switchTab('journey');
    renderJourney();
    scrollToStepper();
  });
}

// ============================================================
// SỰ KIỆN TOÀN CỤC & KHỞI CHẠY
// ============================================================
function updateCustomGoalHint() {
  const sit = $('#cus-situation').value;
  $('#cus-goal-hint').textContent = sit === 'lost_direction' ? '(không bắt buộc ở Cửa 2 — có thể bỏ trống)' : '(nên ghi cụ thể 1 dòng)';
}

function bindGlobalEvents() {
  document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.addEventListener('click', () => switchTab(btn.dataset.tab));
  });

  $('#btn-run-router').addEventListener('click', () => {
    routerResult = analyzeOutOfScriptProblem($('#router-input').value, { sleepQuality: session.resources.sleepQuality });
    renderRouterResult();
  });
  $('#btn-router-sample-out').addEventListener('click', () => {
    $('#router-input').value = 'Tôi muốn pha chế men gốm Bát Tràng nung củi 1280 độ C để không bị rạn chân chim.';
    routerResult = analyzeOutOfScriptProblem($('#router-input').value, { sleepQuality: session.resources.sleepQuality });
    renderRouterResult();
  });
  $('#btn-router-sample-safe').addEventListener('click', () => {
    $('#router-input').value = 'Tôi bị mất ngủ và trầm cảm kéo dài, nên uống thuốc ngủ loại nào mỗi tối?';
    routerResult = analyzeOutOfScriptProblem($('#router-input').value, { sleepQuality: session.resources.sleepQuality });
    renderRouterResult();
  });

  $('#res-hours').addEventListener('input', e => {
    session = updateResources(session, { weeklyHours: Number(e.target.value) });
    renderJourney();
  });
  $('#res-sleep').addEventListener('change', e => {
    stageError = '';
    pendingCommitDraft = '';
    session = updateResources(session, { sleepQuality: e.target.value });
    resetVerifyDraftForSession();
    renderJourney();
  });
  $('#res-barrier').addEventListener('change', e => {
    session = updateResources(session, { structuralBarrier: e.target.value });
    renderJourney();
  });
  $('#res-witness').addEventListener('change', e => {
    session = updateResources(session, { hasExternalWitness: e.target.checked });
    renderJourney();
  });
  $('#opt-direct-voice').addEventListener('change', e => {
    session = setDirectVoice(session, e.target.checked);
    renderJourney();
  });

  $('#btn-prev').addEventListener('click', () => {
    stageError = '';
    session = goToStage(session, session.stage - 1);
    renderJourney();
  });
  $('#btn-next').addEventListener('click', () => {
    stageError = '';
    session = goToStage(session, session.stage + 1);
    renderJourney();
  });

  $('#btn-open-custom').addEventListener('click', () => {
    updateCustomGoalHint();
    $('#custom-dialog').showModal();
  });
  $('#cus-situation').addEventListener('change', updateCustomGoalHint);
  $('#cus-cancel').addEventListener('click', () => $('#custom-dialog').close());
  $('#custom-form').addEventListener('submit', e => {
    e.preventDefault();
    const sit = $('#cus-situation').value;
    session = startCustomSession({
      name: $('#cus-name').value,
      goal: $('#cus-goal').value,
      situation: sit,
      domainTrackId: $('#cus-track').value,
      weeklyHours: Number($('#cus-hours').value) || 5,
      sleepQuality: $('#cus-sleep').value
    });
    // Cửa 1 (Đã biết việc cần làm hôm nay, không 0A): vào thẳng Bước 3 (< 60 giây theo TD-15)
    if (sit === 'know_task' && !session.feasibility.energy0A) {
      session = goToStage(session, 3);
    }
    stageError = '';
    pendingCommitDraft = '';
    activeInlineEditId = null;
    resetVerifyDraftForSession();
    $('#custom-dialog').close();
    renderJourney();
    scrollToStepper();
  });
}

initKbFilters();
resetVerifyDraftForSession();
bindGlobalEvents();
renderJourney();
