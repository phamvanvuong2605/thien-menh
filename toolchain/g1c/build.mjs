import {access, copyFile, mkdir} from 'node:fs/promises';
import {dirname, join} from 'node:path';
import {fileURLToPath} from 'node:url';
import {build} from 'esbuild';

const root = fileURLToPath(new URL('../../', import.meta.url));
const output = join(root, 'toolchain/preview-g1c');
const toolchain = join(root, 'toolchain');
const privateAssets = join(toolchain, 'asset-library/source/private/oedo-samurai/g1c');
const assets = ['motion.json', 'samurai.glb', 'idle.webp', 'run.webp', 'slash.webp', 'dodge.webp'];
await Promise.all(assets.map(name => access(join(privateAssets, name))));
async function copy(source, destination) {
  const target = join(output, destination);
  await mkdir(dirname(target), {recursive: true});
  await copyFile(source, target);
}
await Promise.all([
  ...assets.map(name => copy(join(privateAssets, name), 'assets/g1c/' + name)),
  ...['grove/arena.webp', 'grove/wolf-life.webp', 'world/bamboo.webp', 'world/pine.webp', 'world/rock.webp']
    .map(name => copy(join(root, 'assets', name), 'assets/' + name)),
  ...['index.html', 'style.css'].map(name => copy(join(toolchain, 'g1c', name), name))
]);
await build({absWorkingDir: toolchain, entryPoints: ['g1c/main.js'], outdir: output,
  target: 'es2022', bundle: true, format: 'esm', splitting: true, minify: true, legalComments: 'eof'});
