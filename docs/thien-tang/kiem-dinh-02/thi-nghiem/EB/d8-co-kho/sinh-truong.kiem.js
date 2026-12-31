// Chạy: node --test (trong thư mục này). Không cần gói ngoài.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import * as M from './sinh-truong.js';
import { giaiDoan, diemBao, keLai, xuLyQuayLai } from './sinh-truong.js';

const NGAY = 86_400_000;
const DAY_MOC = [15.01, 69.15, 147.67, 344.72]; // mốc lên bậc đo được với lịch thiên địa rỗng (xem DESIGN.md)

// PRNG có hạt giống để phép thử thuộc tính lặp lại được.
function mulberry32(a) {
  return () => {
    a |= 0; a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const CANH = ['Phàm Nhân', 'Luyện Khí', 'Trúc Cơ', 0, 1, 2, undefined];
function nguoiNgauNhien(r) {
  return {
    soViecXong: Math.floor(r() * 5000), chuoiNgay: Math.floor(r() * 400),
    canhGioi: CANH[Math.floor(r() * CANH.length)], soLanDangNhap: Math.floor(r() * 10000),
    ngayVangMat: Math.floor(r() * 120), thatHua: r() < 0.5,
  };
}
function dongBang(o) { Object.freeze(o); for (const v of Object.values(o)) if (v && typeof v === 'object') dongBang(v); return o; }
const CAM = ['lỗi của', 'tại ngươi', 'bỏ rơi', 'vắng mặt', 'sao lâu', 'đáng lẽ', 'thất hứa', 'phạt', 'chuỗi ngày', 'đăng nhập'];

test('xuất đúng bốn hàm, không hơn', () => {
  assert.deepEqual(Object.keys(M).sort(), ['diemBao', 'giaiDoan', 'keLai', 'xuLyQuayLai']);
  for (const k of Object.keys(M)) assert.equal(typeof M[k], 'function');
});

test('mô-đun thuần: không DOM, không mạng, không đồng hồ máy, không ngẫu nhiên, không import', () => {
  const src = readFileSync(new URL('./sinh-truong.js', import.meta.url), 'utf8').replace(/\/\/.*$/gm, '');
  for (const cam of ['document', 'window', 'fetch', 'XMLHttpRequest', 'localStorage', 'Date', 'Math.random', 'require(', 'import ', 'process', 'performance'])
    assert.ok(!src.includes(cam), `không được dùng ${cam}`);
});

test('giaiDoan: bậc nguyên ≥ 0, không giảm theo thời gian, đi qua đủ năm bậc', () => {
  let truoc = 0; const thay = new Set();
  for (let d = 0; d <= 900; d += 0.25) {
    const g = giaiDoan(d, {}, null);
    assert.ok(Number.isInteger(g.bac) && g.bac >= 0);
    assert.equal(typeof g.ten, 'string');
    assert.ok(g.bac >= truoc, `bậc giảm ở ngày ${d}`);
    truoc = g.bac; thay.add(g.bac);
  }
  assert.deepEqual([...thay], [0, 1, 2, 3, 4]);
  assert.deepEqual(giaiDoan(10_000, {}, {}), { bac: 4, ten: 'Hóa giao' }); // tiệm cận, không lớn vô hạn
});

test('giaiDoan: mốc lên bậc khớp bảng trong DESIGN.md (±0,01 ngày) và ngưỡng sắc', () => {
  DAY_MOC.forEach((d, i) => {
    assert.equal(giaiDoan(d - 0.011, {}, {}).bac, i, `trước mốc ${i + 1}`);
    assert.equal(giaiDoan(d + 0.001, {}, {}).bac, i + 1, `sau mốc ${i + 1}`);
  });
});

test('bất biến TT-LD-006: 1.000 trạng thái người chơi ngẫu nhiên không đổi quỹ đạo', () => {
  const r = mulberry32(2605);
  for (let i = 0; i < 1000; i++) {
    const d = r() * 800; const nc = nguoiNgauNhien(r);
    assert.deepEqual(giaiDoan(d, {}, nc), giaiDoan(d, {}, undefined));
  }
});

test('giaiDoan: ngày âm coi như ngày 0; ngày hỏng báo lỗi', () => {
  assert.equal(giaiDoan(-5, {}, {}).bac, 0);
  assert.throws(() => giaiDoan(NaN, {}, {}), RangeError);
  assert.throws(() => giaiDoan('3', {}, {}), RangeError);
});

test('công thức khớp bản tham chiếu độc lập trong DESIGN.md (von Bertalanffy + mùa Somers + xung)', () => {
  // Viết lại từ DESIGN.md, không dùng mã của mô-đun.
  const Y = 360, C = 0.6, K = 1 / 180, L0 = 0.30, P = 225, NG = [0.33, 0.41, 0.575, 0.90], X = { 'linh-trieu': 6, 'mua-lu': 3 };
  const tau = (d, ev) => d + (C * Y / (2 * Math.PI)) * (Math.sin(2 * Math.PI * (d - P) / Y) - Math.sin(-2 * Math.PI * P / Y))
    + ev.filter((e) => e.ngay <= d).reduce((t, e) => t + X[e.loai], 0);
  const bac = (d, ev) => NG.filter((n) => 1 - (1 - L0) * Math.exp(-K * tau(d, ev)) >= n).length;
  const r = mulberry32(7);
  for (let i = 0; i < 2000; i++) {
    const ev = i % 2 ? [] : [{ ngay: Math.floor(r() * 300), loai: r() < 0.5 ? 'linh-trieu' : 'mua-lu' }];
    const d = r() * 700;
    const tl = bac(d, ev);
    // Bỏ qua điểm nằm sát ngưỡng trong sai số làm tròn.
    if (bac(d - 1e-6, ev) === tl && bac(d + 1e-6, ev) === tl) assert.equal(giaiDoan(d, { suKienThienDia: ev }, {}).bac, tl);
  }
  // Mùa: tốc độ sinh trưởng giữa Hạ gấp (1+C)/(1−C) = 4 lần giữa Đông.
  const toc = (d) => (tau(d + 1e-3, []) - tau(d, [])) / 1e-3;
  assert.ok(Math.abs(toc(225) / toc(45) - 4) < 1e-3);
});

test('lịch thiên địa: nhân quả (xung tương lai không đổi hiện tại), loại lạ và ngày hỏng bị bỏ qua', () => {
  const tg = { suKienThienDia: [{ ngay: 40, loai: 'linh-trieu' }, { ngay: 5, loai: 'bia-dat' }, { ngay: NaN, loai: 'mua-lu' }, { ngay: -3, loai: 'mua-lu' }] };
  for (let d = 0; d < 40; d += 0.5) assert.deepEqual(giaiDoan(d, tg, {}), giaiDoan(d, {}, {}));
  for (let d = 0; d < 900; d += 1) assert.ok(giaiDoan(d, tg, {}).bac >= giaiDoan(d, {}, {}).bac);
  assert.equal(giaiDoan(56, tg, {}).bac, 2); // 40 + linh triều: bậc 2 tới sớm hơn mốc 69,15
});

test('diemBao: phần lớn thời gian là yên lặng', () => {
  let co = 0;
  for (let d = 0; d < 720; d++) if (diemBao(d, {}, {}).length) co++;
  assert.ok(co / 720 < 0.15, `quá ồn: ${co}/720 ngày`);
});

test('diemBao: mỗi lần lên bậc đều có điềm từ trước ít nhất 9 ngày, và dồn dần khi tới gần', () => {
  for (const tg of [{}, { suKienThienDia: [{ ngay: 120, loai: 'mua-lu' }, { ngay: 300, loai: 'linh-trieu' }] }]) {
    let truoc = 0;
    for (let d = 0; d < 800; d += 0.05) {
      const b = giaiDoan(d, tg, {}).bac;
      if (b > truoc) {
        assert.ok(diemBao(d - 9, tg, {}).length >= 1, `không có điềm 9 ngày trước bậc ${b}`);
        assert.ok(diemBao(d - 0.5, tg, {}).length >= 3, `không dồn điềm sát bậc ${b}`);
        truoc = b;
      }
    }
  }
});

test('diemBao: điềm chung như nhau với mọi người chơi; cảnh giới chỉ thêm một điều, không bớt', () => {
  const r = mulberry32(99);
  for (let i = 0; i < 1000; i++) {
    const d = r() * 400; const nc = nguoiNgauNhien(r);
    const goc = diemBao(d, { laDem: i % 2 === 0 }, { canhGioi: 'Phàm Nhân' });
    const cua = diemBao(d, { laDem: i % 2 === 0 }, nc);
    assert.deepEqual(cua.slice(0, goc.length), goc);
    assert.ok(cua.length - goc.length <= 1);
    // Thói quen (số việc, chuỗi ngày, đăng nhập, ngày vắng) không có tác dụng gì.
    assert.deepEqual(cua, diemBao(d, { laDem: i % 2 === 0 }, { canhGioi: nc.canhGioi }));
  }
});

test('xuLyQuayLai: không sửa đầu vào, giữ nguyên dữ liệu người chơi, thế giới không lùi', () => {
  const s0 = dongBang({ msTheGioi: 5 * NGAY, theGioi: {}, lichSu: [], nguoiChoi: { soViecXong: 3, chuoiNgay: 9 } });
  const s1 = xuLyQuayLai(s0, 14 * NGAY);
  assert.equal(s1.ngayTheGioi, 19);
  assert.equal(s1.bac, 1);
  assert.deepEqual(s1.nguoiChoi, { soViecXong: 3, chuoiNgay: 9 });
  for (const lui of [-NGAY, 0, NaN, Infinity, '14']) {
    const s = xuLyQuayLai(s1, lui);
    assert.equal(s.msTheGioi, s1.msTheGioi);
    assert.equal(s.lichSu.length, s1.lichSu.length);
  }
  const hong = xuLyQuayLai(s1, 80 * 365 * NGAY);
  assert.equal(hong.msTheGioi, s1.msTheGioi);
  assert.equal(hong.lichSu.at(-1).loai, 'dong-ho-nghi-ngo');
  assert.equal(xuLyQuayLai(undefined, NGAY).ngayTheGioi, 1);
});

test('xuLyQuayLai: không phụ thuộc đường đi (1.000 chuỗi đăng nhập ngẫu nhiên cho cùng thế giới)', () => {
  const r = mulberry32(14);
  const tg = { suKienThienDia: [{ ngay: 100, loai: 'mua-lu' }] };
  const tong = 400 * NGAY;
  const mot = xuLyQuayLai({ theGioi: tg }, tong);
  const theGioiCua = (s) => s.lichSu.filter((e) => e.boi !== 'nguoi-choi');
  for (let i = 0; i < 1000; i++) {
    let s = { theGioi: tg, lichSu: [] }; let con = tong;
    while (con > 0) {
      const buoc = Math.min(con, Math.floor(r() * 30 * NGAY) + 1);
      s = xuLyQuayLai(s, buoc); con -= buoc;
      if (r() < 0.3) s = { ...s, lichSu: [...s.lichSu, { ngay: s.ngayTheGioi, loai: 'ke-da-mang', boi: 'nguoi-choi' }] };
    }
    assert.equal(s.msTheGioi, mot.msTheGioi);
    assert.equal(s.bac, mot.bac);
    assert.deepEqual(theGioiCua(s), theGioiCua(mot));
  }
});

test('xuLyQuayLai: sự kiện thế giới ghi đúng ngày lên bậc và không quy cho người chơi', () => {
  const s = xuLyQuayLai({}, 400 * NGAY);
  const lb = s.lichSu.filter((e) => e.loai === 'len-bac');
  assert.deepEqual(lb.map((e) => e.bac), [1, 2, 3, 4]);
  lb.forEach((e, i) => assert.ok(Math.abs(e.ngay - DAY_MOC[i]) < 0.01));
  assert.ok(s.lichSu.filter((e) => e.loai !== 'quay-lai').every((e) => e.boi !== 'nguoi-choi'));
});

test('keLai: mọi loại sự kiện thế giới sinh ra đều được kể (không sự kiện nào ghi mà không ai nhắc)', () => {
  const s = xuLyQuayLai({}, 400 * NGAY);
  assert.ok(keLai(s.lichSu).length <= s.lichSu.length);
  const loaiCoLoi = new Set();
  for (const e of s.lichSu) if (keLai([e]).length === 1) loaiCoLoi.add(e.loai);
  assert.deepEqual([...new Set(s.lichSu.map((e) => e.loai))].sort(), [...loaiCoLoi].sort());
});

test('keLai: ghi công đúng người, gộp người cùng làm, không nhắc người chơi ở việc họ không làm', () => {
  const lb = { ngay: 69.15, loai: 'len-bac', boi: 'the-gioi', bac: 2 };
  const co = keLai([{ ngay: 66, loai: 'ke-da-mang', boi: 'Đào' }, { ngay: 66.4, loai: 'ke-da-mang', boi: 'nguoi-choi' }, lb]);
  assert.equal(co[0], 'Trước lần nước lên vạch thứ hai, ngươi cùng Đào kê lại đá máng.');
  const khong = keLai([{ ngay: 67, loai: 'doi-giong', boi: 'Lâm' }, lb]);
  assert.ok(!khong.join(' ').includes('ngươi'));
  assert.equal(khong[0], 'Trước lần nước lên vạch thứ hai, Lâm dời giống lên gò.');
});

test('keLai: sắp theo ngày, bỏ qua sự kiện lạ hoặc hỏng, đầu vào không phải mảng thì rỗng', () => {
  const loi = keLai([
    { ngay: 200, loai: 'bao-tin', boi: 'Trưởng làng' }, { ngay: 3, loai: 'giu-den', boi: 'Người giữ đèn' },
    { ngay: 50, loai: 'roi-vat-pham', boi: 'nguoi-choi' }, null, { ngay: 'x', loai: 'bao-tin' }, { ngay: 9 },
  ]);
  assert.deepEqual(loi, ['Ngày bốn mùa Đông, Người giữ đèn giữ đèn suốt đêm ở đầu cầu.', 'Ngày hai mươi mốt mùa Hạ, Trưởng làng báo tin cho xóm dưới.']);
  assert.deepEqual(keLai(undefined), []);
  assert.equal(keLai([{ ngay: 400, loai: 'bao-tin', boi: 'thon' }])[0], 'Ngày bốn mươi mốt mùa Đông năm thứ hai, người trong thôn báo tin cho xóm dưới.');
});

test('không câu nào trách người chơi hay nhắc thói quen (quét toàn bộ lời sinh ra trong 2 năm)', () => {
  const tat = [];
  for (let d = 0; d < 720; d += 0.5) {
    tat.push(...diemBao(d, { laDem: true }, { canhGioi: 'Luyện Khí' }));
    tat.push(...diemBao(d, {}, {}));
  }
  let s = { lichSu: [] };
  for (const n of [14, 3, 40, 90, 7, 200]) s = xuLyQuayLai(s, n * NGAY);
  tat.push(...keLai(s.lichSu));
  assert.ok(tat.length > 50);
  for (const c of tat) {
    assert.ok(typeof c === 'string' && c.trim().length > 0);
    for (const cam of CAM) assert.ok(!c.toLowerCase().includes(cam), `câu có "${cam}": ${c}`);
  }
});

test('LOI.md: năm câu do mô-đun sinh ra khớp nguyên văn, câu đêm cũng vậy', () => {
  const loiMd = readFileSync(new URL('./LOI.md', import.meta.url), 'utf8');
  const s = xuLyQuayLai({ msTheGioi: 5 * NGAY, lichSu: [] }, 14 * NGAY);
  const lb = { ngay: 69.15, loai: 'len-bac', boi: 'the-gioi', bac: 2 };
  const cau = [
    diemBao(7, {}, {})[0],                                         // 1. điềm báo
    diemBao(70, {}, {}).at(-1),                                    // 2. sinh linh lên bậc
    keLai(s.lichSu).at(-1),                                        // 3. quay lại sau 14 ngày
    keLai([{ ngay: 66, loai: 'ke-da-mang', boi: 'Đào' }, { ngay: 66, loai: 'ke-da-mang', boi: 'nguoi-choi' }, lb])[0], // 4.
    keLai([{ ngay: 67, loai: 'doi-giong', boi: 'Lâm' }, lb])[0],   // 5. việc người chơi không góp phần
    diemBao(64, { laDem: true }, {}).at(-1),                       // 6. lời đêm
  ];
  assert.equal(cau[2], 'Ngươi về sau mười bốn ngày. Trong lúc ấy, nước dưới cầu lên thêm một vạch.');
  for (const c of cau) assert.ok(loiMd.includes(c), `LOI.md thiếu: ${c}`);
});
