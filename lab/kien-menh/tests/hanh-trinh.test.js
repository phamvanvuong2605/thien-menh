import test from 'node:test';
import assert from 'node:assert/strict';
import {MAU,dungMau} from '../mau.js';
import {dung} from '../engine/ban.js';
import {docBan} from '../engine/trang-thai.js';
import {phanDinh} from '../engine/phan-dinh.js';
import {buocKe} from '../engine/buoc.js';
for(const m of MAU)test('hành trình: '+m.ten,()=>{
  dungMau(m,'2027-01-04',1e9,(ban,x)=>{const s=dung(ban),b=docBan(s);
    assert.equal(phanDinh(s,b,x.b.dk).tang,x.mong,`tuần ${x.tuan}: ${x.b.viec}`);assert.ok(buocKe(s,b));});
});
