import assert from 'node:assert/strict';
import {writeFile} from 'node:fs/promises';
import {fileURLToPath} from 'node:url';
import {build} from 'esbuild';
import {chromium} from 'playwright-core';

const dir = new URL('../',import.meta.url);
const source = fileURLToPath(new URL('asset-library/source/private/fab-scholar/tj.glb',dir));
const output = new URL('evidence/g1b/',dir);
const origin = 'http://thien-menh-g1b.local';
const bundle = await build({bundle:true,write:false,format:'esm',minify:true,stdin:{
  resolveDir:fileURLToPath(dir),contents:`
    import {Vector3} from '@babylonjs/core/Maths/math.vector.js';
    import {ImportMeshAsync} from '@babylonjs/core/Loading/sceneLoader.js';
    import {createWorkbenchScene} from './lab/model.js';
    const canvas = document.querySelector('canvas');
    const {engine,scene,camera} = createWorkbenchScene(canvas,{
      position:[-1.9,1.19,3.3],target:[0,.57,0],scale:1.42
    });
    const started = performance.now();
    const imported = await ImportMeshAsync('./scholar.glb',scene);
    const meshes = imported.meshes.filter(mesh=>mesh.getTotalVertices()>0);
    const report = {
      animationGroups:imported.animationGroups.length,skeletons:imported.skeletons.length,
      geometry:meshes.length,triangles:meshes.reduce((sum,mesh)=>sum+mesh.getTotalIndices()/3,0),
      webgl:engine.webGLVersion,renderer:engine.getGlInfo().renderer
    };
    await scene.whenReadyAsync();
    scene.render();
    report.importAndReadyMs = Math.round(performance.now()-started);
    engine.runRenderLoop(()=>scene.render());
    window.inspection = report;
    window.orbit = (rear)=>{
      camera.position = rear ? new Vector3(1.9,1.19,-3.3) : new Vector3(-1.9,1.19,3.3);
      camera.setTarget(new Vector3(0,.57,0));
    };
  `
}});
const script = bundle.outputFiles[0].text;
const browser = await chromium.launch({
  executablePath:process.env.CHROMIUM_PATH??'/usr/bin/chromium',
  args:['--use-angle=swiftshader','--enable-unsafe-swiftshader']
});
try {
  const page = await browser.newPage({viewport:{width:512,height:512},deviceScaleFactor:1});
  const errors = [];
  page.on('pageerror',error=>errors.push(error.message));
  await page.route('**/*',async route=>{
    switch(route.request().url()){
      case origin+'/':
        await route.fulfill({contentType:'text/html',body:'<!doctype html><title>Thư sinh · G1b</title><body style="margin:0;background:#182724"><canvas width="512" height="512" style="display:block"></canvas><script src="/bench.js" type="module"></script>'}); break;
      case origin+'/bench.js':
        await route.fulfill({contentType:'text/javascript',body:script}); break;
      case origin+'/scholar.glb':
        await route.fulfill({contentType:'model/gltf-binary',path:source}); break;
      default:
        await route.abort();
    }
  });
  await page.goto(origin);
  await page.waitForFunction(()=>window.inspection,{},{timeout:45_000});
  const report = await page.evaluate(()=>window.inspection);
  assert.equal(report.triangles,225_000);
  assert.equal(report.geometry,1);
  assert.equal(report.skeletons,0);
  assert.equal(report.animationGroups,0);
  for (const [name,rear] of [['three-quarter',false],['back',true]]) {
    await page.evaluate(async rear=>{
      window.orbit(rear);
      await new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve)));
    },rear);
    const png = await page.screenshot({path:fileURLToPath(new URL('babylon-'+name+'.png',output))});
    assert.ok(png.length>12_000);
  }
  assert.deepEqual(errors,[]);
  await writeFile(new URL('babylon-audit.json',output),JSON.stringify({...report,browser:browser.version()},null,2)+'\n');
  console.log(report);
} finally {
  await browser.close();
}
