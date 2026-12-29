import test from 'node:test';
import assert from 'node:assert/strict';
import {MOST,shortage,soonest,spread} from '../game/rai-viec.js';

const even=n=>Array(n).fill(240);
const sum=o=>Object.values(o).reduce((a,b)=>a+b,0);
// Nguồn ngẫu nhiên có hạt để lỗi nào cũng dựng lại được.
const dice=seed=>()=>{seed|=0;seed=seed+0x6D2B79F5|0;let t=Math.imul(seed^seed>>>15,1|seed);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};

test('60 giờ trong 20 ngày: mỗi ngày một phần đều nhau, không dồn, xong trước hạn',()=>{
  const {days,finish,late}=spread(even(20),[{id:'a',work:3600,safe:4500,limit:19}]);
  assert.deepEqual(late,[]);
  assert.ok(finish.a<=19);
  const parts=days.map(d=>d.a??0).filter(Boolean);
  assert.equal(parts.reduce((a,b)=>a+b,0),3600);
  assert.ok(Math.max(...parts)<=230&&Math.min(...parts)>=200);
});
test('Phép thử kịp hay không trùng với cách tính độc lập trên 3000 bộ ngẫu nhiên',()=>{
  const r=dice(7);
  for(let n=0;n<3000;n++){
    const cap=Array.from({length:3+Math.floor(r()*12)},()=>Math.floor(r()*13)*20);
    const jobs=Array.from({length:1+Math.floor(r()*5)},(_,i)=>({id:'j'+i,work:5+Math.floor(r()*80)*5,limit:Math.floor(r()*cap.length)}));
    // Không có ngày bắt đầu riêng thì kịp khi và chỉ khi tổng việc tới mỗi hạn không vượt tổng sức tới hạn ấy.
    const fits=jobs.every(j=>jobs.reduce((a,x)=>a+(x.limit<=j.limit?x.work:0),0)<=cap.slice(0,j.limit+1).reduce((a,b)=>a+b,0));
    const {late,worst}=shortage(cap,jobs);
    assert.equal(late.length===0,fits);
    if(!fits)assert.ok(worst.missing>0&&worst.need-worst.have===worst.missing);
  }
});
test('Có ngày bắt đầu và phụ thuộc: phép thử trùng với luồng cực đại tính bằng cách khác',()=>{
  const r=dice(11);
  // Luồng cực đại việc → ngày bằng cách nới dần, độc lập với EDF.
  const flow=(cap,jobs)=>{
    const room=[...cap],give=jobs.map(()=>cap.map(()=>0)),need=jobs.map(j=>j.work);
    const push=(j,seen)=>{
      for(let k=jobs[j].release;k<=jobs[j].limit;k++){
        if(seen.has(k))continue;seen.add(k);
        if(room[k]>=5){room[k]-=5;give[j][k]+=5;return true;}
        for(let x=0;x<jobs.length;x++)if(x!==j&&give[x][k]>=5&&push(x,seen)){give[x][k]-=5;give[j][k]+=5;return true;}
      }
      return false;
    };
    return jobs.every((_,j)=>{while(need[j]>0){if(!push(j,new Set()))return false;need[j]-=5;}return true;});
  };
  for(let n=0;n<600;n++){
    const cap=Array.from({length:3+Math.floor(r()*5)},()=>Math.floor(r()*5)*10);
    const jobs=Array.from({length:1+Math.floor(r()*4)},(_,i)=>{const release=Math.floor(r()*cap.length);return {id:'j'+i,work:5+Math.floor(r()*10)*5,release,limit:release+Math.floor(r()*(cap.length-release))};});
    assert.equal(shortage(cap,jobs).late.length===0,flow(cap,jobs),JSON.stringify({cap,jobs}));
  }
});
test('Kế hoạch từng ngày: không ngày nào quá sức, còn kịp thì không việc nào trễ',()=>{
  const r=dice(23);
  for(let n=0;n<3000;n++){
    const cap=Array.from({length:6+Math.floor(r()*30)},()=>r()<.2?0:Math.floor(r()*49)*5);
    const jobs=Array.from({length:1+Math.floor(r()*6)},(_,i)=>{const work=5+Math.floor(r()*120)*5;return {id:'j'+i,work,safe:Math.ceil(work*1.25/5)*5,limit:r()<.15?null:Math.floor(r()*cap.length),
      idle:r()<.5?null:Math.floor(r()*6),probe:r()<.3,release:r()<.2?Math.floor(r()*4):0,priority:Math.floor(r()*3),weekly:3};}).filter(j=>j.limit===null||j.limit>=j.release);
    const plan=spread(cap,jobs);
    plan.days.forEach((d,k)=>assert.ok(sum(d)<=cap[k],'quá sức ngày '+k));
    if(!plan.late.length)for(const j of jobs)if(j.limit!==null)assert.ok(plan.finish[j.id]<=j.limit,JSON.stringify({cap,jobs,j,f:plan.finish}));
    for(const j of jobs)assert.ok(Math.abs(plan.days.reduce((a,d)=>a+(d[j.id]??0),0)+plan.left.get(j.id)-j.work)<5.001);
  }
});
test('Bình thường không chia một ngày cho quá ba việc',()=>{
  const plan=spread(even(40),Array.from({length:6},(_,i)=>({id:'j'+i,work:600,safe:750,limit:39,priority:1})));
  assert.deepEqual(plan.late,[]);
  assert.ok(plan.days.every(d=>Object.keys(d).length<=MOST));
});
test('Việc thưa được gom thành buổi trọn vẹn, không thành vài phút mỗi ngày',()=>{
  const parts=spread(even(40),[{id:'a',work:300,safe:375,limit:39,idle:3}]).days.map(d=>d.a).filter(Boolean);
  assert.deepEqual(parts,[50,50,50,50,50,50]);
});
test('Ngày nghỉ đứng yên, phần của nó sang các ngày còn lại',()=>{
  const {days,late}=spread([240,0,0,240,240,240],[{id:'a',work:900,limit:5}]);
  assert.deepEqual(late,[]);assert.deepEqual([days[1],days[2]],[{},{}]);
});
test('Việc trước nhận hạn đủ sớm để việc sau còn chỗ; vòng phụ thuộc không làm treo',()=>{
  const {finish,days}=spread(even(12),[{id:'b',work:600,limit:9,after:'a'},{id:'a',work:600,limit:null}]);
  assert.ok(finish.a<finish.b||finish.a===finish.b);assert.ok(finish.b<=9);
  assert.ok(days.every((d,k)=>!d.b||k>=finish.a));
  const loop=spread(even(12),[{id:'a',work:100,limit:9,after:'b'},{id:'b',work:100,limit:9,after:'a'}]);
  assert.deepEqual(loop.late,[]);
  assert.deepEqual(soonest(even(3),[]).finish,{});
});
test('Việc chưa rõ lớn nhỏ được chạm sớm dù hạn còn xa',()=>{
  const {days}=spread(even(30),[{id:'gan',work:1200,safe:1500,limit:9},{id:'xa',work:2400,safe:3000,limit:24,probe:true}]);
  assert.ok(days.slice(0,2).some(d=>d.xa));
});
