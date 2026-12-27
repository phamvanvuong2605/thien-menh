import test from 'node:test';import assert from 'node:assert/strict';import {readFileSync} from 'node:fs';
import {dung,giu,DT} from './dung.mjs';
import {taoCoi,buoc} from '../game/loi.js';import {VONG,chan,viecToi,vongThay,vongXong,chuyenHomNay,khepNgay} from '../game/hanh-trinh.js';import {BIEN,NOI} from '../game/the-gioi.js';
import {diTron} from '../tools/hanh-trinh-may.mjs';import {moPhim} from '../tools/nguoi-may.mjs';
const HUYET=NOI.filter(n=>n.loai==='huyet').map(n=>n.id),Y=['thuy','phong','son','anh'],con=l=>Array.from({length:1<<l.length},(_,b)=>l.filter((_,i)=>b>>i&1));
const VANG=/vắng|bỏ lỡ|lâu rồi (không|chưa)|đã lâu không|quay lại|nhớ bạn|chờ bạn|mấy ngày|ngày qua|chuỗi|liên tiếp|%/i;
const cau=c=>{assert.ok(typeof c.chu==='string'&&c.chu.length>8&&c.chu.length<200);assert.ok(Number.isFinite(c.x)&&c.x>=BIEN.x0&&c.x<=BIEN.x1);assert.ok(Number.isFinite(c.y)&&c.y>=-60&&c.y<=BIEN.y1);assert.ok(c.id);assert.doesNotMatch(c.chu,VANG);assert.doesNotMatch(c.chu,/undefined|NaN|null/);};
test('điều còn chắn: mọi trạng thái đều có một câu và một nơi có thật, trừ khi khát vọng đã thành',()=>{
  let n=0;for(const canh of [0,1,2,3])for(const huyet of con(HUYET))for(const y of canh?con(Y):[[]])for(const len of [false,true])for(const nang of canh===3?[false,true]:[false]){
    const w=taoCoi();Object.assign(w,{canh,huyet,y,nang});if(len)w.lanDau['vung-van-hai']=true;
    for(const v of VONG){w.vong=v.id;const c=chan(w);if(v.xong(w))assert.equal(c,null,v.id);else{assert.ok(c,`${v.id} cảnh ${canh} huyệt ${huyet.length} ý ${y.length}`);cau(c);n++;}
      const l=viecToi(w);assert.ok(l.length>=1&&l.length<=3);for(const q of l)assert.ok(q.id&&typeof q.chu==='string'&&q.chu.length>8,JSON.stringify(q));assert.equal(new Set(l.map(q=>q.id)).size,l.length);}
    w.vong=null;assert.equal(chan(w),null);assert.ok(viecToi(w).every(q=>q.chu));w.vong='thu-la';assert.equal(chan(w),null);}
  assert.ok(n>1500);
});
test('khát vọng chỉ hiện ra khi đã thấy tận mắt; thắng thì thành',()=>{const w=taoCoi();assert.deepEqual(vongThay(w),[]);w.thach.soi.gap=true;assert.deepEqual(vongThay(w).map(v=>v.id),['soi']);assert.equal(vongXong(w,'soi'),false);w.thach.soi.quen=true;assert.equal(vongXong(w,'soi'),true);assert.equal(vongXong(w,'la'),false);for(const v of VONG){cau({chu:v.cau,x:v.x,y:v.y,id:v.id});assert.ok(v.sau);}});
test('khép ngày: chỉ kể điều có thật, đúng số lần, rồi ngày mới bắt đầu trống',()=>{
  const w=dung({x:0});giu(w,[],.2);w.moc=[];w.homNay={};assert.deepEqual(chuyenHomNay(w),[],'không làm gì thì không bịa');
  w.kySu('gap-soi');w.kySu('vung',{id:'am'});w.kySu('la-lam');assert.deepEqual(chuyenHomNay(w),[]);
  w.kySu('huyet',{id:'huyet-am'});for(let k=0;k<3;k++)w.ghi('nga');w.ghi('do-dung');const l=khepNgay(w,{viec:{id:'soi',chu:'Vào rừng.'},ngoaiKia:{khi:'sáng',chu:'mở vở'},luc:7});
  assert.deepEqual(l,['Thở trọn một hơi ở Linh huyệt gốc mai.','Ngã 3 lần. Lần nào cũng dậy.','Đỡ đúng lúc một đòn.']);assert.equal(w.viec.id,'soi');assert.equal(w.ngay.at(-1).luc,7);
  assert.deepEqual(khepNgay(w,{luc:9e9}),[],'hôm sau không có gì thì để trống, dù cách bao lâu');assert.equal(w.viec,null);assert.equal(w.ngoaiKia.chu,'mở vở','việc ngoài kia giữ tới khi người chơi đổi');w.ghi('nga');assert.deepEqual(chuyenHomNay(w),['Ngã một lần, rồi dậy.']);
});
test('không chữ nào nhắc chuyện vắng mặt, chuỗi ngày hay phần trăm',()=>{const s=readFileSync(new URL('../game/hanh-trinh.js',import.meta.url),'utf8').replace(/^\s*\/\/.*$/gm,'');for(const m of s.matchAll(/'([^'\\\n]{6,})'/g))assert.doesNotMatch(m[1],VANG,m[1]);});
test('người máy đi trọn từ ván mới tới Ngự Kiếm chỉ bằng phím, và băng phím phát lại ra đúng hành trình ấy',()=>{
  for(const seed of [7,23]){const r=diTron({seed,bang:true});assert.ok(r.ok,r.chang.filter(c=>!c.ok).map(c=>c.ten).join('; '));assert.ok(r.m.w.nang&&r.m.w.canh===3);
    const w=taoCoi({seed});let truoc=0;for(const n of r.phim){buoc(w,moPhim(n));w.su=[];assert.ok(w.canh>=truoc);truoc=w.canh;}assert.deepEqual([w.t,w.h.x,w.h.y,w.canh,w.y],[r.m.w.t,r.m.h.x,r.m.h.y,3,r.m.w.y]);
    assert.deepEqual(w.moc.map(m=>m.k).filter(k=>k.startsWith('canh-')),['canh-1','canh-2','canh-3']);}
});
test('và đi hết mọi ngả: bốn ý, sói, ông câu, Cô Ảnh',()=>{const r=diTron({seed:7,het:true}),w=r.m.w;assert.ok(r.ok,r.chang.filter(c=>!c.ok).map(c=>c.ten).join('; '));assert.equal(w.y.length,4);assert.ok(w.thach.soi.quen&&w.thach['ong-cau'].xong&&w.thach['co-anh'].thang);const l=chuyenHomNay(w);assert.ok(l.length&&l.length<=9);});
