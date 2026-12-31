// Khế Ước Tuần · nguyên mẫu độc lập (E-A / a7)
// Mô-đun ES thuần: không DOM, không mạng, không đọc đồng hồ máy (mọi thời điểm do nowMs truyền vào).
// Không hàm nào sửa khế ước được truyền vào; mỗi thay đổi trả về một bản mới.
// Ngoại lệ có chủ ý: xoaDuLieu() xóa sạch các trường của chính đối tượng được đưa vào rồi trả null.

const GIO = 3_600_000;
const NGAY = 24 * GIO;

// Tham số (lý do ở DESIGN.md §3). Không xuất ra ngoài để giữ đúng giao diện đề bài.
const TUAN_MS = 7 * NGAY;                    // khế ước sống một tuần
const KHOANG_LANG_GIO_HOP_LE = [6, 12, 18];  // người chơi chọn lúc lập (lúc "nguội"), mặc định 6
const KHOANG_LANG_GIO_MAC_DINH = 6;
const VANG_LAU_MS = 7 * NGAY;                // vắng từ 7 ngày: coi là trang mới
const NGUONG_TRUOT_CHAN_DOAN = 3;            // lần trượt thứ 3 kể từ lần đổi gần nhất
const DO_DAI_TOI_DA = 200;                   // cả câu
const DO_DAI_VE_TOI_THIEU = 3;               // mỗi vế "khi…" và "ta sẽ…"
const LUI_NGAY_TOI_DA = 7;
const LICH_SU_TOI_DA = 60;
const PHIEN_BAN = 1;

// Lời dùng làm goiY; trùng nguyên văn với LOI.md (test đối chiếu).
const LOI = Object.freeze({
  truotDau: 'Lỡ một nhịp, ta chỉ chấm một dấu nhỏ bên lề, không ghi lời trách. Khế ước vẫn nguyên đó; mai đi tiếp như cũ hay đổi chút cho vừa, tùy ngươi.',
  truotBa: 'Ba lần dấu hẹn này chưa gặp được ngươi. Có lẽ câu chưa vừa với ngày của ngươi, chứ không phải ngươi chưa đủ. Đổi chữ «khi», làm nhỏ việc «ta sẽ», dời sang ngày khác, hay khép trang này lại, ngươi chọn đường nào ta cũng chép.',
  quayLai: 'Ngươi về rồi. Sổ vẫn để đó, không ai đếm những ngày vắng. Hôm nay mở trang mới: giữ câu cũ, viết câu khác, hay chỉ ngồi nghỉ một lát, đều được cả.',
});

// Vế "khi" mơ hồ: cả vế trùng một cụm dưới đây, hoặc chứa một cụm "chứa" như một cụm từ trọn vẹn.
const KHI_MO_HO_TRON = ['ranh', 'nao ranh', 'tien', 'nao tien', 'thich', 'minh thich', 'muon', 'minh muon', 'co the', 'hom nay', 'nao do', 'can'];
const KHI_MO_HO_CHUA = ['ranh', 'co thoi gian', 'co hung', 'co dip', 'co tam trang'];

function boDau(s) {
  return s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd').replace(/Đ/g, 'D').toLowerCase();
}

function chuanHoa(s) {
  return s.normalize('NFC').replace(/\s+/g, ' ').trim();
}

function kiemThoiDiem(nowMs) {
  if (typeof nowMs !== 'number' || !Number.isFinite(nowMs) || nowMs < 0) {
    throw new TypeError('nowMs phải là số mili-giây hữu hạn, không âm.');
  }
}

function kiemKhe(ku) {
  if (!ku || typeof ku !== 'object' || ku.phienBan !== PHIEN_BAN || typeof ku.id !== 'string') {
    throw new TypeError('Không nhận ra khế ước (thiếu id hoặc sai phiên bản dữ liệu).');
  }
}

function sao(ku) {
  return JSON.parse(JSON.stringify(ku));
}

function ghiLichSu(ku, muc) {
  ku.lichSu.push(muc);
  if (ku.lichSu.length > LICH_SU_TOI_DA) ku.lichSu.splice(0, ku.lichSu.length - LICH_SU_TOI_DA);
}

function taoId(nowMs) {
  const c = globalThis.crypto;
  if (c && typeof c.randomUUID === 'function') return 'ku-' + c.randomUUID();
  return 'ku-' + nowMs.toString(36) + '-' + Math.random().toString(36).slice(2, 10);
}

// Tách câu "Khi …, ta sẽ …". Chấp nhận thêm "thì", thiếu dấu phẩy, và gõ không dấu ("ta se").
// Ném lỗi khi không đúng dạng; chỉ GỢI Ý (không chặn) khi vế "khi" mơ hồ hoặc vế "ta sẽ" ôm nhiều việc.
function phanTichCau(cau) {
  if (typeof cau !== 'string') throw new TypeError('Câu khế ước phải là chuỗi.');
  const c = chuanHoa(cau);
  if (!c) throw new Error('Câu khế ước đang trống. Hãy viết một câu dạng "Khi…, ta sẽ…".');
  if (c.length > DO_DAI_TOI_DA) throw new Error(`Câu khế ước dài quá ${DO_DAI_TOI_DA} ký tự; một câu ngắn dễ nhớ hơn.`);
  const m = /^khi\s+(.+?)(?:\s*,\s*|\s+)(?:thì\s+|thi\s+)?ta\s+(?:sẽ|se)\s+(.+)$/iu.exec(c);
  if (!m) throw new Error('Câu khế ước cần có dạng "Khi…, ta sẽ…".');
  const khi = m[1].replace(/[,;:.…\s]+$/u, '').trim();
  const taSe = m[2].replace(/[.!…\s]+$/u, '').trim();
  if (khi.length < DO_DAI_VE_TOI_THIEU) throw new Error('Vế "Khi…" còn ngắn quá; gắn nó vào một lúc hoặc một việc chắc chắn xảy ra.');
  if (taSe.length < DO_DAI_VE_TOI_THIEU) throw new Error('Vế "ta sẽ…" còn ngắn quá; ghi rõ bước đầu ngươi sẽ làm.');

  let goiYCau = null;
  const khiKhongDau = boDau(khi);
  const soViec = taSe.split(/[,;]/).filter((x) => x.trim()).length;
  const tu = ' ' + khiKhongDau.replace(/[^a-z0-9]+/g, ' ').trim() + ' ';
  if (KHI_MO_HO_TRON.includes(tu.trim()) || KHI_MO_HO_CHUA.some((p) => tu.includes(' ' + p + ' '))) {
    goiYCau = 'Chữ "khi" này dễ trôi qua. Gắn nó vào một việc chắc chắn xảy ra trong ngày (vừa ăn tối xong, vừa mở bàn…). Đây chỉ là góp ý về câu chữ, không phải đánh giá ngươi.';
  } else if (soViec >= 3) {
    goiYCau = 'Vế "ta sẽ" đang ôm nhiều việc. Một bước đầu nhỏ, làm được ngay, thường dễ giữ hơn. Đây chỉ là góp ý về câu chữ, không phải đánh giá ngươi.';
  }
  return { cau: c, khi, taSe, goiYCau };
}

/** Lập khế ước tuần. tuyChon.khoangLangGio ∈ {6, 12, 18}, mặc định 6; chỉ chọn được lúc lập. */
export function taoKheUoc(cau, nowMs, tuyChon = {}) {
  kiemThoiDiem(nowMs);
  const p = phanTichCau(cau);
  const gio = tuyChon?.khoangLangGio ?? KHOANG_LANG_GIO_MAC_DINH;
  if (!KHOANG_LANG_GIO_HOP_LE.includes(gio)) {
    throw new RangeError(`khoangLangGio phải là một trong ${KHOANG_LANG_GIO_HOP_LE.join(', ')}.`);
  }
  return {
    phienBan: PHIEN_BAN,
    id: taoId(nowMs),
    cau: p.cau,
    khi: p.khi,
    taSe: p.taSe,
    goiYCau: p.goiYCau,
    taoLuc: nowMs,
    hetTuanLuc: nowMs + TUAN_MS,
    khoangLangMs: gio * GIO,
    trangThai: 'dang-giu',          // 'dang-giu' | 'cho-bo' | 'da-bo'
    yeuCauBo: null,                 // { luc, coHieuLucLuc }
    daBoLuc: null,
    truot: { tong: 0, keTuLanDoi: 0, lanCuoi: null },
    hoatDongCuoi: nowMs,
    lichSu: [{ su: 'lap', luc: nowMs }],
  };
}

/**
 * Yêu cầu đổi. 'doi-cach' và 'doi-lich' áp dụng ngay, không giới hạn số lần, và rút mọi lời xin bỏ đang chờ.
 * 'bo-han' mở Khoảng Lắng; bấm lại khi đang chờ không đặt lại đồng hồ.
 * chiTiet (tùy chọn): { cau } câu mới; với 'doi-lich' thêm { luiNgay } 1..7 để lùi hạn tuần.
 */
export function yeuCauDoi(ku, loai, nowMs, chiTiet = {}) {
  kiemKhe(ku);
  kiemThoiDiem(nowMs);
  if (loai !== 'doi-cach' && loai !== 'doi-lich' && loai !== 'bo-han') {
    throw new RangeError("loai phải là 'doi-cach', 'doi-lich' hoặc 'bo-han'.");
  }
  if (ku.trangThai === 'da-bo') throw new Error('Khế ước này đã khép; hãy lập khế ước mới.');
  const moi = sao(ku);

  if (loai === 'bo-han') {
    if (moi.yeuCauBo) {
      return { trangThai: 'cho', coHieuLucLuc: moi.yeuCauBo.coHieuLucLuc, ku: moi, nhacLai: moi.cau };
    }
    moi.yeuCauBo = { luc: nowMs, coHieuLucLuc: nowMs + moi.khoangLangMs };
    moi.trangThai = 'cho-bo';
    moi.hoatDongCuoi = nowMs;
    ghiLichSu(moi, { su: 'xin-bo', luc: nowMs });
    return { trangThai: 'cho', coHieuLucLuc: moi.yeuCauBo.coHieuLucLuc, ku: moi, nhacLai: moi.cau };
  }

  const muc = { su: loai, luc: nowMs };
  if (chiTiet?.cau !== undefined) {
    const p = phanTichCau(chiTiet.cau);
    muc.cauCu = moi.cau;
    Object.assign(moi, { cau: p.cau, khi: p.khi, taSe: p.taSe, goiYCau: p.goiYCau });
  }
  if (loai === 'doi-lich' && chiTiet?.luiNgay !== undefined) {
    const n = chiTiet.luiNgay;
    if (!Number.isInteger(n) || n < 1 || n > LUI_NGAY_TOI_DA) throw new RangeError(`luiNgay phải là số nguyên 1..${LUI_NGAY_TOI_DA}.`);
    moi.hetTuanLuc += n * NGAY;
    muc.luiNgay = n;
  }
  if (moi.yeuCauBo) {
    moi.yeuCauBo = null;
    moi.trangThai = 'dang-giu';
    muc.rutXinBo = true;
  }
  moi.truot.keTuLanDoi = 0; // câu đã đổi: đếm lại từ đầu
  moi.hoatDongCuoi = nowMs;
  ghiLichSu(moi, muc);
  return { trangThai: 'da-ap-dung', coHieuLucLuc: nowMs, ku: moi };
}

/** Xác nhận bỏ hẳn: chỉ được sau khi Khoảng Lắng đã qua. Gọi lại khi đã bỏ thì vẫn ok (không đổi gì). */
export function xacNhanBo(ku, nowMs) {
  kiemKhe(ku);
  kiemThoiDiem(nowMs);
  const moi = sao(ku);
  if (moi.trangThai === 'da-bo') return { ok: true, lyDo: 'da-bo-truoc-do', ku: moi };
  if (!moi.yeuCauBo) return { ok: false, lyDo: 'chua-xin-bo', ku: moi };
  if (nowMs < moi.yeuCauBo.coHieuLucLuc) {
    return { ok: false, lyDo: 'dang-khoang-lang', conLaiMs: moi.yeuCauBo.coHieuLucLuc - nowMs, ku: moi };
  }
  moi.trangThai = 'da-bo';
  moi.daBoLuc = nowMs;
  moi.yeuCauBo = null;
  moi.hoatDongCuoi = nowMs;
  ghiLichSu(moi, { su: 'bo', luc: nowMs });
  return { ok: true, lyDo: 'da-bo', ku: moi };
}

/**
 * Người chơi tự ghi một lần trượt. Gợi ý: lần 1 một câu bình thường hóa; lần 2 im lặng;
 * đúng lần 3 (kể từ lần đổi gần nhất) một lời chẩn đoán kèm lối ra, nói một lần rồi thôi.
 * Vắng từ 7 ngày thì đây là trang mới: chuỗi trượt đếm lại, lời là lời đón về. Đang chờ bỏ thì im lặng.
 */
export function ghiTruot(ku, nowMs) {
  kiemKhe(ku);
  kiemThoiDiem(nowMs);
  const moi = sao(ku);
  if (moi.trangThai === 'da-bo') return { ku: moi, goiY: null };
  const vangLau = nowMs - moi.hoatDongCuoi >= VANG_LAU_MS;
  moi.truot.tong += 1;
  moi.truot.keTuLanDoi = vangLau ? 1 : moi.truot.keTuLanDoi + 1;
  moi.truot.lanCuoi = nowMs;
  moi.hoatDongCuoi = nowMs;
  ghiLichSu(moi, { su: 'truot', luc: nowMs });

  let goiY = null;
  if (moi.trangThai === 'cho-bo') goiY = null;
  else if (vangLau) goiY = LOI.quayLai;
  else if (moi.truot.keTuLanDoi === 1) goiY = LOI.truotDau;
  else if (moi.truot.keTuLanDoi === NGUONG_TRUOT_CHAN_DOAN) goiY = LOI.truotBa;
  return { ku: moi, goiY };
}

/** Xuất toàn bộ dữ liệu của khế ước dưới dạng JSON thuần (đưa lại vào các hàm trên được). */
export function xuatDuLieu(ku) {
  if (ku == null) return null;
  kiemKhe(ku);
  return sao(ku);
}

/** Xóa: làm rỗng chính đối tượng được đưa vào và trả null để nơi gọi ghi đè bản lưu. Không qua Khoảng Lắng. */
export function xoaDuLieu(ku) {
  if (ku && typeof ku === 'object' && !Object.isFrozen(ku)) {
    for (const k of Object.keys(ku)) delete ku[k];
  }
  return null;
}
