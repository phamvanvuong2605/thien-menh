// Phần ghi vào trình duyệt, thử với một kho giả. Mỗi bài là một cách từng làm mất hành trình.
import test from 'node:test';import assert from 'node:assert/strict';import {taoCoi} from '../game/loi.js';import {xuat} from '../game/luu.js';
const kho=new Map();let chan=false;globalThis.localStorage={getItem:k=>kho.has(k)?kho.get(k):null,setItem(k,v){if(chan)throw Error('đầy');kho.set(k,String(v));},removeItem:k=>kho.delete(k)};
let so=0;const the=async()=>(await import('../ui/luu-tru.js?the='+(++so))); // mỗi lần nhập là một thẻ trình duyệt riêng
const ban=(canh,huyet=[])=>{const w=taoCoi();w.canh=canh;w.huyet=huyet;return xuat(w);},HU=['huyet-am','huyet-suong','huyet-thac','huyet-kieu'];
test('ghi hỏng thì báo hỏng, không giả vờ đã lưu',async()=>{kho.clear();const {luuTru:a}=await the();a.xem();chan=true;assert.equal(a.ghi(ban(2)),'loi');chan=false;assert.equal(a.ghi(ban(2)),'duoc');});
test('hai thẻ mở lúc kho trống: thẻ bỏ không không đè được thẻ đã đi',async()=>{kho.clear();const {luuTru:a}=await the(),{luuTru:b}=await the();a.xem();b.xem();assert.equal(a.ghi(ban(2,HU.slice(0,3))),'duoc');assert.equal(b.ghi(ban(0)),'the-khac');assert.equal(a.xem().o.canh,2);b.giuBan();assert.equal(b.ghi(ban(0)),'duoc');assert.equal(a.ghi(ban(2)),'the-khac');});
test('xóa rồi đi lại tới đúng số lần ghi cũ: thẻ còn giữ hành trình cũ vẫn bị hỏi',async()=>{kho.clear();const {luuTru:a}=await the();a.xem();for(let i=0;i<5;i++)a.ghi(ban(3,HU));const {luuTru:b}=await the();b.xem();a.xoa();a.xem();for(let i=0;i<5;i++)assert.equal(a.ghi(ban(0)),'duoc');assert.equal(a.xem().o.lan,5);assert.equal(b.ghi(ban(3,HU)),'the-khac');});
test('nạp mã nhiều lần liền: hành trình gốc đi xa nhất vẫn lấy lại được',async()=>{kho.clear();const {luuTru:a,KHOA}=await the();a.xem();a.ghi(ban(3,HU));for(const c of [0,1,0,1]){assert.ok(a.catTruocKhiNap('mã '+c));a.ghi(ban(c));}
  assert.equal(JSON.parse(a.docTruocKhiNap()).canh,3);
  // gốc còn non, dán liền ba mã đều đi xa hơn: gốc vẫn còn
  kho.clear();a.xoa();a.xem();a.ghi(ban(1,HU.slice(0,1)));for(let i=0;i<5;i++){a.catTruocKhiNap('mã xa '+i);a.ghi(ban(3,HU));}assert.equal(JSON.parse(a.docTruocKhiNap()).canh,1);
  // lấy lại gốc rồi lại dán mã khác: gốc không phải mã lạ nên vẫn được cất
  a.catTruocKhiNap(a.docTruocKhiNap());a.ghi(ban(1,HU.slice(0,1)));a.catTruocKhiNap('mã nữa');a.ghi(ban(3));assert.equal(JSON.parse(a.docTruocKhiNap()).canh,1);
  // mã dán vào mà đã đi tiếp thì thành hành trình thật, được cất; gốc lùi sang chỗ thứ hai
  a.ghi({...ban(3,HU),choi:400});a.catTruocKhiNap('mã cuối');assert.equal(JSON.parse(a.docTruocKhiNap()).canh,3);assert.equal(JSON.parse(a.docXaNhat()).canh,1);a.xoa();assert.deepEqual([...kho.keys()].filter(k=>k.startsWith(KHOA)),[],'xóa thì không được sót gì');});
test('bản lưu đời trước, chưa có mã riêng, vẫn mở và ghi tiếp được',async()=>{kho.clear();const {luuTru:a,KHOA}=await the();const cu={...ban(2,HU.slice(0,2)),lan:7};delete cu.ma;kho.set(KHOA,JSON.stringify(cu));assert.equal(a.xem().o.canh,2);assert.equal(a.ghi(ban(2,HU.slice(0,3))),'duoc');assert.ok(a.xem().o.ma);assert.equal(a.ghi(ban(2)),'duoc');});
