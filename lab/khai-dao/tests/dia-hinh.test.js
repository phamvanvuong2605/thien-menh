import test from 'node:test';import assert from 'node:assert/strict';
import {dung,giu} from './dung.mjs';
import {NguoiMay,khoi,ke} from '../tools/nguoi-may.mjs';
import {BIEN,KHOI,KE,NOI} from '../game/the-gioi.js';
import {taoDiaHinh} from '../game/dia-hinh.js';
const may=(o)=>new NguoiMay({seed:7,w:dung(o)});
const lenMom=m=>{m.w.thach.soi.quen=true;m.di(4080);return ['bac-1','bac-2','bac-3','hang-thac','bac-5','bac-6'].every(k=>m.leo(ke(k)))&&m.leo(khoi('mom-vong'));};
for(const canh of [0,1,2])test(`cảnh ${canh}: từ thung lũng leo được tới Mỏm Vọng`,()=>{const m=may({canh,x:3950});assert.ok(lenMom(m));assert.ok(m.h.y>1500&&m.h.x>2880);});
test('Khe Gió chặn đúng người: Phàm nhân dừng ở trụ thứ nhất, Luyện Khí tới trụ thứ ba, Trúc Cơ sang được Đoạn Kiều',()=>{
  const toi={0:'tru-1',1:'tru-3',2:'doan-kieu'};
  for(const canh of [0,1,2]){const m=may({canh,x:3050,tu:1700,huyet:['huyet-am','huyet-suong']});let xa=null;for(const k of ['tru-1','tru-2','tru-3','doan-kieu']){if(!m.leo(khoi(k),2))break;xa=k;}assert.equal(xa,toi[canh],'cảnh '+canh);}
});
test('hai đường lên Đỉnh Vân Hải đều đi được ở Trúc Cơ; cột khí nâng hẳn người lên chứ không nhích từng chút',()=>{
  for(const duong of ['cot','gờ']){const m=may({canh:2,x:300,tu:1800,huyet:['huyet-am','huyet-suong']});assert.ok(m.lenDinh(duong),duong);assert.ok(m.h.y>3280&&m.w.t<20,`${duong}: ${m.w.t.toFixed(1)}s`);}
  const w=dung({canh:2,x:615,cao:1900});giu(w,'nhay',.4);const y=w.h.y;giu(w,'nhay',.8);assert.ok(w.h.y-y>350,`lên ${(w.h.y-y).toFixed(0)} trong 0,8 giây`);assert.equal(w.h.tt,'luot');
});
test('Phàm nhân và Luyện Khí tay không thì cột khí không nâng nổi',()=>{for(const canh of [0,1]){const w=dung({canh,x:500,tu:1800});giu(w,['phai','nhay'],.35);giu(w,'nhay',3);assert.ok(w.h.y<1900);}});
test('mọi nơi chốn đều nằm trên mặt đất và đứng được',()=>{const d=taoDiaHinh();for(const n of NOI){const s=d.san(n.x,n.y,40,40,false);assert.ok(s,n.id);assert.ok(!d.vuong(n.x,s.y+1),n.id);}});
test('không lọt qua sườn dốc: áp vào dốc trái mà rơi từ mọi độ cao vẫn đứng lại trên đất',()=>{
  for(let k=1;k<=70;k++)for(const x of [-3330,-3380]){const y=taoDiaHinh().san(x,900,0,2000).y+k*7,w=dung({canh:1,x,cao:y,mat:-1});giu(w,'trai',3);giu(w,[],1.5);assert.ok(w.h.dat&&w.h.y>-60,`rơi từ x ${x} y ${y} → y ${w.h.y|0}`);}
});
test('đạp vách mãi cũng không ra khỏi bờ thế giới',()=>{
  for(const [x,p] of [[-3330,'trai'],[5060,'phai']]){const w=dung({canh:1,x,mat:p==='trai'?-1:1});for(let k=0;k<160;k++){giu(w,[p,'nhay'],.16);giu(w,p,.05);assert.ok(w.h.x>=BIEN.x0&&w.h.x<=BIEN.x1&&w.h.y>-60);}giu(w,[],3);assert.ok(w.h.dat);}
});
test('dữ liệu địa hình: đỉnh khối đi từ trái sang phải, gờ có bề rộng, không khối nào lộn ngược',()=>{for(const k of KHOI){for(let i=1;i<k.top.length;i++)assert.ok(k.top[i][0]>k.top[i-1][0],k.id);assert.ok(k.top.every(p=>p[1]>k.day),k.id);}for(const k of KE)assert.ok(k.x1-k.x0>100);});
