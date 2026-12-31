// Sinh trưởng của sinh linh lớn ở Thanh Trúc Lâm — nguyên mẫu độc lập.
// Mô-đun ES thuần: không DOM, không mạng, không đọc đồng hồ máy, không Math.random.
// Tên sinh linh "Trúc Thú" là tên làm việc, chưa phải canon.
//
// Quy luật (xem DESIGN.md):
//   kích thước s(t) theo hàm von Bertalanffy có dao động mùa (Somers 1988):
//     s = 1 − exp(−E),  E(τ) = E0 + K·τ + (C·K/2π)·[sin 2π(τ − ts) − sin 2π(−ts)]
//   với τ là "tuổi hiệu dụng" tính bằng năm thế giới. C ≤ 1 bảo đảm E không giảm.
//   Giai đoạn = số ngưỡng kích thước đã vượt; các ngưỡng cách nhau theo tỉ số Dyar.
//   Dữ liệu người chơi KHÔNG đi vào đường cong (nguoiChoi được nhận nhưng không đọc cho bậc).

const NAM = 360;                 // ngày thế giới trong một năm
const MUA = ['xuân', 'hạ', 'thu', 'đông']; // mỗi mùa 90 ngày, ngày 0 là đầu xuân
const K = 1.6;                   // hệ số sinh trưởng / năm
const C = 0.6;                   // biên độ mùa (0 ≤ C ≤ 1)
const TS = 0.375;                // pha mùa: lớn nhanh nhất giữa hạ, chậm nhất giữa đông
const S0 = 0.24;                 // kích thước tương đối ở ngày 0 (tiệm cận = 1)
const E0 = -Math.log(1 - S0);
const DYAR = 1.35;               // tỉ số giữa hai ngưỡng liên tiếp
const S_MOC = 0.2;               // mốc gốc của chuỗi ngưỡng Dyar
const NGUONG = [1, 2, 3, 4, 5].map((n) => S_MOC * DYAR ** n); // 0.27 … 0.897
const BAO_TRUOC = 5;             // số ngày điềm báo trước mỗi lần đổi giai đoạn
const DAU_SAU = 7;               // số ngày còn dấu tích sau lần đổi giai đoạn
const NGAY_MS = 86_400_000;      // 1 ngày thật = 1 ngày thế giới
const TRAN_VANG_NGAY = 20 * NAM; // khoảng vắng lớn hơn coi là đồng hồ đáng ngờ
const HE_SO_SU_KIEN = { 'linh-trieu': 2, 'han-han': 0.5, 'mua-lu': 1.5 };

const TEN = [
  'Ẩn Tích',   // chỉ thấy dấu chân, vết cào
  'Hiện Hình', // thấy bóng giữa trúc
  'Lâm Chủ',   // bầy Thanh Lang dạt theo nó
  'Trấn Lâm',  // tiếng nó đổi nhịp suối
  'Sơn Uy',    // lưng cao hơn ngọn trúc
  'Cổ Thú',    // gần như thôi lớn; tuổi già của rừng
];

// ---------- tiện ích thuần ----------
const soHuuHan = (x, macDinh = 0) => (typeof x === 'number' && Number.isFinite(x) ? x : macDinh);
const kep = (x, a, b) => Math.min(b, Math.max(a, x));
const ngayHopLe = (n) => Math.max(0, soHuuHan(n, 0));

function suKienHopLe(theGioi) {
  const ds = theGioi && Array.isArray(theGioi.suKien) ? theGioi.suKien : [];
  return ds
    .filter((e) => e && HE_SO_SU_KIEN[e.loai] !== undefined && Number.isFinite(e.ngay))
    .map((e) => ({
      loai: e.loai,
      ngay: Math.max(0, e.ngay),
      soNgay: kep(soHuuHan(e.soNgay, 3), 0, 30),
      heSo: HE_SO_SU_KIEN[e.loai],
    }));
}

// Tuổi hiệu dụng (ngày): mỗi sự kiện thiên địa đổi tốc độ thời gian sinh học trong khoảng của nó.
// Tốc độ luôn ≥ 0 nên tuổi hiệu dụng không bao giờ giảm.
function tuoiHieuDung(ngay, suKien) {
  let t = ngay;
  for (const e of suKien) {
    const trung = kep(ngay - e.ngay, 0, e.soNgay);
    t += (e.heSo - 1) * trung;
  }
  return Math.max(0, t);
}

function kichThuoc(ngay, suKien) {
  const tau = tuoiHieuDung(ngay, suKien) / NAM;
  const w = 2 * Math.PI;
  const E = E0 + K * tau + ((C * K) / w) * (Math.sin(w * (tau - TS)) - Math.sin(w * -TS));
  return 1 - Math.exp(-E);
}

function bacTheoKichThuoc(s) {
  let b = 0;
  while (b < NGUONG.length && s >= NGUONG[b]) b += 1;
  return b;
}

// Ngày (thế giới) sinh linh chạm ngưỡng của bậc `bac` (1…5). Chia đôi trên hàm đơn điệu.
function ngayLenBac(bac, suKien) {
  const nguong = NGUONG[bac - 1];
  if (nguong === undefined) return Infinity;
  let lo = 0;
  let hi = NAM;
  while (kichThuoc(hi, suKien) < nguong) {
    hi *= 2;
    if (hi > 1e7) return Infinity;
  }
  if (kichThuoc(0, suKien) >= nguong) return 0;
  for (let i = 0; i < 80; i += 1) {
    const mid = (lo + hi) / 2;
    if (kichThuoc(mid, suKien) >= nguong) hi = mid;
    else lo = mid;
  }
  return hi;
}

function muaCuaNgay(ngay) {
  const d = ((Math.floor(ngay) % NAM) + NAM) % NAM;
  return MUA[Math.floor(d / 90)];
}

function namCuaNgay(ngay) {
  return Math.floor(ngay / NAM) + 1;
}

function canhGioiCo(nguoiChoi) {
  const c = nguoiChoi && nguoiChoi.canhGioi;
  if (typeof c === 'number') return c >= 1;
  if (typeof c === 'string') return c === 'qi' || /luyện khí|trúc cơ/i.test(c);
  if (c && typeof c === 'object') return canhGioiCo({ canhGioi: c.id ?? c.name });
  return false;
}

const chon = (ds, hat) => ds[((Math.floor(hat) % ds.length) + ds.length) % ds.length];

// ---------- 1. giaiDoan ----------
export function giaiDoan(ngayTheGioi, theGioi, nguoiChoi) {
  void nguoiChoi; // cố ý: sức lớn của rừng không đo độ chăm chỉ của người chơi
  const ngay = ngayHopLe(ngayTheGioi);
  const bac = bacTheoKichThuoc(kichThuoc(ngay, suKienHopLe(theGioi)));
  return { bac, ten: TEN[bac] };
}

// ---------- 2. diemBao ----------
const BAO = {
  xa: [
    'Vết cào trên thân trúc già cao hơn lần trước một sải tay.',
    'Đàn chim trúc bay về phía thôn sớm hơn thường lệ.',
    'Phân thú ở lối bắc to hơn, toàn bã trúc non.',
  ],
  gan: [
    'Mấy hôm nay rừng im hẳn, không còn tiếng nó bẻ trúc ăn đêm.',
    'Bầy Thanh Lang lảng vảng sát bờ suối, như bị đuổi khỏi chỗ cũ.',
    'Nước suối Thanh Trúc đục từ thượng nguồn dù trời không mưa.',
  ],
  sat: [
    'Đêm qua nghe tiếng nứt dài như tre già tách đốt, từ phía bãi trúc.',
    'Hơi đất bốc lên ở triền bắc, ấm như hơi thở.',
  ],
  sau: [
    'Một mảng vỏ cũ to như mái nhà nằm vắt trên triền bắc.',
    'Lối thú mới rộng gấp rưỡi, trúc hai bên rạp về một phía.',
    'Bầy Thanh Lang đã tìm bãi mới, xa thôn hơn.',
  ],
};
const MUA_BAO = {
  xuân: 'Măng mọc chậm quanh hang cũ, như có ai ăn trước.',
  hạ: 'Giữa trưa hè vẫn có một vạt sương không tan ở bãi trúc.',
  thu: 'Lá trúc rụng thành vệt dài, thẳng như có vật lớn kéo qua.',
  đông: 'Sương muối đọng trên trúc, chỉ một lối là tan sạch.',
};
const SU_KIEN_BAO = {
  'linh-trieu': 'Linh khí dâng, trúc non vươn thấy rõ trong một đêm; nó cũng lớn nhanh hơn.',
  'han-han': 'Hạn kéo dài, rừng khát; nó lớn chậm lại và đi xa hơn để tìm nước.',
  'mua-lu': 'Mưa lũ cuốn bùn non về bãi trúc; mùa này nó ăn khỏe.',
};

export function diemBao(ngayTheGioi, theGioi, nguoiChoi) {
  const ngay = ngayHopLe(ngayTheGioi);
  const suKien = suKienHopLe(theGioi);
  const { bac } = giaiDoan(ngay, theGioi);
  const ra = [];
  const hat = Math.floor(ngay);

  // Trước khi đổi giai đoạn: ba mức gần dần.
  const tiep = ngayLenBac(bac + 1, suKien);
  const conLai = tiep - ngay;
  if (Number.isFinite(tiep) && conLai > 0 && conLai <= BAO_TRUOC) {
    const muc = conLai > 3 ? 'xa' : conLai > 1 ? 'gan' : 'sat';
    ra.push(chon(BAO[muc], hat + bac));
    if (muc !== 'xa') ra.push(MUA_BAO[muaCuaNgay(ngay)]);
    if (canhGioiCo(nguoiChoi)) {
      const khoang = conLai > 3 ? 'chừng bốn năm ngày nữa' : conLai > 1 ? 'chừng hai ba ngày nữa' : 'đêm nay hoặc mai';
      ra.push(`Linh giác báo: khí của nó đang dồn lại, ${khoang} sẽ đổi.`);
    }
  }

  // Sau khi đổi giai đoạn: dấu tích còn lại vài ngày cho người đến muộn.
  if (bac > 0) {
    const vua = ngayLenBac(bac, suKien);
    if (ngay - vua >= 0 && ngay - vua < DAU_SAU) ra.push(chon(BAO.sau, hat + bac));
  }

  // Sự kiện thiên địa đang diễn ra.
  for (const e of suKien) {
    if (ngay >= e.ngay && ngay < e.ngay + Math.max(1, e.soNgay)) ra.push(SU_KIEN_BAO[e.loai]);
  }
  return [...new Set(ra)];
}

// ---------- 3. keLai ----------
const TEN_BOI = {
  thon: 'người trong thôn',
  an: 'Trưởng làng An',
  lam: 'Thương nhân Lâm',
  'ta-van': 'Tạ Vân',
  dao: 'Thợ rèn Đào',
  'giu-den': 'Người giữ đèn',
};
const VIEC = {
  'danh-dau-vet': 'cắm dấu vải đồng theo vết chân nó',
  'dan-duong': 'dẫn người đi rừng tránh lối thú mới',
  'gieo-truc': 'gieo lại trúc ở vạt nó ăn trụi',
  'canh-dem': 'thức canh đêm ở cổng làng',
  'khoi-mang': 'khơi máng nước bị đất sạt lấp',
  'nhat-vo': 'nhặt mảnh vỏ cũ đem về cho thôn xem',
  'dua-tre-ve': 'đưa đứa trẻ lạc ở bìa rừng về nhà',
  'thon-ung-pho': 'chặn máng, dời đàn gà và giữ lửa qua đêm',
};
const LUONG = ['', 'một', 'hai', 'ba', 'bốn', 'năm', 'sáu', 'bảy', 'tám', 'chín', 'mười'];
const demLan = (n) => (n <= 10 ? `${LUONG[n]} lần` : `${n} lần`);

function luc(ngay) {
  const n = Math.max(0, Math.floor(ngay));
  const d = n % NAM;
  const phan = d % 90 < 30 ? 'đầu' : d % 90 < 60 ? 'giữa' : 'cuối';
  const nam = namCuaNgay(n);
  return `${phan} ${muaCuaNgay(n)} năm thứ ${nam === 1 ? 'nhất' : LUONG[nam] || nam}`;
}

function tenBoi(boi) {
  if (boi === 'nguoiChoi') return 'lữ khách';
  if (typeof boi === 'string' && TEN_BOI[boi]) return TEN_BOI[boi];
  return null;
}

const viHoa = (s) => s.charAt(0).toUpperCase() + s.slice(1);

export function keLai(lichSu) {
  if (!Array.isArray(lichSu)) return [];
  const sach = lichSu
    .map((e, i) => ({ e, i }))
    .filter(({ e }) => e && Number.isFinite(e.ngay) && typeof e.loai === 'string')
    .sort((a, b) => a.e.ngay - b.e.ngay || a.i - b.i)
    .map(({ e }) => e);

  // Gộp việc lặp cùng loại, cùng người, cùng giai đoạn của sinh linh.
  const nhom = [];
  let bacHienTai = 0;
  for (const e of sach) {
    if (e.loai === 'giai-doan') {
      bacHienTai = Number.isInteger(e.bac) ? e.bac : bacHienTai + 1;
      nhom.push({ e, so: 1 });
      continue;
    }
    const cuoi = nhom[nhom.length - 1];
    if (cuoi && cuoi.e.loai === e.loai && cuoi.e.boi === e.boi && cuoi.bac === bacHienTai) {
      cuoi.so += 1;
      continue;
    }
    nhom.push({ e, so: 1, bac: bacHienTai });
  }

  const cau = [];
  for (const { e, so } of nhom) {
    const khi = luc(e.ngay);
    if (e.loai === 'giai-doan') {
      const b = kep(Number.isInteger(e.bac) ? e.bac : 1, 1, TEN.length - 1);
      cau.push(`${viHoa(khi)}, sinh linh ở Thanh Trúc Lâm lột vỏ, thành ${TEN[b]}.`);
      continue;
    }
    if (e.loai === 'tro-ve') {
      if (e.boi !== 'nguoiChoi') continue;
      const n = Math.max(1, Math.round(soHuuHan(e.soNgay, 1)));
      cau.push(`${viHoa(khi)}, lữ khách về lại thôn sau ${n} ngày đi xa; thôn kể lại cho nghe những gì đã qua.`);
      continue;
    }
    const viec = VIEC[e.loai];
    const ai = tenBoi(e.boi);
    if (!viec || !ai) continue; // không rõ việc hoặc không rõ người: thôn không bịa
    const lan = so > 1 ? ` ${demLan(so)}` : '';
    if (e.loai === 'thon-ung-pho' && e.khiVang) {
      cau.push(`${viHoa(khi)}, lúc nó lột vỏ thì lữ khách còn đi xa; ${ai} tự ${viec}, cả thôn qua được đêm ấy.`);
    } else if (e.boi === 'nguoiChoi') {
      cau.push(`${viHoa(khi)}, lữ khách${lan ? ' đã' + lan : ''} ${viec}; thôn còn nhớ.`);
    } else {
      cau.push(`${viHoa(khi)}, ${ai}${lan ? ' đã' + lan : ''} ${viec}.`);
    }
  }
  return cau;
}

// ---------- 4. xuLyQuayLai ----------
export function xuLyQuayLai(trangThai, msThatTrongLucVang) {
  const cu = trangThai && typeof trangThai === 'object' ? trangThai : {};
  const ngayCu = ngayHopLe(cu.ngayTheGioi);
  const lichSuCu = Array.isArray(cu.lichSu) ? cu.lichSu.slice() : [];
  const suKien = suKienHopLe(cu.theGioi);

  let ms = soHuuHan(msThatTrongLucVang, NaN);
  let dongHo = 'on';
  if (!Number.isFinite(ms)) {
    ms = 0;
    dongHo = 'khong-ro';
  } else if (ms < 0) {
    ms = 0;                 // đồng hồ lùi: không bao giờ quay ngược thế giới
    dongHo = 'lui';
  } else if (ms / NGAY_MS > TRAN_VANG_NGAY) {
    ms = TRAN_VANG_NGAY * NGAY_MS;
    dongHo = 'nghi-van';
  }

  const soNgayVang = ms / NGAY_MS;
  const ngayMoi = ngayCu + soNgayVang;
  const bacCu = giaiDoan(ngayCu, cu.theGioi).bac;
  const bacMoi = giaiDoan(ngayMoi, cu.theGioi).bac;

  // Lời giải đóng: chỉ ghi các lần đổi giai đoạn đã vượt, không mô phỏng lại từng giờ.
  const moi = [];
  for (let b = bacCu + 1; b <= bacMoi; b += 1) {
    const ngay = Math.round(ngayLenBac(b, suKien) * 100) / 100;
    moi.push({ ngay, loai: 'giai-doan', boi: 'tu-nhien', bac: b });
    moi.push({ ngay, loai: 'thon-ung-pho', boi: 'thon', khiVang: true });
  }
  if (soNgayVang >= 1) moi.push({ ngay: ngayMoi, loai: 'tro-ve', boi: 'nguoiChoi', soNgay: Math.round(soNgayVang) });

  const nguoiChoiCu = cu.nguoiChoi && typeof cu.nguoiChoi === 'object' ? cu.nguoiChoi : {};
  return {
    ...cu,
    ngayTheGioi: ngayMoi,
    lichSu: lichSuCu.concat(moi),
    nguoiChoi: { ...nguoiChoiCu, ngayVangMat: Math.floor(soNgayVang) },
    tomLuocVang: {
      soNgay: Math.floor(soNgayVang),
      tuBac: bacCu,
      denBac: bacMoi,
      cauKe: keLai(moi),
      dauTich: diemBao(ngayMoi, cu.theGioi, nguoiChoiCu),
    },
    dongHo,
  };
}
