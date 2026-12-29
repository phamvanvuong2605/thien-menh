// Kiểm tra phòng trải nghiệm bằng trình duyệt thật: node lab/van-dao/kiem-tra.cjs [thư mục ảnh]
const {chromium}=require('playwright'),path=require('path');
const u='file://'+path.join(__dirname,'index.html'),anh=process.argv[2];
const loi=[],dung=(d,m)=>{if(!d)loi.push(m)};
(async()=>{
const b=await chromium.launch();
const trang=async o=>{const c=await b.newContext(o),p=await c.newPage();p.on('pageerror',e=>loi.push('lỗi trang: '+e.message));p.on('console',m=>m.type()==='error'&&loi.push('console: '+m.text()));p.on('request',q=>!/^(file|data|blob):/.test(q.url())&&loi.push('gọi mạng: '+q.url()));return p};
// 1. Độ: đi mọi đường trong trang, theo chiều sâu, bằng cách nạp lại trạng thái phiên.
const do_=async()=>{const p=await trang({viewport:{width:900,height:800}});await p.goto(u+'#do');
 const kq=await p.evaluate(()=>{
  const thay=new Map(),het={},xau=[];let canh=0;
  const L=()=>document.querySelector('#do .loi'),nut=()=>[...L().querySelectorAll('button[data-v]')].map(x=>x.dataset.v);
  const K='van-dao:do',lay=()=>sessionStorage.getItem(K);
  const dat=j=>{Object.keys(s).forEach(k=>delete s[k]);Object.assign(s,JSON.parse(j));veDo(false)};
  const q=[(veDo(false),lay())];
  // gộp trạng thái tương đương: chỉ giữ những điều còn ảnh hưởng tới phần sau
  const THAY=['rang','la','lo','ca','dinh'],SAU=['thung','phong','lai'];
  const khoa=j=>{const o=JSON.parse(j),c=new Set(o.biet),som=['mo','chang','vole'].includes(o.b);
   const biet=[...(som?THAY:[]),...SAU].filter(x=>c.has(x));if(['set','sau','het'].includes(o.b))biet.length=0;
   return JSON.stringify([o.b,som&&o.i,o.b==='chang'&&[o.cho,o.them],biet,THAY.some(x=>c.has(x)),o.b==='vole'?[o.noi,o.vua]:o.noi[0],o.ban,o.cau,o.tho,o.b==='set'&&[o.set,o.n],o.ben])};
  while(q.length){const j=q.pop(),k=khoa(j);if(thay.has(k))continue;thay.set(k,1);dat(j);canh++;
   const t=L().textContent;if(/undefined|\[object|null/.test(t))xau.push(j.slice(0,160)+' :: '+t.slice(0,80));
   const n=nut();if(!n.length)xau.push('cụt: '+j);
   if(s.b==='het'){const h=kq();het[h+':'+s.ben]=1;continue}
   for(const v of n){dat(j);lam(v);q.push(lay())}}
  return{canh,het:Object.keys(het).sort(),xau:xau.slice(0,5)}});
 console.log('Độ:',kq.canh,'trạng thái khác nhau,',kq.het.length,'kết');dung(kq.het.length===18,'thiếu kết: '+kq.het);kq.xau.forEach(x=>loi.push(x));
 // tải lại giữa chừng
 await p.evaluate(()=>lam('lai'));await p.click('[data-v=len]');await p.click('.chon [data-v="cho:bep"]');const t=await p.textContent('#do .loi');await p.reload();dung(t===await p.textContent('#do .loi'),'tải lại mất chỗ đang ngồi')};
// 2. Tức Kinh: mở lớp, viết, tải lại, sửa, xóa
const kinh_=async()=>{const p=await trang({viewport:{width:1000,height:800}});await p.goto(u+'#tuc-kinh');
 dung(await p.locator('.le blockquote').count()===0,'chữ ngoài lề hiện sẵn');
 for(let i=0;i<3;i++)await p.click('#k-tiep');await p.click('#k-mo');
 for(let t=0;t<9;t++){dung(await p.locator('.le blockquote').count()===0,'tiết '+(t+1)+' hiện lề trước');
  while(await p.locator('#k-tiep').count())await p.click('#k-tiep');
  dung(await p.locator('#k-viet').count()===1,'tiết '+(t+1)+' không viết được');
  if(t===7){await p.fill('#k-viet','hơi này <b>x</b>');await p.click('#k-luu');await p.reload();await p.click('[data-t="7"]');while(await p.locator('#k-tiep').count())await p.click('#k-tiep');
   dung(await p.textContent('#k-cua')==='hơi này <b>x</b>','lời viết không còn đúng sau khi tải lại');await p.click('#k-sua');await p.fill('#k-viet','khác');await p.click('#k-luu');dung(await p.textContent('#k-cua')==='khác','sửa không được');
   await p.click('#k-xoa');dung(await p.evaluate(()=>localStorage.length)===0,'xóa còn sót')}
  if(t<8)await p.click('#k-sang')}};
// 3. Mọi trang: tràn ngang, bàn phím, ảnh chụp
const xem=async(w,h,cs,ten)=>{const p=await trang({viewport:{width:w,height:h},colorScheme:cs,deviceScaleFactor:anh?2:1});
 await p.goto(u);const ids=await p.$$eval('#ds a',a=>a.map(x=>x.getAttribute('href').slice(1)));
 for(const id of ['dau',...ids]){await p.goto(u+'#'+id);await p.waitForTimeout(120);const t=await p.evaluate(()=>document.documentElement.scrollWidth-innerWidth);dung(t<=0,`${ten} ${id} tràn ngang ${t}`);
  dung(await p.locator('main:visible').count()===1,id+' không hiện đúng một trang');if(anh)await p.screenshot({path:`${anh}/${ten}-${id}.png`})}
 await p.goto(u+'#do');await p.focus('[data-v=len]');await p.keyboard.press('Enter');await p.keyboard.press('Tab');
 dung(await p.evaluate(()=>document.activeElement.tagName)==='BUTTON',ten+' bàn phím không tới được chỗ ngồi');
 if(anh)for(const[n,o]of[['do-suong',{b:'chang',i:2,cho:'bep'}],['do-set',{b:'set',set:'day',ban:'ngoi',cau:'im',n:1}],['do-chim',{b:'sau',ban:'dao'}],['do-chet',{b:'sau',ban:'ngoi',cau:'im',noi:['im']}]]){await p.evaluate(o=>{Object.assign(s,moi(),o);veDo(false);scrollTo(0,0)},o);await p.waitForTimeout(100);await p.screenshot({path:`${anh}/${ten}-${n}.png`})}};
await Promise.all([do_(),kinh_(),xem(1200,800,'light','rong'),xem(390,844,'dark','hep')]);
await b.close();console.log(loi.length?'HỎNG:\n'+[...new Set(loi)].join('\n'):'Đạt hết');process.exit(loi.length?1:0)})();
