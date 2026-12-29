// G9 phần mô phỏng: lời kể bị thiếu một nửa số ô, được hỏi 2 câu. Hỏi thế nào thì hơn?
// Người ghi cấu trúc ở đây là hoàn hảo; phần có người đọc thật nằm trong g7/vong2.
import { writeFileSync } from 'node:fs';
import { Worker, isMainThread, parentPort, workerData } from 'node:worker_threads';
import { fileURLToPath } from 'node:url';
import { giai, danhGia } from '../engine/giai.js';
import { keHoach, dangHoi, oTrong, ghi } from '../engine/hoi.js';
import { LOAI, sinh, hat } from './sinh.js';
export function giau(tt, seed, ti = 0.5) {
  const r = hat(seed * 613 + 5), b = () => r() < ti;
  return { ...tt, dk: tt.dk.map((d) => ({ ...d, p: b() ? null : d.p })),
    viec: tt.viec.map((v) => { const y = { ...v }; if (b()) y.tre = null; if (b()) { y.khep = null; delete y.mo; } if (v.loai !== 'do') { if (b()) y.q = null; if (b()) y.lan = null; } return y; }) };
}
export function traLoi(that, c) {
  if (c.ve === 'san') return that.dk.find((d) => d.id === c.ma).p;
  const v = that.viec.find((x) => x.id === c.ma);
  if (c.ve === 'cua') return v.khep == null ? 'khong' : { mo: v.mo ?? 0, khep: v.khep };
  return c.ve === 'doi' ? v.tre : c.ve === 'chac' ? v.q : v.lan;
}
const LUAT = { 'hỏi chỗ đợi trước': ['doi', 'cua', 'san', 'lan', 'chac'], 'hỏi cửa trước': ['cua', 'doi', 'san', 'lan', 'chac'], 'hỏi đã ổn sẵn chưa trước': ['san', 'doi', 'cua', 'lan', 'chac'], 'hỏi có chắc không trước': ['chac', 'san', 'doi', 'cua', 'lan'] };
function mot(loai, seed) {
  const that = sinh(loai, seed), ke = giau(that, seed), diem = (tt) => danhGia(that, keHoach(tt)), hoi2 = (cs) => cs.slice(0, 2).reduce((t, c) => ghi(t, c, traLoi(that, c)), ke);
  const o = oTrong(ke), r = hat(seed + 99), xao = o.map((x) => [r(), x]).sort((a, b) => a[0] - b[0]).map((x) => x[1]);
  const kq = { 'tối ưu': giai(that).giaTri, 'không hỏi': diem(ke), 'hỏi hết': diem(hoi2.call(null, []) && o.reduce((t, c) => ghi(t, c, traLoi(that, c)), ke)), 'hỏi bừa': diem(hoi2(xao)) };
  for (const l in LUAT) kq[l] = diem(hoi2([...xao].sort((a, b) => LUAT[l].indexOf(a.ve) - LUAT[l].indexOf(b.ve))));
  const a = dangHoi(ke)[0]; if (a) { const t1 = ghi(ke, a, traLoi(that, a)), b = dangHoi(t1)[0]; kq['động cơ chọn câu'] = diem(b ? ghi(t1, b, traLoi(that, b)) : t1); kq._ve = [a.ve, b?.ve]; } else kq['động cơ chọn câu'] = kq['không hỏi'];
  return { loai, kq };
}
if (!isMainThread && workerData?.g9) parentPort.postMessage(workerData.g9.map(([l, s]) => mot(l, s)));
else if (isMainThread && process.argv[1].endsWith('g9.mjs')) {
  const n = +process.argv[2], s0 = +process.argv[3], L = LOAI.slice(0, 5), lo = [[], [], [], []];
  L.flatMap((l) => Array.from({ length: n }, (_, i) => [l, s0 + i])).forEach((v, i) => lo[i % 4].push(v));
  const R = (await Promise.all(lo.map((g9) => new Promise((ok, loi) => new Worker(fileURLToPath(import.meta.url), { workerData: { g9 } }).on('message', ok).on('error', loi))))).flat();
  const tb = (a) => a.reduce((x, y) => x + y, 0) / a.length, cot = Object.keys(R[0].kq).filter((c) => c[0] !== '_'), bang = {};
  for (const c of cot) bang[c] = Object.fromEntries([...L, 'Tất cả'].map((l) => [l, +(100 * tb(R.filter((x) => l === 'Tất cả' || x.loai === l).map((x) => x.kq[c]))).toFixed(1)]));
  console.table(bang); const hieu = {};
  for (const c of cot.filter((x) => !['tối ưu', 'hỏi hết', 'động cơ chọn câu'].includes(x))) { const d = R.map((x) => x.kq['động cơ chọn câu'] - x.kq[c]), m = tb(d), se = Math.sqrt(tb(d.map((x) => (x - m) ** 2)) / d.length); hieu[c] = [m, m - 1.96 * se, m + 1.96 * se].map((x) => +(100 * x).toFixed(1)); }
  console.log('động cơ chọn câu hơn:', hieu); const ve = {}; R.forEach((x) => x.kq._ve?.forEach((v) => { ve[v] = (ve[v] ?? 0) + 1; })); console.log('câu được chọn', ve);
  if (process.argv[4]) writeFileSync(process.argv[4], JSON.stringify({ n: R.length, bang, hieu, ve }, null, 1));
}
