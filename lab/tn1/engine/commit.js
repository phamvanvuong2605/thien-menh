// GIẢM CAM KẾT (TN2) — khi sắp lại lịch không còn đủ, Thiên Cơ đề xuất đổi chính các cam kết:
// buông (bỏ hẳn), thu nhỏ (làm bản đủ dùng), xin lùi hạn (kèm lời nhắn soạn sẵn). Mỗi đề xuất là một lựa chọn
// người chơi tự quyết từng việc; không có gì tự xảy ra. Việc đã xác nhận "hạn cứng" và lịch cố định không bao giờ bị đụng.
import {decide, evaluate, suppressed} from './options.js';
import {addDays, round5, sum} from './util.js';

const PRIO_COST = [1, 2.5, 6];

export function releaseCandidates(ctx) {
  const {day, items, ledger} = ctx;
  const out = [];
  for (const it of items) {
    if (it.kind === 'fixed' || it.kind === 'habit' || it.hard === true) continue;
    if (suppressed(ledger, 'release:' + it.id, day) || ledger.preferences?.protected?.[it.id]) continue;
    const pr = PRIO_COST[it.priority ?? 1] ?? 2.5;
    const unsure = it.hard == null && it.due ? 1.5 : 1;
    const deferred = it.deferCount ?? 0;
    if (it.kind === 'goal-step') continue; // mục tiêu được luận giải riêng (xem insight.js), không buông qua đây
    if ((!it.due || it.due > addDays(day, 3)) && (it.priority ?? 1) <= 1)
      out.push({item: it, action: 'drop', freed: it.adj, cost: pr * 1.5 / Math.max(1, 1 + deferred * 0.5) / it.adj});
    if (it.due && it.due <= addDays(day, 3) && it.adj >= 45)
      out.push({item: it, action: 'renegotiate', freed: it.adj, toDay: addDays(it.due, 5), cost: pr * unsure / it.adj, external: true});
    if (it.adj >= 60)
      out.push({item: it, action: 'shrink', freed: round5(it.adj * 0.4), minutes: round5(it.adj * 0.6), cost: pr * 0.8 / (it.adj * 0.4)});
  }
  return out.sort((a, b) => a.cost - b.cost);
}

// Chọn ít thay đổi nhất để bảy ngày tới vừa sức (và hôm nay vừa nếu được), rồi xếp lại phần còn lại như Thủ lộ.
export function buildRelease(ctx, hz) {
  const picked = [], used = new Set();
  let over = hz.load - hz.cap;
  const todayOver = () => sum(ctx.items.filter(i => i.kind === 'fixed' || (i.due && i.due <= ctx.day)), i => i.adj) - ctx.cap * (1 - ctx.buffer);
  let todayExcess = todayOver();
  for (const c of releaseCandidates(ctx)) {
    if ((over <= 0 && todayExcess <= 0) || picked.length >= 5) break;
    if (used.has(c.item.id)) continue;
    picked.push(c); used.add(c.item.id);
    over -= c.freed;
    if (c.item.due && c.item.due <= ctx.day) todayExcess -= c.freed;
  }
  if (!picked.length) return null;
  const by = new Map(picked.map(c => [c.item.id, c]));
  const items = ctx.items.flatMap(it => {
    const c = by.get(it.id);
    if (!c) return [it];
    if (c.action === 'drop') return [];
    if (c.action === 'renegotiate') return [{...it, due: c.toDay}];
    return [{...it, adj: c.minutes}];
  });
  const rest0 = decide({id: 'protect', hardFirst: true}, {...ctx, items});
  // Việc xin lùi hạn nằm ngoài kế hoạch hôm nay cho tới khi người chơi báo kết quả; không bị "dời" thêm lần nữa.
  const rest = {...rest0, decisions: rest0.decisions.filter(d => by.get(d.itemId)?.action !== 'renegotiate')};
  const releases = picked.map(c => ({itemId: c.item.id, title: c.item.title, kind: c.item.kind, action: 'release', release: c.action,
    minutes: 0, shrinkTo: c.action === 'shrink' ? c.minutes : null, full: c.item.adj, freed: c.freed, toDay: c.toDay ?? null, external: Boolean(c.external), needsConsent: true,
    due: c.item.due ?? null, hard: c.item.hard ?? null}));
  // Việc thu nhỏ vẫn nằm trong kế hoạch hôm nay ở kích thước mới (decide đã giữ hoặc dời nó).
  const raw = {...rest, decisions: [...releases, ...rest.decisions]};
  return {id: 'release', strategy: 'release', ...evaluate(raw, ctx), releases, horizonBefore: hz, freed: sum(picked, c => c.freed)};
}
