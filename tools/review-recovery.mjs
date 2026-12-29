// Kiểm phục hồi dữ liệu bằng thao tác thật trong Chromium: bấm nút, nhập tệp, tải lại trang.
// Chạy: node tools/review-recovery.mjs [cổng]. ANH=thư-mục để lưu ảnh. Chỉ dùng hồ sơ tạm và dữ liệu giả.
import {readFile} from 'node:fs/promises';
import {apply,fresh} from '../game/engine.js';
import {decode} from '../game/storage.js';
import {cell,cells,launch,poke,report,site,until} from './trinh-duyet.mjs';

const MAIN='thien-menh.save',DAY='thien-menh.dau-ngay',PREVIOUS=MAIN+'.previous',OLDER=PREVIOUS+'.2',DAMAGED=MAIN+'.hong';
const {url,close}=await site(process.argv[2]);
const browser=await launch();
const {ok,broken,end}=report();
const errors=[];
let serial=0;
const profile=(name,count,at)=>{
  const id=()=>'gia-'+(++serial),now=new Date(at);
  const born=apply(fresh(),{type:'create',name,avatar:'Thanh Vân'},now,id).state;
  return JSON.stringify(apply(born,{type:'dayAdd',text:Array.from({length:count},(_,i)=>name+' việc '+(i+1)).join('\n')},now,id).state);
};
const mine=profile('Mây',5,'2026-12-26T21:00:00+07:00');
const other=profile('Lá',2,'2026-12-20T08:00:00+07:00');
const third=profile('Suối',3,'2026-12-21T08:00:00+07:00');

async function open(entries={},size={width:1366,height:768},room=0){
  const context=await browser.newContext({viewport:size,locale:'vi-VN',timezoneId:'Asia/Ho_Chi_Minh',acceptDownloads:true});
  const page=await context.newPage();
  page.setDefaultTimeout(15000);
  page.on('pageerror',error=>errors.push(error.message));
  if(room)await quota(page,room);
  await page.goto(url);
  await page.waitForSelector('[data-form=create]');
  await seed(page,entries);
  return page;
}
async function seed(page,entries){
  if(Object.keys(entries).length)await poke(page,entries);
  await page.reload();
  await page.waitForSelector('main > *');
}
// Chọn lại tệp vừa tải trong hộp thoại khôi phục, rồi chờ câu trả lời.
async function prove(page,buffer){
  const error=page.locator('#dialog [data-error]');
  const [chooser]=await Promise.all([page.waitForEvent('filechooser'),page.locator('#dialog [data-action=raw-check]').click()]);
  await chooser.setFiles({name:'thien-menh-du-lieu.json',mimeType:'application/json',buffer});
  await until(()=>error.innerText(),t=>/Đã đối chiếu|không khớp/.test(t));
}
const get=cell;
const count=raw=>{try{return decode(raw).tasks.length;}catch{return null;}};
const saved=(page,n)=>until(async()=>count(await get(page,MAIN)),value=>value===n);
const all=async page=>JSON.stringify(Object.entries(await cells(page)).sort());
const quota=async(page,quotaSize)=>(await page.context().newCDPSession(page)).send('Storage.overrideQuotaForOrigin',{origin:new URL(url).origin,quotaSize});
const settings=async page=>{
  await page.locator('[data-action=nav][data-target=settings]').first().click();
  await page.waitForSelector('[data-action=export]');
};
const create=async page=>{
  await page.locator('[data-form=create] [name=name]').fill('Mới');
  await page.locator('[data-form=create] button.primary').click();
  await page.waitForSelector('#quick-title',{state:'attached'});
};
const write=async(page,text)=>{
  const n=count(await get(page,MAIN));
  await page.locator('#quick-title').fill(text);
  await page.locator('#quick-title').press('Enter');
  await saved(page,n+1);
};
const pick=async(page,text)=>{
  await page.setInputFiles('input[type=file]',{name:'ban-sao.json',mimeType:'application/json',buffer:Buffer.from(text)});
};
const confirm=page=>page.locator('[data-form=restore] button.primary').click();
const shot=(page,name)=>process.env.ANH&&page.screenshot({path:process.env.ANH+'/phuc-hoi-'+name+'.png'});
const fits=page=>page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth&&[...document.querySelectorAll('.copy-list button')].every(b=>{const r=b.getBoundingClientRect();return r.left>=0&&r.right<=innerWidth&&r.height>=44;}));
const older=async page=>{
  await page.locator('.backup-archive summary',{hasText:'Quay lại một bản cũ'}).click();
  return page.locator('.backup-archive .copy-list li');
};

const cases={
  async 'bản chính hỏng, khôi phục từ bản dự phòng'(){
    for(const [w,h] of [[1366,768],[390,844]]){
      const p=await open({[MAIN]:'{hỏng giữa chừng',[DAY]:'2026-12-26'+mine},{width:w,height:h});
      const first=await p.locator('main').innerText();
      ok('màn cứu dữ liệu nêu bản dự phòng còn đọc được '+w,/còn 1 bản đọc được/.test(first)&&/5 việc/.test(first),first);
      ok('màn cứu dữ liệu vừa khung '+w,await fits(p));
      await shot(p,'hong-'+w);
      await p.locator('[data-action=recover]').click();
      await confirm(p);
      ok('khôi phục đủ 5 việc '+w,await saved(p,5)===5);
      await p.reload();
      await p.waitForSelector('#quick-title',{state:'attached'});
      ok('tải lại vẫn đủ 5 việc '+w,count(await get(p,MAIN))===5);
      ok('phần hỏng được cất riêng '+w,(await get(p,DAMAGED))?.slice(10)==='{hỏng giữa chừng');
      await p.context().close();
    }
  },
  async 'R22-01: bản chính hỏng rồi nhập tệp cũ hơn'(){
    const p=await open({[MAIN]:'{hỏng',[DAY]:'2026-12-26'+mine});
    await pick(p,other);
    await confirm(p);
    ok('nhập xong tệp đã chọn',await saved(p,2)===2);
    const kept=await Promise.all([DAY,PREVIOUS,OLDER].map(k=>get(p,k)));
    ok('bản 5 việc vẫn còn đọc được',kept.some(raw=>count(raw)===5||count(raw?.slice(10)??null)===5),kept.map(raw=>raw?.slice(0,30)));
    await settings(p);
    const rows=await older(p);
    await shot(p,'cai-dat');
    await rows.filter({hasText:'5 việc'}).locator('[data-action=recover]').click();
    await confirm(p);
    ok('quay lại bản 5 việc từ Cài đặt',await saved(p,5)===5);
    await settings(p);
    const [file]=await Promise.all([p.waitForEvent('download'),p.locator('[data-action=damaged-save]').click()]);
    ok('tải được phần hỏng nguyên vẹn',await readFile(await file.path(),'utf8')==='{hỏng');
    await p.locator('[data-action=damaged-drop]').click();
    await p.locator('[data-form=damaged-drop] button.primary').click();
    ok('chỉ bỏ phần hỏng khi người chơi xác nhận',await until(()=>get(p,DAMAGED),v=>v===null)===null&&count(await get(p,MAIN))===5);
    await p.context().close();
  },
  async 'nhập thử nhiều tệp liền nhau'(){
    const p=await open({[MAIN]:mine});
    for(const [raw,n] of [[other,2],[third,3],[other,2]]){await pick(p,raw);await confirm(p);await saved(p,n);await p.waitForSelector('#dialog:not([open])',{state:'attached'});}
    await settings(p);
    const rows=await older(p);
    ok('bản gốc 5 việc còn trong danh sách sau ba lần nhập',await rows.filter({hasText:'5 việc'}).count()===1,await rows.allInnerTexts());
    await rows.filter({hasText:'5 việc'}).locator('[data-action=recover]').click();
    await confirm(p);
    ok('quay lại đúng bản gốc',await saved(p,5)===5&&await get(p,MAIN)===mine);
    await p.context().close();
  },
  async 'bản chính biến mất, bản dự phòng còn'(){
    const p=await open({[DAY]:'2026-12-26'+mine});
    ok('màn bắt đầu chỉ ra bản còn lại',await p.locator('.recovery [data-action=recover]').isVisible());
    ok('màn bắt đầu vừa khung',await fits(p));
    await shot(p,'mat-ban-chinh');
    await create(p);
    await settings(p);
    const rows=await older(p);
    ok('tạo nhân vật mới không xóa mất bản cũ',await rows.filter({hasText:'5 việc'}).count()>=1,await rows.allInnerTexts());
    await p.context().close();
  },
  async 'bản chính trống, bản dự phòng còn nhân vật'(){
    const p=await open({[MAIN]:JSON.stringify(fresh()),[DAY]:'2026-12-26'+mine});
    ok('màn bắt đầu chỉ ra bản còn lại',await p.locator('.recovery [data-action=recover]').isVisible());
    await create(p);
    await write(p,'Việc đầu của nhân vật mới');
    await settings(p);
    const rows=await older(p);
    ok('tạo mới và ghi tiếp vẫn giữ bản 5 việc',await rows.filter({hasText:'5 việc'}).count()===1,await rows.allInnerTexts());
    await rows.filter({hasText:'5 việc'}).locator('[data-action=recover]').click();
    await confirm(p);
    ok('khôi phục được bản 5 việc',await saved(p,5)===5);
    await p.context().close();
  },
  async 'mất bản chính ở bản 02.2, đã tạo nhân vật mới, hôm sau ghi tiếp'(){
    const p=await open({[MAIN]:profile('Mới',1,'2026-12-27T08:00:00+07:00'),[DAY]:'2026-12-26'+mine});
    await write(p,'Việc hôm sau');
    await settings(p);
    const rows=await older(p),five=rows.filter({hasText:'5 việc'});
    ok('bản của nhân vật cũ vẫn còn',await five.count()===1,await rows.allInnerTexts());
    await five.locator('[data-action=copy-drop]').click();
    await shot(p,'bo-ban-cu');
    await p.locator('#dialog [data-action=close]').click();
    ok('hủy thì bản cũ còn nguyên',(await all(p)).includes('Mây việc 5'));
    await five.locator('[data-action=copy-drop]').click();
    await p.locator('[data-form=copy-drop] button.primary').click();
    ok('chỉ người chơi xác nhận mới bỏ được bản cũ',!await until(async()=>(await all(p)).includes('Mây việc 5'),v=>!v)&&count(await get(p,MAIN))===2);
    await p.context().close();
  },
  async 'nhập tệp chưa có nhân vật'(){
    const p=await open({[MAIN]:mine,[DAY]:'2026-12-26'+other}),before=await all(p);
    await pick(p,JSON.stringify(fresh()));
    const said=await until(()=>p.locator('#toast').innerText(),v=>/chưa có nhân vật/.test(v));
    ok('bị từ chối, nói rõ, không đổi gì',/chưa có nhân vật/.test(said)&&await all(p)===before&&await p.locator('[data-form=restore]').count()===0,said);
    await p.context().close();
  },
  async 'bản chính hỏng lần hai khi phần hỏng cũ vẫn còn cất'(){
    const p=await open({[MAIN]:'{mới hỏng',[DAMAGED]:'2026-01-01{cũ hơn'}),before=await all(p);
    await pick(p,other);
    await p.locator('[data-form=restore] button.primary').click();
    const raw=p.locator('#dialog [data-action=raw]');await raw.waitFor();
    ok('chưa tải ra tệp thì không ô nhớ nào thay đổi',await all(p)===before);
    const [file]=await Promise.all([p.waitForEvent('download'),raw.click()]);
    ok('tải được phần vừa hỏng',await readFile(await file.path(),'utf8')==='{mới hỏng');
    await prove(p,await readFile(await file.path()));
    await p.locator('[data-form=restore] button.primary').click();
    ok('tải rồi thì khôi phục được, phần hỏng cũ còn nguyên',await saved(p,2)===2&&await get(p,DAMAGED)==='2026-01-01{cũ hơn');
    await p.context().close();
  },
  async 'tệp nhập hỏng'(){
    const p=await open({[MAIN]:mine,[DAY]:'2026-12-26'+other});
    const before=await all(p);
    await pick(p,'{"version":2}');
    await until(()=>p.locator('#toast').innerText());
    ok('tệp hỏng bị từ chối, không ô nhớ nào thay đổi',await all(p)===before&&await p.locator('[data-form=restore]').count()===0);
    await p.context().close();
  },
  async 'bộ nhớ trình duyệt đầy thật'(){
    // Hạn mức do chính Chromium áp. Bản đang dùng lớn hơn chỗ trống: không thể vừa cất nó vừa nhập bản mới.
    const big=JSON.stringify({...JSON.parse(mine),thu:'x'.repeat(150000)}),pad=270000;
    const p=await open({[MAIN]:big},undefined,700000);
    await quota(p,pad);
    const before=await all(p);
    await pick(p,other);
    await confirm(p);
    const dialog=p.locator('#dialog');
    await until(()=>dialog.locator('[data-needs-export]').first().isVisible());
    ok('hết chỗ: dừng lại, nói rõ, không đổi gì',await all(p)===before&&/không đủ chỗ/.test(await dialog.innerText()),{pad,text:await dialog.innerText()});
    await shot(p,'het-cho');
    const [file]=await Promise.all([p.waitForEvent('download'),dialog.locator('[data-action=raw]').click()]);
    ok('tệp tải ra đúng bằng bản đang dùng',await readFile(await file.path(),'utf8')===big);
    // Bấm tải không chứng minh là có tệp (Codex K-01 vòng 4).
    await confirm(p);
    await until(()=>dialog.locator('[data-error]').innerText(),t=>/chọn lại tệp/.test(t));
    ok('chỉ mới bấm tải thì vẫn chưa được thay',await all(p)===before);
    await prove(p,Buffer.from(other));
    ok('chọn nhầm tệp thì bị từ chối',/không khớp/.test(await dialog.locator('[data-error]').innerText()));
    await confirm(p);await until(()=>dialog.locator('[data-error]').innerText(),t=>/không đủ chỗ/.test(t));
    ok('chọn nhầm tệp rồi xác nhận: không đổi gì',await all(p)===before);
    await prove(p,await readFile(await file.path()));
    await shot(p,'da-doi-chieu');
    ok('hộp thoại còn mở sau khi tải tệp',await p.locator('[data-form=restore]').isVisible());
    await confirm(p);
    ok('sau khi đã có tệp thì nhập được',await saved(p,2)===2);
    await p.reload();
    await p.waitForSelector('main > *');
    ok('tải lại vẫn là bản vừa nhập',count(await get(p,MAIN))===2);
    await p.context().close();
  },
  async 'tệp xuất lớn hơn 5 MB nhập lại được'(){
    const big=JSON.stringify({...JSON.parse(mine),thu:'x'.repeat(5400000)}),p=await open({[MAIN]:big});
    await settings(p);
    const [file]=await Promise.all([p.waitForEvent('download'),p.locator('main [data-action=export]').first().click()]),raw=await readFile(await file.path(),'utf8');
    const q=await open();await q.fill('input[name=name]','Trống');await q.keyboard.press('Enter');await q.waitForSelector('#quick-title');
    await pick(q,raw);await confirm(q);
    ok('nhập lại đủ tiến trình từ tệp '+(raw.length/1048576).toFixed(1)+' MB',await saved(q,count(mine))===count(mine));
    await p.context().close();await q.context().close();
  },
  async 'bỏ phần hỏng: chỉ bỏ đúng phần đã hỏi'(){
    const p=await open({[MAIN]:mine,[DAMAGED]:'2026-01-01{cũ'});
    await settings(p);await p.locator('[data-action=damaged-drop]').first().click();
    await poke(p,{[DAMAGED]:'2026-01-02{mới hơn'});await until(()=>p.locator('[data-form=damaged-drop]').isVisible());
    await p.locator('[data-form=damaged-drop] button.primary').click();
    await until(()=>p.locator('#toast').innerText(),t=>/vừa đổi/.test(t));
    ok('phần hỏng đã đổi thì không bị bỏ nhầm',await get(p,DAMAGED)==='2026-01-02{mới hơn');
    await p.locator('[data-action=damaged-drop]').first().click();await p.locator('[data-form=damaged-drop] button.primary').click();
    ok('hỏi lại thì bỏ được',await until(async()=>await get(p,DAMAGED)===null));
    await p.context().close();
  },
  async 'Codex vòng 4: mọi ô đã đầy, trình duyệt chặn tải tệp'(){
    const make=(name,n)=>JSON.stringify(apply(apply(fresh(),{type:'create',name,avatar:'Thanh Vân'},new Date('2026-12-26T09:00:00+07:00')).state,{type:'dayAdd',text:'Việc riêng '+n},new Date('2026-12-26T09:0'+n+':00+07:00')).state);
    const last=make('Cuối',5),full={[MAIN]:last,[DAY]:new Date().toLocaleDateString('sv-SE',{timeZone:'Asia/Ho_Chi_Minh'})+make('Đầu ngày',6)};['','.2','.3','.4'].forEach((n,i)=>{full['thien-menh.save.previous'+n]=make('Bản '+i,i+1);});
    const p=await open(full),dialog=p.locator('#dialog'),error=dialog.locator('[data-error]');
    const cdp=await p.context().newCDPSession(p);await cdp.send('Browser.setDownloadBehavior',{behavior:'deny',browserContextId:(await cdp.send('Target.getTargetInfo')).targetInfo.browserContextId});
    await pick(p,other);await confirm(p);await until(()=>dialog.locator('[data-action=raw]').isVisible());
    const before=await all(p);
    await dialog.locator('[data-action=raw]').click();await confirm(p);await p.waitForTimeout(400);
    ok('tải bị chặn: bản cuối không bị thay',await all(p)===before&&await get(p,MAIN)===last&&/chọn lại tệp/.test(await error.innerText())&&/chỉ còn trong tệp/.test(await dialog.innerText())&&!/được giữ lại trong Cài đặt/.test(await dialog.innerText()),await error.innerText());
    await prove(p,Buffer.from(last));await confirm(p);
    ok('có đúng tệp thì thay được, và nói bản cũ chỉ còn trong tệp',await saved(p,2)===2&&/chỉ còn trong tệp/.test(await until(()=>p.locator('#toast').innerText())));
    await p.context().close();
  },
  async 'G-06: quay về bản cũ, đổi một thiết lập qua lại khi bộ nhớ đầy, rồi nhập tệp khác'(){
    const loud=JSON.stringify(apply(decode(mine),{type:'sound'},new Date('2026-12-26T21:00:00+07:00')).state);
    ok('bản mẫu đang bật âm thanh',decode(loud).muted===false);
    const p=await open({[MAIN]:loud});
    await pick(p,third);
    await confirm(p);
    await saved(p,3);
    await p.waitForSelector('#dialog:not([open])',{state:'attached'});
    // Sang ngày: bản đầu ngày được thay bằng bản đang dùng.
    await poke(p,{[DAY]:'2026-12-01'+(await get(p,DAY)).slice(10)});
    await write(p,'Việc thật trên bản mới');
    await settings(p);
    await (await older(p)).filter({hasText:'Mây'}).locator('[data-action=recover]').click();
    await confirm(p);
    await saved(p,5);
    await p.waitForSelector('#dialog:not([open])',{state:'attached'});
    await settings(p);
    const toggle=async muted=>{
      await p.locator('main [data-action=sound]').first().click();
      return until(async()=>decode(await get(p,MAIN)).muted===muted);
    };
    ok('tắt được âm thanh',await toggle(true));
    ok('bật lại được',await toggle(false));
    ok('bản chính về đúng từng chữ',await get(p,MAIN)===loud);
    // Không còn chỗ để cất thêm một bản. Cảnh bật tắt khi đầy sẵn nằm ở tests/kho-luu.test.js, vì Chromium không cho đo từng chữ.
    await quota(p,1);
    await pick(p,other);
    await confirm(p);
    await until(async()=>count(await get(p,MAIN))===2||await p.locator('[data-needs-export]').first().isVisible());
    const held=JSON.parse(await all(p)).filter(([key,value])=>key.startsWith('thien-menh.')&&value.includes('"name":"Mây"')).map(([key])=>key);
    ok('tiến trình Mây vẫn còn trong trình duyệt',held.length>0,JSON.parse(await all(p)).map(([key,value])=>key+':'+value.length));
    await p.context().close();
  },
  async 'mở lần đầu trên dữ liệu của bản trò chơi cũ'(){
    const context=await browser.newContext({viewport:{width:1366,height:768},locale:'vi-VN',timezoneId:'Asia/Ho_Chi_Minh'}),p=await context.newPage();
    p.on('pageerror',error=>errors.push(error.message));
    const old={[MAIN]:mine,[DAY]:'2026-12-26'+other,[PREVIOUS]:third,[DAMAGED]:'2026-01-01{cũ hơn'};
    await context.route('**/gieo.html',r=>r.fulfill({contentType:'text/html',body:'<p>'}));
    await p.goto(url+'gieo.html');
    await p.evaluate(old=>{for(const [k,v] of Object.entries(old))localStorage.setItem(k,v);},old);
    await p.goto(url);await p.waitForSelector('#quick-title',{state:'attached'});
    ok('mọi ô được chép sang đúng từng chữ',JSON.stringify(Object.entries(await cells(p)).sort())===JSON.stringify(Object.entries(old).sort()));
    await write(p,'Việc sau khi chuyển');
    const still=()=>p.evaluate(keys=>keys.map(k=>localStorage.getItem(k)),Object.keys(old));
    ok('ô cũ không bị sửa',JSON.stringify(await still())===JSON.stringify(Object.values(old)));
    // Một cửa sổ chạy bản cũ ghi tiếp vào chỗ cũ.
    const late=JSON.stringify(apply(decode(mine),{type:'dayAdd',text:'Ghi ở bản cũ'},new Date('2026-12-27T08:00:00+07:00')).state);
    const q=await context.newPage();await q.goto(url+'gieo.html');
    await q.evaluate(([k,v])=>localStorage.setItem(k,v),[MAIN,late]);
    const box=p.locator('#backup-alert');
    await until(()=>box.isVisible());
    ok('phần ghi ở bản cũ được cất riêng và báo rõ',/bản trò chơi cũ/.test(await box.innerText())&&Object.values(await cells(p)).includes(late)&&count(await get(p,MAIN))===6,await box.innerText());
    await box.locator('[data-action=vault-seen]').click();
    ok('đã rõ thì thôi nhắc',!await box.isVisible());
    await p.reload();await p.waitForSelector('#quick-title',{state:'attached'});
    ok('tải lại không nhắc và không cất thêm lần nữa',!await box.isVisible()&&count(await get(p,MAIN))===6);
    await context.close();
  },
  async 'không mở được kho: xem, xuất, không ghi, mở lại được'(){
    for(const [w,h] of [[1366,768],[390,844]]){
      const p=await open({[MAIN]:mine},{width:w,height:h}),before=await all(p);
      await p.evaluate(([k,v])=>localStorage.setItem(k,v),[MAIN,mine]);
      await p.addInitScript(()=>{if(!sessionStorage.mo){const real=IDBFactory.prototype.open;IDBFactory.prototype.open=function(name,...rest){if(rest.length)throw new DOMException('khóa','UnknownError');return real.call(this,name);};}});
      await p.reload();const box=p.locator('#backup-alert');await until(()=>box.isVisible());
      ok('nói rõ và vừa màn hình '+w,/chưa mở được kho lưu/.test(await box.innerText())&&await fits(p),await box.innerText());
      await shot(p,'kho-dong-'+w);
      const input=p.locator('#quick-title');await input.evaluate(el=>{const d=el.closest('details');if(d)d.open=true;});
      await input.fill('Việc chưa lưu');await input.press('Enter');
      await until(()=>p.locator('#toast').innerText(),t=>/Chưa có gì được ghi/.test(t));
      ok('từ chối ghi, chữ còn trong ô, kho không đổi '+w,await input.inputValue()==='Việc chưa lưu'&&await all(p)===before,await p.locator('#toast').innerText());
      const [file]=await Promise.all([p.waitForEvent('download'),box.locator('[data-action=export]').click()]);
      ok('xuất được '+w,count(await readFile(await file.path(),'utf8'))===5);
      await p.evaluate(()=>{sessionStorage.mo='1';});await box.locator('[data-action=vault-retry]').click();
      await p.waitForSelector('#quick-title',{state:'attached'});await until(()=>box.isVisible(),v=>!v);
      ok('thử lại thì dùng tiếp được '+w,!await box.isVisible()&&count(await get(p,MAIN))===5);
      await p.context().close();
    }
  },
  async 'hai nhánh chỉ khác giờ nghỉ, nhật ký giống hệt'(){
    // Giờ nghỉ không ghi nhật ký, nên hai bản này có cùng dòng nhật ký cuối.
    const now=new Date('2026-12-26T21:00:00+07:00');
    const rest=minutes=>JSON.stringify(apply(decode(mine),{type:'dayRest',rest:minutes},now).state);
    const noon=rest([720,780]),half=rest([750,810]);
    ok('hai nhánh có nhật ký giống nhau',JSON.stringify(decode(noon).log)===JSON.stringify(decode(half).log)&&noon!==half);
    const p=await open({[MAIN]:half,[DAY]:'2026-12-26'+noon});
    await write(p,'Việc mới một');
    await p.locator('.hud-dock [data-target=tasks]').click();
    await p.locator('.day-book [data-day-rest]').selectOption('690,750');
    await until(async()=>decode(await get(p,MAIN)).dongNgay?.rest?.[0]===690);
    const kept=JSON.parse(await all(p)).map(([,value])=>value);
    ok('nhánh nghỉ 12:00 còn nguyên',kept.some(value=>value.endsWith(noon)));
    await p.reload();
    await settings(p);
    ok('nhánh ấy có trong danh sách quay lại',await (await older(p)).count()>=2);
    await p.context().close();
  },
  async 'bản chính hỏng khi trang đang mở'(){
    const p=await open({[MAIN]:mine});
    const q=await p.context().newPage();
    await q.goto(url);
    await q.waitForSelector('#quick-title',{state:'attached'});
    await poke(q,{[MAIN]:'{hỏng'});
    await p.waitForSelector('.recovery');
    ok('tab đang mở đưa ra bản còn trong tay',/Bản đang mở trong tab này/.test(await p.locator('main').innerText()));
    await p.locator('[data-action=recover][data-id=memory]').click();
    await confirm(p);
    ok('cứu được từ tab đang mở',await saved(p,5)===5);
    await p.context().close();
  }
};
for(const [name,run] of Object.entries(cases)){
  console.log('— '+name);
  await run().catch(error=>broken(name,error));
}
await browser.close();
close();
process.exitCode=end(errors);
