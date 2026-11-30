import assert from 'node:assert/strict';
import {mkdir,writeFile} from 'node:fs/promises';
import {resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import {chromium} from '../toolchain/node_modules/playwright-core/index.mjs';

const origin=process.env.GR_ORIGIN??'http://127.0.0.1:4197';
const capture=process.argv.includes('--capture');
const quality=process.argv.find(value=>value.startsWith('--quality='))?.slice(10);
if(quality)assert.ok(['legacy','gr','quality'].includes(quality));
const motion=process.argv.find(value=>value.startsWith('--motion='))?.slice(9);
if(motion)assert.ok(['gr','gr2'].includes(motion),'Dùng --motion=gr hoặc --motion=gr2');
const evidence=process.env.GR_EVIDENCE?pathToFileURL(resolve(process.env.GR_EVIDENCE)+'/'):
  new URL('../toolchain/evidence/gr/',import.meta.url);
await mkdir(evidence,{recursive:true});
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH??'/usr/bin/chromium',args:['--disable-gpu']});
const problems=[];
const delay=ms=>new Promise(resolve=>setTimeout(resolve,ms));
const stage='[data-gr-trial][data-art=ready]';
const mode='[data-grove-graphics]';
const store=page=>page.evaluate(()=>localStorage.getItem('thien-menh.save'));

async function createPlayer(page,name){
  await page.locator('[name=name]').fill(name);
  await page.locator('[data-form=create] button.primary').click();
  await page.locator('.hud-dock [data-action=character]').waitFor();
}
async function openPaths(page){
  await page.locator('.hud-dock [data-action=character]').click();
  await page.locator('[data-action=profile-tab][data-id=paths]').click();
}
async function enter(page){
  await openPaths(page);
  await page.locator('[data-action=path-trial-gr]').click();
  await page.locator(stage).waitFor();
}
function watch(page){
  page.on('pageerror',error=>problems.push(error.message));
  page.on('response',r=>{if(r.status()>=400&&!r.url().endsWith('/favicon.ico'))problems.push(r.status()+' '+r.url());});
}
async function move(page,keys,ms){
  for(const key of keys)await page.keyboard.down(key);
  await delay(ms);
  for(const key of keys.toReversed())await page.keyboard.up(key);
}
async function waitFrames(page){
  await page.evaluate(()=>new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve))));
}

async function drawStats(page){
  return page.evaluate(()=>{
    const trace=globalThis.__grFrames.splice(0);
    return trace.filter(record=>record.alpha>.78);
  });
}
async function measureHeight(page,record){
  return page.evaluate(async record=>{
    const [x,y,w,h]=record.cell;
    const sprite=new Image();sprite.src=record.file;await sprite.decode();
    const sample=document.createElement('canvas');sample.width=w;sample.height=h;
    const ctx=sample.getContext('2d',{willReadFrequently:true});
    ctx.drawImage(sprite,x,y,w,h,0,0,w,h);
    const pixels=ctx.getImageData(0,0,w,h).data;
    let lo=h,hi=0;
    for(let y=0;y<h;y++)for(let x=0;x<w;x++)if(pixels[(y*w+x)*4+3]>110){lo=Math.min(lo,y);hi=Math.max(hi,y+1);}
    return {pose:record.file,px:Math.round((hi-lo)*record.height/h*record.scale*100)/100,scale:record.scale};
  },record);
}

async function beginCapture(page){
  await page.evaluate(()=>{
    const canvas=document.createElement('canvas');canvas.width=960;canvas.height=561;
    const ctx=canvas.getContext('2d');ctx.scale(.75,.75);
    const stream=canvas.captureStream(24);
    for(const track of globalThis.__grAudio?.getAudioTracks()??[])stream.addTrack(track);
    const mime=stream.getAudioTracks().length?'video/webm;codecs=vp8,opus':'video/webm;codecs=vp8';
    const recorder=new MediaRecorder(stream,{mimeType:mime,videoBitsPerSecond:3_600_000});
    const chunks=[];
    recorder.ondataavailable=event=>{if(event.data.size)chunks.push(event.data);};
    globalThis.__grStop=new Promise(resolve=>{
      recorder.onstop=async()=>{
        const reader=new FileReader();reader.onload=()=>resolve(reader.result.slice(reader.result.lastIndexOf(',')+1));
        reader.readAsDataURL(new Blob(chunks,{type:mime}));
      };
    });
    let pending,last=-Infinity;
    function frame(now){
      pending=requestAnimationFrame(frame);
      if(now-last<1000/24-1)return;
      last=now;
      const game=document.querySelector('[data-grove-canvas]'),scene=game?.closest('[data-gr-trial]');
      if(game?.width&&scene?.dataset.art==='ready'){
        ctx.drawImage(game,0,28,1280,720);
        ctx.fillStyle='#142b22';ctx.fillRect(0,0,1280,28);
        ctx.fillStyle='#f1daa9';ctx.font='600 14px system-ui';
        const message=scene.querySelector('[data-grove-status]').textContent;
        ctx.fillText('Thanh Trúc Lâm · '+(scene.dataset.graphics==='legacy'?'0.4.1':scene.dataset.graphics==='quality'?'GR2':scene.dataset.graphics.toUpperCase())+' · '+
          scene.querySelector('[data-grove-zoom]').textContent,15,19);
        ctx.textAlign='right';
        ctx.fillText('Thanh Vân '+scene.querySelector('[data-grove-health]').textContent+' HP   |   Thanh Lang '+
          scene.querySelector('[data-grove-foe-health]').textContent+'   |   '+scene.querySelector('[data-grove-chain-count]').textContent,1263,19);
        ctx.textAlign='left';
        if(globalThis.__motionChapter){
          ctx.fillStyle='#15271ee8';ctx.fillRect(12,38,530,31);
          ctx.fillStyle='#f4e4be';ctx.fillText(globalThis.__motionChapter,23,59);
        }
        if(message){
          ctx.fillStyle='#14251fdd';ctx.fillRect(12,713,Math.min(720,ctx.measureText(message).width+24),29);
          ctx.fillStyle='#f1daa9';ctx.fillText(message,23,733);
        }
      }
    }
    pending=requestAnimationFrame(frame);recorder.start(750);
    globalThis.__grEnd=()=>{cancelAnimationFrame(pending);recorder.stop();};
  });
}


async function motionScenario(page,mode,originalSave){
  const target=page.locator('[data-grove-foe-health]');
  const tell=page.locator('[data-grove-tell]');
  const status=page.locator('[data-grove-status]');
  const saveVideo=async()=>{
    const base64=await page.evaluate(()=>{__grEnd();return __grStop;});
    const movie=Buffer.from(base64,'base64');
    assert.equal(movie.subarray(0,4).toString('hex'),'1a45dfa3');
    await writeFile(new URL('motion-'+mode+'.webm',evidence),movie);
  };
  const chapter=text=>page.evaluate(text=>{globalThis.__motionChapter=text;},text);
  const position=()=>page.evaluate(()=>globalThis.__grArena.hero);
  const moveUntil=async(keys,axis,limit,below)=>{
    let failure;
    for(let attempt=0;attempt<3;attempt++){
      for(const key of keys)await page.keyboard.down(key);
      try{
        await page.waitForFunction(({axis,limit,below})=>below?__grArena.hero[axis]<limit:__grArena.hero[axis]>limit,
          {axis,limit,below},{timeout:2600,polling:32});
        return;
      }catch(error){failure=error;}
      finally{
        for(const key of keys.toReversed())await page.keyboard.up(key);
      }
    }
    throw new Error(keys.join('+')+' '+axis+' '+limit+' '+JSON.stringify(await page.evaluate(()=>__grArena)),{cause:failure});
  };
  assert.equal(await page.locator(stage).getAttribute('data-graphics'),mode);
  assert.equal(await target.textContent(),'25 / 25 HP');
  assert.equal(await page.locator('[data-grove-zoom]').getAttribute('aria-pressed'),'true');
  assert.deepEqual(await page.locator('[data-grove-skill]').evaluateAll(nodes=>nodes.map(node=>node.dataset.groveSkill)),
    ['strike','gale','leaf','dash','flash']);
  const scale=(await drawStats(page)).at(-1).scale;
  if(capture)await beginCapture(page);
  await chapter('01  •  Thế thủ, chạy và đổi hướng');
  await delay(725);
  await move(page,['Shift','KeyA'],210);
  await moveUntil(['Shift','KeyD'],'x',859,false);
  await moveUntil(['KeyW'],'y',568,true);
  await chapter('02  •  Chặn ở tảng đá, rồi vòng qua');
  await move(page,['KeyD'],365);
  const blocked=await position();
  const stoneClearance=Math.hypot(blocked.x-930,(blocked.y-567)/.72);
  assert.ok(stoneClearance>=40&&stoneClearance<59&&blocked.x<910,JSON.stringify(blocked));
  await moveUntil(['KeyW'],'y',524,true);
  await moveUntil(['Shift','KeyD'],'x',950,false);
  const passed=await position();
  assert.ok(passed.x>blocked.x+52&&passed.y<532,JSON.stringify({blocked,passed}));
  await moveUntil(['Shift','KeyA'],'x',561,true);
  await move(page,['KeyS'],95);
  await page.waitForFunction(()=>document.querySelector('[data-grove-skill=strike]').getAttribute('aria-disabled')==='false');
  await chapter('03  •  Hoành Trảm, Trực Thứ, Hồi Phong Trảm');
  await drawStats(page);
  const strikeAway=async()=>{
    const {hero,wolf}=await page.evaluate(()=>globalThis.__grArena);
    const key=wolf.x>hero.x?'KeyA':'KeyD';
    await page.keyboard.down(key);
    await page.keyboard.press('1');
    await page.keyboard.up(key);
  };
  await strikeAway();
  await delay(310);
  await strikeAway();
  await delay(452);
  await strikeAway();
  await delay(655);
  const forms=await drawStats(page);
  const frontContacts=[...new Set(forms.filter(row=>row.file.endsWith('gr2-contact.webp')).map(row=>row.cell[0]/436+3*row.cell[1]/364))];
  if(mode==='gr2')assert.deepEqual(frontContacts,[0,1,2]);
  assert.equal(await target.textContent(),'25 / 25 HP');
  await chapter('04  •  Nhìn báo đòn, lướt né và phản công');

  let avoided=false, countered=false;
  const attempts=[];
  for(let attempt=0;attempt<6&&!countered;attempt++){
    await page.waitForFunction(()=>document.querySelector('[data-grove-skill=dash]').getAttribute('aria-disabled')==='false',
      null,{timeout:5500});
    await tell.getByText(/Cắn|Vồ/).waitFor({state:'hidden',timeout:3500});
    await tell.getByText(/Cắn|Vồ/).waitFor({timeout:6500});
    const attack=await tell.textContent();
    await page.waitForFunction(()=>__grArena.wolf?.attack===1,null,{timeout:1250});
    if(attack.includes('Vồ'))await delay(52);
    const {hero,wolf}=await page.evaluate(()=>globalThis.__grArena);
    const dx=wolf.x-hero.x,dy=(wolf.y-hero.y)/.72;
    const keys=[];
    if(Math.abs(dx)>.38*Math.abs(dy))keys.push(dx<0?'KeyA':'KeyD');
    if(Math.abs(dy)>.38*Math.abs(dx))keys.push(dy<0?'KeyW':'KeyS');
    for(const key of keys)await page.keyboard.down(key);
    await page.keyboard.press('Space');
    for(const key of keys.toReversed())await page.keyboard.up(key);
    const dodged=await status.getByText(/Đã né/).waitFor({timeout:850}).then(()=>true,()=>false);
    if(!dodged){
      attempts.push({attack,dx,dy,result:await status.textContent(),hp:await target.textContent()});
      continue;
    }
    avoided=true;
    await page.waitForFunction(()=>document.querySelector('[data-grove-skill=strike]').getAttribute('aria-disabled')==='false',
      null,{timeout:1800});
    await page.keyboard.press('1');
    countered=await status.getByText(/Phản công trúng/).waitFor({timeout:950}).then(()=>true,()=>false);
    attempts.push({attack,dx,dy,dodged,countered,result:await status.textContent(),hp:await target.textContent()});
    if(!countered&&parseInt(await target.textContent())<25)break;
  }
  assert.ok(avoided&&countered,'Không xác nhận được chuỗi né và phản công thật '+JSON.stringify(attempts));
  const marks=await page.locator('[data-grove-chain-count]').textContent();
  assert.match(marks,/2 \/ 3/);
  for(let i=0;i<6&&await page.locator('[data-grove-result]').isHidden();i++){
    await page.keyboard.press(i===0?'2':'1');
    await delay(545);
  }
  await page.locator('[data-grove-result]').waitFor();
  const outcome=await page.locator('[data-grove-outcome]').textContent();
  assert.equal(outcome,'Bãi trúc đã yên');
  await delay(900);
  if(capture)await saveVideo();
  if(mode==='gr2'){
    for(const comparison of ['legacy','gr','gr2']){
      await page.locator('[data-grove-graphics='+comparison+']').click();
      assert.equal(await page.locator(stage).getAttribute('data-graphics'),comparison);
    }
  }
  await page.locator('.arena-utility [data-grove-back]').click();
  await page.locator('[data-action=path-trial-gr]').waitFor();
  assert.equal(await store(page),originalSave);
  return {mode,chromium:browser.version(),scale,stoneClearance,passed,frontContacts,avoided,countered,
    dodgeAttempts:attempts.length,marks,outcome,saveUnchanged:true};
}

async function qualityScenario(page,originalSave){
  await page.locator('[data-grove-graphics='+quality+']').click();
  await waitFrames(page);
  assert.equal(await page.locator(stage).getAttribute('data-graphics'),quality);
  const hp=page.locator('[data-grove-foe-health]');
  assert.equal(await hp.textContent(),'25 / 25 HP');
  assert.deepEqual(await page.locator('[data-grove-skill]').evaluateAll(nodes=>nodes.map(node=>node.dataset.groveSkill)),
    ['strike','dash']);
  const scale=(await drawStats(page)).at(-1).scale;
  if(capture)await beginCapture(page);
  await delay(450);
  await move(page,['Shift','KeyD'],280);
  await move(page,['Shift','KeyA'],480);
  const approach=async()=>{
    for(let i=0;i<10;i++){
      const {hero,wolf}=await page.evaluate(()=>__grArena);
      const dx=wolf.x-hero.x,dy=(wolf.y-hero.y)/.72;
      if(Math.hypot(dx,dy)<63)return;
      const keys=[];
      if(Math.abs(dx)>.4*Math.abs(dy))keys.push(dx<0?'KeyA':'KeyD');
      if(Math.abs(dy)>.4*Math.abs(dx))keys.push(dy<0?'KeyW':'KeyS');
      await move(page,keys,170);
    }
  };
  await approach();
  await drawStats(page);
  for(let i=0;i<4&&parseInt(await hp.textContent())===25;i++){
    await page.keyboard.press('1');
    await delay(595);
    if(parseInt(await hp.textContent())===25)await approach();
  }
  const remaining=parseInt(await hp.textContent());
  assert.ok(remaining<25);
  const strikes=await drawStats(page);
  const cels=new Set(strikes.filter(row=>row.file.endsWith('gr2-strike.webp')).map(row=>row.cell.slice(0,2).join(':')));
  if(quality==='quality')assert.ok(cels.size>=9, 'Thiếu các tư thế của Hoành Trảm');
  await page.keyboard.down('KeyS');
  await page.keyboard.press('Space');
  await page.keyboard.up('KeyS');
  await page.locator('[data-grove-skill=dash] [data-grove-cooldown]').getByText(/[1-9]/).waitFor();
  await delay(890);
  if(capture){
    const base64=await page.evaluate(()=>{__grEnd();return __grStop;});
    await writeFile(new URL('quality-'+quality+'.webm',evidence),Buffer.from(base64,'base64'));
  }
  await page.locator('.arena-utility [data-grove-back]').click();
  await page.locator('[data-action=path-trial-gr]').waitFor();
  assert.equal(await store(page),originalSave);
  return {mode:quality,scale,wolfHp:remaining,hoanhTramCels:cels.size,dash:true,saveUnchanged:true};
}

try{
  const page=await browser.newPage({viewport:{width:1280,height:720},deviceScaleFactor:1});
  watch(page);
  await page.addInitScript(()=>{
    const c=CanvasRenderingContext2D.prototype,draw=c.drawImage;
    globalThis.__grFrames=[];
    globalThis.__grArena={};
    let camera;
    c.drawImage=function(image,...args){
      const file=image.currentSrc||image.src;
      if(this.canvas.hasAttribute('data-grove-canvas')){
        const {a,e,f}=this.getTransform();
        if(file?.endsWith('/assets/grove/arena.webp'))camera={scale:a,x:e,y:f};
        if(camera&&args.length===8&&this.globalAlpha>.45){
          const hero=file?.includes('/assets/sword/')||image instanceof HTMLCanvasElement&&args[7]===99;
          const unit=hero?'hero':file?.includes('/assets/grove/wolf-')?'wolf':null;
          if(unit)__grArena[unit]={x:(e-camera.x)/camera.scale,y:(f-camera.y)/camera.scale,
            attack:unit==='wolf'&&file.endsWith('-attacks.webp')?Math.floor(args[0]/args[2])%4:-1};
        }
      }
      if(args.length===8&&file?.includes('/assets/sword/')&&this.canvas.hasAttribute('data-grove-canvas')){
        const {a,b,e,f}=this.getTransform();
        const list=globalThis.__grFrames;
        if(list.length>=1500)list.shift();
        list.push({file:new URL(file).pathname,cell:args.slice(0,4),height:args[7],scale:Math.hypot(a,b),
          x:e,y:f,alpha:this.globalAlpha,mirror:a<0});
      }
      return draw.call(this,image,...args);
    };
    const connect=AudioNode.prototype.connect;
    AudioNode.prototype.connect=function(target,...args){
      if(!globalThis.__grAudio&&target===this.context.destination&&this instanceof GainNode){
        const monitor=this.context.createMediaStreamDestination();
        connect.call(this,monitor);
        globalThis.__grAudio=monitor.stream;
      }
      return connect.call(this,target,...args);
    };
  });
  await page.goto(origin+(quality?'/?gr=3':motion==='gr2'?'/?gr=2':'/?gr=1'));
  await createPlayer(page,'Nghiệm thu GR');
  if(capture){
    await page.locator('.hud-dock [data-target=settings]').click();
    await page.locator('[data-action=sound]').click();
    await page.locator('#sidebar [data-target=home]').click();
  }
  const state=await store(page);
  await enter(page);
  if(quality){
    const output=await qualityScenario(page,state);
    assert.deepEqual(problems,[]);
    await writeFile(new URL('quality-'+quality+'.json',evidence),JSON.stringify(output,null,2)+'\n');
    console.log(JSON.stringify(output));
  }else if(motion){
    const output=await motionScenario(page,motion,state);
    assert.deepEqual(problems,[]);
    await writeFile(new URL('motion-'+motion+'.json',evidence),JSON.stringify(output,null,2)+'\n');
    console.log(JSON.stringify(output));
  }else{
  assert.equal(await page.locator('[data-grove-target]').count(),1);
  const opponents=await page.locator('[data-grove-target]').evaluateAll(nodes=>nodes.map(node=>node.dataset.groveTarget));
  assert.deepEqual(opponents,['wolf']);
  await delay(1400);
  await page.locator('[data-grove-graphics=legacy]').click();await waitFrames(page);
  const legacy=(await drawStats(page)).at(-1);
  assert.equal(legacy.file,'/assets/sword/teal-combat.webp');
  const baseline=await measureHeight(page,legacy);
  await page.screenshot({path:new URL('legacy.png',evidence).pathname});
  await page.locator('[data-grove-graphics=gr]').click();await waitFrames(page);
  const renewed=(await drawStats(page)).at(-1);
  assert.equal(renewed.file,'/assets/sword/gr-move.webp');
  const graphics=await measureHeight(page,renewed);
  assert.equal(graphics.scale,baseline.scale);
  assert.ok(graphics.px>=120&&graphics.px<=140);
  await page.screenshot({path:new URL('renewed.png',evidence).pathname});
  await page.locator('[data-grove-zoom]').click();await waitFrames(page);
  const overview=await measureHeight(page,(await drawStats(page)).at(-1));
  assert.ok(graphics.px-overview.px>30);
  await page.locator('[data-grove-zoom]').click();

  let recordedAt;
  if(capture){
    await beginCapture(page);
    recordedAt=performance.now();
    await delay(1300);
  }
  await drawStats(page);
  await move(page,['Shift','KeyD'],520);
  const right=await drawStats(page);
  await move(page,['Shift','KeyW','KeyA'],1450);
  const left=await drawStats(page);
  const run=new Set([...right,...left].map(item=>item.file+':'+item.cell.join(':')));
  assert.ok(run.size>=5,`Chạy và đổi hướng chỉ hiện ${run.size} ô`);
  assert.ok([...right,...left].some(item=>item.mirror)&&[...right,...left].some(item=>!item.mirror));

  await page.keyboard.press('Space');
  await delay(320);
  const dodge=await drawStats(page);
  assert.ok(dodge.some(item=>/gr-(action|rear)/.test(item.file)),'Thiếu ô né mới');
  await page.keyboard.press('1');
  await delay(480);
  await page.keyboard.press('1');
  await delay(530);
  const strike=await drawStats(page);
  assert.ok(strike.some(item=>/gr-(action|rear)/.test(item.file)),'Thiếu ô mã kiếm kích');
  const firstHP=await page.locator('[data-grove-foe-health]').textContent();
  if(capture)await delay(1700);
  await page.locator('[data-grove-graphics=legacy]').click();
  const switchedHP=await page.locator('[data-grove-foe-health]').textContent();
  // The HP may have decreased if an already queued windup ended during the click.
  assert.ok(parseInt(switchedHP)<=parseInt(firstHP));
  assert.equal(await page.locator(stage).getAttribute('data-graphics'),'legacy');
  if(capture)await delay(1600);
  await page.locator('[data-grove-graphics=gr]').click();
  if(capture)await delay(1200);
  for(let index=0;index<12&&await page.locator('[data-grove-result]').isHidden();index++){
    const tell=await page.locator('[data-grove-tell]').textContent();
    if(tell?.includes('Vồ')||tell?.includes('Cắn'))await page.keyboard.press('Space');
    await page.keyboard.press(index===3?'2':'1');
    await delay(capture?650:500);
  }
  const health=await page.locator('[data-grove-foe-health]').textContent();
  assert.ok(parseInt(health)<25,'Thanh Lang chưa nhận sát thương');
  await page.screenshot({path:new URL('combat.png',evidence).pathname});
  const resolved=await page.locator('[data-grove-result]').isVisible();
  assert.ok(resolved,'Bài thử chưa kết thúc trận');
  const result=await page.locator('[data-grove-outcome]').textContent();
  if(capture)await delay(1600);
  await page.locator('[data-grove-repeat]').click();
  await page.locator(stage).waitFor();
  assert.equal(await page.locator('[data-grove-foe-health]').textContent(),'25 / 25 HP');
  if(capture){
    await page.locator('[data-grove-zoom]').click();
    await page.locator('[data-grove-graphics=legacy]').click();
    await delay(1300);
    await move(page,['Shift','KeyA','KeyW'],1250);
    await page.keyboard.press('2');await delay(1400);
    await page.locator('[data-grove-graphics=gr]').click();
    await page.locator('[data-grove-zoom]').click();
    await move(page,['Shift','KeyS'],720);
    await page.keyboard.press('Space');await delay(1350);
    for(let n=0;n<6&&await page.locator('[data-grove-result]').isHidden();n++){
      await page.keyboard.press(n%2?'1':'2');await delay(720);
    }
    while(performance.now()-recordedAt<34_000){
      if(await page.locator('[data-grove-result]').isVisible()){
        await page.locator('[data-grove-repeat]').click();
        await page.locator(stage).waitFor();
      }
      await move(page,['Shift','KeyW','KeyA'],870);
      await page.keyboard.press('2');await delay(470);
      await page.keyboard.press('Space');await delay(400);
      await page.keyboard.press('1');await delay(670);
    }
    const base64=await page.evaluate(()=>{__grEnd();return __grStop;});
    const movie=Buffer.from(base64,'base64');
    assert.equal(movie.subarray(0,4).toString('hex'),'1a45dfa3','Thiếu đầu tệp WebM');
    await writeFile(new URL('gameplay.webm',evidence),movie);
  }
  await page.locator('[data-grove-back]').filter({visible:true}).first().click();
  await page.locator('[data-action=path-trial-gr]').waitFor();
  assert.equal(await store(page),state);
  await page.goto(origin);
  await openPaths(page);
  assert.equal(await page.locator('[data-action=path-trial-gr]').count(),0);
  assert.equal(await store(page),state);

  const mobile=await browser.newPage({viewport:{width:390,height:824},hasTouch:true,isMobile:true,reducedMotion:'reduce'});
  watch(mobile);
  await mobile.goto(origin+'/?gr=1');
  await createPlayer(mobile,'GR cảm ứng');
  await enter(mobile);
  await mobile.locator('[data-grove-graphics=legacy]').tap();
  await mobile.locator('[data-grove-graphics=gr]').tap();
  await mobile.locator('[data-grove-dir=right]').tap();
  await mobile.locator('[data-grove-skill=dash]').tap();
  assert.equal(await mobile.evaluate(()=>document.documentElement.scrollWidth),390);
  assert.equal(await mobile.locator(mode).count(),2);
  await mobile.screenshot({path:new URL('mobile.png',evidence).pathname});
  assert.deepEqual(problems,[]);
  const output={chromium:browser.version(),opponents,baseline,graphics,overview,runCels:run.size,
    dodgeCels:[...new Set(dodge.map(item=>item.file+':'+item.cell.join(':')))],strikeCels:[...new Set(strike.map(item=>item.file+':'+item.cell.join(':')))],
    wolfHp:health,result,replay:true,saveUnchanged:true,mobileWidth:390,gpu:'disabled',captured:capture};
  await writeFile(new URL('chromium.json',evidence),JSON.stringify(output,null,2)+'\n');
  console.log(JSON.stringify(output));
  }
}finally{await browser.close();}
