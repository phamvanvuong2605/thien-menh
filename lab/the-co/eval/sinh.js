// Bộ sinh tình thế có hạt giống. Sáu loại lấy từ đời thường, trong đó 'Rộng rãi' là đối chứng:
// loại mà ta DỰ ĐOÁN phương pháp không đem lại gì.
export function hat(seed) { let a = seed >>> 0; return () => { a = a + 0x6d2b79f5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
export const LOAI = ['Chờ người khác', 'Nhiều ngả', 'Chưa rõ', 'Cửa sổ', 'Thử nhiều lần', 'Rộng rãi'];

export function sinh(loai, seed) {
  const r = hat(seed * 7919 + LOAI.indexOf(loai) * 104729 + 1);
  const i = (a, b) => a + Math.floor(r() * (b - a + 1)), f = (a, b) => Math.round((a + r() * (b - a)) * 100) / 100;
  const T = 12, dk = [], viec = [], nga = [[]];
  const tre = (m) => [Math.max(0, Math.round(m * 0.6)), m, Math.round(m * 1.6)];
  const them = (o) => { const id = 'k' + dk.length; dk.push({ id, p: o.p ?? f(0, 0.25), ...(o.biet ? { biet: o.biet } : {}) }); return id; };
  const lam = (d, o) => viec.push({ id: 'v' + viec.length, dk: d, loai: 'lam', cong: 1, tre: [0, 0, 0], q: 0.85, lan: 1, ...o });
  const nam = i(3, 4);
  if (loai === 'Chờ người khác') for (let k = 0; k < nam; k++) {
    const d = them({}); nga[0].push(d);
    if (k < 2) lam(d, { cong: i(0, 1), tre: tre(i(3, 7)), q: f(0.6, 0.95), lan: i(1, 2) }); else lam(d, { cong: i(2, 4), q: f(0.75, 0.98) });
  }
  if (loai === 'Nhiều ngả') {
    const chung = them({}); lam(chung, { cong: i(1, 3), q: f(0.8, 0.98) }); nga.length = 0;
    for (let k = 0; k < 3; k++) { const d = them({ p: f(0, 0.15) }); lam(d, { cong: i(1, 3), tre: tre(i(0, 5)), q: f(0.35, 0.8) }); nga.push(r() < 0.7 ? [chung, d] : [d]); }
  }
  if (loai === 'Chưa rõ') for (let k = 0; k < nam; k++) {
    const d = them({ p: k < 2 ? f(0.4, 0.85) : f(0, 0.2) }); nga[0].push(d);
    lam(d, { cong: i(2, 4), tre: tre(i(0, 3)), q: f(0.7, 0.95) });
    if (k < 2) viec.push({ id: 'v' + viec.length, dk: d, loai: 'do', cong: i(0, 1), tre: tre(i(0, 2)), q: 1, lan: 1 });
  }
  if (loai === 'Cửa sổ') for (let k = 0; k < nam; k++) {
    const d = them({}); nga[0].push(d); const mo = i(0, 5);
    lam(d, { cong: i(1, 3), tre: tre(i(0, 3)), q: f(0.7, 0.97), ...(r() < 0.7 ? { mo, khep: mo + i(1, 4) } : {}), lan: i(1, 2) });
  }
  if (loai === 'Thử nhiều lần') for (let k = 0; k < 3; k++) {
    const d = them({}); nga[0].push(d); lam(d, { cong: i(1, 2), tre: tre(i(1, 3)), q: f(0.3, 0.75), lan: 3 });
  }
  if (loai === 'Rộng rãi') for (let k = 0; k < 3; k++) { const d = them({}); nga[0].push(d); lam(d, { cong: 1, tre: tre(i(0, 1)), q: f(0.7, 0.97), lan: 3 }); }
  return { T, dk, viec, nga };
}

/** Làm sai lệch hiểu biết: độ trễ lệch theo tỷ lệ, xác suất lệch trên thang logit. */
export function lech(tt, muc, seed) {
  const r = hat(seed * 15485863 + 77), g = () => Math.sqrt(-2 * Math.log(1 - r())) * Math.cos(2 * Math.PI * r());
  const lp = (p) => { if (p <= 0 || p >= 1) return p; const x = Math.log(p / (1 - p)) + g() * muc * 2; return 1 / (1 + Math.exp(-x)); };
  return { ...tt, dk: tt.dk.map((d) => ({ ...d, p: lp(d.p) })),
    viec: tt.viec.map((v) => { const k = Math.exp(g() * muc); return { ...v, q: v.loai === 'do' ? v.q : lp(v.q), tre: v.tre.map((x) => Math.round(x * k)) }; }) };
}
