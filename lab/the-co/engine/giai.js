// Bộ giải tình thế. Hàm thuần, không DOM, không mạng, không ngẫu nhiên.
//
// Một tình thế gồm:
//   T     số bước tới lúc kết cục được định (bước là ngày, tuần hoặc tháng)
//   dk    các điều kiện: { id, ten, p, biet }
//           p     khả năng điều kiện tự ổn nếu không ai làm gì
//           biet  bước mà sự thật tự lộ ra (mặc định: tới T mới biết)
//   viec  các việc có thể làm: { id, ten, dk, loai, cong, tre, q, lan, mo, khep }
//           loai  'lam' làm cho điều kiện thành · 'do' dò xem điều kiện đã ổn chưa
//           cong  số bước phải bận tay (chỉ có một đôi tay)
//           tre   số bước chờ sau khi xong phần tay: [nhanh, thường, chậm]
//           q     khả năng thành của mỗi lần làm
//           lan   số lần được thử
//           mo, khep  bước sớm nhất và muộn nhất được khởi
//   nga   các ngả tới đích, mỗi ngả là danh sách điều kiện phải cùng đủ
//
// Giá trị = khả năng tới đích trừ một phần rất nhỏ cho công bỏ ra, để việc vô ích
// không bao giờ được chọn.

export const GIA_CONG = 0.002;
export const GIA_VIEC = 0.001;
const P_TRE = [0.25, 0.5, 0.25];
const CHUA = 0, HONG = 1, ON = 2;

export function chuanHoa(tt) {
  const T = Math.max(1, Math.round(tt.T));
  const dk = tt.dk.map((d) => ({
    id: d.id, ten: d.ten ?? d.id, p: Math.min(1, Math.max(0, d.p ?? 0)),
    biet: d.biet == null ? null : Math.max(0, Math.round(d.biet)),
  }));
  const viTri = new Map(dk.map((d, i) => [d.id, i]));
  const viec = tt.viec.map((v) => {
    if (!viTri.has(v.dk)) throw new Error(`Việc "${v.id}" trỏ tới điều kiện không có: ${v.dk}`);
    const t = Array.isArray(v.tre) ? v.tre : [v.tre ?? 0, v.tre ?? 0, v.tre ?? 0];
    const tre = t.map((x) => Math.max(0, Math.round(x))).sort((a, b) => a - b);
    return {
      id: v.id, ten: v.ten ?? v.id, dk: viTri.get(v.dk), loai: v.loai === 'do' ? 'do' : 'lam',
      cong: Math.max(0, Math.round(v.cong ?? 0)), tre, q: Math.min(1, Math.max(0, v.q ?? 1)),
      lan: Math.max(1, Math.min(3, Math.round(v.lan ?? 1))),
      mo: Math.max(0, Math.round(v.mo ?? 0)), khep: v.khep == null ? T : Math.round(v.khep),
    };
  });
  const nga = tt.nga.map((n) => n.map((id) => {
    if (!viTri.has(id)) throw new Error(`Ngả nhắc tới điều kiện không có: ${id}`);
    return viTri.get(id);
  }));
  return { T, dk, viec, nga };
}

// Trạng thái là mảng số nhỏ: [ban, dk..., (lan, tuoi+1)...]
//   ban   số bước tay còn bận · tuoi  số bước từ lúc khởi việc đang chạy, 0 là không chạy
export function trangThaiDau(m) {
  const s = [0];
  for (let i = 0; i < m.dk.length; i++) s.push(CHUA);
  for (const v of m.viec) s.push(v.lan, 0);
  return s;
}

function phanBoTre(v) {
  const map = new Map();
  v.tre.forEach((x, i) => { const f = v.cong + x; map.set(f, (map.get(f) ?? 0) + P_TRE[i]); });
  return map;
}

export function taoMoHinh(tt) {
  const m = chuanHoa(tt);
  const nD = m.dk.length;
  const oV = 1 + nD;
  // Khả năng việc xong đúng ở tuổi a, khi chưa xong trước đó.
  m.nguy = m.viec.map((v) => {
    const pb = phanBoTre(v);
    const max = Math.max(...pb.keys());
    const h = [];
    let con = 1;
    for (let a = 0; a <= max; a++) {
      const p = pb.get(a) ?? 0;
      h.push(con <= 1e-12 ? 1 : Math.min(1, p / con));
      con -= p;
    }
    return h;
  });
  m.somNhat = m.viec.map((v) => v.cong + v.tre[0]);
  const xs = (j, a) => (a < m.nguy[j].length ? m.nguy[j][a] : 1);

  // Gộp các trạng thái tương đương: bỏ những gì không còn ảnh hưởng tới đích.
  // Trả về 1 (chắc tới đích), 0 (chắc không tới) hoặc -1 (còn ngỏ). Sửa trực tiếp s.
  const nV = m.viec.length;
  const matNga = m.nga.map((n) => n.reduce((b, d) => b | 1 << d, 0));
  const vDk = m.viec.map((v) => v.dk), laDo = m.viec.map((v) => v.loai === 'do');
  function gon(t, s) {
    for (;;) {
      let doi = false, on = 0, chet = 0, can = 0;
      for (let d = 0; d < nD; d++) {
        if (s[1 + d] === ON) on |= 1 << d;
        else if (s[1 + d] === HONG && !conCuu(t, s, d)) chet |= 1 << d;
      }
      for (const b of matNga) {
        if (b & chet) continue;
        if ((b & on) === b) return 1;
        can |= b;
      }
      if (!can) return 0;
      for (let j = 0; j < nV; j++) {
        const k = oV + 2 * j, d = vDk[j];
        if (!s[k] && !s[k + 1]) continue;
        if (s[1 + d] === ON || !(can >> d & 1) || (laDo[j] && s[1 + d] !== CHUA)) { s[k] = 0; s[k + 1] = 0; doi = true; }
        else if (!s[k + 1] && !coTheKhoi(t, s, j, true)) { s[k] = 0; doi = true; }
      }
      for (let d = 0; d < nD; d++) if (!(can >> d & 1)) s[1 + d] = CHUA;
      if (!doi) return -1;
    }
  }
  function conCuu(t, s, d) {
    for (let j = 0; j < nV; j++) {
      if (vDk[j] !== d || laDo[j]) continue;
      const k = oV + 2 * j;
      if (s[k + 1] || (s[k] && coTheKhoi(t, s, j, true))) return true;
    }
    return false;
  }
  // Chờ chỉ có ích khi còn điều gì sẽ tới: việc đang chạy, tin sắp lộ, cửa sắp mở.
  function choCoIch(t, s) {
    if (s[0]) return true;
    for (let j = 0; j < nV; j++) {
      const k = oV + 2 * j;
      if (s[k + 1] || (s[k] && m.viec[j].mo > t)) return true;
    }
    for (let d = 0; d < nD; d++) if (s[1 + d] === CHUA && m.dk[d].biet > t && m.dk[d].biet < m.T) return true;
    return false;
  }
  // Khóa trạng thái: một số nguyên nếu vừa 53 bit, ngược lại là chuỗi.
  const he = [m.T + 1, 1 + Math.max(0, ...m.viec.map((v) => v.cong)), ...m.dk.map(() => 3)];
  m.viec.forEach((v, j) => he.push(v.lan + 1, m.nguy[j].length + 1));
  const vuaSo = he.reduce((a, b) => a * b, 1) < Number.MAX_SAFE_INTEGER;
  function khoa(t, s) {
    if (!vuaSo) return String.fromCharCode(t, ...s);
    let k = t;
    for (let i = 0; i < s.length; i++) k = k * he[i + 1] + s[i];
    return k;
  }
  // tuongLai = true: còn lúc nào đó khởi được, không nhất thiết ngay bây giờ
  function coTheKhoi(t, s, j, tuongLai = false) {
    const v = m.viec[j], k = oV + 2 * j;
    if (!s[k] || s[k + 1]) return false;
    const luc = tuongLai ? Math.max(t, v.mo) : t;
    if (luc < v.mo || luc > v.khep) return false;
    return luc + m.somNhat[j] <= m.T;
  }

  // Sang bước sau: mọi tin có thể tới ở t+1, kèm xác suất.
  function buoc(t, s) {
    let ds = [[1, s.slice()]];
    const t1 = t + 1;
    if (s[0]) for (const x of ds) x[1][0]--;
    for (let j = 0; j < m.viec.length; j++) {
      const v = m.viec[j], k = oV + 2 * j;
      if (!s[k + 1]) continue;
      const tuoi = s[k + 1]; // đã chạy tuoi-1 bước, sang bước này là tuoi
      const h = xs(j, tuoi);
      ds = ds.flatMap(([p, x]) => {
        const ra = [];
        if (h < 1) { const y = x.slice(); y[k + 1] = tuoi + 1; ra.push([p * (1 - h), y]); }
        if (h > 0) ra.push(...xong(p * h, x, j));
        return ra;
      });
    }
    for (let d = 0; d < nD; d++) {
      if (m.dk[d].biet !== t1 || t1 >= m.T) continue;
      ds = ds.flatMap(([p, x]) => (x[1 + d] === CHUA ? lo(p, x, d) : [[p, x]]));
    }
    return ds;
  }
  function lo(p, x, d) {
    const pd = m.dk[d].p, ra = [];
    if (pd > 0) { const y = x.slice(); y[1 + d] = ON; ra.push([p * pd, y]); }
    if (pd < 1) { const y = x.slice(); y[1 + d] = HONG; ra.push([p * (1 - pd), y]); }
    return ra;
  }
  function xong(p, x, j) {
    const v = m.viec[j], k = oV + 2 * j;
    const base = x.slice(); base[k + 1] = 0;
    if (v.loai === 'do') return base[1 + v.dk] === CHUA ? lo(p, base, v.dk) : [[p, base]];
    const ra = [];
    if (v.q > 0) { const y = base.slice(); y[1 + v.dk] = ON; ra.push([p * v.q, y]); }
    if (v.q < 1) ra.push([p * (1 - v.q), base]);
    return ra;
  }
  // Khởi việc j ngay tại t. Việc không tốn thời gian có thể xong tức thì.
  function khoi(t, s, j) {
    const v = m.viec[j], k = oV + 2 * j;
    const x = s.slice();
    x[k]--; x[k + 1] = 1; x[0] = v.cong;
    const h = xs(j, 0);
    if (h <= 0) return [[1, x]];
    const ra = h < 1 ? [[1 - h, x]] : [];
    return ra.concat(xong(h, x, j));
  }
  // Tới T: chỉ còn trông vào những điều kiện chưa rõ. Tính chính xác qua mọi tổ hợp.
  function ketCuc(s) {
    const an = [];
    for (let d = 0; d < nD; d++) if (s[1 + d] === CHUA && m.dk[d].p > 0) an.push(d);
    let tong = 0;
    for (let b = 0; b < 1 << an.length; b++) {
      let p = 1; const co = new Set();
      an.forEach((d, i) => { if (b >> i & 1) { p *= m.dk[d].p; co.add(d); } else p *= 1 - m.dk[d].p; });
      if (p > 0 && m.nga.some((n) => n.every((d) => s[1 + d] === ON || co.has(d)))) tong += p;
    }
    return tong;
  }
  const chiPhi = (j) => GIA_CONG * m.viec[j].cong + GIA_VIEC;
  return { m, oV, gon, khoa, choCoIch, coTheKhoi, buoc, khoi, ketCuc, chiPhi, dau: () => trangThaiDau(m) };
}

/**
 * Giải tối ưu. Trả về giá trị và hàm chọn việc cho mọi trạng thái.
 * `capMo` (tùy chọn) ghi đè bước sớm nhất của từng việc, dùng để đo giá của chờ.
 * Khi `tt.nhe` bật, việc không tốn tay được khởi ngay lúc khởi được mà không xét tới việc để dành:
 * làm sớm không thiệt gì ngoài GIA_VIEC, nên sai lệch tối đa chừng ấy cho mỗi lần khởi.
 */
export function giai(tt, { capMo = null, gioiHan = 3e6 } = {}) {
  const goc = capMo
    ? { ...tt, viec: tt.viec.map((v) => (v.id in capMo ? { ...v, mo: Math.max(v.mo ?? 0, capMo[v.id]) } : v)) }
    : tt;
  const h = taoMoHinh(goc);
  const nho = new Map();
  function V(t, s0) {
    const s = s0.slice();
    const g = h.gon(t, s);
    if (g >= 0) return g;
    if (t >= h.m.T) return h.ketCuc(s);
    const k = h.khoa(t, s);
    const cu = nho.get(k);
    if (cu !== undefined) return cu;
    if (nho.size > gioiHan) throw new Error('Tình thế quá lớn để giải chính xác');
    if (tt.nhe && !s[0]) for (let j = 0; j < h.m.viec.length; j++) if (h.m.viec[j].cong === 0 && h.coTheKhoi(t, s, j)) { const q = Qkhoi(t, s, j); nho.set(k, q); return q; }
    let best = cho(t, s);
    if (!s[0]) {
      for (let j = 0; j < h.m.viec.length; j++) {
        if (!h.coTheKhoi(t, s, j)) continue;
        const q = Qkhoi(t, s, j);
        if (q > best + 1e-12) best = q;
      }
    }
    nho.set(k, best);
    return best;
  }
  function cho(t, s) {
    if (!h.choCoIch(t, s)) return h.ketCuc(s);
    let r = 0; for (const [p, x] of h.buoc(t, s)) r += p * V(t + 1, x); return r; }
  function Qkhoi(t, s, j) { let r = -h.chiPhi(j); for (const [p, x] of h.khoi(t, s, j)) r += p * V(t, x); return r; }

  // Chọn việc tại một trạng thái: -1 là chờ. Hòa thì chờ.
  function chon(t, s0) {
    const s = s0.slice();
    if (h.gon(t, s) >= 0 || t >= h.m.T || s[0]) return -1;
    let best = cho(t, s), j0 = -1;
    for (let j = 0; j < h.m.viec.length; j++) {
      if (!h.coTheKhoi(t, s, j)) continue;
      const q = Qkhoi(t, s, j);
      if (q > best + 1e-9) { best = q; j0 = j; }
    }
    return j0;
  }
  return { ...h, V, cho, Qkhoi, chon, soTrangThai: () => nho.size, giaTri: V(0, h.dau()) };
}

/** Giá trị thật khi theo một cách chọn bất kỳ `chon(t, s) -> chỉ số việc hoặc -1`. */
export function danhGia(tt, chon, { tinhCong = true } = {}) {
  const h = taoMoHinh(tt);
  const nho = new Map();
  function U(t, s0) {
    const s = s0.slice();
    const g = h.gon(t, s);
    if (g >= 0) return g;
    if (t >= h.m.T) return h.ketCuc(s);
    const k = h.khoa(t, s);
    const cu = nho.get(k);
    if (cu !== undefined) return cu;
    let r = 0;
    const j = s[0] ? -1 : chon(t, s, h);
    if (j >= 0 && h.coTheKhoi(t, s, j)) {
      if (tinhCong) r -= h.chiPhi(j);
      for (const [p, x] of h.khoi(t, s, j)) r += p * U(t, x);
    } else {
      for (const [p, x] of h.buoc(t, s)) r += p * U(t + 1, x);
    }
    nho.set(k, r);
    return r;
  }
  return U(0, h.dau());
}

export const khongLam = () => -1;
