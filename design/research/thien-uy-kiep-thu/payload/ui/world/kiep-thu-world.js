/* Thiên Uy · Kiếp Thú — deterministic research world clock.
 * One immutable scenario epoch, no storage, no player inputs, no live mutations.
 * All numeric scale/threat values are staging guides, not canon or combat balance.
 */
(function (root, factory) {
  'use strict';
  const api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  if (root) root.KiepThuWorld = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';
  const DAY = 86_400_000;
  const EPOCH_MS = Date.UTC(2026, 11, 28);
  const TAU = 2 * Math.PI;
  // The first stage must already have imposing physical presence.
  // Stage labels interpret the curve, never alter it.
  const stages = Object.freeze([
    Object.freeze({ day: 0, name: 'Trầm tức', image: 'Một sinh mệnh khổng lồ yên lặng ngoài thôn.' }),
    Object.freeze({ day: 7, name: 'Mạch động', image: 'Hơi thở dày hơn, sương quanh sống núi chuyển động.' }),
    Object.freeze({ day: 30, name: 'Vươn sơn', image: 'Sống lưng và các khối địa tầng vươn rõ khỏi mây.' }),
    Object.freeze({ day: 90, name: 'Thiên uy', image: 'Bóng hình đổi hẳn đường chân trời.' }),
    Object.freeze({ day: 365, name: 'Kiếp thành', image: 'Thiên địa đổi khác; luật kiếp nạn cần được nghiệm thu riêng.' })
  ]);
  const clamp01 = n => Math.max(0, Math.min(1, n));
  const modulo = (x, n) => ((x % n) + n) % n;
  // Clamped smoothstep: no sharp visual change at beginning or end.
  function smoothstep(n) { n = clamp01(n); return n * n * (3 - 2 * n); }
  function stateAt(nowMs = Date.now(), options = {}) {
    if (typeof nowMs !== 'number' || !Number.isFinite(nowMs) || Math.abs(nowMs) > 8.64e15)
      throw new RangeError('Kiếp Thú: nowMs phải là dấu thời gian UTC hợp lệ.');
    if (options === null || typeof options !== 'object') throw new TypeError('Kiếp Thú: options phải là đối tượng.');
    // Deliberately do not read any player-derived parameters: they cannot affect the result.
    // previewAgeDays is opt-in for an isolated art comparison only; never persisted.
    const preview = options.previewAgeDays != null;
    const worldAgeDays = Math.max(0, (nowMs - EPOCH_MS) / DAY);
    const ageDays = preview ? options.previewAgeDays : worldAgeDays;
    if (typeof ageDays !== 'number' || !Number.isFinite(ageDays) || ageDays < 0 || ageDays > 1e8)
      throw new RangeError('Kiếp Thú: tuổi thử phải là số ngày hợp lệ không âm.');
    let stageIndex = 0;
    for (let i = 1; i < stages.length; i++) if (ageDays >= stages[i].day) stageIndex = i;
    // Continuous, strictly increasing formulas (including between named stages).
    const relativeScale = 1 + 0.3 * Math.log1p(ageDays / 3);
    const threatIndex = 100 * Math.pow(1 + ageDays / 7, 1.25);
    const vigor = ageDays / (ageDays + 60);
    // Visual cycles depend ONLY on the common clock. A fixed comparison age still moves.
    // Modulo avoids multiplying huge absolute UNIX epochs by angular frequency.
    const timeSec = (nowMs - EPOCH_MS) / 1000;
    // Breath remains steady as amplitude grows. Smooth chest rise/return, without a screen shake.
    const breathPeriod = 10.8; // fixed clock carrier; age changes amplitude not phase
    const breath = 0.5 - 0.5 * Math.cos(TAU * modulo(timeSec, breathPeriod) / breathPeriod);
    const breathScale = 1 + (0.007 + 0.004 * vigor) * breath;
    const mistDrift = Math.sin(TAU * modulo(timeSec, 43) / 43);
    const mistLift = 0.16 + 0.10 * vigor + 0.045 * breath;
    // Opening an eye is rare (~11 seconds each 4 minutes), in a local feature only.
    const eyePhase = modulo(timeSec + 31, 240);
    const eye = eyePhase < 4 ? smoothstep(eyePhase / 4) :
      eyePhase <= 7 ? 1 :
      eyePhase < 11 ? smoothstep((11 - eyePhase) / 4) : 0;
    const wake = eye * (0.17 + 0.17 * vigor);
    // A deep exhale in the same rare cycle moves the actual distant environment:
    // exposed slope -> local rock fall -> dust settling. Never village-wide.
    // Pure evaluation of absolute time makes the event reproducible across visits.
    const pressure = smoothstep((eyePhase - 7) / 5) * (1 - smoothstep((eyePhase - 12) / 5));
    const strength = 0.22 + 0.72 * vigor;
    const falling = eyePhase >= 13 && eyePhase < 21;
    const fallProgress = falling ? (eyePhase - 13) / 8 : 0;
    const debris = strength * smoothstep((eyePhase - 16) / 5) *
      (1 - smoothstep((eyePhase - 21) / 10));
    const ridge = Object.freeze({
      active: eyePhase >= 7 && eyePhase < 31,
      fogDispersal: strength * pressure,
      wind: strength * pressure,
      falling, fallProgress, debris,
      strength
    });
    return Object.freeze({
      epochMs: EPOCH_MS, worldAgeDays, ageDays, preview,
      stageIndex, stageName: stages[stageIndex].name,
      relativeScale, threatIndex, vigor,
      breath, breathScale, mistLift, mistDrift, eye, wake, ridge
    });
  }
  return Object.freeze({ EPOCH_MS, DAY, stages, stateAt });
});
