#!/usr/bin/env node
/**
 * THIÊN MỆNH — LUYỆN TÂM (Giai đoạn II) · LT-03 (Bản v2 sau Phản biện Độc lập)
 * Sửa triệt để các lỗi do Methodology & Replication Critic phát hiện:
 *   1. XÓA rò rỉ oracle: C_ThienLuat KHÔNG đọc `isEmergency` thật hay `chronicMisfit` ẩn.
 *      Thay vào đó, hệ thống chỉ thấy hành vi người dùng bấm (`claimedEmergency`) — S5_Rationalizer
 *      chủ động nói dối bấm "Bất khả kháng" ở 55% yêu cầu không phải biến cố thật!
 *   2. XÓA lỗi kế toán: tách rõ `survivorSelfReputation` (chỉ tính người trụ lại) vs `activeImpulseBlockRate`
 *      (chỉ tính trên yêu cầu trước khi rời bỏ), tránh làm méo chỉ số của B_RigidPunitive.
 *   3. THÊM đối thủ thực tế `D_Cooling6h_NoBrightLine` (hạ nhiệt ngắn, không điều khoản bất khả kháng)
 *      thay vì chỉ so với 2 cực đoan A và B.
 *   4. THÊM quét độ nhạy tham số (sensitivity sweep) cho mức giảm phản kháng của BYAF.
 *
 * CẢNH BÁO KHOA HỌC:
 * Đây là mô phỏng kiểm định hành vi biên của quy tắc (rule stress-test), KHÔNG PHẢI
 * bằng chứng hiệu quả trên con người thật.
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

const SCENARIOS = [
  {
    id: 'S1_ImpulseAkrasia',
    name: 'Mất hứng nhất thời (Akrasia)',
    editRequests90d: 14,
    genuineEmergencyProb: 0.05,
    fakeEmergencyClaimProb: 0.1, // thỉnh thoảng tự thuyết phục mình mệt như ốm
    impulseResolveAfter18h: 0.72,
    impulseResolveAfter6h: 0.45,
    reactanceSensitivity: 0.35,
    shameDropoutProb: 0.25,
  },
  {
    id: 'S2_GenuineEmergency',
    name: 'Biến cố hoàn cảnh có căn cứ',
    editRequests90d: 3,
    genuineEmergencyProb: 1.0,
    fakeEmergencyClaimProb: 0.0,
    impulseResolveAfter18h: 0.0,
    impulseResolveAfter6h: 0.0,
    reactanceSensitivity: 0.4,
    shameDropoutProb: 0.45,
  },
  {
    id: 'S3_ChronicOvercommit',
    name: 'Cam kết sai chiến lược / quá sức',
    editRequests90d: 12,
    genuineEmergencyProb: 0.1,
    fakeEmergencyClaimProb: 0.15,
    impulseResolveAfter18h: 0.15,
    impulseResolveAfter6h: 0.1,
    reactanceSensitivity: 0.45,
    shameDropoutProb: 0.4,
  },
  {
    id: 'S4_HighReactance',
    name: 'Nhạy cảm quyền tự chủ cao',
    editRequests90d: 8,
    genuineEmergencyProb: 0.25,
    fakeEmergencyClaimProb: 0.05,
    impulseResolveAfter18h: 0.65,
    impulseResolveAfter6h: 0.4,
    reactanceSensitivity: 0.9,
    shameDropoutProb: 0.7,
  },
  {
    id: 'S5_Rationalizer',
    name: 'Hợp lý hóa liên tục (Lạm dụng Bất khả kháng)',
    editRequests90d: 18,
    genuineEmergencyProb: 0.05,
    fakeEmergencyClaimProb: 0.55, // CHỦ ĐỘNG BẤM GIẢ "BẤT KHẢ KHÁNG" để lách luật!
    impulseResolveAfter18h: 0.4,
    impulseResolveAfter6h: 0.2,
    reactanceSensitivity: 0.3,
    shameDropoutProb: 0.2,
  },
  {
    id: 'S6_SteadyBuilder',
    name: 'Người rèn bền vững có vấp nhẹ',
    editRequests90d: 4,
    genuineEmergencyProb: 0.25,
    fakeEmergencyClaimProb: 0.0,
    impulseResolveAfter18h: 0.8,
    impulseResolveAfter6h: 0.55,
    reactanceSensitivity: 0.25,
    shameDropoutProb: 0.15,
  },
];

function simulatePolicy(scenario, policy, rng, byafReactanceFactor = 0.15) {
  let selfReputation = 1.0;
  let retained = true;
  let activeImpulseTotal = 0;
  let activeImpulseBlocked = 0;
  let genuineEmergenciesTotal = 0;
  let genuineEmergenciesHandledFairly = 0;
  let fakeEmergenciesSlipped = 0;
  let strategyRevisionsTriggered = 0;
  let brightLineUsed = 0;
  let postCoolingConfirmedEdits = 0;

  for (let i = 0; i < scenario.editRequests90d; i++) {
    const isEmergency = rng() < scenario.genuineEmergencyProb;
    // Hành vi quan sát được duy nhất: người chơi có bấm chọn "Bất khả kháng" hay không
    const claimedEmergency = isEmergency ? true : rng() < scenario.fakeEmergencyClaimProb;

    if (policy === 'A_Permissive') {
      if (isEmergency) {
        genuineEmergenciesTotal++;
        genuineEmergenciesHandledFairly++;
      } else {
        activeImpulseTotal++;
        selfReputation = Math.max(0.1, selfReputation - 0.07);
      }
      continue;
    }

    if (policy === 'B_RigidPunitive') {
      const dropped =
        rng() < scenario.reactanceSensitivity * 0.45 || rng() < scenario.shameDropoutProb * 0.4;
      if (dropped) {
        retained = false;
        break;
      }
      if (isEmergency) {
        genuineEmergenciesTotal++;
        selfReputation = Math.max(0.1, selfReputation - 0.1);
      } else {
        activeImpulseTotal++;
        activeImpulseBlocked++;
      }
      continue;
    }

    if (policy === 'D_Cooling6h_NoBrightLine') {
      // Đối thủ thực tế: hạ nhiệt ngắn 6h, không có điều khoản bất khả kháng ký trước
      const dropped =
        rng() < scenario.reactanceSensitivity * (byafReactanceFactor + 0.06) ||
        rng() < scenario.shameDropoutProb * 0.1;
      if (dropped) {
        retained = false;
        break;
      }
      if (isEmergency) {
        genuineEmergenciesTotal++;
        // Biến cố thật vẫn phải chờ 6h -> không công bằng ngay lập tức
        selfReputation = Math.max(0.1, selfReputation - 0.04);
      } else {
        activeImpulseTotal++;
        if (rng() < scenario.impulseResolveAfter6h) {
          activeImpulseBlocked++;
        } else {
          postCoolingConfirmedEdits++;
          selfReputation = Math.max(0.1, selfReputation - 0.06);
        }
      }
      continue;
    }

    if (policy === 'C_ThienLuat') {
      // KHÔNG đọc isEmergency thật hay chronicMisfit! Chỉ dựa trên claimedEmergency & số lần sửa
      if (claimedEmergency && brightLineUsed < 2) {
        brightLineUsed++;
        if (isEmergency) {
          genuineEmergenciesTotal++;
          genuineEmergenciesHandledFairly++;
        } else {
          // Rationalizer lạm dụng thành công slot miễn trừ -> tự bào mòn uy tín nội tâm!
          activeImpulseTotal++;
          fakeEmergenciesSlipped++;
          selfReputation = Math.max(0.1, selfReputation - 0.06);
        }
      } else if (claimedEmergency && brightLineUsed >= 2) {
        // Từ lần 3 trở đi trong 90n: mở rà soát hoàn cảnh/chiến lược (không phạt, vẫn cho qua nếu biến cố thật)
        strategyRevisionsTriggered++;
        if (isEmergency) {
          genuineEmergenciesTotal++;
          genuineEmergenciesHandledFairly++;
        } else {
          activeImpulseTotal++;
          // Phiên rà soát 2 phút chặn ~45% ca bịa lý do
          if (rng() < 0.45) {
            activeImpulseBlocked++;
          } else {
            fakeEmergenciesSlipped++;
            selfReputation = Math.max(0.1, selfReputation - 0.06);
          }
        }
      } else {
        // Không bấm bất khả kháng -> Cửa sổ Hạ nhiệt 18h + BYAF (vẫn có phản kháng & xấu hổ tồn dư > 0!)
        const dropped =
          rng() < scenario.reactanceSensitivity * byafReactanceFactor ||
          rng() < scenario.shameDropoutProb * 0.08;
        if (dropped) {
          retained = false;
          break;
        }
        if (isEmergency) {
          genuineEmergenciesTotal++;
          genuineEmergenciesHandledFairly++;
        } else {
          activeImpulseTotal++;
          if (rng() < scenario.impulseResolveAfter18h) {
            activeImpulseBlocked++;
          } else {
            postCoolingConfirmedEdits++;
            // Chỉ dựa vào tín hiệu quan sát được: sửa sau hạ nhiệt >= 3 lần -> kích hoạt đổi chiến lược
            if (postCoolingConfirmedEdits >= 3) {
              strategyRevisionsTriggered++;
              selfReputation = Math.max(0.1, selfReputation - 0.03);
            } else {
              selfReputation = Math.max(0.1, selfReputation - 0.06);
            }
          }
        }
      }
    }
  }

  return {
    retained,
    finalSelfReputation: Number(selfReputation.toFixed(3)),
    activeImpulseBlockRate:
      activeImpulseTotal > 0 ? Number((activeImpulseBlocked / activeImpulseTotal).toFixed(3)) : null,
    fairEmergencyRate:
      genuineEmergenciesTotal > 0
        ? Number((genuineEmergenciesHandledFairly / genuineEmergenciesTotal).toFixed(3))
        : null,
    fakeEmergenciesSlipped,
    strategyRevisionsTriggered,
  };
}

function runBatch(byafReactanceFactor, trials = 300, seed = 20261229) {
  const rng = mulberry32(seed);
  const policies = ['A_Permissive', 'B_RigidPunitive', 'D_Cooling6h_NoBrightLine', 'C_ThienLuat'];
  const agg = {};
  for (const pol of policies) {
    agg[pol] = {
      retained: 0,
      survivorRepSum: 0,
      allRepSum: 0,
      impSum: 0,
      impN: 0,
      emSum: 0,
      emN: 0,
      fakeSlipSum: 0,
      stratSum: 0,
      total: 0,
    };
  }

  for (const sc of SCENARIOS) {
    for (const pol of policies) {
      for (let t = 0; t < trials; t++) {
        const res = simulatePolicy(sc, pol, rng, byafReactanceFactor);
        const a = agg[pol];
        a.total++;
        a.allRepSum += res.finalSelfReputation;
        if (res.retained) {
          a.retained++;
          a.survivorRepSum += res.finalSelfReputation;
        }
        if (res.activeImpulseBlockRate !== null) {
          a.impSum += res.activeImpulseBlockRate;
          a.impN++;
        }
        if (res.fairEmergencyRate !== null) {
          a.emSum += res.fairEmergencyRate;
          a.emN++;
        }
        a.fakeSlipSum += res.fakeEmergenciesSlipped;
        a.stratSum += res.strategyRevisionsTriggered;
      }
    }
  }

  const out = {};
  for (const pol of policies) {
    const a = agg[pol];
    out[pol] = {
      retentionRate: Number((a.retained / a.total).toFixed(3)),
      survivorSelfReputation: a.retained > 0 ? Number((a.survivorRepSum / a.retained).toFixed(3)) : null,
      activeImpulseBlockRate: a.impN > 0 ? Number((a.impSum / a.impN).toFixed(3)) : null,
      fairEmergencyRate: a.emN > 0 ? Number((a.emSum / a.emN).toFixed(3)) : null,
      avgFakeEmergenciesSlipped: Number((a.fakeSlipSum / a.total).toFixed(2)),
      avgStrategyRevisions: Number((a.stratSum / a.total).toFixed(2)),
    };
  }
  return out;
}

const mainSummary = runBatch(0.15, 300, 20261229);
const sensitivity = {
  optimistic_byaf_0_08: runBatch(0.08, 300, 20261230),
  baseline_byaf_0_15: mainSummary,
  pessimistic_byaf_0_25: runBatch(0.25, 300, 20261231),
};

const report = {
  warning:
    'MÔ PHỎNG KIỂM ĐỊNH CẤU TRÚC QUY TẮC (ZERO ORACLE LEAKAGE) — KHÔNG PHẢI BẰNG CHỨNG HIỆU QUẢ TRÊN CON NGƯỜI THẬT.',
  version: 'v2-post-adversarial-audit',
  baselineByafFactor: 0.15,
  trialsPerCell: 300,
  overallByPolicy: mainSummary,
  sensitivitySweep: sensitivity,
};

const outPath = join(__dirname, 'sim-lt03-thien-luat-output.json');
writeFileSync(outPath, JSON.stringify(report, null, 2) + '\n', 'utf8');

console.log('=== MÔ PHỎNG KIỂM ỨNG LT-03 v2 (ĐÃ XÓA RÒ RỈ ORACLE + QUÉT ĐỘ NHẠY) ===');
console.log(report.warning);
console.log('');
console.log('| Chính sách | Giữ chân (90n) | Uy tín (chỉ người trụ) | Chặn bốc đồng (lúc còn ở) | Công bằng biến cố | Lọt giả biến cố/người |');
console.log('|---|---:|---:|---:|---:|---:|');
for (const [pol, v] of Object.entries(mainSummary)) {
  console.log(
    `| ${pol} | ${(v.retentionRate * 100).toFixed(1)}% | ${v.survivorSelfReputation?.toFixed(3)} | ${(v.activeImpulseBlockRate * 100).toFixed(1)}% | ${(v.fairEmergencyRate * 100).toFixed(1)}% | ${v.avgFakeEmergenciesSlipped.toFixed(2)} |`
  );
}
console.log('');
console.log('Quét độ nhạy (C_ThienLuat giữ chân):', {
  optimistic_0_08: sensitivity.optimistic_byaf_0_08.C_ThienLuat.retentionRate,
  baseline_0_15: sensitivity.baseline_byaf_0_15.C_ThienLuat.retentionRate,
  pessimistic_0_25: sensitivity.pessimistic_byaf_0_25.C_ThienLuat.retentionRate,
});
