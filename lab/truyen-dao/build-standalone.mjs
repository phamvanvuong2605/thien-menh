// Script đóng gói 1 tệp HTML duy nhất (truyen-dao-standalone.html) để mở trực tiếp bằng double-click trên Windows (file://, 0 lỗi CORS, 0 cần Node/server, 0 đụng bản lưu chính).
import { readFile, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const rootDir = dirname(fileURLToPath(import.meta.url));

const MODULE_ORDER = [
  'engine/knowledge-graph.js',
  'engine/tri-nhan.js',
  'engine/domain-tracks.js',
  'engine/pedagogy-tools.js',
  'engine/query-router.js',
  'engine/scenarios.js',
  'engine/pedagogy-loop.js',
  'app.js'
];

function stripImportsAndExports(source, fileLabel) {
  // Bỏ câu lệnh import cục bộ (đơn dòng hoặc đa dòng) và từ khóa export, giữ nguyên thân hàm trong IIFE duy nhất.
  let out = source.replace(/^\s*import\s+[\s\S]*?from\s+['"][^'"]+['"];\s*$/gm, '');
  out = out.replace(/^\s*export\s+(?=(?:const|let|var|function|class)\b)/gm, '');
  return `\n/* === ${fileLabel} === */\n${out}\n`;
}

async function build() {
  const html = await readFile(join(rootDir, 'index.html'), 'utf8');
  const css = await readFile(join(rootDir, 'style.css'), 'utf8');

  const chunks = [];
  for (const rel of MODULE_ORDER) {
    const raw = await readFile(join(rootDir, rel), 'utf8');
    chunks.push(stripImportsAndExports(raw, rel));
  }

  // Tránh trùng tên biến cục bộ `normalizeVi` giữa nhiều module bằng cách gom 1 bản chuẩn hóa duy nhất ở đầu IIFE
  const dedupedChunks = chunks.map(c =>
    c.replace(/const normalizeVi\s*=\s*s\s*=>[\s\S]*?\.replace\(\/đ\/g,\s*'d'\);\s*/g, '')
  );

  const bundledJs = [
    '(function(){',
    '"use strict";',
    "const normalizeVi = s => String(s || '').toLocaleLowerCase('vi').normalize('NFD').replace(/[\\u0300-\\u036f]/g, '').replace(/đ/g, 'd');",
    ...dedupedChunks,
    '})();'
  ].join('\n');

  let standalone = html
    .replace('<link rel="stylesheet" href="./style.css" />', () => `<style>\n${css}\n</style>`)
    .replace('<script type="module" src="./app.js"></script>', () => `<script>\n${bundledJs}\n</script>`);

  const outPath = join(rootDir, 'truyen-dao-standalone.html');
  await writeFile(outPath, standalone, 'utf8');
  console.log(`Đã đóng gói bản mở trực tiếp trên Windows: ${outPath} (${standalone.length} bytes)`);
}

build().catch(err => {
  console.error(err);
  process.exit(1);
});
