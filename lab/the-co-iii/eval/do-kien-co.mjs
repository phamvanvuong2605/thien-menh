// Phép đo C (hợp đồng, lượt sáu). node do-kien-co.mjs <mầm đầu> <số thung> [choi: đo trên khúc quanh cho người chơi]
import { dauNam, so, NAM } from '../engine/tay-linh.js'; import { chayNam } from '../engine/nguoi.js';
import { GHE, GIUP, NGO, TRONG, CHOI, buocQuanh, chayQuanh, xepQuanh } from '../engine/khuc-quanh.js'; import { nenLam, ngam, chacLa } from '../engine/kien-co.js'; import { tinNhat } from '../engine/the.js';
const H = { dam: Object.keys(NGO.dam.giai), hac: Object.keys(NGO.hac.giai) }, [m0, n] = process.argv.slice(2, 4).map(Number), DAU = process.argv[4] === 'choi' ? CHOI : TRONG;
const C = { yen: 'để yên', bua: 'giúp bừa', tham: 'đúng luật, chỉ thấy trước mắt', sai: 'nhìn xa, sai luật, không sửa', saiB: '  như trên, bí thì làm bừa', hoc: 'nhìn xa, theo điều tin nhất, chịu sửa', hocB: '  như trên, bí thì làm bừa', ngo: 'nhìn xa, để ngỏ mọi lời giải, chịu sửa', dung: 'nhìn xa, đúng luật' };
const kq = Object.fromEntries(Object.keys(C).map((c) => [c, [[], [], []]])), viecDung = { can: 0, mot: 0 }, soGiup = {}; let ms = 0, d = 0;
for (let i = 0; i < n; i++) {
  const mam = m0 + i, L = { dam: H.dam[i % 3], hac: H.hac[Math.floor(i / 3) % 3] }, nen = chayNam({ s: dauNam(mam), mam, cach: 'quen', tuan: 3 * NAM }).nk.map((z) => ({ t: z.t, s: z.sau, r: z.r }));
  for (const c in C) {
    // Ai cũng bắt đầu bằng cùng một điều tin: nghiêng về một lời giải sai.
    let q = DAU, tin = Object.fromEntries(['dam', 'hac'].map((h) => [h, Object.fromEntries(H[h].map((g, j) => [g, j === (H[h].indexOf(L[h]) + 1) % 3 ? 0.5 : 0.25]))])); const nhat = () => chacLa({ dam: tinNhat(tin.dam), hac: tinNhat(tin.hac) }), S = nhat(), da = [];
    for (const { t, s, r } of nen) {
      let v = null; const bua = () => { const o = Object.keys(GIUP).filter((x) => GIUP[x].duoc(q, t)); return o[Math.floor(so(mam, t, 99) * o.length)]; };
      if (GHE.includes(t % NAM)) { if (c === 'bua') v = bua(); else if (c !== 'yen') { const a = performance.now(); v = nenLam(q, s, t, c.startsWith('sai') ? S : c.startsWith('hoc') ? nhat() : c === 'ngo' ? tin : chacLa(L), { sau: c === 'tham' ? 0 : 3, mam }).viec; ms += performance.now() - a; d++; if (!v && c.endsWith('B')) v = bua(); } }
      const dau = []; if (v) soGiup[c] = (soGiup[c] || 0) + 1; if (v) da.push({ tuan: t, viec: v }); q = buocQuanh(q, t, v ? [v] : [], s, r, L, dau); if (c.startsWith('hoc') || c === 'ngo') for (const x of dau) tin = ngam(tin, x);
      if (t % NAM === NAM - 1) kq[c][Math.floor(t / NAM)].push(q.hac ? 2 : q.dam ? 1 : 0);
    }
    // Năm đầu của người tính đúng: một việc bất kỳ trong số đã làm, đứng riêng một mình, có tới được đầm không?
    if (c === 'dung') { const n1 = nen.slice(0, NAM), x = da.filter((v) => v.tuan < NAM), toi = (ds) => xepQuanh(chayQuanh(n1, ds, L, { mam, q: DAU }).cuoi).quanh !== 'trống'; if (toi(x)) { viecDung.can++; viecDung.mot += x.some((v) => toi([v])); } }
  }
}
const P = (a, k) => a.filter((x) => x >= k).length, pt = (k, N) => { const p = k / N, z = 1.96, m = (p + z * z / 2 / N) / (1 + z * z / N), e = z * Math.sqrt(p * (1 - p) / N + z * z / 4 / N / N) / (1 + z * z / N); return `${(100 * p).toFixed(0)}% [${(100 * (m - e)).toFixed(0)}; ${(100 * (m + e)).toFixed(0)}]`; };
console.log('HẠC VỀ, hết năm 1 | 2 | 3 (khoảng tin 95%)'); for (const c in C) console.log(C[c].padEnd(42), kq[c].map((a) => pt(P(a, 2), n).padEnd(16)).join(' | '));
console.log('CÓ ĐẦM'); for (const c in C) console.log(C[c].padEnd(42), kq[c].map((a) => pt(P(a, 1), n).padEnd(16)).join(' | '));
console.log('năm đầu có đầm', viecDung.can, 'trong đó một việc riêng lẻ cũng đủ', viecDung.mot, '|', (ms / d).toFixed(1), 'ms mỗi lần nghĩ');
console.log('ra tay mấy lần trong mười hai lần ghé', Object.keys(C).map((c) => `${c} ${((soGiup[c] || 0) / n).toFixed(1)}`).join(', '));
