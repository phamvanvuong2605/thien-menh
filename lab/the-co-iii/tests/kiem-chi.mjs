// Đi thật nhiều năm rồi bắt bẻ từng câu Thôn Chí nói, bằng cách gọi thẳng khúc quanh chứ không qua lõi Thế Cơ.
import test from 'node:test'; import assert from 'node:assert/strict';
import { NAM, so } from '../engine/tay-linh.js';
import { chayQuanh, NGO, xepQuanh } from '../engine/khuc-quanh.js';
import { THIEU, VAT, LUC_AY, VANG, TAI } from '../engine/chi.js';
import { thungMoi, coNho, lamDuoc, motTuan, keNam } from '../engine/thung.js';

/** Người chơi giả: phần lớn nghe theo một người, đôi khi làm theo ý mình, đôi khi bỏ qua. */
export function di(mam, nam, moiNam) {
  const w = thungMoi(mam);
  for (let t = 0; t < nam * NAM; t++) {
    const l = coNho(w); let v = null; if (l) { const x = so(mam, t, 61), c = l.filter((y) => y.viec), d = lamDuoc(w); v = x < 0.6 && c.length ? c[Math.floor(so(mam, t, 62) * c.length)].viec : x < 0.85 ? d[Math.floor(so(mam, t, 63) * d.length)] : null; }
    if (motTuan(w, v).hetNam) moiNam(w, keNam(w));
  }
  return w;
}
export const kiemChi = (phan, moi = 60, nam = 4) => test(`mọi câu Thôn Chí nói đều đúng với nhánh kia (phần ${phan + 1}, ${moi * nam} năm)`, () => {
  const dem = {};
  for (let mam = 1 + phan * moi; mam <= (phan + 1) * moi; mam++) di(mam, nam, (w, { bac, cau, nhanh }) => {
    const toi = (ds) => xepQuanh(chayQuanh(w.nen, ds, w.L, { mam }).cuoi).quanh, bo = (i) => toi(w.viec.filter((_, k) => !i.includes(k))), cho = `mầm ${mam} năm ${w.t / NAM}: `;
    assert.equal(toi(w.viec), bac); assert.equal(xepQuanh(w.q).quanh, bac, 'đi từng tuần và chạy lại phải ra một chuyện');
    const het = chayQuanh(w.nen, w.viec, w.L, { mam }).nk.flatMap((z) => z.dau.map((d) => ({ t: z.t, ...d })));
    for (const c of cau) {
      dem[c.loai] = (dem[c.loai] || 0) + 1; assert.ok(!/undefined|NaN|null/.test(c.loi), cho + c.loi);
      if (['kienCo', 'motTay', 'conDay'].includes(c.loai)) for (const i of c.i) assert.notEqual(bo([i]), bac, cho + c.loi);
      // Từng vế "Thiếu X hay Y thì Z": bỏ đúng việc ấy phải ra đúng Z
      if (c.loai === 'kienCo') for (const [, ds, z] of c.loi.matchAll(/Thiếu (.+?) thì (.+?)\./g)) { const b = Object.keys(THIEU).find((k) => THIEU[k] === z); assert.ok(b, z); for (const vat of ds.split(/, | hay /)) assert.ok(c.i.some((i) => VAT[w.viec[i].viec] === vat && bo([i]) === b), `${cho}${vat} | ${c.loi}`); }
      const tuan = c.loi.match(/phải (.+?) tuần sau nước mới đọng/); if (tuan) { const d = het.find((x) => x.ten === 'dam').t - w.viec[c.i[0]].tuan; assert.ok(d >= 4); assert.equal(toi([w.viec[c.i[0]]]), 'trống', cho + c.loi); }
      if (c.loai === 'doNhau') { for (const i of c.i) assert.equal(bo([i]), bac, cho + c.loi); assert.notEqual(bo(c.i), bac, cho + c.loi); }
      // Loại dần: lẽ thật không bao giờ được bị loại, và mọi điều kiện nêu ra phải đúng lúc ấy
      if (c.loai === 'loaiDan') { for (const h of ['dam', 'hac']) assert.ok(!c.loi.includes(`không phải ${TAI[w.L[h]]}`), cho + c.loi); const m = c.loi.match(/chỉ còn một lẽ đứng được: (.+?)\./); if (m) assert.ok([NGO.dam.giai[w.L.dam], NGO.hac.giai[w.L.hac]].includes(m[1]), cho + c.loi);
        const nay = het.filter((d) => d.t >= w.t - NAM); for (const g of Object.keys(TAI)) { if (c.loi.includes(` lúc `) && c.loi.split('.')[0].includes(LUC_AY[g])) assert.ok(nay.some((d) => (d.ten === 'vo' || d.ten === 'luon') && d.co[g]), cho + c.loi); if (c.loi.includes(' dù ') && c.loi.split('.')[0].includes(VANG[g])) assert.ok(nay.some((d) => (d.ten === 'dam' || d.ten === 'hac') && !d.co[g]), cho + c.loi); } }
      if (/Lần đầu/.test(c.loi)) assert.equal(het.filter((d) => d.ten === 'hac').length, 1);
      if (/trôi mất/.test(c.loi)) assert.ok(het.some((d) => d.ten === 'vo' && d.t >= w.t - NAM));
    }
    for (const n of nhanh) assert.notEqual(bo(n.bo), bac, cho + n.nhan);
  });
  assert.ok(dem.kienCo > 0 && dem.loaiDan > 0, JSON.stringify(dem));
});
