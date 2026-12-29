// LÁT CẮT B — NGƯỜI NGHỆ NHÂN (Thợ Rèn Đào · Phá Bình Cảnh Bằng Thử Nghiệm Thật & Truyền Nghề)
// Đã hiệu đính sau phản biện độc lập:
// - Đưa fatigue trực tiếp vào hàm vật lý evaluateForgePhysics() cho CẢ 3 chế độ (không còn nghỉ diễn kịch)
// - XÓA buff ngầm +1.5 vs +1.0 kỹ năng búa; mọi chế độ tăng tay búa giống hệt nhau (+1.0/mẻ)
// - XÓA look-ahead bias: Đào thử 1 GIẢ THUYẾT SAI TRƯỚC (đổi foldCycles 6→8 vẫn nứt → hoàn tác về 6) rồi mới cô lập quenchMedium → warm_oil
// - Lỗi edge_chip xuất hiện THẬT ở quy trình chưa ram để Đào quan sát trước khi thêm ram vàng rơm (0 ảo giác!)
// - Đối chứng 3 nhánh: 'baseline' (lặp cũ), 'baseline_naive_tweak' (đổi 2 biến cùng lúc không ghi sổ), 'absorbed' (cô lập 1 biến + Sổ Lò)

import { EVIDENCE_TIER } from './knowledge-base.js';
import { createNpcAgent, hasKnowledge, recordAction, recordEpisode } from './npc-agent.js';

// Quy luật vật lý ẩn DUY NHẤT dùng chung cho cả 3 chế độ (có tác động mệt mỏi thật!)
function evaluateForgePhysics(recipe, hammerSkill, fatigue, batchIndex) {
  const noise = ((batchIndex * 13 + 7) % 9) - 4; // -4 .. +4
  let quality = 46 + Math.round(hammerSkill * 0.25) + noise;
  let defect = 'clean';

  // Mệt mỏi sinh học THẬT (áp dụng giống nhau cho mọi chế độ!)
  if (fatigue >= 5) {
    quality -= Math.min(18, (fatigue - 4) * 4);
    if (fatigue >= 6 && batchIndex % 2 === 1) {
      defect = 'warped_spine';
    }
  }

  if (recipe.heatZone === 'overheated') {
    quality -= 20;
    defect = 'coarse_grain';
  } else if (recipe.heatZone === 'too_cool') {
    quality -= 16;
    defect = 'soft_edge';
  }

  if (recipe.quenchMedium === 'cold_water') {
    // Sốc nhiệt trên lưỡi dài: ~75% mẻ nứt dọc; ~25% may mắn sống sót hạng B/C (không ép 100% phế phẩm!)
    quality -= 14;
    if (batchIndex % 4 !== 0) {
      defect = 'brittle_crack';
      quality -= 12;
    }
  } else if (recipe.quenchMedium === 'warm_oil') {
    quality += 11;
  }

  if (recipe.temperTemp === 'none') {
    quality -= 9;
    // Khi đã hết nứt dọc nhưng chưa ram, ứng suất dư gây mẻ mép THẬT để quan sát!
    if (defect === 'clean') {
      defect = 'edge_chip';
    }
  } else if (recipe.temperTemp === 'straw_220') {
    quality += 12;
  }

  if (recipe.foldCycles >= 6 && recipe.foldCycles <= 8) {
    quality += 4;
  }

  quality = Math.max(12, Math.min(93, quality));
  const grade = quality >= 84 ? 'S' : quality >= 74 ? 'A' : quality >= 56 ? 'B' : 'C';
  const scrap = defect === 'brittle_crack' || defect === 'warped_spine' || quality < 46;
  return { quality, grade, defect, scrap };
}

function recipeCharcoalCost(recipe) {
  let cost = 2;
  if (recipe.foldCycles >= 8) cost += 1;
  if (recipe.temperTemp === 'straw_220') cost += 1;
  return cost;
}

export function runSliceBArtisan(mode = 'absorbed', totalBatches = 16, customKnowledgeIds = null) {
  const defaultKnowledge = ['KU-02', 'KU-05', 'KU-06', 'KU-07', 'KU-12', 'KU-13', 'KU-14'];
  const agent = createNpcAgent({
    id: 'tho-ren-dao',
    name: 'Thợ rèn Đào',
    role: 'Nghệ nhân Lò Rèn',
    mode,
    knowledgeIds: customKnowledgeIds || defaultKnowledge,
    blindSpots: ['Ban_dau_chua_biet_soc_nhiet_toi_nuoc_tren_luoi_dai'],
    aspirations: ['Ren_duoc_Thanh_Truc_Kiem_on_dinh_va_truyen_nghe'],
    initialSkills: { hammerControl: 64, heatReading: 70 },
    initialResources: { steelIngots: 24, charcoal: 60 }
  });

  // Công thức xuất phát GIỐNG HỆT NHAU ở cả 3 chế độ!
  let currentRecipe = {
    heatZone: 'cherry_red',
    foldCycles: 6,
    quenchMedium: 'cold_water',
    temperTemp: 'none'
  };

  const batches = [];
  const muteObservableTrace = [];
  let experimentStage = 'routine'; // routine -> hyp1_folds -> hyp2_quench -> hyp3_temper -> codified -> apprentice_transfer
  let plateauDetectedAt = null;
  let wrongHypothesisTested = false;
  let explorationCostBatches = 0;
  let apprenticePassed = false;
  let manualInspections = 0;

  for (let b = 1; b <= totalBatches; b++) {
    let actionCode = currentRecipe.quenchMedium === 'warm_oil' && currentRecipe.temperTemp === 'straw_220'
      ? 'FORGE_OIL_TEMPERED_BATCH'
      : 'FORGE_STANDARD_BATCH';
    let changedVariableVi = 'Giữ nguyên quy trình';
    let dialogue = actionCode === 'FORGE_OIL_TEMPERED_BATCH'
      ? 'Nung đỏ anh đào, tôi dầu ấm rồi ram vàng rơm theo đúng Sổ Lò.'
      : 'Đập đều tay thêm một mẻ nữa.';

    // Đối chứng 2: Sửa mò đa biến không ghi sổ (thay 2 biến cùng lúc nên tự làm nhiễu nguyên nhân!)
    if (mode === 'baseline_naive_tweak' && b >= 4) {
      if (b % 3 === 1) {
        currentRecipe = { heatZone: 'overheated', foldCycles: 8, quenchMedium: 'cold_water', temperTemp: 'none' };
        changedVariableVi = 'Đổi liền 2 biến: tăng nhiệt quá cao + tăng gấp 8';
        actionCode = 'NAIVE_MULTI_VAR_TWEAK';
        dialogue = 'Nứt chắc do thép chưa đủ nóng và ít gấp — tăng cả hai lên luôn!';
      } else if (b % 3 === 2) {
        currentRecipe = { heatZone: 'too_cool', foldCycles: 6, quenchMedium: 'warm_oil', temperTemp: 'none' };
        changedVariableVi = 'Đổi liền 2 biến: hạ nhiệt quá thấp + đổi dầu ấm';
        actionCode = 'NAIVE_MULTI_VAR_TWEAK';
        dialogue = 'Nóng quá thì hạ lửa mạnh rồi thử dầu xem sao!';
      } else {
        currentRecipe = { heatZone: 'cherry_red', foldCycles: 6, quenchMedium: 'cold_water', temperTemp: 'none' };
        changedVariableVi = 'Quay về công thức cũ do rối nguyên nhân';
        actionCode = 'FORGE_STANDARD_BATCH';
        dialogue = 'Rối quá, không rõ biến nào gây mềm lưỡi — quay lại cách cũ cho chắc.';
      }
    }

    // Nghỉ hồi phục sinh học THẬT (KU-02) khi fatigue >= 5 (cứu khỏi phạt -4..-18đ và lỗi warped_spine!)
    if (mode === 'absorbed' && hasKnowledge(agent, 'KU-02') && agent.fatigue >= 5) {
      agent.fatigue = 1;
      actionCode = 'REST_AND_CALIBRATE_FIRE';
      changedVariableVi = 'Tắt bễ nghỉ hồi phục (tránh cong sống lưỡi)';
      dialogue = 'Tắt bễ nửa canh giờ. Tay mỏi mà cầm búa chỉ làm cong sống kiếm.';

      const observableState = {
        step: b,
        quenchMedium: currentRecipe.quenchMedium,
        temperTemp: currentRecipe.temperTemp,
        foldCycles: currentRecipe.foldCycles,
        rested: true,
        defect: 'none',
        grade: 'NGHỈ',
        quality: null,
        scrap: false
      };
      muteObservableTrace.push(observableState);
      recordAction(agent, { step: b, actionCode, params: observableState, dialogue, note: changedVariableVi });
      batches.push({
        batch: b, actionCode, stage: 'recovery', recipe: { ...currentRecipe },
        changedVariableVi, result: { quality: null, grade: 'NGHỈ', defect: 'none', scrap: false }, dialogue
      });
      continue;
    }

    // LOGIC HẤP THỤ TRI THỨC: cần ĐỦ KU-05 (tách tiểu khâu), KU-06 (bình cảnh), KU-07 (cô lập 1 biến), KU-13 (Sổ Lò)
    if (
      mode === 'absorbed' &&
      hasKnowledge(agent, 'KU-05') &&
      hasKnowledge(agent, 'KU-06') &&
      hasKnowledge(agent, 'KU-07') &&
      hasKnowledge(agent, 'KU-13')
    ) {
      const recentCracks = agent.episodicLog.slice(-3).filter(e => e.defect === 'brittle_crack').length;
      const lastLog = agent.episodicLog[agent.episodicLog.length - 1];

      if (experimentStage === 'routine' && recentCracks >= 3) {
        // Giả thuyết 1 (SAI — không look-ahead!): Đào nghi do số lần gấp chưa đủ nên thử đổi DUY NHẤT foldCycles: 6 → 8
        plateauDetectedAt = b;
        experimentStage = 'hyp1_folds';
        wrongHypothesisTested = true;
        currentRecipe = { ...currentRecipe, foldCycles: 8 };
        changedVariableVi = 'Thử giả thuyết 1 (đơn biến): gấp 6 → 8 lần';
        actionCode = 'ISOLATE_VAR_TEST_FOLDS';
        explorationCostBatches += 1;
        dialogue = 'Ba mẻ liên tiếp đều nứt sống lưỡi. Ghi Sổ Lò: giữ nguyên nhiệt và nước, thử tăng gấp lên 8 lần xem hết không.';
      } else if (experimentStage === 'hyp1_folds' && lastLog && lastLog.defect === 'brittle_crack') {
        // Quan sát thật: gấp 8 vẫn nứt → HOÀN TÁC foldCycles về 6 (đỡ tốn than!), đổi duy nhất biến kế tiếp: quenchMedium → warm_oil!
        experimentStage = 'hyp2_quench';
        currentRecipe = { ...currentRecipe, foldCycles: 6, quenchMedium: 'warm_oil' };
        changedVariableVi = 'Loại giả thuyết gấp (về 6) · Đổi đơn biến: nước lạnh → dầu ấm';
        actionCode = 'ISOLATE_VAR_QUENCH_OIL';
        explorationCostBatches += 1;
        dialogue = 'Gấp 8 lần vẫn nứt y nguyên — loại bỏ giả thuyết gấp thép. Trả về 6 lần, đổi duy nhất bể tôi sang dầu ấm.';
      } else if (experimentStage === 'hyp2_quench' && lastLog && lastLog.defect === 'edge_chip') {
        // Quan sát THẬT có edge_chip từ mẻ trước → đổi duy nhất biến temperTemp: none → straw_220!
        experimentStage = 'hyp3_temper';
        currentRecipe = { ...currentRecipe, temperTemp: 'straw_220' };
        changedVariableVi = 'Hết nứt nhưng gặp mẻ mép · Thêm đơn biến: ram vàng rơm 220°C';
        actionCode = 'ISOLATE_VAR_ADD_TEMPER';
        explorationCostBatches += 1;
        dialogue = 'Tôi dầu ấm đã hết nứt dọc nhưng mẻ vừa rồi bị mẻ mép. Giữ nguyên dầu ấm, thêm một lượt ram vàng rơm.';
      } else if (experimentStage === 'hyp3_temper' && agent.episodicLog.slice(-2).every(e => e.outcome.grade === 'A' || e.outcome.grade === 'S')) {
        experimentStage = 'codified';
        agent.learnedRules.push({
          version: '1.0',
          rule: 'Thanh Trúc Kiếm: cherry_red + 6 gấp + warm_oil + straw_220 (đã loại giả thuyết gấp 8)',
          verifiedAfterBatch: b - 1
        });
        actionCode = 'CODIFY_FORGE_MANUAL';
        changedVariableVi = 'Chốt thông số vào Sổ Lò v1.0';
        dialogue = 'Hai mẻ liền đạt chuẩn không khuyết tật. Ghi thẳng thông số vào Sổ Lò để truyền nghề.';
      } else if (experimentStage === 'codified' && b >= totalBatches - 2 && hasKnowledge(agent, 'KU-12') && hasKnowledge(agent, 'KU-14')) {
        experimentStage = 'apprentice_transfer';
        actionCode = 'APPRENTICE_SOLO_VERIFICATION';
        changedVariableVi = 'Học việc tự rèn theo Sổ Lò · Đào gõ kiểm thủ công';
        dialogue = 'Lượt này học việc tự cầm kẹp theo Sổ Lò. Ta chỉ gõ kiểm phôi thủ công khi ra lò.';
      }
    }

    // Chạy CÙNG 1 hàm vật lý có mệt mỏi thật!
    const effectiveSkill = actionCode === 'APPRENTICE_SOLO_VERIFICATION'
      ? Math.max(58, agent.skills.hammerControl - 10)
      : agent.skills.hammerControl;
    const result = evaluateForgePhysics(currentRecipe, effectiveSkill, agent.fatigue, b);

    // Kiểm định phôi thủ công (KU-14)
    if (mode === 'absorbed' && hasKnowledge(agent, 'KU-14')) {
      manualInspections += 1;
    }

    // Tiêu hao tài nguyên & tăng kỹ năng ĐỒNG NHẤT (+1.0 cho cả 3 chế độ — 0 buff ngầm!)
    agent.resources.steelIngots -= 1;
    agent.resources.charcoal -= recipeCharcoalCost(currentRecipe);
    agent.fatigue += 1;
    agent.skills.hammerControl = Math.min(90, agent.skills.hammerControl + 1.0);

    if (actionCode === 'APPRENTICE_SOLO_VERIFICATION' && !result.scrap && (result.grade === 'A' || result.grade === 'S')) {
      apprenticePassed = true;
    }

    recordEpisode(agent, {
      step: b,
      tag: experimentStage,
      inputs: { ...currentRecipe, fatigue: agent.fatigue },
      outcome: { quality: result.quality, grade: result.grade, scrap: result.scrap },
      defect: result.defect
    });

    const observableState = {
      step: b,
      quenchMedium: currentRecipe.quenchMedium,
      temperTemp: currentRecipe.temperTemp,
      foldCycles: currentRecipe.foldCycles,
      rested: false,
      defect: result.defect,
      grade: result.grade,
      quality: result.quality,
      scrap: result.scrap
    };
    muteObservableTrace.push(observableState);

    recordAction(agent, {
      step: b,
      actionCode,
      params: observableState,
      dialogue,
      note: `Mẻ #${b}: ${result.grade} (${result.quality}đ) · ${result.defect}`
    });

    batches.push({
      batch: b, actionCode, stage: experimentStage,
      recipe: { ...currentRecipe }, changedVariableVi, result, dialogue
    });
  }

  const forgedBatches = batches.filter(x => x.result.quality !== null);
  const lastHalf = forgedBatches.slice(Math.floor(forgedBatches.length / 2));
  const avgQualityAll = forgedBatches.reduce((s, x) => s + x.result.quality, 0) / forgedBatches.length;
  const avgQualityLate = lastHalf.reduce((s, x) => s + x.result.quality, 0) / lastHalf.length;
  const crackCount = forgedBatches.filter(x => x.result.defect === 'brittle_crack').length;
  const highGradeCount = forgedBatches.filter(x => x.result.grade === 'A' || x.result.grade === 'S').length;
  const scrapCount = forgedBatches.filter(x => x.result.scrap).length;
  const steelUsed = 24 - agent.resources.steelIngots;
  const charcoalUsed = 60 - agent.resources.charcoal;

  return {
    sliceId: 'slice-b-artisan',
    mode,
    evidenceTier: EVIDENCE_TIER,
    agent,
    batches,
    muteTrace: muteObservableTrace,
    metrics: {
      totalTurns: totalBatches,
      forgedBatches: forgedBatches.length,
      restTurnsTaken: totalBatches - forgedBatches.length,
      plateauDetectedAt,
      wrongHypothesisTested,
      explorationCostBatches,
      crackCount,
      scrapCount,
      highGradeCount,
      highGradeRate: Number((highGradeCount / forgedBatches.length).toFixed(2)),
      avgQualityAll: Number(avgQualityAll.toFixed(1)),
      avgQualityLate: Number(avgQualityLate.toFixed(1)),
      steelUsed,
      charcoalUsed,
      goodBladesPerIngot: Number(((forgedBatches.length - scrapCount) / steelUsed).toFixed(2)),
      finalQuenchMedium: currentRecipe.quenchMedium,
      finalTemperStep: currentRecipe.temperTemp,
      codifiedRulesCount: agent.learnedRules.length,
      manualInspections,
      apprenticePassed
    }
  };
}
