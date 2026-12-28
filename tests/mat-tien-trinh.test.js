// Việc G-06: kiểm định độc lập chính sách bảo toàn dữ liệu R23-02.
// Không gọi copies(), holds(), expendable() hay untouched() của game/storage.js để tự chấm.
import test from 'node:test';
import assert from 'node:assert/strict';
import { apply, fresh } from '../game/engine.js';
import { DAY_BACKUP, SAVE_KEY, decode, dropCopy, read, restore, retryBackup, write } from '../game/storage.js';

const PREVIOUS = SAVE_KEY + '.previous';
const SPARES = [PREVIOUS, PREVIOUS + '.2', PREVIOUS + '.3', PREVIOUS + '.4'];
const LINEAGE = SAVE_KEY + '.nguon';
const IMPORTED = SAVE_KEY + '.nhap';
const ALL_SLOTS = [SAVE_KEY, DAY_BACKUP, ...SPARES];
const SLOT_KEY = {
  morning: DAY_BACKUP,
  previous: SPARES[0],
  older: SPARES[1],
  older2: SPARES[2],
  older3: SPARES[3]
};

// Bộ sinh số ngẫu nhiên có hạt giống (mulberry32), chạy lại ra đúng chuỗi.
function prng(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6D2B79F5) >>> 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// Kho giả đo chính xác theo từng byte (key.length + value.length).
class QuotaBox {
  constructor(limit = Infinity) {
    this.map = new Map();
    this.limit = limit;
  }
  used() {
    let n = 0;
    for (const [k, v] of this.map) n += k.length + v.length;
    return n;
  }
  getItem(k) { return this.map.has(k) ? this.map.get(k) : null; }
  setItem(k, v) {
    v = String(v);
    const old = this.map.has(k) ? k.length + this.map.get(k).length : 0;
    if (this.used() - old + k.length + v.length > this.limit) {
      throw Object.assign(new Error('QuotaExceededError'), { name: 'QuotaExceededError' });
    }
    this.map.set(k, v);
  }
  removeItem(k) { this.map.delete(k); }
}

// Đọc độc lập các bản có nhân vật đang còn trên 6 ô nhớ (không dùng copies/describe).
function usableSlots(store) {
  const found = new Map();
  for (const key of ALL_SLOTS) {
    let raw = store.getItem(key);
    if (raw === null) continue;
    if (key === DAY_BACKUP) {
      if (raw.length <= 10 || !/^\d{4}-\d{2}-\d{2}$/.test(raw.slice(0, 10))) continue;
      raw = raw.slice(10);
    }
    try {
      const obj = JSON.parse(raw);
      if (obj && typeof obj === 'object' && obj.version === 2 && obj.profile && typeof obj.profile.name === 'string' && obj.profile.name.trim()) {
        found.set(key, raw);
      }
    } catch {}
  }
  return found;
}

// Mô hình phả hệ thật độc lập: chỉ ghi quan hệ cha->con khi thao tác thật sự chạy từ cha sang con.
class IndependentOracle {
  constructor() {
    this.ancestors = new Map();
    this.real = new Set();
    this.untouchedTrials = new Set();
  }
  recordReal(childRaw, parentRaw = null) {
    if (!this.ancestors.has(childRaw)) this.ancestors.set(childRaw, new Set());
    if (parentRaw && parentRaw !== childRaw) {
      this.ancestors.get(childRaw).add(parentRaw);
      const pa = this.ancestors.get(parentRaw);
      if (pa) for (const a of pa) this.ancestors.get(childRaw).add(a);
    }
    if (!this.untouchedTrials.has(childRaw)) this.real.add(childRaw);
  }
  recordTrial(raw) {
    if (!this.ancestors.has(raw)) this.ancestors.set(raw, new Set());
    if (!this.real.has(raw)) this.untouchedTrials.add(raw);
  }
  preserves(newer, older) {
    if (newer === older) return true;
    const anc = this.ancestors.get(newer);
    return !!(anc && anc.has(older));
  }
  findLost(beforeSlots, afterSlots, exempted = new Set()) {
    const afterVals = [...afterSlots.values()];
    const lost = [];
    for (const [slot, raw] of beforeSlots) {
      if (exempted.has(raw)) continue;
      if (this.untouchedTrials.has(raw) && !this.real.has(raw)) continue;
      if (!afterVals.some(cur => this.preserves(cur, raw))) {
        lost.push({ slot, raw });
      }
    }
    return lost;
  }
}

// Điều khiển đồng hồ giả cục bộ cho từng test và luôn trả về Date gốc trong finally.
function withFakeClock(startIso, fn) {
  const RealDate = globalThis.Date;
  let nowMs = RealDate.parse(startIso);
  const clock = {
    advanceDays(d) { nowMs += d * 86400_000; },
    advanceMs(ms) { nowMs += ms; },
    now() { return new RealDate(nowMs); }
  };
  globalThis.Date = class extends RealDate {
    constructor(...args) { super(...(args.length ? args : [nowMs])); }
    static now() { return nowMs; }
  };
  try {
    return fn(clock);
  } finally {
    globalThis.Date = RealDate;
  }
}

let seq = 0;
const nextId = () => 'g06_' + (++seq);
function makeHero(clock, name, { tasks = 1, restStart = null, unmute = false, planning = false, pad = 0 } = {}) {
  clock.advanceMs(1200);
  let s = apply(fresh(), { type: 'create', name, avatar: 'Thanh Vân' }, clock.now(), nextId).state;
  if (unmute) s = apply(s, { type: 'sound' }, clock.now(), nextId).state;
  for (let i = 0; i < tasks; i++) {
    clock.advanceMs(1200);
    const title = `V_${name}_${++seq}_${'x'.repeat(pad)}`.slice(0, 90);
    s = apply(s, { type: 'add', data: { title, field: 'Học tập', period: 'daily', priority: 'Vừa', difficulty: 1, mode: 'check', target: 1 } }, clock.now(), nextId).state;
  }
  if (planning) {
    clock.advanceMs(1200);
    s = apply(s, { type: 'add', data: { title: `KH_${++seq}`, field: 'Học tập', period: 'long', horizon: 'open', priority: 'Cao', difficulty: 2, mode: 'count', target: 10 } }, clock.now(), nextId).state;
  }
  if (restStart !== null) {
    s = apply(s, { type: 'dayRest', rest: [restStart, restStart + 60] }, clock.now(), nextId).state;
  }
  return s;
}

function mutate(clock, s, kind, r) {
  clock.advanceMs(1100);
  if (kind === 'dayRest') {
    const cur = s.dongNgay?.rest?.[0];
    const pool = [720, 750, 780, 810].filter(m => m !== cur);
    const pick = pool[Math.floor(r() * pool.length)];
    return apply(s, { type: 'dayRest', rest: [pick, pick + 60] }, clock.now(), nextId).state;
  }
  if (kind === 'sound') {
    return apply(s, { type: 'sound' }, clock.now(), nextId).state;
  }
  if (kind === 'delete' && s.tasks.length > 0) {
    return apply(s, { type: 'delete', id: s.tasks[s.tasks.length - 1].id }, clock.now(), nextId).state;
  }
  return apply(s, { type: 'dayAdd', text: `Việc ${++seq}` }, clock.now(), nextId).state;
}

test('G-06 · đối chứng R23-02: hai nhánh khác giờ nghỉ (nhật ký giống nhau) đều được giữ (phải hỏng trên b26aff7)', () => {
  withFakeClock('2026-12-28T09:00:00+07:00', clock => {
    const store = new QuotaBox(Infinity);
    const oracle = new IndependentOracle();

    const base = makeHero(clock, 'An', { tasks: 2, restStart: 720 });
    const rawBase = JSON.stringify(base);
    write(store, base);
    oracle.recordReal(rawBase);

    clock.advanceDays(1);
    const br1 = apply(base, { type: 'dayRest', rest: [750, 810] }, clock.now(), nextId).state;
    const rawBr1 = JSON.stringify(br1);
    write(store, br1);
    oracle.recordReal(rawBr1, rawBase);

    // Quay về base rồi rẽ nhánh thứ hai (rest 13:00), nhật ký giống hệt br1.
    restore(store, rawBase);
    const br2 = apply(base, { type: 'dayRest', rest: [780, 840] }, clock.now(), nextId).state;
    const rawBr2 = JSON.stringify(br2);
    write(store, br2);
    oracle.recordReal(rawBr2, rawBase);
    assert.deepEqual(br1.log, br2.log);

    clock.advanceDays(1);
    const before = usableSlots(store);
    const br2Next = apply(br2, { type: 'dayAdd', text: 'Việc nhánh hai' }, clock.now(), nextId).state;
    write(store, br2Next);
    oracle.recordReal(JSON.stringify(br2Next), rawBr2);

    for (let i = 0; i < 2; i++) {
      const ext = JSON.stringify(makeHero(clock, 'Tep' + i, { tasks: 1 }));
      restore(store, ext);
      oracle.recordTrial(ext);
    }

    const lost = oracle.findLost(before, usableSlots(store));
    assert.equal(lost.length, 0, 'Mất nhánh tiến trình có nhật ký giống nhau: ' + lost.map(x => x.slot).join(', '));
  });
});

test('G-06 · 2.000 chuỗi ngẫu nhiên có hạt giống với mô hình độc lập (qua ngày, lùi giờ, đầy bộ nhớ, mất/hỏng/cũ nguon)', () => {
  withFakeClock('2026-12-28T09:00:00+07:00', clock => {
    // Tạo sẵn nhóm tệp ngoài hợp lệ để 2.000 chuỗi chạy dưới 5 giây.
    const extPool = Array.from({ length: 12 }, (_, i) =>
      JSON.stringify(makeHero(clock, 'Ngoai' + i, { tasks: (i % 3) + 1, restStart: 720 + (i % 3) * 30 }))
    );

    let totalOps = 0;
    let totalRefused = 0;
    const SEEDS = 2000;

    for (let seed = 1; seed <= SEEDS; seed++) {
      const r = prng(seed * 2654435761 + 17);
      const store = new QuotaBox(Infinity);
      const oracle = new IndependentOracle();
      const nguonHistory = [];
      const trace = [];

      const hero0 = makeHero(clock, 'H' + seed, { tasks: 1, restStart: 720 });
      const raw0 = JSON.stringify(hero0);
      write(store, hero0);
      oracle.recordReal(raw0);

      const steps = 10 + Math.floor(r() * 5);
      for (let step = 0; step < steps; step++) {
        const curNguon = store.getItem(LINEAGE);
        if (curNguon !== null && nguonHistory.length < 4) nguonHistory.push(curNguon);

        store.limit = r() < 0.30 ? store.used() + Math.floor(r() * 3500) : Infinity;
        const before = usableSlots(store);
        const exempted = new Set();
        const op = r();

        try {
          if (op < 0.36) {
            const liveRaw = store.getItem(SAVE_KEY);
            if (liveRaw && before.has(SAVE_KEY)) {
              const live = decode(liveRaw);
              const kind = ['dayAdd', 'dayRest', 'sound', 'delete'][Math.floor(r() * 4)];
              const next = mutate(clock, live, kind, r);
              const nextRaw = JSON.stringify(next);
              if (nextRaw !== liveRaw) {
                trace.push(`write(${kind})`);
                write(store, next);
                if (store.getItem(SAVE_KEY) === nextRaw) oracle.recordReal(nextRaw, liveRaw);
              }
            }
          } else if (op < 0.54) {
            const extRaw = extPool[Math.floor(r() * extPool.length)];
            trace.push('restore(ext)');
            restore(store, extRaw);
            oracle.recordTrial(extRaw);
          } else if (op < 0.66) {
            const cands = [...before.entries()].filter(([k]) => k !== SAVE_KEY);
            if (cands.length) {
              const [slot, pickRaw] = cands[Math.floor(r() * cands.length)];
              trace.push(`restore(${slot})`);
              restore(store, pickRaw);
            }
          } else if (op < 0.78) {
            const delta = r() < 0.65 ? (1 + Math.floor(r() * 2)) : -(1 + Math.floor(r() * 2));
            clock.advanceDays(delta);
            trace.push(`clock(${delta}d)`);
          } else if (op < 0.85) {
            trace.push('retryBackup');
            retryBackup(store);
          } else if (op < 0.93) {
            const m = Math.floor(r() * 4);
            if (m === 0) { store.removeItem(LINEAGE); trace.push('del(nguon)'); }
            else if (m === 1) { store.map.set(LINEAGE, '{hong'); trace.push('corrupt(nguon)'); }
            else if (m === 2) { store.map.set(LINEAGE, '{}'); trace.push('empty(nguon)'); }
            else if (nguonHistory.length) {
              store.map.set(LINEAGE, nguonHistory[Math.floor(r() * nguonHistory.length)]);
              trace.push('stale(nguon)');
            }
          } else {
            const curMain = store.getItem(SAVE_KEY);
            if (curMain && before.has(SAVE_KEY)) {
              exempted.add(curMain);
              store.map.set(SAVE_KEY, '{hong');
              trace.push('corrupt(main)');
            }
          }
          totalOps++;
        } catch {
          totalRefused++;
        }

        const lost = oracle.findLost(before, usableSlots(store), exempted);
        assert.equal(
          lost.length,
          0,
          `Hạt giống ${seed} bước ${step} (${trace.join(' -> ')}) mất ${lost.map(x => x.slot).join(', ')}`
        );
      }
    }

    assert.ok(totalOps >= 10000, 'Phải chạy đủ thao tác thực tế: ' + totalOps);
    assert.ok(totalRefused >= 100, 'Phải chạm đủ tình huống từ chối/đầy bộ nhớ: ' + totalRefused);
  });
});

test('G-06 · mô phỏng bản cũ 49f1ba3 ghi xen kẽ (không đụng nguon/nhap/previous.2..4), sau đó bản mới không làm mất tiến trình', () => {
  withFakeClock('2026-12-28T09:00:00+07:00', clock => {
    const store = new QuotaBox(Infinity);
    const oracle = new IndependentOracle();

    // Bản mới tạo và lưu tiến trình A qua 2 ngày.
    const a1 = makeHero(clock, 'An', { tasks: 2 });
    const rawA1 = JSON.stringify(a1);
    write(store, a1);
    oracle.recordReal(rawA1);

    clock.advanceDays(1);
    const a2 = apply(a1, { type: 'dayAdd', text: 'Việc ngày 2' }, clock.now(), nextId).state;
    const rawA2 = JSON.stringify(a2);
    write(store, a2);
    oracle.recordReal(rawA2, rawA1);

    // Giả lập bản cũ 49f1ba3 mở cùng localStorage: ghi bản mới a3 mà không cập nhật nguon hay nhap.
    const a3 = apply(a2, { type: 'dayAdd', text: 'Việc ở bản 49f1ba3' }, clock.now(), nextId).state;
    const rawA3 = JSON.stringify(a3);
    store.setItem(SAVE_KEY, rawA3);
    oracle.recordReal(rawA3, rawA2);

    // Quay lại bản 600efca: qua ngày mới, ghi tiếp và nhập thêm tiến trình B.
    clock.advanceDays(1);
    const before = usableSlots(store);
    const a4 = apply(a3, { type: 'dayAdd', text: 'Việc khi lên lại 600efca' }, clock.now(), nextId).state;
    const rawA4 = JSON.stringify(a4);
    write(store, a4);
    oracle.recordReal(rawA4, rawA3);

    const b1 = JSON.stringify(makeHero(clock, 'Binh', { tasks: 1 }));
    restore(store, b1);
    oracle.recordTrial(b1);

    assert.equal(oracle.findLost(before, usableSlots(store)).length, 0);
  });
});

test('G-06 · LỖI 1 (đang tái hiện trên 600efca): thien-menh.save.nhap không bị xóa khi ghi khiến mất bản cuối của tiến trình thật', () => {
  // Khi Claude sửa lỗi này trong game/storage.js, bài này sẽ HỎNG để nhắc đổi khẳng định sang bảo toàn (>= 1 bản An còn lại).
  withFakeClock('2026-12-28T09:00:00+07:00', clock => {
    const store = new QuotaBox(Infinity);

    // 1. Ngày 1: tạo và chơi tiến trình An (bật âm thanh -> muted: false dài 5 ký tự, thêm 1 việc thật).
    const sA = makeHero(clock, 'An', { tasks: 1, unmute: true });
    const rawA = JSON.stringify(sA);
    write(store, sA);

    // 2. Nhập tiến trình Binh, sang Ngày 2 chơi trên Binh -> PREVIOUS = An, DAY_BACKUP = Day2 + Binh_goc.
    const sB0 = makeHero(clock, 'Binh', { tasks: 0 });
    restore(store, JSON.stringify(sB0));
    clock.advanceDays(1);
    const sB1 = apply(read(store), { type: 'dayAdd', text: 'Việc của Bình' }, clock.now(), nextId).state;
    write(store, sB1);

    // 3. Mở Cài đặt -> "Khôi phục bản này" để quay lại An (từ PREVIOUS).
    //    restore() đặt thien-menh.save.nhap = mark(rawA), đồng thời giữ thêm bản sao ở previous.2.
    restore(store, rawA);

    // 4. Tắt âm thanh trên An (muted: false -> true, ngắn hơn 1 byte):
    //    nguon ghi rawA_tat đi tiếp từ rawA -> previous.2 trở thành expendable;
    //    nhưng thien-menh.save.nhap KHÔNG bị xóa.
    write(store, apply(read(store), { type: 'sound' }, clock.now(), nextId).state);

    // 5. Bộ nhớ đang sát ngưỡng hiện tại -> bật lại âm thanh (+1 byte, quay về đúng byte rawA):
    //    put() xóa previous.2 (bản sao cuối ngoài SAVE_KEY của An), còn thien-menh.save.nhap lại khớp SAVE_KEY!
    store.limit = store.used();
    write(store, apply(read(store), { type: 'sound' }, clock.now(), nextId).state);
    assert.equal(store.getItem(SAVE_KEY), rawA);
    assert.equal([...usableSlots(store).entries()].filter(([, v]) => v === rawA).length, 1);

    // 6. Nhập tệp Chi (nhỏ hơn An, đủ chỗ thay SAVE_KEY nhưng không đủ lưu thêm bản sao An):
    //    archiveCurrent() tưởng An là tệp mới nhập chưa dùng (untouched), nuốt QuotaExceededError và ghi đè SAVE_KEY!
    const sC = makeHero(clock, 'Chi', { tasks: 0 });
    store.limit = store.used() + 50;
    restore(store, JSON.stringify(sC));

    const anConLai = [...usableSlots(store).values()].filter(v => JSON.parse(v).profile.name === 'An');
    assert.equal(
      anConLai.length,
      0,
      'Lỗi 1 đã được sửa trên game/storage.js! Hãy đảo khẳng định này thành anConLai.length >= 1 hoặc restore() ném needsExport.'
    );
  });
});

test('G-06 · LỖI 2 (đang tái hiện trên 600efca): rollback() không dọn khóa PRE_*_BACKUP nên vỡ tính giao dịch khi đầy bộ nhớ', () => {
  // Khi Claude đưa các khóa PRE_*_BACKUP vào GUARDED (hoặc không ghi trước khi đủ chỗ), bài này sẽ HỎNG để nhắc đổi sang khẳng định giao dịch nguyên vẹn.
  withFakeClock('2026-12-28T09:00:00+07:00', clock => {
    const store = new QuotaBox(Infinity);

    // Tạo bản An lớn (15 việc) -> lưu vào previous.2 rồi xóa hết việc để SAVE_KEY nhỏ nhưng vẫn giữ phả hệ từ previous.2.
    let sA = makeHero(clock, 'An', { tasks: 15, pad: 70 });
    const rawAhuge = JSON.stringify(sA);
    write(store, sA);

    let sB = makeHero(clock, 'Binh', { tasks: 1 });
    restore(store, JSON.stringify(sB));
    clock.advanceDays(1);
    sB = apply(read(store), { type: 'dayAdd', text: 'Việc riêng của Bình' }, clock.now(), nextId).state;
    write(store, sB);

    restore(store, rawAhuge);
    let curA = read(store);
    while (curA.tasks.length > 0) {
      clock.advanceMs(1000);
      curA = apply(curA, { type: 'delete', id: curA.tasks[curA.tasks.length - 1].id }, clock.now(), nextId).state;
      write(store, curA);
    }

    // Tệp Dung lớn và có mục tiêu dài hạn (hasPlanning -> kích hoạt thien-menh.save.pre-plans).
    const rawD = JSON.stringify(makeHero(clock, 'Dung', { tasks: 18, pad: 75, planning: true }));
    const baseSnap = new Map(store.map);
    const baseBytes = store.used();

    let violated = null;
    for (let limit = baseBytes + 200; limit <= baseBytes + rawD.length; limit += 120) {
      const box = new QuotaBox(limit);
      box.map = new Map(baseSnap);
      let err = null;
      try { restore(box, rawD); } catch (e) { err = e; }
      if (!err) continue;
      if (box.getItem('thien-menh.save.pre-plans') !== null && box.getItem(SPARES[1]) === null) {
        violated = { limit, message: err.message, needsExport: err.needsExport };
        break;
      }
    }

    assert.ok(
      violated,
      'Lỗi 2 (rò rỉ pre-plans làm rollback() xóa mất previous.2) đã được sửa! Hãy đổi bài này sang khẳng định box.map khớp tuyệt đối baseSnap.'
    );
  });
});

test('G-06 · LỖI 3 (tầng API game/storage.js khi không có khóa 2 tab): ghi đè bản cũ làm nhiễm bẩn nguon và mất dây chuyền DAY_BACKUP', () => {
  withFakeClock('2026-12-28T09:00:00+07:00', clock => {
    const store = new QuotaBox(Infinity);
    const oracle = new IndependentOracle();

    // Tab 1 và Tab 2 cùng mở trên tiến trình A1.
    const a1 = makeHero(clock, 'An', { tasks: 1 });
    const rawA1 = JSON.stringify(a1);
    write(store, a1);
    oracle.recordReal(rawA1);
    const tab2Stale = read(store);

    // Tab 1 khôi phục Bình và chơi qua 2 ngày -> DAY_BACKUP = B1, SAVE_KEY = B2, PREVIOUS = A1.
    const b0 = makeHero(clock, 'Binh', { tasks: 1 });
    restore(store, JSON.stringify(b0));
    const b1 = apply(read(store), { type: 'dayAdd', text: 'Bình ngày 1' }, clock.now(), nextId).state;
    const rawB1 = JSON.stringify(b1);
    write(store, b1);
    oracle.recordReal(rawB1);

    clock.advanceDays(1);
    const b2 = apply(read(store), { type: 'dayAdd', text: 'Bình ngày 2' }, clock.now(), nextId).state;
    const rawB2 = JSON.stringify(b2);
    write(store, b2);
    oracle.recordReal(rawB2, rawB1);

    // Tab 2 (không đọc lại, không có Web Locks) ghi A2 từ bản cũ A1 lên SAVE_KEY đang chứa B2:
    // write() mặc định coi A2 đi tiếp từ B2 nên ghi sai nguon[A2] = [B2, B1]!
    const a2 = apply(tab2Stale, { type: 'dayAdd', text: 'An tab 2' }, clock.now(), nextId).state;
    const rawA2 = JSON.stringify(a2);
    write(store, a2);
    oracle.recordReal(rawA2, rawA1);

    // Hôm sau, Tab 2 ghi A3 -> keepMorning tin phả hệ sai trong nguon nên xóa luôn DAY_BACKUP (B1)!
    clock.advanceDays(1);
    const a3 = apply(a2, { type: 'dayAdd', text: 'An ngày 3' }, clock.now(), nextId).state;
    write(store, a3);
    oracle.recordReal(JSON.stringify(a3), rawA2);

    const binhConLai = [...usableSlots(store).values()].filter(v => JSON.parse(v).profile.name === 'Binh');
    assert.equal(binhConLai.length, 0, 'Xác nhận tầng API write() không kiểm tra bản gốc sẽ làm mất dây chuyền Bình.');
  });
});

test('G-06 · khóa nguon trỏ sai làm mất tiến trình khi khôi phục, còn nguon mất/hỏng/cũ vẫn an toàn', () => {
  withFakeClock('2026-12-28T09:00:00+07:00', clock => {
    // 1. nguon trỏ sai: nguon[B] giả nhận A là tổ tiên -> khi 4 ô đầy, restore(C) coi PREVIOUS(A) là expendable và xóa mất A!
    const store = new QuotaBox(Infinity);
    const a = makeHero(clock, 'An', { tasks: 2 });
    const rawA = JSON.stringify(a);
    write(store, a);

    const b0 = makeHero(clock, 'Binh', { tasks: 1 });
    restore(store, JSON.stringify(b0));
    clock.advanceDays(1);
    const b1 = apply(read(store), { type: 'dayAdd', text: 'Bình chơi thật' }, clock.now(), nextId).state;
    const rawB1 = JSON.stringify(b1);
    write(store, b1);

    // Tạo chuỗi nguon trỏ sai {mark(B1): [mark(A)]} qua một kho phụ (không gọi hàm nội bộ mark).
    const helper = new QuotaBox(Infinity);
    helper.setItem(SAVE_KEY, rawA);
    helper.setItem(PREVIOUS, rawA);
    write(helper, b1);
    store.setItem(LINEAGE, helper.getItem(LINEAGE));

    // Lấp 3 ô còn lại bằng 3 tiến trình riêng biệt để archiveCurrent phải dựa vào expendable(PREVIOUS).
    store.setItem(SPARES[1], JSON.stringify(makeHero(clock, 'D', { tasks: 1 })));
    store.setItem(SPARES[2], JSON.stringify(makeHero(clock, 'E', { tasks: 1 })));
    store.setItem(SPARES[3], JSON.stringify(makeHero(clock, 'F', { tasks: 1 })));

    restore(store, JSON.stringify(makeHero(clock, 'Chi', { tasks: 1 })));
    const anConLai = [...usableSlots(store).values()].filter(v => JSON.parse(v).profile.name === 'An');
    assert.equal(anConLai.length, 0, 'nguon trỏ sai cho phép ghi đè tiến trình An không có họ hàng.');
  });
});
