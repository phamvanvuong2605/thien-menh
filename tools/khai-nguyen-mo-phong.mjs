// So cách chia việc của Khai Nguyên với các cách lập lịch thường gặp, trên cùng một dòng biến cố ngẫu nhiên có hạt.
// Đây là mô phỏng: nó đo thuật toán dưới các giả định ghi bên dưới, không đo con người.
// Chạy: node tools/khai-nguyen-mo-phong.mjs [số người] [hạt]. JSON=tệp để lưu số liệu thô.
import {writeFileSync} from 'node:fs';
import {applyBig,board,ways} from '../game/khai-nguyen.js';
import {soonest,shortage} from '../game/rai-viec.js';
import {dayDate,daysBetween,shiftDay} from '../game/tasks.js';

const people=Number(process.argv[2])||400,seed0=Number(process.argv[3])||2026,D0='2026-12-28',SPAN=90;
const dice=seed=>()=>{seed=seed+0x6D2B79F5|0;let t=Math.imul(seed^seed>>>15,1|seed);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};
const five=n=>Math.max(5,Math.round(n/5)*5);
// Giả định về một người: mức dự định mỗi ngày Q; sức thật từng ngày bằng 50–115% Q; 12% số ngày mất trắng không báo trước;
// một chuyến bận 2–5 ngày biết trước một tuần; khối lượng thật lệch so với ước, trung vị 1,15 lần, có việc gấp rưỡi, gấp đôi.
function world(seed){
  const r=dice(seed),gauss=()=>Math.sqrt(-2*Math.log(1-r()))*Math.cos(2*Math.PI*r()),Q=five(90+r()*150);
  const n=1+Math.floor(r()*4),load=.2+r()*.9; // tải danh nghĩa so với sức dự định, từ thong thả tới quá sức
  const jobs=Array.from({length:n},(_,i)=>({id:'p'+i,due:8+Math.floor(r()*38),weight:.4+r()})).sort((a,b)=>a.due-b.due);
  const horizon=jobs.at(-1).due+1,sum=jobs.reduce((a,j)=>a+j.weight,0);
  for(const j of jobs){
    // Không việc nào tự nó đã vượt cả quãng thời gian của mình.
    j.est=five(Math.min(j.weight/sum*load*Q*horizon,j.due*Q*.95));j.true=five(j.est*1.15*Math.exp(gauss()*.32));
  }
  const from=5+Math.floor(r()*25),trip=r()<.5?[from,from+1+Math.floor(r()*4)]:null;
  const able=Array.from({length:SPAN},(_,k)=>r()<.12||trip&&k>=trip[0]&&k<=trip[1]?0:five(Q*(.5+r()*.65)));
  const luck=Array.from({length:200},gauss);
  // Biết trước khối lượng thật và sức thật thì có cách nào kịp mọi hạn không: mốc trần của mọi cách lập lịch.
  const best=soonest(able,jobs.map(j=>({id:j.id,work:j.true,limit:j.due}))).finish,fits=jobs.every(j=>best[j.id]<=j.due);
  return {Q,jobs,able,trip,luck,fits};
}
const known=(w,k)=>w.trip&&k>=w.trip[0]-7;
const capsFrom=(w,k)=>Array.from({length:SPAN},(_,i)=>known(w,k)&&k+i>=w.trip[0]&&k+i<=w.trip[1]?0:w.Q);
// Ước lại phần còn lại sau mỗi phần tư chặng, sai số 25%, dùng cùng một dãy may rủi cho mọi cách.
const reguess=(w,i,step,left)=>five(left*Math.exp(w.luck[(i*17+step)%200]*.25));

function run(w,policy){
  const jobs=w.jobs.map(j=>({...j,done:0,left:j.est,due0:j.due,quarter:0,first:null,asked:0,finish:null})),daily=[];
  let s=null;
  if(policy.kn)s={tasks:jobs.map(j=>({id:j.id,title:j.id,period:'once',mode:'check',due:shiftDay(D0,j.due),start:'',priority:'Vừa',lon:{v:1,since:D0,total:j.est,first:j.est}})),grants:{},timer:null,log:[],khaiNguyen:{v:1,quota:[w.Q,w.Q]}};
  const plan0=policy.fixed?jobs.map(j=>j.est/(j.due+1)):null;
  for(let k=0;k<SPAN&&jobs.some(j=>j.finish===null);k++){
    const day=shiftDay(D0,k),d=dayDate(day);d.setHours(8,0,0,0);
    const live=jobs.filter(j=>j.finish===null);
    let todo=[]; // [việc, số phút nên làm]
    if(policy.kn){
      if(known(w,k)&&!s.khaiNguyen.off&&k<=w.trip[1]){s.khaiNguyen.off={};for(let x=Math.max(k,w.trip[0]);x<=w.trip[1];x++)s.khaiNguyen.off[shiftDay(D0,x)]=0;}
      let b=board(s,d);
      for(const r of b.rows)if(['late','slow','overdue'].includes(r.state)){const j=jobs.find(j=>j.id===r.id);j.first??=k;}
      if(policy.decide&&b.rows.some(r=>r.state==='late')){
        const o=ways(s,b,d)?.list.find(o=>o.kind==='due');
        if(o){s=applyBig(s,{type:'knDo',ops:o.ops},d).state;for(const op of o.ops){const j=jobs.find(j=>j.id===op.id);j.due=daysBetween(D0,op.due);j.asked++;}b=board(s,d);}
      }
      todo=b.rows.filter(r=>r.share>0).map(r=>[jobs.find(j=>j.id===r.id),r.share]);
      todo.sort((a,c)=>a[0].due-c[0].due);
    }else{
      const caps=capsFrom(w,k),list=live.map(j=>({id:j.id,work:Math.max(50,j.left),limit:Math.max(0,j.due-k)}));
      if(policy.edf){
        const test=()=>shortage(caps,live.filter(j=>j.due>=k).map(j=>({id:j.id,work:Math.max(50,j.left),limit:j.due-k}))),out=test();
        for(const id of out.late){const j=jobs.find(j=>j.id===id);j.first??=k;}
        for(const j of live)if(j.due<k)j.first??=k;
        if(policy.decide&&out.late.length){
          // Cùng một quyết định: xin lùi việc trễ tới ngày sớm nhất làm xong nếu dồn hết sức, thêm phần dự phòng 25%.
          for(const id of out.late){const j=jobs.find(j=>j.id===id),f=soonest(caps,live.map(x=>({id:x.id,work:five(Math.max(50,x.left)*1.25),limit:x.id===id?null:Math.max(0,x.due-k)}))).finish[id];if(f!==undefined&&f+k>j.due){j.due=f+k;j.asked++;}}
        }
        // Lấp đầy ngày bằng việc hạn gần nhất.
        let room=caps[0];
        for(const j of [...live].sort((a,b)=>a.due-b.due)){const m=Math.min(room,Math.max(50,j.left));if(m>=5){todo.push([j,m]);room-=m;}}
      }else if(policy.fixed)todo=live.map(j=>{
        // Chia đều một lần lúc đầu, lỡ ngày nào thì nợ dồn sang hôm sau.
        const goal=Math.min(j.est,plan0[jobs.indexOf(j)]*(k+1)),debt=goal-j.done;
        return [j,five(j.done>=j.est?50:Math.max(0,debt))];
      }).filter(([,m])=>m>5).sort((a,b)=>a[0].due-b[0].due);
      else{
        // Để sát hạn: chỉ bắt tay khi việc còn lại chiếm hơn 70% sức của số ngày còn lại.
        let room=w.Q;
        for(const j of [...live].sort((a,b)=>a.due-b.due)){const span=Math.max(1,j.due-k+1);if(Math.max(50,j.left)/(span*w.Q)<.7&&j.due>=k)continue;const m=Math.min(room,Math.max(50,j.left));if(m>=5){todo.push([j,m]);room-=m;}}
        void list;
      }
    }
    let room=w.able[k],total=0;
    const wanted=todo.reduce((n,[,m])=>n+m,0);
    for(const [j,want] of todo){
      const m=Math.min(room,want,Math.max(5,j.true-j.done));
      if(m<5)continue;
      room-=m;total+=m;j.done+=m;j.left=Math.max(0,j.left-m);
      const t=s?.tasks.find(t=>t.id===j.id);
      if(t)t.lon.log={...t.lon.log,[day]:(t.lon.log?.[day]??0)+m};
      if(j.done>=j.true){j.finish=k;if(t)s.grants[t.id+':all']={type:'task',task:t.id,day};continue;}
      const q=Math.floor(j.done/j.est*4);
      if(policy.update&&(q>j.quarter||j.left<5)){j.quarter=q;j.left=reguess(w,jobs.indexOf(j),j.asks=(j.asks??0)+1,j.true-j.done);if(t)t.lon.total=j.done+j.left;}
    }
    daily.push({total,wanted,able:w.able[k]});
  }
  return {jobs,daily};
}
const policies={
  'Để sát hạn':{},
  'Chia đều cố định, dồn nợ':{fixed:true},
  'Lấp đầy theo hạn (tự xếp lại mỗi ngày)':{edf:true},
  'Lấp đầy, có ước lại':{edf:true,update:true},
  'Lấp đầy, có ước lại và lùi hạn':{edf:true,update:true,decide:true},
  'Khai Nguyên, bỏ qua mọi lời hỏi':{kn:true},
  'Khai Nguyên, có ước lại':{kn:true,update:true},
  'Khai Nguyên, có ước lại và lùi hạn':{kn:true,update:true,decide:true}
};
const pct=(a,b)=>b?Math.round(a/b*1000)/10:0,mean=l=>l.length?l.reduce((a,b)=>a+b,0)/l.length:0,quant=(l,q)=>[...l].sort((a,b)=>a-b)[Math.floor(l.length*q)]??0;
const worlds=Array.from({length:people},(_,i)=>world(seed0*1000+i));
function measure(group){
const table={};
for(const [name,policy] of Object.entries(policies)){
  const rows=[],early=[],heavy=[],swing=[],miss=[],perPerson=[];
  let silent=0,late=0,kept=0;
  for(const w of group){
    const {jobs,daily}=run(w,policy);
    let fine=0;
    for(const j of jobs){
      const f=j.finish??SPAN,ontime=f<=j.due0;
      rows.push(ontime);fine+=ontime;
      if(f<=j.due)kept++;
      if(!ontime){late++;if(j.first===null||j.first>=j.due0)silent++;early.push(j.first===null?0:Math.max(0,j.due0-j.first));}
      miss.push(Math.max(0,f-j.due0));
    }
    perPerson.push(fine/jobs.length);
    const worked=daily.filter(x=>x.able).map(x=>x.total);
    heavy.push(pct(daily.filter(x=>x.able&&x.total>=x.able).length,worked.length));
    swing.push(pct(daily.filter(x=>x.able&&x.wanted>x.able*1.01).length,daily.filter(x=>x.able).length));
  }
  table[name]={'đúng hạn gốc %':pct(rows.filter(Boolean).length,rows.length),'đúng hạn đã thống nhất %':pct(kept,rows.length),'trễ TB (ngày)':Math.round(mean(miss)*10)/10,
    'trễ mà không được báo trước %':pct(silent,late),'báo trước TB (ngày)':Math.round(mean(early)*10)/10,'ngày làm hết sức %':Math.round(mean(heavy)),'ngày kế hoạch vượt sức thật %':Math.round(mean(swing)),_:perPerson};
}
return table;
}
const names=Object.keys(policies),[p0,p1,p2,p2a,p2b,k3,k4,k5]=names,all={},r=dice(99);
console.log('Mô phỏng '+people+' người, hạt '+seed0);
for(const [title,group] of [['Vừa sức: có cách kịp mọi hạn nếu biết trước tất cả',worlds.filter(w=>w.fits)],['Quá sức: không cách nào kịp mọi hạn',worlds.filter(w=>!w.fits)]]){
  const table=all[title]=measure(group);
  console.log('\n'+title+' · '+group.length+' người');
  for(const name of names){const {_,...v}=table[name];console.log('  '+name.padEnd(42)+Object.entries(v).map(([k,x])=>k+' '+x).join(' · '));}
  // Khoảng tin cậy cho chênh lệch từng cặp, lấy mẫu lại theo người.
  for(const [a,b] of [[k4,p0],[k4,p1],[k3,p2],[k4,p2a],[k5,p2b]]){
    const x=table[a]._.map((v,i)=>v-table[b]._[i]),m=[];
    for(let n=0;n<1000;n++){let t=0;for(let i=0;i<x.length;i++)t+=x[Math.floor(r()*x.length)];m.push(t/x.length*100);}
    console.log('  > '+a+' trừ '+b+': '+(mean(x)*100).toFixed(1)+' điểm đúng hạn gốc, khoảng 95% ['+quant(m,.025).toFixed(1)+', '+quant(m,.975).toFixed(1)+']');
  }
}
if(process.env.JSON)writeFileSync(process.env.JSON,JSON.stringify({people,seed0,all},null,1));
