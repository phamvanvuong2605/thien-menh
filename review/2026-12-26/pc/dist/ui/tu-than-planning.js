import {banHomNay} from './ban-hom-nay.js';
import {deskMarkup} from './today-work-desk.js';
import {currentTransferRoute,transferStrip,transferRow} from './van-dao-transfer.js';
import {flowView} from '../game/van-dao-flow.js';
import {hasForward} from './van-dao-flow-forward.js';
import {moveAid,mountMoveAid} from './van-dao-move-aid.js';
import {tcLink} from './thien-co.js';
import {chapMenhInsight} from './chap-menh-insight.js';
import {snapshotPlan} from '../game/chap-menh-plan.js';
import {fields,periods,priorities} from '../game/content.js';
import {available,countsToday,current,dayDate,entryOf,key,modeOf,paused,progressOf,recurring,shiftDay,today,validDay} from '../game/tasks.js';
import {history} from '../game/journey-stats.js';
import {captureTask,estimate,matches,sevenDays,todayPlan} from '../game/tu-than-planning.js';
import {completionReceipt} from './vd-completion.js';
import {echoDueCount} from '../game/tu-than-echo.js';
import {fieldSkills} from '../game/tu-than-cultivation.js';
import {taskPeriodFocus} from '../game/tu-than-time.js';
import {bar,button,esc} from './markup.js';
import {displayNumber,formatDate,isPlan,units} from './journey-plans.js';

const idAttr=t=>'data-id="'+esc(t.id)+'"';
const short=day=>formatDate(day).slice(0,5);
const opts=(arr,val)=>arr.map(v=>'<option'+(v===val?' selected':'')+'>'+esc(v)+'</option>').join('');
const empty=copy=>'<p class="tt-blank">'+copy+'</p>';
const fieldOf=(s,t)=>s.groups.find(g=>g.id===t.group)?.name??t.field;
const stamped=(t,value)=>displayNumber(t,value)+' '+esc(units(t));
const meter=(s,t,d)=>displayNumber(t,progressOf(s,t,d))+' / '+stamped(t,t.target);
const duration=n=>n>=60?Math.floor(n/60)+' giờ'+(n%60?' '+n%60+' phút':''):n+' phút';
// The daily list and deadline/roll-up lists have different meanings.
// Only rows admitted as work entries count toward this labeled estimate.
export function agendaScope(s,plan,day){
 const at=dayDate(day),work=[],dueMarkers=[];
 let minutes=0,unknown=0;
 for(const t of plan.open){
   if(!countsToday(t)){dueMarkers.push(t);continue;}
   work.push(t);const n=estimate(s,t,at);
   if(n>0)minutes+=n;else if(modeOf(t)!=='minutes')++unknown;
 }
 return {work,dueMarkers,minutes,unknown};
}
const workCaption=(p,otherDeadlines=0)=>[
 p.work.length+' việc trong danh sách ngày',p.minutes?'ước tính theo Sổ '+duration(p.minutes):'',
 p.unknown?p.unknown+' chưa ước tính':'',
 p.dueMarkers.length+otherDeadlines?(p.dueMarkers.length+otherDeadlines)+' mốc/hạn ở phần riêng':''
].filter(Boolean).join(' · ');
const estimateScopeNote='<p class="detail">Chỉ cộng việc trong danh sách ngày có ước tính. Mốc và hạn ở phần riêng không cộng vào số này. Đây không phải thời gian rảnh.</p>';
const markerTitle='Mốc và việc hiện theo hạn';
const stamp=day=>['CN','T2','T3','T4','T5','T6','T7'][dayDate(day).getDay()];
const due=(t,day,d)=>!t.due?'':[
  t.due<day?'Đã qua hạn '+formatDate(t.due):t.due!==day?'Hạn '+formatDate(t.due):
    d&&t.dueTime&&clockLabel(clockMinute(d))>=t.dueTime?'Đã qua hạn hôm nay':'Hạn hôm nay',
  t.dueTime
].filter(Boolean).join(' · ');
const dateButton=(day,label)=>button(label,'tt-date','data-day="'+esc(day)+'"');
const projectButton=()=>button('Tạo dự án','tt-project','class="tt-soft"');
export function echoLink(s,d,onlyDue=false){
  const n=echoDueCount(s,d);
  return n||!onlyDue?button((n?n+' lời đến hẹn':'Lời gửi mai sau'),'tt-echo-open','class="tt-soft"'):'';
}
// An immediate, local handoff lets the user type the next line while storage
// is still busy. Only successful transactions become tasks.
const captureQueue=planning=>planning.ttQueue??={jobs:[],failed:[],seq:0};
export const captureBusy=planning=>!!planning.ttQueue?.running;
export function resetCapture(planning){clearRowHints();delete planning.ttQueue;delete planning.ttDraft;}
function captureStatus(planning){
  const q=planning.ttQueue;
  if(!q)return '';
  const n=q.jobs.length+Number(!!q.saving);
  return (n?'<small role="status">Đang ghi '+n+' việc…</small>':q.date?'<small role="status">Đã xếp ngày '+formatDate(q.date)+'.</small>':q.inbox?'<small role="status">Đã ghi vào Chưa xếp ngày.</small>':'')+
    (q.failed.length?'<div class="tt-unsaved"><strong>'+q.failed.length+' việc chưa lưu · còn bản nháp</strong>'+
      q.failed.map(({data,id})=>'<div><span>'+esc(data.title)+'</span>'+
        button('Khôi phục vào ô ghi','tt-capture-recover','data-id="'+id+'"')+'</div>').join('')+'</div>':'');
}
function updateCaptureStatus(planning){
  for(const notice of document.querySelectorAll('[data-tt-capture-status]'))notice.innerHTML=captureStatus(planning);
}
export function holdCaptureFocus(active){
  const form=active?.closest?.('[data-form="tt-capture"]');
  if(!form||!active.name)return ()=>{};
  const context=form.closest('#village-panel,#main'),day=form.dataset.day,name=active.name,start=active.selectionStart,end=active.selectionEnd,direction=active.selectionDirection;
  return container=>{
    if(!container||container!==context)return;
    const next=container.querySelector('[data-form="tt-capture"]');
    if(!next||next.dataset.day!==day)return;
    const input=next.elements.namedItem(name);
    input?.focus({preventScroll:true});
    if(typeof start==='number'&&typeof end==='number')input?.setSelectionRange?.(start,end,direction||'none');
  };
}
const allowsQuickHour=(period,deadline)=>(period??'once')==='once'&&validDay(deadline);
function syncQuickHour(form){
  const field=form.elements.namedItem('dueTime'),allowed=allowsQuickHour(form.elements.period.value,form.elements.due.value);
  if(!field)return;
  field.disabled=!allowed;
  field.closest('label').hidden=!allowed;
  if(!allowed)field.value='';
}
const rememberCapture=(form,planning)=>planning.ttDraft={...Object.fromEntries(new FormData(form)),day:form.dataset.day,open:form.querySelector('details').open};
function recoverCapture(form,planning,id){
  const queue=planning.ttQueue,job=queue?.failed.find(x=>String(x.id)===id);
  if(!job||!form)return;
  if(form.elements.title.value.trim()){
    form.querySelector('[data-tt-error]').textContent='Ghi hoặc xóa dòng đang nhập trước khi khôi phục bản nháp khác.';
    form.elements.title.focus({preventScroll:true});
    return;
  }
  for(const [name,value] of Object.entries(job.data)){
    const input=form.elements.namedItem(name);
    if(input)input.value=name==='start'&&value<today()?today():value;
  }
  syncQuickHour(form);
  form.querySelector('details').open=true;
  form.querySelector('[data-tt-error]').textContent=job.data.unplanned?'Đã khôi phục. Chọn Ghi để xếp sau nếu vẫn chưa muốn đặt ngày.':'Đã khôi phục bản nháp. Kiểm tra thông tin rồi bấm Ghi.';
  rememberCapture(form,planning);
  queue.failed=queue.failed.filter(x=>x!==job);
  updateCaptureStatus(planning);
  form.elements.title.focus({preventScroll:true});
}
function enqueueCapture(form,planning,data,dispatch){
  const q=captureQueue(planning);
  if(q.jobs.length+Number(!!q.saving)+q.failed.length>=64){
    form.querySelector('[data-tt-error]').textContent='Có nhiều việc đang chờ. Hãy chờ lưu xong hoặc khôi phục nháp trước.';
    return;
  }
  q.jobs.push({id:++q.seq,data});
  delete planning.ttDraft;
  // form.reset() would restore any draft written into the last DOM render.
  for(const [name,value] of Object.entries({...captureTask('',{start:form.dataset.day}),minutes:'',dueTime:''})){
    const input=form.elements.namedItem(name);
    if(input)input.value=value;
  }
  syncQuickHour(form);
  form.querySelector('details').open=false;
  form.querySelector('summary').textContent='Một lần · Lịch, ưu tiên, thời lượng';
  form.querySelector('[data-tt-error]').textContent='';
  form.elements.title.focus({preventScroll:true});
  if(!q.running){
    q.running=(async()=>{
      while(planning.ttQueue===q&&q.jobs.length){
        const job=q.jobs.shift();
        q.saving=true;
        updateCaptureStatus(planning);
        let saved=false;
        try {saved=await dispatch({type:'add',data:job.data});} catch {}
        if(planning.ttQueue!==q)break;
        q.saving=false;
        q.date=saved&&job.data.start>today()?job.data.start:'';
        q.inbox=Boolean(saved&&job.data.unplanned);
        if(!saved)q.failed.push(job);
      }
    })().finally(()=>{
      q.running=null;
      if(planning.ttQueue===q)updateCaptureStatus(planning);
    });
  }else updateCaptureStatus(planning);
  return q.running;
}
export function capture(day,planning,d){
  const saved=planning.ttDraft;
  const previous=day===today(d)&&saved?.day<day&&saved.title?.trim();
  const draft=previous?{...saved,open:true,start:saved.start>day?saved.start:day}:saved?.day===day?saved:{};
  const when=today(d)===day?'hôm nay':short(day),hour=allowsQuickHour(draft.period,draft.due);
  return '<form class="tt-capture" data-form="tt-capture" data-day="'+esc(day)+'">'+
    (previous?'<small role="status">Nháp từ '+formatDate(saved.day)+'. Đã sang ngày mới, hãy kiểm tra lịch trước khi ghi.</small>':'')+
    '<div><input name="title" required maxlength="100" autocomplete="off" aria-label="Ghi nhanh một việc" placeholder="Việc '+when+'…" value="'+esc(draft.title)+'">'+
    '<button class="primary" type="submit">Ghi</button></div>'+
    '<button class="quiet tt-inbox-add" name="tt-intent" value="later" type="submit">Ghi để xếp sau</button>'+
    '<details'+(draft.open?' open':'')+'><summary>'+(draft.period==='daily'?'Hằng ngày':'Một lần')+' · Lịch, ưu tiên, thời lượng</summary>'+
    '<div class="tt-fields"><label>Ngày làm<input name="start" type="date" required min="'+today(d)+'" value="'+esc(draft.start||day)+'"></label>'+
    '<label>Hạn chót<input name="due" type="date" value="'+esc(draft.due)+'"></label>'+
    '<label'+(hour?'':' hidden')+'>Giờ hạn chót (tùy chọn)<input name="dueTime" type="time" step="60" value="'+esc(hour?draft.dueTime:'')+'"'+(hour?'':' disabled')+'></label>'+
    '<label>Ưu tiên<select name="priority">'+opts(priorities,draft.priority??'Vừa')+'</select></label>'+
    '<label>Dự kiến (phút)<input name="minutes" min="1" max="1440" type="number" value="'+esc(draft.minutes)+'" inputmode="numeric"></label>'+
    '<label>Nhóm<select name="field">'+opts(Object.keys(fields),draft.field||'Công việc')+'</select></label>'+
    '<label>Nhịp<select name="period"><option value="once">Một lần</option><option value="daily"'+(draft.period==='daily'?' selected':'')+'>Hằng ngày</option></select></label></div>'+
    '<small>Giờ hạn theo giờ địa phương. Tên việc không tự đặt hạn. Lịch theo thứ và việc nhiều bước có trong “Thêm mục tiêu”.</small></details>'+
    '<span role="alert" data-tt-error></span><div data-tt-capture-status>'+captureStatus(planning)+'</div></form>';
}

function purpose(s,t,d){
  const parent=s.tasks.find(g=>g.id===t.goal);
  if(!parent)return '';
  const done=current(s,t,d), amount=t.flow==='actual'?'Theo tiến độ':'Góp '+stamped(parent,t.contribution);
  const destination=button(esc(parent.title)+' · '+meter(s,parent,d),'task-plan',idAttr(parent)+' class="tt-dest"');
  return '<div class="tt-purpose">'+(!done?amount+' → ':'')+destination+
    (!done&&!available(parent,d,s)?'<small>Đích chưa mở hôm nay, không tự ghi phần góp.</small>':'')+'</div>';
}
function nextButton(t){return button('+ Bước tiếp','tt-next',idAttr(t)+' class="tt-soft"');}

// Placement is a view hint, never a second source of completion or reward.
// Retain the slot during a run of checks; a new view/reload groups it as usual.
const slots=new Map();
let lastPoint;
function clearRowHints(){slots.clear();lastPoint=null;}
function protectRows(event){
  const el=event.target.closest?.('[data-action]'), action=el?.dataset.action;
  if(['journey-tab','tt-date','nav','close'].includes(action)||action==='cm-ui'&&el.classList.contains('tt-quy-gio'))clearRowHints();
  const item=el?.closest('.tt-row,.tt-mark');
  if(!item||!['complete','undo','step'].includes(action))return;
  const point=event.detail>0||event.pointerType;
  // A fresh row can move under a fingertip after a redraw, including one
  // initiated in another tab. Keyboard/assistive activation has no point.
  if(point&&lastPoint&&event.timeStamp-lastPoint.at<420&&
     Math.hypot(event.clientX-lastPoint.x,event.clientY-lastPoint.y)<20){
    event.preventDefault();
    event.stopPropagation();
    let hint=item.querySelector('[data-tt-repeat]');
    if(!hint){
      hint=document.createElement('small');
      hint.setAttribute('role','status');
      hint.dataset.ttRepeat='';
      item.append(hint);
    }
    hint.textContent='Vừa chạm hai lần cùng chỗ. Chạm lại nếu muốn đổi.';
    return;
  }
  lastPoint=point&&{at:event.timeStamp,x:event.clientX,y:event.clientY};
  if(action==='undo'){slots.delete(el.dataset.id);return;}
  if(!item.dataset.ttBand)return;
  const band=item.dataset.ttBand;
  const index=[...item.parentElement.children].filter(node=>node.dataset.ttBand===band).indexOf(item);
  slots.set(el.dataset.id,{band,index,day:item.dataset.ttDay,height:Math.round(item.getBoundingClientRect().height)});
}
globalThis.document?.addEventListener?.('click',protectRows,true);
function visibleGroups(scope,plan,day){
  const work=scope.work.slice(),dueMarkers=scope.dueMarkers.slice(),done=[];
  for(const t of plan.done){
    const slot=slots.get(t.id);
    if(!slot||slot.day!==day)done.push(t);
  }
  const finished=new Map(plan.done.map(t=>[t.id,t]));
  for(const [id,slot] of [...slots].sort((a,b)=>a[1].index-b[1].index)){
    const t=finished.get(id);
    if(t&&slot.day===day)(slot.band==='work'?work:dueMarkers).splice(slot.index,0,t);
  }
  return {work,dueMarkers,done};
}

const clockMinute=d=>d.getHours()*60+d.getMinutes();
const clockLabel=n=>n===1440?'24:00':String(Math.floor(n/60)).padStart(2,'0')+':'+String(n%60).padStart(2,'0');
const slotRange=b=>clockLabel(b.start)+'–'+clockLabel(b.end);
const timeStatus=(minute,start,end)=>minute>=end?'expired':minute>=start?'now':'upcoming';
const timeLabels={done:'Đã xong',stale:'Việc không còn trong lịch ngày',expired:'Khung đã qua',now:'Trong khung giờ',upcoming:'Chưa đến giờ'};

function heldSlots(s,day,d){
  if(!s.chapMenh?.days[day]?.blocks.length)return [];
  const p=snapshotPlan(s,day,d),active=new Set(p.items.map(t=>t.id)),givingBack=new Set(p.yielding.map(b=>b.start));
  const tasks=new Map(s.tasks.map(t=>[t.id,t]));
  return p.blocks.map(b=>{
    const task=tasks.get(b.id),status=task&&current(s,task,d)?'done':active.has(b.id)?'open':'stale';
    return {...b,title:task?.title??'Việc đã xóa',status,givingBack:givingBack.has(b.start)};
  });
}
function slotBadge(b,d){
  const status=b.status==='open'?timeStatus(clockMinute(d),b.start,b.end):b.status;
  const clock=b.status==='open'?' data-tt-slot-clock data-day="'+today(d)+'" data-start="'+b.start+'" data-end="'+b.end+'"':'';
  return '<small data-tt-slot-status="'+status+'"'+clock+'>'+timeLabels[status]+'</small>';
}
function updateSlotClock(){
  if(document.hidden)return;
  const clock=document.querySelectorAll('[data-tt-slot-clock]');
  if(!clock.length)return;
  const d=new Date(),day=today(d),minute=clockMinute(d);
  for(const el of clock){
    const next=el.dataset.day!==day?'expired':timeStatus(minute,Number(el.dataset.start),Number(el.dataset.end));
    if(el.dataset.ttSlotStatus!==next){el.dataset.ttSlotStatus=next;el.textContent=timeLabels[next];}
  }
}
// A clock label can change while the Sổ stays open. Do not redraw rows,
// touch the save, or change the currently focused element on these ticks.
globalThis.window?.setInterval?.(updateSlotClock,5000);
globalThis.document?.addEventListener?.('visibilitychange',updateSlotClock);
function heldStrip(blocks,d){
  if(!blocks.length)return '';
  const line=b=>'<li data-tt-held-id="'+esc(b.id)+'"><div><b>'+slotRange(b)+'</b> '+slotBadge(b,d)+'</div>'+
    '<div class="tt-held-task"><span>'+esc(b.title)+'</span>'+
    (b.status==='open'?button('Xem việc','tt-slot-task','data-id="'+esc(b.id)+'" aria-label="Xem việc '+esc(b.title)+'"'):'')+
    '</div></li>';
  return '<details class="tt-held" aria-label="Khung giờ đã giữ hôm nay"><summary>Đã giữ giờ hôm nay · '+blocks.length+'</summary>'+
    '<ul>'+blocks.slice(0,2).map(line).join('')+'</ul>'+
    (blocks.length>2?'<details><summary>'+ (blocks.length-2)+' khung khác</summary><ul>'+blocks.slice(2).map(line).join('')+'</ul></details>':'')+
    '</details>';
}

function row(s,t,d,live=null,practice=false,band='',bookings=[]){
  const day=today(d),id=idAttr(t),grant=current(s,t,d),mode=modeOf(t),on=available(t,d,s)&&!grant;
  const stats=taskPeriodFocus(s,t,d),flow=flowView(s,t.id);
  const estimateMin=estimate(s,t,d),minutes=estimateMin?duration(estimateMin):'';
  const when=grant?'Xong '+formatDate(grant.day):recurring(t)&&t.skips?.includes(day)?(paused(t)?'Đang dừng · Đã bỏ qua hôm nay':'Đã bỏ qua hôm nay'):paused(t)?'Đang dừng':t.start>day?'Từ '+formatDate(t.start):!on?'Ngoài lịch':t.period==='once'&&t.start&&t.start<day?'Từ '+formatDate(t.start):'';
  const value=progressOf(s,t,d),checked=entryOf(t,d).steps;
  const meta=[when,!grant&&due(t,day,d),!grant&&t.priority==='Cao'?'Ưu tiên cao':'',fieldOf(s,t),t.period==='once'?'':periods[t.period],
    !grant&&minutes?'Dự kiến '+minutes:'',stats.seconds?(recurring(t)?'Kỳ này ':'Đã làm ')+(stats.seconds<60?stats.seconds+' giây':duration(Math.floor(stats.seconds/60))):'' ].filter(Boolean).map(esc);
  const undoable=grant&&(!isPlan(t)||grant.previousProgress!==undefined);
  const primary=undoable?button('Hoàn tác','undo',id):on&&mode!=='steps'?
    mode==='check'?button('Hoàn thành','complete',id+' class="tt-finish"'):button('Ghi tiến độ','advance',id+' class="tt-finish"'):'';
  const detail=mode==='steps'&&!grant?'<ul class="quest-steps">'+t.steps.map((step,i)=>
    '<li>'+button((checked.includes(i)?'✓ ':'○ ')+esc(step),'step',id+' data-i="'+i+'" aria-pressed="'+checked.includes(i)+'"'+(on?'':' disabled'))+'</li>').join('')+'</ul>':'';
  const slot=band&&grant&&slots.get(t.id);
  const placement=band?' data-tt-band="'+band+'" data-tt-day="'+day+'"':'';
  const height=slot?' style="min-height:'+slot.height+'px"':'';
  const bookingMark=bookings.length?'<p class="tt-booked">Giờ đã giữ: '+
    bookings.map(b=>'<b>'+slotRange(b)+'</b>').join(' · ')+'</p>'+
    (grant?bookings.filter(b=>b.givingBack).map(b=>button('Trả giờ dư','cm-ui','data-cm="yield-tail" '+id+
      ' data-day="'+day+'" data-start="'+b.start+'" aria-label="Trả giờ dư của '+esc(t.title)+' '+slotRange(b)+'"')).join(''):''):'';
  return '<article'+placement+height+(bookings.length?' tabindex="-1"':'')+' class="tt-row'+(grant?' tt-done task-done':'')+'" data-task-row="'+esc(t.id)+'" data-high="'+(t.priority==='Cao'||!!t.due&&t.due<=day)+'">'+
    '<div class="tt-line"><h3>'+esc(t.title)+'</h3>'+primary+'</div>'+
    '<p class="tt-sub">'+meta.join(' · ')+'</p>'+bookingMark+
    (mode==='check'?'':'<div class="tt-meter">'+bar(value,t.target,'Tiến độ '+esc(t.title))+'<span>'+meter(s,t,d)+'</span></div>')+
    detail+purpose(s,t,d)+
    (flow?'<div class="tt-purpose tt-flow" data-flow-ready="'+flow.done+'"><span>'+(flow.done?'Đã ghi xong việc trước: ':'Việc trước chưa ghi xong: ')+'</span><b>'+esc(flow.title)+'</b><span class="tt-flow-actions">'+button('Xem','vd-flow-detail',id+' class="tt-dest" aria-label="Xem việc trước"')+button('Sửa','vd-flow-open',id+' class="tt-dest" aria-label="Sửa thứ tự việc"')+'</span></div>':'')+
    (t.reason?'<p class="tt-why">'+esc(t.reason)+'</p>':'')+
    (t.creditSteps?'<p class="tt-sub">Ghi tổng chỉ theo dõi. Thưởng theo từng bước.</p>':'')+
    (!grant&&stats.next?'<p class="tt-why tt-resume-note"><b>Lần tới: </b>'+esc(stats.next)+'</p>':'')+
    '<div class="tt-rails">'+transferRow(s,t,live)+(practice?button('Tìm một cách thử','tc-task-practice',id+' class="tt-soft"'):'')+(on?button('Bế quan','focus-for',id)+button(stats.next?'Sửa lời nhắc':'Ghi lời nhắc','vd-cue-open',id+' class="tt-soft"'):'')+
    (!grant&&t.period==='once'&&!paused(t)?(t.due&&t.due<day?button('Sửa hạn','edit',id):button('Hẹn lại','tt-move',id)):'')+
    (isPlan(t)?button('Chi tiết','task-plan',id):'')+
    '<details class="tt-more"><summary aria-label="Thao tác với '+esc(t.title)+'">Thao tác</summary><div>'+
    (t.description||t.notes?'<p>'+esc([t.description,t.notes].filter(Boolean).join('\n'))+'</p>':'')+
    (!practice&&new URLSearchParams(globalThis.location?.search||'').has('tcTaskPracticeResearch')?button('Tìm một cách thử','tc-task-practice',id):'')+(on?button(!fieldSkills(s).back?(new URLSearchParams(globalThis.location?.search||'').has('tcOrientationResearch')?'Hành công · Tìm chỗ tĩnh tu (tùy chọn)':'Học cách tìm chỗ tĩnh tu'):s.retreat?.task===t.id?'Về chỗ tĩnh tu':'Chọn chỗ tĩnh tu','retreat-open',id):'')+button('Sửa','edit',id)+button('Sao chép','copy',id)+
    (on&&t.period==='once'&&t.created===day&&t.start&&!t.unplanned?button('Hẹn xem lại sau 7 ngày','qm-review-enroll-open',id):'')+
    (t.period==='once'&&(flow||s.tasks.some(x=>x.period==='once'&&x.id!==t.id))?button(flow?'Sửa thứ tự việc':'Chọn việc cần làm trước','vd-flow-open',id):'')+
    (t.period==='once'&&hasForward(s,t.id)?button('Xem việc nối tiếp','vd-flow-forward',id):'')+
    (!grant?button(paused(t)?'Tiếp tục':'Tạm dừng','pause',id):'')+
    (recurring(t)&&!grant&&(on||t.skips?.includes(day))?button(t.skips?.includes(day)?'Khôi phục hôm nay':'Bỏ qua hôm nay','skip',id):'')+
    (!grant&&mode!=='steps'&&mode!=='check'&&entryOf(t,d).value>0?button('Giảm tiến độ','decrease',id):'')+
    button('Xóa','delete',id+' class="quiet"')+'</div></details></div></article>';
}
function rows(s,list,d,live=null,practice=false,band='',bookings=null){
  return list.map(t=>row(s,t,d,live,practice,band,bookings?.get(t.id))).join('');
}
export function projectRibbon(s,t,d){
  if(t.period!=='long')return '';
  const linked=s.tasks.filter(a=>a.goal===t.id&&!current(s,a,d)&&!paused(a));
  return '<div class="tt-path">'+(t.reason?'<p class="tt-why">'+esc(t.reason)+'</p>':'')+
    (linked.length?'<p>Bước đang mở: '+linked.map(a=>button(esc(a.title),'edit',idAttr(a))).join(' ')+'</p>':'')+
    (available(t,d,s)&&!current(s,t,d)&&!['check','steps'].includes(modeOf(t))?nextButton(t):'')+'</div>';
}

function inboxRow(t){
  const id=idAttr(t);
  return '<article class="tt-row tt-inbox-row" data-task-row="'+esc(t.id)+'"><div class="tt-line"><h3>'+esc(t.title)+'</h3>'+
    button('Xếp ngày','tt-move',id+' aria-label="Xếp ngày cho '+esc(t.title)+'"')+'</div>'+
    '<p class="tt-sub">Chưa xếp ngày'+(t.minutes?' · Dự kiến '+duration(t.minutes):'')+'</p><div class="tt-rails">'+
    button('Sửa','tt-inbox-edit',id)+button('Xóa','delete',id+' class="quiet"')+'</div></article>';
}
function inboxSection(s){
  const list=s.tasks.filter(t=>t.unplanned);
  if(!list.length)return '';
  return '<details class="tt-inbox"'+(list.length<=5?' open':'')+'><summary>Chưa xếp ngày · '+list.length+'</summary>'+
    '<p class="detail">Những việc này chưa tính vào Quỹ giờ hoặc việc trễ.</p>'+
    list.slice(-20).reverse().map(inboxRow).join('')+
    (list.length>20?button('Tìm tất cả việc chưa xếp','tt-inbox-find'):'')+'</details>';
}
export function todayPage(s,d,planning){
  const p=todayPlan(s,d),day=today(d),scope=agendaScope(s,p,day),live=currentTransferRoute(s,planning.tcTransfer),practice=!!(planning.tcPracticeEntry&&new URLSearchParams(globalThis.location?.search||'').has('tcTaskPracticeResearch'));
  const shown=visibleGroups(scope,p,day),blocks=heldSlots(s,day,d),bookings=new Map();
  for(const b of blocks){
    const list=bookings.get(b.id);
    if(list)list.push(b);
    else bookings.set(b.id,[b]);
  }
  const insight='<details class="tt-analysis"><summary>Thiên Cơ · Phân tích kế hoạch</summary>'+
    chapMenhInsight(s,day,d,{compact:true})+'</details>';
  const waiting=s.tasks.filter(t=>!current(s,t,d)&&t.period==='long'&&available(t,d,s));
  const children=parent=>s.tasks.filter(child=>child.goal===parent.id&&!current(s,child,d)&&!paused(child));
  const later=s.tasks.filter(t=>!current(s,t,d)&&t.period==='once'&&t.start>day&&!paused(t)).sort((a,b)=>a.start.localeCompare(b.start));
  const pausedCount=s.tasks.filter(t=>paused(t)).length;
  const skipped=s.tasks.filter(t=>recurring(t)&&t.skips?.includes(day)&&!current(s,t,d));
  const skippedToday=skipped.length?'<details class="tt-checked tt-skipped"><summary>Đã bỏ qua hôm nay · '+skipped.length+'</summary>'+
    '<p class="detail">'+(p.rest?'Ngày nghỉ đang giữ lịch lặp. Có thể khôi phục sau khi bỏ ngày nghỉ.':'Không cần làm bù. Chỉ khôi phục khi bạn muốn.')+'</p>'+
    skipped.map(t=>'<div class="tt-skipped-row"><span>'+esc(t.title)+'</span>'+button('Khôi phục hôm nay','skip',idAttr(t)+(p.rest?' disabled':'')+' aria-label="Khôi phục hôm nay: '+esc(t.title)+'"')+'</div>').join('')+'</details>':'';
  return banHomNay(s,d)+'<div class="tt-board"><div class="tt-queue">'+capture(day,planning,d)+deskMarkup(s,d)+inboxSection(s)+heldStrip(blocks,d)+insight+transferStrip(s,live)+(practice?'<aside class="tt-practice-entry" data-tc-practice-entry><b>Tự chọn một việc để xem cách thử</b><p class="detail">Thiên Cơ không tự chọn việc. Nếu chưa có cách phù hợp, việc vẫn giữ nguyên.</p>'+button('Về cách xem Sổ thường','tc-practice-exit','class="quiet"')+'</aside>':'')+
    (shown.work.length?'<h2>'+(shown.work.length>scope.work.length?'Còn ':'')+workCaption(scope)+'</h2>'+rows(s,shown.work,d,live,practice,'work',bookings):empty(p.rest?'Đang nghỉ. Không cần làm bù.':scope.dueMarkers.length?'Danh sách việc hôm nay trống. Xem mốc ở dưới.':'Không còn việc trong danh sách hôm nay.'))+
    (scope.work.length||scope.dueMarkers.length?estimateScopeNote:'')+
    (shown.dueMarkers.length?'<h2>'+markerTitle+'</h2>'+rows(s,shown.dueMarkers,d,live,practice,'due',bookings):'')+
    (p.arrivals.length?'<h2>Đích dự án</h2>'+rows(s,p.arrivals,d,live,practice):'')+
    (shown.done.length?'<details class="tt-checked" open><summary>'+(shown.done.length===p.done.length?'Đã xong':'Đã xong khác')+' · '+shown.done.length+'</summary>'+rows(s,shown.done,d,null,false,'',bookings)+'</details>':'')+skippedToday+'</div>'+
    '<aside class="tt-aside"><h2>Đường dài</h2>'+
    (waiting.length?waiting.slice(0,2).map(t=>'<div class="tt-path"><h3>'+esc(t.title)+'</h3>'+
      (t.reason?'<p>'+esc(t.reason)+'</p>':'')+bar(progressOf(s,t,d),t.target,'Tiến độ '+esc(t.title))+'<p>'+meter(s,t,d)+'</p>'+
      (live?.id==='cost'?transferRow(s,t,live):children(t).length||modeOf(t)==='steps'?button('Chi tiết','task-plan',idAttr(t)):nextButton(t))+'</div>').join(''):'')+
    projectButton()+button('Mở dài hạn','journey-tab','data-id="goals"')+tcLink(s)+
    (later.length?'<h2>Sắp tới</h2>'+later.slice(0,3).map(t=>dateButton(t.start,short(t.start)+' · '+esc(t.title))).join(''):'')+
    (pausedCount?'<h2>Đang tạm dừng</h2>'+button('Tìm trong sổ · '+pausedCount,'journey-tab','data-id="search"'):'')+
    echoLink(s,d,true)+
    completionReceipt(s,d)+
    '</aside></div>';
}

function agendaRows(s,list,d,day,live,band=''){
  if(day===today(d))return rows(s,list,d,live,false,band);
  return list.map(t=>'<article class="tt-row" data-task-row="'+esc(t.id)+'"><div class="tt-line"><h3>'+esc(t.title)+'</h3>'+
    button('Sửa','edit',idAttr(t))+'</div><p class="tt-sub">'+
    [periods[t.period],fieldOf(s,t),t.priority,due(t,today(d),d),estimate(s,t,dayDate(day))?duration(estimate(s,t,dayDate(day))):''].filter(Boolean).map(esc).join(' · ')+
    '</p>'+(t.period==='once'&&!paused(t)?button('Hẹn lại','tt-move',idAttr(t)):'')+transferRow(s,t,live)+'</article>').join('');
}
export function agendaPage(s,d,planning){
  const now=today(d),day=validDay(planning.day)&&planning.day<='9999-12-24'&&planning.day>=now?planning.day:now;
  const start=validDay(planning.first)&&planning.first>=now&&day>=planning.first&&day<=shiftDay(planning.first,6)?planning.first:day;
  const days=sevenDays(s,start,d),point=days.find(a=>a.day===day),scope=agendaScope(s,point,day),live=currentTransferRoute(s,planning.tcTransfer);
  const shown=day===now?visibleGroups(scope,point,day):scope;
  const earlier=shiftDay(start,-7);
  return '<div class="tt-calendar"><div class="tt-nav">'+
    button('‹','tt-date','aria-label="Lùi 7 ngày" data-day="'+(earlier<now?now:earlier)+'"'+(start===now?' disabled':''))+
    dateButton(now,'Hôm nay')+
    '<form data-form="tt-date"><input type="date" name="day" required min="'+now+'" max="9999-12-24" value="'+day+'" aria-label="Đến ngày">'+
    '<button type="submit">Đến</button></form>'+
    button('›','tt-date','aria-label="Thêm 7 ngày" data-day="'+shiftDay(start,7)+'"'+(start>'9999-12-17'?' disabled':''))+'</div>'+
    '<div class="tt-days">'+days.map(p=>{
      const work=p.open.filter(countsToday).length,limits=p.deadlines.length+p.open.length-work;
      return button('<small>'+stamp(p.day)+'</small><b>'+short(p.day)+'</b><small>'+ (p.rest?'Nghỉ · '+work:'Việc '+work)+'</small>'+(limits?'<small>Hạn '+limits+'</small>':''),
      'tt-date','data-first="'+start+'" data-day="'+p.day+'" aria-pressed="'+(p.day===day)+'"');
    }).join('')+'</div>'+
    '<h2>'+formatDate(day)+' · '+workCaption(scope,point.deadlines.length)+'</h2>'+capture(day,planning,d)+transferStrip(s,live)+
    (point.rest?'<p>Ngày nghỉ: lịch lặp tạm lắng, việc một lần vẫn còn.</p>':'')+
    (shown.work.length?agendaRows(s,shown.work,d,day,live,'work'):empty(scope.dueMarkers.length||point.deadlines.length?'Danh sách việc ngày này trống. Xem mốc và hạn ở dưới.':'Không còn việc trong danh sách ngày này.'))+
    (shown.dueMarkers.length?'<h2>'+markerTitle+'</h2>'+agendaRows(s,shown.dueMarkers,d,day,live,'due'):'')+
    (point.deadlines.length?'<h2>Đến hạn · không nằm trong danh sách ngày này</h2>'+agendaRows(s,point.deadlines,d,day,live):'')+
    estimateScopeNote+'<small>Số việc trong danh sách không tính việc đã ghi xong. Từ ngày mai, danh sách chỉ hiện việc đã xếp cho ngày đó. Việc còn dở xuất hiện lại trong Hôm nay.</small></div>';
}

export function searchPage(s,d,planning){
  const q=planning.query??'',live=currentTransferRoute(s,planning.tcTransfer);
  const items=s.tasks.filter(t=>!current(s,t,d)||recurring(t)).sort((a,b)=>Number(paused(a))-Number(paused(b)));
  // Never undo by name or mutate older records. Only today's current,
  // non-aggregate one-off receipt has a matching action in this history.
  const undoNow=new Map();
  for(const t of s.tasks){
    const grant=t.period==='once'&&current(s,t,d);
    if(grant&&grant.day===today(d)&&!grant.aggregate)
      undoNow.set(key(t,d),button('Hoàn tác','undo',idAttr(t)));
  }
  const log=history(s).filter(r=>r.type==='task'||r.type==='milestone');
  const section=(text,html)=>'<div data-tt-item="'+esc(text)+'"'+(matches(text,q)?'':' hidden')+'>'+html+'</div>';
  return '<div class="tt-search"><input type="search" data-tt-search aria-label="Tìm việc hoặc lịch sử" value="'+esc(q)+'" placeholder="Tìm tên, nhóm, ngày, dự án…">'+
    '<p class="tt-nohit" role="status">Không tìm thấy kết quả.</p>'+
    transferStrip(s,live)+'<h2>Việc và lịch lặp</h2>'+items.map(t=>section([t.title,fieldOf(s,t),t.reason,t.steps?.join(' '),formatDate(t.start),formatDate(t.due),t.dueTime,
      s.tasks.find(a=>t.goal===a.id)?.title,paused(t)?'Đang tạm dừng':'',t.unplanned?'Chưa xếp ngày':'',recurring(t)&&t.skips?.includes(today(d))?'Đã bỏ qua hôm nay':''].join(' '),t.unplanned?inboxRow(t):row(s,t,d,live))).join('')+
    '<h2>Lịch sử hoàn thành</h2>'+log.map(r=>section([r.title,r.group,formatDate(r.day)].join(' '),
      '<div class="tt-mark"><span>'+formatDate(r.day)+'</span><strong>'+esc(r.title)+'</strong><span>'+esc(r.group)+(r.aggregate?' · Đích dự án':r.type==='milestone'?' · Mốc '+esc(r.milestone):'')+'</span>'+(undoNow.get(r.id)??'')+'</div>')).join('')+'</div>';
}

function submit(label){
  return '<div class="row-actions"><button type="submit" class="primary">'+label+'</button>'+button('Hủy','close')+'</div>';
}
const estimateInput='<label>Dự kiến (phút, tùy chọn)<input name="minutes" min="1" max="1440" type="number" inputmode="numeric"></label>';
function projectForm(day){
  return '<h2>Tạo dự án</h2><form class="tt-edit" data-form="tt-project">'+
    '<label>Muốn làm được điều gì?<input required name="title" maxlength="100" placeholder="Đọc một cuốn sách 200 trang"></label>'+
    '<label>Vì sao? (tùy chọn)<input name="reason" maxlength="400" placeholder="Điều bạn muốn giữ cho mình"></label>'+
    '<div class="tt-fields"><label>Chỉ tiêu<input name="target" type="number" inputmode="numeric" min="1" max="600000" placeholder="200" required></label>'+
    '<label>Đơn vị<input name="unit" maxlength="20" placeholder="trang" required></label>'+
    '<label>Nhóm<select name="field">'+opts(Object.keys(fields),'Công việc')+'</select></label>'+
    '<label>Hạn (tùy chọn)<input name="due" type="date" min="'+day+'"></label></div>'+
    '<label>Bước đầu hôm nay<input required name="step" maxlength="100" placeholder="Đọc chương mở đầu"></label>'+
    '<div class="tt-fields"><label>Số đơn vị khi làm xong<input name="contribution" type="number" min="1" max="600000" required inputmode="numeric" placeholder="12"></label>'+estimateInput+'</div>'+
    '<small>Đánh dấu bước đầu sẽ ghi phần góp vào dự án. Thưởng theo từng bước, không thưởng thêm cho tổng.</small>'+submit('Tạo và xếp hôm nay')+'</form>';
}
function nextForm(s,t,d){
  const remaining=t.target-progressOf(s,t,d),unit=modeOf(t)==='minutes'?'phút':units(t);
  return '<h2>Bước tiếp theo</h2><form class="tt-edit" data-form="tt-next" '+idAttr(t)+'>'+
    '<p>'+esc(t.title)+' · '+meter(s,t,d)+'</p>'+
    (t.reason?'<p class="tt-why">'+esc(t.reason)+'</p>':'')+
    '<label>Việc cụ thể<input name="title" maxlength="100" placeholder="Một việc có thể bắt đầu" required></label>'+
    '<div class="tt-fields"><label>Ngày làm<input name="start" type="date" min="'+today(d)+'" value="'+today(d)+'" required></label>'+
    '<label>Góp bao nhiêu '+esc(unit)+'?<input name="contribution" type="number" required min="1" max="'+remaining+'" inputmode="numeric" placeholder="Còn '+remaining+'"></label>'+
    estimateInput+'</div><small>Khi bạn xác nhận làm xong, phần góp được tính một lần vào đích đến.</small>'+submit('Xếp việc')+'</form>';
}
function moveForm(t,day,state){
  const next=shiftDay(day,1),max=t.due?' max="'+t.due+'"':'';
  // A future appointment is already scheduled; don't silently propose an earlier day.
  const future=t.start>day&&(!t.due||t.start<=t.due);
  const start=t.unplanned?day:future?t.start:t.due&&next>t.due?day:next;
  return '<h2>'+(t.unplanned?'Xếp ngày làm':'Hẹn lại')+'</h2><form class="tt-edit" data-form="tt-move" '+idAttr(t)+'>'+
    '<p>'+esc(t.title)+'</p><label>Ngày làm<input name="start" type="date" min="'+day+'"'+max+
    ' value="'+start+'" required></label>'+
    '<small>'+(future?'Đang hẹn '+formatDate(t.start)+'. ':'')+(t.due?'Hạn chót '+formatDate(t.due)+'. Muốn dời hạn, chọn Sửa. ':'')+'Giữ nguyên tiến độ.</small>'+moveAid(state,t.id)+submit(t.unplanned?'Xếp ngày':'Đổi ngày')+'</form>';
}
const moveBaseline=new WeakMap();
export function planningClick(el,{state,planning,modal,dialog,switchJourney,getState=()=>state}){
  const {action,day,first,id}=el.dataset;
  if(action==='tt-slot-task'){
    const root=el.closest('.tt-queue');
    const row=[...(root?.querySelectorAll('.tt-row')??[])].find(node=>node.dataset.taskRow===id);
    row?.focus({preventScroll:true});
    row?.scrollIntoView({block:'nearest'});
    return;
  }
  if(action==='tt-capture-recover')return recoverCapture(el.closest('form'),planning,id);
  if(action==='tt-inbox-find'){
    planning.query='Chưa xếp ngày';
    return switchJourney('search');
  }
  if(action==='tt-menu'){
    const nav=el.closest('.journey-tabs');
    nav.dataset.expanded=String(nav.dataset.expanded!=='true');
    el.setAttribute('aria-expanded',nav.dataset.expanded);
    return;
  }
  const task=state.tasks.find(t=>t.id===id);
  const d=new Date(),now=today(d);
  if(action==='tt-date'&&validDay(day)&&day<='9999-12-24'){
    planning.day=day;
    planning.first=validDay(first)?first:day;
    return switchJourney('agenda');
  }
  if(action==='tt-project')return modal(projectForm(now));
  if(action==='tt-next'&&task)return modal(nextForm(state,task,d));
  if(action==='tt-inbox-edit'&&task?.unplanned){
    modal('<h2>Sửa việc chưa xếp ngày</h2><form class="tt-edit" data-form="tt-inbox-edit" '+idAttr(task)+'>'+
      '<label>Tên việc<input name="title" maxlength="100" required value="'+esc(task.title)+'"></label>'+
      '<label>Dự kiến (phút)<input name="minutes" type="number" min="0" max="1440" value="'+esc(task.minutes||'')+'"></label>'+
      '<label>Ghi chú<textarea name="notes" maxlength="1000" rows="3">'+esc(task.notes)+'</textarea></label>'+
      '<p class="detail">Việc vẫn để sau. Dùng Xếp ngày để đưa vào lịch.</p>'+submit('Lưu việc')+'</form>');
    const editor=dialog?.querySelector('[data-form="tt-inbox-edit"]');
    if(editor)moveBaseline.set(editor,JSON.stringify(task));
    return;
  }
  if(action==='tt-move'&&task){
    if(task.due&&task.due<now)return modal('<h2>Hạn đã qua</h2><p>Ngày làm không được muộn hơn hạn chót '+formatDate(task.due)+'. Sửa hoặc bỏ hạn trước nếu bạn muốn hẹn lại.</p>'+button('Sửa','edit',idAttr(task))+button('Đóng','close'));
    modal(moveForm(task,now,state));
    const form=dialog?.querySelector('[data-form="tt-move"]');
    if(form){moveBaseline.set(form,JSON.stringify(task));mountMoveAid(form,getState,today);}
    return;
  }
}
export function planningInput(event,planning){
  const input=event.target;
  if(input.hasAttribute('data-tt-search')){
    const q=input.value;
    if(planning)planning.query=q;
    const container=input.closest('.tt-search');
    for(const item of container.querySelectorAll('[data-tt-item]'))item.hidden=!matches(item.dataset.ttItem,q);
    return;
  }
  const form=input.closest('[data-form="tt-capture"]');
  if(form&&planning){
    syncQuickHour(form);
    rememberCapture(form,planning);
    form.querySelector('[data-tt-error]').textContent='';
    form.querySelector('summary').textContent=(planning.ttDraft.period==='daily'?'Hằng ngày':'Một lần')+' · '+short(planning.ttDraft.start)+' · '+planning.ttDraft.priority+(planning.ttDraft.minutes?' · '+planning.ttDraft.minutes+' phút':'')+(planning.ttDraft.dueTime?' · Hạn '+planning.ttDraft.dueTime:'');
  }
}
export async function planningSubmit(form,{state,planning,dispatch,dialog,switchJourney,submitter}){
  const {form:type,id}=form.dataset;
  const values=Object.fromEntries(new FormData(form));
  const d=new Date(),now=today(d);
  const reject=msg=>{(form.querySelector('[data-tt-error]')||dialog.querySelector('[data-error]')).textContent=msg;};
  if(type==='tt-date'){
    if(!validDay(values.day)||values.day<now)return;
    planning.day=planning.first=values.day;
    return switchJourney('agenda');
  }
  let action;
  if(type==='tt-capture'){
    if(!values.title.trim())return reject('Nhập tên việc trước khi ghi.');
    if(submitter?.name==='tt-intent'&&submitter.value==='later'){
      if(values.period!=='once'||values.due||values.start!==form.dataset.day){
        form.querySelector('details').open=true;
        return reject('Việc để sau chỉ ghi một lần và không đặt ngày hay hạn. Nếu muốn giữ ngày hoặc hạn đã nhập, chọn Ghi.');
      }
      return enqueueCapture(form,planning,captureTask(values.title,{...values,unplanned:true},d),dispatch);
    }
    if(values.start<now||values.due&&values.due<values.start){
      form.querySelector('details').open=true;
      return reject('Chọn ngày làm từ hôm nay và không sau hạn chót.');
    }
    if(values.period==='daily'&&values.due){
      form.querySelector('details').open=true;
      return reject('Hạn chót dành cho việc một lần. Lịch hằng ngày có thể tạm dừng bất cứ lúc nào.');
    }
    return enqueueCapture(form,planning,captureTask(values.title,values,d),dispatch);
  }
  if(type==='tt-inbox-edit'){
    const task=state.tasks.find(t=>t.id===id);
    if(!task?.unplanned)return reject('Việc đã đổi. Mở lại Sổ để sửa.');
    action={type:'edit',id,expectedTask:moveBaseline.get(form),data:{...task,title:values.title,minutes:values.minutes,notes:values.notes}};
  }
  if(type==='tt-project')action={type:'plan-project',data:values};
  if(type==='tt-next'){
    const parent=state.tasks.find(t=>t.id===id);
    if(!parent||current(state,parent,d))return reject('Đích này đã đóng.');
    if(!available(parent,dayDate(values.start),state))return reject('Đích chưa mở vào ngày đã chọn.');
    action={type:'add',data:{...captureTask(values.title,{...values,field:parent.field},d),group:parent.group,
      goal:id,flow:'fixed',contribution:values.contribution}};
  }
  if(type==='tt-move')action={type:'plan-move',id,start:values.start,expectedTask:moveBaseline.get(form)};
  if(!action)return;
  if(!await dispatch(action))return;
  if(dialog.open)dialog.close();
  if(values.start>now){
    planning.day=values.start;
    switchJourney('agenda');
  }else switchJourney('today');
}
