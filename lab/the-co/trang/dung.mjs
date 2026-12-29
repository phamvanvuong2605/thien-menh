// Ghép động cơ và trang thành một tệp chạy được không cần mạng, không cần máy chủ.   node dung.mjs
import { readFileSync, writeFileSync } from 'node:fs';
const o = new URL('.', import.meta.url), d = (f) => readFileSync(new URL(f, o), 'utf8');
export function ghep() {
  const dc = ['giai', 'dam-may', 'hoi', 'kien-co', 'doc'].map((f) => d(`../engine/${f}.js`).replace(/^import .*$/gm, '').replace(/^export /gm, '').replace(/^const (tb|phanVi|ba|kep|lechP|rutTu|LOGIT) = /gm, 'var $1 = ')).join('\n');
  const ten = [...dc.matchAll(/^(?:const|let|function) (\w+)/gm)].map((m) => m[1]), trung = ten.filter((x, i) => ten.indexOf(x) !== i);
  if (trung.length) throw new Error('Trùng tên ở tầng ngoài: ' + trung);
  if (dc.includes('</script')) throw new Error('Động cơ chứa thẻ đóng');
  return d('trang.html').replace('/*DONG-CO*/', () => dc).replace('/*TRANG*/', () => d('trang.js')).replace('<!--GIOI-HAN-->', () => d('gioi-han.html').trim());
}
if (process.argv[1]?.endsWith('dung.mjs')) { writeFileSync(new URL('../cua-con-mo.html', o), ghep()); console.log('đã ghép'); }
