// Phép đo W (hợp đồng, lượt ba). node do-thung.mjs <mầm đầu> <số mầm> [lệch tối thiểu, mặc định 0]
import { dauNam, CAU_HOI, xep, VIEC, so, troi, NAM, mua } from '../engine/tay-linh.js';
import { chayNam, AI, NGUOI, tinVao, deu, luatCua } from '../engine/nguoi.js';
import { buocNgoat, cungNhau, donDuong, khacMat } from '../engine/the.js';
const [m0, n, lech = 0] = process.argv.slice(2).map(Number), MAT = { luong: 'luong', mang: 'mang', thao: 'thao', rung: 'truc' }, khacLech = (a, b) => khacMat(xep(a), xep(b)).filter((k) => Math.abs(a[MAT[k]] - b[MAT[k]]) >= lech), G = Object.fromEntries(Object.entries(CAU_HOI).map(([k, c]) => [k, Object.keys(c.giai)]));
const LUAT = []; for (const lo of G.lo) for (const soi of G.soi) for (const thao of G.thao) LUAT.push({ lo, soi, thao });
const gia = (nk) => AI.reduce((g, a) => g + NGUOI[a].lo(nk.at(-1).sau) + nk.reduce((x, z) => x + NGUOI[a].lo(z.sau), 0) / nk.length, 0);
const tb = (x) => x.reduce((a, b) => a + b, 0) / x.length;
const khoang = (x) => { let k = 0; const b = Array.from({ length: 1000 }, (_, i) => tb(x.map(() => x[Math.floor(so(i, 3, k++) * x.length)]))).sort((a, c) => a - c); return `${tb(x).toFixed(2)} [${b[25].toFixed(2)}; ${b[974].toFixed(2)}]`; };
const cung = (tin) => Object.fromEntries(AI.map((a) => [a, structuredClone(tin)]));
// W1–W3: hai năm liền trong 27 thế giới, mỗi thế giới một bộ luật thật
const C = { quen: [], dung: [], sai: [], hoc_sai: [], hoc_deu: [] }, C2 = structuredClone(C), dungTin = [];
let ms = 0, dem = 0;
LUAT.forEach((L, i) => {
  const S = Object.fromEntries(Object.keys(G).map((k) => [k, G[k][(G[k].indexOf(L[k]) + 1 + Math.floor(so(i, 5, 1) * 2)) % 3]]));
  const g = Object.fromEntries(Object.keys(C).map((k) => [k, [0, 0]]));
  for (let q = 0; q < n; q++) {
    const mam = m0 + q * 27 + i, s = dauNam(mam);
    const chay = (ten, o) => { const t = performance.now(), a = chayNam({ s, mam, L, tuan: 2 * NAM, ...o }); if (ten === 'dung') { ms += performance.now() - t; dem += 2; } g[ten][0] += gia(a.nk.slice(0, 36)) / n; g[ten][1] += gia(a.nk.slice(36)) / n; return a; };
    chay('quen', { cach: 'quen' }); chay('dung', { tin: cung(tinVao(L)) }); chay('sai', { tin: cung(tinVao(S)) });
    const h = chay('hoc_sai', { tin: cung(tinVao(S)), hoc: true }); chay('hoc_deu', { tin: cung(deu()), hoc: true });
    dungTin.push(tb(AI.map((a) => tb(Object.keys(G).map((k) => +(luatCua(h.tin[a])[k] === L[k]))))));
  }
  for (const k in C) { C[k].push(g[k][0]); C2[k].push(g[k][1]); }
});
console.log('NỖI LO TRUNG BÌNH (thấp là hơn), năm đầu rồi năm hai'); for (const k in C) console.log(k.padEnd(8), khoang(C[k]), '|', khoang(C2[k]));
console.log('sai hơn quen (dương là tệ hơn)', khoang(C.sai.map((x, i) => x - C.quen[i])), '|', khoang(C2.sai.map((x, i) => x - C2.quen[i])));
const G2 = (k) => C[k].map((x, i) => (x + C2[k][i]) / 2);
console.log('hai năm, đúng trừ quen', khoang(G2('dung').map((x, i) => x - G2('quen')[i])), 'tỉ lệ', (tb(G2('dung')) / tb(G2('quen'))).toFixed(2), '| năm hai, phần gỡ lại', ((tb(C2.sai) - tb(C2.hoc_sai)) / (tb(C2.sai) - tb(C2.dung))).toFixed(2));
console.log('tin đúng sau hai năm', tb(dungTin).toFixed(2), 'ms mỗi năm', (ms / dem).toFixed(1));
// W4: bốn lần lữ khách giúp một tay, việc nào là bước ngoặt
const TAY = ['va_mang', 'trong_truc', 'giu_nuoc', 'canh_lang', 'gieo_hat', 'giu_hat', 'xua_huou', 'don_cui'];
let coNgoat = 0, mong = 0, khongMot = 0, cungHai = 0, nam = 0, on = 0, cuoi = 0, bua = 0, tBN = 0, soCo = 0;
for (let q = 0; q < n * 27; q++) {
  const mam = m0 + 5000 + q, L = LUAT[q % 27], s = dauNam(mam), viec = [];
  for (let k = 0; viec.length < 4 && k < 40; k++) { const t = Math.floor(so(mam, k, 81) * 34), v = TAY[Math.floor(so(mam, k, 82) * TAY.length)]; if (viec.some((x) => x.tuan === t)) continue; if (VIEC[v].duoc && !VIEC[v].duoc({ thao: 50, hat: 9, truc: 50, cui: 20 }, t)) continue; viec.push({ tuan: t, viec: v }); }
  viec.sort((a, b) => a.tuan - b.tuan);
  const tin = cung(tinVao(L)), tg = { chay: (them, m, rung = 0) => chayNam({ s, mam: m, L, tin, them, rung }), xep, khac: khacLech }, t0 = performance.now(), b = buocNgoat(tg, viec, mam); tBN += performance.now() - t0; nam++;
  const khac = khacLech(tg.chay([], mam).cuoi, tg.chay(viec, mam).cuoi).length > 0;
  if (b.co.length) { coNgoat++; soCo += b.co.length; const { nk } = tg.chay(viec, mam); const lon = viec.map((v) => { const z = nk[v.tuan]; return Object.keys(z.sau).reduce((a, k) => a + Math.abs(z.sau[k] - z.truoc[k]), 0); }); on += b.co.some((x) => x.i === lon.indexOf(Math.max(...lon))); cuoi += b.co.some((x) => x.i === 3); bua += b.co.length / 4; }
  else if (b.mongManh.length) mong++;
  else if (khac) { khongMot++; cungHai += cungNhau(tg, viec, mam).length > 0; }
}
console.log({ nam, coNgoat, soCoMoiNam: (soCo / coNgoat).toFixed(2), mongManh: mong, khongMot, cungHai, doanTuanOnNhat: (on / coNgoat).toFixed(2), doanViecCuoi: (cuoi / coNgoat).toFixed(2), doanBua: (bua / coNgoat).toFixed(2), msMoiNam: (tBN / nam).toFixed(0) });
