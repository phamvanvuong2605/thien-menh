// Việc lớn, đi trọn đường của người chơi trên trình duyệt thật: ghi một câu, làm một phần, bận đột xuất, không kịp hạn, hoàn tác, tải lại.
// Chạy: node tools/review-khai-nguyen.mjs [rộng] [cao] [cổng]. ANH=thư-mục để lưu ảnh.
import * as tools from './trinh-duyet.mjs';
const {launch,report,site,until}=tools;
const [,,w='1280',h='800',port]=process.argv,{ok,broken,end}=report(),{url,close}=await site(port),errs=[];
const b=await launch();
try{
  const ctx=await b.newContext({viewport:{width:+w,height:+h},locale:'vi-VN',timezoneId:'Asia/Ho_Chi_Minh',hasTouch:+w<500}),p=await ctx.newPage();
  p.setDefaultTimeout(8000);
  p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>{if(m.type()==='error')errs.push(m.text());});
  const text=s=>p.locator(s).first().innerText({timeout:800}).catch(()=>''),sees=(s,re)=>until(()=>text(s),t=>re.test(t),5000).then(t=>re.test(t??'')||t);
  const good=(name,x)=>ok(name,x===true,x),count=s=>p.locator(s).count();
  // Bản lưu nằm ở localStorage; khi gộp PR #71 thì nằm trong IndexedDB và đã có sẵn hàm đọc.
  const save=()=>tools.savedState?tools.savedState(p):p.evaluate(()=>{for(const k of Object.keys(localStorage)){try{const s=JSON.parse(localStorage[k]);const x=s?.tasks?s:s?.state;if(x?.tasks)return x;}catch{}}return null;});
  const clear=async()=>{for(let i=0;i<4&&await count('#dialog[open]');i++){await p.keyboard.press('Escape');await p.waitForTimeout(80);}};
  const tab=async id=>{await clear();if(!await count('.journey-book'))await p.locator('[data-action=day-open]').first().click();await p.locator('[data-action=journey-tab][data-id='+id+']').click();await p.waitForTimeout(80);};
  const add=async t=>{await clear();const f=await count('#day-lines')?'#day-lines':'#quick-title';await p.fill(f,t);await p.press(f,'Enter');await until(()=>p.inputValue(f),v=>v==='');await p.waitForTimeout(120);await clear();};
  const shot=n=>process.env.ANH&&p.screenshot({path:process.env.ANH+'/lon-'+w+'-'+n+'.png'});
  const at=async t=>{await p.clock.setSystemTime(new Date(t+':00+07:00'));for(let i=0;i<2;i++){await p.clock.fastForward(11000);await p.waitForTimeout(60);}};
  await p.clock.install({time:new Date('2026-12-28T08:00:00+07:00')});
  await p.goto(url);await p.fill('input[name=name]','An');await p.keyboard.press('Enter');await p.waitForSelector('#quick-title');

  await p.fill('#quick-title','Viết luận văn 60 giờ trong 20 ngày');
  good('Gõ một câu là thấy phần hôm nay và ngày dự kiến xong',await sees('[data-day-preview]',/chừng 60 giờ[\s\S]*hôm nay, dự kiến xong/));
  await shot('go');await add('Viết luận văn 60 giờ trong 20 ngày');
  good('Ghi xong, việc nên làm bây giờ là phần hôm nay của việc lớn',await sees('.hud-tracker .day-now',/Viết luận văn[\s\S]*Phần hôm nay còn/));
  await p.locator('.hud-tracker .day-now [data-action=dayStart]').click();
  good('Một chạm là đồng hồ chạy',await sees('.hud-tracker .day-now',/Đang làm/));
  for(let i=0;i<30;i++){await p.clock.fastForward(60000);await p.waitForTimeout(5);}
  await clear();await p.locator('.hud-tracker .day-now [data-action=dayStop]').click();
  await until(save,s=>s&&!s.timer);let s=await save();
  ok('Xong phần hôm nay không khép cả việc',!Object.keys(s.grants).some(k=>k.endsWith(':all')),Object.keys(s.grants));
  await tab('lon');
  good('Trang Việc lớn trừ đúng phần vừa làm',await sees('.kn-card',/Đã làm (2[89]|30) phút trên chừng 60 giờ/));
  ok('Hai tuần tới có đủ 14 ngày',await count('.kn-strip button')===14);

  await p.locator('.kn-strip button').nth(1).click();await p.locator('#dialog .kn-chips label',{hasText:'Không làm được'}).click();
  await p.fill('#dialog input[name=to]','2026-12-31');await p.locator('#dialog button.primary').click();
  good('Báo bận ba ngày: nói hệ quả và mời hoàn tác',await sees('.day-undo',/tới thứ 5 31\/12 không làm việc lớn\..*(kịp|xong)[\s\S]*Hoàn tác/));
  ok('Ba ngày bận trống việc lớn',(await p.locator('.kn-strip button em').allInnerTexts()).slice(1,4).join()==='bận,bận,bận');
  await shot('ban');await p.locator('[data-action=day-undo]').click();
  await until(save,s=>!s.khaiNguyen?.off);ok('Hoàn tác xóa sạch ngày bận',!(await save()).khaiNguyen?.off);

  await add('Làm web 40 giờ hạn 15/1');
  good('Không đủ ngày: nói thiếu bao nhiêu',await sees('[data-kn-ways]',/thiếu \d+ giờ/));
  const kinds=await p.locator('[data-action=kn-way]').allInnerTexts();ok('Có ít nhất ba lối gỡ',kinds.length>=3,kinds);await shot('go-roi');
  const before=JSON.stringify((await save()).tasks);
  await p.locator('[data-action=kn-way]').first().click();
  good('Chọn một lối là mọi hạn đều kịp',await sees('.day-undo',/Mọi hạn đều kịp/));ok('Hộp lối gỡ biến mất',!await count('[data-kn-ways]'));
  await p.locator('[data-action=day-undo]').click();await until(save,s=>JSON.stringify(s.tasks)===before);
  ok('Hoàn tác trả lại đúng từng chữ',JSON.stringify((await save()).tasks)===before);
  await p.locator('[data-action=kn-way]').first().click();await sees('.day-undo',/kịp/);

  await add('Dự án: học đàn');
  const dan=p.locator('.kn-card',{hasText:'Học đàn'});
  ok('Việc chưa ước được không bị bịa số giờ',/Chưa rõ lớn chừng nào/.test(await dan.innerText()),await dan.innerText());
  await dan.locator('[data-kind=left]').click();await p.locator('#dialog .kn-chips label').nth(1).click();await p.locator('#dialog button.primary').click();
  ok('Ước bằng một chạm chọn cỡ',await until(()=>dan.innerText(),t=>/Chừng 20 giờ/.test(t))!==undefined&&/Chừng 20 giờ/.test(await dan.innerText()),await dan.innerText());
  await dan.locator('.day-more summary').click();await dan.locator('[data-kind=steps]').click();
  await p.fill('#dialog textarea','Chọn đàn 2 giờ\nHọc hợp âm 8 giờ\nTập bài đầu tiên 10 giờ');await p.locator('#dialog button.primary').click();
  ok('Chia phần xong thấy phần tiếp theo',/0\/3 phần\. Tiếp theo: Chọn đàn/.test(await until(()=>dan.innerText(),t=>/phần\. Tiếp/.test(t))));
  await dan.locator('.kn-parts summary').click();await dan.locator('[data-kn-step="0"]').check();
  ok('Đánh dấu một phần, danh sách vẫn mở',/1\/3 phần\. Tiếp theo: Học hợp âm/.test(await until(()=>dan.innerText(),t=>/1\/3/.test(t)))&&await dan.locator('.kn-parts').evaluate(e=>e.open));

  await tab('today');await add('Gọi bảo hiểm 15p');
  for(const day of ['28','29','30']){
    await at('2026-12-'+day+'T09:00');await clear();
    if(day!=='28')await p.locator('.day-row',{hasText:'Gọi bảo hiểm'}).waitFor();
    const row=p.locator('.day-row',{hasText:'Gọi bảo hiểm'});await row.locator('summary').click();await row.locator('[data-to=tomorrow]').click();await p.waitForTimeout(120);
  }
  await at('2026-12-31T09:00');await clear();
  good('Việc dời ba lần: mời đổi cách, không trách',await sees('[data-kn-stuck]',/Gọi bảo hiểm.*dời 3 lần/));await shot('dinh');
  await p.locator('[data-action=kn-try]').click();
  good('Chọn làm thử là đồng hồ chạy ngay',await sees('.day-book .day-now',/Đang làm[\s\S]*Gọi bảo hiểm/));
  await p.locator('.day-book .day-now [data-action=dayDone]').click();await until(save,s=>s&&!s.timer);await clear();

  await p.reload();await p.waitForSelector('[data-action=day-open]');await tab('lon');s=await save();
  ok('Tải lại không mất gì',await count('.kn-card')===3&&s.tasks.filter(t=>t.lon).length===3);
  const web=p.locator('.kn-card',{hasText:'Làm web'});
  await web.locator('.day-more summary').click();
  const cut=await web.locator('.day-more>div button').evaluateAll(list=>list.filter(e=>{const r=e.getBoundingClientRect(),x=Math.min(r.right-3,innerWidth-1);return r.left<0||r.right>innerWidth||!e.contains(document.elementFromPoint(r.left+4,r.top+r.height/2))&&r.top>0&&r.bottom<innerHeight;}).map(e=>e.innerText));
  ok('Bảng "Thêm" hiện trọn mọi mục, không bị cắt',!cut.length,cut);await shot('them');
  await p.keyboard.press('Escape');ok('Esc chỉ khép bảng thao tác, sổ vẫn mở',!await web.locator('.day-more').evaluate(e=>e.open)&&await count('.kn-card')===3);
  await web.locator('.day-more summary').click();await web.locator('[data-action=dayDone]').click();
  await until(save,s=>Object.keys(s.grants).some(k=>s.tasks.find(t=>t.title==='Làm web')?.id+':all'===k));await clear();
  ok('Xong cả việc: thẻ rời khỏi danh sách',await until(()=>count('.kn-card'),n=>n===2)===2);
  good('Xong cả việc cũng mời hoàn tác ngay tại chỗ',await sees('.day-undo',/Đã xong cả việc Làm web[\s\S]*Hoàn tác/));
  await p.fill('#day-lines','Viết tiểu thuyết');good('Ghi ở trang này là việc lớn, dù chưa nói số giờ',await sees('.journey-book [data-day-preview]',/Việc lớn\s*chưa rõ bao nhiêu giờ/));
  await add('Viết tiểu thuyết');ok('Thẻ mới nằm trong danh sách',await until(()=>count('.kn-card'),n=>n===3)===3);
  await add('Làm slide 3 giờ trong 3 ngày');
  const slide=p.locator('.kn-card',{hasText:'Làm slide'});await slide.locator('[data-kind=log]').click();await p.fill('#dialog input[name=hours]','3');await p.locator('#dialog button.primary').click();
  good('Đủ số giờ ước thì hỏi xong chưa',await sees('.kn-ask',/đã làm đủ 3 giờ như ước\. Xong rồi, hay còn nữa[\s\S]*Xong cả việc/));await shot('du-gio');
  await p.locator('.kn-ask [data-action=dayDone]').click();ok('Chạm một lần là khép được việc',await until(()=>count('.kn-card'),n=>n===3)===3);
  await clear();await tab('today');await p.fill('#day-lines','Ốm 4 ngày');
  good('Báo ốm thì mời chừa ngày, không chỉ ghi thành việc',await sees('.journey-book [data-day-preview]',/Báo vắng tới/));
  await p.locator('.journey-book [data-day-preview] [data-kind=day]').click();await p.locator('#dialog button.primary').click();
  good('Một chạm nữa là lịch tính lại',await sees('.day-undo',/không làm việc lớn/));await p.fill('#day-lines','');await clear();await tab('lon');await shot('cuoi');
  const over=await p.evaluate(()=>Math.max(document.documentElement.scrollWidth-innerWidth,...[...document.querySelectorAll('dialog[open]')].map(e=>e.scrollWidth-e.clientWidth)));
  ok('Không tràn ngang',over<=0,over);
  const small=await p.evaluate(()=>[...document.querySelectorAll('.kn-page button,.kn-page summary')].filter(e=>e.offsetHeight&&e.offsetHeight<40&&!e.classList.contains('link')).map(e=>e.innerText+e.offsetHeight));
  ok('Nút đủ lớn cho ngón tay',!small.length,small);
}catch(error){broken('Việc lớn '+w,error);if(process.env.ANH)await b.contexts()[0]?.pages()[0]?.screenshot({path:process.env.ANH+'/lon-'+w+'-hong.png'}).catch(()=>{});}
await b.close();close();
end(errs);
