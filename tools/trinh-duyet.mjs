// Dùng chung cho các bài kiểm bằng trình duyệt: tìm Chrome, mở máy chủ tạm, chờ theo trạng thái thật thay vì chờ theo giây.
import {existsSync} from 'node:fs';
import {join} from 'node:path';
import {once} from 'node:events';
import {serve} from './serve.js';

export function findBrowser(){
  const candidates=[
    process.env.CHROMIUM_PATH,
    process.env.CHROME_PATH,
    'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    'C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe',
    process.env.LOCALAPPDATA&&join(process.env.LOCALAPPDATA,'Google','Chrome','Application','chrome.exe'),
    'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
    'C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe',
    '/usr/bin/google-chrome',
    '/usr/bin/google-chrome-stable',
    '/usr/bin/chromium',
    '/usr/bin/chromium-browser',
    '/opt/pw-browsers/chromium',
    '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'
  ].filter(Boolean);
  const found=candidates.find(path=>existsSync(path));
  if(!found)throw new Error('Không tìm thấy Chrome/Chromium/Edge. Đặt biến môi trường CHROMIUM_PATH tới trình duyệt cần chạy.');
  return found;
}

export async function launch(options={}){
  const {chromium}=await import('playwright-core');
  return chromium.launch({executablePath:findBrowser(),...options});
}

// Có cổng thì dùng máy chủ đang chạy; không có thì tự mở một máy chủ ở cổng trống.
export async function site(port){
  if(port)return {url:'http://127.0.0.1:'+Number(port)+'/',close(){}};
  const server=serve({port:0});
  if(!server.listening)await once(server,'listening');
  return {url:'http://127.0.0.1:'+server.address().port+'/',close(){server.close();server.closeAllConnections?.();}};
}

// Hỏi lại tới khi đúng; hết hạn thì trả giá trị cuối để bài kiểm nói rõ nó thấy gì.
// Đếm giờ ở phía Node nên không phụ thuộc đồng hồ giả của trang.
export async function until(probe,good=Boolean,limit=10000){
  const end=Date.now()+limit;
  for(;;){
    let value,failed;
    try{value=await probe();failed=false;}catch(error){value=error;failed=true;}
    if(!failed&&good(value))return value;
    if(Date.now()>end)return failed?undefined:value;
    await new Promise(done=>setTimeout(done,40));
  }
}

export function report(){
  let passed=0,failed=0;
  return {
    ok(name,good,extra=''){good?passed++:failed++;console.log(good?'ĐẠT ':'HỎNG',name,good||extra===''?'':'· '+(typeof extra==='string'?extra:JSON.stringify(extra)));},
    broken(name,error){failed++;console.log('HỎNG',name,'· kịch bản dừng giữa chừng:',error.message.split('\n').slice(0,3).join(' '));},
    end(errors=[]){
      if(errors.length){failed++;console.log('HỎNG lỗi trên trang ·',errors.join(' | '));}
      console.log('KẾT QUẢ '+passed+' đạt, '+failed+' hỏng');
      return failed?1:0;
    }
  };
}

// Đọc và ghi thẳng vào kho IndexedDB, không đi qua mã của trò chơi. Chạy trong trang nên không dùng gì bên ngoài hàm.
// entries: ô nào null thì xóa. Có ghi thì tăng số phiên bản và báo các cửa sổ khác, y như một cửa sổ thứ hai.
export const inPage=async({mode='readonly',entries={}}={})=>{
  const base=await new Promise((done,fail)=>{
    const ask=indexedDB.open('thien-menh.kho');
    ask.onupgradeneeded=()=>ask.transaction.abort();
    ask.onsuccess=()=>done(ask.result);ask.onerror=()=>ask.error?.name==='AbortError'?done(null):fail(ask.error);
  });
  if(!base)return {cells:{},meta:null};
  try{
    return await new Promise((done,fail)=>{
      const tx=base.transaction(['o','phien'],mode),box=tx.objectStore('o'),log=tx.objectStore('phien'),out={cells:{},meta:null},changes=Object.entries(entries);
      tx.oncomplete=()=>{if(changes.length){const c=new BroadcastChannel('thien-menh.save');c.postMessage(0);c.close();}done(out);};
      tx.onabort=()=>fail(tx.error??Error('hủy'));
      log.get('nay').onsuccess=e=>{
        out.meta=e.target.result??null;
        for(const [k,v] of changes)v===null?box.delete(k):box.put(v,k);
        if(changes.length)log.put({...out.meta,rev:out.meta.rev+1},'nay');
        box.openCursor().onsuccess=e=>{const c=e.target.result;if(c){out.cells[c.key]=c.value;c.continue();}};
      };
    });
  }finally{base.close();}
};
export const cells=async page=>(await page.evaluate(inPage)).cells;
export const cell=async(page,key)=>(await cells(page))[key]??null;
export const savedState=async page=>JSON.parse(await cell(page,'thien-menh.save'));
export const poke=(page,entries)=>page.evaluate(inPage,{mode:'readwrite',entries});
// Xếp hàng sau mọi giao dịch ghi đang chờ của mọi cửa sổ cùng hồ sơ.
export const vaultIdle=page=>page.evaluate(inPage,{mode:'readwrite'});

// Tua đồng hồ giả từng phút. Chờ lần ghi của phút ấy xong rồi mới tua tiếp: máy bận thì một lần ghi có thể lâu hơn
// nhịp tua, và trò chơi sẽ tưởng máy đã ngủ quá 75 giây.
export async function minutes(page,count,rest=5){
  for(let i=0;i<count;i++){
    await page.clock.fastForward(60000);
    await vaultIdle(page);
    if(rest)await page.waitForTimeout(rest);
  }
}
