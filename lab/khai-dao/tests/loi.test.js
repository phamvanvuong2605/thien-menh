import test from 'node:test';import assert from 'node:assert/strict';
import {readFileSync,readdirSync} from 'node:fs';import {dirname,resolve,relative} from 'node:path';import {fileURLToPath} from 'node:url';
import {dung,giu,bam,co,donToi,DT} from './dung.mjs';
import {taoCoi,buoc,trong,laySu} from '../game/loi.js';
import {taoNhip,buocNhip,dangHit} from '../game/tinh-tam.js';
import {THU_THACH} from '../game/thu-thach/index.js';import {NOI} from '../game/the-gioi.js';import {taoNgauNhien} from '../game/toan.js';
import {xuat,nhap} from '../game/luu.js';
const GAME=fileURLToPath(new URL('../game/',import.meta.url)),tep=(d=GAME)=>readdirSync(d,{withFileTypes:true}).flatMap(e=>e.isDirectory()?tep(resolve(d,e.name)):e.name.endsWith('.js')?[resolve(d,e.name)]:[]);
const boChu=s=>s.replace(/\/\*[\s\S]*?\*\//g,'').replace(/(^|[^:'"`])\/\/.*$/gm,'$1');
test('kiến trúc: game/ đứng một mình, không biết màn hình, giờ thật hay ngẫu nhiên không hạt giống',()=>{
  const ds=tep();assert.ok(ds.length>=14);
  for(const f of ds){const s=boChu(readFileSync(f,'utf8')),ten=relative(GAME,f);
    for(const m of s.matchAll(/(?:from|import)\s*\(?\s*['"]([^'"]+)['"]/g)){assert.ok(m[1].startsWith('.'),`${ten} nhập ${m[1]}`);assert.ok(!relative(GAME,resolve(dirname(f),m[1])).startsWith('..'),`${ten} nhập ra ngoài: ${m[1]}`);}
    assert.doesNotMatch(s,/\b(document|window|localStorage|navigator|globalThis|requestAnimationFrame|setTimeout|performance)\b/,ten);assert.doesNotMatch(s,/Math\.random|Date\.now|new Date/,ten);}
});
test('kiến trúc: lõi không gọi tên thử thách nào; thêm một mô-đun vào sổ là đủ',()=>{
  const s=boChu(readFileSync(resolve(GAME,'loi.js'),'utf8'));for(const m of THU_THACH)assert.doesNotMatch(s,new RegExp(`(['"\`]${m.id}['"\`])|thach\\.${m.id.replace('-','')}\\b`),m.id);
  for(const m of THU_THACH)assert.ok(typeof m.tao==='function'&&m.id&&m.ten&&m.loai,m.id);assert.equal(new Set(THU_THACH.map(m=>m.id)).size,THU_THACH.length);
});
test('cùng hạt giống và cùng phím thì cùng một thế giới; khác hạt giống thì khác',()=>{
  const chay=seed=>{const w=taoCoi({seed}),r=taoNgauNhien(99),i=trong();w.h.x=2300;let vet='';for(let n=0;n<120*40;n++){if(n%60===0){w.h.mau=5;if(w.h.x<2000||w.h.x>3500)w.h.x=2300;}if(n%9===0)for(const k of ['trai','phai','nhay','nhe','trong','thu','bo'])i[k]=r()<(k==='phai'||k==='trai'?.4:.25);buoc(w,i);const su=laySu(w);if(n%240===0||su.length)vet+=su.map(e=>e.k).join()+[w.h.x,w.h.y,w.h.mau,w.thach.soi.x,w.thach.soi.mau].join('|');}return vet;};
  assert.equal(chay(5),chay(5));assert.notEqual(chay(5),chay(6));
});
// ── Nhịp thở
const tho=(mau,o,cach,{noi=1,han=90}={})=>{const n=taoNhip('x',mau,o);let t=0;while(!n.xong&&!n.hong&&t<han){buocNhip(n,cach(t,n),DT,noi);t+=DT;}return {...n,het:t};};
// Lấy đúng nhịp mà trò chơi đang dùng: ngồi xuống từng nơi rồi đọc
const HAI=['huyet-am','huyet-suong'],NOI_THO=[...NOI.filter(n=>n.nhip).map(n=>[n.id,{x:n.x,tu:n.y+30}]),['thac',{x:4850,huyet:HAI}],['phong',{canh:1,x:2560,tu:1700}],['rong',{canh:1,x:3900,tu:1700,ngo:['thuy','phong'],rong:.1}]];
const NHIP=NOI_THO.map(([ten,o])=>{const w=dung(o);giu(w,'xuong',12,w=>!!w.nhip);assert.ok(w.nhip,ten);const {mau,can,mat,truot}=w.nhip;return [ten,mau,{can,mat,truot}];});
test('hợp nhịp thì mở được, kể cả tay chậm ba phần mười giây',()=>{for(const [ten,mau,o] of NHIP)for(const tre of [0,.3]){const hang=[];const r=tho(mau,o,(t,n)=>{hang.push(dangHit(n));return hang.length>tre/DT?hang[hang.length-1-Math.round(tre/DT)]:true;});assert.ok(r.xong&&r.het<16,`${ten} trễ ${tre}: ${r.het.toFixed(1)}s`);}});
test('giữ mãi, buông mãi hay bấm loạn đều không phải là thở',()=>{
  for(const [ten,mau,o] of NHIP)for(const [k,f] of [['giữ mãi',()=>true],['buông mãi',t=>t<.3],['bấm loạn',t=>t%.3<.15]]){const r=tho(mau,o,f,{han:60});assert.ok(!r.xong,`${ten} • ${k} mà vẫn thành sau ${r.het.toFixed(0)}s`);}
});
test('lạc nhịp: linh huyệt chỉ chậm lại, còn dưới thác và trong gió rồng thì bị đẩy ra',()=>{
  const nguoc=(t,n)=>!dangHit(n);for(const [ten,mau,o] of NHIP){const r=tho(mau,o,nguoc,{han:30});assert.equal(r.hong,!!o.truot,ten);assert.ok(!r.xong);}
});
test('dưới thác khi chưa đủ hai linh huyệt thì chỉ được báo sớm; đủ rồi thở lạc thì bị hất, thở hợp thì lên Luyện Khí',()=>{
  const w=dung({x:4850});assert.ok(co(giu(w,'xuong',2),'thac-som'));assert.equal(w.nhip,null);
  const v=dung({x:4850,huyet:['huyet-am','huyet-suong']});giu(v,'xuong',.7);assert.equal(v.nhip?.loai,'thac');const su=giu(v,'xuong',20,w=>w.h.tt==='choang');assert.ok(co(su,'hong-nhip'));assert.equal(v.canh,0);
  giu(v,[],1.5);const x=trong();x.phai=v.h.x<4850;for(let n=0;n<600&&Math.abs(v.h.x-4850)>12;n++){x.phai=v.h.x<4850;x.trai=v.h.x>4850;buoc(v,x);}giu(v,[],.4);giu(v,'xuong',.8);assert.ok(v.nhip);for(let n=0;n<120*25&&v.canh<1;n++)giu(v,v.nhip&&dangHit(v.nhip)?'xuong':[],DT);assert.equal(v.canh,1);assert.equal(v.h.mau,v.h.mauMax);
});
test('đang ngồi thở mà cần thì đứng dậy được bằng mọi phím hành động',()=>{for(const k of ['trai','phai','nhay','bo','thu','nhe','trong']){const w=dung({x:-560});giu(w,'xuong',1.2);assert.ok(w.nhip);giu(w,k,.1);assert.equal(w.nhip,null,k);giu(w,[],.8);assert.notEqual(w.h.tt,'toa',k);}});
// ── Đỡ, né, ngã
test('đỡ đúng lúc thì được hơi và làm địch khựng; đỡ sớm thì tốn hơi; quay lưng thì trúng',()=>{
  const w=dung({x:-900});w.h.khi=1;giu(w,'thu',.05);let bat=0;assert.equal(donToi(w,{bat:()=>bat++}),'dung-luc');assert.equal(bat,1);assert.ok(w.h.khi>=2);
  const v=dung({x:-900});giu(v,'thu',.5);const k=v.h.khi;assert.equal(donToi(v),'do');assert.ok(v.h.khi<k);assert.equal(v.h.mau,5);
  const u=dung({x:-900,mat:-1});giu(u,'thu',.05);assert.equal(donToi(u),'trung');assert.equal(u.h.mau,4);
  const n=dung({x:-900});bam(n,['phai','bo']);assert.equal(donToi(n),'ne');
});
test('ngã thì tỉnh lại ở Am với đủ máu, địch trở về chỗ cũ, bấm phím được ngay',()=>{
  const w=dung({x:2500});w.h.mau=1;donToi(w);assert.equal(w.h.tt,'nga');const su=giu(w,['phai','nhay'],3);assert.ok(co(su,'tinh-lai'));assert.ok(Math.abs(w.h.x-w.am.x)<400&&w.h.mau===w.h.mauMax);assert.equal(w.ky.nga,1);const x=w.h.x;giu(w,'phai',.5);assert.ok(w.h.x>x+80);
});
// ── Nhẹ tay
test('nheTay: mọi vết thương còn một nửa, cửa sổ nhịp rộng ra, ngoài ra không đổi gì',()=>{
  const mat=(nhe,them,truoc)=>{const w=dung({x:-900});w.nheTay=nhe;truoc?.(w);donToi(w,them);return [5-w.h.mau,w.h.khi];};
  for(const them of [{dmg:1},{dmg:2,nang:true},{dmg:1,nguon:'set'}])assert.deepEqual(mat(true,them)[0]*2,mat(false,them)[0]);
  const vo=w=>{giu(w,'thu',.5);w.h.khi=.1;};assert.equal(mat(true,{dmg:2,nang:true},vo)[0],1,'vỡ thế');assert.equal(mat(false,{dmg:2,nang:true},vo)[0],2);
  const thu=w=>giu(w,'thu',.5);assert.deepEqual(mat(true,{},thu),mat(false,{},thu),'đỡ vẫn tốn hơi như thường');
  const truot=nhe=>{const w=dung({canh:2,x:500,tu:3400});w.thach['lung-rong'].vao=true;giu(w,[],1.5);assert.equal(w.noi,'lung-rong');w.nheTay=nhe;w.h.y-=1500;const m=w.h.mau,su=giu(w,[],.05);assert.ok(co(su,'hat-lai'));return m-w.h.mau;};assert.equal(truot(false),1);assert.equal(truot(true),.5);
  // cửa sổ nới chừng 35%: tay chậm .30 giây bắt đầu lạc ở mức thường, vẫn hợp khi nhẹ tay
  const lac=noi=>{const n=taoNhip('x',[1.5,1.5],{can:99}),h=[];let l=0;for(let k=0;k<120*12;k++){h.push(dangHit(n));buocNhip(n,h.length>36?h[h.length-37]:true,DT,noi);if(!n.hop)l++;}return l;};assert.ok(lac(1)>30);assert.equal(lac(1.35),0);
  const w=dung({x:-560});w.nheTay=true;assert.ok(!('nheTay' in xuat(w)),'không nằm trong bản lưu hành trình');assert.equal(nhap(xuat(w)).nheTay,false);assert.equal(taoCoi().nheTay,false);
});
