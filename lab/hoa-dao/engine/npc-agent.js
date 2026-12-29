// Kiến trúc NPC 6 Lớp Tất Định (Offline, Không cần LLM, Không đọc state.diary)
// Dùng chung cho cả 3 lát cắt thực chứng để chứng minh tri thức sống trong HÀNH VI, không chỉ lời thoại.

export function createNpcAgent(config) {
  const {
    id,
    name,
    role,
    mode = 'absorbed', // 'baseline' | 'absorbed'
    knowledgeIds = [],
    blindSpots = [],
    aspirations = [],
    initialSkills = {},
    initialResources = {}
  } = config;

  return {
    id,
    name,
    role,
    mode,
    // Lớp 1: Sổ Tri Thức & Điểm Mù riêng của từng NPC
    knowledgeLedger: mode === 'absorbed' ? [...knowledgeIds] : [],
    blindSpots: [...blindSpots],
    // Lớp 2: Khát vọng & Ưu tiên (tạo khác biệt quan điểm giữa các NPC)
    aspirations: [...aspirations],
    // Lớp 3: Kỹ năng, Thói quen & Trạng thái Mệt mỏi (sinh học)
    skills: { ...initialSkills },
    fatigue: 0,
    // Lớp 4: Bộ nhớ sự kiện có cấu trúc (CHỈ từ thế giới/quy trình, tuyệt đối KHÔNG từ diary người chơi)
    episodicLog: [],
    learnedRules: [],
    // Lớp 5: Tài nguyên cục bộ gắn với công trình của NPC
    resources: { ...initialResources },
    // Lớp 6: Dấu vết hành vi thuần cấu trúc (dùng cho Phép thử Câm)
    actionTrace: []
  };
}

export function hasKnowledge(agent, kuId) {
  return agent.mode === 'absorbed' && agent.knowledgeLedger.includes(kuId);
}

export function recordEpisode(agent, entry) {
  agent.episodicLog.push({
    step: entry.step,
    tag: entry.tag,
    inputs: entry.inputs ? { ...entry.inputs } : {},
    outcome: entry.outcome ? { ...entry.outcome } : {},
    defect: entry.defect || null
  });
}

export function recordAction(agent, action) {
  agent.actionTrace.push({
    step: action.step,
    actionCode: action.actionCode,
    params: action.params ? { ...action.params } : {},
    // Tách biệt trường hiển thị lời thoại (sẽ bị cắt sạch khi bật Phép thử Câm)
    dialogue: action.dialogue || '',
    note: action.note || ''
  });
}

export function stripDialogueFromTrace(trace) {
  return trace.map(item => ({
    step: item.step,
    actionCode: item.actionCode,
    params: item.params
  }));
}
