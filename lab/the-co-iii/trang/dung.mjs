// Ghép engine và trang thành một tệp HTML tự đứng: node dung.mjs. Mỗi tệp một ngăn riêng, tên riêng của tệp này không đụng tệp kia.
import { readFileSync, writeFileSync } from 'node:fs';
const doc = (f) => readFileSync(new URL(f, import.meta.url), 'utf8'), TEP = ['../engine/tay-linh.js', '../engine/the.js', '../engine/nguoi.js', '../engine/khuc-quanh.js', '../engine/kien-co.js', '../engine/loi-nguoi.js', '../engine/chi.js', '../engine/thung.js', './canh.js', './trang.js'];
const goc = (f) => f.split('/').at(-1).replace(/\W/g, '_'), dau = [];
const ma = TEP.map((f) => {
  let s = doc(f); const nhap = [...s.matchAll(/^import \{ (.+?) \} from '(.+?)';?$/gm)].map(([, t, d]) => `const { ${t} } = ${goc(d)};`).join('\n'), xuat = [...s.matchAll(/^export (?:const|function) (\w+)/gm)].map((x) => x[1]);
  s = s.replace(/^import .*$/gm, '').replace(/^export /gm, '');
  const them = f.endsWith('trang.js') ? TEP.slice(0, -1).map((g) => { const x = [...doc(g).matchAll(/^export (?:const|function) (\w+)/gm)].map((y) => y[1]); const dung = x.filter((n) => new RegExp(`(?<![\\w.'])${n}\\b`).test(s) && !dau.includes(n)); dau.push(...dung); return dung.length ? `const { ${dung.join(', ')} } = ${goc(g)};` : ''; }).join('\n') : nhap;
  return `const ${goc(f)} = (() => {\n${them}\n${s}\nreturn { ${xuat.join(', ')} };\n})();`;
}).join('\n');
writeFileSync(new URL('../khuc-suoi-hac-bo.html', import.meta.url), doc('./trang.html').replace('/*MA*/', () => ma.replace(/<\/script/g, '<\\/script'))); console.log('đã ghép', Math.round(ma.length / 1024), 'KB');
