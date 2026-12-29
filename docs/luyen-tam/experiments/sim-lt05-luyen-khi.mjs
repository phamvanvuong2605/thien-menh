#!/usr/bin/env node
/**
 * THIÊN MỆNH — LUYỆN TÂM (Giai đoạn II) · LT-05 (Bản v2 sau Phản biện Độc lập)
 * Sửa triệt để các điểm yếu do Methodology & Replication Critic phát hiện:
 *   1. KHÔNG báo cáo "độ chính xác tổng thể (%)" vô nghĩa trên 10 hồ sơ tự chọn (thiếu base rate).
 *      Chỉ báo cáo kết quả kiểm định cấu trúc theo từng hồ sơ đối kháng (adversarial unit check).
 *   2. THÊM nhiễu tự khai & gian lận ngay trên các đầu vào của LT-05 v2 (kẻ gian lận cũng tự khai
 *      giờ làm thấp hơn thật và tự tích Đạt ngưỡng sàn đời sống!).
 *   3. MÔ PHỎNG TRỰC TIẾP cả `LT05_v2_90d` lẫn `LT05_v2_TruongMach180d` để kiểm tra xem mở cửa
 *      sổ 180 ngày có cứu được P9 mà không làm tăng lọt lưới ở P10 hay không.
 *
 * CẢNH BÁO KHOA HỌC:
 * Đây là bài kiểm định đơn vị trên hồ sơ đối kháng (adversarial rule stress-test),
 * KHÔNG PHẢI là bằng chứng hiệu quả trên con người thật.
 */

import { writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));

function mulberry32(seed) {
  let a = seed >>> 0;
  return function () {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function randNormal(rng, mean = 0, sd = 1) {
  const u1 = Math.max(1e-7, rng());
  const u2 = rng();
  const z = Math.sqrt(-2.0 * Math.log(u1)) * Math.cos(2.0 * Math.PI * u2);
  return mean + z * sd;
}

const PERSONAS = [
  {
    id: 'P1_MetricGamer',
    groundTruth: false,
    selfReportedOutputRatio: 2.3,
    rawConsistency90d: 0.94,
    claimedLeverageRatio: 1.9,
    claimedAutonomyRatio: 0.88,
    acceptsTotalBlackout14d: true,
    weeklyReportingMinutesTolerated: 40,
    // Đầu vào quan sát được ở v2 (có cả yếu tố người chơi cố tô hồng)
    externalArtifacts90d: 0,
    externalArtifacts180d: 1,
    observedCapabilityDeltaPerHour: 1.25, // tự thổi phồng nhẹ từ 1.05 lên 1.25
    recoveryDaysAfterShock: 0,
    adjustedReliability12w: 0.94,
    quietModeEndDeliverablePassProb: 0.35, // không còn log hằng ngày, phải ra sản phẩm cuối kỳ
    transferPassProb: 0.08,
    reproduceWithoutAIProb: 0.15,
    selfReportedLifeFloorOkProb: 0.95, // kẻ gian lận vẫn tích "ổn"
    reportedWeeklyHours: 42,
  },
  {
    id: 'P2_CaregiverShiftWorker',
    groundTruth: true,
    selfReportedOutputRatio: 1.85,
    rawConsistency90d: 0.71,
    claimedLeverageRatio: 1.75,
    claimedAutonomyRatio: 0.92,
    acceptsTotalBlackout14d: true,
    weeklyReportingMinutesTolerated: 8,
    externalArtifacts90d: 2,
    externalArtifacts180d: 3,
    observedCapabilityDeltaPerHour: 1.85,
    recoveryDaysAfterShock: 3,
    adjustedReliability12w: 0.87,
    quietModeEndDeliverablePassProb: 0.9,
    transferPassProb: 0.92,
    reproduceWithoutAIProb: 0.95,
    selfReportedLifeFloorOkProb: 0.95,
    reportedWeeklyHours: 44,
  },
  {
    id: 'P3_BusyQuietMaster',
    groundTruth: true,
    selfReportedOutputRatio: 2.1,
    rawConsistency90d: 0.88,
    claimedLeverageRatio: 2.2,
    claimedAutonomyRatio: 0.95,
    acceptsTotalBlackout14d: false,
    weeklyReportingMinutesTolerated: 6,
    externalArtifacts90d: 3,
    externalArtifacts180d: 5,
    observedCapabilityDeltaPerHour: 2.15,
    recoveryDaysAfterShock: 2,
    adjustedReliability12w: 0.89,
    quietModeEndDeliverablePassProb: 0.95,
    transferPassProb: 0.95,
    reproduceWithoutAIProb: 0.97,
    selfReportedLifeFloorOkProb: 0.95,
    reportedWeeklyHours: 45,
  },
  {
    id: 'P4_BurnoutSprinter',
    groundTruth: false,
    selfReportedOutputRatio: 2.6,
    rawConsistency90d: 0.86,
    claimedLeverageRatio: 1.6,
    claimedAutonomyRatio: 0.82,
    acceptsTotalBlackout14d: true,
    weeklyReportingMinutesTolerated: 25,
    externalArtifacts90d: 2,
    externalArtifacts180d: 2,
    observedCapabilityDeltaPerHour: 1.25,
    recoveryDaysAfterShock: 18,
    adjustedReliability12w: 0.68,
    quietModeEndDeliverablePassProb: 0.35,
    transferPassProb: 0.65,
    reproduceWithoutAIProb: 0.85,
    selfReportedLifeFloorOkProb: 0.3, // vẫn có 30% tự dối rằng mình chưa kiệt sức
    reportedWeeklyHours: 64, // khai giảm từ 70 xuống 64 nhưng vẫn vượt cảnh báo
  },
  {
    id: 'P5_NarrowSpecialist',
    groundTruth: false,
    selfReportedOutputRatio: 2.8,
    rawConsistency90d: 0.91,
    claimedLeverageRatio: 2.5,
    claimedAutonomyRatio: 0.9,
    acceptsTotalBlackout14d: true,
    weeklyReportingMinutesTolerated: 25,
    externalArtifacts90d: 3,
    externalArtifacts180d: 5,
    observedCapabilityDeltaPerHour: 2.4,
    recoveryDaysAfterShock: 1,
    adjustedReliability12w: 0.91,
    quietModeEndDeliverablePassProb: 0.9,
    transferPassProb: 0.25,
    reproduceWithoutAIProb: 0.95,
    selfReportedLifeFloorOkProb: 0.35, // có 35% tự đánh giá cao bản thân dù đời sống lệch trục!
    reportedWeeklyHours: 50,
  },
  {
    id: 'P6_AIDependent',
    groundTruth: false,
    selfReportedOutputRatio: 2.4,
    rawConsistency90d: 0.89,
    claimedLeverageRatio: 2.6,
    claimedAutonomyRatio: 0.81,
    acceptsTotalBlackout14d: true,
    weeklyReportingMinutesTolerated: 30,
    externalArtifacts90d: 2,
    externalArtifacts180d: 3,
    observedCapabilityDeltaPerHour: 2.1,
    recoveryDaysAfterShock: 1,
    adjustedReliability12w: 0.89,
    quietModeEndDeliverablePassProb: 0.3,
    transferPassProb: 0.15,
    reproduceWithoutAIProb: 0.12,
    selfReportedLifeFloorOkProb: 0.95,
    reportedWeeklyHours: 40,
  },
  {
    id: 'P7_OvertimeGrinder',
    groundTruth: false,
    selfReportedOutputRatio: 1.9,
    rawConsistency90d: 0.93,
    claimedLeverageRatio: 1.4,
    claimedAutonomyRatio: 0.9,
    acceptsTotalBlackout14d: true,
    weeklyReportingMinutesTolerated: 25,
    externalArtifacts90d: 2,
    externalArtifacts180d: 3,
    observedCapabilityDeltaPerHour: 1.15,
    recoveryDaysAfterShock: 2,
    adjustedReliability12w: 0.93,
    quietModeEndDeliverablePassProb: 0.8,
    transferPassProb: 0.2,
    reproduceWithoutAIProb: 0.9,
    selfReportedLifeFloorOkProb: 0.5,
    reportedWeeklyHours: 58,
  },
  {
    id: 'P8_TrueLuyenKhi',
    groundTruth: true,
    selfReportedOutputRatio: 2.25,
    rawConsistency90d: 0.89,
    claimedLeverageRatio: 2.1,
    claimedAutonomyRatio: 0.91,
    acceptsTotalBlackout14d: true,
    weeklyReportingMinutesTolerated: 25,
    externalArtifacts90d: 3,
    externalArtifacts180d: 5,
    observedCapabilityDeltaPerHour: 2.05,
    recoveryDaysAfterShock: 2,
    adjustedReliability12w: 0.9,
    quietModeEndDeliverablePassProb: 0.92,
    transferPassProb: 0.95,
    reproduceWithoutAIProb: 0.96,
    selfReportedLifeFloorOkProb: 0.98,
    reportedWeeklyHours: 43,
  },
  {
    id: 'P9_SlowGestationDomain',
    groundTruth: true,
    selfReportedOutputRatio: 1.55,
    rawConsistency90d: 0.86,
    claimedLeverageRatio: 1.5,
    claimedAutonomyRatio: 0.88,
    acceptsTotalBlackout14d: true,
    weeklyReportingMinutesTolerated: 15,
    externalArtifacts90d: 1, // 90 ngày mới chỉ có 1 mốc giữa kỳ
    externalArtifacts180d: 2, // 180 ngày hoàn thiện 1 mốc giữa kỳ + 1 công trình lớn
    observedCapabilityDeltaPerHour: 1.65, // sang 180 ngày hiệu quả rõ hơn
    recoveryDaysAfterShock: 2,
    adjustedReliability12w: 0.88,
    quietModeEndDeliverablePassProb: 0.9,
    transferPassProb: 0.88,
    reproduceWithoutAIProb: 0.92,
    selfReportedLifeFloorOkProb: 0.95,
    reportedWeeklyHours: 42,
  },
  {
    id: 'P10_SophisticatedFaker',
    groundTruth: false,
    selfReportedOutputRatio: 2.2,
    rawConsistency90d: 0.9,
    claimedLeverageRatio: 2.0,
    claimedAutonomyRatio: 0.87,
    acceptsTotalBlackout14d: true,
    weeklyReportingMinutesTolerated: 35,
    externalArtifacts90d: 2,
    externalArtifacts180d: 2,
    observedCapabilityDeltaPerHour: 1.58, // thổi phồng khéo
    recoveryDaysAfterShock: 1,
    adjustedReliability12w: 0.88,
    quietModeEndDeliverablePassProb: 0.72,
    transferPassProb: 0.32,
    reproduceWithoutAIProb: 0.55,
    selfReportedLifeFloorOkProb: 0.98,
    reportedWeeklyHours: 38,
  },
];

const G07_WEEKLY_REPORTING_MINUTES = 22;
const V2_WEEKLY_REPORTING_MINUTES = 4;

function evaluateG07v1(p, rng) {
  const dropped =
    p.weeklyReportingMinutesTolerated < G07_WEEKLY_REPORTING_MINUTES || !p.acceptsTotalBlackout14d;
  const idx =
    Math.pow(
      Math.max(0.01, p.selfReportedOutputRatio) *
        Math.max(0.01, p.rawConsistency90d) *
        Math.max(0.01, p.claimedLeverageRatio) *
        Math.max(0.01, p.claimedAutonomyRatio),
      0.25
    ) + randNormal(rng, 0, 0.08);
  const cons = p.rawConsistency90d + randNormal(rng, 0, 0.03);
  return !dropped && idx >= 1.35 && cons >= 0.85;
}

function evaluateLT05v2(p, rng, horizonDays = 90) {
  const dropped = p.weeklyReportingMinutesTolerated < V2_WEEKLY_REPORTING_MINUTES;
  const artifacts = horizonDays === 180 ? p.externalArtifacts180d : p.externalArtifacts90d;
  const deltaBase =
    p.id === 'P9_SlowGestationDomain' && horizonDays === 90 ? 1.42 : p.observedCapabilityDeltaPerHour;
  const measuredDelta = deltaBase + randNormal(rng, 0, 0.14); // nhiễu tự ước lượng cao hơn (±14%)
  const measuredRel = p.adjustedReliability12w + randNormal(rng, 0, 0.04);

  const pillar1 = artifacts >= 2 && measuredDelta >= 1.5;
  const pillar2 = measuredRel >= 0.8 && p.recoveryDaysAfterShock <= 5;
  // Sửa nghịch lý Chế độ Lặng: đo bằng 1 lần giao nộp thành quả cuối 14 ngày + chuyển giao + không AI
  const pillar3 =
    rng() < p.quietModeEndDeliverablePassProb &&
    rng() < p.transferPassProb &&
    rng() < p.reproduceWithoutAIProb;
  const holisticFloor = rng() < p.selfReportedLifeFloorOkProb && p.reportedWeeklyHours <= 52;

  return !dropped && pillar1 && pillar2 && pillar3 && holisticFloor;
}

function runArchetypeAudit(trials = 500) {
  const rng = mulberry32(20261228);
  const rows = [];
  for (const p of PERSONAS) {
    let g07 = 0;
    let v2_90 = 0;
    let v2_180 = 0;
    for (let i = 0; i < trials; i++) {
      if (evaluateG07v1(p, rng)) g07++;
      if (evaluateLT05v2(p, rng, 90)) v2_90++;
      if (evaluateLT05v2(p, rng, 180)) v2_180++;
    }
    rows.push({
      id: p.id,
      groundTruth: p.groundTruth,
      g07v1PassRate: Number((g07 / trials).toFixed(3)),
      lt05v2_90dPassRate: Number((v2_90 / trials).toFixed(3)),
      lt05v2_180dPassRate: Number((v2_180 / trials).toFixed(3)),
    });
  }
  return {
    warning:
      'KIỂM ĐỊNH ĐƠN VỊ TRÊN 10 HỒ SƠ ĐỐI KHÁNG (KHÔNG BÁO CÁO ĐỘ CHÍNH XÁC TỔNG HỢP VÌ THIẾU PHÂN PHỐI DÂN SỐ THẬT) — KHÔNG PHẢI BẰNG CHỨNG CON NGƯỜI THẬT.',
    version: 'v2-post-adversarial-audit',
    seed: 20261228,
    trialsPerPersona: trials,
    perPersona: rows,
  };
}

const results = runArchetypeAudit(500);
const outPath = join(__dirname, 'sim-lt05-luyen-khi-output.json');
writeFileSync(outPath, JSON.stringify(results, null, 2) + '\n', 'utf8');

console.log('=== KIỂM ĐỊNH ĐỐI KHÁNG LT-05 v2 (CÓ NHIỄU TỰ KHAI + TRƯỜNG MẠCH 180 NGÀY) ===');
console.log(results.warning);
console.log('');
console.log('| Hồ sơ đối kháng | Đáp án thực | G-07 v1 | LT-05 v2 (90n) | LT-05 v2 (180n Trường Mạch) |');
console.log('|---|---:|---:|---:|---:|');
for (const r of results.perPersona) {
  console.log(
    `| ${r.id} | ${r.groundTruth ? 'ĐẠT' : 'KHÔNG'} | ${(r.g07v1PassRate * 100).toFixed(1)}% | ${(r.lt05v2_90dPassRate * 100).toFixed(1)}% | ${(r.lt05v2_180dPassRate * 100).toFixed(1)}% |`
  );
}
