// Bản lưu giả lập "Một ngày 16 giờ việc" — dựng bằng engine thật của Thiên Mệnh (bản lưu v2),
// kèm 3 tuần lịch sử để Thiên Cơ có cái mà học. Mọi tên người và việc đều là hư cấu.
import {apply, fresh} from '../../../game/engine.js';
import {newLedger, review, setCapacity, answer} from '../engine/ledger.js';
import {addDays, rng, weekday} from '../engine/util.js';

export const TODAY = '2026-12-17';
const at = (day, hour = 12) => new Date(day + 'T' + String(hour).padStart(2, '0') + ':00:00');

export function makeIds(prefix = 'x') {
  let n = 0;
  return () => prefix + (++n).toString(36).padStart(4, '0');
}

export function hostStep(holder, action, day, hour, id) {
  holder.state = apply(holder.state, action, at(day, hour), id).state;
}

export function base(task) {
  return {difficulty: 2, priority: 'Vừa', mode: 'check', minutes: 0, start: '', due: '', notes: '', description: '', goal: '', ...task};
}

export function focusGrant(holder, task, day, hour, minutes, key) {
  let left = minutes, i = 0;
  while (left > 0) {
    const m = Math.min(120, left);
    holder.state.grants['focus:' + key + '-' + i++] = {type: 'focus', day, hour, seconds: m * 60, minutes: m, freeMinutes: m, applied: 0, extra: 0,
      mode: 'continuous', stone: 0, xp: 0, spirit: 0, linkedXp: 0, linkedSpirit: 0, linkedStone: 0, task: task.id, taskTitle: task.title, timeTask: false};
    left -= m;
  }
}

const find = (holder, title) => holder.state.tasks.find(t => t.title === title);

export function build16h({truth = {'Công việc': 1.4, 'Học tập': 1.15}, seed = 7, traces = false} = {}) {
  const r = rng(seed);
  const id = makeIds('t');
  const holder = {state: fresh()};
  const start = addDays(TODAY, -21);
  hostStep(holder, {type: 'create', name: 'Linh', avatar: 'Thanh Vân'}, start, 8, id);
  const add = (data, day = start) => hostStep(holder, {type: 'add', data: base(data)}, day, 8, id);

  add({title: 'Hoàn thành luận văn thạc sĩ', field: 'Học tập', period: 'long', mode: 'count', target: 6, unit: 'chương', horizon: 'custom', due: '2027-03-31', priority: 'Cao'});
  const goal = find(holder, 'Hoàn thành luận văn thạc sĩ');
  add({title: 'Tập thể dục', field: 'Sức khỏe', period: 'daily', minutes: 60});
  add({title: 'Đọc sách', field: 'Tinh thần', period: 'daily', minutes: 30, priority: 'Thấp'});
  add({title: 'Học tiếng Anh', field: 'Học tập', period: 'daily', minutes: 30});

  let ledger = setCapacity(newLedger(), {weekday: 600, weekend: 360});
  const work = ['Soạn đề xuất tính năng', 'Sửa luồng thanh toán', 'Phỏng vấn người dùng', 'Viết tài liệu bàn giao', 'Chuẩn bị họp khách hàng',
    'Rà soát số liệu tháng', 'Vẽ lại màn hình hồ sơ'];
  // Ba tuần lịch sử: việc Công việc có phiên Bế quan cho thấy thời gian thật dài hơn ước lượng.
  let wi = 0;
  for (let d = start; d < TODAY; d = addDays(d, 1)) {
    const weekend = [0, 6].includes(weekday(d));
    const doneToday = [];
    let workedToday = 0;
    if (!weekend) {
      for (let k = 0; k < 2; k++) {
        const est = [60, 90, 120][Math.floor(r() * 3)];
        const title = work[wi++ % work.length] + ' #' + wi;
        add({title, field: 'Công việc', period: 'once', minutes: est, priority: 'Cao', due: d}, d);
        const t = find(holder, title);
        const actual = Math.round(est * truth['Công việc'] * Math.exp(r.normal() * 0.12) / 5) * 5;
        focusGrant(holder, t, d, 9 + k * 3, actual, t.id);
        hostStep(holder, {type: 'complete', id: t.id}, d, 10 + k * 3, id);
        doneToday.push(t.id); workedToday += actual;
      }
      if (traces) {
        // TN2: kế hoạch đã chọn hôm đó, và một việc làm dở tới khi hết sức (sức thật ~ 400 phút; lời tự báo ~ 480).
        const title = 'Việc dở dang #' + d;
        add({title, field: 'Công việc', period: 'once', minutes: 180, priority: 'Vừa'}, d);
        const t = find(holder, title);
        const capTrue = Math.round(400 * Math.exp(r.normal() * 0.08));
        focusGrant(holder, t, d, 16, Math.max(15, capTrue - workedToday - 90), t.id + 'p');
        ledger.plans[d] = {optionId: 'protect', decisions: [...doneToday, t.id].map(x => ({itemId: x, title: '', kind: 'flex', action: 'keep', minutes: 60}))};
        hostStep(holder, {type: 'delete', id: t.id}, d, 23, id);
      }
      ledger = review(ledger, d, {capacity: Math.round((480 + r.normal() * 25) / 15) * 15, fit: 'quá nhiều'});
    }
    // Thói quen: thể dục buổi sáng; tiếng Anh tối, có phiên Bế quan.
    if (r() < 0.8) hostStep(holder, {type: 'complete', id: find(holder, 'Tập thể dục').id}, d, 6, id);
    if (r() < 0.6) {
      const en = find(holder, 'Học tiếng Anh');
      focusGrant(holder, en, d, 21, Math.round(30 * truth['Học tập'] * Math.exp(r.normal() * 0.1)), en.id + d.replaceAll('-', ''));
      hostStep(holder, {type: 'complete', id: en.id}, d, 21, id);
    }
    if (r() < 0.5) hostStep(holder, {type: 'complete', id: find(holder, 'Đọc sách').id}, d, 22, id);
  }
  // Luận văn: tuần trước có viết, năm ngày nay chưa đụng tới.
  add({title: 'Viết chương 2 luận văn', field: 'Học tập', period: 'once', minutes: 120, goal: goal.id, contribution: 1}, addDays(TODAY, -14));
  const ch2 = find(holder, 'Viết chương 2 luận văn');
  focusGrant(holder, ch2, addDays(TODAY, -12), 20, 140, ch2.id);
  hostStep(holder, {type: 'complete', id: ch2.id}, addDays(TODAY, -12), 22, id);
  // Bốn ngày quá tải gần đây Thiên Cơ đã thấy (ghi trong sổ của nó), ba ngày luận văn không được phút nào.
  for (const back of [10, 8, 6, 5]) ledger.days[addDays(TODAY, -back)] = {state: 'overload', load: 780, cap: 480};

  // Hôm nay: danh sách thật dài.
  add({title: 'Viết chương 3 luận văn', field: 'Học tập', period: 'weekly', minutes: 120, goal: goal.id, contribution: 1}, addDays(TODAY, -3));
  add({title: 'Gửi báo cáo quý cho khách hàng', field: 'Công việc', period: 'once', minutes: 240, priority: 'Cao', due: TODAY}, addDays(TODAY, -6));
  add({title: 'Chuẩn bị slide demo thứ Sáu', field: 'Công việc', period: 'once', minutes: 150, priority: 'Cao', due: addDays(TODAY, 1)}, addDays(TODAY, -4));
  add({title: 'Duyệt 3 bản thiết kế của nhóm', field: 'Công việc', period: 'once', minutes: 60, due: addDays(TODAY, 2)}, addDays(TODAY, -2));
  add({title: 'Trả lời email tồn', field: 'Công việc', period: 'once', minutes: 45, priority: 'Thấp'}, addDays(TODAY, -2));
  add({title: 'Nộp hồ sơ hoàn thuế', field: 'Tài chính', period: 'once', minutes: 60, due: '2026-12-31'}, addDays(TODAY, -9));
  ledger = answer(ledger, TODAY, {fixed: [{title: 'Họp nhóm sản phẩm', minutes: 90}, {title: 'Đón con và ăn tối gia đình', minutes: 90}]});
  return {holder, ledger, day: TODAY, goalId: goal.id};
}

export function buildNewcomer() {
  const id = makeIds('n');
  const holder = {state: fresh()};
  hostStep(holder, {type: 'create', name: 'An', avatar: 'Mặc Vũ'}, TODAY, 8, id);
  const add = data => hostStep(holder, {type: 'add', data: base(data)}, TODAY, 8, id);
  add({title: 'Viết hồ sơ xin việc', field: 'Công việc', period: 'once', minutes: 180, due: TODAY, priority: 'Cao'});
  add({title: 'Dọn nhà', field: 'Tùy chỉnh', period: 'once', minutes: 0});
  add({title: 'Đi bộ buổi tối', field: 'Sức khỏe', period: 'daily', minutes: 30});
  add({title: 'Gọi điện cho mẹ', field: 'Quan hệ xã hội', period: 'once', minutes: 20, priority: 'Cao'});
  return {holder, ledger: newLedger(), day: TODAY};
}

export function buildReturn() {
  const f = build16h();
  return {...f, day: addDays(TODAY, 12)};
}

// TN2: cùng ngày 16 giờ, nhưng có dấu vết kế hoạch từng ngày và việc làm dở (để thấy học từ dấu vết, tự tri, Tri Nhân Đồ).
export function buildTraces() {
  return build16h({traces: true});
}
