// Dựng bản trải nghiệm độc lập: MỘT tệp HTML tự chứa (giao diện + Thiên Cơ + engine game), mở thẳng bằng trình duyệt,
// không cần máy chủ, không cần mạng. Chính sách bảo mật nội dung trong tệp chặn mọi kết nối ra ngoài.
//
//   npx --yes esbuild@0.24.0 --version     # lần đầu, để npm tải esbuild vào bộ nhớ đệm (không thêm vào package.json)
//   node lab/tn1/build-standalone.mjs [đường-dẫn-ra.html]
//
// Hoặc đặt ESBUILD=/đường/dẫn/tới/node_modules/esbuild nếu đã cài sẵn ở nơi khác.
// Mặc định ghi ra dist-lab/thien-co-tn2.html (thư mục này nằm ngoài kho, xem .gitignore).
import {readFile, writeFile, mkdir} from 'node:fs/promises';
import {dirname, resolve} from 'node:path';
import {fileURLToPath, pathToFileURL} from 'node:url';
import {execFileSync} from 'node:child_process';

const here = dirname(fileURLToPath(import.meta.url));
const out = resolve(process.argv[2] ?? resolve(here, '../../dist-lab/thien-co-tn2.html'));

async function loadEsbuild() {
  if (process.env.ESBUILD) return import(pathToFileURL(resolve(process.env.ESBUILD, 'lib/main.js')).href);
  try { return await import('esbuild'); } catch {}
  // Tìm esbuild trong bộ nhớ đệm của npx.
  const bin = execFileSync('npx', ['--yes', 'esbuild@0.24.0', '--version'], {encoding: 'utf8'}) && execFileSync('sh', ['-c', 'ls -d ~/.npm/_npx/*/node_modules/esbuild | head -1'], {encoding: 'utf8'}).trim();
  if (!bin) throw new Error('Không tìm thấy esbuild. Chạy: npx --yes esbuild@0.24.0 --version');
  return import(pathToFileURL(resolve(bin, 'lib/main.js')).href);
}

const esbuild = await loadEsbuild();
const js = (await esbuild.build({entryPoints: [resolve(here, 'app.js')], bundle: true, format: 'iife', write: false, charset: 'utf8',
  target: 'es2020', legalComments: 'none', minify: false})).outputFiles[0].text;
// Phông chữ và ảnh nền được nhúng thẳng vào tệp (data:), để bản độc lập không phải tải gì.
const MIME = {woff2: 'font/woff2', webp: 'image/webp', png: 'image/png'};
let css = await readFile(resolve(here, 'style.css'), 'utf8');
for (const m of [...css.matchAll(/url\('(\/assets\/[^']+)'\)/g)]) {
  const buf = await readFile(resolve(here, '../..' + m[1]));
  css = css.replace(m[0], `url('data:${MIME[m[1].split('.').pop()]};base64,${buf.toString('base64')}')`);
}
let html = await readFile(resolve(here, 'index.html'), 'utf8');
const csp = `<meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; img-src data:; font-src data:; connect-src 'none'; form-action 'none'; base-uri 'none'">`;
const stamp = `<!-- Bản trải nghiệm độc lập Thiên Cơ TN2, dựng ${new Date().toISOString().slice(0, 10)} từ lab/tn1. Không chứa dữ liệu cá nhân. -->`;
html = html
  .replace('<meta charset="utf-8">', `<meta charset="utf-8">\n  ${csp}`)
  .replace('<link rel="stylesheet" href="./style.css">', () => `<style>\n${css}\n</style>`)
  .replace('<script type="module" src="./app.js"></script>', () => `<script>\n${js.replace(/<\/script/gi, '<\\/script')}\n</script>`)
  .replace('<!doctype html>', `<!doctype html>\n${stamp}`);
if (html.includes('src="./') || html.includes('href="./') || html.includes("url('/")) throw new Error('Còn tham chiếu tệp ngoài trong bản độc lập');
await mkdir(dirname(out), {recursive: true});
await writeFile(out, html);
console.log(`Đã ghi ${out} (${(html.length / 1024).toFixed(0)} KB)`);
