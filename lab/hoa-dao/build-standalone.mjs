// Đóng gói 1 tệp HTML duy nhất (hoa-dao-standalone.html) mở trực tiếp bằng double-click (file://, 0 CORS, 0 server, 0 localStorage).
import { readFile, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const rootDir = dirname(fileURLToPath(import.meta.url));

const MODULE_ORDER = [
  'engine/knowledge-base.js',
  'engine/npc-agent.js',
  'engine/slice-a-teacher.js',
  'engine/slice-b-artisan.js',
  'engine/slice-c-village.js',
  'engine/silence-benchmark.js',
  'app.js'
];

function stripImportsAndExports(source, label) {
  let out = source.replace(/^\s*import\s+[\s\S]*?from\s+['"][^'"]+['"];\s*$/gm, '');
  out = out.replace(/^\s*export\s+(?=(?:const|let|var|function|class)\b)/gm, '');
  return `\n/* === ${label} === */\n${out}\n`;
}

async function build() {
  const html = await readFile(join(rootDir, 'index.html'), 'utf8');
  const css = await readFile(join(rootDir, 'style.css'), 'utf8');
  const chunks = [];
  for (const rel of MODULE_ORDER) {
    const raw = await readFile(join(rootDir, rel), 'utf8');
    chunks.push(stripImportsAndExports(raw, rel));
  }
  const bundled = ['(function(){', '"use strict";', ...chunks, '})();'].join('\n');
  let standalone = html
    .replace('<link rel="stylesheet" href="./style.css" />', () => `<style>\n${css}\n</style>`)
    .replace('<script type="module" src="./app.js"></script>', () => `<script>\n${bundled}\n</script>`);
  const outPath = join(rootDir, 'hoa-dao-standalone.html');
  await writeFile(outPath, standalone, 'utf8');
  console.log('Đã đóng gói thành công:', outPath, `(${standalone.length} bytes)`);
}

build();
