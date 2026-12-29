// Rải việc lớn: chia phần còn lại của nhiều việc vào các ngày, trong sức làm có hạn.
// Thuần số học, không biết gì về nhiệm vụ, giao diện hay bản lưu. Mọi đơn vị là phút, ngày 0 là hôm nay.
//
// Ba ý ghép lại:
//   1. Kịp hay không: xếp theo hạn gần nhất trước (EDF). Khi việc ngắt quãng được thì đây là phép thử chính xác,
//      nên câu "không kịp" là một sự thật số học, không phải lời đoán.
//   2. Mỗi ngày bao nhiêu: tìm quãng căng nhất rồi san đều trong quãng ấy (cùng cách với thuật toán YDS).
//      Nhờ vậy nhịp làm là nhịp nhẹ nhất còn kịp mọi hạn, thay vì dồn hết sức vào những ngày đầu.
//   3. Đệm nằm ở nhịp, không nằm ở hạn: nhịp tính trên khối lượng đã cộng phần chưa chắc, còn việc phải làm giữ nguyên.
export const SESSION=50, SHORT=25, MOST=3;
const STEP=5, EPS=1e-6;
const up=n=>Math.ceil(n/STEP-EPS)*STEP;
const sums=cap=>{const c=[0];for(const x of cap)c.push(c.at(-1)+x);return c;};

// Việc phải xong trước để việc sau bắt đầu được: hạn của việc trước lùi vào, đủ chỗ cho việc sau. Vòng lặp thì bỏ cạnh.
function chain(jobs,cum,last){
  const rows=new Map(jobs.map(j=>[j.id,{...j,limit:j.limit??null,release:j.release??0,after:null}]));
  for(const j of jobs){
    let at=j.after,seen=new Set([j.id]);
    while(at&&rows.has(at)&&!seen.has(at)){seen.add(at);at=jobs.find(x=>x.id===at)?.after;}
    if(j.after&&rows.has(j.after)&&!(at&&seen.has(at)))rows.get(j.id).after=j.after;
  }
  const visit=(row,depth=0)=>{
    if(!row.after||row.limit===null||depth>jobs.length)return;
    const prior=rows.get(row.after);
    let k=Math.min(row.limit,last);
    while(k>0&&cum[Math.min(row.limit,last)+1]-cum[k]<row.work)k--;
    if(prior.limit===null||prior.limit>k){prior.limit=k;delete prior.last;visit(prior,depth+1);}
  };
  for(const row of rows.values())visit(row);
  return [...rows.values()];
}
const byLimit=(a,b)=>(a.limit??1e9)-(b.limit??1e9)||(a.priority??1)-(b.priority??1)||a.index-b.index;

// Làm hết sức theo hạn gần nhất: ngày xong sớm nhất có thể của từng việc.
export function soonest(cap,jobs){
  const cum=sums(cap),rows=chain(jobs.map((j,index)=>({...j,index})),cum,cap.length-1).sort(byLimit);
  const left=new Map(rows.map(r=>[r.id,r.work])),finish={},short={};
  for(const r of rows)if(r.work<=0)finish[r.id]=0;
  for(let k=0;k<cap.length;k++){
    let room=cap[k];
    const got=new Map(); // hạn theo giờ: ngày cuối chỉ dùng được phần trước giờ ấy
    for(let again=true;again&&room>EPS;){
      again=false;
      for(const r of rows){
        const rem=left.get(r.id);
        if(rem<=EPS||r.release>k||r.after&&left.get(r.after)>EPS)continue;
        const use=Math.min(room,rem,r.last!=null&&r.limit===k?r.last-(got.get(r.id)??0):Infinity);
        if(use<=EPS)continue;
        got.set(r.id,(got.get(r.id)??0)+use);
        left.set(r.id,rem-use);room-=use;again=true;
        if(rem-use<=EPS)finish[r.id]=k;
        break;
      }
    }
    for(const r of rows)if(r.limit===k)short[r.id]=left.get(r.id);
  }
  return {finish,left,rows,short};
}
// Hạn nào thiếu bao nhiêu phút: tìm quãng mà việc phải nằm trọn bên trong vượt sức làm bên trong nhiều nhất.
// soft: việc đã quá hạn hoặc chưa rõ còn bao nhiêu. Vẫn chiếm giờ nhưng không tự nó bị gọi là trễ.
export function shortage(cap,jobs){
  const {finish,rows,short}=soonest(cap,jobs),cum=sums(cap),last=cap.length-1,origin=new Map(jobs.map(j=>[j.id,j.limit??null]));
  const late=rows.filter(r=>!r.soft&&origin.get(r.id)!==null&&(finish[r.id]===undefined||finish[r.id]>origin.get(r.id))).map(r=>r.id);
  let worst=null;
  if(late.length){
    for(const from of new Set([0,...rows.map(r=>r.release)]))for(const limit of new Set(rows.filter(r=>r.limit!==null).map(r=>r.limit))){
      if(limit<from)continue;
      const inside=rows.filter(r=>r.limit!==null&&r.limit<=limit&&r.release>=from);
      if(!inside.some(r=>!r.soft))continue;
      const need=inside.reduce((n,r)=>n+r.work,0),have=cum[Math.min(limit,last)+1]-cum[Math.min(from,last+1)];
      if(need-have>(worst?.missing??EPS))worst={from,limit,need,have,missing:need-have};
    }
    // Thiếu vì phải chờ việc khác hoặc vì giờ hạn trong ngày: nói theo chính việc trễ.
    if(!worst){
      const r=rows.find(r=>late.includes(r.id)),limit=origin.get(r.id),missing=Math.min(r.work,short[r.id]??r.work)||r.work;
      worst={from:Math.min(r.release,limit),limit,need:r.work,have:r.work-missing,missing};
    }
  }
  return {finish,late,worst};
}

// Nhịp nhẹ nhất: phần sức cần dùng của mỗi ngày, 0 tới 1.
function rhythm(cap,rows){
  const use=cap.map(()=>0),taken=cap.map(()=>false);
  let open=rows.filter(r=>r.limit!==null&&r.work>0).map(r=>({release:r.release,limit:Math.min(r.limit,cap.length-1),work:Math.max(r.work,r.safe??0)}));
  while(open.length){
    const free=sums(cap.map((c,k)=>taken[k]?0:c));
    let best=null;
    for(const a of new Set(open.map(r=>r.release)))for(const b of new Set(open.map(r=>r.limit))){
      if(b<a)continue;
      const inside=open.filter(r=>r.release>=a&&r.limit<=b);
      if(!inside.length)continue;
      const room=free[b+1]-free[a],load=inside.reduce((n,r)=>n+r.work,0),tight=room>0?load/room:Infinity;
      if(!best||tight>best.tight+EPS)best={a,b,tight,inside};
    }
    if(!best)break;
    for(let k=best.a;k<=best.b;k++)if(!taken[k]){taken[k]=true;use[k]=Math.min(1,best.tight);}
    open=open.filter(r=>!best.inside.includes(r));
  }
  return use;
}

// jobs: {id, work, safe?, limit|null, release?, after?, priority?, idle?, probe?, weekly?}
//   work   phần còn lại           safe   phần còn lại cộng chỗ chưa chắc
//   last   số phút dùng được trong chính ngày hạn, khi hạn có giờ     recent  những ngày đã chạm trong tuần qua (1 là hôm qua)
//   idle   số ngày từ lần chạm gần nhất (null: chưa chạm)    probe  nên chạm sớm để biết việc lớn cỡ nào
//   weekly số buổi mỗi tuần muốn giữ cho việc không hạn
export function spread(cap,jobs){
  const last=cap.length-1,cum=sums(cap),state=shortage(cap,jobs);
  const rows=chain(jobs.map((j,index)=>({...j,index})),cum,last).sort(byLimit);
  const use=rhythm(cap,rows),left=new Map(rows.map(r=>[r.id,r.work])),days=cap.map(()=>({})),finish={};
  const idle=new Map(rows.map(r=>[r.id,r.idle??null]));
  const hist=new Map(rows.map(r=>[r.id,(r.recent??[]).map(n=>-n)]));
  let carry=null;
  for(let k=0;k<=last;k++){
    if(!rows.some(r=>left.get(r.id)>EPS))break;
    const day=days[k],full=cap[k],count=()=>Object.keys(day).length;
    const ready=r=>left.get(r.id)>EPS&&r.release<=k&&!(r.after&&left.get(r.after)>EPS);
    const dated=()=>rows.filter(r=>r.limit!==null&&ready(r));
    let spent=0;
    const give=(r,most)=>{
      let n=Math.min(most,up(left.get(r.id)),full-spent,r.last!=null&&r.limit===k?r.last-(day[r.id]??0):Infinity);
      n=Math.floor(n/STEP+EPS)*STEP;
      if(n<=0)return 0;
      day[r.id]=(day[r.id]??0)+n;spent+=n;
      left.set(r.id,Math.max(0,left.get(r.id)-n));idle.set(r.id,0);
      if(left.get(r.id)<=EPS)finish[r.id]=k;
      return n;
    };
    if(full>=STEP){
      // Ít nhất phải làm chừng này hôm nay thì từ mai mới còn kịp.
      let must=0;
      for(const r of rows)if(r.limit!==null&&r.limit>=k){
        const need=rows.reduce((n,x)=>n+(x.limit!==null&&x.limit<=r.limit?left.get(x.id):0),0);
        const cut=r.last!=null&&r.limit>k&&r.limit<=last?Math.max(0,cap[r.limit]-r.last):0;
        must=Math.max(must,need-(cum[Math.min(r.limit,last)+1]-cum[k+1]-cut));
      }
      must=Math.min(full,up(must));
      let quota=state.late.length?full:Math.min(full,up(use[k]*full));
      if(quota<must)quota=must;
      const line=dated();
      if(line.length&&quota<SHORT+STEP&&quota>must-EPS&&must<STEP){
        // Nhịp quá thưa thì gom thành buổi trọn vẹn, cách nhau vài ngày, thay vì mỗi ngày vài phút.
        if(carry===null){
          const gaps=line.map(r=>idle.get(r.id)).filter(v=>v!==null);
          carry=gaps.length?use[k]*full*Math.max(0,Math.min(...gaps)-1):SESSION;
        }
        carry+=use[k]*full;
        const chunk=Math.min(SESSION,up(line.reduce((n,r)=>n+left.get(r.id),0)),full);
        quota=carry>=chunk-EPS?chunk:0;
        if(quota)carry=0;
      }
      // Phần không hoãn được nữa đi trước, đúng thứ tự hạn. Chỉ phần này mới được chen quá số việc mỗi ngày.
      for(let guard=0;guard<rows.length&&must-spent>EPS;guard++)if(!dated().some(r=>give(r,must-spent)))break;
      // Chạm sớm một buổi vào việc chưa rõ lớn nhỏ: biết sai sớm thì còn kịp đổi.
      const early=line.find((r,i)=>i>0&&r.probe&&idle.get(r.id)===null&&!day[r.id]);
      if(early&&full>=SESSION+SHORT&&full-spent>=SHORT&&count()<MOST){
        const n=give(early,Math.min(SESSION,full-spent));
        quota=Math.max(quota,spent);
        if(quota-spent<SHORT&&full-spent>=SHORT&&!line.some(r=>r!==early&&day[r.id]))quota=Math.min(full,quota+Math.min(n,SHORT));
      }
      for(const r of dated()){
        const room=quota-spent;
        if(room<=EPS)break;
        if(!day[r.id]&&!state.late.length&&count()&&(count()>=MOST||room<SHORT&&left.get(r.id)>room))break;
        give(r,room);
      }
    }
    // Việc không hạn chỉ dùng phần còn trống, mỗi ngày nhiều nhất một buổi.
    // Đủ số buổi trong bảy ngày thì thôi, và giãn các buổi ra khi có thể.
    const rested=r=>{const h=hist.get(r.id),n=r.weekly||3;return h.filter(x=>x>k-7).length<n&&(!h.length||k-Math.max(...h)>=Math.floor(7/n));};
    const quiet=rows.filter(r=>r.limit===null&&ready(r)&&!day[r.id]&&rested(r))
      .sort((a,b)=>(idle.get(b.id)??1e6)-(idle.get(a.id)??1e6)||byLimit(a,b))[0];
    if(quiet&&full-spent>=SHORT&&count()<MOST)give(quiet,SESSION);
    for(const id of Object.keys(day))hist.get(id).push(k);
    for(const [id,v] of idle)if(v!==null)idle.set(id,v+1);
  }
  return {days,finish,left,use,late:state.late,worst:state.worst,soonest:state.finish};
}
