// GP01 · Luồng C — Gói bộ đo thành MỘT tệp HTML (không cần máy chủ) để mở trên điện thoại thật.
// Cần esbuild (không thêm vào package.json của dự án): ESBUILD=/đường/dẫn/esbuild node tools/bundle-bench.mjs
//   hoặc: npx esbuild có sẵn trong PATH. Kết quả: bench/bench-mot-tep.html
import {execFileSync} from 'node:child_process';
import {readFile,writeFile} from 'node:fs/promises';
import {join,dirname} from 'node:path';
import {fileURLToPath} from 'node:url';
const HERE=dirname(dirname(fileURLToPath(import.meta.url)));
const es=process.env.ESBUILD||'esbuild';
const js=execFileSync(es,[join(HERE,'bench/bench.js'),'--bundle','--format=esm','--minify','--target=es2020'],{encoding:'utf8',maxBuffer:1<<26});
let html=await readFile(join(HERE,'bench/index.html'),'utf8');
const css=await readFile(join(HERE,'../../gr02-vertical-slice/labs/shared/lab.css'),'utf8');
html=html.replace(/<link rel="stylesheet"[^>]*>/,()=>'<style>'+css.replace(/@font-face\{[^}]*\}/g,'')+'</style>')
  .replace('<script type="module" src="./bench.js"></script>',()=>'<script type="module">'+js.replace(/<\/script/g,()=>'<\\/script')+'</script>');
await writeFile(join(HERE,'bench/bench-mot-tep.html'),html);console.log('bench/bench-mot-tep.html',Math.round(html.length/1024)+' kB');
