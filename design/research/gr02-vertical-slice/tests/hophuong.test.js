import test from 'node:test';
import assert from 'node:assert/strict';
import {createField,send,update,grow,VACH_THO_STONES,NHIP_HO_THACH,TAU,LOOKAHEAD} from '../labs/shared/hophuong.js';
import {rng} from '../labs/shared/noise.js';

function run(field,until,step=1/60){const evs=[];for(let t=0;t<=until;t+=step)evs.push(...update(field,t));return evs;}
const conv=evs=>evs.filter(e=>e.type==='converge');

test('Luật Trễ: tReturn = tSend + D, kể cả khi khiếu', ()=>{
  const f=createField(VACH_THO_STONES);
  const a=send(f,'VT1',1.234),b=send(f,'VT1',2.5,{loud:true});
  assert.equal(a.tReturn,1.234+8);assert.equal(b.tReturn,2.5+8);
});

test('Hợp ba tiếng ở cụm V khi gửi phiến dài trước', ()=>{
  const f=createField(VACH_THO_STONES,{maxK:3});
  send(f,'VT1',0);send(f,'VT2',3);send(f,'VT3',5);
  const c=conv(run(f,9));
  assert.equal(c.length,1);assert.equal(c[0].k,3);assert.equal(c[0].kind,'thinh');assert.ok(Math.abs(c[0].t-8)<1e-9);
});

test('Gửi phiến ngắn trước thì không hợp, không có sự kiện lỗi', ()=>{
  const f=createField(VACH_THO_STONES,{maxK:3});
  send(f,'VT3',0);send(f,'VT2',1);send(f,'VT1',2); // về ở 3, 6, 10
  const evs=run(f,11);
  assert.equal(conv(evs).length,0);
  assert.equal(evs.filter(e=>e.type==='return').length,3);
  assert.ok(evs.every(e=>['return','near','converge'].includes(e.type)));
});

test('Gần hợp: lệch trong (tau, 2.2 tau] cho sự kiện near, không cho hiện tượng', ()=>{
  const f=createField(VACH_THO_STONES,{maxK:3});
  send(f,'VT2',0);send(f,'VT3',2+.5); // về 5 và 5.5 → lệch 0,5 > 0,35
  const evs=run(f,7);
  assert.equal(conv(evs).length,0);
  const n=evs.filter(e=>e.type==='near');assert.equal(n.length,1);assert.ok(Math.abs(n[0].spread-.5)<1e-9);
});

test('Giới hạn tu vi: maxK=2 chỉ hợp được 2 dù gửi đúng 3', ()=>{
  const f=createField(VACH_THO_STONES,{maxK:2});
  send(f,'VT1',0);send(f,'VT2',3);send(f,'VT3',5);
  const c=conv(run(f,9));
  assert.equal(c.length,1);assert.equal(c[0].k,2);assert.equal(c[0].capped,true);
});

test('Tu vi tăng theo lần hợp, không theo thời gian', ()=>{
  const f=createField(VACH_THO_STONES,{maxK:2});
  run(f,30); assert.equal(f.maxK,2);
  send(f,'VT2',31);send(f,'VT3',33);
  const evs=[];for(let t=31;t<=37;t+=1/60)evs.push(...update(f,t));
  const c=conv(evs);assert.equal(c.length,1);
  assert.equal(grow(f,c[0]),true);assert.equal(f.maxK,3);
});

test('Nhịp truyền đời họ Thạch hội tụ ở nhịp 4 và làm tách đá (không nứt)', ()=>{
  const f=createField(VACH_THO_STONES,{maxK:4});
  NHIP_HO_THACH.forEach(n=>send(f,n.stone,n.t,{knock:true}));
  const c=conv(run(f,5));
  assert.equal(c.length,1);assert.equal(c[0].k,4);assert.equal(c[0].kind,'khieu');assert.ok(Math.abs(c[0].t-4)<1e-9);
  assert.equal(f.cracks.size,0);
});

test('Khiếu lạc nhịp vào cụm K: phiến nứt khi tiếng về', ()=>{
  const f=createField(VACH_THO_STONES,{maxK:4});
  send(f,'K1',0,{loud:true});
  run(f,5);assert.ok(f.cracks.has('K1'));
});

test('Khiếu vào phiến thường làm nứt ngay', ()=>{
  const f=createField(VACH_THO_STONES);send(f,'VT2',0,{loud:true});assert.ok(f.cracks.has('VT2'));
});

test('Độ trễ đầu ra không đổi kết quả hợp (cộng đều mọi tiếng)', ()=>{
  for(const L of [0,.05,.12,.25,.4]){
    const f=createField(VACH_THO_STONES,{maxK:3});
    // người chơi nghe tiếng trễ L giây, nhưng thao tác được đo trên cùng đồng hồ: tSend không đổi
    send(f,'VT1',0);send(f,'VT2',3);send(f,'VT3',5);
    const c=conv(run(f,9+L));assert.equal(c.length,1,'L='+L);
  }
});

test('Rung đầu vào ±40 ms (cảm ứng) không phá hợp ở ngưỡng chuẩn', ()=>{
  const r=rng(42);let ok=0;
  for(let i=0;i<500;i++){
    const j=()=> (r()*2-1)*.04;
    const f=createField(VACH_THO_STONES,{maxK:3});
    send(f,'VT1',0+j());send(f,'VT2',3+j());send(f,'VT3',5+j());
    if(conv(run(f,9,1/30)).length===1)ok++;
  }
  assert.equal(ok,500);
});

test('Lượng tử nửa nhịp (Nhịp thở dẫn) biến lệch 0,2 nhịp thành hợp khít', ()=>{
  const f=createField(VACH_THO_STONES,{maxK:3,tau:TAU.chuan});
  send(f,'VT1',.2,{quantize:.5});send(f,'VT2',3.18,{quantize:.5});send(f,'VT3',4.85,{quantize:.5});
  const c=conv(run(f,10));assert.equal(c.length,1);assert.equal(c[0].spread,0);
});

test('Bất biến 3: D_min phải lớn hơn tau + LOOKAHEAD', ()=>{
  assert.throws(()=>createField([{id:'x',D:.4,cluster:'Z'}],{tau:.35}));
  assert.doesNotThrow(()=>createField(VACH_THO_STONES,{tau:TAU.dauNhip}));
  assert.ok(Math.min(...VACH_THO_STONES.map(s=>s.D))>TAU.dauNhip+LOOKAHEAD);
});

test('Nhóm đã chốt không nhận thành viên đến muộn', ()=>{
  const f=createField(VACH_THO_STONES,{maxK:4});
  send(f,'VT2',0);send(f,'VT3',2);           // về ở 5 và 5
  const evs=[];for(let t=0;t<=4.95;t+=1/60)evs.push(...update(f,t));
  // ở 4,95 nhóm đã chốt; gửi muộn nhất có thể (VT3 D=3) sẽ về ≥ 7,95
  send(f,'VT3',4.95);for(let t=4.95;t<=9;t+=1/60)evs.push(...update(f,t));
  const c=conv(evs);assert.equal(c.length,1);assert.equal(c[0].k,2);
});
