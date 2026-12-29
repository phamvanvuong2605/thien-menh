// Đề vòng 2: lời kể như ngoài đời, bỏ sót khoảng một nửa dữ kiện mà không nói là mình bỏ sót.
//   node de2.mjs de <số mỗi loại> <hạt đầu> <thư mục đề> <tệp sự thật>
//   node de2.mjs dap <tệp sự thật> <tệp câu hỏi> <tệp ra>      người kể trả lời đúng các câu được hỏi
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { sinh, LOAI, hat } from '../sinh.js';
import { giau } from '../g9.mjs';
import { CHU, chac, san } from './de.mjs';
export const doc = (f) => { const s = readFileSync(f, 'utf8'); return JSON.parse(s.slice(s.indexOf('{'), s.lastIndexOf('}') + 1)); };
const noi = {
  doi: (v, dv) => (v.tre[1] === 0 ? 'xong là biết ngay' : `rồi phải đợi, thường khoảng ${v.tre[1]} ${dv}, có khi lâu hơn hẳn`),
  cua: (v, dv) => (v.khep != null ? `chỉ khởi được từ ${dv} ${v.mo} tới hết ${dv} ${v.khep}` : 'lúc nào khởi cũng được'),
  lan: (v) => (v.lan > 1 ? `hỏng thì làm lại được, tối đa ${v.lan} lần` : 'chỉ có một lần'),
};
const [lenh, ...a] = process.argv.slice(2);
if (lenh === 'de') {
  const [n, s0, ra, ft] = [+a[0], +a[1], a[2], a[3]], DE = [], THAT = {};
  LOAI.slice(0, 5).forEach((loai, li) => { for (let i = 0; i < n; i++) {
    const seed = s0 + i, r = hat(seed * 37 + li), [ten, dv, ten2] = CHU[loai][i % 4], ma = `${'ABCDE'[li]}${i + 1}`, tho = sinh(loai, seed);
    const K = Object.fromEntries(tho.dk.map((d, k) => [d.id, `K${k + 1}`])), V = Object.fromEntries(tho.viec.map((v, k) => [v.id, `V${k + 1}`]));
    const tt = { ...tho, dk: tho.dk.map((d) => ({ ...d, id: K[d.id] })), viec: tho.viec.map((v) => ({ ...v, id: V[v.id], dk: K[v.dk] })), nga: tho.nga.map((x) => x.map((d) => K[d])) }, ke = giau(tt, seed);
    THAT[ma] = { loai, seed, dv, ten2, tt, ke };
    const cau = tt.dk.map((d, k) => {
      let s = `${d.id} = ${ten2[k]}.${ke.dk[k].p == null ? '' : ' ' + san(d.p)}`;
      tt.viec.forEach((v, j) => { if (v.dk !== d.id) return; const x = ke.viec[j], c = [v.cong ? `mất ${v.cong} ${dv} bận tay` : 'chỉ tốn vài phút'];
        if (x.tre) c.push(noi.doi(v, dv)); if (v.loai !== 'do' && x.q != null) c.push(chac(v.q)); if (v.loai !== 'do' && x.lan != null) c.push(noi.lan(v)); if (x.khep !== null) c.push(noi.cua(v, dv));
        s += ` ${v.id}: ${v.loai === 'do' ? `kiểm xem ${ten2[k]} có ổn sẵn chưa (chỉ cho biết, không làm cho nó thành)` : `lo cho có ${ten2[k]}`}, ${c.join('; ')}.`; });
      return s; });
    for (let k = cau.length - 1; k > 0; k--) { const j = Math.floor(r() * (k + 1)); [cau[k], cau[j]] = [cau[j], cau[k]]; }
    DE.push(`### ${ma} · ${ten}\nCòn đúng ${tt.T} ${dv} (từ ${dv} 0 tới ${dv} ${tt.T}), tới ${dv} ${tt.T} mà chưa có đủ là hỏng. ${tt.nga.length === 1 ? `Phải đủ cả ${tt.nga[0].join(', ')} thì mới thành.` : `Chỉ cần một trong các đường sau: ${tt.nga.map((x) => '(' + x.join(' và ') + ')').join(' hoặc ')}.`}\n${cau.join('\n')}`);
  } });
  mkdirSync(ra, { recursive: true }); writeFileSync(`${ra}/de.md`, DE.join('\n\n')); writeFileSync(ft, JSON.stringify(THAT));
}
if (lenh === 'du') { // lời kể đủ, chỉ dành cho người đóng vai người kể
  const THAT = doc(a[0]);
  writeFileSync(a[1], Object.entries(THAT).map(([ma, { tt, dv, ten2 }]) => `### ${ma}\n` + tt.dk.map((d, k) => `${d.id} = ${ten2[k]}. ${san(d.p)}` + tt.viec.filter((v) => v.dk === d.id).map((v) => ` ${v.id} (${v.loai === 'do' ? 'kiểm' : 'làm'}): ${v.cong ? `${v.cong} ${dv} bận tay` : 'vài phút'}; ${noi.doi(v, dv)}; ${noi.cua(v, dv)}${v.loai === 'do' ? '' : `; ${chac(v.q)}; ${noi.lan(v)}`}.`).join('')).join('\n')).join('\n\n'));
}
if (lenh === 'dap') {
  const THAT = doc(a[0]), H = doc(a[1]), ra = [];
  for (const ma in THAT) { const { tt, dv, ten2 } = THAT[ma], hoi = (Array.isArray(H[ma]) ? H[ma] : H[ma].hoi).slice(0, 2);
    ra.push(`### ${ma}\n` + hoi.map((c) => { if (c.ve === 'san') { const k = tt.dk.findIndex((d) => d.id === c.ma); return `- ${c.ma} (${ten2[k]}): ${san(tt.dk[k].p)}`; }
      const v = tt.viec.find((x) => x.id === c.ma); return `- ${c.ma}, ${c.ve}: ${c.ve === 'chac' ? chac(v.q) : noi[c.ve](v, dv)}.`; }).join('\n')); }
  writeFileSync(a[2], ra.join('\n\n'));
}
