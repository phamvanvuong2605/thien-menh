import test from 'node:test';
import assert from 'node:assert/strict';
import { giai, danhGia, khongLam, taoMoHinh } from '../engine/giai.js';
import { docTinhThe, cua } from '../engine/doc.js';
import { chonDungVung } from '../engine/dam-may.js';
import { LOI_NGHI, theoLoi } from '../engine/doi-chung.js';
import { LOAI, sinh, hat, lech } from '../eval/sinh.js';

// Mô phỏng viết riêng, không dùng phép chuyển trạng thái của bộ giải: rút sự thật trước, rồi chạy đồng hồ.
function moPhong(tt, chon, r) {
  const h = taoMoHinh(tt), m = h.m, coSan = m.dk.map((d) => r() < d.p), biet = m.dk.map(() => 0), lan = m.viec.map((v) => v.lan);
  const chay = m.viec.map(() => null); let ban = 0;
  const xong = (j) => { const v = m.viec[j], kq = chay[j].kq; chay[j] = null; if (v.loai === 'do') { if (!biet[v.dk]) biet[v.dk] = coSan[v.dk] ? 2 : 1; } else if (kq) biet[v.dk] = 2; };
  for (let t = 0; ; t++) {
    m.viec.forEach((_, j) => { if (chay[j] && chay[j].luc === t) xong(j); });
    m.dk.forEach((d, i) => { if (d.biet === t && t > 0 && t < m.T && !biet[i]) biet[i] = coSan[i] ? 2 : 1; });
    if (t >= m.T) return m.nga.some((n) => n.every((d) => biet[d] === 2 || (biet[d] === 0 && coSan[d]))) ? 1 : 0;
    for (;;) {
      const s = [Math.max(0, ban - t), ...biet]; m.viec.forEach((_, j) => s.push(lan[j], chay[j] ? t - chay[j].tu + 1 : 0));
      if (h.gon(t, s) >= 0 || s[0]) break;
      const j = chon(t, s); if (j < 0 || !h.coTheKhoi(t, s, j)) break;
      const v = m.viec[j], u = r(), tre = v.tre[u < 0.25 ? 0 : u < 0.75 ? 1 : 2];
      lan[j]--; chay[j] = { tu: t, luc: t + v.cong + tre, kq: r() < v.q }; ban = t + v.cong;
      if (chay[j].luc === t) xong(j);
    }
  }
}
test('giá trị tính được khớp với mô phỏng viết độc lập', () => {
  for (const loai of LOAI) for (const seed of [3, 4]) {
    const tt = sinh(loai, seed), g = giai(tt), r = hat(seed), n = 6000;
    const dung = danhGia(tt, g.chon, { tinhCong: false }); let k = 0; for (let i = 0; i < n; i++) k += moPhong(tt, g.chon, r);
    assert.ok(Math.abs(k / n - dung) < 4 * Math.sqrt(0.25 / n), `${loai} ${seed}: ${k / n} so với ${dung}`);
  }
});
test('không cách chọn nào vượt được tối ưu, và tối ưu tự đánh giá khớp', () => {
  for (const loai of LOAI) for (let seed = 1; seed <= 6; seed++) {
    const tt = sinh(loai, seed), g = giai(tt);
    assert.ok(Math.abs(danhGia(tt, g.chon) - g.giaTri) < 1e-9);
    for (const ten in LOI_NGHI) assert.ok(danhGia(tt, theoLoi(ten, tt)) <= g.giaTri + 1e-9, `${loai} ${seed} ${ten}`);
    assert.ok(danhGia(tt, chonDungVung(lech(tt, 0.3, seed))) <= g.giaTri + 1e-9);
    assert.ok(danhGia(tt, khongLam) <= g.giaTri + 1e-9);
  }
});
test('ca tính tay: một việc phải đợi, cửa khép đúng chỗ', () => {
  const tt = { T: 10, dk: [{ id: 'a', p: 0 }], viec: [{ id: 'v', dk: 'a', cong: 0, tre: [6, 6, 6], q: 0.8 }], nga: [['a']] };
  assert.ok(Math.abs(giai(tt).giaTri - 0.799) < 1e-9);
  assert.ok(giai(tt, { capMo: { v: 4 } }).giaTri > 0.79);
  assert.equal(giai(tt, { capMo: { v: 5 } }).giaTri, 0);
});
test('ca tính tay: dò rồi mới sửa hơn sửa mù khi tay có hạn', () => {
  // Hai điều kiện, mỗi cái 50% ổn sẵn, sửa mất 3 bước, chỉ còn 4 bước: dò cả hai rồi chỉ sửa cái hỏng.
  const co = { T: 4, dk: [{ id: 'a', p: 0.5 }, { id: 'b', p: 0.5 }], viec: ['a', 'b'].flatMap((d) => [{ id: 's' + d, dk: d, cong: 3, q: 1 }, { id: 'd' + d, dk: d, loai: 'do', cong: 0 }]), nga: [['a', 'b']] };
  const khong = { ...co, viec: co.viec.filter((v) => v.loai !== 'do') };
  assert.ok(Math.abs(giai(co).giaTri - 0.75) < 0.01);
  assert.ok(Math.abs(giai(khong).giaTri - 0.5) < 0.01);
});
test('đã khép thì nói đã khép, tự trôi thì nói tự trôi', () => {
  const khep = docTinhThe({ T: 3, dk: [{ id: 'a', p: 0.01 }], viec: [{ id: 'v', dk: 'a', tre: [8, 9, 12], q: 0.9 }], nga: [['a']] });
  assert.equal(khep.the, 'khep'); assert.equal(khep.viec[0].loi, 'daKhep'); assert.deepEqual(khep.ngay, []);
  const troi = docTinhThe({ T: 6, dk: [{ id: 'a', p: 0.99 }], viec: [{ id: 'v', dk: 'a', cong: 2, q: 0.9 }], nga: [['a']] });
  assert.equal(troi.the, 'tuTroi'); assert.equal(troi.viec[0].loi, 'khongDoi');
});
test('hai tình thế cùng dấu vết, khác cấu trúc thì nước đi trái nhau (G1)', () => {
  // Cùng một nhật ký: hai việc còn dở, ba ngày qua chưa đụng tới việc nào. Chỉ khác chỗ nào phải đợi.
  const lam = (ta, tb) => ({ T: 8, dk: [{ id: 'a', p: 0 }, { id: 'b', p: 0 }], viec: [{ id: 'va', dk: 'a', cong: 2, tre: ta, q: 0.95 }, { id: 'vb', dk: 'b', cong: 2, tre: tb, q: 0.95 }], nga: [['a', 'b']] });
  const x = docTinhThe(lam([0, 0, 0], [3, 4, 5])), y = docTinhThe(lam([3, 4, 5], [0, 0, 0]));
  assert.equal(x.ngay[0], 'vb'); assert.equal(y.ngay[0], 'va');
});
test('lời kể thiếu: biết là thiếu, hỏi cửa khép và chỗ đợi trước, và vẫn đi được', () => {
  const tt = { T: 12, dk: [{ id: 'a', p: null }, { id: 'b', p: 0 }], viec: [{ id: 'va', dk: 'a', cong: 1, tre: null, q: 0.8, lan: null, khep: null }, { id: 'vb', dk: 'b', cong: 2, tre: [0, 0, 0], q: null, lan: 1 }], nga: [['a', 'b']] };
  const r = docTinhThe(tt); assert.deepEqual(r.hoi.map((x) => x.ve), ['cua', 'doi', 'san', 'lan', 'chac']);
  assert.ok(r.V > r.W && r.dauTien && (r.ngay.length > 0) === (r.choDuoc === 0));
  for (let d = 1; d <= r.T; d++) assert.ok(r.troi[d] <= r.troi[d - 1] + 1e-12);
});
test('"chờ được" phải đúng cả khi để mọi việc sau lại cùng lúc', () => {
  // Hai việc, mỗi việc 4 bước tay, còn 12 bước. Riêng từng việc chờ được 7-8 bước, cả hai thì chỉ 4.
  const tt = { T: 12, dk: ['a', 'b'].map((id) => ({ id, p: 0 })), viec: ['a', 'b'].map((d) => ({ id: 'v' + d, dk: d, cong: 4, tre: [0, 0, 0], q: 0.95, lan: 1 })), nga: [['a', 'b']] };
  const c = cua(tt, { ngay: [] });
  for (const o of c) { assert.equal(o.khepMem, 4); assert.equal(o.khepRieng, 8); }
});
test('không đổi được gì khác với để yên cũng tới', () => {
  const r = docTinhThe({ T: 6, dk: ['a', 'b', 'c'].map((id) => ({ id, p: 0.6 })), viec: ['a', 'b', 'c'].map((d) => ({ id: 'v' + d, dk: d, tre: [20, 20, 20], q: 0.9 })), nga: [['a', 'b', 'c']] });
  assert.equal(r.the, 'hetCach'); assert.deepEqual(r.ngay, []);
});
test('chờ mà không mất gì thì không khuyên làm ngay, và lời khuyên khớp với cửa', () => {
  const nhe = docTinhThe({ T: 12, dk: [{ id: 'a', p: 0 }], viec: [{ id: 'v', dk: 'a', cong: 1, tre: [0, 0, 0], q: 0.9, lan: 1 }], nga: [['a']] });
  assert.deepEqual(nhe.ngay, []); assert.ok(nhe.choDuoc >= 9); assert.equal(nhe.dauTien, 'v');
  for (const loai of LOAI.slice(0, 4)) for (let seed = 31; seed < 35; seed++) { const r = docTinhThe(sinh(loai, seed));
    if (r.the === 'conDoi') assert.equal(r.ngay.length > 0, r.choDuoc === 0, `${loai} ${seed}`);
    if (!r.gop) for (const id of r.ngay) assert.ok(r.viec.find((v) => v.id === id).khepMem <= 0, `${loai} ${seed} ${id}`); }
});
test('đọc tình thế là hàm thuần và ổn định', () => {
  const tt = sinh('Chưa rõ', 5), goc = JSON.stringify(tt), a = docTinhThe(tt), b = docTinhThe(tt);
  assert.deepEqual(a, b); assert.equal(JSON.stringify(tt), goc);
  for (const v of a.viec) if (v.khepMem != null) assert.ok(v.khepNua >= v.khepMem);
});
