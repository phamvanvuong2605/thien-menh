import assert from 'node:assert/strict';
import {readFile, writeFile} from 'node:fs/promises';
import {chromium} from 'playwright-core';

const repo = new URL('../../', import.meta.url);
const external = process.argv.includes('--g1b');
const names = external ? ['g1','g1a','g1b'] : ['g1','g1a'];
const output = new URL(external ? '../evidence/g1b/' : '../evidence/g1a/', import.meta.url);
const origin = 'http://thien-menh-g1a.local';
const allowed = /^\/(?:game\/[\w/-]+\.js|ui\/[\w/-]+\.js|assets\/[\w/-]+\.webp|toolchain\/evidence\/g1[ab]?\/sprite\.png)$/;
const browser = await chromium.launch({executablePath: process.env.CHROMIUM_PATH ?? '/usr/bin/chromium'});

try {
  const page = await browser.newPage({viewport:{width:1280,height:720},deviceScaleFactor:1});
  await page.route('**/*', async route => {
    const request = new URL(route.request().url());
    if (request.origin !== origin) return route.abort();
    if (request.pathname === '/') return route.fulfill({contentType:'text/html',body:'<!doctype html><title>Duyệt Thanh Vân</title>'});
    if (!allowed.test(request.pathname)) return route.abort();
    try {
      await route.fulfill({path:new URL('.'+request.pathname,repo).pathname});
    } catch {
      await route.abort();
    }
  });
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.goto(origin);
  const results = await page.evaluate(async names => {
    const {createGroveFight} = await import('/game/grove.js');
    const {pathTrialStats} = await import('/game/cultivation-paths.js');
    const {drawGrove,groveCamera,warmGrove} = await import('/ui/grove/paint.js');
    const {swordWorldFrame} = await import('/ui/world/sword-art.js');
    const {shadow} = await import('/ui/world/lighting.js');
    const width = 1280, height = 720;
    const look = {style:0,outfit:'swordrobe'};
    const fight = createGroveFight(pathTrialStats('sword'),'patrol');
    fight.foes = [];
    Object.assign(fight.hero,{x:628,y:552,face:{x:1,y:1}});
    await Promise.all(warmGrove(look.style,look.outfit,false,'patrol',false,true,true).map(asset => asset.decode()));
    const old = swordWorldFrame('idle',fight.hero.face,0);
    const targets = [];
    const trace = [];
    for (const name of names) {
      const image = new Image();
      image.src = '/toolchain/evidence/'+name+'/sprite.png';
      await image.decode();
      targets.push({name,image,bounds:opaqueBounds(image,0,0,image.width,image.height)});
    }
    const base = opaqueBounds(old.img,old.x,old.y,old.w,old.h);
    for (const zoom of [1,1.5]) {
      const camera = groveCamera(width,height,fight.hero,0,zoom);
      const alphaHeight = old.height * base.h / old.h;
      const variants = [{name:'v041'},...targets];
      for (const {name,image,bounds} of variants) {
        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const context = canvas.getContext('2d');
        const settings = {full:true,animated:false};
        if (image) {
          settings.actor = ctx => {
            shadow(ctx,27,7,.82);
            const factor = alphaHeight / bounds.h;
            const w = bounds.w * factor;
            ctx.drawImage(image,bounds.x,bounds.y,bounds.w,bounds.h,-w/2,-alphaHeight,w,alphaHeight);
          };
        }
        drawGrove(context,width,height,camera,fight,look,[],0,settings);
        trace.push({name,zoom,cssHeight:alphaHeight*camera.scale,camera,
          anchor: {x:camera.left+camera.scale*fight.hero.x,y:camera.top+camera.scale*fight.hero.y},
          imageBytes:canvas.toDataURL('image/jpeg',.92).split(',')[1]});
      }
    }
    return trace;

    function opaqueBounds(image,sx,sy,w,h) {
      const canvas = document.createElement('canvas');
      canvas.width = w;
      canvas.height = h;
      const context = canvas.getContext('2d',{willReadFrequently:true});
      context.drawImage(image,sx,sy,w,h,0,0,w,h);
      const data = context.getImageData(0,0,w,h).data;
      let left = w, top = h, right = 0, bottom = 0;
      for (let y=0;y<h;y++) for (let x=0;x<w;x++) {
        if (data[(y*w+x)*4+3] <= 24) continue;
        left = Math.min(left,x);
        top = Math.min(top,y);
        right = Math.max(right,x+1);
        bottom = Math.max(bottom,y+1);
      }
      if (left >= right || top >= bottom) throw Error('Sprite tĩnh rỗng');
      return {x:left,y:top,w:right-left,h:bottom-top};
    }
  },names);
  assert.deepEqual(errors,[]);
  assert.equal(results.length,(names.length+1)*2);
  assert.ok(results[0].cssHeight > 60 && results[names.length+1].cssHeight > results[0].cssHeight);
  for (const item of results) {
    const jpeg = Buffer.from(item.imageBytes,'base64');
    assert.ok(jpeg.length > 60_000);
    await writeFile(new URL('grove-'+item.zoom+'-'+item.name+'.jpg',output),jpeg);
  }
  const metrics = results.map(({name,zoom,cssHeight,camera,anchor})=>({name,zoom,cssHeight,camera,anchor}));
  await writeFile(new URL('grove-measurements.json',output),JSON.stringify({chromium:browser.version(),viewport:[1280,720],metrics},null,2)+'\n');
  console.log(metrics.map(({name,zoom,cssHeight})=>name+' @ '+zoom+'× = '+cssHeight.toFixed(1)+' px').join('\n'));
} finally {
  await browser.close();
}
