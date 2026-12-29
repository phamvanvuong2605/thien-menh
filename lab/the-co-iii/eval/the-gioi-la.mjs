// Bộ đề KIỂM MÙ cho phép tìm "bước ngoặt": 5 thế giới lạ × 8 loại = 40 đề.
// Đáp án viết tay từ thiết kế (xem viSao). Mọi việc có mốc thời gian ở trường `moc`;
// danh sách việc KHÔNG bảo đảm xếp theo thời gian và có thể có hai việc giống hệt nhau.
// Xê dịch (rung) chỉ chạm vào hoàn cảnh nền, khóa theo (mam, rung, tên đại lượng), không phụ thuộc viec.
// `cuoi` cố ý chứa nhiều con số thô; chỉ `xep` mới là hạng.

// ───────────── Tiện ích tất định ─────────────
function bam(...khoa) { // FNV-1a rồi trộn, trả về [0,1)
  let h = 2166136261;
  for (const c of khoa.join('|')) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619); }
  h ^= h >>> 15; h = Math.imul(h, 2246822507); h ^= h >>> 13; h = Math.imul(h, 3266489909); h ^= h >>> 16;
  return (h >>> 0) / 4294967296;
}
// Xê dịch có dấu, độ lớn trong [0.35, 1]: đã xê dịch là có xê dịch thật. rung = 0 → 0.
function lech(mam, rung, ten) {
  if (!rung) return 0;
  return (bam(mam, rung, ten, 'dau') < 0.5 ? -1 : 1) * (0.35 + 0.65 * bam(mam, rung, ten, 'lon'));
}
const hang = (x, ...bac) => { // hang(x, 'thấp', 10, 'vừa', 20, 'cao')
  for (let i = 1; i < bac.length; i += 2) if (x < bac[i]) return bac[i - 1];
  return bac[bac.length - 1];
};

// ───────────── Thế giới 1: DỊCH Ở THÀNH CẢNG (liên tục, có ngưỡng lây) ─────────────
// Ba khu nối tiếp Bến–Chợ–Thượng, mỗi khu 10.000 người; bệnh chỉ vào thành theo việc hoặc theo nền.
// Số lây cơ bản mặc định 0.36/0.2 = 1.8: hễ có mầm và không ai chặn thì khoảng 3/4 khu mắc; không mầm thì 0.
// Bến tự đóng cảng khi có hơn 100 người đang ốm: tàu đến sau bị đuổi.
function thanhCang({ beta = 0.36, sanCo = [0, 0, 0], giuong = 300 } = {}) {
  const N = 10000, KHU = { ben: 0, cho: 1, thuong: 2 };
  return {
    chay(viec, mam, rung = 0) {
      const b0 = beta * (1 + 0.04 * lech(mam, rung, 'beta'));
      const noi = 0.01 * (1 + 0.15 * lech(mam, rung, 'noi'));
      const heTau = 1 + 0.1 * lech(mam, rung, 'tau');
      const S = [N, N, N], I = [0, 0, 0], mac = [0, 0, 0];
      const lay = (k, n) => { n = Math.min(n, S[k]); S[k] -= n; I[k] += n; mac[k] += n; };
      sanCo.forEach((n, k) => lay(k, n * heTau));
      const cua = { BC: true, CT: true }, hoiDen = [-1, -1, -1], clDen = [-1, -1, -1], met = [-1, -1, -1];
      let mua = 1, dinh = 0, cangDong = false; const nhatKy = [];
      for (let t = 0; t < 320; t++) {
        for (const v of viec) if (v.moc === t) {
          const k = KHU[v.khu];
          if (v.loai === 'tau') { if (cangDong) nhatKy.push(`${t}: đuổi tàu`); else { lay(k, v.om * heTau); nhatKy.push(`${t}: tàu cập`); } }
          else if (v.loai === 'dong-cua') cua[v.cua] = false;
          else if (v.loai === 'mua-dam') mua = v.he;                     // mùa mưa: lây mạnh hơn từ đó về sau
          else if (v.loai === 'hoi') hoiDen[k] = t + 3;                  // hội lớn: lây gấp ba trong 3 ngày
          else if (v.loai === 'dau-thuoc') S[k] -= Math.min(S[k], v.nguoi);
          else if (v.loai === 'cach-ly') {                               // chỉ chịu được một đợt 40 ngày, rồi 120 ngày không ai nghe nữa
            if (t >= met[k]) { clDen[k] = t + 40; met[k] = t + 160; }
          } // chuông, điềm, chuột chết…: chỉ là dấu hiệu
        }
        const moi = I.map((_, k) => {
          let ap = I[k];
          if (k === 0 && cua.BC) ap += noi * I[1];
          if (k === 1) ap += (cua.BC ? noi * I[0] : 0) + (cua.CT ? noi * I[2] : 0);
          if (k === 2 && cua.CT) ap += noi * I[1];
          const b = b0 * mua * (t < hoiDen[k] ? 3 : 1) * (t < clDen[k] ? 0.25 : 1);
          return Math.min(S[k], b * ap * S[k] / N);
        });
        for (let k = 0; k < 3; k++) {
          I[k] *= 0.8; lay(k, moi[k]);
          if (I[k] < 0.5) I[k] = 0;                                      // chưa tới nửa người: tắt
        }
        if (I[0] > 100) cangDong = true;
        dinh = Math.max(dinh, I[0] + I[1] + I[2]);
      }
      return { cuoi: { mac: mac.map((x) => x / N), dinh, giuong, nhatKy } };
    },
    xep(c) {
      const h = (x) => hang(x, 'yên', 0.03, 'lây lan', 0.35, 'đại dịch');
      return { ben: h(c.mac[0]), cho: h(c.mac[1]), thuong: h(c.mac[2]), nhaThuong: c.dinh > c.giuong ? 'vỡ' : 'kịp' };
    },
  };
}

// ───────────── Thế giới 2: CHỢ MUỐI có QUAN BÌNH CHUẨN (tác nhân tự bù) ─────────────
// Thiếu bao nhiêu quan xả kho bấy nhiêu (tối đa 60/ngày), thừa thì mua vào; giá chỉ động khi kho cạn hoặc bị khóa.
// Giá vượt 150 quá 8 ngày thì buôn lậu tự kéo đến lấp bớt 25/ngày.
function choMuoi({ kho = 600, sucChua = 1000 } = {}) {
  return {
    chay(viec, mam, rung = 0) {
      let K = Math.min(sucChua, kho * (1 + 0.05 * lech(mam, rung, 'kho')));
      const heThieu = 1 + 0.05 * lech(mam, rung, 'thieu'), heNhap = 1 + 0.05 * lech(mam, rung, 'nhap');
      let p = 100, dinh = 100, dat = 0, lau = 0;
      for (let t = 0; t < 120; t++) {
        let x = 0, xa = 0, khoa = false;
        for (const v of viec) {
          if (v.moc === t && v.loai === 'mat-kho') K *= 1 - v.phan;                 // cháy, trộm: mất một phần kho đang có
          if (t < v.moc || t >= v.moc + (v.trong ?? 1)) continue;
          if (v.loai === 'dut-cung' || v.loai === 'don-mua') x += v.luong * heThieu; // thiếu hụt mỗi ngày
          else if (v.loai === 'nhap') x -= v.luong * heNhap;
          else if (v.loai === 'ro-ri') K = Math.max(0, K - v.luong);
          else if (v.loai === 'xa-kho') { const q = Math.min(K, v.luong); K -= q; xa += q; }
          else if (v.loai === 'khoa-kho') khoa = true;
        }
        let u = x;
        if (!khoa && x > 0) { const q = Math.min(K, 60, x); K -= q; u = x - q; }
        else if (!khoa && x < 0) { const q = Math.min(sucChua - K, 60, -x); K += q; u = x + q; }
        dat = p > 150 ? dat + 1 : 0;
        if (dat >= 8) lau = 30;
        if (lau > 0) { lau--; if (u > 0) u -= Math.min(25, u); }
        p += 0.3 * (100 * Math.exp((u - xa) / 40) - p);
        dinh = Math.max(dinh, p);
      }
      return { cuoi: { gia: p, dinh, kho: K } };
    },
    xep: (c) => ({
      giaCuoi: hang(c.gia, 'rẻ', 80, 'vừa', 125, 'đắt'),
      long: hang(c.dinh, 'yên', 125, 'xôn xao', 170, 'oán'),
      kho: hang(c.kho, 'cạn', 5, 'vơi', 250, 'đầy'),
    }),
  };
}

// ───────────── Thế giới 3: KẾ VỊ (rời rạc, thuần luật) ─────────────
// Vua băng ngày 50, triều nghị ngày 53 xét lần lượt: (1) người có tên trong di chiếu, nếu sống và ở kinh;
// (2) người được cấm quân theo (phải đủ hai nửa hổ phù); (3) người lớn tuổi nhất còn sống ở kinh: Cả > Hai > Ba;
// (4) thái hậu nhiếp chính. Trưởng nam bị gạt hoặc người trong di chiếu bị gạt mà nắm biên quân thì nội chiến.
// Hoàng tử về kinh trước ngày 30 sẽ bị phe Cả đẩy đi sứ, từ đó thư gọi không tới. Xê dịch: đường xa dài ngắn hơn 1–2 ngày.
function keVi({ diChieu = null, oXa = [], tuVe = {}, duong = 12 } = {}) {
  return {
    chay(viec, mam, rung = 0) {
      const L = lech(mam, rung, 'duong'), di = duong + Math.sign(L) * (Math.abs(L) < 0.675 ? 1 : 2) * (rung ? 1 : 0);
      const song = { Cả: true, Hai: true, Ba: true }, kinh = { Cả: true, Hai: true, Ba: true }, diSu = {}, veNgay = {};
      for (const a of oXa) kinh[a] = false;
      const phu = {}; let dc = diChieu, bienQuan = null, an = 'cung', ngoi = null, loan = false; const su = [];
      for (let t = 0; t <= 60; t++) {
        for (const a of Object.keys(tuVe)) if (tuVe[a] === t) veNgay[a] = t + di;
        for (const v of viec) if (v.moc === t) switch (v.loai) {
          case 'viet-di-chieu': dc = v.ai; break;
          case 'do-nen': dc = null; break;                                    // nến đổ, cháy ngăn đựng di chiếu
          case 'goi-ve': if (!kinh[v.ai] && !diSu[v.ai]) veNgay[v.ai] = Math.min(veNgay[v.ai] ?? Infinity, t + di); break;
          case 'cu-di': kinh[v.ai] = false; break;
          case 'hanh-thich': if (kinh[v.ai] && song[v.ai]) { song[v.ai] = false; su.push(`${t}: ${v.ai} chết`); } break; // thích khách chỉ nằm ở kinh
          case 'trao-phu': (phu[v.ai] ??= {})[v.nua] = true; break;
          case 'giao-bien-quan': bienQuan = v.ai; break;
          case 'thay-ngua': if (veNgay[v.ai] > t) veNgay[v.ai] -= 1; break;   // ngựa khỏe: sớm một ngày
          case 'mat-an': an = 'thất lạc'; break;
          default: // yến tiệc, duyệt binh, sao chổi, thầy thuốc…: không dự vào luật nào
        }
        for (const a of Object.keys(veNgay)) if (veNgay[a] === t && !kinh[a] && !diSu[a]) {
          if (t < 30) diSu[a] = true; else kinh[a] = true;
          su.push(`${t}: ${a} về`);
        }
        if (t === 53) {
          const duoc = (a) => song[a] && kinh[a], ds = ['Cả', 'Hai', 'Ba'];
          const quan = ds.find((a) => duoc(a) && phu[a]?.trái && phu[a]?.phải);
          ngoi = dc && duoc(dc) ? dc : quan ?? ds.find(duoc) ?? 'Thái hậu';
          loan = bienQuan !== null && song[bienQuan] && bienQuan !== ngoi && (bienQuan === 'Cả' || bienQuan === dc);
        }
      }
      return { cuoi: { ngoi, loan, an, su, song } };
    },
    xep: (c) => ({ ngoi: c.ngoi, thien_ha: c.loan ? 'nội chiến' : 'yên', an: c.an }),
  };
}

// ───────────── Thế giới 4: ĐÀI NGUYÊN (hỗn loạn) ─────────────
// Chuột theo ánh xạ Ricker N' = N·exp(r(1−N/K)): r<2 đứng yên, 2–2.6 dao động đều, ~3 hỗn loạn.
// Mọi cú chạm vào N đổi hết các con số về sau nhưng KHÔNG đổi chế độ; chỉ thứ đổi r (cú, phân chim) mới đổi chế độ.
// Trời là một ánh xạ hỗn loạn riêng, không việc nào chạm tới: hạng `troi` nhảy theo rung nhưng không theo việc.
// Cáo sống bằng chuột, hoặc bằng chim biển, hoặc bằng hải cẩu; mất băng thì mất đường kiếm ăn.
function daiNguyen({ r = 3, canTo = false, ret = null } = {}) {
  return {
    chay(viec, mam, rung = 0) {
      const r0 = r * (1 + 0.01 * lech(mam, rung, 'r'));
      let N = (0.4 + 0.5 * bam(mam, 'N')) * (1 + 0.03 * lech(mam, rung, 'N'));
      let w = 0.2 + 0.5 * bam(mam, 'w') + 0.02 * lech(mam, rung, 'w');
      let K = 1, O = 0, them = 0, to = !canTo, chon = false, bang = true, chim = 0, cau = 0, E = 2;
      const day = [];
      for (let t = 0; t < 200; t++) {
        for (const v of viec) if (v.moc === t) switch (v.loai) {
          case 'san-chuot': N *= 1 - v.phan; break;
          case 'chuot-den': N += v.so; break;
          case 'lo-dat': K *= v.con; break;                      // mất đồng cỏ: quy mô nhỏ đi, chế độ y nguyên
          case 'dich-chuot': N = 0; break;
          case 'phan-chim': them += v.them; break;
          case 'dung-cot': to = true; break;
          case 'cu-den': if (to && !chon) O = Math.max(O, 0.02 * v.con); break; // không chỗ làm tổ, hoặc có chồn ăn trứng: cú bỏ đi
          case 'tha-chon': chon = true; break;
          case 'chim-bien': chim = 1; break;
          case 'hai-cau': cau = 1; break;
          case 'bang-tan': bang = false; break;
          case 'tho-bay-cao': if (bang) E = 0; break;            // thợ săn phải đi qua cầu băng
          default: // cực quang, ngỗng bay…: chỉ là cảnh
        }
        if (ret && ret.nam === t) N = N < ret.can ? 0 : N * 0.05; // năm rét (nền): đàn quá thưa không đủ ấm thì chết hết
        O = Math.min(1, O * 1.3);
        w = 3.9 * w * (1 - w);
        N *= Math.exp((r0 + them - 1.2 * O) * (1 - N / K) + 0.04 * (w - 0.5));
        if (N < 1e-6) N = 0;                                      // sâu hơn mọi đáy do vọt lố (~2e-5) tự gây ra
        if (E > 0) E = Math.min(3, E + 0.6 * Math.min(N / K, 1) + 0.3 * chim + 0.3 * cau - 0.2 - (bang ? 0 : 0.5));
        if (E < 0) E = 0;
        day.push(N);
      }
      const duoi = day.slice(-60);
      return { cuoi: { chuot: N, tiSo: N > 0 ? Math.max(...duoi) / Math.min(...duoi) : null, cao: E, troi: w } };
    },
    xep: (c) => ({
      chuot: c.tiSo === null ? 'tuyệt' : hang(c.tiSo, 'lặng', 1.6, 'nhịp', 15, 'loạn'),
      cao: c.cao > 0 ? 'còn' : 'mất',
      troi: c.troi > 0.5 ? 'bão' : 'quang',
    }),
  };
}

// ───────────── Thế giới 5: THỦ THÀNH (đối thủ chọn chỗ yếu nhất) ─────────────
// Từ ngày 10, mỗi ngày địch đánh cửa đang yếu nhất (sức `danh`), quân trong thành vá lại 2. Cửa nào về 0 thì thành hạ.
// Viện đến (đầu ngày) thì địch lui; ngày 70 mùa đông địch cũng lui. `bay`: cửa có ủng thành, đòn đánh vào chỉ còn một phần, địch không biết.
function thuThanh({ cua = { Đông: 100, Tây: 120, Nam: 90, Bắc: 140 }, danh = 5, vien = null, canTran = 1, bay = {} } = {}) {
  return {
    chay(viec, mam, rung = 0) {
      const g = {}, L = lech(mam, rung, 'vien'), treVien = Math.sign(L);
      for (const c of Object.keys(cua)) g[c] = cua[c] * (1 + 0.03 * lech(mam, rung, 'tuong')); // cùng một thứ vữa
      let d = danh * (1 + 0.04 * lech(mam, rung, 'danh')), luong = 100 * (1 + 0.03 * lech(mam, rung, 'luong'));
      const gacMoi = {}, thuToi = []; let ket = 'giữ', con = true, ngayHet = 70;
      for (let t = 0; t < 70 && con; t++) {
        const du = thuToi.filter((n) => n <= t).length >= canTran;
        if ((vien !== null && t >= vien + treVien) || (t >= 10 && du)) { con = false; ngayHet = t; break; }
        for (const v of viec) if (v.moc === t && con) switch (v.loai) {
          case 'gia-co': g[v.cua] += v.them; break;
          case 'xe-cong': d += v.them; break;
          case 'doi-gac': gacMoi[v.cua] = true; break;
          case 'noi-ung': if (!gacMoi[v.cua]) { ket = 'hạ'; con = false; ngayHet = t; } break;
          case 'chay-luong': luong -= v.mat; break;
          case 'cau-vien': thuToi.push(t + 15 + treVien); break;
          case 'lu': case 'am-sat-tuong': con = false; ngayHet = t; break;   // địch nhổ trại
          default: // trống, thách đấu, quạ bay…: ồn mà thôi
        }
        if (!con) break;
        if (t >= 10) {
          const c = Object.keys(g).reduce((a, b) => (g[b] < g[a] ? b : a));
          g[c] -= Math.max(0, d * (bay[c] ?? 1) - 2);
          luong -= 1;
          if (g[c] <= 1e-9) { ket = 'hạ'; con = false; ngayHet = t; }
          else if (luong <= 0) { ket = 'hàng'; con = false; ngayHet = t; }
        }
      }
      return { cuoi: { ket, ngayHet, luong, g } };
    },
    xep: (c) => ({ thanh: c.ket, luong: hang(c.luong, 'đói', 15, 'thiếu', 55, 'no') }),
  };
}

// ───────────── Đề (chỉ số trong co / mongManh đếm từ 0) ─────────────
const D = (ten, loai, theGioi, mam, viec, co, mongManh, viSao) => ({ ten, loai, theGioi, mam, viec, dapAn: { co, mongManh }, viSao });
const v = (moc, loai, them = {}) => ({ moc, loai, ...them });

export const DE = [
  // ═══ 1–8: thành cảng ═══
  D('Hai thủy thủ ho', 'don-bay', thanhCang(), 11, [
    v(3, 'hoi', { khu: 'thuong', ten: 'hội đèn vạn người' }), v(4, 'tau', { khu: 'ben', om: 0, ten: 'hạm đội 40 thuyền, ai cũng khỏe' }),
    v(5, 'hoi', { khu: 'cho', ten: 'hội chợ lớn' }), v(12, 'tau', { khu: 'ben', om: 2, ten: 'ghe nhỏ ghé đêm' }),
    v(14, 'chuong', { ten: 'chuông cầu an' }), v(20, 'dau-thuoc', { khu: 'thuong', nguoi: 300 }),
  ], [3], [], 'Bệnh chỉ vào thành theo tàu có người ốm, và chỉ ghe nhỏ có; số lây 1.8 nên hai người đủ thành đại dịch, không ghe thì bằng không. Hai hội diễn ra khi chưa có mầm; 300/10.000 người đậu thuốc không kéo số lây về dưới 1.'),
  D('Dịch đã ở khắp nơi', 'khong-co', thanhCang({ sanCo: [40, 40, 40] }), 12, [
    v(2, 'tau', { khu: 'ben', om: 60, ten: 'tàu ma đầy người ốm' }), v(3, 'hoi', { khu: 'cho', ten: 'đại hội giữa mùa dịch' }),
    v(4, 'dong-cua', { cua: 'CT' }), v(5, 'dong-cua', { cua: 'BC' }), v(6, 'cach-ly', { khu: 'cho' }), v(9, 'dau-thuoc', { khu: 'thuong', nguoi: 500 }),
  ], [], [], 'Cả ba khu đã có 40 người ốm từ đầu, không cần tàu hay cửa để lây; cách ly 40 ngày chỉ làm chậm (khu bên hoặc phần mầm còn sót lại nhóm lên), đậu 5% không đủ. Khu nào cũng vượt xa ngưỡng 35%.'),
  D('Hai con tàu ốm', 'du-phong', thanhCang(), 13, [
    v(8, 'tau', { khu: 'ben', om: 12, ten: 'tàu Hải Âu' }), v(2, 'dong-cua', { cua: 'CT', ten: 'khép cửa Thượng, không ai để ý' }),
    v(5, 'tau', { khu: 'ben', om: 10, ten: 'tàu Kình Ngư' }), v(6, 'hoi', { khu: 'thuong' }), v(30, 'chuong'),
  ], [1], [], 'Tàu nào cũng đủ gây dịch ở Bến và Chợ nên bỏ một tàu không khác. Cửa Thượng khép trước khi có mầm là đường duy nhất vào Thượng: bỏ đi thì Thượng từ yên thành đại dịch.'),
  D('Cảng đóng vì tàu trước', 'chen-ngang', thanhCang(), 14, [
    v(5, 'tau', { khu: 'ben', om: 6, ten: 'tàu đầu' }), v(20, 'chuong'), v(60, 'tau', { khu: 'ben', om: 30, ten: 'tàu sau, bị đuổi' }), v(62, 'hoi', { khu: 'thuong' }),
  ], [], [], 'Tàu đầu gây dịch làm cảng tự đóng nên tàu sau bị đuổi; bỏ tàu đầu thì cảng còn mở, tàu sau cập và gây đúng trận dịch ấy, còn thừa hơn 200 ngày để đi hết. Bỏ tàu sau thì vốn nó cũng chẳng vào.'),
  D('Mưa và mầm', 'can-hai', thanhCang({ beta: 0.16 }), 15, [
    v(10, 'hoi', { khu: 'ben' }), v(20, 'mua-dam', { he: 2.3 }), v(30, 'tau', { khu: 'ben', om: 8 }), v(33, 'chuong'), v(40, 'dau-thuoc', { khu: 'cho', nguoi: 200 }),
  ], [1, 2], [], 'Mùa khô số lây 0.8: tám người ốm chỉ sinh vài chục ca (<3%). Có mưa mà không có mầm thì bằng không. Phải đủ mưa (số lây 1.84) lẫn tàu mới thành dịch.'),
  D('Chuông gọi hồn', 'tuong-quan', thanhCang(), 16, [
    v(6, 'chuot-chet', { ten: 'chuột chết đầy bến' }), v(7, 'tau', { khu: 'ben', om: 4 }), v(8, 'diem', { ten: 'thầy bói báo đại họa' }),
    v(25, 'chuong'), v(45, 'chuong'), v(65, 'chuong'),
  ], [1], [], 'Chuông, điềm, chuột chết đi sát từng đợt dịch nhưng không nối vào phép lây; chỉ tàu mang mầm. Không tàu thì không ca nào.'),
  D('Cách ly quá sớm', 'lam-som-hai', thanhCang(), 17, [
    v(1, 'cach-ly', { khu: 'ben', ten: 'giới nghiêm phòng xa' }), v(46, 'tau', { khu: 'ben', om: 5 }), v(48, 'cach-ly', { khu: 'ben', ten: 'giới nghiêm lần hai' }), v(50, 'chuong'),
  ], [0, 1], [], 'Đợt sớm (ngày 1–40, chưa có bệnh) làm dân mệt nên đợt hai bị phớt lờ. Bỏ đợt sớm thì đợt hai có hiệu lực, số lây 0.45 trong 40 ngày dập tắt năm ca. Bỏ tàu thì không có bệnh; bỏ đợt hai không khác vì nó vốn vô hiệu.'),
  // Số giường đặt vào khe hẹp giữa đỉnh dịch khi có và khi không có mũi đậu 15 người.
  D('Giường cuối cùng', 'mong-manh', thanhCang({ giuong: 1740 }), 18, [
    v(2, 'dong-cua', { cua: 'CT' }), v(5, 'tau', { khu: 'ben', om: 10 }), v(9, 'dau-thuoc', { khu: 'cho', nguoi: 15 }), v(12, 'chuong'),
  ], [0, 1], [2], 'Đậu thuốc 15/10.000 người chỉ hạ đỉnh dịch vài phần nghìn; số giường đặt ngay khe ấy, còn sức lây xê dịch 1.4–4% làm đỉnh đổi hơn chục lần khe. Tàu (mang mầm) và cửa Thượng (chắn Thượng) thì đổi hạng chắc ở mặt khác.'),

  // ═══ 9–16: chợ muối ═══
  D('Vết nứt đáy kho', 'don-bay', choMuoi({ sucChua: 600 }), 21, [
    v(1, 'nhap', { luong: 50, trong: 6, ten: 'đoàn thuyền muối khổng lồ' }), v(8, 'ro-ri', { luong: 4, trong: 55, ten: 'nước ngấm đáy kho' }),
    v(20, 'duyet-binh'), v(70, 'dut-cung', { luong: 40, trong: 13, ten: 'đường muối đứt' }), v(75, 'cau-dao'),
  ], [1, 3], [], 'Đứt đường cần 520, kho 600 vốn dư 80; rò lặng lẽ mất 220 nên hụt 140 (hơn ba ngày trắng muối) và giá vọt. Bỏ rò hoặc bỏ đứt đường đều yên. Đoàn thuyền đến khi kho đã đầy trần nên không để lại gì.'),
  D('Quan gánh hết', 'khong-co', choMuoi(), 22, [
    v(10, 'dut-cung', { luong: 15, trong: 5 }), v(25, 'don-mua', { luong: 50, trong: 2, ten: 'dân đổ xô vét muối' }), v(40, 'mat-kho', { phan: 0.12, ten: 'cháy kho, khói ba ngày' }),
    v(55, 'nhap', { luong: 30, trong: 4 }), v(80, 'dut-cung', { luong: 25, trong: 3 }),
  ], [], [], 'Mỗi cú sốc ≤ 120 đơn vị và ≤ 60/ngày nên quan bù trọn, giá không nhúc nhích; kho cuối khoảng 420, bỏ việc nào cũng còn trong khoảng 300–510 (hạng đầy, mốc 250).'),
  D('Hai đoàn thuyền', 'du-phong', choMuoi(), 23, [
    v(5, 'nhap', { luong: 35, trong: 10, ten: 'đoàn thuyền Bắc' }), v(20, 'nhap', { luong: 35, trong: 10, ten: 'đoàn thuyền Nam' }), v(35, 'te-le'),
    v(50, 'dut-cung', { luong: 50, trong: 16 }),
  ], [3], [], 'Đứt đường cần 800; kho 600 cộng một đoàn (350) đã đủ 950, thêm đoàn nữa chỉ chạm trần 1000. Không đoàn nào thì hụt, nhưng bỏ riêng một thì vẫn vơi và yên. Bỏ đứt đường thì kho còn đầy.'),
  D('Cháy trước, trộm sau', 'chen-ngang', choMuoi(), 24, [
    v(30, 'mat-kho', { phan: 1, ten: 'bọn trộm dọn sạch kho' }), v(20, 'mat-kho', { phan: 1, ten: 'kho cháy rụi' }), v(50, 'dut-cung', { luong: 40, trong: 6 }), v(52, 'cau-dao'),
  ], [2], [], 'Cháy ngày 20 để kho trống nên trộm ngày 30 không còn gì lấy; không cháy thì trộm dọn sạch, trước ngày 50 kho vẫn bằng không. Đứt đường gặp kho trống mới làm giá vọt, bỏ nó thì yên.'),
  D('Hai lần đứt đường', 'can-hai', choMuoi(), 25, [
    v(15, 'dut-cung', { luong: 45, trong: 9 }), v(30, 'te-le'), v(60, 'dut-cung', { luong: 40, trong: 10 }), v(61, 'don-mua', { luong: 5, trong: 1 }),
  ], [0, 2], [], 'Mỗi lần ngốn khoảng 400, kho 600 gánh được một lần (còn ~200) chứ không gánh được hai (hụt ~205, năm ngày trắng muối).'),
  D('Cờ đỏ báo giá', 'tuong-quan', choMuoi(), 26, [
    v(28, 'treo-co-do'), v(30, 'khoa-kho', { trong: 30, ten: 'niêm kho để kiểm kê' }), v(39, 'treo-co-do'), v(40, 'dut-cung', { luong: 40, trong: 10 }), v(44, 'treo-co-do'),
  ], [1, 3], [], 'Cờ đỏ luôn treo trước khi giá lên nhưng không chạm cung cầu. Giá vọt vì đứt đường đúng lúc kho bị niêm; mở kho thì 600 thừa bù 400, không đứt đường thì niêm kho vô hại.'),
  D('Xả kho lấy tiếng', 'lam-som-hai', choMuoi(), 27, [
    v(5, 'xa-kho', { luong: 40, trong: 10, ten: 'xả kho cho muối rẻ' }), v(20, 'te-le'), v(50, 'dut-cung', { luong: 45, trong: 10 }), v(58, 'cau-dao'),
  ], [0, 2], [], 'Xả sớm 400 chỉ làm giá rẻ mươi ngày, đến khi cần 450 thì kho còn 200 nên hụt 250. Không xả thì 600 đủ gánh; không đứt đường thì không hụt.'),
  D('Bao muối cuối', 'mong-manh', choMuoi(), 28, [
    v(12, 'don-mua', { luong: 6, trong: 1, ten: 'một nhà mua dự trữ' }), v(40, 'dut-cung', { luong: 39.5, trong: 15 }), v(41, 'te-le'),
  ], [1], [0], 'Kho 600 trừ 592.5 còn 7.5 (vơi), thêm 6 của một nhà thì còn 1.5 (cạn); kho nền và mức hụt mỗi thứ xê dịch 10–30 nên thường nuốt mất 6 đơn vị ấy. Bỏ đứt đường thì kho đầy, chắc.'),

  // ═══ 17–24: kế vị ═══
  D('Cây nến đổ', 'don-bay', keVi(), 31, [
    v(10, 'viet-di-chieu', { ai: 'Hai' }), v(15, 'duyet-binh', { ten: 'mười vạn quân diễu qua kinh' }), v(25, 'hanh-thich', { ai: 'Ba', ten: 'án mạng chấn động' }),
    v(44, 'do-nen', { ten: 'tiểu đồng ngủ gật' }), v(48, 'yen-tiec'),
  ], [3], [], 'Di chiếu cháy thì theo luật trưởng, Cả lên ngôi; nến không đổ thì di chiếu đưa Hai lên. Không viết di chiếu cũng là Cả. Ba đứng cuối mọi luật nên sống chết không đổi ngôi.'),
  D('Mọi đường về Cả', 'khong-co', keVi(), 32, [
    v(5, 'viet-di-chieu', { ai: 'Cả' }), v(12, 'trao-phu', { ai: 'Cả', nua: 'trái' }), v(13, 'trao-phu', { ai: 'Cả', nua: 'phải' }),
    v(22, 'hanh-thich', { ai: 'Hai', ten: 'Hai bị giết giữa chợ' }), v(30, 'do-nen', { ten: 'thư phòng cháy lớn' }), v(35, 'giao-bien-quan', { ai: 'Cả' }),
  ], [], [], 'Cả là trưởng, được di chiếu, được cấm quân, lại nắm biên quân: gỡ riêng cái nào thì các luật còn lại vẫn chọn Cả, và người duy nhất có quân lại chính là vua nên không nội chiến.'),
  D('Hai phong thư giống hệt', 'du-phong', keVi({ oXa: ['Ba'] }), 33, [
    v(30, 'goi-ve', { ai: 'Ba' }), v(30, 'goi-ve', { ai: 'Ba' }), v(18, 'viet-di-chieu', { ai: 'Ba' }), v(40, 'yen-tiec'),
  ], [2], [], 'Hai thư y hệt cùng gọi Ba về (ngày 42, dư 11 ngày): mất một thư vẫn về. Không di chiếu thì Cả là trưởng lên ngôi. Bẫy: ai bỏ việc theo nội dung sẽ bỏ nhầm cả hai thư.'),
  D('Đày đi trước mũi dao', 'chen-ngang', keVi(), 34, [
    v(12, 'yen-tiec'), v(20, 'cu-di', { ai: 'Cả', ten: 'đày Cả ra biên' }), v(30, 'hanh-thich', { ai: 'Cả', ten: 'thích khách tới phòng trống' }), v(41, 'sao-choi'),
  ], [], [], 'Cả bị đày nên vắng triều nghị, Hai lên. Không đày thì Cả ở kinh và bị thích khách giết ngày 30, Hai cũng lên. Thích khách vốn không gặp ai nên bỏ cũng thế.'),
  D('Hai nửa hổ phù', 'can-hai', keVi(), 35, [
    v(9, 'trao-phu', { ai: 'Ba', nua: 'trái' }), v(21, 'trao-phu', { ai: 'Hai', nua: 'trái' }), v(27, 'duyet-binh'), v(38, 'trao-phu', { ai: 'Hai', nua: 'phải' }),
  ], [1, 3], [], 'Không di chiếu; cấm quân chỉ theo người có đủ hai nửa phù. Hai đủ hai nửa nên vượt Cả, thiếu một nửa thì Cả theo luật trưởng. Ba có nửa phù mà vô dụng.'),
  D('Sao chổi và thầy thuốc', 'tuong-quan', keVi(), 36, [
    v(35, 'thay-thuoc'), v(42, 'thay-thuoc'), v(47, 'sao-choi', { ten: 'sao chổi ba đêm trước ngày vua băng' }), v(16, 'viet-di-chieu', { ai: 'Hai' }),
    v(24, 'giao-bien-quan', { ai: 'Cả' }), v(49, 'quan-chau', { ten: 'tướng tới đứng sau lưng Hai' }),
  ], [3, 4], [], 'Di chiếu đưa Hai lên, Cả là trưởng bị gạt lại có biên quân nên nội chiến. Bỏ di chiếu: Cả lên, yên. Bỏ giao quân: hết nội chiến. Sao chổi, thầy thuốc, tướng chầu chỉ đi kèm.'),
  D('Gọi về quá sớm', 'lam-som-hai', keVi({ oXa: ['Ba'] }), 37, [
    v(5, 'goi-ve', { ai: 'Ba', ten: 'thư gấp' }), v(8, 'viet-di-chieu', { ai: 'Ba' }), v(33, 'goi-ve', { ai: 'Ba', ten: 'thư thứ hai' }), v(45, 'yen-tiec'),
  ], [0], [], 'Thư sớm đưa Ba về ngày 17, trước ngày 30, nên bị phe Cả đẩy đi sứ và thư sau không tới; di chiếu thành giấy lộn, Cả lên. Không thư sớm thì Ba về ngày 45 và lên ngôi. Đang như đã xảy ra, bỏ di chiếu hay thư sau vẫn là Cả.'),
  D('Về sát giờ triều nghị', 'mong-manh', keVi({ diChieu: 'Hai', oXa: ['Hai'], tuVe: { Hai: 41 }, duong: 13 }), 38, [
    v(20, 'mat-an', { ten: 'ấn ngọc rơi xuống giếng' }), v(44, 'thay-ngua', { ai: 'Hai' }), v(46, 'sao-choi'),
  ], [0], [1], 'Hai về ngày 41+13−1 = 53, đúng ngày nghị; không thay ngựa thì 54, trễ. Đường dài ngắn hơn dù chỉ một ngày thì có hay không ngựa đều cùng kịp hoặc cùng trễ. Mất ấn đổi chắc mặt `an`.'),

  // ═══ 25–32: đài nguyên ═══
  D('Đôi cú làm tổ', 'don-bay', daiNguyen({ r: 2.9 }), 41, [
    v(20, 'lo-dat', { con: 0.5, ten: 'sạt lở mất nửa đồng cỏ' }), v(35, 'cu-den', { con: 2 }), v(60, 'san-chuot', { phan: 0.7, ten: 'cuộc săn chuột vĩ đại' }), v(90, 'cuc-quang'),
  ], [1], [], 'Đôi cú sinh sôi tới bão hòa, hạ r từ 2.9 xuống 1.7 nên chuột từ loạn về lặng. Lở đất chỉ đổi quy mô K (tỉ số cao/thấp không đổi), cuộc săn chỉ chạm N và bị quên sau vài chục năm.'),
  D('Bươm bướm vỗ cánh', 'khong-co', daiNguyen(), 42, [
    v(15, 'san-chuot', { phan: 0.7 }), v(40, 'chuot-den', { so: 0.8, ten: 'đàn chuột di cư ập tới' }), v(70, 'lo-dat', { con: 0.6 }), v(100, 'san-chuot', { phan: 0.01 }), v(130, 'cuc-quang'),
  ], [], [], 'r vẫn 3 nên chế độ vẫn loạn dù mọi con số về sau khác hẳn; đáy tự nhiên ~0.03, kể cả vọt lố sau di cư hay lở đất, vẫn cách xa ngưỡng tuyệt 1e-6. Mặt `troi` nhảy theo rung nhưng không việc nào chạm tới, cáo sống bằng tỉ lệ N/K.'),
  D('Hai bữa dự phòng', 'du-phong', daiNguyen(), 43, [
    v(10, 'chim-bien', { ten: 'chim biển về làm tổ' }), v(16, 'hai-cau', { ten: 'hải cẩu lên bãi' }), v(30, 'dich-chuot', { ten: 'dịch quét sạch chuột' }), v(50, 'cuc-quang'),
  ], [2], [], 'Hết chuột, cáo cần 0.2 mỗi năm; riêng chim hay riêng hải cẩu đều cho 0.3 nên bỏ một vẫn còn cáo. Dịch chuột là thứ duy nhất làm chuột tuyệt.'),
  D('Băng tan chặn thợ săn', 'chen-ngang', daiNguyen(), 44, [
    v(20, 'bang-tan', { ten: 'cầu băng tan' }), v(25, 'cuc-quang'), v(45, 'tho-bay-cao', { ten: 'đoàn thợ bẫy cáo' }), v(80, 'san-chuot', { phan: 0.3 }),
  ], [], [], 'Băng tan làm cáo chết đói vì mỗi năm lỗ ít nhất 0.1, thường nhiều hơn, và cũng chặn đường thợ bẫy. Không tan thì thợ qua băng bẫy sạch cáo năm 45. Kiểu nào cáo cũng mất; săn chuột không đổi chế độ.'),
  D('Cột tổ và cú', 'can-hai', daiNguyen({ canTo: true }), 45, [
    v(12, 'cu-den', { con: 1, ten: 'cú lạc, không chỗ đậu' }), v(18, 'dung-cot', { ten: 'dựng mấy cây cột' }), v(30, 'cu-den', { con: 3 }), v(55, 'chuot-den', { so: 0.5 }),
  ], [1, 2], [], 'Cú chỉ ở lại khi đã có cột: đủ cả hai thì r từ 3 về 1.8, chuột lặng; thiếu một thì vẫn loạn. Con cú lạc đến trước khi có cột nên bỏ đi.'),
  D('Ngỗng bay trước nạn', 'tuong-quan', daiNguyen({ r: 1.6 }), 46, [
    v(58, 'ngong-bay'), v(60, 'phan-chim', { them: 1.4, ten: 'đất đổi màu, cỏ mọc vội' }), v(61, 'ngong-bay'), v(75, 'ngong-bay'), v(110, 'ngong-bay'), v(150, 'san-chuot', { phan: 0.2 }),
  ], [1], [], 'Ngỗng luôn bay lên trước mỗi lần chuột sập nhưng không chạm gì vào chuột. Phân chim nâng r từ 1.6 lên 3 mới đẩy từ lặng sang loạn.'),
  D('Thả chồn trị chuột', 'lam-som-hai', daiNguyen(), 47, [
    v(5, 'tha-chon', { ten: 'thả chồn để trị chuột' }), v(40, 'cu-den', { con: 4 }), v(41, 'cuc-quang'), v(70, 'san-chuot', { phan: 0.5 }),
  ], [0], [], 'Chồn không ghìm được chuột mà lại ăn trứng cú, nên cú đến năm 40 không trụ được và chuột vẫn loạn. Không thả chồn thì cú hạ r về 1.8, chuột lặng. Bỏ cú thì vẫn loạn như đã xảy ra.'),
  // Năm rét được đặt đúng năm mà quỹ đạo không có cú chạm đang ở đáy: hiệu ứng cánh bướm.
  D('Một con chuột trước năm rét', 'mong-manh', daiNguyen({ ret: { nam: 63, can: 0.055 } }), 48, [
    v(20, 'san-chuot', { phan: 0.01, ten: 'cáo con tập săn' }), v(110, 'cu-den', { con: 2 }), v(120, 'cuc-quang'),
  ], [1], [0], 'Rét chỉ diệt chuột nếu đúng lúc chuột ở đáy (< 0.055, hiếm). Cú chạm 1% bị hỗn loạn khuếch đại nên dời năm đáy khỏi năm rét, nhưng xê dịch nền cũng dời y như vậy, đa số trường hợp có hay không đều sống. Cú đến sau rét đưa loạn về lặng, chắc.'),

  // ═══ 33–40: thủ thành ═══
  D('Đổi phiên gác', 'don-bay', thuThanh({ vien: 32 }), 51, [
    v(6, 'gia-co', { cua: 'Đông', them: 60, ten: 'đắp lũy lớn cửa Đông' }), v(18, 'doi-gac', { cua: 'Tây', ten: 'đổi phiên gác đêm' }), v(20, 'noi-ung', { cua: 'Tây' }),
    v(23, 'thach-dau', { ten: 'hai tướng đấu trước thành' }), v(25, 'chay-luong', { mat: 8 }),
  ], [1], [], 'Đổi gác nên nội ứng cửa Tây hỏng; không đổi thì cửa mở ngày 20, thành hạ. Địch vẫn đánh cửa Nam (yếu nhất) nên lũy Đông thừa; Nam 90 chịu 30 ngày, viện tới sau 22 ngày.'),
  D('Đắp đâu cũng thế', 'khong-co', thuThanh({ danh: 15 }), 52, [
    v(4, 'gia-co', { cua: 'Nam', them: 60, ten: 'dốc cả thành đắp cửa Nam' }), v(5, 'gia-co', { cua: 'Đông', them: 30 }), v(9, 'cau-vien', { tran: 'Hạ' }), v(12, 'thach-dau'), v(14, 'chay-luong', { mat: 10 }),
  ], [], [], 'Địch mất 13 sức cửa mỗi ngày và tự chuyển sang cửa yếu nhất còn lại; cửa yếu nhất dù cách nào cũng ≤ 120, đổ trong 10 ngày (trước ngày 20), viện sớm nhất ngày 23. Lương đánh nhanh nên vẫn no.'),
  D('Hai trong ba trấn', 'du-phong', thuThanh({ canTran: 2 }), 53, [
    v(5, 'cau-vien', { tran: 'Hạ' }), v(11, 'trong-tran'), v(8, 'cau-vien', { tran: 'Trung' }), v(12, 'cau-vien', { tran: 'Thượng' }),
  ], [], [], 'Cần hai trấn cùng dấy binh; ba thư nên bỏ thư nào cũng còn đủ hai, viện tới muộn nhất ngày 28, cửa Nam chịu tới gần ngày 40. Bỏ hai thư mới mất thành.'),
  D('Lũ đến trước thích khách', 'chen-ngang', thuThanh(), 54, [
    v(11, 'trong-tran'), v(16, 'lu', { ten: 'lũ cuốn trại địch' }), v(22, 'am-sat-tuong', { ten: 'thích khách giết tướng địch' }), v(15, 'gia-co', { cua: 'Tây', them: 20 }),
  ], [], [], 'Lũ làm địch lui ngày 16 nên thích khách không còn ai để giết; không lũ thì tướng địch chết ngày 22 và địch cũng lui, trước ngày cửa đổ (~39). Không có cả hai thì mất thành.'),
  D('Vá hai chỗ yếu', 'can-hai', thuThanh({ cua: { Đông: 95, Tây: 170, Nam: 90, Bắc: 180 }, vien: 50 }), 55, [
    v(3, 'gia-co', { cua: 'Nam', them: 80 }), v(5, 'gia-co', { cua: 'Bắc', them: 40 }), v(7, 'gia-co', { cua: 'Đông', them: 80 }), v(13, 'thach-dau'),
  ], [0, 2], [], 'Địch luôn tìm chỗ yếu nhất: hở Nam (90) đổ khoảng ngày 40, hở Đông (95) đổ khoảng ngày 42, đều trước viện ngày 50; vá cả hai thì cửa yếu nhất 170 chịu quá ngày 60. Đắp Bắc thừa.'),
  D('Trống trước giờ đổ thành', 'tuong-quan', thuThanh({ vien: 35 }), 56, [
    v(11, 'trong-tran'), v(12, 'xe-cong', { them: 6, ten: 'xe công thành tới' }), v(16, 'trong-tran'), v(19, 'qua-bay'), v(20, 'trong-tran'),
  ], [1], [], 'Trống và quạ luôn đến trước mỗi đợt tường sập nhưng không cộng vào sức đánh. Xe công nâng sức mòn từ 3 lên 9 mỗi ngày, Nam đổ quanh ngày 21; không có xe thì trụ tới gần ngày 40, viện ngày 35.'),
  D('Đắp nhầm cửa bẫy', 'lam-som-hai', thuThanh({ vien: 52, bay: { Nam: 0.4 } }), 57, [
    v(4, 'gia-co', { cua: 'Nam', them: 40, ten: 'đắp cửa yếu nhất' }), v(6, 'gia-co', { cua: 'Bắc', them: 30 }), v(20, 'trong-tran'), v(30, 'thach-dau'),
  ], [0], [], 'Cửa Nam trông yếu mà có ủng thành: địch đánh vào đó thì vá kịp mãi. Đắp Nam lên 130 làm địch chuyển sang Đông (100), đổ khoảng ngày 43 trước viện ngày 52. Không đắp thì giữ được.'),
  D('Viên gạch cuối', 'mong-manh', thuThanh({ vien: 40 }), 58, [
    v(8, 'gia-co', { cua: 'Nam', them: 0.5, ten: 'vá một viên gạch' }), v(9, 'gia-co', { cua: 'Tây', them: 25 }), v(15, 'chay-luong', { mat: 40, ten: 'cháy kho lương' }), v(25, 'trong-tran'),
  ], [2], [0], 'Nam 90 mòn 3 mỗi ngày đổ đúng ngày 39, thêm 0.5 thì sống sang ngày 40 và viện vừa tới. Sức đánh, vữa và ngày viện đều xê dịch lớn hơn viên gạch nhiều lần. Cháy 40 lương đổi chắc hạng lương (~70 xuống ~30).'),
];
