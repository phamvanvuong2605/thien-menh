// Đi thật nhiều năm rồi bắt bẻ từng câu Thôn Chí nói, bằng cách gọi thẳng khúc quanh chứ không qua lõi Thế Cơ.
import test from 'node:test'; import assert from 'node:assert/strict';
import { NAM, so } from '../engine/tay-linh.js'; import { NGUOI, AI } from '../engine/nguoi.js'; import { tinNhat } from '../engine/the.js';
import { chayQuanh, NGO, CHOI, xepQuanh } from '../engine/khuc-quanh.js';
import { THIEU, VAT, LUC_AY, VANG, TAI, chuSo, conDung } from '../engine/chi.js';
import { thungMoi, ghe, motTuan, keNam } from '../engine/thung.js';

const V = { re: 'trong_truc', gio: 'trong_truc', rut: 'lap_ranh', giam: 'cam_rao', soi: 'dot_lua', doi: 'rai_thoc' };
/** Các lối chơi: nghĩ (loại dần, dọn trước), bừa, và ba lối kỳ quặc mà phiên phản biện dùng để bắt lỗi. */
export const LOI = {
  nghi: ({ w, g, dau }) => {
    const c = (x) => g.viec.includes(x), k = conDung(dau), q = w.q, W = w.t % NAM, nan = dau.findLast((d) => d.ten === 'nan');
    if (!q.dam) return k.dam.some((x) => (x === 're' ? q.truc > 7 : x === 'rut' ? q.khep > 9 : q.rao > 9)) && c('dap_bo') ? 'dap_bo' : k.dam.map((x) => V[x]).find(c) || null;
    if (W === 28) return k.hac.map((x) => V[x]).find(c) || null; if (c('trong_truc') && (k.hac.includes('gio') || w.daHac)) return 'trong_truc'; return W === 21 && nan && !nan.yen && c('cam_rao') ? 'cam_rao' : null;
  },
  bua: ({ w, g }) => g.viec[Math.floor(so(w.mam, w.t, 63) * g.viec.length)],
  chiDap: ({ g }) => (g.viec.includes('dap_bo') ? 'dap_bo' : null),
  trucRoiDap: ({ g }) => ['trong_truc', 'dap_bo'].find((v) => g.viec.includes(v)) || null,
  thua: ({ w, g }) => (so(w.mam, w.t, 64) < 0.5 ? g.viec[Math.floor(so(w.mam, w.t, 65) * g.viec.length)] : null),
};
export function di(mam, nam, moiNam, loi = LOI.bua) {
  const w = thungMoi(mam), dau = [];
  for (let t = 0; t < nam * NAM; t++) { const g = ghe(w), x = motTuan(w, g ? loi({ w, g, dau }) : null); dau.push(...x.dau.map((d) => ({ ...d, t }))); if (x.hetNam) moiNam(w, keNam(w), dau); }
  return w;
}
export const kiemChi = (phan, moi = 12, nam = 5) => test(`mọi câu Thôn Chí nói đều đúng với nhánh kia (phần ${phan + 1}, ${moi * nam * 5} năm)`, () => {
  const dem = {};
  for (const l in LOI) for (let mam = phan * moi; mam < (phan + 1) * moi; mam++) di(mam, nam, (w, { bac, cau, nhanh, thieu }, het) => {
    // Có tổ rồi thì nhánh kia vẫn được đốt lửa, rải thóc như mùa Đông trước khi có tổ
    const tTo = het.find((d) => d.ten === 'to')?.t, kem = tTo === undefined ? [] : w.viec.filter((v) => /lua|thoc/.test(v.viec) && v.tuan > tTo - NAM && v.tuan < tTo).flatMap((v) => [1, 2, 3, 4, 5, 6].map((k) => ({ ...v, tuan: v.tuan + k * NAM })));
    const chay = (ds) => chayQuanh(w.nen, [...ds, ...kem], w.L, { mam, q: CHOI }), toi = (ds) => xepQuanh(chay(ds).cuoi).quanh, bo = (i) => toi(w.viec.filter((_, k) => !i.includes(k))), y = w.t / NAM - 1, cho = `${l} mầm ${mam} năm ${y + 1}: `, nay = het.filter((d) => d.t >= y * NAM), truoc = conDung(het.filter((d) => d.t < y * NAM)), sau = conDung(het);
    assert.equal(toi(w.viec), bac); assert.equal(xepQuanh(w.q).quanh, bac, 'đi từng tuần và chạy lại phải ra một chuyện');
    for (const c of cau) {
      const loi = cho + c.loi; dem[c.loai] = (dem[c.loai] || 0) + 1; assert.ok(c.loi.trim().length > 10 && !/undefined|NaN|null|\.\.| {2}/.test(c.loi), loi);
      for (const i of c.i) assert.notEqual(bo([i]), bac, loi);
      for (const [, ds, z] of c.loi.matchAll(/Thiếu (.+?) thì (.+?)\./g)) { const b = Object.keys(THIEU).find((k) => THIEU[k] === z); assert.ok(b, loi); for (const vat of ds.split(/, | hay /)) assert.ok(c.i.some((i) => vat.startsWith(VAT[w.viec[i].viec]) && bo([i]) === b), `${loi} | ${vat}`); }
      // "Lúc ấy chẳng có gì đổi khác; phải … sau": một mình thì vô ích, và đúng tuần ấy hai nhánh mới rẽ
      const m = c.loi.match(/chẳng có gì đổi khác; phải (.+?) sau (.+?)\./); if (m) {
        const i = c.i[0], a = chay(w.viec).nk, b = chay(w.viec.filter((_, k) => k !== i)).nk, r = a.findIndex((z, k) => ['dam', 'hac', 'to'].some((x) => z.q[x] !== b[k].q[x])), n = a[r].t - w.viec[i].tuan;
        assert.equal(toi(w.viec.slice(0, i + 1)), toi(w.viec.slice(0, i)), loi); assert.equal(m[1], n < NAM ? `${chuSo(n)} tuần` : `hơn ${chuSo(Math.floor(n / NAM))} năm`, loi); assert.ok(a[r].dau.some((d) => m[2].includes({ dam: 'nước', hac: 'hạc mới đậu', to: 'làm tổ' }[d.ten])), loi);
      }
      if (c.loai === 'conDay') { const [i] = c.i; assert.equal(w.viec[i].viec === 'cam_rao' ? w.q.rao : w.q.khep, 0, loi); assert.equal(bo([i]), 'trống', loi); }
      // Loại dần: lẽ thật không bao giờ bị loại; mọi điều nêu ra phải đúng ở một dấu hiệu trong năm; không kết luận nào thiếu lý do
      if (c.loai === 'loaiDan') {
        for (const g of [w.L.dam, w.L.hac]) assert.ok(!c.loi.includes(`không phải ${TAI[g]}`), loi); assert.ok(/ (lúc|dù) .+\. Vậy không phải/.test(c.loi), loi);
        for (const v of c.loi.matchAll(/(Bờ trôi|Nước đọng|Hạc bỏ đi|Hạc đậu lại) (?:lúc|dù) (.+?)\. Vậy/g)) { const t = { 'Bờ trôi': 'vo', 'Nước đọng': 'dam', 'Hạc bỏ đi': 'luon', 'Hạc đậu lại': 'hac' }[v[1]], thanh = t === 'dam' || t === 'hac', B = thanh ? VANG : LUC_AY; assert.ok(nay.some((d) => d.ten === t && Object.keys(B).filter((g) => v[2].includes(B[g])).every((g) => d.co[g] !== thanh)), loi); }
        const m2 = c.loi.match(/chỉ còn một lẽ đứng được: (.+?)\./); if (m2) assert.ok([TAI[w.L.dam], TAI[w.L.hac]].includes(m2[1]), loi);
      }
      if (c.loai === 'chuaRo') { const d = nay.filter((x) => x.ten === (c.loi.startsWith('Lúc bờ') ? 'vo' : 'luon')).at(-1); for (const g of Object.keys(VANG)) if (c.loi.includes(VANG[g])) assert.equal(d.co[g], false, loi); }
      if (/Lần đầu/.test(c.loi)) assert.equal(het.filter((d) => d.ten === 'hac').length, 1); if (/trôi mất/.test(c.loi)) assert.ok(nay.some((d) => d.ten === 'vo'));
    }
    // Năm có tổ: phải nói đúng rằng thiếu trúc hay thiếu rào thì mất cái tổ, chứ không mất hạc
    if (nay.some((d) => d.ten === 'to')) { const c = cau.filter((x) => x.loai === 'kienCo').map((x) => x.loi).join(' '); assert.match(c, /cái rào[^.]* thì hạc về rồi lại đi, chẳng con nào ở lại làm tổ/, cho + c); }
    // Không bỏ sót bài học nào, không sót ai đổi ý
    for (const h of ['dam', 'hac']) if (truoc[h].length !== sau[h].length) assert.ok(cau.some((c) => c.loai === 'loaiDan' && truoc[h].filter((g) => !sau[h].includes(g)).every((g) => c.loi.includes(`không phải ${TAI[g]}`))), cho + h);
    for (const a of AI) for (const h of ['dam', 'hac']) { const s = tinNhat(w.tin[a][h]); if (s !== tinNhat(w.tinDauNam[a][h])) assert.ok(cau.some((c) => c.loai === 'doiY' && c.loi.includes(NGUOI[a].ten) && c.loi.includes(TAI[s])), cho + a); assert.ok(sau[h].includes(s), 'không ai tin lẽ đã bị loại'); }
    assert.equal(new Set(nhanh.map((n) => n.nhan)).size, nhanh.length, cho + nhanh.map((n) => n.nhan)); for (const n of nhanh) { assert.notEqual(bo(n.bo), bac, cho + n.nhan); assert.equal(xepQuanh(thieu(n.bo).cuoi).quanh, bo(n.bo)); }
  }, LOI[l]);
  assert.ok(dem.kienCo > 0 && dem.loaiDan > 0 && dem.chuaRo > 0, JSON.stringify(dem));
});
