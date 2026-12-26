// Đi trọn vòng trong ứng dụng thật bằng sự kiện bàn phím thật: ngã → khắc lời → hai bài luyện → trở lại → đặt chân.
// node tools/app-shot.mjs tools/e2e.mjs   (đặt OUT=thư mục để lưu ảnh)
const out=process.env.OUT??'evidence';
export default async page=>{
  const shot=n=>page.screenshot({path:`${out}/${n}.png`}),log=[];
  const state=()=>page.evaluate(()=>({t:+NT.w.t.toFixed(1),state:NT.w.state,panel:NT.panel,mode:NT.w.hero.mode,respect:NT.w.heron.respect,poise:+NT.w.heron.poise.toFixed(0),said:document.querySelector('#caption').textContent,falls:NT.data.falls,trained:NT.w.trained.join()}));
  const wait=async(expr,ms=40000)=>{const end=Date.now()+ms;while(Date.now()<end){if(await page.evaluate(expr))return true;await page.waitForTimeout(60);}throw Error('Hết giờ: '+expr+' '+JSON.stringify(await state()));};
  const ok=(name,v)=>{log.push([v?'đạt':'HỎNG',name]);console.log(v?'đạt ':'HỎNG',name);if(!v)process.exitCode=1;};
  await page.evaluate(async()=>{ // phi công: đổi quyết định của người máy thành phím bấm thật
    const {createBot}=await import('/lab/nghich-thien/game/bot.js');const down=new Set(),key=(code,on)=>{if(on===down.has(code))return;on?down.add(code):down.delete(code);window.dispatchEvent(new KeyboardEvent(on?'keydown':'keyup',{code,bubbles:true}));},tap=c=>{key(c,true);setTimeout(()=>key(c,false),30);};
    let goal=null,bot=null;const go=()=>{requestAnimationFrame(go);const w=NT.w,h=w.hero;let i={mx:0,mz:0};
      if(goal){const dx=goal.x-h.x,dz=goal.z-h.z;if(Math.hypot(dx,dz)>(goal.r??22)){i.mx=Math.abs(dx)>14?Math.sign(dx):0;i.mz=Math.abs(dz)>14?Math.sign(dz):0;i.run=goal.run;}else goal=null;}
      else if(bot)i=bot(w);
      key('KeyD',i.mx>.3);key('KeyA',i.mx<-.3);key('KeyS',i.mz>.3);key('KeyW',i.mz<-.3);key('ShiftLeft',!!i.run);
      if(i.attack)tap('KeyJ');if(i.dash)tap('Space');if(i.guard){key('KeyK',true);setTimeout(()=>key('KeyK',false),90);}};go();
    window.PILOT={go:(x,z,r,run)=>{goal={x,z,r,run};},get idle(){return !goal;},fight:o=>{bot=createBot(o);},stop:()=>{bot=goal=null;},tap,use:f=>{bot=f;}};
  });
  await page.click('[data-enter=sound]');await page.waitForTimeout(2200);await shot('02-bo-dam');
  await page.evaluate(()=>PILOT.go(120,150,20,true));
  await wait('NT.w.attempts.length>0||NT.panel==="vow"||NT.w.hero.mode==="stagger"',25000);await shot('03-bi-gat');
  // Phàm Nhân lì lợm: đi thẳng vào cho tới lúc ngã
  await page.evaluate(()=>PILOT.use(w=>({mx:-Math.sign(w.hero.x)*(Math.abs(w.hero.x)>60),mz:w.hero.z>120?-1:0,run:w.hero.z>330,dash:!!w.heron.act?.hits.some(h=>h.kind==='flick'&&h.locked&&!h.done&&h.at-w.t<.10)})));
  await wait('NT.panel==="vow"',60000);await page.evaluate(()=>PILOT.stop());await page.waitForTimeout(900);await shot('04-tinh-lai');
  ok('Ngã rồi tỉnh lại bên bếp lửa, được hỏi về nét khắc',true);
  await page.click('.choices button:nth-child(3)');ok('Nét khắc được ghi',await page.evaluate('NT.data.vow')==='chan');
  const travel=async(...pts)=>{for(const [x,z] of pts){await page.evaluate(([x,z])=>PILOT.go(x,z,26,false),[x,z]);await wait('PILOT.idle&&NT.w.hero.mode==="free"',40000);}};
  await travel([-300,740],[-560,350]);await page.waitForTimeout(500);await shot('05-tan-thong');
  await page.evaluate(()=>PILOT.tap('KeyE'));await wait('NT.w.activity?.id==="tinh"',3000);
  await page.evaluate(()=>PILOT.use(w=>{const p=w.activity?.drop;return p?.locked&&Math.hypot(w.hero.x-p.x,w.hero.z-p.z)<48?{mx:p.x>-560?-1:1}:{};}));
  await wait('NT.w.activity?.drop?.locked');await page.waitForTimeout(120);await shot('06-bong-qua-thong');
  await wait('NT.panel==="lapse"',50000);await page.evaluate(()=>PILOT.stop());await page.waitForTimeout(500);await shot('07-luyen-khi');ok('Bài tĩnh xong, sang Luyện Khí',await page.evaluate('NT.w.state')===1);
  await page.click('.sheet button');await page.waitForTimeout(300);
  ok('Chưa quay lại đầm thì ống trúc chưa mở',await page.evaluate('NT.w.faced')===false);
  await page.evaluate(()=>{PILOT.go(150,330,30,true);});await wait('PILOT.idle',20000);await page.evaluate(()=>PILOT.fight({eyes:'water',jitter:.03,seed:6}));
  await wait('NT.w.faced',30000);await page.evaluate(()=>PILOT.stop());ok('Quay lại đầm khi là Luyện Khí, nó để tâm',true);await shot('07b-tro-lai');
  await travel([380,770],[470,620],[560,512]);await page.evaluate(()=>PILOT.tap('KeyE'));await wait('NT.w.activity?.id==="dap"',3000);
  await page.evaluate(()=>PILOT.use(w=>{const p=w.activity?.drop;return {guard:!!p?.locked&&p.at-w.t<.09&&w.t-w.hero.lastPress>.45};}));
  await wait('NT.w.activity?.drop?.locked');await shot('08-ong-truc');
  await wait('NT.panel==="lapse"',50000);await page.evaluate(()=>PILOT.stop());ok('Bài đỡ ống trúc xong, sang Viên mãn',await page.evaluate('NT.w.state')===2);
  await page.click('.sheet button');await page.waitForTimeout(300);
  await page.evaluate(()=>{PILOT.go(150,300,30,true);});await wait('PILOT.idle',20000);await page.evaluate(()=>PILOT.fight({eyes:'water',jitter:.02,seed:4}));
  await wait('NT.w.heron.respect>=3',90000).catch(()=>{});await shot('09-doi-mat');
  const t0=Date.now();while(Date.now()-t0<150000&&!(await page.evaluate('NT.data.outcomes.includes("planted")')))await page.waitForTimeout(120);
  await page.waitForTimeout(1200);await shot('10-dat-chan');ok('Đi tới cảnh đặt chân bằng phím thật',await page.evaluate('NT.data.outcomes.includes("planted")'));
  await wait('NT.w.heron.scene?.vastSaid',20000);await page.waitForTimeout(3600);await shot('11-bong-lon');
  await wait('NT.panel==="finale"',30000);await page.waitForTimeout(400);await shot('12-sau-do');ok('Cảnh kết mở bảng lời kết',true);
  await page.evaluate(()=>PILOT.stop());await page.click('.sheet button');const mem=()=>page.evaluate(()=>JSON.stringify({...NT.data,facts:[...NT.data.facts].sort()})),before=await mem();
  await page.reload();await page.waitForSelector('body[data-ready]');ok('Tải lại giữ nguyên ký ức',await mem()===before);
  ok('Không đụng khóa lưu nào khác',(await page.evaluate('Object.keys(localStorage).join()'))==='thien-menh.lab.nghich-thien.v1');
};
