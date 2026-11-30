import {build} from 'esbuild';
import {copyFile, mkdir, rm} from 'node:fs/promises';
import {fileURLToPath} from 'node:url';

const lab = new URL('./', import.meta.url);
const asset = new URL('../asset-library/game/', lab);
const destination = new URL('../preview/', lab);
await rm(destination, {recursive: true, force: true});
await mkdir(new URL('assets/', destination), {recursive: true});
await mkdir(new URL('licenses/', destination));
await Promise.all([
  copyFile(new URL('../catalog.json', asset), new URL('licenses.json', destination)),
  ...['core/license.md', 'core/NOTICE.md', 'loaders/license.md'].map(file =>
    copyFile(new URL('../node_modules/@babylonjs/' + file, lab), new URL('licenses/babylon-' + file.replace('/', '-'), destination))),
  ...['index.html', 'style.css'].map(file => copyFile(new URL(file, lab), new URL(file, destination))),
  ...[['models/swordsman.glb', 'swordsman.glb'], ['sprites/atlas.webp', 'atlas.webp'], ['animations/motion.json', 'motion.json']]
    .map(([from, to]) => copyFile(new URL(from, asset), new URL('assets/' + to, destination)))
]);
await build({
  absWorkingDir: fileURLToPath(new URL('..', lab)),
  entryPoints: ['lab/main.js'], outdir: 'preview', target: 'es2022',
  bundle: true, format: 'esm', splitting: true, minify: true, legalComments: 'eof'
});
