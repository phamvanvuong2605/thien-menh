import {readdir, readFile, stat} from 'node:fs/promises';
import {relative} from 'node:path';
import {fileURLToPath} from 'node:url';
import {parseHTML} from 'linkedom';
import {ART} from '../ui/cot-dai/linh-canh/art-manifest.js';

const source = new URL('../', import.meta.url);
const output = new URL('dist/', source);
const origin = 'https://thien-menh.invalid';
const required = new Map();

function requirePath(reference, from) {
  if (!reference || reference.startsWith('#')) return;
  const url = new URL(reference, origin + '/' + from);
  if (url.origin !== origin) return;
  const path = decodeURIComponent(url.pathname.slice(1)) || 'index.html';
  if (!required.has(path)) required.set(path, from);
}

async function scan(path) {
  const code = await readFile(new URL(path, source), 'utf8');
  requirePath('/' + path, path);
  if (path.endsWith('.html')) {
    const {document} = parseHTML(code);
    for (const node of document.querySelectorAll('[src], [href]')) {
      requirePath(node.getAttribute('src'), path);
      requirePath(node.getAttribute('href'), path);
    }
  } else if (path.endsWith('.css')) {
    for (const [, reference] of code.matchAll(/url\(\s*['"]?([^'"\s)]+)['"]?\s*\)/gi)) {
      requirePath(reference, path);
    }
  } else {
    for (const [, module] of code.matchAll(/^\s*(?:import|export)\s+(?:[\w$*,{}\s]+?\bfrom\s*)?['"]([^'"\n]+)['"]/gm)) {
      if (/^(?:\.{1,2}\/|\/)/.test(module)) requirePath(module, path);
    }
    for (const [, module] of code.matchAll(/\bimport\s*\(\s*['"]([^'"\n]+)['"]\s*\)/g)) {
      if (/^(?:\.{1,2}\/|\/)/.test(module)) requirePath(module, path);
    }
    for (const [, asset] of code.matchAll(/['"]((?:\.{1,2}\/|\/)assets\/[\w./-]+\.[a-z0-9]+)(?:#[^'"\n]*)?['"]/gi)) {
      requirePath(asset, path);
    }
    for (const [, css] of code.matchAll(/['"]((?:\.{1,2}\/|\/)ui\/[\w./-]+\.css)(?:\?[^'"\n]*)?['"]/gi)) {
      requirePath(css, path);
    }
  }
}

for (const path of ['index.html', 'combat-sandbox.html']) await scan(path);
for (const dir of ['game', 'ui']) {
  const files = await readdir(new URL(dir + '/', source), {recursive: true});
  for (const file of files.filter(file => /\.(?:js|css)$/.test(file)).sort()) {
    await scan(dir + '/' + file.replaceAll('\\', '/'));
  }
}

// MD3a.2 composes these layer, chime, and bone-glyph asset URLs at runtime.
for (const file of Object.keys(ART.files)) {
  requirePath('/assets/cot-dai/linh-canh/' + file, 'ui/cot-dai/linh-canh/scene-hoa-hinh.js');
}
for (let i = 1; i <= 7; i++) {
  requirePath('/assets/cot-dai/giap-cot-luc/giap-cot-0' + i + '.webp', 'ui/cot-dai/linh-canh/giap-cot.js');
}
for (const kind of ['menh-an', 'hanh-van', 'chan-van', 'linh-van', 'van-nghi']) {
  requirePath('/assets/cot-dai/cot-van/' + kind + '-mask.png', 'ui/cot-dai/linh-canh/giap-cot.js');
  requirePath('/assets/cot-dai/cot-van/' + kind + '-depth.png', 'ui/cot-dai/linh-canh/giap-cot.js');
}

const missing = [];
for (const [path, from] of required) {
  for (const base of [source, output]) {
    const file = new URL(path, base);
    const info = await stat(file, {throwIfNoEntry: false}).catch(error => {
      if (error.code !== 'ENOENT' && error.code !== 'ENOTDIR') throw error;
    });
    if (!info?.isFile()) missing.push(relative(fileURLToPath(source), fileURLToPath(file)) + ' ← ' + from);
  }
}

if (missing.length) {
  console.error('Thiếu tệp bản dựng hoặc nguồn:\n' + missing.join('\n'));
  process.exitCode = 1;
} else {
  console.log('Đã kiểm tra %d đường dẫn ở cả nguồn và dist.', required.size);
}
