// Kiểm thử lõi luật GP02. Chạy: node --test design/research/gp02-thien-dia-kha-ngo/tests/
import test from 'node:test';
import assert from 'node:assert/strict';
import {createWorld,speak,step,move,run,emit,hoaTieng,held,TAU,LOOKAHEAD} from '../lab/luat.js';
import {buildWorld,tick,PHUONG_AN} from '../lab/the.js';
import {rng} from '../../gr02-vertical-slice/labs/shared/noise.js';

const line=(stones,extra={})=>createWorld({slots:12,stones,...extra});
const conv=evs=>evs.filter(e=>e.type==='converge');
const S=(id,D,slot,o={})=>({id,D,slot,loose:true,...o});

test('L1: tReturn = tSend + D, không phụ thuộc âm lượng, ai gửi, sương hay việc dời đá', ()=>{
  const W=line([S('A',5,2),S('B',3,6)],{mist:[9]});
  const [a]=speak(W,'A',1.25);const [b]=speak(W,'B',2,{by:'LacNhi'});
  run(W,3);move(W,'A',9,3); // dời vào vùng sương khi tiếng đang nằm trong đá
  const evs=run(W,8);const ret=evs.filter(e=>e.type==='return');
  assert.equal(a.tReturn,6.25);assert.equal(b.tReturn,5);
  assert.deepEqual(ret.map(e=>[e.stone,e.t]),[['B',5],['A',6.25]]);
  assert.equal(ret[1].muted,true,'về trong sương: đúng giờ nhưng gần như không nghe');
});

test('L7: hợp khi gửi phiến dài trước; gửi ngắn trước thì không, và không có sự kiện "lỗi"', ()=>{
  const W=line([S('A',8,2),S('B',5,3),S('C',3,4)]);
  speak(W,'A',0);speak(W,'B',3);speak(W,'C',5);
  const c=conv(run(W,9));assert.equal(c.length,1);assert.equal(c[0].k,3);assert.equal(c[0].kind,'thinh');
  const V=line([S('A',8,2),S('B',5,3),S('C',3,4)]);speak(V,'C',0);speak(V,'B',1);speak(V,'A',2);
  const evs=run(V,11);assert.equal(conv(evs).length,0);
  assert.ok(evs.every(e=>['noi','return','near'].includes(e.type)));
});

test('Hợp cần các phiến gần nhau (cách ≤ 2 hốc), cùng khoảnh khắc ở hai đầu gờ thì không', ()=>{
  const W=line([S('A',4,0),S('B',4,9)]);speak(W,'A',0);speak(W,'B',0);
  assert.equal(conv(run(W,5)).length,0);
});

test('Lan [suy ra]: lời khẽ chỉ vào phiến được nói; hợp k=2 lọt sang phiến kề; tiếng về lẻ không lọt', ()=>{
  const W=line([S('A',4,3),S('B',4,4),S('C',2,5),S('X',2,8)]);
  speak(W,'A',0);
  assert.equal(W.sends.length,1);
  speak(W,'B',0);
  const evs=run(W,7);
  const lan=evs.find(e=>e.type==='lan');assert.deepEqual(lan.got.map(g=>[g.id,g.r]),[['C',1]]);
  const back=evs.filter(e=>e.type==='return'&&e.stone==='C');assert.equal(back.length,1);assert.equal(back[0].t,6);
  assert.ok(!evs.some(e=>e.type==='return'&&e.stone==='X'));
});

test('L2: hợp k=4 làm phiến kề nhận độ lớn 3 → phiến thường nứt, phiến vân tách thành hai mảnh cùng D', ()=>{
  const W=line([S('A',4,2),S('B',4,3),S('C',4,4),S('E',4,5),S('N',3,6),S('V',3,1,{van:true})]);
  ['A','B','C','E'].forEach(id=>speak(W,id,0));
  const evs=run(W,5);
  assert.ok(evs.some(e=>e.type==='nut'&&e.stone==='N'));
  const t=evs.find(e=>e.type==='tach');assert.equal(t.stone,'V');assert.equal(W.stones[t.piece].D,3);assert.equal(t.slot,0);
  assert.equal(W.stones.N.D,3,'nứt không đổi D');
});

test('Khiếu: phiến được hét vào nứt ngay, phiến kề nhận độ lớn 2 và 1 cùng lúc (một tiếng, nhiều phiến)', ()=>{
  const W=line([S('A',3,4),S('B',5,5),S('C',2,6),S('D',4,8)]);
  const got=speak(W,'B',1,{loud:true});
  assert.deepEqual(got.map(g=>[g.id,g.r]).sort(),[['A',2],['B',3],['C',2]]);
  assert.equal(W.stones.B.cracked,true);
  const evs=run(W,7);
  assert.equal(evs.filter(e=>e.type==='return').find(e=>e.stone==='B').send.fid,'coc');
});

test('L5: lời nói trong sương không vào đá; hợp ba tiếng gần đó vén sương trong 3 nhịp', ()=>{
  const W=line([S('A',8,2),S('B',5,3),S('C',3,4),S('M',2,5)],{mist:[5,6]});
  assert.deepEqual(speak(W,'M',0),[]);
  speak(W,'A',0);speak(W,'B',3);speak(W,'C',5);
  const evs=run(W,8.5);assert.ok(evs.some(e=>e.type==='sangSuong'));
  assert.equal(speak(W,'M',8.6).length,1,'sương vừa vén: lời vào được');
  run(W,11.5);assert.deepEqual(speak(W,'M',11.5),[],'sương khép lại');
});

test('Thính: hợp ba tiếng trọn mở Đèn tai; có một tiếng mờ/cộc thì không', ()=>{
  const W=line([S('A',8,2),S('B',5,3),S('C',3,4)]);speak(W,'A',0);speak(W,'B',3);speak(W,'C',5);
  assert.ok(run(W,9).some(e=>e.type==='denTai'));
  const K=line([S('A',8,2),S('B',5,3),S('C',3,4)]);speak(K,'A',0,{knock:true});speak(K,'B',3);speak(K,'C',5);
  const e=run(K,9);assert.ok(!e.some(x=>x.type==='denTai'));assert.equal(conv(e)[0].kind,'khieu');
});

test('Gộp: hai tiếng vào cùng phiến cùng khoảnh khắc là một tiếng (số tiếng bị chặn trên)', ()=>{
  const W=line([S('A',4,3),S('B',4,4),S('C',4,5),S('M',3,6)]);
  ['A','B','C'].forEach(id=>speak(W,id,0));
  run(W,5);assert.equal(W.sends.filter(r=>r.stone==='M').length,1);
});

test('Hòa tiếng: lời cất lên trong lúc một tiếng đang ngân được neo đúng khoảnh khắc ấy; ngoài cửa sổ thì giữ nguyên', ()=>{
  const W=line([S('A',3,2),S('B',5,3)]);speak(W,'A',0);run(W,3.2);
  assert.equal(hoaTieng(W,3.31),3);assert.equal(hoaTieng(W,2.9),3);assert.equal(hoaTieng(W,3.7),3.7);
});

test('Bất biến: một nhóm đã chốt không thể có thêm thành viên; LOOKAHEAD + τ < D nhỏ nhất', ()=>{
  for(const k of Object.keys(PHUONG_AN)){const W=buildWorld(k);assert.ok(Math.min(...Object.values(W.stones).map(s=>s.D))>TAU+LOOKAHEAD);}
});

test('Lạc Nhi: tự chơi thì thua; nghe một lần hợp do người chơi gây ra ở gần thì đổi thứ tự và thắng', ()=>{
  const W=buildWorld('master');const acts=[],cv=[];
  for(let t=0;t<=34;t+=1/60){const r=tick(W,t);acts.push(...r.acts);cv.push(...conv(r.evs));if(Math.abs(t-6)<1e-6)move(W,'MAT',6,t);}
  assert.ok(!cv.some(e=>e.stones.includes('SOI')&&e.t<20),'trước khi nghe: không hợp');
  assert.ok(acts.some(a=>a.act==='quayNhin'));assert.ok(acts.some(a=>a.act==='cuoi'));
});

test('Mờ dần không vô hạn: 200 thế ngẫu nhiên × 300 nhịp, số tiếng đang nằm trong đá luôn bị chặn', ()=>{
  const R=rng(7);let worst=0;
  for(let n=0;n<200;n++){const W=buildWorld(R()<.5?'master':'B');const ids=Object.values(W.stones).filter(s=>s.loose).map(s=>s.id);
    for(const id of ids){const free=[...Array(16).keys()].filter(i=>W.slotOf[i]==null&&i>=2&&i<=10);if(free.length)move(W,id,free[Math.floor(R()*free.length)],0);}
    for(let t=0;t<=300;t+=.1){tick(W,t);if(W.cfg.voice&&R()<.02){const all=Object.keys(W.stones);speak(W,all[Math.floor(R()*all.length)],t,{loud:R()<.1});}
      worst=Math.max(worst,W.sends.filter(r=>r.state==='held').length);}}
  assert.ok(worst<80,'tối đa '+worst);
});
