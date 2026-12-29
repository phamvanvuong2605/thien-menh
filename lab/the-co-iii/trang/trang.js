// Trang trải nghiệm. Luật và lời kể nằm trọn trong engine; ở đây chỉ có nhịp đi, chỗ dừng và nét vẽ.
const $ = (i) => document.getElementById(i), TINH = matchMedia('(prefers-reduced-motion:reduce)').matches, NHIP = 430;
const cv = $('canh').getContext('2d'); cv.setTransform($('canh').width / KT[0], 0, 0, $('canh').width / KT[0], 0, 0);
const SO_NAM = ['nhất', 'hai', 'ba', 'tư', 'năm', 'sáu', 'bảy', 'tám', 'chín', 'mười'], thu = (n) => SO_NAM[n - 1] || n;
let W, canh, toc = 1, cho = 0, dang = false, pha = 0;
const the = (loai, chu, o = {}) => Object.assign(document.createElement(loai), { textContent: chu }, o), nut = (chu, lam, lop = '') => the('button', chu, { onclick: lam, className: lop, type: 'button' });
const bay = (o = {}) => { canh = { s: W.s, q: W.q, t: W.t, ...o }; ve(cv, canh.s, canh.q, canh.t, canh.o || {}, W.mam, pha, TINH); };
const ghiLuc = (t) => { $('luc').textContent = `Năm thứ ${thu(Math.floor(t / NAM) + 1)}, ${luc(t)}`; }, tro = (i) => $(i).focus({ preventScroll: true });
// Người thôn nói lẽ; còn đây là điều ai làm đồng cũng biết về từng việc.
const CACH = { trong_truc: ['Trồng một hàng trúc', 'bảy tuần mới bén rễ, rồi còn mãi'], lap_ranh: ['Lấp con rãnh trên', 'chừng hai mươi tuần thì nước lại xói ra'], cam_rao: ['Cắm rào tre quanh bờ', 'chừng hai mươi tuần thì mục'], dap_bo: ['Đắp bờ', 'mưa lớn xuống mới biết bờ có đứng được không'], dot_lua: ['Đốt lửa canh đêm', 'cháy được qua mùa Đông này'], rai_thoc: ['Rải thóc lép xuống bãi', 'đủ ăn qua mùa Đông này'] };
const SU = {
  vo: () => 'Mưa lớn. Bờ vừa đắp trôi tuột theo dòng.', dam: () => 'Sáng ra, nước đã đứng lại ở khúc quanh. Có đầm rồi.',
  hac: () => 'Tiếng kêu từ rất cao. Rồi từng con một, hạc đáp xuống đầm.', luon: () => 'Một đàn hạc hạ thấp, lượn một vòng quanh đầm, rồi bay tiếp.',
  nan: (d) => (d.kin ? 'Đàn hạc về bắc. Còn một đôi nấn ná, tha cỏ vào vạt trúc. Sáng ra hươu xuống uống, đôi hạc giật mình bay mất.' : d.yen ? 'Đàn hạc về bắc. Còn một đôi nấn ná, đi quanh bờ mãi như tìm chỗ khuất, rồi cũng bay.' : 'Đàn hạc về bắc. Còn một đôi nấn ná, đi quanh bờ như tìm chỗ khuất. Rồi hươu xuống uống, chúng giật mình bay mất.'),
  to: () => 'Đàn hạc về bắc, còn một đôi ở lại. Chúng tha cỏ vào vạt trúc, làm tổ.', ve: () => 'Hạc về. Lần này chúng không lượn vòng nào, bay thẳng một mạch xuống đầm.',
};
const HET = { rao: 'Rào tre đã mục, đổ rạp xuống.', khep: 'Nước xói con rãnh trên mở lại.' };
function vao(mam) {
  W = thungMoi(mam); dang = false; for (const i of ['nho', 'chi', 'nhanh']) $(i).hidden = true; $('su').hidden = false; ghiLuc(0);
  $('su').textContent = 'Người già kể ngày trước chỗ này là đầm, mùa Đông hạc về trắng bãi. Giờ suối chảy tuột qua. Ba lần thôn đắp bờ giữ nước, ba lần bờ trôi. Hỏi vì sao, ba người nói ba lẽ.';
  $('nut').replaceChildren(nut('Ở lại đây ít lâu', () => { di(); tro('su'); }, 'chinh')); bay();
}
function di() { $('su').hidden = false; dang = true; cho = 0; $('nut').replaceChildren(); $('nhanh').hidden = $('chi').hidden = true; }
function motNhip() {
  const g = !W.daGhe && ghe(W); if (g) return dung(g);
  const v = W.chon || null; W.chon = null; W.daGhe = false; const x = motTuan(W, v), co = (t) => x.dau.some((d) => d.ten === t); ghiLuc(x.t);
  const loi = x.dau.map((d) => SU[d.ten](d)); if (!co('dam')) for (const k of x.het) loi.push(HET[k]);
  for (const h of ['dam', 'hac']) for (const sang of new Set(x.doi.filter((d) => d.h === h).map((d) => d.sang))) loi.push(`${noi(x.doi.filter((d) => d.h === h && d.sang === sang).map((d) => NGUOI[d.ai].ten))} đứng nhìn hồi lâu: “Có lẽ ${TAI[sang]}.”`);
  if (loi.length) { $('su').textContent = loi.join(' '); cho = -900 - 45 * loi.join(' ').length; }
  bay({ t: x.t, o: { ban: v, vo: co('vo'), luon: co('luon') } });
  if (x.hetNam) hetNam();
}
function dung(g) {
  dang = false; bay({ o: { nho: true } }); ghiLuc(W.t); const o = $('nho'); $('su').textContent = W.daHac ? 'Bạn ghé lại. Mọi người đang nói chuyện hạc.' : 'Bạn ghé lại. Mỗi người một lẽ; bạn chỉ kịp làm một việc.';
  const chon = (v) => { W.chon = v; W.daGhe = true; o.hidden = true; $('su').textContent = v ? `Bạn ${DA[v]}.` : 'Bạn đi tiếp.'; dang = true; cho = v ? -900 : 0; if (v) bay({ o: { ban: v } }); tro('su'); $('canh').scrollIntoView({ block: 'nearest', behavior: TINH ? 'auto' : 'smooth' }); };
  const hang = the('div', '', { className: 'viec' });
  hang.append(...g.viec.map((v) => { const b = nut(CACH[v][0], () => chon(v)); b.dataset.viec = v; b.append(the('small', CACH[v][1])); return b; }), nut('Để yên lần này', () => chon(null)));
  o.hidden = false; o.replaceChildren(...g.loi.map((x) => { const p = the('p', ''); p.append(the('b', NGUOI[x.ai].ten), x.loi); return p; }), hang); hang.firstChild.focus({ preventScroll: true });
}
function hetNam() {
  dang = false; const x = keNam(W); $('su').hidden = true; $('luc').textContent = `Thôn Chí, năm thứ ${thu(W.t / NAM)}`;
  const xem = (bo) => { const { q, t } = (bo ? chayQuanh(W.nen, W.viec.filter((_, i) => !bo.includes(i)), W.L, { mam: W.mam, q: CHOI }) : x.goc).nk.at(-3); canh = { s: W.nen.at(-3).s, q, t, o: {} }; ve(cv, canh.s, q, t, {}, W.mam, pha, TINH); };
  if (x.nhanh.length) { $('nhanh').hidden = false; $('nhanh').replaceChildren(...[{ nhan: 'Đã xảy ra', bo: null }, ...x.nhanh].map((n, i) => { const b = nut(n.nhan, () => { xem(n.bo); for (const y of $('nhanh').children) y.setAttribute('aria-pressed', y === b); }); b.setAttribute('aria-pressed', i === 0); return b; })); }
  xem(null); $('chi').hidden = false; $('chi').replaceChildren(...x.cau.map((k) => the('p', k.loi)));
  const o = W.q.to, tiep = nut('Ở lại thêm một năm', () => { $('su').textContent = o ? 'Xuân sang. Hạc non tập bay trên đầm.' : W.daHac && W.q.hac ? 'Xuân sang.' : W.q.dam ? 'Xuân sang. Đầm còn đó.' : W.q.truc ? 'Xuân sang. Hàng trúc còn đó, khúc quanh vẫn trống.' : 'Xuân sang. Khúc quanh vẫn trống.'; di(); bay(); tro('su'); }, o ? '' : 'chinh');
  $('nut').replaceChildren(tiep, ...(W.daHac || W.t >= 2 * NAM ? [nut('Sang thung khác', () => { vao(1 + Math.floor(Math.random() * 1e6)); scrollTo({ top: 0 }); tro('su'); }, o ? 'chinh' : '')] : [])); tro('luc');
}
let cu = 0; function nhip(g) { const d = Math.min(120, g - cu); if (d > 55) { cu = g; pha++; if (dang) { cho += d * toc; if (cho > NHIP) { cho = 0; motNhip(); } } if (!TINH && canh) ve(cv, canh.s, canh.q, canh.t, canh.o || {}, W.mam, pha, false); } requestAnimationFrame(nhip); }
const m0 = new URLSearchParams(location.search).get('mam'); vao(m0 !== null && Number.isInteger(+m0) ? +m0 : 1 + Math.floor(Math.random() * 1e6)); requestAnimationFrame(nhip);
globalThis.__the = { get W() { return W; }, set toc(x) { toc = x; } }; // cửa sau cho bài thử trang
