import assert from 'node:assert/strict';
import {spawn,spawnSync} from 'node:child_process';
import {once} from 'node:events';
import {mkdir,mkdtemp,rm,writeFile} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {fileURLToPath} from 'node:url';
import {SAVE_KEY} from '../game/storage.js';
import {serve} from './serve.js';
import {findBrowser} from './trinh-duyet.mjs';

function killProcess(proc){
  if(!proc)return;
  try{proc.stderr?.destroy();}catch{}
  if(proc.pid&&proc.exitCode===null){
    if(process.platform==='win32')spawnSync('taskkill',['/pid',String(proc.pid),'/T','/F'],{stdio:'ignore'});
    else try{proc.kill('SIGKILL');}catch{}
  }
  try{proc.unref();}catch{}
}

class CDP{
  constructor(ws){
    this.ws=ws;this.id=0;this.pending=new Map();this.handlers=new Map();
    const abortAll=reason=>{
      for(const [,slot] of this.pending)slot.reject(new Error(reason));
      this.pending.clear();
    };
    ws.addEventListener('close',()=>abortAll('CDP WebSocket đã đóng'));
    ws.addEventListener('error',()=>abortAll('CDP WebSocket gặp lỗi'));
    ws.addEventListener('message',event=>{
      const msg=JSON.parse(event.data);
      if(msg.id){
        const slot=this.pending.get(msg.id);
        if(!slot)return;
        this.pending.delete(msg.id);
        if(msg.error)slot.reject(new Error(msg.error.message));
        else slot.resolve(msg.result);
      }else if(msg.method){
        for(const fn of this.handlers.get(msg.method)??[])fn(msg.params);
      }
    });
  }
  on(method,fn){
    const list=this.handlers.get(method)??[];
    list.push(fn);
    this.handlers.set(method,list);
    return ()=>{
      const next=(this.handlers.get(method)??[]).filter(item=>item!==fn);
      if(next.length)this.handlers.set(method,next);
      else this.handlers.delete(method);
    };
  }
  onceEvent(method,timeout=12000){
    return new Promise((resolve,reject)=>{
      const off=this.on(method,params=>{clearTimeout(timer);off();resolve(params);});
      const timer=setTimeout(()=>{off();reject(new Error('Hết thời gian chờ sự kiện CDP: '+method));},timeout);
    });
  }
  send(method,params={},timeout=10000){
    const id=++this.id;
    return new Promise((resolve,reject)=>{
      const timer=setTimeout(()=>{this.pending.delete(id);reject(new Error('CDP timeout: '+method));},timeout);
      this.pending.set(id,{
        resolve:v=>{clearTimeout(timer);resolve(v);},
        reject:e=>{clearTimeout(timer);reject(e);}
      });
      this.ws.send(JSON.stringify({id,method,params}));
    });
  }
  async navigateAndWait(url){
    const loaded=this.onceEvent('Page.loadEventFired');
    await this.send('Page.navigate',{url});
    await loaded;
  }
  async reloadAndWait(){
    const loaded=this.onceEvent('Page.loadEventFired');
    await this.send('Page.reload',{});
    await loaded;
  }
  async pressKey(key,code,windowsVirtualKeyCode){
    const base={key,code,windowsVirtualKeyCode,nativeVirtualKeyCode:windowsVirtualKeyCode};
    const extra=key==='Enter'?{text:'\r',unmodifiedText:'\r'}:{};
    await this.send('Input.dispatchKeyEvent',{type:'keyDown',...base,...extra});
    await new Promise(r=>setTimeout(r,60));
    await this.send('Input.dispatchKeyEvent',{type:'keyUp',...base});
  }
  async eval(expression){
    const {result,exceptionDetails}=await this.send('Runtime.evaluate',{expression,awaitPromise:true,returnByValue:true});
    if(exceptionDetails)throw new Error(exceptionDetails.exception?.description||exceptionDetails.text||'Lỗi JS trên trang');
    return result.value;
  }
  async waitFor(expression,timeout=12000){
    const start=Date.now();
    while(Date.now()-start<timeout){
      try{
        const value=await this.eval(expression);
        if(value)return value;
      }catch(error){
        if(!/Execution context was destroyed|Cannot find context/i.test(String(error?.message??error)))throw error;
      }
      await new Promise(r=>setTimeout(r,80));
    }
    throw new Error('Hết thời gian chờ điều kiện: '+expression);
  }
  async setViewport(width,height,mobile=false){
    await this.send('Emulation.setDeviceMetricsOverride',{width,height,deviceScaleFactor:1,mobile});
    await new Promise(r=>setTimeout(r,200));
  }
  async capture(dir,filename){
    if(!dir)return;
    const {data}=await this.send('Page.captureScreenshot',{format:'png'});
    await writeFile(join(dir,filename),Buffer.from(data,'base64'));
  }
}

async function launchBrowser(executablePath,userDataDir){
  const args=[
    '--headless=new','--remote-debugging-port=0','--no-first-run','--no-default-browser-check',
    '--disable-gpu','--disable-extensions','--disable-background-networking','--disable-sync','--mute-audio',
    `--user-data-dir=${userDataDir}`,'about:blank'
  ];
  if(process.platform==='linux')args.push('--no-sandbox','--disable-dev-shm-usage');
  const proc=spawn(executablePath,args,{stdio:['ignore','ignore','pipe']});
  let ws;
  try{
    const wsUrl=await new Promise((resolve,reject)=>{
      let stderr='';
      const timer=setTimeout(()=>reject(new Error('Trình duyệt không mở cổng DevTools trong 15s.\n'+stderr)),15000);
      proc.stderr.on('data',chunk=>{
        stderr+=chunk.toString();
        const match=stderr.match(/DevTools listening on (ws:\/\/\S+)/);
        if(match){clearTimeout(timer);resolve(match[1]);}
      });
      proc.once('exit',code=>{clearTimeout(timer);reject(new Error('Trình duyệt thoát sớm (code '+code+').\n'+stderr));});
    });
    proc.stderr.resume();
    const browserOrigin=new URL(wsUrl).origin.replace(/^ws/,'http');
    const pages=await (await fetch(browserOrigin+'/json/list')).json();
    const target=pages.find(item=>item.type==='page'&&item.url==='about:blank')??pages.find(item=>item.type==='page')??await (await fetch(browserOrigin+'/json/new?about:blank',{method:'PUT'})).json();
    ws=new WebSocket(target.webSocketDebuggerUrl);
    await new Promise((resolve,reject)=>{
      ws.addEventListener('open',resolve,{once:true});
      ws.addEventListener('error',()=>reject(new Error('Không mở được WebSocket tới DevTools target')),{once:true});
    });
    return {proc,ws,wsUrl,cdp:new CDP(ws)};
  }catch(error){
    try{ws?.close();}catch{}
    killProcess(proc);
    throw error;
  }
}

const root=fileURLToPath(new URL('../dist/',import.meta.url));
const screenshotDir=process.env.SMOKE_SCREENSHOT_DIR||'';
if(screenshotDir)await mkdir(screenshotDir,{recursive:true});
const profileDir=await mkdtemp(join(tmpdir(),'thien-menh-smoke-'));
const server=serve({root,port:0});
const errors=[];
let browser;
let step='khởi động máy chủ dist/';
const trace=name=>{step=name;if(process.env.SMOKE_TRACE)console.error('[smoke]',name);};

try{
  trace('khởi động máy chủ dist/');
  if(!server.listening)await once(server,'listening');
  const origin='http://127.0.0.1:'+server.address().port;
  const executable=findBrowser();
  trace('khởi chạy trình duyệt '+executable);
  browser=await launchBrowser(executable,profileDir);
  const {cdp}=browser;
  trace('bật CDP domains');
  await cdp.send('Page.enable');
  await cdp.send('Runtime.enable');
  await cdp.send('Network.enable');
  await cdp.send('Emulation.setEmulatedMedia',{features:[{name:'prefers-reduced-motion',value:'reduce'}]});

  cdp.on('Runtime.exceptionThrown',p=>errors.push('PageError: '+(p.exceptionDetails.exception?.description||p.exceptionDetails.text)));
  cdp.on('Runtime.consoleAPICalled',p=>{
    if(p.type==='error')errors.push('ConsoleError: '+p.args.map(a=>a.value??a.description).join(' '));
  });
  cdp.on('Network.responseReceived',p=>{
    if(p.response.url.startsWith(origin+'/')&&p.response.status>=400){
      errors.push('HTTP '+p.response.status+' '+new URL(p.response.url).pathname);
    }
  });
  cdp.on('Network.loadingFailed',p=>{
    if(p.errorText&&p.errorText!=='net::ERR_ABORTED')errors.push('NetworkFail: '+p.errorText);
  });

  trace('mở bản dựng 1366x768 và tạo hồ sơ mới');
  await cdp.setViewport(1366,768,false);
  await cdp.navigateAndWait(origin+'/');
  await cdp.waitFor(`Boolean(document.querySelector('[data-form="create"] [name="name"]'))`);
  await cdp.eval(`(() => {
    const input = document.querySelector('[data-form="create"] [name="name"]');
    input.value = 'Lữ khách kiểm thử';
    document.querySelector('[data-form="create"] button.primary').click();
  })()`);
  await cdp.waitFor(`Boolean(document.querySelector('.village-canvas') && document.querySelector('.hud-dock'))`);
  await new Promise(r=>setTimeout(r,350));
  const villageDesktop=await cdp.eval(`({
    overflowX: document.documentElement.scrollWidth > window.innerWidth + 1,
    overflowY: document.documentElement.scrollHeight > window.innerHeight + 2,
    artAlertHidden: document.querySelector('[data-world-art-alert]')?.hidden === true,
    saveName: JSON.parse(localStorage.getItem('${SAVE_KEY}')).profile.name
  })`);
  assert.equal(villageDesktop.saveName,'Lữ khách kiểm thử');
  assert.equal(villageDesktop.overflowX,false,'Làng 1366x768 bị tràn ngang');
  assert.equal(villageDesktop.overflowY,false,'Làng 1366x768 bị tràn dọc');
  assert.equal(villageDesktop.artAlertHidden,true,'Cảnh báo lỗi tải ảnh Làng không được hiện khi tài sản hợp lệ');
  await cdp.capture(screenshotDir,'01-desktop-village.png');

  async function runVillageNavChecks(label,mobile=false){
    trace(`kiểm tra điều hướng click trong Ngắm cảnh (${label}): sát sạp hàng, sau vật cản, đổi đích giữa đường, chỗ bị chặn, tải lại ngay`);
    await cdp.eval(`document.querySelector('[data-action="world-scenic"]').click()`);
    await cdp.waitFor(`document.querySelector('.village-world')?.dataset.view==='scenic'`);

    const readPos=()=>cdp.eval(`(()=>{
      const key=Object.keys(localStorage).find(k=>k.startsWith('thien-menh.position.'));
      return key?JSON.parse(localStorage.getItem(key)):{x:11.5,y:13.5};
    })()`);

    async function mapGroundToScreen(from,to){
      return cdp.eval(`(async()=>{
        const {project}=await import('/ui/world/layout.js');
        const {panCamera}=await import('/ui/world/movement.js');
        const canvas=document.querySelector('.village-canvas'),r=canvas.getBoundingClientRect();
        const from=${JSON.stringify(from)},to=${JSON.stringify(to)};
        const focus=project(from.x,from.y),zoom=Math.max(.62,.54,r.width/2530,r.height/1510);
        const drift=Math.min(Math.abs(focus.x)*.55,r.width*.25/zoom)*Math.sign(focus.x);
        const aim={x:focus.x-drift,y:focus.y*.55+202};
        const camera=panCamera(focus,aim,r.width,r.height,zoom,100);
        const target=project(to.x,to.y);
        const x=r.left+r.width/2+(target.x-camera.x)*zoom;
        const y=r.top+r.height*.52+(target.y-camera.y)*zoom;
        return {x,y,hit:document.elementFromPoint(x,y)===canvas};
      })()`);
    }

    async function clickGround(from,to){
      await new Promise(r=>setTimeout(r,850));
      const pt=await mapGroundToScreen(from,to);
      assert.equal(pt.hit,true,`Điểm đích (${to.x},${to.y}) ở ${label} phải nằm trên canvas thực: ${JSON.stringify(pt)}`);
      await cdp.send('Input.dispatchMouseEvent',{type:'mousePressed',x:pt.x,y:pt.y,button:'left',clickCount:1});
      await cdp.send('Input.dispatchMouseEvent',{type:'mouseReleased',x:pt.x,y:pt.y,button:'left',clickCount:1});
      return pt;
    }

    async function waitArrival(to,tol=.08){
      await cdp.waitFor(`(()=>{
        const key=Object.keys(localStorage).find(k=>k.startsWith('thien-menh.position.'));
        const p=key?JSON.parse(localStorage.getItem(key)):null;
        return p&&Math.hypot(p.x-${to.x},p.y-${to.y})<${tol};
      })()`,12000);
      return readPos();
    }

    // 1. Nhấn sát sạp hàng (từ vị trí hiện tại)
    const start=await readPos();
    const nearMarket={x:8.7,y:14.3};
    await clickGround(start,nearMarket);
    const atMarket=await waitArrival(nearMarket);
    if(!mobile)await cdp.capture(screenshotDir,'01b-village-click-market.png');

    // 2. Nhấn sau vật cản (phía sau sạp hàng x=7.3, y=14.5, r=1.05 -> bắt buộc vòng tránh)
    const behindMarket={x:5.9,y:14.6};
    await clickGround(atMarket,behindMarket);
    const atBehind=await waitArrival(behindMarket);

    // 3. Đổi đích giữa đường: nhấn về tâm thôn (11.5, 13.5), giữa chừng đổi sang điểm trống (9.8, 15.2)
    const midDest={x:11.5,y:13.5};
    const midSwitch={x:9.8,y:15.2};
    await new Promise(r=>setTimeout(r,850));
    const ptFar=await mapGroundToScreen(atBehind,midDest);
    const ptSwitch=await mapGroundToScreen(atBehind,midSwitch);
    assert.equal(ptFar.hit&&ptSwitch.hit,true,`Điểm đổi đích ở ${label} phải nằm trên canvas`);
    await cdp.send('Input.dispatchMouseEvent',{type:'mousePressed',x:ptFar.x,y:ptFar.y,button:'left',clickCount:1});
    await cdp.send('Input.dispatchMouseEvent',{type:'mouseReleased',x:ptFar.x,y:ptFar.y,button:'left',clickCount:1});
    await new Promise(r=>setTimeout(r,180));
    await cdp.send('Input.dispatchMouseEvent',{type:'mousePressed',x:ptSwitch.x,y:ptSwitch.y,button:'left',clickCount:1});
    await cdp.send('Input.dispatchMouseEvent',{type:'mouseReleased',x:ptSwitch.x,y:ptSwitch.y,button:'left',clickCount:1});
    const afterSwitch=await waitArrival(midSwitch,.45);
    assert.ok(Math.hypot(afterSwitch.x-midDest.x,afterSwitch.y-midDest.y)>1.2,`Đổi đích giữa đường ở ${label} không được đi tới đích cũ`);

    // 4. Nhấn chỗ không tới được (giữa vật cản sạp hàng 7.3, 14.5): giữ chân trên đất hợp lệ, không kẹt
    await clickGround(afterSwitch,{x:7.3,y:14.5});
    await new Promise(r=>setTimeout(r,650));
    const afterBlocked=await readPos();
    const blockedWalkable=await cdp.eval(`(async()=>{const {walkable}=await import('/ui/world/movement.js');return walkable(${JSON.stringify(afterBlocked)});})()`);
    assert.equal(blockedWalkable,true,`Nhấn vào vật cản ở ${label} phải giữ nhân vật trên ô đi được`);

    // 5. Đi về điểm đích cuối rồi tải lại trang NGAY KHI TỚI NƠI để xác nhận đã lưu chính xác đích cuối
    const reloadTarget={x:11.5,y:13.5};
    await clickGround(afterBlocked,reloadTarget);
    await waitArrival(reloadTarget);
    await cdp.reloadAndWait();
    await cdp.waitFor(`Boolean(document.querySelector('.village-canvas'))`);
    const persisted=await readPos();
    assert.ok(Math.hypot(persisted.x-reloadTarget.x,persisted.y-reloadTarget.y)<.08,`Tải lại ngay khi tới nơi ở ${label} phải giữ đúng đích cuối: ${JSON.stringify(persisted)}`);
  }

  await runVillageNavChecks('1366x768',false);

  trace('kiểm tra tương tác bàn phím (WASD, Escape), mở bảng địa điểm và hoàn thành mục tiêu');
  const beforeKey=await cdp.eval(`(()=>{const k=Object.keys(localStorage).find(x=>x.startsWith('thien-menh.position.'));return k?JSON.parse(localStorage.getItem(k)):{x:11.5,y:13.5};})()`);
  await cdp.send('Input.dispatchKeyEvent',{type:'keyDown',key:'w',code:'KeyW',windowsVirtualKeyCode:87,nativeVirtualKeyCode:87});
  await new Promise(r=>setTimeout(r,700));
  await cdp.send('Input.dispatchKeyEvent',{type:'keyUp',key:'w',code:'KeyW',windowsVirtualKeyCode:87,nativeVirtualKeyCode:87});
  const afterKey=await cdp.eval(`(()=>{const k=Object.keys(localStorage).find(x=>x.startsWith('thien-menh.position.'));return k?JSON.parse(localStorage.getItem(k)):null;})()`);
  assert.ok(afterKey&&Math.hypot(afterKey.x-beforeKey.x,afterKey.y-beforeKey.y)>.05,'Đi bằng phím W phải làm nhân vật dịch chuyển');
  for(const placeTarget of ['tasks','home','forge','market','elder']){
    const btnSel=`.hud-dock [data-target="${placeTarget}"]`;
    const exists=await cdp.eval(`Boolean(document.querySelector('${btnSel}'))`);
    if(exists){
      await cdp.eval(`document.querySelector('${btnSel}').click()`);
      await cdp.waitFor(`Boolean(document.querySelector('#village-panel[open]'))`);
      await cdp.eval(`document.querySelector('#village-panel [data-action="close-world"]').click()`);
      await cdp.waitFor(`!document.querySelector('#village-panel')?.open`);
    }
  }
  await cdp.eval(`document.querySelector('.hud-dock [data-target="tasks"]').click()`);
  await cdp.waitFor(`Boolean(document.querySelector('#village-panel[open] [data-action="add"]'))`);
  await cdp.eval(`document.querySelector('#village-panel [data-action="add"]').click()`);
  await cdp.waitFor(`Boolean(document.querySelector('#dialog[open] [data-form="task"] [name="title"]'))`);
  await cdp.pressKey('Escape','Escape',27);
  await cdp.waitFor(`!document.querySelector('#dialog')?.open`);
  await cdp.eval(`document.querySelector('#village-panel [data-action="add"]').click()`);
  await cdp.waitFor(`Boolean(document.querySelector('#dialog[open] [data-form="task"] [name="title"]'))`);
  await cdp.eval(`(() => {
    const form = document.querySelector('#dialog [data-form="task"]');
    form.querySelector('[name="title"]').value = 'Đọc 10 trang sách';
    form.requestSubmit();
  })()`);
  await cdp.waitFor(`document.querySelector('#village-panel')?.textContent.includes('Đọc 10 trang sách')`);
  await cdp.eval(`document.querySelector('#village-panel [data-action="complete"]').click()`);
  await cdp.waitFor(`Boolean(document.querySelector('#village-panel .task-done'))`);
  await cdp.eval(`document.querySelector('#village-panel [data-action="close-world"]').click()`);
  await cdp.waitFor(`!document.querySelector('#village-panel')?.open`);
  await cdp.waitFor(`Boolean(document.querySelector('#dialog[open] #chapter-title'))`);
  await cdp.waitFor(`(JSON.parse(localStorage.getItem('${SAVE_KEY}')||'{}').tuHanh?.story?.read?.length||0) >= 1`);
  await cdp.eval(`document.querySelector('#dialog [data-action="close"]').click()`);
  await cdp.waitFor(`!document.querySelector('#dialog')?.open`);

  trace('kiểm tra Thử Kiếm đạo (giải mã nền/quái và hồi chiêu không đổi bản lưu)');
  const savedBeforeTrial=await cdp.eval(`localStorage.getItem('${SAVE_KEY}')`);
  await cdp.eval(`document.querySelector('.hud-dock [data-action="character"]').click()`);
  await cdp.waitFor(`Boolean(document.querySelector('[data-action="profile-tab"][data-id="paths"]'))`);
  await cdp.eval(`document.querySelector('[data-action="profile-tab"][data-id="paths"]').click()`);
  await cdp.waitFor(`Boolean(document.querySelector('[data-action="path-trial"][data-id="sword"]'))`);
  await cdp.eval(`document.querySelector('[data-action="path-trial"][data-id="sword"]').click()`);
  await cdp.waitFor(`document.querySelector('.grove-combat')?.dataset.art === 'ready'`,15000);
  await cdp.eval(`document.querySelector('[data-grove-skill="dash"]').click()`);
  await cdp.waitFor(`/^[1-9]/.test(document.querySelector('[data-grove-skill="dash"] [data-grove-cooldown]')?.textContent?.trim()||'')`);
  await cdp.capture(screenshotDir,'02-desktop-trial.png');
  await cdp.eval(`document.querySelector('.arena-utility [data-grove-back]').click()`);
  await cdp.waitFor(`Boolean(document.querySelector('#village-panel[open]'))`);
  await cdp.eval(`document.querySelector('#village-panel [data-action="close-world"]').click()`);
  await cdp.waitFor(`!document.querySelector('#village-panel')?.open`);
  assert.equal(await cdp.eval(`localStorage.getItem('${SAVE_KEY}')`),savedBeforeTrial,'Thử Kiếm đạo không được sửa bản lưu thật');

  trace('kiểm tra Khám phá (đã ẩn combat-sandbox) và Dạo Thanh Trúc Lâm 1366x768');
  await cdp.eval(`document.querySelector('.hud-dock [data-target="map"]').click()`);
  await cdp.waitFor(`Boolean(document.querySelector('.grove-entrance'))`);
  const hasSandboxLink=await cdp.eval(`Boolean(document.querySelector('a[href*="combat-sandbox"]'))`);
  assert.equal(hasSandboxLink,false,'Giao diện người chơi không được chứa liên kết combat-sandbox.html');
  await cdp.eval(`document.querySelector('[data-target="explore"]').click()`);
  await cdp.waitFor(`Boolean(document.querySelector('[data-explore-canvas]'))`);
  await new Promise(r=>setTimeout(r,400));
  const trailDesktop=await cdp.eval(`({
    overflowX: document.documentElement.scrollWidth > window.innerWidth + 1,
    overflowY: document.documentElement.scrollHeight > window.innerHeight + 2,
    artAlertHidden: document.querySelector('[data-trail-art-alert]')?.hidden === true
  })`);
  assert.equal(trailDesktop.overflowX,false,'Lối dạo 1366x768 bị tràn ngang');
  assert.equal(trailDesktop.overflowY,false,'Lối dạo 1366x768 bị tràn dọc cắt dòng hướng dẫn');
  assert.equal(trailDesktop.artAlertHidden,true,'Cảnh báo lỗi tải ảnh Lối dạo không được hiện khi tài sản hợp lệ');
  await cdp.capture(screenshotDir,'03-desktop-trail.png');

  trace('kiểm tra Cài đặt (gọn trong khung thẻ, chỉ hiện mốc backup có dữ liệu)');
  await cdp.eval(`document.querySelector('.trail-dock [data-target="home"]').click()`);
  await cdp.waitFor(`Boolean(document.querySelector('.hud-dock [data-target="settings"]'))`);
  await cdp.eval(`document.querySelector('.hud-dock [data-target="settings"]').click()`);
  await cdp.waitFor(`Boolean(document.querySelector('.backup-archive'))`);
  const settingsCheck=await cdp.eval(`(() => {
    const card = document.querySelector('main section.panel.block');
    const buttons = [...document.querySelectorAll('main button[data-action$="-backup"], main button[data-action="export"], main button[data-action="import"], main button[data-action="previous"]')];
    const orphan = buttons.some(btn => !card.contains(btn));
    const oldBackupCount = document.querySelectorAll('main button[data-action$="-backup"]').length;
    return {orphan, oldBackupCount};
  })()`);
  assert.equal(settingsCheck.orphan,false,'Có nút sao lưu nằm ngoài khung thẻ Cài đặt');
  assert.equal(settingsCheck.oldBackupCount,0,'Hồ sơ mới không được hiển thị các nút sao lưu bản cũ rỗng');
  await cdp.capture(screenshotDir,'04-desktop-settings.png');

  trace('kiểm tra Mobile 390x844 (Làng, Biểu mẫu 1 cột, Lối dạo) & 375x667 & 320x720');
  await cdp.setViewport(390,844,true);
  await cdp.eval(`document.querySelector('nav [data-target="home"]').click()`);
  await cdp.waitFor(`Boolean(document.querySelector('.village-canvas'))`);
  await new Promise(r=>setTimeout(r,300));
  const villageMobile=await cdp.eval(`(() => {
    const dockButtons = [...document.querySelectorAll('.hud-dock button')].map(b => b.getBoundingClientRect());
    return {
      overflowX: document.documentElement.scrollWidth > window.innerWidth + 1,
      overflowY: document.documentElement.scrollHeight > window.innerHeight + 2,
      count: dockButtons.length,
      allVisible: dockButtons.every(r => r.left >= 0 && r.right <= window.innerWidth + 1 && r.bottom <= window.innerHeight + 1 && r.width >= 44 && r.height >= 44)
    };
  })()`);
  assert.equal(villageMobile.overflowX,false,'Làng 390x844 bị tràn ngang');
  assert.equal(villageMobile.overflowY,false,'Làng 390x844 bị tràn dọc');
  assert.equal(villageMobile.count,7);
  assert.equal(villageMobile.allVisible,true,'Thanh dock 7 nút ở Làng 390x844 bị cắt hoặc nhỏ hơn 44x44px');
  await cdp.capture(screenshotDir,'05-mobile-village.png');
  await runVillageNavChecks('390x844',true);

  await cdp.setViewport(375,667,true);
  const villageShort=await cdp.eval(`(() => {
    const dockButtons = [...document.querySelectorAll('.hud-dock button')].map(b => b.getBoundingClientRect());
    return {
      overflowX: document.documentElement.scrollWidth > window.innerWidth + 1,
      allSized: dockButtons.every(r => r.width >= 44 && r.height >= 44)
    };
  })()`);
  assert.equal(villageShort.overflowX,false,'Làng 375x667 bị tràn ngang');
  assert.equal(villageShort.allSized,true,'Nút dock Làng 375x667 nhỏ hơn 44x44px');

  await cdp.setViewport(390,844,true);
  await cdp.eval(`document.querySelector('.hud-dock [data-target="tasks"]').click()`);
  await cdp.waitFor(`Boolean(document.querySelector('#village-panel[open] [data-action="add"]'))`);
  await cdp.eval(`document.querySelector('#village-panel [data-action="add"]').click()`);
  await cdp.waitFor(`Boolean(document.querySelector('#dialog[open] .form-grid'))`);
  const formMobile=await cdp.eval(`(() => {
    const grid = document.querySelector('#dialog .form-grid');
    const cols = getComputedStyle(grid).gridTemplateColumns.trim().split(/\\s+/).length;
    return {cols, overflowX: document.documentElement.scrollWidth > window.innerWidth + 1};
  })()`);
  assert.equal(formMobile.cols,1,'Form tạo mục tiêu 390x844 phải xếp 1 cột');
  assert.equal(formMobile.overflowX,false,'Form tạo mục tiêu 390x844 bị tràn ngang');
  await cdp.capture(screenshotDir,'06-mobile-form.png');

  await cdp.setViewport(320,720,true);
  const formNarrow=await cdp.eval(`(() => {
    const grid = document.querySelector('#dialog .form-grid');
    const cols = getComputedStyle(grid).gridTemplateColumns.trim().split(/\\s+/).length;
    return {cols, overflowX: document.documentElement.scrollWidth > window.innerWidth + 1};
  })()`);
  assert.equal(formNarrow.cols,1,'Form tạo mục tiêu 320x720 phải xếp 1 cột');
  assert.equal(formNarrow.overflowX,false,'Form tạo mục tiêu 320x720 bị tràn ngang');

  await cdp.setViewport(390,844,true);
  await cdp.eval(`document.querySelector('#dialog [data-action="close"]').click(); document.querySelector('#village-panel [data-action="close-world"]').click();`);
  await cdp.waitFor(`!document.querySelector('#dialog')?.open && !document.querySelector('#village-panel')?.open`);

  await cdp.eval(`document.querySelector('.hud-dock [data-target="map"]').click()`);
  await cdp.waitFor(`Boolean(document.querySelector('[data-target="explore"]'))`);
  await cdp.eval(`document.querySelector('[data-target="explore"]').click()`);
  await cdp.waitFor(`Boolean(document.querySelector('[data-explore-canvas]'))`);
  await new Promise(r=>setTimeout(r,300));
  const trailMobile=await cdp.eval(`(() => {
    const h1 = document.querySelector('.trail-map-head h1').getBoundingClientRect();
    return {
      overflowX: document.documentElement.scrollWidth > window.innerWidth + 1,
      overflowY: document.documentElement.scrollHeight > window.innerHeight + 2,
      titleInside: h1.right <= window.innerWidth + 1,
      artAlertHidden: document.querySelector('[data-trail-art-alert]')?.hidden === true
    };
  })()`);
  assert.equal(trailMobile.overflowX,false,'Lối dạo 390x844 bị tràn ngang');
  assert.equal(trailMobile.overflowY,false,'Lối dạo 390x844 bị tràn dọc');
  assert.equal(trailMobile.titleInside,true,'Tiêu đề Thanh Trúc Lâm bị cắt mép phải trên 390x844');
  assert.equal(trailMobile.artAlertHidden,true,'Cảnh báo lỗi tải ảnh Lối dạo mobile không được hiện khi tài sản hợp lệ');
  await cdp.capture(screenshotDir,'07-mobile-trail.png');

  trace('tải lại trang và xác minh bảo toàn dữ liệu');
  await cdp.setViewport(1366,768,false);
  await cdp.reloadAndWait();
  await cdp.waitFor(`Boolean(document.querySelector('.hud-profile'))`);
  const afterReload=await cdp.eval(`({
    name: JSON.parse(localStorage.getItem('${SAVE_KEY}')).profile.name,
    raw: localStorage.getItem('${SAVE_KEY}')
  })`);
  assert.equal(afterReload.name,'Lữ khách kiểm thử');
  assert.equal(afterReload.raw,savedBeforeTrial);
  assert.deepEqual(errors,[],'Phát hiện lỗi console/HTTP: '+errors.join('; '));

  const info=await (await fetch(new URL(browser.wsUrl).origin.replace(/^ws/,'http')+'/json/version')).json();
  try{await browser?.cdp?.send('Browser.close',{},2000);}catch{}
  try{browser?.ws?.close();}catch{}
  killProcess(browser?.proc);
  browser=null;

  async function runLampLoop(width,height){
    const lampProfile=await mkdtemp(join(tmpdir(),`thien-menh-m1-${width}x${height}-`));
    const lampErrors=[];
    let lampBrowser;
    try{
      trace(`M1 Vòng Ngọn Đèn (${width}x${height}, hồ sơ sạch)`);
      lampBrowser=await launchBrowser(executable,lampProfile);
      const {cdp:m1}=lampBrowser;
      await m1.send('Page.enable');
      await m1.send('Runtime.enable');
      await m1.send('Network.enable');
      m1.on('Runtime.exceptionThrown',p=>lampErrors.push('PageError: '+(p.exceptionDetails.exception?.description||p.exceptionDetails.text)));
      m1.on('Runtime.consoleAPICalled',p=>{
        if(p.type==='error')lampErrors.push('ConsoleError: '+p.args.map(a=>a.value??a.description).join(' '));
      });
      m1.on('Network.responseReceived',p=>{
        if(p.response.url.startsWith(origin+'/')&&p.response.status>=400){
          lampErrors.push('HTTP '+p.response.status+' '+new URL(p.response.url).pathname);
        }
      });
      m1.on('Network.loadingFailed',p=>{
        if(p.errorText&&p.errorText!=='net::ERR_ABORTED')lampErrors.push('NetworkFail: '+p.errorText);
      });

      await m1.setViewport(width,height,false);
      await m1.navigateAndWait(origin+'/');
      await m1.waitFor(`Boolean(document.querySelector('[data-form="create"] [name="name"]'))`);
      await m1.eval(`(() => {
        const input = document.querySelector('[data-form="create"] [name="name"]');
        input.value = 'Lữ khách Ngọn Đèn';
        document.querySelector('[data-form="create"] button.primary').click();
      })()`);
      await m1.waitFor(`Boolean(document.querySelector('.village-canvas') && document.querySelector('#quick-title'))`);
      await m1.eval(`document.querySelector('#quick-title').focus()`);
      await m1.send('Input.insertText',{text:'Đọc 20 trang sách'});
      await m1.pressKey('Enter','Enter',13);
      await m1.waitFor(`document.querySelector('.hud-quest-button')?.textContent?.includes('Đọc 20 trang sách')`);
      await m1.eval(`document.querySelector('.hud-quest-button').click()`);
      await new Promise(r=>setTimeout(r,2800));
      await m1.waitFor(`Boolean(document.querySelector('#dialog[open] .story-page #chapter-title'))`,6000);
      await m1.waitFor(`(JSON.parse(localStorage.getItem('${SAVE_KEY}')||'{}').tuHanh?.story?.read?.length||0) >= 1`,5000);

      const opened=await m1.eval(`(() => {
        const raw = localStorage.getItem('${SAVE_KEY}');
        const save = JSON.parse(raw);
        return {
          title: document.querySelector('#dialog[open] #chapter-title')?.textContent?.trim() || '',
          openLen: save.tuHanh?.story?.open?.length ?? 0,
          taskGrants: Object.values(save.grants || {}).filter(g => g.type === 'task').length,
          raw
        };
      })()`);
      assert.equal(opened.title,'Ngọn đèn thứ ba mươi bảy',`Hộp đọc chương (${width}x${height}) phải mở tiêu đề đúng`);
      assert.equal(opened.openLen,1,`tuHanh.story.open (${width}x${height}) phải dài 1`);
      assert.ok(opened.taskGrants>=1,`grants (${width}x${height}) phải có >= 1 lượt type 'task'`);
      await m1.capture(screenshotDir,`m1-${width}x${height}-chapter.png`);

      await m1.eval(`document.querySelector('#dialog [data-action="close"]').click()`);
      await m1.waitFor(`!document.querySelector('#dialog')?.open`);
      await m1.reloadAndWait();
      await m1.waitFor(`Boolean(document.querySelector('.village-canvas') && document.querySelector('[data-action="story"]'))`);

      const reloaded=await m1.eval(`(() => {
        const btn = document.querySelector('[data-action="story"]');
        const rect = btn?.getBoundingClientRect();
        const raw = localStorage.getItem('${SAVE_KEY}');
        const save = JSON.parse(raw);
        return {
          raw,
          openLen: save.tuHanh?.story?.open?.length ?? 0,
          taskGrants: Object.values(save.grants || {}).filter(g => g.type === 'task').length,
          storyVisible: Boolean(btn && rect && rect.width > 0 && rect.height > 0 && btn.textContent.includes('Truyện'))
        };
      })()`);
      assert.equal(reloaded.raw,opened.raw,`Dữ liệu lưu (${width}x${height}) phải còn nguyên sau F5`);
      assert.equal(reloaded.openLen,1);
      assert.ok(reloaded.taskGrants>=1);
      assert.equal(reloaded.storyVisible,true,`Nút Truyện phải hiện sau F5 (${width}x${height})`);
      assert.deepEqual(lampErrors,[],`Lỗi console/HTTP ở kịch bản M1 ${width}x${height}: `+lampErrors.join('; '));
      await m1.capture(screenshotDir,`m1-${width}x${height}-reloaded.png`);
    }finally{
      try{await lampBrowser?.cdp?.send('Browser.close',{},2000);}catch{}
      try{lampBrowser?.ws?.close();}catch{}
      killProcess(lampBrowser?.proc);
      await new Promise(r=>setTimeout(r,200));
      await rm(lampProfile,{recursive:true,force:true}).catch(()=>{});
    }
  }

  await runLampLoop(1920,1080);
  await runLampLoop(1366,768);

  async function runHoursLoop(){
    const hoursProfile=await mkdtemp(join(tmpdir(),'thien-menh-m15-hours-'));
    const hoursServer=serve({root,port:4176});
    const hoursErrors=[];
    let hoursBrowser;
    try{
      trace('M1.5 Ghi giờ hoàn thành (1920x1080, hồ sơ sạch, cổng 4176)');
      if(!hoursServer.listening)await once(hoursServer,'listening');
      const hoursOrigin='http://127.0.0.1:4176';
      hoursBrowser=await launchBrowser(executable,hoursProfile);
      const {cdp:m15}=hoursBrowser;
      await m15.send('Page.enable');
      await m15.send('Runtime.enable');
      await m15.send('Network.enable');
      m15.on('Runtime.exceptionThrown',p=>hoursErrors.push('PageError: '+(p.exceptionDetails.exception?.description||p.exceptionDetails.text)));
      m15.on('Runtime.consoleAPICalled',p=>{
        if(p.type==='error')hoursErrors.push('ConsoleError: '+p.args.map(a=>a.value??a.description).join(' '));
      });
      m15.on('Network.responseReceived',p=>{
        if(p.response.url.startsWith(hoursOrigin+'/')&&p.response.status>=400){
          hoursErrors.push('HTTP '+p.response.status+' '+new URL(p.response.url).pathname);
        }
      });
      m15.on('Network.loadingFailed',p=>{
        if(p.errorText&&p.errorText!=='net::ERR_ABORTED')hoursErrors.push('NetworkFail: '+p.errorText);
      });

      await m15.setViewport(1920,1080,false);
      await m15.navigateAndWait(hoursOrigin+'/');
      await m15.waitFor(`Boolean(document.querySelector('[data-form="create"] [name="name"]'))`);
      await m15.eval(`(() => {
        const input = document.querySelector('[data-form="create"] [name="name"]');
        input.value = 'Lữ khách Giờ';
        document.querySelector('[data-form="create"] button.primary').click();
      })()`);
      await m15.waitFor(`Boolean(document.querySelector('.village-canvas') && document.querySelector('#quick-title'))`);
      await m15.eval(`document.querySelector('#quick-title').focus()`);
      await m15.send('Input.insertText',{text:'Đọc 15 trang sách'});
      await m15.pressKey('Enter','Enter',13);
      await m15.waitFor(`document.querySelector('.hud-quest-button')?.textContent?.includes('Đọc 15 trang sách')`);
      await m15.eval(`document.querySelector('.hud-quest-button').click()`);
      await m15.waitFor(`Object.values(JSON.parse(localStorage.getItem('${SAVE_KEY}')||'{}').grants||{}).some(g => g.type === 'task')`);
      await m15.waitFor(`Boolean(document.querySelector('#dialog[open] #chapter-title'))`,6000);
      await m15.eval(`document.querySelector('#dialog [data-action="close"]').click()`);
      await m15.waitFor(`!document.querySelector('#dialog')?.open`);

      const recorded=await m15.eval(`(() => {
        const save = JSON.parse(localStorage.getItem('${SAVE_KEY}'));
        const tasks = Object.values(save.grants).filter(g => g.type === 'task');
        const totalXp = Object.values(save.grants).reduce((sum, g) => sum + (g.xp || 0), 0);
        return {hour: tasks[0]?.hour, totalXp};
      })()`);
      assert.equal(Number.isInteger(recorded.hour)&&recorded.hour>=0&&recorded.hour<=23,true,'Grant mới phải có hour là số nguyên 0-23');

      await m15.eval(`document.querySelector('.hud-dock [data-target="settings"]').click()`);
      await m15.waitFor(`document.querySelector('main section.panel.block')?.textContent?.includes('Giờ hoàn thành')`);
      await m15.capture(screenshotDir,'m15-1920x1080-settings.png');

      const beforeForget=await m15.eval(`(() => {
        const card = document.querySelector('main section.panel.block');
        return {
          text: card?.textContent || '',
          hasForget: Boolean(card?.querySelector('[data-action="hours-forget"]'))
        };
      })()`);
      assert.match(beforeForget.text,/Giờ hoàn thành[\s\S]*Đã ghi 1 lần\./);
      assert.equal(beforeForget.hasForget,true,'Nút Xoá giờ đã ghi phải hiện khi N = 1');

      await m15.eval(`document.querySelector('[data-action="hours-forget"]').click()`);
      await m15.waitFor(`Boolean(document.querySelector('#dialog[open] [data-form="hours-forget"]'))`);
      const modalText=await m15.eval(`document.querySelector('#dialog[open]')?.textContent || ''`);
      assert.ok(modalText.includes('Xoá giờ của 1 lần hoàn thành? Việc đã làm, EXP và mọi thứ khác vẫn giữ nguyên.'));
      await m15.eval(`document.querySelector('#dialog [data-form="hours-forget"] button.primary').click()`);
      await m15.waitFor(`!document.querySelector('#dialog')?.open`);
      await m15.waitFor(`document.querySelector('main section.panel.block')?.textContent?.includes('Đã ghi 0 lần.')`);

      const afterForget=await m15.eval(`(() => {
        const save = JSON.parse(localStorage.getItem('${SAVE_KEY}'));
        const card = document.querySelector('main section.panel.block');
        return {
          hasForget: Boolean(card?.querySelector('[data-action="hours-forget"]')),
          anyHour: Object.values(save.grants).some(g => g.hour !== undefined),
          totalXp: Object.values(save.grants).reduce((sum, g) => sum + (g.xp || 0), 0)
        };
      })()`);
      assert.equal(afterForget.hasForget,false,'Nút Xoá giờ đã ghi phải biến mất khi N = 0');
      assert.equal(afterForget.anyHour,false,'Không grant nào được còn hour sau khi xoá');
      assert.equal(afterForget.totalXp,recorded.totalXp,'Tổng EXP không đổi sau khi xoá giờ');
      assert.deepEqual(hoursErrors,[],'Lỗi console/HTTP ở kịch bản M1.5 cổng 4176: '+hoursErrors.join('; '));
    }finally{
      try{await hoursBrowser?.cdp?.send('Browser.close',{},2000);}catch{}
      try{hoursBrowser?.ws?.close();}catch{}
      killProcess(hoursBrowser?.proc);
      hoursServer.closeAllConnections?.();
      await new Promise(resolve=>hoursServer.close(()=>resolve()));
      await new Promise(r=>setTimeout(r,200));
      await rm(hoursProfile,{recursive:true,force:true}).catch(()=>{});
    }
  }

  await runHoursLoop();

  console.log('Browser Smoke PASS (%s) · M0 (1366x768, 390x844, 375x667, 320x720), M1 Vòng Ngọn Đèn (1920x1080, 1366x768) & M1.5 Ghi giờ (1920x1080, cổng 4176) đều đạt (0 lỗi).',info.Browser);
}catch(error){
  throw new Error('Smoke test lỗi ở bước: '+step+(errors.length?'\n'+errors.join('\n'):''),{cause:error});
}finally{
  try{await browser?.cdp?.send('Browser.close',{},2000);}catch{}
  try{browser?.ws?.close();}catch{}
  killProcess(browser?.proc);
  server.closeAllConnections?.();
  await new Promise(resolve=>server.close(()=>resolve()));
  await new Promise(r=>setTimeout(r,200));
  await rm(profileDir,{recursive:true,force:true}).catch(()=>{});
}
