// Kho bản lưu trong Chromium thật: hai cửa sổ cùng ghi, giao dịch bị hủy, trình duyệt bị giết giữa lúc ghi.
// Chạy: node tools/review-kho.mjs [cổng]. Dữ liệu giả, hồ sơ tạm. Kết quả đọc thẳng từ IndexedDB sau khi đóng hết và mở lại.
import {spawn} from 'node:child_process';
import {once} from 'node:events';
import {mkdtemp,rm} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {chromium} from 'playwright-core';
import {findBrowser,launch,report,savedState,site,until} from './trinh-duyet.mjs';

const {url,close}=await site(process.argv[2]),{ok,broken,end}=report(),errors=[],b=await launch();
const blank=async context=>{const p=await context.newPage();await p.route('**/trong.html',r=>r.fulfill({contentType:'text/html',body:'<p>'}));await p.goto(url+'trong.html');return p;};
const watch=p=>{p.on('pageerror',e=>errors.push(e.message));return p;};
// Một cửa sổ dùng đúng kho và luật của trò chơi. "cancel": các lần put bị hủy ngay sau khi gửi, hoặc 'mọi'.
const open=(page,{cancel=[],pad=0}={})=>page.evaluate(async({cancel,pad})=>{
  const [{saveVault},{apply,fresh},{read,write}]=await Promise.all([import('/game/kho-luu.js'),import('/game/engine.js'),import('/game/storage.js')]);
  const kho=saveVault({idb:indexedDB,source:localStorage});if(!await kho.ready())throw Error('không mở được kho');
  await kho.write(luu=>{const from=read(luu);if(!from.profile){const s=apply(from,{type:'create',name:'An',avatar:'Thanh Vân'}).state;if(pad)s.dem='x'.repeat(pad);write(luu,s,{from});}});
  let n=0,cancelled=0;const put=IDBObjectStore.prototype.put;
  IDBObjectStore.prototype.put=function(...a){const r=put.apply(this,a);n++;if(cancel==='mọi'||cancel.includes(n)){cancelled++;this.transaction.abort();}return r;};
  window.run=async(prefix,count,retry)=>{
    const ack=[],no=[];let slow=0;
    for(let i=0;i<count;i++){
      const id=prefix+i,t=performance.now();
      const once=()=>kho.write(luu=>{const from=read(luu),next=apply(from,{type:'dayAdd',text:'Việc '+id},new Date(),()=>id).state;write(luu,next,{from});});
      try{await once();ack.push(id);}
      catch(error){if(!/Chưa có gì được ghi/.test(error.message))throw error;if(retry){IDBObjectStore.prototype.put=put;await once();ack.push(id);}else no.push(id);}
      slow=Math.max(slow,performance.now()-t);
    }
    return {ack,no,cancelled,slow:Math.round(slow)};
  };
},{cancel,pad});
const ids=async context=>(await savedState(await blank(context))).tasks.map(t=>t.id).sort();

try{
  // Ma trận của Codex (issue 65), thêm cả trường hợp thử lại sau khi bị hủy.
  for(const [name,cancel,retry] of [['không lỗi',[],false],['hủy một lần',[8],false],['hủy một lần rồi thử lại',[8],true],['hủy nhiều lần',[3,4,9,10,17,20],true],['hủy mãi',['mọi'],false]])for(const pad of [0,60000]){
    const c=await b.newContext(),[x,y]=[await blank(c),await blank(c)];
    await open(x,{cancel:cancel[0]==='mọi'?'mọi':cancel,pad});await open(y);
    const r=await Promise.all([x.evaluate(retry=>run('A',12,retry),retry),y.evaluate(()=>run('B',12,false))]);
    await x.close();await y.close();
    const kept=await ids(c),ack=r.flatMap(v=>v.ack).sort(),no=r.flatMap(v=>v.no);
    ok(name+(pad?', bản lưu 60 KB':'')+': việc báo xong còn đúng một lần, việc bị từ chối không để lại gì',
      JSON.stringify(kept)===JSON.stringify(ack)&&ack.length+no.length===24&&(!cancel.length||r[0].cancelled>0)&&(!retry||!no.length),{báo:ack.length,còn:kept.length,từchối:no.length,hủy:r[0].cancelled,chậm:Math.max(...r.map(v=>v.slow))});
    await c.close();
  }
  // Một tab ghi liên tục trong lúc các tab khác mở ra, ghi ngay rồi đóng.
  {
    const c=await b.newContext(),x=await blank(c);await open(x,{pad:20000});
    const long=x.evaluate(()=>run('A',150,false)),all=[];let tabs=0;
    for(;tabs<8;tabs++){const y=await blank(c);await open(y);all.push(...(await y.evaluate(t=>run('T'+t+'-',4,false),tabs)).ack);await y.close();}
    all.push(...(await long).ack);
    const kept=await ids(c);ok('mở tab mới giữa lúc tab khác ghi dồn: đủ mọi việc',JSON.stringify(kept)===JSON.stringify(all.sort())&&all.length===182,kept.length+'/'+all.length);
    await c.close();
  }
  // Đúng giao diện: hai cửa sổ cùng gửi, cả hai báo đã ghi, mở lại đủ cả hai. Rồi hai cửa sổ cùng tạo nhân vật.
  {
    const c=await b.newContext({locale:'vi-VN'}),page=async()=>{const p=watch(await c.newPage());await p.goto(url);return p;};
    const heard=p=>p.evaluate(()=>{const box=document.querySelector('#toast');window.said=[];new MutationObserver(()=>{if(box.textContent)window.said.push(box.textContent);}).observe(box,{childList:true,characterData:true,subtree:true});});
    const [p,q]=[await page(),await page()];
    for(const [x,name] of [[p,'An'],[q,'Bình']])await x.locator('input[name=name]').fill(name);
    // Cửa sổ chậm chân có thể đã thấy nhân vật của cửa sổ kia và cất biểu mẫu đi.
    await Promise.all([p,q].map(x=>x.evaluate(()=>document.querySelector('[data-form=create] button.primary')?.click())));
    await Promise.all([p,q].map(x=>x.waitForSelector('#quick-title')));
    const names=await Promise.all([p,q].map(x=>x.locator('.hud-profile').innerText())),real=(await savedState(p)).profile.name;
    ok('hai cửa sổ cùng tạo nhân vật: một người được giữ, cả hai cửa sổ thấy đúng người ấy',names.every(t=>t.includes(real)),{names,real});
    // Đang gõ dở ở cửa sổ này thì cửa sổ kia ghi: con trỏ và chữ phải đứng yên, gõ tiếp và Enter vẫn vào đúng ô.
    await q.fill('#quick-title','Mua sa');await q.press('#quick-title','ArrowLeft');
    await p.fill('#quick-title','Tưới cây');await p.press('#quick-title','Enter');
    await until(()=>q.locator('.hud-tracker').innerText(),t=>t.includes('Tưới cây'));
    await q.keyboard.type('ữ');await q.keyboard.press('Enter');
    const typed=await until(async()=>(await savedState(q)).tasks.map(t=>t.title).sort().join(),t=>t.includes('Mua'));
    ok('đang gõ dở thì cửa sổ kia ghi: con trỏ đứng yên, gõ tiếp và Enter vẫn gửi được',typed==='Mua sữa,Tưới cây'||typed==='Mua sữa,Tưới cây'.normalize('NFD'),typed);
    for(const [x,title] of [[p,'Ghi chép'],[q,'Nộp bài']]){await heard(x);await x.fill('#quick-title',title);}
    await Promise.all([p,q].map(x=>x.press('#quick-title','Enter')));
    const says=[];for(const [x,title] of [[p,'Ghi chép'],[q,'Nộp bài']])says.push((await until(()=>x.evaluate(()=>window.said),v=>v.some(t=>t.includes(title)))).join(' / '));
    const both=await until(()=>Promise.all([p,q].map(x=>x.locator('.hud-tracker').innerText())),v=>v.every(t=>t.includes('Ghi chép')&&t.includes('Nộp bài')));
    ok('cửa sổ này thấy việc vừa ghi ở cửa sổ kia',both.every(t=>t.includes('Ghi chép')&&t.includes('Nộp bài')));
    await p.close();await q.close();
    const titles=(await savedState(await page())).tasks.map(t=>t.title).sort().join();
    ok('hai cửa sổ cùng thêm việc: cả hai báo đã ghi, mở lại còn đủ',says[0].includes('Đã ghi Ghi chép')&&says[1].includes('Đã ghi Nộp bài')&&titles==='Ghi chép,Mua sữa,Nộp bài,Tưới cây',titles+' « '+says.join(' » « '));
    // Giao dịch bị hủy ngay dưới giao diện: báo thật, giữ chữ, bấm lại thì vào đúng một lần.
    const r=await page();await r.waitForSelector('#quick-title');
    await r.evaluate(()=>{const put=IDBObjectStore.prototype.put;IDBObjectStore.prototype.put=function(...a){const x=put.apply(this,a);if(window.huy)this.transaction.abort();return x;};window.huy=true;});
    await r.fill('#quick-title','Gọi mẹ');await r.press('#quick-title','Enter');
    const said=await until(()=>r.locator('#toast').innerText(),t=>/Chưa có gì được ghi/.test(t));
    ok('lần ghi bị hủy: nói rõ, chữ còn trong ô, kho không có việc ấy',/Chưa có gì được ghi/.test(said)&&await r.inputValue('#quick-title')==='Gọi mẹ'&&(await savedState(r)).tasks.length===4,said);
    await r.evaluate(()=>{window.huy=false;});await r.press('#quick-title','Enter');
    await until(async()=>(await savedState(r)).tasks.length,n=>n===5);
    ok('gửi lại thì vào đúng một lần',(await savedState(r)).tasks.filter(t=>t.title==='Gọi mẹ').length===1);
    await c.close();
  }
  // Codex vòng 3: cửa sổ kia khôi phục Bình trong lúc cửa sổ này còn hiện An. Việc gõ cho An không được rơi vào Bình.
  {
    const c=await b.newContext({locale:'vi-VN'}),p=watch(await c.newPage());await p.goto(url);
    await p.fill('input[name=name]','An');await p.keyboard.press('Enter');await p.waitForSelector('#quick-title');
    const q=await blank(c);await open(q);
    const swap=(name,hold)=>q.evaluate(async([name,hold])=>{
      const [{saveVault},{apply,fresh},{restore}]=await Promise.all([import('/game/kho-luu.js'),import('/game/engine.js'),import('/game/storage.js')]);
      const kho=window.kho2??=saveVault({idb:indexedDB,source:localStorage,channel:new BroadcastChannel('thien-menh.save')});await kho.ready();
      const next=JSON.stringify(apply(fresh(),{type:'create',name,avatar:'Thanh Vân'}).state);
      if(hold){
        // Giữ hàng đợi để lần khôi phục đứng trước, rồi cửa sổ kia mới gửi.
        const base=await new Promise(done=>{const r=indexedDB.open('thien-menh.kho');r.onsuccess=()=>done(r.result);}),tx=base.transaction(['o','phien'],'readwrite');
        window.free=false;const spin=()=>{if(!window.free)tx.objectStore('o').get('x').onsuccess=spin;};spin();
        window.swapped=kho.write(luu=>{restore(luu,next);});
      }else await kho.write(luu=>{restore(luu,next);});
    },[name,hold]);
    const said=()=>p.locator('#toast').innerText(),titles=async()=>(await savedState(p)).tasks.map(t=>t.title).sort().join();
    await swap('Bình',true);
    await p.fill('#quick-title','Ghi riêng cho An');
    const before=await p.locator('.hud-profile').innerText();await p.press('#quick-title','Enter');
    await q.evaluate(async()=>{window.free=true;await window.swapped;});
    const why=await until(said,t=>t.includes('vừa đổi sang Bình')||t.includes('Đã ghi'));
    ok('gửi lúc màn hình còn là An, kho đã sang Bình: không ghi, nói rõ, chữ còn nguyên',before.includes('An')&&/vừa đổi sang Bình.*Chưa có gì được ghi/.test(why)&&await titles()===''&&await p.inputValue('#quick-title')==='Ghi riêng cho An'&&(await p.locator('.hud-profile').innerText()).includes('Bình'),why);
    await p.press('#quick-title','Enter');await until(titles);
    ok('xem lại rồi gửi lần nữa thì ghi vào Bình đúng một lần',await titles()==='Ghi riêng cho An'&&await p.inputValue('#quick-title')==='',await titles());
    // Gõ dở cho Bình, màn hình tự chuyển sang Cúc rồi mới bấm Enter.
    await p.fill('#quick-title','Gõ dở cho Bình');await swap('Cúc',false);
    await until(()=>p.locator('.hud-profile').innerText(),t=>t.includes('Cúc'));await p.press('#quick-title','Enter');
    const held=await until(said,t=>t.includes('vừa đổi sang Cúc'));
    ok('gõ dở rồi màn hình đổi tiến trình: Enter đầu tiên chỉ hỏi lại',held.includes('vừa đổi sang Cúc')&&await titles()===''&&await p.inputValue('#quick-title')==='Gõ dở cho Bình',held);
    await p.fill('#quick-title','');
    // Hộp thoại mở cho Cúc, tiến trình đổi sang Dung phía sau.
    await p.locator('main [data-action=add]').first().click();await p.fill('#dialog [name=title]','Việc của Cúc');await swap('Dung',false);
    await until(()=>p.locator('.hud-profile').innerText(),t=>t.includes('Dung'));await p.locator('#dialog button.primary').first().click();
    const error=await until(()=>p.locator('#dialog [data-error]').innerText().catch(()=>''),t=>t.includes('Dung'));
    ok('biểu mẫu mở cho tiến trình trước: không ghi, chữ còn trong biểu mẫu',error.includes('vừa đổi sang Dung')&&await titles()===''&&await p.inputValue('#dialog [name=title]')==='Việc của Cúc',error);
    await p.locator('#dialog [data-action=close]').first().click();
    // Tiến trình đã hiện đúng thì thao tác mới không bị hỏi thừa.
    await p.fill('#quick-title','Việc của Dung');await p.press('#quick-title','Enter');await until(titles);
    ok('gõ mới sau khi đã đổi: ghi ngay, không hỏi thừa',await titles()==='Việc của Dung',await said());
    // Hộp khôi phục đang nêu Dung thì cửa sổ kia đổi sang Gia: lời xác nhận cũ không còn giá trị.
    const file=JSON.stringify(await savedState(p));
    await p.setInputFiles('input[type=file]',{name:'tep.json',mimeType:'application/json',buffer:Buffer.from(file)});await p.waitForSelector('[data-form=restore]');
    const first=await p.locator('#dialog').innerText();await swap('Gia',false);await until(()=>p.locator('.hud-profile').innerText(),t=>t.includes('Gia'));
    await p.locator('[data-form=restore] button.primary').click();
    const again=await until(()=>p.locator('#dialog').innerText(),t=>/Bản đang dùng: “Gia”/.test(t));
    ok('hộp khôi phục đã cũ: không thay gì, hỏi lại với đúng tiến trình',/Bản đang dùng: “Dung”/.test(first)&&/Bản đang dùng: “Gia”/.test(again)&&/Chưa có gì được khôi phục/.test(again)&&(await savedState(p)).profile.name==='Gia',again);
    await p.locator('[data-form=restore] button.primary').click();await until(async()=>(await savedState(p)).profile.name,n=>n==='Dung');
    ok('xác nhận lại thì khôi phục được',(await savedState(p)).profile.name==='Dung');await p.waitForSelector('#dialog:not([open])',{state:'attached'});
    // Khôi phục ngay ở cửa sổ này thì thao tác kế tiếp cũng không bị hỏi thừa.
    const mine=JSON.stringify(await savedState(p));await swap('Em',false);await until(()=>p.locator('.hud-profile').innerText(),t=>t.includes('Em'));
    await p.setInputFiles('input[type=file]',{name:'dung.json',mimeType:'application/json',buffer:Buffer.from(mine)});await p.locator('[data-form=restore] button.primary').click();
    await until(()=>p.locator('.hud-profile').innerText(),t=>t.includes('Dung'));await p.waitForSelector('#dialog:not([open])',{state:'attached'});
    await p.fill('#quick-title','Sau khi khôi phục');await p.press('#quick-title','Enter');await until(titles,t=>t.includes('Sau khi'));
    ok('khôi phục ở chính cửa sổ này: thao tác kế tiếp ghi ngay',await titles()==='Sau khi khôi phục,Việc của Dung',await said());
    await c.close();
  }
}catch(error){broken('kho',error);}
await b.close();
// Giết cả trình duyệt giữa lúc hai cửa sổ đang ghi. Việc nào đã báo xong ra tới bên ngoài thì mở lại phải còn.
const profile=await mkdtemp(join(tmpdir(),'thien-menh-kho-'));
let last=null;
const start=async()=>{
  const child=last=spawn(findBrowser(),['--headless=new','--no-sandbox','--no-first-run','--disable-gpu','--remote-debugging-port=0','--user-data-dir='+profile,'about:blank'],{stdio:['ignore','ignore','pipe']});
  const gone=once(child,'exit'),endpoint=await new Promise((done,fail)=>{
    let text='';child.stderr.on('data',d=>{text+=d;const m=text.match(/ws:\/\/\S+/);if(m)done(m[0]);});
    child.on('exit',()=>fail(Error('trình duyệt không mở được: '+text.slice(-200))));
  });
  const browser=await chromium.connectOverCDP(endpoint);
  return {context:browser.contexts()[0],kill:async()=>{child.kill('SIGKILL');await gone;await browser.close().catch(()=>{});}};
};
try{
  const said=[],lost=new Set();let twice=0,now=[];
  for(let round=0;round<5;round++){
    const {context,kill}=await start();
    if(round){now=await ids(context);for(const id of said)if(!now.includes(id))lost.add(id);twice+=now.length-new Set(now).size;}
    if(round<4){
      const pages=[await blank(context),await blank(context)];
      for(const p of pages){await p.exposeFunction('bao',id=>{said.push(id);});await open(p,{pad:20000});}
      const runs=pages.map((p,w)=>p.evaluate(async prefix=>{for(let i=0;;i++){const r=await run(prefix+i+'-',1,false);for(const id of r.ack)window.bao(id);}},'R'+round+'W'+w+'-').catch(()=>{}));
      await new Promise(done=>setTimeout(done,500+round*170));
      await kill();await Promise.all(runs);
    }else await kill();
  }
  console.log('   báo xong '+said.length+' việc, còn '+now.length);
  ok('giết trình duyệt bốn lần giữa lúc ghi: không việc nào đã báo xong bị mất hay nhân đôi',said.length>20&&!lost.size&&!twice,{báo:said.length,còn:now.length,mất:[...lost].slice(0,5),lặp:twice});
}catch(error){broken('giết trình duyệt',error);}
last?.kill('SIGKILL');
await rm(profile,{recursive:true,force:true,maxRetries:5,retryDelay:300}).catch(()=>{});
close();
process.exitCode=end(errors);
