// Điểm Xoay: compare consequences, not just deadlines. Intervals are half-open
// local civil minutes; actual focus remains native wall-clock time.
import {snapshotPlan} from './chap-menh-plan.js';
import {checkedMilliseconds,MAX_GAP_MS} from './focus.js';
import {today,safeId,validDay,validDueTime,current,cycle} from './tasks.js';
const int=(n,a,b)=>Number.isInteger(n)&&n>=a&&n<=b;
const validText=x=>typeof x==='string'&&x.length<=240;
const sum=xs=>xs.reduce((n,x)=>n+x.end-x.start,0);
const min=d=>d.getHours()*60+d.getMinutes()+d.getSeconds()/60+d.getMilliseconds()/60000;
export const timeText=n=>n==null?'chưa rõ':String(Math.floor(Math.ceil(n-1e-8)/60)).padStart(2,'0')+':'+String(Math.ceil(n-1e-8)%60).padStart(2,'0');
export function freeIntervals(windows,bookings){
 const out=[];
 for(const w of windows){let a=w.start;for(const b of [...bookings].sort((x,y)=>x.start-y.start)){if(b.end<=a)continue;if(b.start>=w.end)break;if(b.start>a)out.push({start:a,end:Math.min(b.start,w.end)});a=Math.max(a,b.end);}if(a<w.end)out.push({start:a,end:w.end});}
 return out;
}
export function fit(free,minutes,from,split=false,deadline=1440){
 if(!(minutes>0))return null;
 const parts=[];let need=minutes;
 for(const g of free){const a=Math.max(from,g.start),b=Math.min(deadline,g.end);if(b<=a)continue;
  if(!split&&b-a+1e-8<need)continue;
  const used=Math.min(need,b-a);parts.push({start:a,end:a+used});need-=used;
  if(need<1e-8)return {start:parts[0].start,end:parts.at(-1).end,parts};
 }
 return null;
}
// Capacity is clipped to the deadline, even when there is no declared finish
// beyond it. Preserve fractional civil minutes so a shortfall is not rounded
// away or inflated to a whole minute.
export function deadlineCapacity(free,minutes,now,deadline,split){
 const usable=free.map(g=>({start:Math.max(now,g.start),end:Math.min(deadline,g.end)})).filter(g=>g.end>g.start);
 const total=sum(usable);
 const longest=usable.reduce((best,g)=>!best||g.end-g.start>best.end-best.start?g:best,null);
 const longestMinutes=longest?longest.end-longest.start:0;
 return {total,longest,longestMinutes,missing:Math.max(0,minutes-(split?total:longestMinutes))};
}
export function latestStart(free,minutes,now,deadline,split){
 const usable=free.map(g=>({start:Math.max(now,g.start),end:Math.min(deadline,g.end)})).filter(g=>g.end>g.start);
 let need=minutes;
 for(let i=usable.length-1;i>=0;i--){const g=usable[i],n=g.end-g.start;if(n+1e-8>=need)return g.end-need;if(split)need-=n;}
 return null;
}
export function decision({now,activeMinutes,targetMinutes,deadline,windows,bookings,split=false,activeDeadline=null,activeReservation=null}){
 const free=freeIntervals(windows,bookings.filter(b=>!activeReservation||b.id!==activeReservation.id||b.start!==activeReservation.start));
 const heldFree=freeIntervals(windows,bookings);
 const activeFirst=fit(free,activeMinutes,now,true);
 const baselineAfter=activeFirst?fit(heldFree,targetMinutes,activeFirst.end,split):null;
 const after=activeFirst?fit(free,targetMinutes,activeFirst.end,split):null;
 const earliest=fit(free,targetMinutes,now,split);
 const last=latestStart(free,targetMinutes,now,deadline,split);
 if(after&&after.end<=deadline+1e-8)return {status:'quiet',after,earliest,last,free,releaseLater:!!activeReservation&&(!baselineAfter||baselineAfter.end>deadline+1e-8)};
 if(last===null)return {status:'lost',after,earliest,last,free,shortfall:deadlineCapacity(free,targetMinutes,now,deadline,split)};
 const preserve=fit(free,targetMinutes,last,split,deadline);
 const firstWork=fit(free,activeMinutes,now,true,last);
 // Work continuing before the cutoff consumes only actual free minutes;
 // not minutes during booked appointments.
 const pre=sum(free.map(g=>({start:Math.max(now,g.start),end:Math.max(Math.max(now,g.start),Math.min(last,g.end))})));
 const done=Math.min(activeMinutes,pre),left=activeMinutes-done;
 const back=left>1e-8?fit(free,left,preserve.end,true):null;
 const activeDone=left<=1e-8?firstWork?.end:back?.end;
 const nowPath=fit(free,targetMinutes,now,split,deadline);
 const nowBack=nowPath?fit(free,activeMinutes,nowPath.end,true):null;
 const trade=Boolean(activeDeadline&&(!activeDone||activeDone>activeDeadline+1e-8));
 const nowTrade=Boolean(activeDeadline&&(!nowBack||nowBack.end>activeDeadline+1e-8));
 return {status:'rescue',after,earliest,last,free,preserve,done,left,planBack:back,activeDone,nowPath,nowBack,trade,nowTrade,
  canSwitch:!!nowPath&&nowPath.start<=now+1e-8};
}
export function validDiemXoay(s){
 const x=s.diemXoay;if(x===undefined)return true;
 return !!x&&typeof x==='object'&&!Array.isArray(x)&&
 (!x.sample||validDay(x.sample.day)&&int(x.sample.minute,0,1439))&&
 (!x.split||safeId(x.split))&&
 (!x.dismiss||validText(x.dismiss))&&(x.retired===undefined||x.retired===true)&&
 (!x.reminder||validText(x.reminder.signature)&&Number.isFinite(x.reminder.at)&&x.reminder.at>=0&&x.reminder.at<1440)&&
 (!x.back||safeId(x.back.id)&&safeId(x.back.target)&&validDay(x.back.day)&&int(x.back.recorded,0,7200)&&int(x.back.minutes,1,1440)&&typeof x.back.note==='string'&&x.back.note.length<=120);
}
const get=(s)=>s.diemXoay??{};
function sampleDate(s,d){
 const sample=get(s).sample;
 if(!sample||sample.day!==today(d))return d;
 const at=new Date(d);at.setHours(Math.floor(sample.minute/60),sample.minute%60,0,0);return at;
}
const signature=(t,a,b,split,p)=>{const text=JSON.stringify([t.id,a.id,a.remaining,b.id,b.deadlineMinute,b.remaining,split,a.deadlineMinute,p.windows,p.blocks,p.items.filter(i=>i.deadlineMinute!==null).map(i=>[i.id,i.remaining,i.deadlineMinute,i.blockedBy])]);let h=2166136261,k=5381;for(let i=0;i<text.length;i++){h=Math.imul(h^text.charCodeAt(i),16777619);k=Math.imul(k,33)^text.charCodeAt(i);}return (h>>>0).toString(16)+':'+(k>>>0).toString(16);};
// Forecast only whole seconds which native focusConfirm would actually record.
// The sample clock changes calendar slots, never the real focus clock.
// Mirror the plan's raw arithmetic before rounding (incl. credited minute tasks).
function pendingSeconds(s,t,d){
 const task=s.tasks.find(row=>row.id===t?.linked?.id);
 if(!task||t.phase!=='focus'||!['running','paused'].includes(t.status)||cycle(task,d)!==t.linked.cycle)return 0;
 return Math.floor(checkedMilliseconds(t,d.getTime())/1000);
}
function forecastRemaining(s,a,t,day,d){
 const pending=pendingSeconds(s,t,d);
 const override=s.chapMenh?.days[day]?.remaining.find(r=>r.id===a.id);
 if(override)return Math.ceil((override.minutes*60-Math.max(0,a.seconds+pending-override.base))/60);
 if(a.mode==='minutes')return a.target-a.progress-(t.linked.minutes?Math.floor(pending/60):0);
 return Math.ceil((a.estimate*60-a.seconds-pending)/60);
}
function planRemaining(s,id,d){
 return snapshotPlan(s,today(d),d).items.find(i=>i.id===id)?.remaining??null;
}
export function dxView(s,d=new Date()){
 const x=get(s),at=sampleDate(s,d),sample=at!==d;
 const t=s.timer,day=today(d);
 const p=snapshotPlan(s,day,at),a=p.items.find(i=>i.id===t?.linked?.id);
 const back=x.back?.day===day&&p.items.find(i=>i.id===x.back.id)?x.back:null;
 const futureHeld=a?.blocks.filter(b=>b.end>min(at))??[];
 const held=futureHeld.length===1&&futureHeld[0].start<=min(at)?futureHeld[0]:null;
 if(!a||t.phase!=='focus'||!['running','paused'].includes(t.status)||p.rest||!p.declared||futureHeld.length&&!held||a.blockedBy||!a.remaining||back)
  return {kind:'idle',sample,back,p,now:min(at),reason:!p.declared?'Khai giờ rảnh trong Quỹ giờ để xét cơ hội.':futureHeld.length?'Phiên có khung đã giữ; Điểm Xoay không tự giải phóng khung này.':''};
 const now=min(at);
 const aMinutes=forecastRemaining(s,a,t,day,d);
 if(aMinutes<=0)return {kind:'idle',sample,back,p,now,activeMinutes:0,reason:'Đã hết dự tính; cập nhật thời lượng còn lại trước.'};
 // Consider only unscheduled targets. A past reservation is not proof of completion
 // or permission to move/split it; review the booked task in Quỹ giờ instead.
 const choices=p.items.filter(b=>b.id!==a.id&&!b.blocks.length&&!b.blockedBy&&b.remaining&&b.deadlineMinute!==null)
  .map(b=>{const split=x.split===b.id;
    const r=decision({now,activeMinutes:aMinutes,targetMinutes:b.remaining,deadline:b.deadlineMinute,
      windows:p.windows,bookings:p.blocks,split,activeDeadline:a.deadlineMinute,activeReservation:held});
    const sig=signature(t,a,b,split,p);return {...r,a,b,activeMinutes:aMinutes,split,sig};})
  .sort((u,v)=>({rescue:0,lost:1,quiet:2}[u.status]-{rescue:0,lost:1,quiet:2}[v.status])||u.b.deadlineMinute-v.b.deadlineMinute);
 const bookedPast=p.items.some(b=>b.id!==a.id&&b.blocks.length&&b.blocks.every(bl=>bl.end<=now)&&b.remaining&&b.deadlineMinute!==null);
 const c=choices[0];
 if(!c)return {kind:'idle',sample,back,p,now,bookedPast,activeMinutes:aMinutes,reason:'Không có việc chưa xếp với hạn giờ và dự tính còn lại.'};
 // Do not silently claim a rescue where saving one hard-deadline task puts another at risk.
 const reminder=x.reminder?.signature===c.sig&&c.status==='rescue'&&x.reminder.at<=c.last?x.reminder:null;
 return {...c,kind:c.status,sample,back,p,now,held,bookedPast,reminder,retired:x.retired||!!x.reminder&&!reminder,others:p.items.filter(i=>i.id!==a.id&&i.id!==c.b.id&&i.deadlineMinute!==null&&!i.block).map(i=>i.title),dismissed:x.dismiss===c.sig,
  dueReminder:!!reminder&&now>=reminder.at&&now<=c.last};
}
const actionNames=['dx-config','dx-clock','dx-retire','dx-remind','dx-keep','dx-clear','dx-switch','dx-return','dx-split'];
export const dxActions=new Set(actionNames);
const cm=(s,a,d,apply,id)=>apply(s,{...a,day:today(d),stamp:snapshotPlan(s,today(d),d).stamp},d,id).state;
const clock=v=>{if(!validDueTime(v))throw Error('Giờ phải có dạng HH:MM.');return Number(v.slice(0,2))*60+Number(v.slice(3));};
const noteOf=value=>{const v=String(value??'').trim();if(v.length>120)throw Error('Chỗ dừng tối đa 120 ký tự.');return v;};
function recordFocus(s,d,client,apply,id,note){
 const t=s.timer;if(!t)return {s,recorded:0};
 if(t.phase!=='focus'||t.status==='review'||t.status==='running'&&(t.owner!==client||d.getTime()-t.at>MAX_GAP_MS||d.getTime()<t.at))throw Error('Phiên đang có thời gian chưa xác nhận hoặc ở cửa sổ khác. Hãy xem lại phiên trước.');
 s=apply(s,{type:'focusEnd',id:t.id,client},d,id).state;
 if(s.timer?.uncertain)throw Error('Có thời gian gián đoạn cần xem lại; chưa đổi việc.');
 const recorded=Math.floor(s.timer.elapsed/1000);
 s=apply(s,recorded?{type:'focusConfirm',id:t.id,extra:0,cut:0,next:note}:{type:'focusCancel',id:t.id},d,id).state;
 return {s,recorded};
}
export function applyDx(original,a,d,id,apply){
 let s=structuredClone(original),x=s.diemXoay??={},v=dxView(s,d);
 if(a.type==='dx-retire'){
  if(!x.reminder||v.reminder)return {state:original,message:''};
  delete x.reminder;x.retired=true;return {state:s,message:''};
 }
 if(a.type==='dx-clock'){
  if(!x.sample||x.sample.day!==today(d))throw Error('Chỉ chỉnh đồng hồ giả lập.');
  x.sample.minute=clock(a.clock);
  const next=dxView(s,d);if(x.reminder&&!next.reminder){delete x.reminder;x.retired=true;}
  return {state:s,message:'Đã đổi giờ tình huống mẫu, không tua đồng hồ thật.'};
 }
 if(a.type==='dx-config'){
  if(!x.sample||x.sample.day!==today(d))throw Error('Chỉ được chỉnh dữ liệu mẫu.' );
  if(x.back)throw Error('Quay lại việc đang dở trước khi đổi tình huống mẫu.');
  const minute=clock(a.clock),end=clock(a.end),from=clock(a.meetStart),to=clock(a.meetEnd),due=clock(a.due),
   active=Number(a.active),target=Number(a.target);
  if(!int(active,1,240)||!int(target,1,240)||!(minute<end&&from<to&&to<=end&&due<=end))
   throw Error('Nhập thời lượng 1–240 phút; giờ kết thúc sau giờ bắt đầu, hẹn/hạn trong quỹ giờ.');
  const day=today(d),at=new Date(d);at.setHours(0,0,0,0);
  const tasks=['dx-letter','dx-dossier','dx-meeting'].map(id=>s.tasks.find(t=>t.id===id));
  if(tasks.some(t=>!t||current(s,t,d)))throw Error('Tình huống mẫu đã đổi; không sửa việc hoàn thành.');
  // Sample estimates represent the edited minutes left; existing recorded focus is retained.
  const p=snapshotPlan(s,day,at),row=s.chapMenh.days[day];
  if(row.blocks.some(b=>b.id!=='dx-meeting'))throw Error('Mẫu đã có khung ngoài cuộc hẹn; hãy chỉnh ở Quỹ giờ.');
  for(const b of row.blocks)s=cm(s,{type:'cm-unblock',id:b.id,start:b.start},at,apply,id);
  s=cm(s,{type:'cm-windows',windows:[{start:0,end}]},at,apply,id);
  for(const [task,minutes,dueTime] of [[tasks[0],active,''],[tasks[1],target,a.due],[tasks[2],to-from,a.meetEnd]]){
   const old=snapshotPlan(s,day,at).items.find(i=>i.id===task.id);
   // The edited value means minutes left now, not before the active session.
   // The existing native timer stays intact: add its already elapsed whole minutes
   // to the plan override, then forecast its elapsed seconds exactly once.
   const pending=task.id===s.timer?.linked?.id?Math.floor(pendingSeconds(s,s.timer,d)/60):0;
   const planned=minutes+pending;
   const newMinutes=planned+Math.ceil((old?.seconds??0)/60);
   s=apply(s,{type:'edit',id:task.id,data:{...task,minutes:newMinutes,due:dueTime?day:'',dueTime}},at,id).state;
   s=cm(s,{type:'cm-remaining',id:task.id,minutes:planned},at,apply,id);
  }
  s=cm(s,{type:'cm-block',id:'dx-meeting',start:from,end:to},at,apply,id);
  x=s.diemXoay;x.sample={day,minute};x.split=a.split==='yes'?'dx-dossier':undefined;if(x.reminder)x.retired=true;delete x.reminder;delete x.dismiss;
  return {state:s,message:'Đã đổi dữ liệu mẫu; giờ tập trung thật không bị thay đổi.'};
 }
 if(a.type==='dx-clear'){delete x.reminder;delete x.dismiss;delete x.retired;return {state:s,message:'Đã hủy lời nhắc Điểm Xoay.'};}
 if(a.type==='dx-split'){
  if(!v.b||v.b.id!==a.id)throw Error('Việc đã đổi. Mở lại Điểm Xoay.');
  if(x.split===a.id)delete x.split;else x.split=a.id;
  if(x.reminder)x.retired=true;delete x.reminder;delete x.dismiss;return {state:s,message:'Đã cập nhật khả năng chia việc. Chưa đổi lịch.'};
 }
 if(a.type==='dx-return'){
  if(!v.back||v.back.id!==a.id||s.timer&&s.timer.linked?.id!==v.back.target)throw Error('Chỗ dừng đã đổi; chưa mở lại việc.');
  if(!v.sample&&v.p.blocks.some(b=>b.start<=v.now&&b.end>v.now&&b.id!==v.back.id))throw Error('Hiện có khung đã giữ cho việc khác. Chưa mở lại việc trước.');
  const back=v.back,returned=s.tasks.find(t=>t.id===back.id);
  if(!returned||current(s,returned,d))throw Error('Việc trước đã hoàn thành hoặc không còn.');
  const result=recordFocus(s,d,a.client,apply,id,noteOf(a.note));s=result.s;
  // Actual saved plan is authoritative, even if the estimate was edited
  // while this work was interrupted. Never subtract the previous session twice.
  const remaining=planRemaining(s,back.id,d);
  if(!remaining)throw Error('Việc trước không còn dự tính dương. Hãy cập nhật thời lượng còn lại trong Quỹ giờ trước khi quay lại.');
  s=apply(s,{type:'focusStart',task:back.id,mode:'continuous',minutes:Math.min(120,remaining),client:a.client},d,id).state;
  delete s.diemXoay.back;return {state:s,message:'Đã ghi thời gian việc hiện tại và trở lại việc trước; tiến trình không thay đổi ngoài phiên đã ghi.'};
 }
 if(!['rescue','lost'].includes(v.kind)||a.signature!==v.sig)throw Error('Tình thế đã đổi. Xem lại Điểm Xoay trước khi chọn.');
 if(a.type==='dx-keep'){x.dismiss=v.sig;delete x.reminder;delete x.retired;return {state:s,message:'Giữ nguyên việc. Không đổi lịch hay tự nhắc.'};}
 if(a.type==='dx-remind'){
  if(v.kind!=='rescue'||v.last-v.now<=5)throw Error('Cửa cơ còn không quá 5 phút. Lời nhắc đã không còn tạo thêm giá trị; chọn ngay hoặc giữ nguyên.');
  // Five minutes before the last start, or now if the window is shorter.
  x.reminder={signature:v.sig,at:Math.max(v.now,v.last-5)};delete x.dismiss;delete x.retired;
  return {state:s,message:'Đã bật lời nhắc trong ứng dụng; không tự chuyển việc.'};
 }
 if(a.type==='dx-switch'){
  if(!v.canSwitch)throw Error('Không thể bắt đầu ngay trong khoảng đã khai. Chưa đổi việc.');
  if(v.nowTrade&&!a.trade)throw Error('Việc đang làm cũng có hạn bị ảnh hưởng. Hãy xác nhận đánh đổi.');
  const note=noteOf(a.note),prior=s.timer.linked.id;
  if(v.held){
   if(!a.release)throw Error('Cần xác nhận quyền trả phần khung còn lại của việc đang làm.');
   s=cm(s,{type:'cm-release-focus-tail',id:prior,start:v.held.start,end:v.held.end,consent:true},d,apply,id);
  }
  const result=recordFocus(s,d,a.client,apply,id,note);s=result.s;
  const remaining=planRemaining(s,prior,d);
  if(!remaining)throw Error('Việc trước không còn dự tính dương. Hãy cập nhật thời lượng còn lại trong Quỹ giờ trước khi chuyển.');
  s=apply(s,{type:'focusStart',task:v.b.id,mode:'continuous',minutes:Math.min(120,v.b.remaining),client:a.client},d,id).state;
  x=s.diemXoay??={};delete x.reminder;delete x.dismiss;delete x.retired;
  x.back={id:prior,target:v.b.id,day:today(d),recorded:result.recorded,minutes:remaining,note};
  return {state:s,message:'Đã ghi '+result.recorded+' giây cho việc trước và bắt đầu '+v.b.title+'. Không tự đánh dấu xong.'};
 }
 throw Error('Thao tác Điểm Xoay không hợp lệ.');
}
