import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {mkdirSync,writeFileSync} from 'node:fs';
import {join} from 'node:path';
import {setTimeout as wait} from 'node:timers/promises';

const app='vn.thienmenh.widgettrial';
const out=process.argv[2]||'work/evidence';
mkdirSync(out,{recursive:true});
const adb=(...args)=>execFileSync('adb',args,{timeout:20000,maxBuffer:12*1024*1024});
const shell=(...args)=>adb('shell',...args).toString().trim();
const shot=name=>writeFileSync(join(out,name+'.png'),adb('exec-out','screencap','-p'));
const saved=()=>JSON.parse(shell('run-as',app,'cat','files/journey.json'));

async function until(description,check,timeout=25000){
  const end=Date.now()+timeout;
  let last;
  while(Date.now()<end){
    try{const done=await check();if(done)return done;}catch(error){last=error;}
    await wait(550);
  }
  throw Error(description,{cause:last});
}

function tapText(fragment){
  shell('uiautomator','dump','/sdcard/widget-trial.xml');
  const xml=shell('cat','/sdcard/widget-trial.xml');
  const node=xml.match(/<node\b[^>]+>/g)?.find(item=>item.includes('text="'+fragment+'"'));
  if(!node)return false;
  const bounds=node.match(/bounds="\[(\d+),(\d+)\]\[(\d+),(\d+)\]"/);
  if(!bounds)return false;
  const [,left,top,right,bottom]=bounds.map(Number);
  shell('input','tap',String((left+right)>>1),String((top+bottom)>>1));
  return true;
}

let socket;
let messageId=0;
async function web(expression){
  const id=++messageId;
  return new Promise((resolve,reject)=>{
    const timer=setTimeout(()=>{socket.removeEventListener('message',read);reject(Error(expression));},15000);
    function read(event){
      const reply=JSON.parse(event.data);
      if(reply.id!==id)return;
      clearTimeout(timer);
      socket.removeEventListener('message',read);
      if(reply.error||reply.result?.exceptionDetails)reject(Error(JSON.stringify(reply)));
      else resolve(reply.result.result.value);
    }
    socket.addEventListener('message',read);
    socket.send(JSON.stringify({id,method:'Runtime.evaluate',params:{expression,returnByValue:true,awaitPromise:true}}));
  });
}

try{
  shell('am','start','-n',app+'/.MainActivity');
  const pid=await until('Tiến trình Thiên Mệnh',()=>shell('pidof',app));
  adb('forward','tcp:9222','localabstract:webview_devtools_remote_'+pid);
  const target=await until('WebView đang chạy',async()=>(await (await fetch('http://127.0.0.1:9222/json')).json())
    .find(row=>row.url==='https://appassets.androidplatform.net/'&&row.webSocketDebuggerUrl));
  socket=new WebSocket(target.webSocketDebuggerUrl);
  await new Promise((resolve,reject)=>{
    socket.addEventListener('open',resolve,{once:true});
    socket.addEventListener('error',reject,{once:true});
  });
  await until('Màn hình tạo nhân vật',()=>web("!!document.querySelector('[data-form=create]')"));
  const pin=await web("ThienMenhAndroid.pinWidget()");
  assert.equal(pin,true);
  await until('Xác nhận ghim widget',()=>tapText('Add automatically')||tapText('Add'));
  shell('am','start','-n',app+'/.MainActivity');

  await web("document.querySelector('[name=name]').value='Lữ khách thử'; document.querySelector('[data-form=create]').requestSubmit()");
  await until('Hồ sơ đã lưu',()=>Boolean(JSON.parse(saved().save).profile));
  await web("document.querySelector('[data-action=nav][data-id=tasks], [data-action=nav][data-target=tasks]').click()");
  await until('Sổ hành trình',()=>web("!!document.querySelector('.journey-page')"));
  await web("document.querySelector('.journey-header [data-action=add]').click()");
  await until('Mẫu ghi việc',()=>web("!!document.querySelector('[data-form=task]')"));
  await web(`(() => {
    const form=document.querySelector('[data-form=task]');
    form.elements.title.value='Đọc tài liệu';
    form.elements.period.value='once';
    form.elements.mode.value='minutes';
    form.elements.mode.dispatchEvent(new Event('change',{bubbles:true}));
    form.elements.target.value='2';
    form.elements.minutes.value='2';
    form.requestSubmit();
  })()`);
  const task=await until('Việc mới đã lưu',()=>JSON.parse(saved().save).tasks[0]);
  assert.equal(task.title,'Đọc tài liệu');
  await wait(500);
  shot('01-so-hanh-trinh');

  shell('input','keyevent','KEYCODE_HOME');
  shell('svc','wifi','disable');
  shell('svc','data','disable');
  await wait(1000);
  shot('02-widget-de-xuat');
  await until('Chạm Bắt đầu trên widget',()=>tapText('Bắt đầu · 2 phút'));
  const timer=await until('Đã bắt đầu phiên liên kết',()=>JSON.parse(saved().save).timer);
  assert.equal(timer.linked.id,task.id);
  await until('Màn hình đúng phiên',()=>web("!!document.querySelector('#clock')"));
  shot('03-tap-trung-tu-widget');

  shell('input','keyevent','KEYCODE_HOME');
  await wait(800);
  shot('04-widget-dang-chay');
  shell('input','keyevent','KEYCODE_SLEEP');
  await wait(80000);
  shell('input','keyevent','KEYCODE_WAKEUP');
  shell('wm','dismiss-keyguard');
  await until('Chạm Về phiên trên widget',()=>tapText('Về phiên'));
  assert.equal(JSON.parse(saved().save).timer.id,timer.id);
  const displayed=await web("document.querySelector('#clock').textContent");
  assert.match(displayed,/^00:[0-5][0-9]$/);
  await until('Phiên tới hạn trong chế độ ngoại tuyến',()=>JSON.parse(saved().save).timer.status==='review',60000);
  await web("document.querySelector('[data-form=focus-confirm]').requestSubmit()");
  const verified=await until('Đã ghi tiến độ vào Sổ',()=>{
    const state=JSON.parse(saved().save);
    return !state.timer&&state.grants['focus:'+timer.id]?.applied===2&&state;
  });
  assert.equal(verified.seconds,120);
  assert.equal(Object.values(verified.grants).filter(grant=>grant.type==='focus').length,1);
  shot('05-da-xac-nhan');
  shell('input','keyevent','KEYCODE_HOME');
  await wait(800);
  shot('06-widget-da-cap-nhat');
  console.log('Android 11',shell('getprop','ro.build.version.sdk'),'· 120 giây · 1 việc hoàn thành');
}catch(error){
  try{shot('loi-cuoi');}catch{}
  console.error(error);
  throw error;
}finally{
  socket?.close();
}
