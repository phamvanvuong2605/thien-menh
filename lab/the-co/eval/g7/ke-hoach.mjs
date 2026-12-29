// Thi hành một kế hoạch viết bằng luật ưu tiên trên tình thế thật.
import { taoMoHinh } from '../../engine/giai.js';
export function theoKeHoach(tt, kh) {
  const h = taoMoHinh(tt), iv = Object.fromEntries(h.m.viec.map((v, j) => [v.id, j])), id = Object.fromEntries(h.m.dk.map((d, i) => [d.id, i]));
  const hongV = (s, j) => { const v = h.m.viec[j], k = h.oV + 2 * j; return s[k] < v.lan && !s[k + 1] && s[1 + v.dk] !== 2; };
  const duoc = (khi, s) => { if (!khi || khi === 'luon') return true; const [a, b] = khi.split(':');
    if (a === 'biet_hong') return s[1 + id[b]] === 1; if (a === 'chua_co') return s[1 + id[b]] !== 2; if (a === 'da_co') return s[1 + id[b]] === 2;
    if (a === 'that_bai') return hongV(s, iv[b]); throw new Error('khi lạ: ' + khi); };
  return (t, s) => { for (const x of kh) { const j = iv[x.viec]; if (j == null) throw new Error('việc lạ ' + x.viec); if (t >= (x.tu ?? 0) && h.coTheKhoi(t, s, j) && duoc(x.khi, s)) return j; } return -1; };
}
