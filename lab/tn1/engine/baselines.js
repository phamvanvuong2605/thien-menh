// Đối chứng hiển thị trong nguyên mẫu (cùng logic với mô phỏng): A = danh sách hiện hành,
// B2 = lập kế hoạch theo sức chứa phổ thông (ước lượng thô, giờ làm tự khai, không học).
import {addDays, dayType, sum} from './util.js';

export function currentList(obs) {
  const items = obs.items.filter(i => i.kind !== 'fixed')
    .sort((a, b) => b.priority - a.priority || (a.due ?? '9999').localeCompare(b.due ?? '9999') || a.title.localeCompare(b.title, 'vi'));
  return {items, shownTotal: null, rawTotal: sum(obs.items, i => i.estimate ?? 0)};
}

export function capacityPlan(obs) {
  const cap = obs.statedCapacity?.[dayType(obs.day)] ?? null;
  if (!cap) return null;
  const must = obs.items.filter(i => i.kind === 'fixed' || (i.due && i.due <= obs.day));
  const rest = obs.items.filter(i => !must.includes(i)).sort((a, b) => b.priority - a.priority || (a.due ?? '9999').localeCompare(b.due ?? '9999'));
  let used = sum(must, i => i.estimate ?? 0);
  const keep = [...must], cut = [];
  for (const it of rest) (used + (it.estimate ?? 0) <= cap ? (keep.push(it), used += it.estimate ?? 0) : cut.push({...it, toDay: addDays(obs.day, 1)}));
  return {cap, used, keep, cut};
}
