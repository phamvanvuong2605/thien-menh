// Chấm phép thử người thật.   node cham.mjs <tệp chứa các dòng TCN1 và TCN2 người tham gia gửi về>
// Ngưỡng nằm trong design/research/the-co/06_PHEP_THU_NGUOI_THAT.md, khóa trước khi có người đầu tiên.
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
export const NGUONG = { du: 32, dung: 4, tiep: 12, lo: 4 }, O = ['doi', 'cua', 'san', 'lan', 'chac'];
const Z = 1.96;
/** Khoảng tin cậy 95% của một tỉ lệ (Wilson). */
export function tiLe(x, n) { if (!n) return [NaN, NaN, NaN]; const p = x / n, d = 1 + Z * Z / n, c = (p + Z * Z / 2 / n) / d, h = Z * Math.sqrt(p * (1 - p) / n + Z * Z / 4 / n / n) / d; return [p, Math.max(0, c - h), Math.min(1, c + h)]; }
/** Khoảng tin cậy 95% của chênh lệch hai tỉ lệ (Newcombe). */
export function chenh(x1, n1, x2, n2) { const [p1, l1, u1] = tiLe(x1, n1), [p2, l2, u2] = tiLe(x2, n2); return [p1 - p2, p1 - p2 - Math.hypot(p1 - l1, u2 - p2), p1 - p2 + Math.hypot(u1 - p1, p2 - l2)]; }
/** Đọc một dòng. Trả null nếu không phải dòng của phiếu, ném lỗi nếu là dòng của phiếu mà hỏng. */
export function docDong(d) {
  const m = d.match(/TCN([12])((?:\s+[a-z0-9]+=\S+)+)/); if (!m) return null;
  const o = Object.fromEntries(m[2].trim().split(/\s+/).map((x) => x.split('='))), loi = (t) => { throw new Error(`Dòng hỏng (${t}): ${d.trim().slice(0, 60)}`); };
  const so = (k, a, b) => { const v = Number(o[k]); if (o[k] == null || !Number.isFinite(v) || v < a || v > b) loi(k); return v; }, mot = (k, ds) => (ds.includes(o[k]) ? o[k] : loi(k));
  const r = { lan: +m[1], ma: so('ma', 1, 40) };
  if (r.lan === 2) return { ...r, viec: mot('viec', ['xong', 'dang', 'chua', 'thoi']), that: mot('that', ['anh', 'khong', 'sai', 'chang']), nga: mot('nga', [...O, 'khac', 'khong']), cam: mot('cam', ['ro', 'nhu', 'lo']) };
  const nam = Object.fromEntries((o.nam ?? '').split(',').map((x) => x.split(':'))); for (const k of O) if (!/^[0-3]$/.test(nam[k] ?? '')) loi('nam');
  return { ...r, goi: so('goi', 1, 2), bd1: so('bd1', 0, 999), bd2: so('bd2', 0, 999), viec: mot('viec', ['cu', 'khac']), tin1: so('tin1', 0, 10), tin2: so('tin2', 0, 10), moi: so('moi', 0, 1), nam, khac: so('khac', 0, 1), sot: so('sot', 0, 1), cam: mot('cam', ['ro', 'nhu', 'lo']), phut: so('phut', 0, 999) };
}
/** Đọc cả tệp: mỗi mã giữ dòng đầu tiên của mỗi lần. */
export function docTep(s) { const A = new Map(), loi = [], trung = []; for (const d of s.split('\n')) { try { const r = docDong(d); if (!r) continue; const k = r.lan + '-' + r.ma; if (A.has(k)) trung.push(k); else A.set(k, r); } catch (e) { loi.push(e.message); } } const v = [...A.values()]; return { m1: v.filter((x) => x.lan === 1), m2: v.filter((x) => x.lan === 2), loi, trung }; }
export const coMoi = (r) => O.some((k) => r.nam[k] === '3');
export const chinh = (r) => coMoi(r) && r.khac === 1;                        // điều chưa nghĩ tới VÀ buộc làm khác
export const doiKeHoach = (r) => r.viec === 'khac' || r.bd1 !== r.bd2;
export function tong({ m1, m2 }) {
  const dem = (ds, f) => ds.filter(f).length, g = (k) => m1.filter((r) => r.goi === k), n = m1.length, x = dem(m1, chinh), a = g(1), b = g(2), tv = (ds) => { const s = [...ds].sort((p, q) => p - q); return s.length ? (s[(s.length - 1) >> 1] + s[s.length >> 1]) / 2 : NaN; };
  const so = (f) => ({ 'năm câu': tiLe(dem(a, f), a.length), 'câu chung': tiLe(dem(b, f), b.length), chenh: chenh(dem(a, f), a.length, dem(b, f), b.length) });
  const co = m2.filter((r) => r.that !== 'chang'), lo = dem(m1, (r) => r.cam === 'lo');
  return { n, nhom: [a.length, b.length], x, chinh: tiLe(x, n), phan: n < NGUONG.du ? 'chưa đủ người' : x <= NGUONG.dung ? 'dừng' : x >= NGUONG.tiep ? 'làm bản lớn' : 'sửa rồi thử lại',
    coMoi: tiLe(dem(m1, coMoi), n), tungCau: Object.fromEntries(O.map((k) => [k, [0, 1, 2, 3].map((v) => dem(m1, (r) => r.nam[k] === String(v)))])), sot: tiLe(dem(m1, (r) => r.sot === 1), n),
    doi: so(doiKeHoach), nhanRa: so((r) => r.moi === 1), som: so((r) => r.bd2 < r.bd1), phut: [tv(a.map((r) => r.phut)), tv(b.map((r) => r.phut))], lo, ngungVi: lo >= NGUONG.lo && lo / n >= 0.15,
    sau: { n: m2.length, that: { ...tiLe(dem(co, (r) => r.that === 'anh'), co.length), mau: co.length }, nga: Object.fromEntries([...O, 'khac', 'khong'].map((k) => [k, dem(m2, (r) => r.nga === k)])) } };
}
const pt = ([p, l, u]) => (Number.isNaN(p) ? 'chưa có' : `${Math.round(100 * p)}% [${Math.round(100 * l)}; ${Math.round(100 * u)}]`), TEN = { doi: 'Phải đợi', cua: 'Hạn khép', san: 'Đã ổn sẵn', lan: 'Làm lại', chac: 'Khả năng' };
export function inRa(t, d = { loi: [], trung: [] }) {
  const L = [`Đã có ${t.n} người (năm câu ${t.nhom[0]}, câu chung ${t.nhom[1]}).`, '', `CÂU HỎI CHÍNH. Có điều chưa nghĩ tới và buộc làm khác: ${t.x} trên ${t.n}, ${pt(t.chinh)}`, `Phán theo ngưỡng đã khóa: ${t.phan.toUpperCase()}`, '', `Có điều chưa nghĩ tới, dù có đổi gì hay không: ${pt(t.coMoi)}`, `Còn điều quan trọng mà không câu nào hỏi tới: ${pt(t.sot)}`, '', 'Từng câu: không có gì / đã kể / nghĩ mà chưa kể / chưa nghĩ tới'];
  for (const k of O) L.push(`  ${TEN[k]}: ${t.tungCau[k].join(' / ')}`);
  L.push('', 'PHỤ, chỉ để ước lượng, không đủ người để kết luận (năm câu | câu chung | chênh)');
  for (const [k, n] of [['doi', 'Đổi kế hoạch'], ['som', 'Bắt đầu sớm hơn'], ['nhanRa', 'Tự nói có nhận ra điều mới']]) L.push(`  ${n}: ${pt(t[k]['năm câu'])} | ${pt(t[k]['câu chung'])} | ${pt(t[k].chenh)}`);
  L.push(`  Phút làm phần giữa: ${t.phut.join(' | ')}`, '', `Thấy rối hoặc lo hơn: ${t.lo} người${t.ngungVi ? '. CHẠM NGƯỠNG NGỪNG' : ''}`);
  if (t.sau.n) L.push('', `SAU HAI TUẦN: ${t.sau.n} người. Điều mới nhận ra hóa ra có thật và có ảnh hưởng: ${pt([t.sau.that[0], t.sau.that[1], t.sau.that[2]])} của ${t.sau.that.mau} người có điều mới.`, `  Chuyện làm lỡ nhất: ${Object.entries(t.sau.nga).map(([k, v]) => `${TEN[k] ?? (k === 'khac' ? 'Thứ khác' : 'Không có')} ${v}`).join(', ')}`);
  if (d.trung.length) L.push('', `Gửi trùng, giữ dòng đầu: ${d.trung.join(', ')}`); for (const e of d.loi) L.push(e);
  return L.join('\n');
}
if (process.argv[1] === fileURLToPath(import.meta.url)) { if (!process.argv[2]) { console.error('Cần đường dẫn tệp'); process.exit(1); } const d = docTep(readFileSync(process.argv[2], 'utf8')); console.log(inRa(tong(d), d)); }
