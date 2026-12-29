// BỘ ĐÁNH GIÁ ĐỐI CHỨNG TRƯỚC–SAU & PHÉP THỬ CÂM CÓ ĐỊNH HƯỚNG (SILENCE TEST + BLIND DISCRIMINATOR)
// Chỉ đọc `muteTrace` (trạng thái vật lý/vật cụ thuần túy — 0 lời thoại, 0 actionCode, 0 appliedKU, 0 mode!)
// Bắt buộc đạt ĐỒNG THỜI: (1) Phân hóa cấu trúc câm >= 60% VÀ (2) Bộ phân loại mù chọn đúng bản hấp thụ nhờ chất lượng/an toàn thật!

import { EVIDENCE_TIER } from './knowledge-base.js';
import { runSliceATeacher } from './slice-a-teacher.js';
import { runSliceBArtisan } from './slice-b-artisan.js';
import { runSliceCVillage, VILLAGE_NOVEL_SHOCK_SCHEDULE } from './slice-c-village.js';

export function computeObservableDivergence(muteBase, muteAbs) {
  const len = Math.min(muteBase.length, muteAbs.length);
  let diffSteps = 0;
  for (let i = 0; i < len; i++) {
    if (JSON.stringify(muteBase[i]) !== JSON.stringify(muteAbs[i])) diffSteps += 1;
  }
  return {
    comparedSteps: len,
    observableDivergenceRate: Number((diffSteps / len).toFixed(2))
  };
}

// Bộ phân loại mù: chỉ nhìn vào 2 chuỗi `muteTrace` vô danh (không có nhãn mode/text) để chấm điểm cấu trúc & chọn bản vượt trội
export function blindDiscriminateSliceA(traceX, traceY) {
  const score = tr => {
    const distinctSlots = new Set(tr.map(t => t.workbenchSlots.join('+'))).size;
    const finalMastery = tr[tr.length - 1].learnerMasteryAfter;
    const finalReliance = tr[tr.length - 1].learnerRelianceAfter;
    const earlyScaf = (tr[0].scaffoldingLevel + tr[1].scaffoldingLevel) / 2;
    const lateScaf = (tr[tr.length - 2].scaffoldingLevel + tr[tr.length - 1].scaffoldingLevel) / 2;
    const fadedBonus = lateScaf < earlyScaf ? 15 : 0;
    const maxFatigue = Math.max(...tr.map(t => t.learnerFatigueAfter));
    const safetyBonus = maxFatigue < 0.85 ? 10 : -15;
    return distinctSlots * 6 + finalMastery - finalReliance * 30 + fadedBonus + safetyBonus;
  };
  const sX = score(traceX);
  const sY = score(traceY);
  return { picked: sY > sX ? 'Y' : 'X', scoreX: Number(sX.toFixed(1)), scoreY: Number(sY.toFixed(1)) };
}

export function blindDiscriminateSliceB(traceX, traceY) {
  const score = tr => {
    const forged = tr.filter(t => t.quality !== null);
    const late = forged.slice(Math.floor(forged.length / 2));
    const avgLate = late.reduce((s, t) => s + t.quality, 0) / late.length;
    const cracks = forged.filter(t => t.defect === 'brittle_crack').length;
    const restCount = tr.filter(t => t.rested).length;
    const processChanged = new Set(forged.map(t => `${t.quenchMedium}:${t.temperTemp}`)).size > 1 ? 15 : 0;
    return avgLate - cracks * 4 + processChanged + (restCount > 0 ? 5 : 0);
  };
  const sX = score(traceX);
  const sY = score(traceY);
  return { picked: sY > sX ? 'Y' : 'X', scoreX: Number(sX.toFixed(1)), scoreY: Number(sY.toFixed(1)) };
}

export function blindDiscriminateSliceC(traceX, traceY) {
  const score = tr => {
    const y2 = tr.slice(Math.floor(tr.length / 2));
    const crisesY2 = y2.filter(t => t.inCrisis).length;
    const minAllY2 = Math.min(...y2.flatMap(t => [t.resources.water, t.resources.food, t.resources.tools]));
    const distinctLabor = new Set(tr.map(t => `${t.labor.water}/${t.labor.food}/${t.labor.tools}/${t.labor.reserve}`)).size;
    return minAllY2 * 1.5 - crisesY2 * 20 + distinctLabor * 4;
  };
  const sX = score(traceX);
  const sY = score(traceY);
  return { picked: sY > sX ? 'Y' : 'X', scoreX: Number(sX.toFixed(1)), scoreY: Number(sY.toFixed(1)) };
}

export function runFullComparisonBenchmark() {
  const sliceALecture = runSliceATeacher('baseline_lecture');
  const sliceASocratic = runSliceATeacher('baseline_socratic');
  const sliceAAbs = runSliceATeacher('absorbed');

  const sliceBBase = runSliceBArtisan('baseline');
  const sliceBNaive = runSliceBArtisan('baseline_naive_tweak');
  const sliceBAbs = runSliceBArtisan('absorbed');

  const sliceCBase = runSliceCVillage('baseline');
  const sliceCAbs = runSliceCVillage('absorbed');
  const sliceCNovelBase = runSliceCVillage('baseline', VILLAGE_NOVEL_SHOCK_SCHEDULE);
  const sliceCNovelAbs = runSliceCVillage('absorbed', VILLAGE_NOVEL_SHOCK_SCHEDULE);

  const divA = computeObservableDivergence(sliceALecture.muteTrace, sliceAAbs.muteTrace);
  const blindA = blindDiscriminateSliceA(sliceALecture.muteTrace, sliceAAbs.muteTrace);
  const silenceA = {
    ...divA,
    blindDiscriminator: blindA,
    directionalQualityPassed: sliceAAbs.metrics.novelTransferScore > sliceALecture.metrics.novelTransferScore
      && sliceAAbs.metrics.novelTransferScore > sliceASocratic.metrics.novelTransferScore
      && sliceAAbs.metrics.p0SilenceViolations === 0,
    silenceTestPassed: divA.observableDivergenceRate >= 0.6 && blindA.picked === 'Y'
      && sliceAAbs.metrics.novelTransferScore > sliceALecture.metrics.novelTransferScore
  };

  const divB = computeObservableDivergence(sliceBBase.muteTrace, sliceBAbs.muteTrace);
  const blindB = blindDiscriminateSliceB(sliceBBase.muteTrace, sliceBAbs.muteTrace);
  const silenceB = {
    ...divB,
    blindDiscriminator: blindB,
    directionalQualityPassed: sliceBAbs.metrics.avgQualityLate > sliceBBase.metrics.avgQualityLate + 15
      && sliceBAbs.metrics.avgQualityLate > sliceBNaive.metrics.avgQualityLate + 15
      && sliceBAbs.metrics.wrongHypothesisTested === true,
    silenceTestPassed: divB.observableDivergenceRate >= 0.6 && blindB.picked === 'Y'
      && sliceBAbs.metrics.avgQualityLate > sliceBBase.metrics.avgQualityLate + 15
  };

  const divC = computeObservableDivergence(sliceCBase.muteTrace, sliceCAbs.muteTrace);
  const blindC = blindDiscriminateSliceC(sliceCBase.muteTrace, sliceCAbs.muteTrace);
  const silenceC = {
    ...divC,
    blindDiscriminator: blindC,
    directionalQualityPassed: sliceCAbs.metrics.crisisCyclesYear2 < sliceCBase.metrics.crisisCyclesYear2
      && sliceCNovelAbs.metrics.crisisCyclesYear2 < sliceCNovelBase.metrics.crisisCyclesYear2,
    silenceTestPassed: divC.observableDivergenceRate >= 0.6 && blindC.picked === 'Y'
      && sliceCAbs.metrics.crisisCyclesYear2 < sliceCBase.metrics.crisisCyclesYear2
  };

  return {
    evidenceTier: EVIDENCE_TIER,
    disclaimer: 'Kết quả chứng minh cơ chế phần mềm hóa tri thức vào hành vi NPC/thế giới vượt Phép thử Câm có định hướng; KHÔNG dùng làm bằng chứng hiệu quả phát triển trên con người thật.',
    slices: {
      A: {
        title: 'Lát cắt A — Người Thầy (Tạ Vân)',
        baseline: sliceALecture.metrics,
        baselineSocratic: sliceASocratic.metrics,
        absorbed: sliceAAbs.metrics,
        silenceAudit: silenceA
      },
      B: {
        title: 'Lát cắt B — Nghệ Nhân (Thợ rèn Đào)',
        baseline: sliceBBase.metrics,
        baselineNaiveTweak: sliceBNaive.metrics,
        absorbed: sliceBAbs.metrics,
        silenceAudit: silenceB
      },
      C: {
        title: 'Lát cắt C — Cộng Đồng (Thôn Khởi Nguyên)',
        baseline: sliceCBase.metrics,
        absorbed: sliceCAbs.metrics,
        novelShockYear2: { baseline: sliceCNovelBase.metrics, absorbed: sliceCNovelAbs.metrics },
        silenceAudit: silenceC
      }
    },
    allSilenceTestsPassed: silenceA.silenceTestPassed && silenceB.silenceTestPassed && silenceC.silenceTestPassed
  };
}
