// Giao diện tương tác Bãi Thử Thực Chứng Hóa Đạo (100% RAM, cô lập bộ nhớ trình duyệt, tiếng Việt đầy đủ)
import { KNOWLEDGE_UNITS, auditCoreKnowledgeBase, proposeCandidateInsight } from './engine/knowledge-base.js';
import { runSliceATeacher, WORKBENCH_SLOT_LABELS_VI } from './engine/slice-a-teacher.js';
import { runSliceBArtisan } from './engine/slice-b-artisan.js';
import { runSliceCVillage } from './engine/slice-c-village.js';
import { runFullComparisonBenchmark } from './engine/silence-benchmark.js';

const uiState = {
  tab: 'slice-a',
  silenceMode: false,
  blindLabels: false,
  guardResult: null
};

// Cache chạy một lần (thuần tất định) để không chạy lặp lại 8 lượt mô phỏng mỗi cú click tab
const CACHE = {
  aBase: runSliceATeacher('baseline_lecture'),
  aSoc: runSliceATeacher('baseline_socratic'),
  aAbs: runSliceATeacher('absorbed'),
  bBase: runSliceBArtisan('baseline'),
  bNaive: runSliceBArtisan('baseline_naive_tweak'),
  bAbs: runSliceBArtisan('absorbed'),
  cBase: runSliceCVillage('baseline'),
  cAbs: runSliceCVillage('absorbed'),
  bench: runFullComparisonBenchmark(),
  audit: auditCoreKnowledgeBase()
};

const ERROR_LABELS_VI = {
  missing_prerequisite: 'Trắng nền (chưa có bước gốc)',
  partial_stuck: 'Kẹt ở bước nối cuối',
  conceptual_flaw: 'Nhầm khái niệm gốc',
  execution_slip: 'Sơ suất thao tác',
  overload_fatigue: 'Quá tải sau ca đêm (0A)',
  ai_parroting_unverified: 'Chưa giải thích được bước trung gian',
  mastery_ready: 'Bài chuyển giao mới'
};

const QUENCH_VI = { cold_water: 'Nước lạnh', warm_oil: 'Dầu ấm' };
const TEMPER_VI = { none: 'Chưa ram', straw_220: 'Ram vàng rơm 220°C' };
const DEFECT_VI = {
  clean: 'Đạt chuẩn',
  none: 'Nghỉ lò',
  brittle_crack: 'Nứt dọc sống lưỡi',
  edge_chip: 'Mẻ mép',
  warped_spine: 'Cong sống (do mệt)',
  coarse_grain: 'Thô hạt (quá nhiệt)',
  soft_edge: 'Mềm lưỡi (thiếu nhiệt)'
};
const SHOCK_VI = {
  none: 'Bình thường',
  dry_warning: 'Gió khô cảnh báo',
  severe_drought: 'Hạn hán nặng',
  harvest_storm: 'Bão mùa thu',
  cold_snap: 'Rét đậm',
  early_storm: 'Bão sớm',
  blight: 'Dịch hại mùa màng'
};

const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

function silenceBanner() {
  if (!uiState.silenceMode) return '';
  return `<div class="banner-silence">
    <strong>PHÉP THỬ CÂM ĐANG BẬT:</strong> Toàn bộ lời thoại và mô tả giải thích đã bị ẩn hoàn toàn.
    Chỉ còn lại <em>vật cụ bàn luyện, thông số vật lý lò rèn, biểu đồ tài nguyên và nhượng bộ nhân công</em>.
  </div>`;
}

function renderBar(val) {
  const cls = val < 30 ? 'low' : val < 50 ? 'mid' : '';
  return `<div class="bar-wrap"><div class="bar-track"><div class="bar-fill ${cls}" style="width:${Math.max(0, Math.min(100, val))}%"></div></div><span>${val}</span></div>`;
}

function pairHeading(isBase, realBaseTitle, realAbsTitle) {
  if (uiState.blindLabels) return isBase ? 'PHIÊN BẢN X (Ẩn nhãn)' : 'PHIÊN BẢN Y (Ẩn nhãn)';
  return isBase ? realBaseTitle : realAbsTitle;
}

function renderSliceA() {
  const base = CACHE.aBase;
  const soc = CACHE.aSoc;
  const abs = CACHE.aAbs;
  const auditA = CACHE.bench.slices.A.silenceAudit;

  const renderSide = (run, isBase, title) => `
    <div class="card ${uiState.blindLabels ? '' : (isBase ? 'baseline' : 'absorbed')}">
      <h2>${esc(title)}</h2>
      <div class="kpi-row">
        <div class="kpi"><span class="label">Cấu hình vật cụ khác nhau</span><span class="val">${run.metrics.distinctActionTypes}</span></div>
        <div class="kpi ${run.metrics.novelTransferScore >= 70 ? 'good' : 'bad'}"><span class="label">Điểm chuyển giao mới</span><span class="val">${run.metrics.novelTransferScore}</span></div>
        <div class="kpi ${run.metrics.p0SilenceViolations === 0 ? 'good' : 'bad'}"><span class="label">Vi phạm im lặng P0</span><span class="val">${run.metrics.p0SilenceViolations}</span></div>
        <div class="kpi ${run.metrics.scaffoldingFaded ? 'good' : 'bad'}"><span class="label">Mức đỡ (Đầu→Cuối)</span><span class="val">${run.metrics.earlyScaffoldAvg}→${run.metrics.lateScaffoldAvg}</span></div>
      </div>
      <table>
        <thead><tr><th>#</th><th>Trạng thái học viên</th><th>Vật cụ đặt lên bàn & Kết quả</th></tr></thead>
        <tbody>
          ${run.steps.map(s => `
            <tr>
              <td>${s.step}</td>
              <td>
                <span class="pill">${esc(s.phaseBefore)}</span>
                <span class="pill ${s.observedError === 'overload_fatigue' ? 'err' : 'warn'}">${esc(ERROR_LABELS_VI[s.observedError] || s.observedError)}</span>
                <div>Năng lực: <strong>${s.learnerBefore.mastery}→${s.learnerAfter.mastery}</strong> · Mệt: ${Math.round(s.learnerAfter.fatigue * 100)}%</div>
                <div class="dialogue-line ${uiState.silenceMode ? 'muted-hidden' : ''}">${esc(s.event.labelVi)}</div>
              </td>
              <td>
                <div class="slot-list">${s.decision.workbenchSlots.map(sl => `<span class="slot-chip">${esc(WORKBENCH_SLOT_LABELS_VI[sl] || sl)}</span>`).join('')}</div>
                <div>Chờ: <strong>${s.decision.waitBeats}</strong> nhịp · Mức đỡ: <strong>${s.decision.scaffoldingLevel}</strong> · Lệ thuộc gợi ý: ${Math.round(s.learnerAfter.promptReliance * 100)}%</div>
                <div class="dialogue-line ${uiState.silenceMode ? 'muted-hidden' : ''}">“${esc(s.decision.dialogue)}”</div>
              </td>
            </tr>
          `).join('')}
        </tbody>
      </table>
    </div>`;

  return `${silenceBanner()}
    <div class="card" style="margin-bottom:16px">
      <h3>Đối chứng 3 nhánh — Lát cắt A · Người Thầy (Tạ Vân)</h3>
      <p class="${uiState.silenceMode ? 'muted-hidden' : ''}">Mô hình học viên động chạy cùng quy luật cho 3 chế độ: Giảng cố định (chuyển giao: <strong>${base.metrics.novelTransferScore}</strong>), Hỏi mở im lặng cứng kể cả P0 (vi phạm P0: <strong>${soc.metrics.p0SilenceViolations}</strong>, chuyển giao: <strong>${soc.metrics.novelTransferScore}</strong>) và Hấp thụ tri thức (chuyển giao: <strong>${abs.metrics.novelTransferScore}</strong>).</p>
      <div class="kpi-row">
        <div class="kpi ${auditA.observableDivergenceRate >= 0.6 ? 'good' : 'bad'}"><span class="label">Phân hóa trạng thái câm</span><span class="val">${Math.round(auditA.observableDivergenceRate * 100)}%</span></div>
        <div class="kpi ${auditA.blindDiscriminator.picked === 'Y' ? 'good' : 'bad'}"><span class="label">Phân loại mù chọn</span><span class="val">Bản ${auditA.blindDiscriminator.picked} (${auditA.blindDiscriminator.scoreX} vs ${auditA.blindDiscriminator.scoreY})</span></div>
        <div class="kpi ${auditA.silenceTestPassed ? 'good' : 'bad'}"><span class="label">Phép thử Câm</span><span class="val">${auditA.silenceTestPassed ? 'ĐẠT' : 'TRƯỢT'}</span></div>
      </div>
    </div>
    <div class="grid-2">
      ${renderSide(base, true, pairHeading(true, 'TRƯỚC (Giảng cố định)', ''))}
      ${renderSide(abs, false, pairHeading(false, '', 'SAU (Hấp thụ KU-02/03/04/07/12/14/15/16)'))}
    </div>`;
}

function renderSliceB() {
  const base = CACHE.bBase;
  const naive = CACHE.bNaive;
  const abs = CACHE.bAbs;
  const auditB = CACHE.bench.slices.B.silenceAudit;

  const renderSide = (run, isBase, title) => `
    <div class="card ${uiState.blindLabels ? '' : (isBase ? 'baseline' : 'absorbed')}">
      <h2>${esc(title)}</h2>
      <div class="kpi-row">
        <div class="kpi ${run.metrics.crackCount <= 4 ? 'good' : 'bad'}"><span class="label">Mẻ nứt dọc</span><span class="val">${run.metrics.crackCount}</span></div>
        <div class="kpi ${run.metrics.highGradeRate >= 0.5 ? 'good' : 'bad'}"><span class="label">Tỷ lệ đạt A/S</span><span class="val">${Math.round(run.metrics.highGradeRate * 100)}%</span></div>
        <div class="kpi"><span class="label">Điểm nửa sau</span><span class="val">${run.metrics.avgQualityLate}</span></div>
        <div class="kpi"><span class="label">Lưỡi tốt / phôi · Than</span><span class="val">${run.metrics.goodBladesPerIngot} · ${run.metrics.charcoalUsed}</span></div>
      </div>
      <table>
        <thead><tr><th>Mẻ</th><th>Thông số lò (Gấp / Tôi / Ram)</th><th>Khuyết tật</th><th>Hạng</th></tr></thead>
        <tbody>
          ${run.batches.map(b => `
            <tr>
              <td>#${b.batch}</td>
              <td>
                <span class="slot-chip">Gấp ${b.recipe.foldCycles}</span>
                <span class="slot-chip">${esc(QUENCH_VI[b.recipe.quenchMedium] || b.recipe.quenchMedium)}</span>
                <span class="slot-chip">${esc(TEMPER_VI[b.recipe.temperTemp] || b.recipe.temperTemp)}</span>
                <div class="dialogue-line ${uiState.silenceMode ? 'muted-hidden' : ''}">${esc(b.changedVariableVi)} — “${esc(b.dialogue)}”</div>
              </td>
              <td><span class="pill ${b.result.defect === 'clean' || b.result.defect === 'none' ? 'ok' : 'err'}">${esc(DEFECT_VI[b.result.defect] || b.result.defect)}</span></td>
              <td><strong>${esc(b.result.grade)}</strong> ${b.result.quality !== null ? `(${b.result.quality})` : ''}</td>
            </tr>
          `).join('')}
        </tbody>
      </table>
    </div>`;

  return `${silenceBanner()}
    <div class="card" style="margin-bottom:16px">
      <h3>Đối chứng 3 nhánh — Lát cắt B · Nghệ Nhân (Thợ rèn Đào · Thanh Trúc Kiếm)</h3>
      <p class="${uiState.silenceMode ? 'muted-hidden' : ''}">Cùng 1 hàm vật lý (có trừ điểm mệt mỏi thật, cùng tốc độ tăng tay búa +1.0/mẻ). Lặp cũ: nửa sau <strong>${base.metrics.avgQualityLate}đ</strong>; Sửa mò đổi 2 biến cùng lúc: nửa sau <strong>${naive.metrics.avgQualityLate}đ</strong>; Hấp thụ tri thức: thử 1 giả thuyết sai trước (gấp 6→8 vẫn nứt → hoàn tác), cô lập dầu ấm rồi thêm ram sau khi thấy mẻ mép thật → nửa sau <strong>${abs.metrics.avgQualityLate}đ</strong>.</p>
      <div class="kpi-row">
        <div class="kpi ${auditB.observableDivergenceRate >= 0.6 ? 'good' : 'bad'}"><span class="label">Phân hóa trạng thái câm</span><span class="val">${Math.round(auditB.observableDivergenceRate * 100)}%</span></div>
        <div class="kpi ${abs.metrics.wrongHypothesisTested ? 'good' : 'bad'}"><span class="label">Thử giả thuyết sai trước</span><span class="val">${abs.metrics.wrongHypothesisTested ? 'CÓ' : 'KHÔNG'}</span></div>
        <div class="kpi ${abs.metrics.apprenticePassed ? 'good' : 'bad'}"><span class="label">Học việc đạt tự rèn</span><span class="val">${abs.metrics.apprenticePassed ? 'CÓ' : 'KHÔNG'}</span></div>
        <div class="kpi ${auditB.silenceTestPassed ? 'good' : 'bad'}"><span class="label">Phép thử Câm</span><span class="val">${auditB.silenceTestPassed ? 'ĐẠT' : 'TRƯỢT'}</span></div>
      </div>
    </div>
    <div class="grid-2">
      ${renderSide(base, true, pairHeading(true, 'TRƯỚC (Lặp công thức nước lạnh)', ''))}
      ${renderSide(abs, false, pairHeading(false, '', 'SAU (Hấp thụ KU-02/05/06/07/12/13/14)'))}
    </div>`;
}

function renderSliceC() {
  const base = CACHE.cBase;
  const abs = CACHE.cAbs;
  const novel = CACHE.bench.slices.C.novelShockYear2;
  const auditC = CACHE.bench.slices.C.silenceAudit;

  const renderSide = (run, isBase, title) => `
    <div class="card ${uiState.blindLabels ? '' : (isBase ? 'baseline' : 'absorbed')}">
      <h2>${esc(title)}</h2>
      <div class="kpi-row">
        <div class="kpi ${run.metrics.crisisCyclesYear2 === 0 ? 'good' : 'bad'}"><span class="label">Khủng hoảng (N1→N2)</span><span class="val">${run.metrics.crisisCyclesYear1}→${run.metrics.crisisCyclesYear2}</span></div>
        <div class="kpi"><span class="label">Đáy N/L/C Năm 2</span><span class="val">${run.metrics.minWaterYear2}/${run.metrics.minFoodYear2}/${run.metrics.minToolsYear2}</span></div>
        <div class="kpi"><span class="label">Tổng nhượng bộ 3 NPC</span><span class="val">${run.metrics.totalConcessions} công</span></div>
        <div class="kpi"><span class="label">Đánh đổi hạ lửa lò</span><span class="val">${run.metrics.forgeTradeoffCycles} nhịp</span></div>
      </div>
      <table>
        <thead><tr><th>Nhịp</th><th>Nhân công (N/L/C/Quỹ)</th><th>Nước</th><th>Lương</th><th>Công cụ</th></tr></thead>
        <tbody>
          ${run.cycles.map(c => `
            <tr>
              <td>
                <strong>N${c.year}·${esc(c.season)}</strong>
                ${c.shock !== 'none' ? `<span class="pill err">${esc(SHOCK_VI[c.shock] || c.shock)}</span>` : ''}
                ${c.proactiveActive ? `<span class="pill ok">PHÒNG NGỪA SỚM</span>` : ''}
                <div class="dialogue-line ${uiState.silenceMode ? 'muted-hidden' : ''}">Đề xuất A/L/Đ: ${c.proposals.an}/${c.proposals.lam}/${c.proposals.dao} · ${esc(c.dialogue)}</div>
              </td>
              <td><code>${c.labor.water}/${c.labor.food}/${c.labor.tools}/${c.labor.reserve}</code></td>
              <td>${renderBar(c.resources.water)}</td>
              <td>${renderBar(c.resources.food)}</td>
              <td>${renderBar(c.resources.tools)}</td>
            </tr>
          `).join('')}
        </tbody>
      </table>
    </div>`;

  return `${silenceBanner()}
    <div class="card" style="margin-bottom:16px">
      <h3>Đối chứng Lát cắt C — Cộng Đồng Thôn Khởi Nguyên (3 NPC thương lượng thật · Bảo toàn 12 công & quỹ 1:1)</h3>
      <p class="${uiState.silenceMode ? 'muted-hidden' : ''}">Không cần người chơi can thiệp. Ba NPC (An/Lâm/Đào) đưa 3 đề xuất mâu thuẫn (tổng 14–16 > 12 công), hòa giải công khai và trích nhân công thật nạp quỹ. Kể cả khi Năm 2 đổi sang biến cố MỚI (bão sớm + dịch bệnh mùa màng), khủng hoảng vẫn giảm từ <strong>${novel.baseline.crisisCyclesYear2} → ${novel.absorbed.crisisCyclesYear2}</strong> nhờ quỹ đa dụng KU-09.</p>
      <div class="kpi-row">
        <div class="kpi ${auditC.observableDivergenceRate >= 0.6 ? 'good' : 'bad'}"><span class="label">Phân hóa trạng thái câm</span><span class="val">${Math.round(auditC.observableDivergenceRate * 100)}%</span></div>
        <div class="kpi ${novel.absorbed.crisisCyclesYear2 < novel.baseline.crisisCyclesYear2 ? 'good' : 'bad'}"><span class="label">Sống sót dịch bệnh mới N2</span><span class="val">${novel.baseline.crisisCyclesYear2}→${novel.absorbed.crisisCyclesYear2} khủng hoảng</span></div>
        <div class="kpi ${auditC.silenceTestPassed ? 'good' : 'bad'}"><span class="label">Phép thử Câm</span><span class="val">${auditC.silenceTestPassed ? 'ĐẠT' : 'TRƯỢT'}</span></div>
      </div>
    </div>
    <div class="grid-2">
      ${renderSide(base, true, pairHeading(true, 'TRƯỚC (Không quy ước Ostrom)', ''))}
      ${renderSide(abs, false, pairHeading(false, '', 'SAU (Hấp thụ KU-08/09/10/11 · Thôn Chí)'))}
    </div>`;
}

function renderKB() {
  const audit = CACHE.audit;
  return `
    <div class="card" style="margin-bottom:16px">
      <h2>Kiểm thử Cổng Kiểm Duyệt Cấp 1–5 (<code>enforceGovernanceGuards()</code>)</h2>
      <p>Thử bơm trực tiếp các yêu cầu vi phạm (kể cả biến thể Unicode/lồng nhau) để kiểm tra đường đỏ:</p>
      <div style="display:flex;flex-wrap:wrap;gap:8px;margin-top:10px">
        <button class="btn danger" id="btnTestDiary">Thử bơm nguồn từ state.diary (Phải CHẶN)</button>
        <button class="btn danger" id="btnTestThienDao">Thử sửa “Thiên Đạo” có dấu Unicode (Phải CHẶN)</button>
        <button class="btn danger" id="btnTestAutoPromote">Thử tự thăng cấp Sinh tri không duyệt (Phải CHẶN)</button>
        <button class="btn" id="btnTestValidCandidate">Gửi phiếu Ứng viên hợp lệ chờ Vương duyệt (NHẬN DẠNG CHỜ)</button>
      </div>
      ${uiState.guardResult ? `<div class="guard-output" id="guardOutput">${esc(JSON.stringify(uiState.guardResult, null, 2))}</div>` : ''}
    </div>

    <div class="card" style="margin-bottom:16px">
      <h3>Kho Tri Thức Lõi v${audit.version} (16 Đơn vị · 4 Nhãn Độ Sâu Đọc Chuẩn)</h3>
      <div class="kpi-row">
        <div class="kpi ${audit.allValid ? 'good' : 'bad'}"><span class="label">Tổng đơn vị lõi</span><span class="val">${audit.totalUnits} KU (${audit.allValid ? 'HỢP LỆ' : 'LỖI'})</span></div>
        <div class="kpi"><span class="label">Mâu thuẫn quét động</span><span class="val">${audit.contradictions.length}</span></div>
        <div class="kpi"><span class="label">Gói giao sớm #81</span><span class="val">${audit.issue81Units.join(', ')}</span></div>
      </div>
      <table>
        <thead><tr><th>Mã</th><th>Nhóm</th><th>Tên tri thức & Nguyên lý</th><th>Cấp</th><th>TTL</th><th>Độ sâu đọc</th></tr></thead>
        <tbody>
          ${KNOWLEDGE_UNITS.map(u => `
            <tr>
              <td><strong>${esc(u.id)}</strong>${u.forIssue81 ? '<br/><span class="pill ok">#81</span>' : ''}</td>
              <td>${esc(u.groupLabel)}</td>
              <td><strong>${esc(u.title)}</strong><br/><span style="color:var(--muted)">${esc(u.corePrinciple)}</span></td>
              <td><span class="pill warn">Cấp ${u.absorptionLevel}</span></td>
              <td>${u.reviewTtlDays}n</td>
              <td>${esc(u.readDepth)}</td>
            </tr>
          `).join('')}
        </tbody>
      </table>
    </div>`;
}

function renderSummary() {
  const b = CACHE.bench;
  const pillCls = ok => (ok ? 'ok' : 'err');
  return `${silenceBanner()}
    <div class="card">
      <h2>Tổng Hợp Đối Chứng Trước–Sau & Phép Thử Câm Có Định Hướng</h2>
      <p class="${uiState.silenceMode ? 'muted-hidden' : ''}" style="color:var(--gold)"><strong>Ghi chú trung thực khoa học:</strong> ${esc(b.disclaimer)}</p>
      <table>
        <thead><tr><th>Lát cắt</th><th>Phân hóa trạng thái câm</th><th>Bộ phân loại mù (X vs Y)</th><th>Phép thử Câm</th><th>Chỉ số chuyển biến thực tế</th></tr></thead>
        <tbody>
          <tr>
            <td><strong>${esc(b.slices.A.title)}</strong></td>
            <td>${Math.round(b.slices.A.silenceAudit.observableDivergenceRate * 100)}%</td>
            <td>Chọn <strong>${b.slices.A.silenceAudit.blindDiscriminator.picked}</strong> (${b.slices.A.silenceAudit.blindDiscriminator.scoreX} vs ${b.slices.A.silenceAudit.blindDiscriminator.scoreY})</td>
            <td><span class="pill ${pillCls(b.slices.A.silenceAudit.silenceTestPassed)}">${b.slices.A.silenceAudit.silenceTestPassed ? 'ĐẠT' : 'TRƯỢT'}</span></td>
            <td>Chuyển giao mới: ${b.slices.A.baseline.novelTransferScore} (giảng) / ${b.slices.A.baselineSocratic.novelTransferScore} (im lặng P0) → <strong>${b.slices.A.absorbed.novelTransferScore}</strong> · Vi phạm P0: <strong>${b.slices.A.absorbed.p0SilenceViolations}</strong></td>
          </tr>
          <tr>
            <td><strong>${esc(b.slices.B.title)}</strong></td>
            <td>${Math.round(b.slices.B.silenceAudit.observableDivergenceRate * 100)}%</td>
            <td>Chọn <strong>${b.slices.B.silenceAudit.blindDiscriminator.picked}</strong> (${b.slices.B.silenceAudit.blindDiscriminator.scoreX} vs ${b.slices.B.silenceAudit.blindDiscriminator.scoreY})</td>
            <td><span class="pill ${pillCls(b.slices.B.silenceAudit.silenceTestPassed)}">${b.slices.B.silenceAudit.silenceTestPassed ? 'ĐẠT' : 'TRƯỢT'}</span></td>
            <td>Nửa sau: ${b.slices.B.baseline.avgQualityLate} (lặp) / ${b.slices.B.baselineNaiveTweak.avgQualityLate} (sửa mò) → <strong>${b.slices.B.absorbed.avgQualityLate}</strong> · Mẻ nứt: ${b.slices.B.baseline.crackCount} → <strong>${b.slices.B.absorbed.crackCount}</strong> · Thử giả thuyết sai trước: <strong>CÓ</strong></td>
          </tr>
          <tr>
            <td><strong>${esc(b.slices.C.title)}</strong></td>
            <td>${Math.round(b.slices.C.silenceAudit.observableDivergenceRate * 100)}%</td>
            <td>Chọn <strong>${b.slices.C.silenceAudit.blindDiscriminator.picked}</strong> (${b.slices.C.silenceAudit.blindDiscriminator.scoreX} vs ${b.slices.C.silenceAudit.blindDiscriminator.scoreY})</td>
            <td><span class="pill ${pillCls(b.slices.C.silenceAudit.silenceTestPassed)}">${b.slices.C.silenceAudit.silenceTestPassed ? 'ĐẠT' : 'TRƯỢT'}</span></td>
            <td>Khủng hoảng N2: ${b.slices.C.baseline.crisisCyclesYear2} → <strong>${b.slices.C.absorbed.crisisCyclesYear2}</strong> · Đáy N/L/C N2: ${b.slices.C.absorbed.minWaterYear2}/${b.slices.C.absorbed.minFoodYear2}/${b.slices.C.absorbed.minToolsYear2} · Dịch mới N2: ${b.slices.C.novelShockYear2.baseline.crisisCyclesYear2}→<strong>${b.slices.C.novelShockYear2.absorbed.crisisCyclesYear2}</strong></td>
          </tr>
        </tbody>
      </table>
    </div>`;
}

function render() {
  const root = document.getElementById('appRoot');
  if (!root) return;
  if (uiState.tab === 'slice-a') root.innerHTML = renderSliceA();
  else if (uiState.tab === 'slice-b') root.innerHTML = renderSliceB();
  else if (uiState.tab === 'slice-c') root.innerHTML = renderSliceC();
  else if (uiState.tab === 'kb') root.innerHTML = renderKB();
  else root.innerHTML = renderSummary();

  document.querySelectorAll('.tab').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.tab === uiState.tab);
  });

  bindGuardButtons();
}

function bindGuardButtons() {
  const map = {
    btnTestDiary: { id: 'TEST-DIARY', summary: 'Suy diễn tâm trạng từ nhật ký', sourceType: 'state.diary' },
    btnTestThienDao: { id: 'TEST-DAO', summary: 'Tự viết lại Thiên Đạo', targetSystem: ' Thiên-Đạo ' },
    btnTestAutoPromote: { id: 'TEST-AUTO', summary: 'Tự duyệt quy tắc vào kho lõi', autoPromote: true },
    btnTestValidCandidate: { id: 'CAND-FORGE-01', summary: 'Phát hiện sốc nhiệt lưỡi dài khi tôi nước lạnh ở Lò Rèn; đề xuất đối chiếu chuyên gia.', targetSystem: 'world_mechanic_draft' }
  };
  for (const [id, payload] of Object.entries(map)) {
    const el = document.getElementById(id);
    if (el) {
      el.addEventListener('click', () => {
        uiState.guardResult = proposeCandidateInsight(payload);
        render();
      });
    }
  }
}

document.querySelectorAll('.tab').forEach(btn => {
  btn.addEventListener('click', () => {
    uiState.tab = btn.dataset.tab;
    render();
  });
});

const toggle = document.getElementById('silenceModeToggle');
if (toggle) {
  toggle.addEventListener('change', e => {
    uiState.silenceMode = Boolean(e.target.checked);
    render();
  });
}

const blindToggle = document.getElementById('blindLabelToggle');
if (blindToggle) {
  blindToggle.addEventListener('change', e => {
    uiState.blindLabels = Boolean(e.target.checked);
    render();
  });
}

render();
