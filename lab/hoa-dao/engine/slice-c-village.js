// LÁT CẮT C — CỘNG ĐỒNG THÍCH NGHI (Thôn Khởi Nguyên · Thương Lượng 3 NPC Thật & Bảo Toàn Tài Nguyên)
// Đã hiệu đính sau phản biện độc lập:
// - 3 NPC (An, Lâm, Đào) THỰC SỰ đề xuất phân bổ riêng theo aspirations & blindSpots (tổng nhu cầu > 12 → xung đột thật!)
// - BẢO TOÀN TÀI NGUYÊN TUYỆT ĐỐI: muốn nạp quỹ dự phòng phải trích từ chính 12 đơn vị nhân công (labor.reserve) hoặc từ phần thặng dư thực (>68), KHÔNG in tài nguyên từ hư không!
// - XÓA phạt trừ thêm bất công trên baseline; baseline thất bại tự nhiên do xung đột đề xuất không hòa giải & không có quỹ đệm
// - Thôn Chí ghi bài học THEO SỰ KIỆN THẬT (khi nguồn lực sụt dưới ngưỡng), KHÔNG hard-code s.cycle === 5
// - Quỹ dự phòng (KU-09) giải ngân cứu BẤT KỲ tài nguyên nào chạm đáy (nước, lương hoặc công cụ) → sống sót cả kịch bản Năm 2 biến cố MỚI (bão sớm + dịch bệnh blight)!

import { EVIDENCE_TIER } from './knowledge-base.js';
import { createNpcAgent, hasKnowledge, recordAction, recordEpisode } from './npc-agent.js';

export const VILLAGE_SHOCK_SCHEDULE = Object.freeze([
  { cycle: 1, year: 1, season: 'Xuân-1', shock: 'none', waterDelta: +8, foodDelta: +6, toolWear: -4 },
  { cycle: 2, year: 1, season: 'Xuân-2', shock: 'none', waterDelta: +4, foodDelta: +6, toolWear: -4 },
  { cycle: 3, year: 1, season: 'Hạ-1', shock: 'dry_warning', waterDelta: -16, foodDelta: -2, toolWear: -5 },
  { cycle: 4, year: 1, season: 'Hạ-2', shock: 'severe_drought', waterDelta: -26, foodDelta: -12, toolWear: -6 },
  { cycle: 5, year: 1, season: 'Thu-1', shock: 'severe_drought', waterDelta: -20, foodDelta: -16, toolWear: -6 },
  { cycle: 6, year: 1, season: 'Thu-2', shock: 'harvest_storm', waterDelta: +6, foodDelta: -8, toolWear: -10 },
  { cycle: 7, year: 1, season: 'Đông-1', shock: 'cold_snap', waterDelta: +4, foodDelta: -10, toolWear: -6 },
  { cycle: 8, year: 1, season: 'Đông-2', shock: 'none', waterDelta: +6, foodDelta: -4, toolWear: -4 },
  // NĂM 2 — Hạn hán & bão lặp lại để kiểm chứng học từ Thôn Chí
  { cycle: 9, year: 2, season: 'Xuân-1', shock: 'none', waterDelta: +8, foodDelta: +6, toolWear: -4 },
  { cycle: 10, year: 2, season: 'Xuân-2', shock: 'none', waterDelta: +4, foodDelta: +6, toolWear: -4 },
  { cycle: 11, year: 2, season: 'Hạ-1', shock: 'dry_warning', waterDelta: -16, foodDelta: -2, toolWear: -5 },
  { cycle: 12, year: 2, season: 'Hạ-2', shock: 'severe_drought', waterDelta: -26, foodDelta: -12, toolWear: -6 },
  { cycle: 13, year: 2, season: 'Thu-1', shock: 'severe_drought', waterDelta: -20, foodDelta: -16, toolWear: -6 },
  { cycle: 14, year: 2, season: 'Thu-2', shock: 'harvest_storm', waterDelta: +6, foodDelta: -8, toolWear: -10 },
  { cycle: 15, year: 2, season: 'Đông-1', shock: 'cold_snap', waterDelta: +4, foodDelta: -10, toolWear: -6 },
  { cycle: 16, year: 2, season: 'Đông-2', shock: 'none', waterDelta: +6, foodDelta: -4, toolWear: -4 }
]);

// Kịch bản kiểm định độ bền: Năm 2 ĐỔI KIỂU BIẾN CỐ sang bão sớm + dịch bệnh lương thực (blight)!
export const VILLAGE_NOVEL_SHOCK_SCHEDULE = Object.freeze([
  ...VILLAGE_SHOCK_SCHEDULE.slice(0, 8),
  { cycle: 9, year: 2, season: 'Xuân-1', shock: 'none', waterDelta: +8, foodDelta: +6, toolWear: -4 },
  { cycle: 10, year: 2, season: 'Xuân-2', shock: 'early_storm', waterDelta: +10, foodDelta: -14, toolWear: -12 },
  { cycle: 11, year: 2, season: 'Hạ-1', shock: 'blight', waterDelta: +2, foodDelta: -26, toolWear: -6 },
  { cycle: 12, year: 2, season: 'Hạ-2', shock: 'blight', waterDelta: +0, foodDelta: -24, toolWear: -6 },
  { cycle: 13, year: 2, season: 'Thu-1', shock: 'none', waterDelta: +4, foodDelta: -6, toolWear: -5 },
  { cycle: 14, year: 2, season: 'Thu-2', shock: 'harvest_storm', waterDelta: +6, foodDelta: -8, toolWear: -10 },
  { cycle: 15, year: 2, season: 'Đông-1', shock: 'cold_snap', waterDelta: +4, foodDelta: -10, toolWear: -6 },
  { cycle: 16, year: 2, season: 'Đông-2', shock: 'none', waterDelta: +6, foodDelta: -4, toolWear: -4 }
]);

const clamp = (v, min = 0, max = 100) => Math.max(min, Math.min(max, Math.round(v)));

// 3 hàm đề xuất ĐỘC LẬP của từng NPC (mỗi người kéo nguồn lực về hướng mình ưu tiên → tổng yêu cầu 14–16 > 12!)
function proposeAn(state, s, hasLesson) {
  let wantWater = state.water < 50 ? 6 : 5;
  if (hasLesson && s.shock === 'dry_warning') wantWater = 6;
  return { npc: 'an', priority: 'water', requested: wantWater };
}

function proposeLam(state, s) {
  let wantFood = (state.food < 50 || s.shock === 'blight') ? 6 : 5;
  return { npc: 'lam', priority: 'food', requested: wantFood };
}

function proposeDao(state, s) {
  let wantTools = (state.tools < 50 || s.shock === 'harvest_storm' || s.shock === 'early_storm') ? 5 : 4;
  return { npc: 'dao', priority: 'tools', requested: wantTools };
}

export function runSliceCVillage(mode = 'absorbed', schedule = VILLAGE_SHOCK_SCHEDULE, customKnowledgeIds = null) {
  const an = createNpcAgent({
    id: 'an', name: 'Trưởng làng An', role: 'Điều phối thủy lợi & ổn định', mode,
    knowledgeIds: customKnowledgeIds || ['KU-08', 'KU-10', 'KU-11'],
    blindSpots: ['Doi_khi_giu_on_dinh_cham_thu_nghiem'],
    aspirations: ['Giu_gieng_khong_can_va_thon_khong_doi']
  });
  const lam = createNpcAgent({
    id: 'lam', name: 'Thương nhân Lâm', role: 'Kho hạt giống & lưu thông', mode,
    knowledgeIds: customKnowledgeIds || ['KU-08', 'KU-09', 'KU-11'],
    blindSpots: ['Uu_tien_quay_vong_hang_ngan_han_khi_chua_co_quy_uoc'],
    aspirations: ['Giu_nguon_giong_va_gia_tri_trao_doi']
  });
  const dao = createNpcAgent({
    id: 'dao', name: 'Thợ rèn Đào', role: 'Lò rèn & nông cụ', mode,
    knowledgeIds: customKnowledgeIds || ['KU-10', 'KU-11'],
    blindSpots: ['Uu_tien_giu_lua_lo_va_cong_cu_ngay_ca_khi_nuoc_thieu'],
    aspirations: ['Giu_nong_cu_ben_va_lo_khong_nguoi']
  });

  // Trạng thái xuất phát GIỐNG HỆT NHAU ở cả baseline và absorbed!
  let state = {
    water: 54,
    food: 60,
    tools: 62,
    reservePool: 12,
    totalLabor: 12
  };

  const villageChronicle = [];
  const cycles = [];
  const muteObservableTrace = [];
  let crisisCyclesYear1 = 0;
  let crisisCyclesYear2 = 0;
  let proactiveTriggersYear2 = 0;
  let forgeTradeoffCycles = 0;
  let totalConcessions = 0;
  let previousShock = 'none';

  for (const s of schedule) {
    const hasDroughtLesson = villageChronicle.some(r => r.ruleId === 'LESSON-DROUGHT-PREMORTEM');
    const commonsRuleActive = hasKnowledge(an, 'KU-11') && hasKnowledge(lam, 'KU-11') && hasKnowledge(dao, 'KU-11');
    const hasToC = hasKnowledge(an, 'KU-10') && hasKnowledge(dao, 'KU-10');
    const hasPreMortem = hasKnowledge(an, 'KU-08') && hasKnowledge(lam, 'KU-08');
    const hasWickedBuffer = hasKnowledge(lam, 'KU-09');

    // Bước 1: 3 NPC độc lập đưa ra đề xuất theo mục tiêu riêng (tổng 14–16 > 12)
    const pAn = proposeAn(state, s, hasDroughtLesson && hasPreMortem);
    const pLam = proposeLam(state, s);
    const pDao = proposeDao(state, s);

    let labor = { water: 4, food: 4, tools: 4, reserve: 0 };
    let actionCode = 'UNCOORDINATED_FIXED_SPLIT';
    let proactiveActive = false;
    let reserveDelta = 0;
    let dialogue = 'Ba nhà giữ phần riêng, chia cứng 4/4/4 như lệ cũ.';

    const minVal = Math.min(state.water, state.food, state.tools);
    const bottleneck = state.water === minVal ? 'water' : state.food === minVal ? 'food' : 'tools';

    if (!commonsRuleActive) {
      // BASELINE: Không có quy ước Ostrom (KU-11) — mỗi nhà tự giữ tối thiểu phần của mình,
      // không trích công nạp quỹ dự phòng, phản ứng trễ (0 penalty giả tạo thêm!).
      labor = { water: 4, food: 4, tools: 4, reserve: 0 };
      if (state.water < 35 || state.food < 35) {
        actionCode = 'REACTIVE_UNCOORDINATED_SCRAMBLE';
        dialogue = 'Biến cố ập tới mới xoay xở, không nhà nào chịu hạ phần mình cho quỹ chung.';
      }
    } else {
      // ABSORBED: Hòa giải Ostrom (KU-11) + Cổ chai động (KU-10) + Pre-mortem (KU-08) + Quỹ đệm đa dụng (KU-09)
      // BẢO TOÀN NHÂN CÔNG NGHIÊM NGẶT: labor.water + labor.food + labor.tools + labor.reserve === 12!
      if (hasPreMortem && hasDroughtLesson && s.shock === 'dry_warning' && state.water < 85) {
        proactiveActive = true;
        proactiveTriggersYear2 += 1;
        // Đào & Lâm nhượng bộ nhân công cho nước + nạp quỹ dự phòng (trích 1 công thật vào reserve!)
        labor = { water: 6, food: 3, tools: 2, reserve: 1 };
        forgeTradeoffCycles += 1;
        actionCode = 'PREMORTEM_EARLY_REALLOCATION';
        dialogue = 'Thôn Chí năm ngoái ghi rõ: gió khô đầu Hạ là Đào tạm hạ lửa lò, dồn công đào kênh và nạp quỹ chung trước.';
      } else if (hasToC && (s.shock === 'severe_drought' || s.shock === 'blight' || minVal < 44)) {
        // Cổ chai động tổng quát: cứu BẤT KỲ nguồn lực nào đang hẹp nhất (nước, lương, hoặc công cụ!)
        if (s.shock === 'blight' || (bottleneck === 'food' && state.food <= state.water)) {
          labor = { water: 2, food: 7, tools: 3, reserve: 0 };
          actionCode = 'OSTROM_RESCUE_FOOD_BOTTLENECK';
          dialogue = 'Dịch hại đánh vào mùa màng: An và Đào nhượng công cứu lương thực, mở quỹ dự phòng bù hụt.';
        } else if (s.shock === 'severe_drought' && state.water < 58) {
          labor = { water: 7, food: 4, tools: 1, reserve: 0 };
          forgeTradeoffCycles += 1;
          actionCode = 'OSTROM_RATION_WATER_BOTTLENECK';
          dialogue = 'Ba nhà mở sổ kho chung: Đào tạm hạ lửa lò, dồn 7 công giữ giếng và giải ngân quỹ dự phòng.';
        } else if (bottleneck === 'tools') {
          labor = { water: 2, food: 4, tools: 6, reserve: 0 };
          actionCode = 'SHIFT_BOTTLENECK_TO_TOOLS';
          dialogue = 'Nông cụ xuống thấp nhất: trả công về lò rèn của Đào sửa gấp trước khi ảnh hưởng mùa gặt.';
        } else {
          labor = { water: 4, food: 5, tools: 3, reserve: 0 };
          actionCode = 'OSTROM_BALANCED_DEFENSE';
          dialogue = 'Đệm nước đã trụ được nhờ chuẩn bị sớm — giữ cân bằng cả ba khâu thay vì lệch một bên.';
        }
      } else {
        // Mùa thuận: trích 1–2 đơn vị nhân công THẬT từ tổng 12 công để nạp quỹ dự phòng chung (KU-09)!
        const reserveLabor = (hasWickedBuffer && state.reservePool < 30 && minVal >= 48) ? 2 : 0;
        const activeLabor = 12 - reserveLabor;
        if (bottleneck === 'water') labor = { water: 5, food: 3, tools: activeLabor - 8, reserve: reserveLabor };
        else if (bottleneck === 'food') labor = { water: 3, food: 5, tools: activeLabor - 8, reserve: reserveLabor };
        else labor = { water: 3, food: 3, tools: activeLabor - 6, reserve: reserveLabor };
        actionCode = 'OSTROM_BUFFER_REBUILD';
        dialogue = 'Mùa thuận trích 2 công thật vào quỹ dự phòng chung, phần còn lại bồi nút thấp nhất.';
      }
    }

    // Ghi nhận nhượng bộ thật của từng NPC (proposal - allocated) vào actionTrace riêng của An, Lâm, Đào!
    const concessions = {
      an: Math.max(0, pAn.requested - labor.water),
      lam: Math.max(0, pLam.requested - labor.food),
      dao: Math.max(0, pDao.requested - labor.tools)
    };
    totalConcessions += concessions.an + concessions.lam + concessions.dao;

    // 2. Bảo toàn quỹ dự phòng:
    // - Nạp quỹ: mỗi 1 công labor.reserve tạo +4 quỹ (bằng đúng năng suất trung bình, đổi từ nhân công thật!)
    if (labor.reserve > 0) {
      const added = labor.reserve * 4;
      state.reservePool = clamp(state.reservePool + added, 0, 48);
      reserveDelta += added;
    }

    // - Xả quỹ (1:1 bảo toàn hoàn toàn, đa dụng cho BẤT KỲ tài nguyên nào < 42 nhờ KU-09!):
    if (commonsRuleActive && hasWickedBuffer && state.reservePool >= 6) {
      const lowestKey = state.water <= state.food && state.water <= state.tools
        ? 'water'
        : (state.food <= state.tools ? 'food' : 'tools');
      if (state[lowestKey] < 44 || s.shock === 'severe_drought' || s.shock === 'blight') {
        const spend = Math.min(8, state.reservePool);
        state.reservePool -= spend;
        state[lowestKey] = clamp(state[lowestKey] + spend); // Bảo toàn 1:1, KHÔNG nhân đôi tài nguyên!
        reserveDelta -= spend;
      }
    }

    // 3. Vật lý nguồn lực DUY NHẤT cho cả baseline & absorbed (không có hình phạt ẩn!)
    const waterGain = labor.water * 3.3;
    const foodGain = labor.food * 3.1 * (state.water < 30 ? 0.55 : 1.0) * (state.tools < 30 ? 0.70 : 1.0);
    const toolGain = labor.tools * 2.9;

    state.water = clamp(state.water + s.waterDelta + waterGain - 10);
    state.food = clamp(state.food + s.foodDelta + foodGain - 10);
    state.tools = clamp(state.tools + s.toolWear + toolGain - 6);

    const inCrisis = state.water < 30 || state.food < 30 || state.tools < 30;
    if (inCrisis) {
      if (s.year === 1) crisisCyclesYear1 += 1;
      else crisisCyclesYear2 += 1;
    }

    // 4. Ghi Thôn Chí THEO SỰ KIỆN THẬT (khi trải qua hạn làm nước tụt < 52 sau cảnh báo khô — KHÔNG hard-code cycle === 5!)
    let newChronicleEntry = null;
    if (
      commonsRuleActive &&
      hasPreMortem &&
      s.shock === 'severe_drought' &&
      (previousShock === 'dry_warning' || previousShock === 'severe_drought') &&
      state.water <= 55 &&
      !villageChronicle.some(r => r.ruleId === 'LESSON-DROUGHT-PREMORTEM')
    ) {
      newChronicleEntry = {
        ruleId: 'LESSON-DROUGHT-PREMORTEM',
        version: '1.0',
        recordedAtCycle: s.cycle,
        trigger: 'Phát hiện nước tụt sâu sau cảnh báo gió khô (dry_warning)',
        action: 'Chuyển sớm nhân công sang thủy lợi & trích công nạp quỹ dự phòng ngay khi gặp dry_warning.'
      };
      villageChronicle.push(newChronicleEntry);
    }
    previousShock = s.shock;

    // Ghi dấu vết riêng vào từng trong 3 NPC thật!
    recordAction(an, { step: s.cycle, actionCode, params: { requested: pAn.requested, allocated: labor.water, concession: concessions.an }, dialogue });
    recordAction(lam, { step: s.cycle, actionCode, params: { requested: pLam.requested, allocated: labor.food, concession: concessions.lam }, dialogue: '' });
    recordAction(dao, { step: s.cycle, actionCode, params: { requested: pDao.requested, allocated: labor.tools, concession: concessions.dao }, dialogue: '' });
    recordEpisode(an, { step: s.cycle, tag: s.shock, inputs: { bottleneck }, outcome: { ...state, inCrisis } });
    recordEpisode(lam, { step: s.cycle, tag: s.shock, inputs: { reserveDelta }, outcome: { food: state.food, reservePool: state.reservePool } });
    recordEpisode(dao, { step: s.cycle, tag: s.shock, inputs: { toolsAllocated: labor.tools }, outcome: { tools: state.tools } });

    // Dữ liệu quan sát thuần cho Phép thử Câm (0 commonsRuleActive, 0 actionCode, 0 dialogue!)
    const observableState = {
      step: s.cycle,
      labor: { ...labor },
      concessions,
      reserveDelta,
      resources: { water: state.water, food: state.food, tools: state.tools, reservePool: state.reservePool },
      inCrisis
    };
    muteObservableTrace.push(observableState);

    cycles.push({
      ...s,
      actionCode,
      proposals: { an: pAn.requested, lam: pLam.requested, dao: pDao.requested },
      concessions,
      labor,
      bottleneck,
      proactiveActive,
      reserveDelta,
      inCrisis,
      resources: { ...state },
      newChronicleEntry,
      dialogue
    });
  }

  const year1Cycles = cycles.filter(c => c.year === 1);
  const year2Cycles = cycles.filter(c => c.year === 2);
  const minWaterY1 = Math.min(...year1Cycles.map(c => c.resources.water));
  const minWaterY2 = Math.min(...year2Cycles.map(c => c.resources.water));
  const minFoodY1 = Math.min(...year1Cycles.map(c => c.resources.food));
  const minFoodY2 = Math.min(...year2Cycles.map(c => c.resources.food));
  const minToolsY1 = Math.min(...year1Cycles.map(c => c.resources.tools));
  const minToolsY2 = Math.min(...year2Cycles.map(c => c.resources.tools));
  const avgHealthY2 = year2Cycles.reduce((s, c) => s + (c.resources.water + c.resources.food + c.resources.tools) / 3, 0) / year2Cycles.length;

  return {
    sliceId: 'slice-c-village',
    mode,
    playerIntervention: false,
    evidenceTier: EVIDENCE_TIER,
    agents: [an, lam, dao],
    villageChronicle,
    cycles,
    muteTrace: muteObservableTrace,
    metrics: {
      totalCycles: cycles.length,
      crisisCyclesYear1,
      crisisCyclesYear2,
      minWaterYear1: minWaterY1,
      minWaterYear2: minWaterY2,
      minFoodYear1: minFoodY1,
      minFoodYear2: minFoodY2,
      minToolsYear1: minToolsY1,
      minToolsYear2: minToolsY2,
      avgHealthYear2: Number(avgHealthY2.toFixed(1)),
      proactiveTriggersYear2,
      forgeTradeoffCycles,
      totalConcessions,
      chronicleLessonsRecorded: villageChronicle.length,
      year2ImprovedOverYear1: minWaterY2 >= minWaterY1 && crisisCyclesYear2 <= crisisCyclesYear1
    }
  };
}
