import test from 'node:test';import assert from 'node:assert/strict';
import {dung,giu,bam,co,DT} from './dung.mjs';
import {taoNgauNhien} from '../game/toan.js';import {BIEN} from '../game/the-gioi.js';import {trong,buoc,laySu} from '../game/loi.js';
test('chưa Ngự Kiếm thì phím bay không làm gì',()=>{for(const canh of [0,1,2]){const w=dung({canh,x:-900});assert.ok(!co(bam(w,'bay',.3),'len-kiem'));assert.ok(w.h.dat&&!w.h.ngu);}});
test('bước lên, đứng yên giữa trời, đi mọi hướng, bước xuống',()=>{
  const w=dung({canh:3,x:-900});assert.ok(co(bam(w,'bay',.6),'len-kiem'));assert.ok(w.h.ngu);giu(w,[],.5);const y=w.h.y;giu(w,[],3);assert.ok(Math.abs(w.h.y-y)<2,'không rơi');
  const di=(p,f)=>{const a={x:w.h.x,y:w.h.y};giu(w,p,.7);assert.ok(f(w.h.x-a.x,w.h.y-a.y),p+'');giu(w,[],.5);};di('nhay',(x,y)=>y>200);di('phai',x=>x>200);di('trai',x=>x<-200);di(['len','phai'],(x,y)=>x>100&&y>100);di('xuong',(x,y)=>y<-200);
  assert.ok(co(bam(w,'bay',.1),'xuong-kiem'));assert.ok(!w.h.ngu);giu(w,[],3);assert.ok(w.h.dat);
});
test('giữ xuống thì đáp hẳn xuống đất và xuống gờ đá; không giữ thì lướt sát mặt đất',()=>{
  const w=dung({canh:3,x:-900});bam(w,'bay',.4);const su=giu(w,'xuong',2);assert.ok(co(su,'dap-kiem'));assert.ok(w.h.dat&&!w.h.ngu);
  const v=dung({canh:3,x:800,cao:2300});bam(v,'bay',.3);v.h.x=800;v.h.vx=0;giu(v,['xuong','trai'],.12);giu(v,'xuong',2);assert.ok(v.h.dat&&Math.abs(v.h.y-2060)<2,'gờ mây '+v.h.y);
});
test('đánh thì rời kiếm; trúng đòn thì rơi khỏi kiếm',()=>{const w=dung({canh:3,x:-900,cao:900});bam(w,'bay',.3);bam(w,'nhe',.05);assert.ok(!w.h.ngu&&w.h.don);const v=dung({canh:3,x:-900,cao:900});bam(v,'bay',.3);v.danh({x0:v.h.x-50,x1:v.h.x+50,y0:v.h.y,y1:v.h.y+90,x:v.h.x+30,dmg:1,nguon:'thu'});giu(v,[],4);assert.ok(!v.h.ngu&&v.h.dat);});
test('bay hết tốc lực ở đâu cũng không xuyên núi, không ra khỏi trời',()=>{
  for(const seed of [1,2,3,4,5,6]){const w=dung({canh:3,x:-900,seed}),r=taoNgauNhien(seed*13),i=trong();bam(w,'bay',.2);let xa=0;
    for(let n=0;n<120*50;n++){if(n%40===0){for(const k of ['trai','phai','len','xuong'])i[k]=r()<.45;i.bo=r()<.7;}if(!w.h.ngu)i.bay=n%20===0;else i.bay=false;
      const x=w.h.x,y=w.h.y;buoc(w,i);laySu(w);w.h.mau=5;if(w.noi!=='nui')break;const q=w.dh.vuong(w.h.x,w.h.y+4,14,80);assert.ok(!q?.trong,`hạt ${seed}: trong khối ${q?.khoi.id} tại ${w.h.x|0},${w.h.y|0}`);assert.ok(w.h.x>=BIEN.x0&&w.h.x<=BIEN.x1&&w.h.y<=BIEN.y1+1&&w.h.y>-60);assert.ok(Math.hypot(w.h.x-x,w.h.y-y)<45);xa+=Math.abs(w.h.x-x);}
    assert.ok(xa>4000);}
});
