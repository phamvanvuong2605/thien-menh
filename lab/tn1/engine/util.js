// Tiện ích thuần cho lõi TN1. Không phụ thuộc DOM, không phụ thuộc mã game.
const DAY = 86400000;
const civil = day => Date.parse(day + 'T00:00:00Z') / DAY;
export const isDay = v => typeof v === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(v) && Number.isFinite(civil(v));
export const addDays = (day, n) => new Date((civil(day) + n) * DAY).toISOString().slice(0, 10);
export const diffDays = (a, b) => civil(b) - civil(a);
export const weekday = day => new Date(civil(day) * DAY).getUTCDay(); // 0 = Chủ nhật
export const dayType = day => [0, 6].includes(weekday(day)) ? 'weekend' : 'weekday';
export const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));
export const round5 = m => Math.max(5, Math.round(m / 5) * 5);
export const sum = (xs, f = x => x) => xs.reduce((s, x) => s + f(x), 0);
export const hours = m => {
  const h = Math.floor(Math.abs(m) / 60), r = Math.round(Math.abs(m) % 60);
  const t = h ? (r ? `${h} giờ ${r} phút` : `${h} giờ`) : `${r} phút`;
  return (m < 0 ? '−' : '') + t;
};
export const fmtDay = day => {
  const names = ['CN', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7'];
  const [, m, d] = day.split('-');
  return `${names[weekday(day)]} ${Number(d)}/${Number(m)}`;
};

// PRNG tất định (mulberry32) cho mô phỏng và kiểm thử.
export function rng(seed) {
  let a = seed >>> 0;
  const next = () => {
    a = (a + 0x6D2B79F5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  next.normal = () => {
    const u = Math.max(next(), 1e-9), v = next();
    return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v);
  };
  next.pick = xs => xs[Math.floor(next() * xs.length)];
  return next;
}
