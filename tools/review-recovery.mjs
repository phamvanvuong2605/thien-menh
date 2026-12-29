// Kiểm phục hồi dữ liệu bằng thao tác thật trong Chromium: bấm nút, nhập tệp, tải lại trang.
// Chạy: node tools/review-recovery.mjs [cổng]. ANH=thư-mục để lưu ảnh. Chỉ dùng hồ sơ tạm và dữ liệu giả.
import {readFile} from 'node:fs/promises';
import {apply,fresh} from '../game/engine.js';
import {decode} from '../game/storage.js';
import {launch,report,site,until} from './trinh-duyet.mjs';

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

async function open(entries={},size={width:1366,height:768}){
  const context=await browser.newContext({viewport:size,locale:'vi-VN',timezoneId:'Asia/Ho_Chi_Minh',acceptDownloads:true});
  const page=await context.newPage();
  page.setDefaultTimeout(15000);
  page.on('pageerror',error=>errors.push(error.message));
  await page.goto(url);
  await page.waitForSelector('[data-form=create]');
  await seed(page,entries);
  return page;
}
async function seed(page,entries){
  await page.evaluate(entries=>{for(const [k,v] of Object.entries(entries))localStorage.setItem(k,v);},entries);
  await page.reload();
  await page.waitForSelector('main > *');
}
const get=(page,key)=>page.evaluate(key=>localStorage.getItem(key),key);
const count=raw=>{try{return decode(raw).tasks.length;}catch{return null;}};
const saved=(page,n)=>until(async()=>count(await get(page,MAIN)),value=>value===n);
const all=page=>page.evaluate(()=>JSON.stringify(Object.entries(localStorage).sort()));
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
    const kept=await p.evaluate(keys=>keys.map(k=>localStorage.getItem(k)),[DAY,PREVIOUS,OLDER]);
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
    const p=await open();
    // Bản đang dùng lớn hơn chỗ trống: không thể vừa cất nó vừa nhập bản mới.
    const big=JSON.stringify({...JSON.parse(mine)});
    const pad=await p.evaluate(([key,raw])=>{
      localStorage.clear();
      localStorage.setItem(key,raw);
      let bytes=0;
      for(const chunk of [262144,8192,512,64])for(;;){
        try{localStorage.setItem('thu.dem.'+bytes,'x'.repeat(chunk));bytes+=chunk;}
        catch(error){if(error.name!=='QuotaExceededError')throw error;break;}
      }
      return bytes;
    },[MAIN,big]);
    await p.reload();
    await p.waitForSelector('main > *');
    const before=await all(p);
    await pick(p,other);
    await confirm(p);
    const dialog=p.locator('#dialog');
    await until(()=>dialog.locator('[data-needs-export]').isVisible());
    ok('hết chỗ: dừng lại, nói rõ, không đổi gì',await all(p)===before&&/không đủ chỗ/.test(await dialog.innerText()),{pad,text:await dialog.innerText()});
    await shot(p,'het-cho');
    const [file]=await Promise.all([p.waitForEvent('download'),dialog.locator('[data-needs-export]').click()]);
    ok('tệp tải ra đúng bằng bản đang dùng',await readFile(await file.path(),'utf8')===big);
    ok('hộp thoại còn mở sau khi tải tệp',await p.locator('[data-form=restore]').isVisible());
    await confirm(p);
    ok('sau khi đã có tệp thì nhập được',await saved(p,2)===2);
    await p.reload();
    await p.waitForSelector('main > *');
    ok('tải lại vẫn là bản vừa nhập',count(await get(p,MAIN))===2);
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
    await p.evaluate(key=>localStorage.setItem(key,'2026-12-01'+localStorage.getItem(key).slice(10)),DAY);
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
    const fill=()=>p.evaluate(()=>{
      for(const chunk of [262144,8192,512,64,8,1])for(;;){
        try{localStorage.setItem('thu.dem.'+(window.lap=(window.lap??0)+1),'x'.repeat(chunk));}
        catch(error){if(error.name!=='QuotaExceededError')throw error;break;}
      }
      // Tên khóa cũng tốn chỗ, nên phần lẻ cuối cùng phải nối dài một khóa sẵn có.
      const last=Object.keys(localStorage).find(key=>key.startsWith('thu.dem.'));
      for(;;)try{localStorage.setItem(last,localStorage.getItem(last)+'x');}catch{break;}
    });
    await fill();
    ok('bật lại được khi bộ nhớ đầy',await toggle(false));
    ok('bản chính về đúng từng chữ',await get(p,MAIN)===loud);
    // Ô vừa nhường để lại chỗ trống: lấp nốt, để không còn chỗ cất thêm một bản.
    await fill();
    await pick(p,other);
    await confirm(p);
    await until(async()=>count(await get(p,MAIN))===2||await p.locator('[data-needs-export]').isVisible());
    const held=JSON.parse(await all(p)).filter(([key,value])=>key.startsWith('thien-menh.')&&value.includes('"name":"Mây"')).map(([key])=>key);
    ok('tiến trình Mây vẫn còn trong trình duyệt',held.length>0,JSON.parse(await all(p)).map(([key,value])=>key+':'+value.length).filter(x=>!x.startsWith('thu')));
    await p.context().close();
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
    await q.evaluate(key=>localStorage.setItem(key,'{hỏng'),MAIN);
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
