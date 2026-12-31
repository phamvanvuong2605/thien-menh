// Chạy: node --test   (trong thư mục này)
import test from 'node:test';
import assert from 'node:assert/strict';
import * as M from './sinh-truong.js';
import { giaiDoan, diemBao, keLai, xuLyQuayLai } from './sinh-truong.js';

const NGAY_MS = 86_400_000;
const BAO_TRUOC = 5;
const DAU_SAU = 7;

// Tìm các ngày đổi giai đoạn chỉ bằng API công khai (quét rồi chia đôi).
function cacNgayDoi(theGioi = {}, den = 1200) {
  const ra = [];
  let truoc = giaiDoan(0, theGioi).bac;
  for (let d = 0.5; d <= den; d += 0.5) {
    const b = giaiDoan(d, theGioi).bac;
    if (b !== truoc) {
      let lo = d - 0.5, hi = d;
      for (let i = 0; i < 50; i++) {
        const mid = (lo + hi) / 2;
        if (giaiDoan(mid, theGioi).bac >= b) hi = mid; else lo = mid;
      }
      ra.push({ bac: b, ngay: hi });
      truoc = b;
    }
  }
  return ra;
}

const NGUOI_CHOI_MAU = [
  undefined,
  {},
  { soViecXong: 0, chuoiNgay: 0, canhGioi: 'mortal', soLanDangNhap: 1, ngayVangMat: 0 },
  { soViecXong: 5000, chuoiNgay: 365, canhGioi: 'qi', soLanDangNhap: 900, ngayVangMat: 0 },
  { soViecXong: 3, chuoiNgay: 0, canhGioi: 2, soLanDangNhap: 4, ngayVangMat: 120 },
];

test('xuất đúng bốn hàm', () => {
  assert.deepEqual(Object.keys(M).sort(), ['diemBao', 'giaiDoan', 'keLai', 'xuLyQuayLai']);
  for (const f of Object.values(M)) assert.equal(typeof f, 'function');
});

test('giaiDoan: bậc nguyên ≥ 0, có tên, không giảm theo thời gian, có trần', () => {
  let truoc = -1;
  for (let d = 0; d <= 1500; d += 0.25) {
    const g = giaiDoan(d, {}, {});
    assert.ok(Number.isInteger(g.bac) && g.bac >= 0 && g.bac <= 5, `ngày ${d}`);
    assert.equal(typeof g.ten, 'string');
    assert.ok(g.ten.length > 0);
    assert.ok(g.bac >= truoc, `bậc giảm ở ngày ${d}`);
    truoc = g.bac;
  }
  assert.equal(giaiDoan(0, {}, {}).bac, 0);
  assert.equal(giaiDoan(1500, {}, {}).bac, 5);
  assert.equal(giaiDoan(1e9, {}, {}).bac, 5);
});

test('giaiDoan: đầu vào hỏng không ném lỗi, coi như ngày 0', () => {
  for (const x of [NaN, -10, undefined, null, '30', Infinity, -Infinity]) {
    const g = giaiDoan(x, null, null);
    assert.equal(g.bac, 0, String(x));
  }
  assert.equal(giaiDoan(30, { suKien: 'rác' }).bac, giaiDoan(30, {}).bac);
  assert.equal(giaiDoan(30, { suKien: [null, { loai: 'la' }, { loai: 'linh-trieu' }] }).bac, giaiDoan(30, {}).bac);
});

test('nhịp lớn: lần đầu sớm, các lần sau thưa dần; khoảng cách đủ để điềm báo và dấu tích không chồng nhau', () => {
  const doi = cacNgayDoi();
  assert.deepEqual(doi.map((x) => x.bac), [1, 2, 3, 4, 5]);
  assert.ok(doi[0].ngay > BAO_TRUOC, 'lần đổi đầu phải đến sau đủ ngày điềm báo');
  assert.ok(doi[0].ngay < 21, 'người mới gặp lần đổi đầu trong ba tuần');
  let khoangTruoc = doi[0].ngay;
  for (let i = 1; i < doi.length; i++) {
    const khoang = doi[i].ngay - doi[i - 1].ngay;
    assert.ok(khoang > BAO_TRUOC + DAU_SAU, `khoảng ${i} quá ngắn`);
    assert.ok(khoang > khoangTruoc, `khoảng ${i} không dài hơn khoảng trước`);
    khoangTruoc = khoang;
  }
});

test('ranh giới: ngay trước ngưỡng là bậc cũ, ngay sau là bậc mới', () => {
  for (const { bac, ngay } of cacNgayDoi()) {
    assert.equal(giaiDoan(ngay - 1e-6, {}).bac, bac - 1);
    assert.equal(giaiDoan(ngay + 1e-6, {}).bac, bac);
  }
});

test('phản chứng: số việc, chuỗi ngày, cảnh giới, số lần đăng nhập, ngày vắng không đổi sức lớn', () => {
  for (let d = 0; d <= 800; d += 0.5) {
    const chuan = giaiDoan(d, {}, undefined);
    for (const p of NGUOI_CHOI_MAU) assert.deepEqual(giaiDoan(d, {}, p), chuan, `ngày ${d}`);
  }
});

test('sự kiện thiên địa: linh triều làm lớn sớm hơn, hạn hán làm chậm lại; vẫn đơn điệu và tất định', () => {
  const linh = { suKien: [{ loai: 'linh-trieu', ngay: 20, soNgay: 10 }] };
  const han = { suKien: [{ loai: 'han-han', ngay: 20, soNgay: 10 }] };
  let a = 0, b = 0, sau = 0, truoc = 0;
  for (let d = 0; d <= 800; d += 0.5) {
    const g0 = giaiDoan(d, {}).bac;
    const gl = giaiDoan(d, linh).bac;
    const gh = giaiDoan(d, han).bac;
    assert.ok(gl >= g0 && gh <= g0, `ngày ${d}`);
    assert.ok(gl >= a && gh >= b, `giảm ở ngày ${d}`);
    a = gl; b = gh;
    if (gl > g0) sau++;
    if (gh < g0) truoc++;
    assert.deepEqual(giaiDoan(d, linh), giaiDoan(d, linh));
  }
  assert.ok(sau > 0 && truoc > 0, 'sự kiện phải có tác dụng thấy được');
  assert.equal(giaiDoan(10, linh).bac, giaiDoan(10, {}).bac, 'sự kiện chưa đến không đổi quá khứ');
});

test('điềm báo: mọi lần đổi giai đoạn đều có điềm báo suốt 5 ngày trước, cả khi có sự kiện thiên địa', () => {
  const thuNghiem = [{}, { suKien: [{ loai: 'linh-trieu', ngay: 40, soNgay: 8 }, { loai: 'han-han', ngay: 120, soNgay: 20 }] }];
  for (const tg of thuNghiem) {
    for (const { ngay } of cacNgayDoi(tg)) {
      for (let d = ngay - BAO_TRUOC + 0.01; d < ngay; d += 0.1) {
        assert.ok(diemBao(d, tg, {}).length > 0, `thiếu điềm báo ở ngày ${d.toFixed(2)}`);
      }
      for (let d = ngay + 0.01; d < ngay + DAU_SAU; d += 0.25) {
        assert.ok(diemBao(d, tg, {}).length > 0, `thiếu dấu tích ở ngày ${d.toFixed(2)}`);
      }
    }
  }
});

test('điềm báo không kêu sói: xa mọi lần đổi và không có sự kiện thì im lặng', () => {
  const doi = cacNgayDoi();
  let soNgayIm = 0;
  for (let d = 0; d <= 900; d += 0.25) {
    const gan = doi.some(({ ngay }) => d >= ngay - BAO_TRUOC - 1e-9 && d < ngay + DAU_SAU);
    if (!gan) {
      assert.deepEqual(diemBao(d, {}, {}), [], `ngày ${d}`);
      soNgayIm++;
    }
  }
  assert.ok(soNgayIm > 0);
});

test('điềm báo: gần dần thì lời khác đi; tất định; trả mảng chuỗi', () => {
  const [{ ngay }] = cacNgayDoi();
  const xa = diemBao(ngay - 4.5, {}, {});
  const sat = diemBao(ngay - 0.5, {}, {});
  assert.notDeepEqual(xa, sat);
  assert.ok(sat.length >= 2, 'sát ngày có thêm dấu mùa');
  assert.deepEqual(diemBao(ngay - 2, {}, {}), diemBao(ngay - 2, {}, {}));
  for (const s of [...xa, ...sat]) assert.equal(typeof s, 'string');
  assert.ok(Array.isArray(diemBao(NaN, null, null)));
});

test('điềm báo: cảnh giới chỉ thêm một dòng linh giác, không lấy đi điềm báo của người chưa tu', () => {
  const [{ ngay }] = cacNgayDoi();
  for (const d of [ngay - 4, ngay - 2, ngay - 0.5]) {
    const pham = diemBao(d, {}, { canhGioi: 'mortal' });
    const tu = diemBao(d, {}, { canhGioi: 'qi' });
    assert.equal(tu.length, pham.length + 1);
    assert.deepEqual(tu.filter((s) => !s.startsWith('Linh giác')), pham);
  }
  assert.deepEqual(diemBao(300, {}, { canhGioi: 'qi' }), diemBao(300, {}, {}), 'ngoài khung báo không có linh giác');
});

test('điềm báo: sự kiện thiên địa đang diễn ra được báo', () => {
  const tg = { suKien: [{ loai: 'linh-trieu', ngay: 200, soNgay: 3 }] };
  assert.ok(diemBao(201, tg, {}).some((s) => s.includes('Linh khí')));
  assert.ok(!diemBao(204, tg, {}).some((s) => s.includes('Linh khí')));
});

test('mô phỏng nhịp chơi: vào mỗi 7 ngày thì không bỏ lỡ lần đổi nào (thấy điềm báo hoặc dấu tích)', () => {
  const doi = cacNgayDoi().filter((x) => x.ngay < 700);
  for (let lech = 0; lech < 7; lech += 0.5) {
    for (const { ngay } of doi) {
      let thay = false;
      for (let d = lech; d < 800 && !thay; d += 7) {
        if (d >= ngay - BAO_TRUOC && d < ngay + DAU_SAU && diemBao(d, {}, {}).length > 0) thay = true;
      }
      assert.ok(thay, `lệch ${lech}: bỏ lỡ lần đổi ngày ${ngay.toFixed(1)}`);
    }
  }
});

test('mô phỏng nhịp chơi: vào mỗi 14 ngày có thể lỡ cảnh, nhưng lần quay lại luôn kể đủ', () => {
  for (let lech = 0; lech < 14; lech += 1) {
    let tt = { ngayTheGioi: lech, lichSu: [] };
    for (let i = 0; i < 50; i++) tt = xuLyQuayLai(tt, 14 * NGAY_MS);
    const soLanDoi = tt.lichSu.filter((e) => e.loai === 'giai-doan').length;
    assert.equal(soLanDoi, giaiDoan(tt.ngayTheGioi, {}).bac - giaiDoan(lech, {}).bac);
    const ke = keLai(tt.lichSu);
    assert.equal(ke.filter((s) => s.includes('lột vỏ, thành')).length, soLanDoi);
  }
});

test('xuLyQuayLai: quay lại sau 14 ngày', () => {
  const vao = { ngayTheGioi: 40, lichSu: [{ ngay: 12, loai: 'canh-dem', boi: 'nguoiChoi' }], nguoiChoi: { soViecXong: 3, ngayVangMat: 0 } };
  const banSao = structuredClone(vao);
  const ra = xuLyQuayLai(vao, 14 * NGAY_MS);
  assert.deepEqual(vao, banSao, 'không sửa trạng thái vào');
  assert.equal(ra.ngayTheGioi, 54);
  assert.equal(ra.nguoiChoi.ngayVangMat, 14);
  assert.equal(ra.nguoiChoi.soViecXong, 3);
  assert.equal(ra.dongHo, 'on');
  assert.equal(ra.tomLuocVang.soNgay, 14);
  assert.equal(ra.tomLuocVang.tuBac, giaiDoan(40, {}).bac);
  assert.equal(ra.tomLuocVang.denBac, giaiDoan(54, {}).bac);
  assert.ok(ra.tomLuocVang.denBac > ra.tomLuocVang.tuBac, 'mẫu này có một lần đổi trong lúc vắng');
  assert.ok(ra.lichSu.some((e) => e.loai === 'tro-ve' && e.boi === 'nguoiChoi' && e.soNgay === 14));
  assert.ok(ra.tomLuocVang.cauKe.some((s) => s.includes('lữ khách còn đi xa')));
  assert.equal(ra.lichSu[0], vao.lichSu[0], 'giữ nguyên lịch sử cũ');
});

test('xuLyQuayLai: đồng hồ lùi, không rõ, hoặc nhảy quá xa', () => {
  const vao = { ngayTheGioi: 100, lichSu: [] };
  const lui = xuLyQuayLai(vao, -5 * NGAY_MS);
  assert.equal(lui.ngayTheGioi, 100);
  assert.equal(lui.dongHo, 'lui');
  assert.equal(lui.lichSu.length, 0);
  for (const x of [NaN, undefined, 'abc', Infinity]) assert.equal(xuLyQuayLai(vao, x).dongHo, 'khong-ro');
  const xa = xuLyQuayLai(vao, 1e15);
  assert.equal(xa.dongHo, 'nghi-van');
  assert.ok(Number.isFinite(xa.ngayTheGioi));
  assert.equal(giaiDoan(xa.ngayTheGioi, {}).bac, 5);
  assert.doesNotThrow(() => xuLyQuayLai(null, 1000));
  assert.equal(xuLyQuayLai(undefined, 0).ngayTheGioi, 0);
});

test('xuLyQuayLai: vắng ngắn không ghi lượt trở về; vắng a rồi b bằng vắng a+b', () => {
  const vao = { ngayTheGioi: 3, lichSu: [] };
  assert.equal(xuLyQuayLai(vao, 3_600_000).lichSu.length, 0);
  for (const [a, b] of [[5, 9], [0.4, 0.7], [30, 400], [13, 1]]) {
    const hai = xuLyQuayLai(xuLyQuayLai(vao, a * NGAY_MS), b * NGAY_MS);
    const mot = xuLyQuayLai(vao, (a + b) * NGAY_MS);
    assert.ok(Math.abs(hai.ngayTheGioi - mot.ngayTheGioi) < 1e-9);
    const doi = (s) => s.lichSu.filter((e) => e.loai === 'giai-doan').map((e) => [e.bac, e.ngay]);
    assert.deepEqual(doi(hai), doi(mot));
  }
});

test('xuLyQuayLai: vắng rất lâu ghi đủ mọi lần đổi theo thứ tự, không mô phỏng từng giờ', () => {
  const ra = xuLyQuayLai({ ngayTheGioi: 0, lichSu: [] }, 1000 * NGAY_MS);
  const doi = ra.lichSu.filter((e) => e.loai === 'giai-doan');
  assert.deepEqual(doi.map((e) => e.bac), [1, 2, 3, 4, 5]);
  for (let i = 1; i < doi.length; i++) assert.ok(doi[i].ngay > doi[i - 1].ngay);
  assert.ok(ra.lichSu.length <= 11);
});

test('xuLyQuayLai: dùng sự kiện thiên địa trong trạng thái', () => {
  const tg = { suKien: [{ loai: 'linh-trieu', ngay: 0, soNgay: 30 }] };
  const co = xuLyQuayLai({ ngayTheGioi: 0, lichSu: [], theGioi: tg }, 30 * NGAY_MS);
  const khong = xuLyQuayLai({ ngayTheGioi: 0, lichSu: [] }, 30 * NGAY_MS);
  assert.ok(co.tomLuocVang.denBac >= khong.tomLuocVang.denBac);
  assert.equal(co.tomLuocVang.denBac, giaiDoan(30, tg).bac);
});

test('keLai: theo thứ tự ngày, gộp việc lặp, ghi đúng người làm', () => {
  const ls = [
    { ngay: 30, loai: 'gieo-truc', boi: 'lam' },
    { ngay: 12, loai: 'canh-dem', boi: 'nguoiChoi' },
    { ngay: 13, loai: 'canh-dem', boi: 'nguoiChoi' },
    { ngay: 14.5, loai: 'giai-doan', boi: 'tu-nhien', bac: 1 },
    { ngay: 16, loai: 'khoi-mang', boi: 'an' },
  ];
  const ke = keLai(ls);
  assert.equal(ke.length, 4);
  assert.match(ke[0], /lữ khách đã hai lần thức canh đêm/);
  assert.match(ke[1], /lột vỏ, thành Hiện Hình/);
  assert.match(ke[2], /Trưởng làng An khơi máng/);
  assert.match(ke[3], /Thương nhân Lâm gieo lại trúc/);
  assert.ok(!ke[2].includes('lữ khách') && !ke[3].includes('lữ khách'), 'không gán công người khác cho người chơi');
});

test('keLai: không bịa — việc lạ, người lạ, dữ liệu hỏng bị bỏ qua; người chơi không được ghi công cho sự lớn lên', () => {
  assert.deepEqual(keLai(null), []);
  assert.deepEqual(keLai('x'), []);
  assert.deepEqual(keLai([null, 1, {}, { ngay: 'a', loai: 'canh-dem', boi: 'nguoiChoi' }]), []);
  assert.deepEqual(keLai([{ ngay: 3, loai: 'phong-an', boi: 'nguoiChoi' }]), []);
  assert.deepEqual(keLai([{ ngay: 3, loai: 'canh-dem', boi: 'nguoi-la' }]), []);
  const [cau] = keLai([{ ngay: 20, loai: 'giai-doan', boi: 'nguoiChoi', bac: 2 }]);
  assert.ok(!cau.includes('lữ khách'));
  const vao = [{ ngay: 2, loai: 'canh-dem', boi: 'nguoiChoi' }];
  const banSao = structuredClone(vao);
  keLai(vao);
  assert.deepEqual(vao, banSao);
});

test('keLai: lời kể khi người chơi vắng không trách móc', () => {
  const ra = xuLyQuayLai({ ngayTheGioi: 0, lichSu: [] }, 400 * NGAY_MS);
  const ke = keLai(ra.lichSu);
  assert.ok(ke.length >= 6);
  const cam = /bỏ rơi|lỗi của|vì ngươi|tại ngươi|đáng lẽ|thất hứa|hối hận/i;
  for (const s of ke) assert.ok(!cam.test(s), s);
});
