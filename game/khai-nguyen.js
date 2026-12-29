// Khai Nguyên: việc lớn kéo dài nhiều ngày. Mỗi việc lớn vẫn là một mục tiêu một lần trong sổ, thêm phần `lon`.
// Chỉ lưu điều người chơi đã nói (cỡ việc, hạn, các phần, ngày bận). Phần việc của từng ngày luôn được tính lại,
// nên bỏ lỡ một ngày không để lại món nợ nào phải dọn, và không có kế hoạch cũ để mà vỡ.
// Giờ làm chỉ dùng để tính còn bao nhiêu. Việc xong hay chưa là do người chơi nói.
import {available,current,dayDate,daysBetween,isRest,modeOf,pausedAt,safeId,shiftDay,today,validDay} from './tasks.js';
import {checkedMilliseconds} from './focus.js';
import {clockLabel,dayName,spanLabel} from './doc-viec.js';
import {MAX_BIG,readParts} from './doc-viec-lon.js';
import {SESSION,shortage,soonest,spread} from './rai-viec.js';
import {collect,dayEnd,estimateOf,freeBefore,itemOf,minuteOf,plannedDay,restOf,spentMinutes,NEW_DAY_START} from './dong-ngay.js';

export const QUOTA=240, QUOTAS=[60,90,120,180,240,300,360,480];
const NEAR=35, FAR=1900, UNSURE=.25, MARGIN=.5, CHIP=.4, PACE_DAYS=14, PACE_MIN=7;
export const SIZES=[[300,'Vài buổi'],[1200,'Chừng một tuần'],[3600,'Chừng một tháng']];
const STEP=5, up=n=>Math.ceil(n/STEP)*STEP;
const median=list=>{const a=[...list].sort((x,y)=>x-y),m=a.length>>1;return a.length%2?a[m]:(a[m-1]+a[m])/2;};
export const isBig=t=>Boolean(t?.lon);
export const bigTasks=s=>s.tasks.filter(isBig);
const openBig=s=>s.tasks.filter(t=>t.lon&&!s.grants[t.id+':all']);
const weekend=day=>[0,6].includes(dayDate(day).getDay());
// Người chơi chưa chọn mức thì trả về null: sổ tự lấy nửa phần giờ trống của ngày, nhiều nhất bốn giờ.
// Lấy hết giờ trống là cách chắc chắn nhất để vỡ kế hoạch: người đi làm cả ngày không còn bốn giờ sung sức buổi tối.
export const quotaOf=(s,day)=>s.khaiNguyen?.quota?.[weekend(day)?1:0]??null;
const autoQuota=free=>Math.min(QUOTA,Math.floor(free/2/STEP)*STEP);
// Từ ngày nào việc này thật sự làm được: những ngày chưa tới lúc hoặc đang chờ không phải là ngày bỏ bê.
const activeSince=(t,now)=>[t.lon.since,t.start,t.lon.hold?.to&&t.lon.hold.to<=now?t.lon.hold.to:'',t.lon.woke].filter(Boolean).sort().at(-1);
export const held=(t,day)=>Boolean(t.lon?.hold&&(!t.lon.hold.to||t.lon.hold.to>day))||pausedAt(t,day);

// ---- Đã làm bao nhiêu ----
// Phút tập trung có đo, cộng phần người chơi tự ghi là đã làm ngoài đồng hồ. Phần tự ghi không sinh phần thưởng.
export function workDays(s,nowMs=0){
  const all=new Map(),add=(id,day,m)=>{const row=all.get(id);if(row)row[day]=(row[day]??0)+m;};
  for(const t of s.tasks)if(t.lon)all.set(t.id,{...t.lon.log});
  if(!all.size)return all;
  for(const g of Object.values(s.grants))if(g.type==='focus'&&g.task)add(g.task,g.taskDay??g.day,(g.seconds??(g.minutes??0)*60)/60);
  const timer=s.timer;
  if(nowMs&&timer?.phase==='focus'&&timer.linked)add(timer.linked.id,timer.linked.day,checkedMilliseconds(timer,nowMs)/60000);
  return all;
}
const total=(row,upTo='9999',from='')=>Object.entries(row??{}).reduce((n,[day,m])=>n+(day<=upTo&&day>=from?m:0),0);

// ---- Mỗi ngày dành được bao nhiêu ----
function freeOf(s,d,day,now,whole=false,until=1440){
  const isToday=day===now&&!whole,start=isToday?up(minuteOf(d)):NEW_DAY_START,end=Math.min(until,dayEnd(s,day)),at=isToday?d:dayDate(day);
  if(end<=start)return 0;
  const walls=[],rest=restOf(s,day);
  let flow=0;
  for(const t of collect(s,d,day)){
    if(t.lon)continue;
    const item=itemOf(s,t.id),est=estimateOf(s,t,at).minutes;
    if(item?.at!=null)walls.push({start:item.at,end:item.at+est});
    // Hôm nay chỉ trừ điều đã hứa: việc lặp và việc tới hạn. Việc lẻ không hạn không được lặng lẽ lấn hết chỗ của việc lớn;
    // nếu hai bên không cùng vừa thì Dòng ngày nói ra và để người chơi chọn.
    else if(!isToday||t.period!=='once'||t.due&&t.due<=day)flow+=isToday&&t.period!=='minutes'?Math.max(5,est-spentMinutes(s,t,day,d.getTime())):est;
  }
  if(rest)walls.push({start:rest[0],end:rest[1]});
  walls.sort((a,b)=>a.start-b.start);
  return Math.max(0,freeBefore(walls,start,end)-flow);
}
export function capsOf(s,d,count,workedToday=0){
  const now=today(d),free=[],days=[],caps=[];
  for(let k=0;k<count;k++){
    const day=shiftDay(now,k);
    days.push(day);
    // Quá năm tuần thì lịch chưa ghi hết: lấy theo cùng thứ của tuần trước đó.
    free.push(k<NEAR?freeOf(s,d,day,now):free[k-7]);
    const most=s.khaiNguyen?.off?.[day]??quotaOf(s,day)??autoQuota(k?free[k]:freeOf(s,d,day,now,true));
    caps.push(isRest(s,day)?0:Math.floor(Math.min(most,free[k]+(k?0:workedToday))/5)*5);
  }
  return {days,caps,free};
}
// Nhịp thật: trung bình mỗi ngày trong tối đa hai tuần gần nhất, tính cả ngày không làm, bỏ ngày đã báo bận.
export function paceOfBig(s,d,work=workDays(s)){
  // Chỉ đếm từ việc có hạn mới nhất: nhịp của những ngày ít việc không nói gì về lúc nhiều việc.
  const now=today(d),since=openBig(s).filter(t=>t.due&&!held(t,now)).map(t=>activeSince(t,now)).sort().at(-1);
  if(!since)return null;
  let n=0,sum=0;
  for(let k=1;k<=PACE_DAYS;k++){
    const day=shiftDay(now,-k);
    if(day<since)break;
    const did=[...work.values()].reduce((m,row)=>m+(row[day]??0),0);
    if(!did&&(isRest(s,day)||s.khaiNguyen?.off?.[day]===0||quotaOf(s,day)===0))continue;
    n++;sum+=did;
  }
  // Chưa làm phút nào thì chưa có nhịp để mà suy: việc bị bỏ quên có lời hỏi riêng, không phán "0 phút mỗi ngày".
  return n>=PACE_MIN&&sum>0?{rate:Math.round(sum/n),days:n,sum:Math.round(sum)}:null;
}
// Người này thường ước thiếu bao nhiêu, chỉ từ việc lớn đã xong.
export function leanOf(s,work=workDays(s)){
  const list=bigTasks(s).filter(t=>s.grants[t.id+':all']&&t.lon.first&&total(work.get(t.id))>=30).map(t=>total(work.get(t.id))/t.lon.first);
  return list.length>=3?Math.min(3,Math.max(.5,median(list))):null;
}

// ---- Bảng việc lớn ----
function jobOf(s,t,d,now,row,lean){
  const x=t.lon,before=total(row,shiftDay(now,-1)),did=row?.[now]??0,rest=x.total?x.total-before:0,known=x.total>0,over=known&&rest<5;
  const work=known&&!over?up(rest):SESSION,touched=Object.keys(row??{}).filter(day=>day<now&&row[day]>=5).sort().at(-1)??null;
  const by=itemOf(s,t.id)?.by??null,overdue=Boolean(t.due)&&(t.due<now||t.due===now&&by!==null&&by<=minuteOf(d));
  let doubt=x.chip?CHIP:UNSURE;
  if(x.high&&x.high>x.total)doubt=Math.max(.1,(x.high-x.total)/x.total);
  if(lean!==null)doubt=Math.min(1,Math.max(.1,lean-1));
  if(x.first&&x.total>x.first*1.2)doubt=Math.max(doubt,.35);
  const limit=!t.due||!known||overdue?null:daysBetween(now,t.due);
  const release=Math.max(0,t.start>now?daysBetween(now,t.start):0,x.hold?.to>now?daysBetween(now,x.hold.to):0,x.skip===now?1:0);
  // Nhịp cộng thêm một nửa khối lượng: vừa cho việc nặng hơn dự tính, vừa cho những ngày mất trắng. Mức một nửa chọn từ
  // tools/khai-nguyen-mo-phong.mjs: ít hơn thì trễ nhiều hẳn, nhiều hơn thì gần như chỉ làm ngày nặng thêm.
  // Phần dự phòng tính trên cả việc chứ không trên phần còn lại: nếu co theo phần còn lại thì làm đúng kế hoạch
  // mà ngày dự kiến xong vẫn trượt dần tới sát hạn. wary: phần còn lại nếu ước thiếu, dùng để nói "sát".
  return {id:t.id,work,safe:up(work+Math.max(MARGIN,doubt)*(over?work:Math.max(work,x.total))),wary:up(work*(1+doubt)),limit,release,by,soft:overdue||over,
    recent:[1,2,3,4,5,6].filter(n=>(row?.[shiftDay(now,-n)]??0)>=5),after:x.after||null,
    priority:{Cao:0,Vừa:1,Thấp:2}[t.priority]??1,idle:touched?daysBetween(touched,now):null,probe:!touched,
    weekly:known?x.weekly??3:t.due?6:4,firm:Boolean(x.firm),known,over,overdue,did,before};
}
// Việc đã quá hạn: không coi là phải xong hôm nay, vì vậy sẽ kéo sập mọi hạn khác. Cho nó nửa sức mỗi ngày tới khi xong.
function catchUp(job,caps){
  let sum=0;
  for(let k=0;k<caps.length;k++){sum+=caps[k]/2;if(sum>=job.work)return k;}
  return caps.length-1;
}
const spanFor=(jobs,caps)=>{
  const mean=caps.reduce((n,c)=>n+c,0)/caps.length||30,work=jobs.reduce((n,j)=>n+j.safe,0);
  return Math.min(FAR,Math.max(NEAR,...jobs.map(j=>(j.limit??0)+1))+Math.ceil(work/mean)+14);
};
export function board(s,d=new Date()){
  const now=today(d),tasks=openBig(s);
  if(!tasks.length)return null;
  const work=workDays(s,d.getTime()),lean=leanOf(s,work),open=new Map(tasks.map(t=>[t.id,t]));
  const parked=t=>pausedAt(t,now)||Boolean(t.lon.hold&&!t.lon.hold.to);
  // Việc phải xong trước mà đang gác thì việc sau đứng chờ, không lặng lẽ chạy trước.
  const blocker=t=>{const seen=new Set([t.id]);for(let p=open.get(t.lon.after);p&&!seen.has(p.id);p=open.get(p.lon.after)){if(parked(p))return p.id;seen.add(p.id);}return null;};
  const live=tasks.filter(t=>!parked(t)&&!blocker(t));
  const jobs=live.map(t=>jobOf(s,t,d,now,work.get(t.id),lean)),didToday=[...work.values()].reduce((n,row)=>n+(row[now]??0),0);
  const near=capsOf(s,d,NEAR,didToday),count=spanFor(jobs,near.caps),{days,caps,free}=count>NEAR?capsOf(s,d,count,didToday):near;
  for(const j of jobs){
    if(j.by!==null&&j.limit!==null)j.last=Math.min(caps[j.limit]??0,freeOf(s,d,days[j.limit],now,false,j.by)+(j.limit?0:j.did));
    if(j.overdue)j.limit=catchUp(j,caps);
    // Hết số giờ ước mà chưa xong: mỗi ngày một buổi cho tới khi người chơi nói còn bao nhiêu, không rải mỏng tới hạn.
    else if(j.over&&j.limit!==null)j.limit=Math.min(j.limit,Math.max(0,caps.findIndex(c=>c>=SESSION)));
  }
  const plan=spread(caps,jobs),careful=shortage(caps,jobs.map(j=>({...j,work:j.wary}))),pace=paceOfBig(s,d,work);
  const slow=pace?caps.map(c=>Math.min(c,pace.rate)):null,real=slow?shortage(slow,jobs):null;
  const byJob=new Map(jobs.map(j=>[j.id,j])),dayAt=k=>k===undefined?null:days[k];
  const rows=tasks.map(t=>{
    const j=byJob.get(t.id),spent=Math.round(total(work.get(t.id))),x=t.lon;
    const row={id:t.id,task:t,spent,total:x.total,left:x.total?Math.max(0,x.total-spent):null,did:Math.round(work.get(t.id)?.[now]??0),share:j?plan.days[0][t.id]??0:0,job:j??null,
      step:x.steps?.findIndex(p=>!p.done)??-1};
    if(!j)return {...row,...(parked(t)?{state:'hold'}:{state:'blocked',waiting:blocker(t)})};
    row.finish=dayAt(plan.finish[t.id]);row.earliest=dayAt(plan.soonest[t.id]);
    if(real&&j.limit!==null)row.real=dayAt(real.finish[t.id])??'';
    const waiting=j.after&&byJob.has(j.after)?j.after:null;
    row.late=plan.late.includes(t.id);
    row.state=held(t,now)?'hold':j.over||row.total&&row.left<5?'over':j.overdue?'overdue':!j.known?'unknown':plan.late.includes(t.id)?'late':real?.late.includes(t.id)?'slow':j.limit===null?'open':careful.late.includes(t.id)?'tight':'ok';
    if(waiting)row.waiting=waiting;
    if(row.finish&&t.due&&j.limit!==null&&!j.overdue)row.slack=j.limit-plan.finish[t.id];
    return row;
  });
  return {now,days,caps,free,jobs,plan,careful,pace,slow,real,rows,lean,byId:new Map(rows.map(r=>[r.id,r]))};
}
// Phần việc lớn của một ngày, để Dòng ngày xếp vào khoảng trống. Trả về null khi không có việc lớn nào.
export function sharesOn(b,day){
  const k=b?daysBetween(b.now,day):-1;
  if(k<0||k>=b?.days.length)return null;
  const out=new Map();
  for(const [id,share] of Object.entries(b.plan.days[k])){
    const row=b.byId.get(id),did=k?0:row.did,need=share-did;
    if(need>=10||need>0&&row.left!==null&&row.left<=need)out.set(id,{need:Math.max(5,up(need)),share,did});
  }
  return out;
}

// ---- Khi không kịp: các lối gỡ có thật ----
// Mỗi lối là một nhóm thao tác đã được thử trên chính bảng tính, chỉ đưa ra khi thử xong thấy kịp.
export function ways(s,b,d=new Date()){
  if(!b)return null;
  const hard=b.plan.late.length>0,caps=hard?b.caps:b.slow,seen=hard?{late:b.plan.late,worst:b.plan.worst}:b.real;
  if(!seen?.late.length)return null;
  const jobs=b.jobs,task=id=>b.byId.get(id).task,name=id=>'“'+task(id).title+'”',fits=list=>!shortage(caps,list).late.length;
  const swap=(list,id,change)=>list.map(j=>j.id===id?{...j,...change}:j);
  const edge=seen.worst?.limit??Math.max(...seen.late.map(id=>b.byId.get(id).job.limit)),inside=jobs.filter(j=>j.limit!==null&&!j.soft&&(j.limit<=edge||seen.late.includes(j.id)));
  // Xin lùi hạn hoặc gác lại thì chọn việc nhẹ ưu tiên và hạn xa trước.
  const soft=inside.filter(j=>!j.firm).sort((a,b2)=>b2.priority-a.priority||b2.limit-a.limit).slice(0,12);
  // Bớt được cả ở việc phải xong trước việc trễ, dù chính nó không có hạn.
  const ahead=new Set();
  for(const id of seen.late)for(let j=jobs.find(x=>x.id===id);j&&!ahead.has(j.id);j=jobs.find(x=>x.id===j.after))ahead.add(j.id);
  const lean=jobs.filter(j=>inside.includes(j)||ahead.has(j.id)&&!j.soft);
  const dateOf=(j,k)=>shiftDay(b.now,k+(daysBetween(b.now,task(j.id).due)-j.limit));
  const later=(list,j)=>{
    let lo=j.limit+1,hi=caps.length-1;
    if(lo>hi||!fits(swap(list,j.id,{limit:hi})))return null;
    while(lo<hi){const mid=lo+hi>>1;if(fits(swap(list,j.id,{limit:mid})))hi=mid;else lo=mid+1;}
    // Hạn mới có đệm bằng chính phần chưa chắc của việc ấy, để khỏi phải lùi lần nữa.
    // Thử chừa cho mọi việc trước, để chọn xong không còn việc nào bị báo là sát; không được thì chừa riêng việc này.
    for(const wide of [list.map(x=>({...x,work:x.wary})),swap(list,j.id,{work:j.wary})])
      for(let k=hi;k<caps.length&&k<=hi+30;k++)if(fits(swap(wide,j.id,{limit:k})))return {k,first:hi};
    return {k:hi,first:hi};
  };
  const list=[],due=(j,k)=>({op:'due',id:j.id,due:dateOf(j,k)});
  const label=day=>Number(day.slice(8))+'/'+Number(day.slice(5,7))+(day.slice(0,4)===b.now.slice(0,4)||daysBetween(b.now,day)<183?'':'/'+day.slice(0,4));
  for(const j of soft){
    const to=later(jobs,j);
    if(!to)continue;
    const {k,first}=to;
    list.push({kind:'due',ops:[due(j,k)],title:'Lùi hạn '+name(j.id)+' tới '+label(dateOf(j,k)),note:'Muộn hơn '+(k-j.limit)+' ngày. '+(k>first?'Sớm nhất là '+label(dateOf(j,first))+', chừa thêm '+(k-first)+' ngày phòng khi nặng hơn dự tính.':'Khối lượng giữ nguyên.'),cost:k-j.limit});
  }
  list.sort((x,y)=>x.cost-y.cost).splice(2);
  if(!list.length&&soft.length>1){
    // Một việc lùi chưa đủ: gỡ dần hạn của các việc mềm rồi đặt lại từng hạn ở ngày sớm nhất còn kịp.
    let trial=jobs;
    const freed=[];
    for(const j of soft){if(fits(trial))break;freed.push(j);trial=swap(trial,j.id,{limit:null});}
    if(fits(trial)){
      const ops=[];
      for(const j of [...freed].reverse()){
        const k=later(trial,j)?.k??null;
        if(k===null){ops.length=0;break;}
        ops.push(due(j,k));trial=swap(trial,j.id,{limit:k});
      }
      if(ops.length)list.push({kind:'due',ops,title:'Lùi hạn '+ops.length+' việc',note:ops.map(o=>name(o.id)+' tới '+label(o.due)).join(', ')+'.'});
    }
  }
  // Bớt khối lượng: giữ hạn, làm phần quan trọng nhất trước.
  for(const j of [...lean].filter(j=>j.known).sort((a,c)=>seen.late.includes(c.id)-seen.late.includes(a.id)||c.work-a.work)){
    let lo=1,hi=Math.floor(j.work*.7/30);
    if(hi<1||!fits(swap(jobs,j.id,{work:j.work-hi*30})))continue;
    while(lo<hi){const mid=lo+hi>>1;if(fits(swap(jobs,j.id,{work:j.work-mid*30})))hi=mid;else lo=mid+1;}
    const left=Math.max(30,Math.floor((j.work-lo*30-j.did)/5)*5);
    list.push({kind:'less',ops:[{op:'left',id:j.id,m:left}],title:'Thu gọn '+name(j.id)+' còn '+spanLabel(left),note:'Giữ nguyên hạn, bớt chừng '+spanLabel(lo*30)+'. Hãy chọn trước phần nào có thể bỏ.'});
    break;
  }
  const rest=soft.filter(j=>s.timer?.linked?.id!==j.id&&!jobs.some(x=>x.after===j.id)&&fits(jobs.filter(x=>x.id!==j.id))).sort((a,c)=>c.priority-a.priority||a.work-c.work)[0];
  if(rest&&jobs.length>1)list.push({kind:'hold',ops:[{op:'hold',id:rest.id,to:''}],title:'Gác '+name(rest.id)+' lại',note:'Không xóa, không mất phần đã làm. Các việc còn lại kịp hạn.'});
  // Quá sức nặng: không lối đơn nào đủ thì nói thẳng giữ được những việc nào, hoặc mọi việc phải nhỏ lại còn chừng nào.
  if(!rest&&soft.length>1){
    const out=[];
    let trial=jobs;
    for(const j of soft)if(!fits(trial)&&s.timer?.linked?.id!==j.id&&!trial.some(x=>x.after===j.id)){out.push(j);trial=trial.filter(x=>x.id!==j.id);}
    const keep=trial.filter(j=>j.limit!==null&&!j.soft);
    if(out.length&&keep.length&&fits(trial))list.push({kind:'hold',ops:out.map(j=>({op:'hold',id:j.id,to:''})),title:'Giữ '+keep.slice(0,2).map(j=>name(j.id)).join(', ')+(keep.length>2?' và '+(keep.length-2)+' việc':'')+', gác '+out.length+' việc',note:'Gác '+out.map(j=>name(j.id)).join(', ')+'. Không xóa, mở lại lúc nào cũng được.'});
  }
  if(!list.some(o=>o.kind==='less')){
    const cut=inside.filter(j=>j.known),shrink=p=>jobs.map(j=>cut.includes(j)?{...j,work:Math.max(30,Math.floor(j.work*p/500)*5)}:j);
    let p=90;
    while(p>=30&&!fits(shrink(p)))p-=5;
    if(p>=30&&cut.length>1)list.push({kind:'less',ops:cut.map(j=>({op:'left',id:j.id,m:Math.max(30,Math.floor((j.work*p/100-j.did)/5)*5)})),title:'Thu gọn cả '+cut.length+' việc, còn chừng '+p+'%',note:'Giữ mọi hạn, mỗi việc chỉ làm phần quan trọng nhất.'});
  }
  if(hard)for(let extra=30;extra<=120;extra+=30){
    const quota=[0,1].map(i=>{const q=s.khaiNguyen?.quota?.[i]??Math.max(0,...b.caps.slice(0,14).filter((_,k)=>weekend(b.days[k])===Boolean(i)));return q?Math.min(480,q+extra):0;});
    const {caps:more}=capsOf({...s,khaiNguyen:{...s.khaiNguyen,v:1,quota}},d,b.caps.length,b.rows.reduce((n,r)=>n+r.did,0));
    if(shortage(more,jobs).late.length)continue;
    list.push({kind:'more',ops:[{op:'quota',quota}],title:'Mỗi ngày thêm '+spanLabel(extra),note:'Tới '+spanLabel(Math.max(...quota))+' mỗi ngày cho việc lớn, kéo dài tới hạn. Nặng hơn, nên cân nhắc sau cùng.'});
    break;
  }
  // Lần thử cuối trên chính trạng thái sau khi áp dụng: chỉ giữ lối nào thật sự làm mọi hạn kịp.
  const works=o=>{
    const next=structuredClone(s);
    try{for(const op of o.ops)perform(next,op,d);}catch{return false;}
    const after=board(next,d);
    return !after?.plan.late.length&&(hard||!after?.real?.late.length);
  };
  // Nhịp cần có từ hôm nay để vẫn kịp, trung bình trên những ngày có làm của hai tuần tới.
  const sums=b.plan.days.slice(0,14).map(x=>Object.values(x).reduce((n,m)=>n+m,0)).filter(Boolean),need=sums.length?Math.ceil(sums.reduce((a,c)=>a+c,0)/sums.length/5)*5:0;
  return {hard,need,most:Math.max(0,...b.caps.slice(0,14)),firm:inside.every(j=>j.firm),worst:seen.worst,late:seen.late,from:shiftDay(b.now,seen.worst?.from??0),edge:shiftDay(b.now,edge),list:list.filter(works)};
}

// ---- Việc cứ bị dời ----
// Đếm số ngày một việc bị đẩy qua, không đếm số lần bấm. Chỉ dùng để mời đổi cách, không dùng để chấm điểm.
// Hoàn tác thì trả lại đúng con số trước lần dời ấy.
export function noteSlip(s,t,from,to,now,back){
  if(t.period!=='once'||t.lon)return;
  if(back!==undefined){if(back)t.slips={...back};else delete t.slips;return;}
  if(!from||from>now||to===from||to&&to<now)return;
  if(from===now&&to===now||t.slips?.last===now)return;
  t.slips={n:Math.min(999,(t.slips?.n??0)+1),last:now};
}
export function stuckOf(s,b,d=new Date()){
  const now=today(d);
  for(const t of s.tasks){
    if(t.quiet>now||t.period!=='once'||current(s,t,d)||s.timer?.linked?.id===t.id)continue;
    if(t.lon){
      const row=b?.byId.get(t.id);
      if(!row?.share||row.did||row.state==='over'||held(t,now))continue;
      const from=[activeSince(t,now),row.job.idle===null?'':shiftDay(now,-row.job.idle)].sort().at(-1);
      let n=0;
      for(let day=shiftDay(from,1);day<now;day=shiftDay(day,1))if(!isRest(s,day)&&s.khaiNguyen?.off?.[day]!==0&&quotaOf(s,day)!==0)n++;
      if(n>=3)return {id:t.id,big:true,days:n};
    }else if(t.slips?.n>=3&&!pausedAt(t,now)&&(!plannedDay(s,t,now)||plannedDay(s,t,now)<=shiftDay(now,1)))return {id:t.id,big:false,days:t.slips.n};
  }
  return null;
}

// ---- Ghi ----
const row=(s,id)=>{const t=s.tasks.find(x=>x.id===id);if(!t)throw Error('Không tìm thấy việc này.');return t;};
const big=(s,id)=>{const t=row(s,id);if(!t.lon)throw Error('Việc này không phải việc lớn.');return t;};
const fold=text=>String(text).normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/đ/gi,'d').toLowerCase().replace(/[^a-z0-9]+/g,' ').trim();
// "sau khi xong luận văn": tìm việc lớn đang mở có tên khớp. Nhiều việc cùng khớp thì không đoán.
export function findBefore(s,words,self){
  const key=fold(words);
  if(key.length<3)return '';
  const hits=openBig(s).filter(t=>t.id!==self&&(fold(t.title).includes(key)||key.includes(fold(t.title))));
  return hits.length===1?hits[0].id:'';
}
const book=s=>s.khaiNguyen??={v:1};
export function adopt(s,t,x,now){
  const {total:all,high,sessions}=x.big,after=x.big.after?findBefore(s,x.big.after,t.id):'';
  // Không tìm thấy việc phải xong trước thì giữ nguyên lời trong tên, đừng để nó biến mất.
  if(x.big.after&&!after)t.title=(t.title+' sau khi xong '+x.big.after).slice(0,100);
  t.lon={v:1,since:now,total:all,first:all,...(high?{high}:{}),...(sessions?{chip:true}:{}),...(after?{after}:{})};
  book(s);
}
function loops(s,id,after){
  for(let at=after,n=0;at&&n<s.tasks.length;n++){if(at===id)return true;at=s.tasks.find(t=>t.id===at)?.lon?.after;}
  return false;
}
const minutesOk=(m,min=5)=>Number.isInteger(m)&&m>=min&&m<=MAX_BIG;
function perform(s,o,d){
  const now=today(d);
  switch(o.op){
    case 'due':{
      const t=row(s,o.id);
      if(o.due!==''&&!validDay(o.due))throw Error('Chọn một ngày hợp lệ.');
      if(o.due&&t.start&&t.start>o.due)throw Error('Hạn này sớm hơn ngày bắt đầu của '+t.title+'.');
      if(o.due&&daysBetween(now,o.due)>1826)throw Error('Hạn xa nhất là năm năm kể từ hôm nay.');
      t.due=o.due;
      const item=itemOf(s,t.id);
      if(item&&!o.due)item.by=null;
      return o.due?'Hạn của '+t.title+' là '+dayName(o.due,d).toLocaleLowerCase('vi')+'.':t.title+' không còn hạn.';
    }
    case 'left':{
      const t=big(s,o.id),spent=Math.round(total(workDays(s,d.getTime()).get(t.id)));
      if(!minutesOk(o.m))throw Error('Phần còn lại từ 5 phút tới '+MAX_BIG/60+' giờ.');
      t.lon.total=Math.min(MAX_BIG,spent+o.m);t.lon.first||=t.lon.total;
      if(o.chip)t.lon.chip=true;else delete t.lon.chip;
      delete t.lon.high;
      return t.title+' còn chừng '+spanLabel(o.m)+'.';
    }
    case 'hold':{
      const t=big(s,o.id);
      if(o.to&&(!validDay(o.to)||o.to<=now))throw Error('Chọn một ngày sau hôm nay.');
      if(s.timer?.linked?.id===t.id)throw Error('Việc này đang chạy đồng hồ. Khép phiên trước đã.');
      t.lon.hold={from:now,to:o.to||''};
      return o.to?t.title+' chờ tới '+dayName(o.to,d).toLocaleLowerCase('vi')+'.':'Đã gác '+t.title+'. Phần đã làm vẫn còn.';
    }
    case 'back':{const t=big(s,o.id);delete t.lon.hold;t.lon.woke=now;
      const pause=t.pauses?.at(-1);
      if(pause&&!pause.to){if(pause.from>=now)t.pauses.pop();else pause.to=now;}
      return t.title+' trở lại.';}
    case 'firm':{const t=big(s,o.id);if(o.on)t.lon.firm=true;else delete t.lon.firm;return o.on?'Hạn của '+t.title+' là hạn cứng, sẽ không được gợi ý lùi.':'Hạn của '+t.title+' có thể thương lượng.';}
    case 'after':{
      const t=big(s,o.id);
      if(!o.after){delete t.lon.after;return t.title+' không còn phải chờ việc nào.';}
      const prior=big(s,o.after);
      if(loops(s,t.id,prior.id))throw Error('Hai việc không thể cùng chờ nhau.');
      t.lon.after=prior.id;
      return t.title+' bắt đầu sau khi xong '+prior.title+'.';
    }
    case 'weekly':{const t=big(s,o.id);if(!Number.isInteger(o.n)||o.n<1||o.n>7)throw Error('Chọn từ 1 tới 7 buổi mỗi tuần.');t.lon.weekly=o.n;return t.title+' giữ '+o.n+' buổi mỗi tuần khi còn chỗ.';}
    case 'skip':{const t=big(s,o.id);if(o.on===false)delete t.lon.skip;else t.lon.skip=now;return o.on===false?t.title+' trở lại hôm nay.':'Hôm nay không làm '+t.title+'.';}
    case 'log':{
      const t=big(s,o.id),day=o.day??now;
      if(!Number.isInteger(o.m)||o.m<5||o.m>960)throw Error('Ghi từ 5 phút tới 16 giờ.');
      if(!validDay(day)||day>now)throw Error('Chỉ ghi được việc đã làm.');
      t.lon.log={...t.lon.log,[day]:Math.min(1440,(t.lon.log?.[day]??0)+o.m)};
      return 'Đã ghi '+spanLabel(o.m)+' cho '+t.title+'.';
    }
    case 'steps':{
      const t=big(s,o.id),parts=readParts(o.text);
      if(parts.length>40)throw Error('Nhiều nhất 40 phần. Gộp các phần nhỏ lại.');
      const old=new Map((t.lon.steps??[]).map(p=>[p.t,p]));
      if(parts.length)t.lon.steps=parts.map(p=>({...p,...(old.get(p.t)?.done?{done:old.get(p.t).done}:{})}));
      else delete t.lon.steps;
      return parts.length?t.title+' có '+parts.length+' phần.':'Đã bỏ các phần của '+t.title+'.';
    }
    case 'step':{
      const t=big(s,o.id),p=t.lon.steps?.[o.i];
      if(!p)throw Error('Phần này không còn.');
      if(p.done)delete p.done;else p.done=now;
      return p.done?'Xong phần “'+p.t+'”.':'Mở lại phần “'+p.t+'”.';
    }
    case 'make':{
      const t=row(s,o.id);
      if(t.lon||t.period!=='once'||modeOf(t)!=='check'||current(s,t,d))throw Error('Chỉ việc một lần, đánh dấu xong hoặc chưa, mới chia qua nhiều ngày được.');
      const all=o.total??0;
      if(all&&!minutesOk(all))throw Error('Khối lượng từ 5 phút tới '+MAX_BIG/60+' giờ.');
      t.lon={v:1,since:now,total:all,first:all};
      const item=itemOf(s,t.id);
      if(item){item.day='';item.at=null;item.from=null;item.rank=null;delete item.part;}
      delete t.slips;book(s);
      return t.title+' nay được chia qua nhiều ngày.';
    }
    case 'plain':{
      const t=big(s,o.id);
      const left=t.lon.total?Math.max(5,t.lon.total-Math.round(total(workDays(s).get(t.id)))):0;
      delete t.lon;t.minutes=Math.min(1440,left);
      if(s.dongNgay?.items[t.id])s.dongNgay.items[t.id].day=now;
      return t.title+' trở lại là một việc thường của hôm nay.';
    }
    case 'first':{
      const t=big(s,o.id),text=String(o.text??'').trim().slice(0,100);
      if(!text)throw Error('Ghi một việc nhỏ có thể làm ngay.');
      t.lon.steps=[{t:text,m:10},...(t.lon.steps??[]).filter(p=>p.t!==text)].slice(0,40);
      return 'Bắt đầu từ “'+text+'”.';
    }
    case 'calm':{const t=row(s,o.id);t.quiet=shiftDay(now,3);if(o.reset)delete t.slips;return '';}
    case 'quota':{
      if(!Array.isArray(o.quota)||o.quota.length!==2||!o.quota.every(q=>q===null||Number.isInteger(q)&&q>=0&&q<=720)||o.quota.every(q=>q===0))throw Error('Chọn số giờ dành cho việc lớn, ít nhất một ngày trong tuần.');
      if(o.quota.every(q=>q===null))delete book(s).quota;else book(s).quota=[...o.quota];
      const say=q=>q===null?'nửa phần giờ trống':q?'nhiều nhất '+spanLabel(q):'không giờ nào';
      return 'Việc lớn dùng '+say(o.quota[0])+' ngày thường, '+say(o.quota[1])+' cuối tuần.';
    }
    case 'off':{
      const to=o.to??o.day;
      if(!validDay(o.day)||!validDay(to)||o.day<now||to<o.day||daysBetween(o.day,to)>60||daysBetween(now,to)>FAR)throw Error('Chọn hôm nay hoặc một ngày sắp tới.');
      if(o.m!==null&&(!Number.isInteger(o.m)||o.m<0||o.m>720))throw Error('Số giờ của một ngày từ 0 tới 12.');
      const off={...book(s).off};
      for(const day of Object.keys(off))if(day<shiftDay(now,-60))delete off[day];
      for(let day=o.day;day<=to;day=shiftDay(day,1))if(o.m===null)delete off[day];else off[day]=o.m;
      if(Object.keys(off).length)s.khaiNguyen.off=off;else delete s.khaiNguyen.off;
      const when=dayName(o.day,d)+(to>o.day?' tới '+dayName(to,d).toLocaleLowerCase('vi'):'');
      return o.m===null?when+' trở lại như thường.':o.m?when+' chỉ dành '+spanLabel(o.m)+' cho việc lớn.':when+' không làm việc lớn.';
    }
  }
  throw Error('Thao tác không hợp lệ.');
}
// Chỉ nói "mọi hạn đều kịp" khi từng việc có hạn đều biết còn bao nhiêu và đều kịp.
export const allFit=b=>{const dated=(b?.rows??[]).filter(r=>r.task.due);return dated.length>0&&dated.every(r=>['ok','tight'].includes(r.state));};
// Nói hệ quả của một thay đổi: hạn nào vừa vỡ, hạn nào vừa giữ lại được, hôm nay còn bao nhiêu.
export function effect(before,after,d=new Date()){
  if(!after)return '';
  const bad=b=>new Set(b?.plan.late??[]),was=bad(before),is=bad(after),name=id=>after.byId.get(id).task.title;
  const broke=[...is].filter(id=>!was.has(id)),saved=[...was].filter(id=>!is.has(id)&&after.byId.has(id));
  if(broke.length)return 'Như vậy '+broke.map(name).slice(0,2).join(', ')+' không còn kịp hạn. Lối gỡ ở mục Việc lớn.';
  if(is.size)return 'Vẫn còn '+(is.size>1?is.size+' việc':name([...is][0]))+' chưa kịp hạn.';
  if(saved.length)return allFit(after)?'Mọi hạn đều kịp.':saved.map(name).slice(0,2).join(', ')+' kịp hạn trở lại.';
  const shift=after.rows.filter(r=>r.finish&&before?.byId.get(r.id)?.finish&&before.byId.get(r.id).finish!==r.finish&&r.job.limit!==null).slice(0,2)
    .map(r=>r.task.title+' dự kiến xong '+dayName(r.finish,d).toLocaleLowerCase('vi'));
  return shift.length?shift.join(', ')+', vẫn kịp hạn.':'';
}
const idsIn=ops=>[...new Set(ops.map(o=>o.id).filter(Boolean))];
export const snapshot=(s,ids)=>({kn:s.khaiNguyen??null,rows:ids.map(id=>{
  const t=s.tasks.find(x=>x.id===id);
  return t?{id,due:t.due,minutes:t.minutes,pauses:t.pauses??null,lon:t.lon??null,slips:t.slips??null,quiet:t.quiet??null,item:itemOf(s,id)}:{id,gone:true};
})});
export const bigActions=new Set(['knDo','knUndo']);
export function applyBig(original,action,d){
  const s=structuredClone(original);
  if(action.type==='knUndo'){
    const {back,expect}=action;
    if(JSON.stringify(snapshot(s,back.rows.map(r=>r.id)))!==JSON.stringify(expect))throw Error('Việc lớn đã thay đổi ở nơi khác nên không hoàn tác được. Không có gì bị đổi.');
    if(back.kn)s.khaiNguyen=structuredClone(back.kn);else delete s.khaiNguyen;
    for(const old of back.rows){
      const t=row(s,old.id);
      t.due=old.due;t.minutes=old.minutes;
      for(const k of ['lon','slips','quiet','pauses'])if(old[k])t[k]=structuredClone(old[k]);else delete t[k];
      if(old.item)(s.dongNgay??={v:1,end:1320,items:{}}).items[old.id]=structuredClone(old.item);
      else if(s.dongNgay)delete s.dongNgay.items[old.id];
    }
    return {state:s,message:'Đã trả lại như trước.'};
  }
  const ops=action.ops;
  if(!Array.isArray(ops)||!ops.length||ops.length>40)throw Error('Thao tác không hợp lệ.');
  const before=board(original,d);
  if(action.way&&!ways(original,before,d)?.list.some(o=>JSON.stringify(o.ops)===JSON.stringify(ops)))throw Error('Lịch đã thay đổi. Hãy xem lại các lối gỡ.');
  const ids=idsIn(ops),back=snapshot(original,ids),said=ops.map(o=>perform(s,o,d)).filter(Boolean);
  if(!validKhaiNguyen(s))throw Error('Thao tác không hợp lệ.');
  const plain=ops.every(o=>['calm','step','steps','first'].includes(o.op));
  const text=[said.length>2?said.length+' thay đổi đã ghi.':said.join(' '),plain?'':effect(before,board(s,d),d)].filter(Boolean).join(' ').slice(0,300);
  return {state:s,message:text,back:structuredClone(back),expect:snapshot(s,ids)};
}

export function validKhaiNguyen(s){
  const obj=o=>o!==null&&typeof o==='object'&&!Array.isArray(o),int=(v,a,b)=>Number.isInteger(v)&&v>=a&&v<=b,flag=v=>v===undefined||v===true;
  const k=s.khaiNguyen;
  if(k!==undefined&&!(obj(k)&&k.v===1&&(k.quota===undefined||Array.isArray(k.quota)&&k.quota.length===2&&k.quota.every(q=>q===null||int(q,0,720)))&&
    (k.off===undefined||obj(k.off)&&Object.entries(k.off).length<=1000&&Object.entries(k.off).every(([day,m])=>validDay(day)&&int(m,0,720)))))return false;
  return s.tasks.every(t=>{
    if(t.slips!==undefined&&!(obj(t.slips)&&int(t.slips.n,1,999)&&validDay(t.slips.last))||t.quiet!==undefined&&!validDay(t.quiet))return false;
    const x=t.lon;
    if(x===undefined)return true;
    return obj(x)&&x.v===1&&t.period==='once'&&modeOf(t)==='check'&&validDay(x.since)&&int(x.total,0,MAX_BIG)&&int(x.first,0,MAX_BIG)&&(x.high===undefined||int(x.high,1,MAX_BIG))&&
      flag(x.chip)&&flag(x.firm)&&(x.weekly===undefined||int(x.weekly,1,7))&&(x.after===undefined||safeId(x.after))&&(x.skip===undefined||validDay(x.skip))&&(x.woke===undefined||validDay(x.woke))&&
      (x.hold===undefined||obj(x.hold)&&validDay(x.hold.from)&&(x.hold.to===''||validDay(x.hold.to)))&&
      (x.log===undefined||obj(x.log)&&Object.entries(x.log).length<=2000&&Object.entries(x.log).every(([day,m])=>validDay(day)&&int(m,0,1440)))&&
      (x.steps===undefined||Array.isArray(x.steps)&&x.steps.length<=40&&x.steps.every(p=>obj(p)&&typeof p.t==='string'&&p.t.length>0&&p.t.length<=100&&int(p.m,0,MAX_BIG)&&(p.done===undefined||validDay(p.done))));
  });
}
