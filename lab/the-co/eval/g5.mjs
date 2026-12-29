// G5: chọn theo cấu trúc so với các lối nghĩ thường dùng, khi hiểu biết đúng và khi hiểu biết lệch.
// G6: bao nhiêu thời điểm thực sự là Cơ.   node g5.mjs [số tình thế mỗi loại] [hạt đầu] [tệp ra]
import { writeFileSync } from 'node:fs';
import { Worker, isMainThread, parentPort, workerData } from 'node:worker_threads';
import { fileURLToPath } from 'node:url';
import { giai, danhGia, khongLam } from '../engine/giai.js';
import { LOI_NGHI, theoLoi } from '../engine/doi-chung.js';
import { chonDungVung } from '../engine/dam-may.js';
import { LOAI, sinh, lech, hat } from './sinh.js';
const MUC = [0, 0.15, 0.3, 0.6];

/** Dùng bộ giải của một tình thế TIN là đúng để chọn trong tình thế thật. */
function chonLech(tin) {
  const g = giai(tin);
  return (t, s) => {
    const x = s.slice();
    g.m.viec.forEach((_, j) => { const k = g.oV + 2 * j + 1; x[k] = Math.min(x[k], g.m.nguy[j].length); });
    return g.chon(t, x);
  };
}
function mot(loai, seed) {
  const tt = sinh(loai, seed), g = giai(tt), o = { loai, seed, V: g.giaTri, W: danhGia(tt, khongLam), the: [], mot: [], loi: {} };
  for (const mu of MUC) {
    const tin = mu ? lech(tt, mu, seed) : tt;
    o.the.push(danhGia(tt, chonDungVung(tin)));
    o.mot.push(mu ? danhGia(tt, chonLech(tin)) : g.giaTri);
    for (const ten in LOI_NGHI) (o.loi[ten] ??= []).push(danhGia(tt, theoLoi(ten, tin)));
  }
  // G6: đi theo lối tối ưu, đo giá của việc chờ thêm một bước ở mọi thời điểm rảnh tay
  const r = hat(seed + 5); o.cho = [];
  for (let lan = 0; lan < 8; lan++) {
    let t = 0, s = g.dau();
    const rut = (ds) => { let u = r(); for (const [p, x] of ds) { u -= p; if (u <= 0) return x; } return ds.at(-1)[1]; };
    while (t < tt.T && g.gon(t, s) < 0) {
      if (!s[0]) {
        const cho1 = g.buoc(t, s).reduce((a, [p, x]) => a + p * g.V(t + 1, x), 0);
        o.cho.push(g.V(t, s) - cho1);
        const j = g.chon(t, s); if (j >= 0) { s = rut(g.khoi(t, s, j)); continue; }
      } else o.cho.push(0);
      s = rut(g.buoc(t, s)); t++;
    }
    for (; t < tt.T; t++) o.cho.push(0);
  }
  return o;
}
if (!isMainThread) { parentPort.postMessage(workerData.map(([l, s]) => mot(l, s))); }
else {
  const n = +(process.argv[2] ?? 60), s0 = +(process.argv[3] ?? 1), ra = process.argv[4];
  const viec = LOAI.flatMap((l) => Array.from({ length: n }, (_, i) => [l, s0 + i]));
  const lo = [[], [], [], []]; viec.forEach((v, i) => lo[i % 4].push(v));
  const kq = (await Promise.all(lo.map((w) => new Promise((ok, loi) => new Worker(fileURLToPath(import.meta.url), { workerData: w }).on('message', ok).on('error', loi))))).flat();
  const tb = (a) => a.reduce((x, y) => x + y, 0) / a.length;
  const bang = {}; const ten = Object.keys(LOI_NGHI);
  for (const loai of [...LOAI, 'Tất cả']) {
    const k = kq.filter((x) => loai === 'Tất cả' || x.loai === loai);
    const b = { khongLam: tb(k.map((x) => x.W)), toiUu: tb(k.map((x) => x.V)), muc: {} };
    MUC.forEach((mu, i) => {
      const L = Object.fromEntries(ten.map((t) => [t, tb(k.map((x) => x.loi[t][i]))]));
      const nhat = ten.reduce((a, c) => (L[c] > L[a] ? c : a)), the = tb(k.map((x) => x.the[i]));
      const h = k.map((x) => x.the[i] - x.loi[nhat][i]), sd = Math.sqrt(tb(h.map((x) => (x - tb(h)) ** 2)) / h.length);
      b.muc[mu] = { theCo: the, loiNhat: nhat, vNhat: L[nhat], hieu: tb(h), kc: [tb(h) - 1.96 * sd, tb(h) + 1.96 * sd], motCach: tb(k.map((x) => x.mot[i])), thuHep: (the - L[nhat]) / (b.toiUu - L[nhat]), tat: L };
    });
    const c = k.flatMap((x) => x.cho); b.co2 = tb(c.map((x) => +(x >= 0.02))); b.co5 = tb(c.map((x) => +(x >= 0.05)));
    bang[loai] = b;
  }
  if (ra) writeFileSync(ra, JSON.stringify(bang, null, 1));
  const p = (x) => (100 * x).toFixed(1).padStart(5);
  for (const l in bang) { const b = bang[l]; console.log(`\n${l}: không làm ${p(b.khongLam)} · tối ưu ${p(b.toiUu)} · thời điểm là Cơ (giá chờ ≥2đ) ${p(b.co2)}% (≥5đ) ${p(b.co5)}%`);
    for (const m in b.muc) { const x = b.muc[m]; console.log(`  lệch ${m}: đám mây ${p(x.theCo)} · một cách hiểu ${p(x.motCach)} | tốt nhất trong thường ${p(x.vNhat)} (${x.loiNhat}) | +${p(x.hieu)} [${p(x.kc[0])},${p(x.kc[1])}] thu hẹp ${p(x.thuHep)}%`); } }
  console.log('\nTất cả lối, lệch 0:', Object.fromEntries(Object.entries(bang['Tất cả'].muc[0].tat).map(([a, b]) => [a, +(100 * b).toFixed(1)])));
}
