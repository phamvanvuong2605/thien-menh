// Tách lợi ích của G10 sau phản biện (không khóa trước): nó tới từ CÂU HỎI hay từ cách LẬP KẾ HOẠCH sau câu trả lời?
//   node co_che_g10.mjs [tệp ra]     Cho cùng một bộ giải lập kế hoạch từ đúng các câu mỗi nhánh đã hỏi.
import { writeFileSync } from 'node:fs';
import { danhGia } from '../../engine/giai.js';
import { keHoach, ghi, oTrong } from '../../engine/hoi.js';
import { hat } from '../sinh.js';
import { theoKeHoach } from './ke-hoach.mjs';
import { doc } from './de2.mjs';
const D = new URL('.', import.meta.url).pathname, L = (f) => doc(D + f + '.json'), T = L('vong2/that'), ma = Object.keys(T), tb = (a) => a.reduce((x, y) => x + y, 0) / a.length;
const nhanCau = (q) => ({ ve: /phải đợi/.test(q) ? 'doi' : /bắt đầu được trong|được khởi trong/.test(q) ? 'cua' : /tối đa mấy lần/.test(q) ? 'lan' : /sẵn/.test(q) && /K\d/.test(q) ? 'san' : 'chac', ma: q.match(/[KV]\d/)[0] });
const NH = { 'tự do': [['vong3/hoi_troi1', 'vong3/kh_troi1'], ['vong3/hoi_troi2', 'vong3/kh_troi2']], 'danh mục': [['vong2/hoi_tudo1', 'vong2/kh_tudo1'], ['vong2/hoi_tudo2', 'vong2/kh_tudo2']], 'ép cửa': [['vong2/hoi_luat1', 'vong2/kh_luat1'], ['vong2/hoi_luat2', 'vong2/kh_luat2']] };
const that = (tt, c) => { if (c.ve === 'san') return tt.dk.find((d) => d.id === c.ma).p; const v = tt.viec.find((x) => x.id === c.ma); return c.ve === 'cua' ? (v.khep == null ? 'khong' : { mo: v.mo ?? 0, khep: v.khep }) : { doi: v.tre, chac: v.q, lan: v.lan }[c.ve]; };
const troLy = {}, may = {}, cau = {};
for (const [ten, ds] of Object.entries(NH)) {
  const A = [], B = []; cau[ten] = {};
  for (const [fh, fk] of ds) { const H = L(fh), K = L(fk);
    A.push(ma.map((m) => danhGia(T[m].tt, theoKeHoach(T[m].tt, K[m]))));
    B.push(ma.map((m) => { let ke = T[m].ke; const an = new Set(oTrong(ke).map((x) => x.ve + x.ma));
      for (const q of H[m]) { const c = typeof q === 'string' ? nhanCau(q) : q; cau[ten][c.ve] = (cau[ten][c.ve] ?? 0) + 1; if (an.has(c.ve + c.ma)) ke = ghi(ke, c, that(T[m].tt, c)); }
      return danhGia(T[m].tt, keHoach(ke, { K: 16 })); })); }
  troLy[ten] = ma.map((_, i) => tb(A.map((a) => a[i]))); may[ten] = ma.map((_, i) => tb(B.map((a) => a[i])));
}
const r = hat(12), so = (a, b) => { const e = ma.map((_, i) => a[i] - b[i]), x = Array.from({ length: 10000 }, () => tb(e.map(() => e[Math.floor(r() * e.length)]))).sort((p, q) => p - q); return { tb: +(100 * tb(e)).toFixed(2), tu: +(100 * x[250]).toFixed(2), den: +(100 * x[9749]).toFixed(2) }; };
const R = { cau, 'trợ lý lập kế hoạch': {}, 'máy lập kế hoạch từ cùng câu hỏi': {}, 'theo loại (danh mục − tự do, trợ lý)': {} };
for (const t of ['danh mục', 'ép cửa']) { R['trợ lý lập kế hoạch'][t + ' − tự do'] = so(troLy[t], troLy['tự do']); R['máy lập kế hoạch từ cùng câu hỏi'][t + ' − tự do'] = so(may[t], may['tự do']); }
const e = ma.map((_, i) => troLy['danh mục'][i] - troLy['tự do'][i]); for (const l of new Set(ma.map((m) => T[m].loai))) R['theo loại (danh mục − tự do, trợ lý)'][l] = +(100 * tb(e.filter((_, i) => T[ma[i]].loai === l))).toFixed(1);
R.namCaLonNhat = +([...e].sort((x, y) => y - x).slice(0, 5).reduce((x, y) => x + y, 0) / e.reduce((x, y) => x + y, 0)).toFixed(2);
console.log(JSON.stringify(R, null, 1)); if (process.argv[2]) writeFileSync(process.argv[2], JSON.stringify(R, null, 1));
