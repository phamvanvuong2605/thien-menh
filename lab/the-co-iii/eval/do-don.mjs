// Phép đo W5: dọn đường trong thung lũng. node do-don.mjs <mầm đầu> <mảnh 0–3>
import { dauNam, CAU_HOI, xep } from '../engine/tay-linh.js';
import { chayNam, AI, tinVao } from '../engine/nguoi.js';
import { donDuong } from '../engine/the.js';
const [m0, manh] = process.argv.slice(2).map(Number), G = Object.fromEntries(Object.entries(CAU_HOI).map(([k, c]) => [k, Object.keys(c.giai)]));
const LUAT = []; for (const lo of G.lo) for (const soi of G.soi) for (const thao of G.thao) LUAT.push({ lo, soi, thao });
const cung = (tin) => Object.fromEntries(AI.map((a) => [a, structuredClone(tin)]));
// W5: điều ước nào không một tay nào giúp nổi, mà dọn trước rồi mới giúp thì được
const TAY = ['va_mang', 'trong_truc', 'giu_nuoc', 'canh_lang', 'gieo_hat', 'giu_hat', 'xua_huou', 'don_cui'];
let uoc = 0, mot = 0, hai = 0, motChac = 0, haiChac = 0, haiRo = 0, viDu = [];
// Dò gần tám trăm cách ghép thì thế nào cũng có cách trúng nhờ may. Nên hỏi thêm: rung nhẹ trời mười hai lần, cách ấy còn hơn hẳn không?
for (let q = manh; q < 27; q += 4) {
  const mam = m0 + 9000 + q, L = LUAT[q % 27], s = dauNam(mam), tin = cung(tinVao(L)), tg = { chay: (them, m, rung = 0) => chayNam({ s, mam: m, L, tin, them, rung }), xep };
  const nen = xep(tg.chay([], mam).cuoi), W = [['luong', 'dư'], ['thao', 'sum suê'], ['rung', 'dày'], ['mang', 'lành']].filter(([a, b]) => nen[a] !== b);
  for (const [a, b] of W) { uoc++; const u = [], v = []; for (const x of TAY) { for (const t of [3, 9]) u.push({ tuan: t, viec: x }); for (const t of [14, 20, 26]) v.push({ tuan: t, viec: x }); }
    const d = donDuong(tg, [], u, v, [mam], (k) => k[a] === b); const riengDuoc = Math.max(d.nhat, ...d.ra.map((x) => x.rieng)); if (riengDuoc >= 1) mot++; else if (d.ra[0].ca >= 1) hai++;
    const muc = (them) => { let k = 0; for (let r = 1; r <= 12; r++) k += xep(tg.chay(them, mam, r).cuoi)[a] === b; return k / 12; }, goc = muc([]);
    const m1 = Math.max(goc, ...[...u, ...v].map((x) => muc([x]))); const ung = d.ra.filter((x) => x.ca >= 1).slice(0, 60).map((x) => ({ ...x, muc: muc([x.truoc, x.sau]) })).sort((p, q) => q.muc - p.muc)[0];
    if (m1 >= 0.6) motChac++; else if (ung?.muc >= 0.6) { haiChac++;
      // Rõ hay chỉ vừa qua vạch: hơn việc riêng lẻ tốt nhất ít nhất 10 điểm trên 100?
      const bien = { luong: 'luong', mang: 'mang', thao: 'thao', rung: 'truc' }[a], tb = (them) => { let k = 0; for (let r = 1; r <= 12; r++) k += tg.chay(them, mam, r).cuoi[bien] / 12; return k; }; haiRo += tb([ung.truoc, ung.sau]) - Math.max(tb([]), ...[...u, ...v].map((x) => tb([x]))) >= 10;
      viDu.push([mam, a, m1, ung.muc, ung.truoc, ung.sau]); } } }
console.log(JSON.stringify({ uoc, mot, hai, motChac, haiChac, haiRo, viDu }));
