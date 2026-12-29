// Ghép engine và trang thành một tệp HTML tự đứng: node dung.mjs
import { readFileSync, writeFileSync } from 'node:fs';
const d = (f) => readFileSync(new URL(f, import.meta.url), 'utf8').replace(/^import .*$/gm, '').replace(/^export /gm, '');
const E = ['../engine/tay-linh.js', '../engine/the.js', '../engine/nguoi.js', '../engine/chi.js'].map(d).join('\n');
const goi = (f) => `(()=>{${f}\nreturn {${[...f.matchAll(/^(?:const|function) (\w+)/gm)].map((x) => x[1]).join(',')}}})()`;
const canh = d('./canh.js'), trang = d('./trang.js');
// engine dùng cả ở trang và ở luồng riêng: giữ một bản chữ rồi chạy từ đó
const ma = `const MA_ENGINE=${JSON.stringify(E).replace(/</g, '\\u003c')};\n(()=>{\n${E}\n;(()=>{\nconst {ve,KT}=${goi(canh)};\n${trang}\n})()\n})();`;
writeFileSync(new URL('../mot-nam-o-tay-linh.html', import.meta.url), d('./trang.html').replace('/*MA*/', () => ma)); console.log('đã ghép', Math.round(ma.length / 1024), 'KB');
