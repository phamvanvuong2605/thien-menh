import {execFileSync} from 'node:child_process';
import {mkdtemp, rm, writeFile} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {chromium} from 'playwright-core';
import {listen} from './serve.mjs';

const frames = await mkdtemp(join(tmpdir(), 'thien-menh-g1c-'));
const server = await listen(0);
let browser;
try {
  browser = await chromium.launch({executablePath: process.env.CHROMIUM_PATH ?? '/usr/bin/chromium',
    args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader']});
  const page = await browser.newPage({viewport:{width:1348,height:1010},deviceScaleFactor:1});
  await page.goto('http://127.0.0.1:' + server.address().port + '/?verify=1');
  await page.waitForFunction(() => globalThis.inspectG1c?.sample().ready);
  let index = 0;
  for (const height of [92, 132, 168]) {
    await page.evaluate(level => { inspectG1c.reset(); inspectG1c.setHeight(level); }, height);
    for (let frame = 0; frame < 68; frame++) {
      if (frame === 5) await page.keyboard.down('KeyD');
      if (frame === 12) await page.keyboard.down('KeyW');
      if (frame === 19) { await page.keyboard.up('KeyD'); await page.keyboard.up('KeyW'); }
      if (frame === 23) await page.keyboard.press('KeyJ');
      if (frame === 46) { await page.keyboard.down('KeyA'); await page.keyboard.press('Space'); }
      if (frame === 48) await page.keyboard.up('KeyA');
      const image = await page.evaluate(({advance, height}) => {
        const canvas = document.querySelector('#grove');
        const board = document.createElement('canvas');
        board.width = 1280;
        board.height = 414;
        const ctx = board.getContext('2d');
        ctx.fillStyle = '#13221b';
        ctx.fillRect(0,0,1280,414);
        for (const [i, mode] of ['canvas','babylon'].entries()) {
          inspectG1c.setView(mode);
          inspectG1c.advance(i ? 0 : advance);
          ctx.drawImage(canvas, i * 640, 48, 640, 360);
        }
        ctx.fillStyle = '#efdbaf';
        ctx.font = '19px system-ui';
        const state = document.querySelector('#action').textContent;
        ctx.fillText('Canvas 2.5D · ' + height + ' px · ' + state, 14, 29);
        ctx.fillText('Babylon.js 3D · ' + height + ' px · ' + state, 654, 29);
        ctx.fillRect(639,0,1,414);
        return board.toDataURL('image/jpeg', .94).split(',')[1];
      }, {advance:5,height});
      await writeFile(join(frames, String(index++).padStart(4,'0') + '.jpg'), Buffer.from(image,'base64'));
    }
  }
  const output = new URL('../evidence/g1c/gameplay.mp4', import.meta.url).pathname;
  execFileSync('ffmpeg', ['-hide_banner','-loglevel','error','-y','-framerate','12','-i',join(frames,'%04d.jpg'),
    '-c:v','libx264','-crf','20','-pix_fmt','yuv420p','-movflags','+faststart',output],{stdio:'inherit'});
  console.log(output);
} finally {
  await browser?.close();
  await new Promise(resolve => server.close(resolve));
  await rm(frames, {recursive:true,force:true});
}
