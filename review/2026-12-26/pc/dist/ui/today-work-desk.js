import {todayWorkDesk,deskDecision} from '../game/today-work-desk.js';
import {button,esc} from './markup.js';

const clock=n=>String(Math.floor(n/60)).padStart(2,'0')+':'+String(n%60).padStart(2,'0');
const timeSlot=b=>clock(b.start)+'–'+clock(b.end);
const duration=n=>n>=60?Math.floor(n/60)+' giờ'+(n%60?' '+n%60+' phút':''):n+' phút';
const slotKey=b=>JSON.stringify([b.day,b.id,b.start,b.end]);
const attrs=b=>'data-id="'+esc(b.id)+'" data-day="'+b.day+'" data-start="'+b.start+'" data-end="'+b.end+'"';
const update=(el,s)=>{if(el&&el.textContent!==s)el.textContent=s;};
const viewText=p=>[
  (p.workCount?p.workCount+' việc còn mở.':'Không có việc cần làm hôm nay.')+
    (p.deadlineCount?' Có '+p.deadlineCount+' mốc/hạn riêng.':'')+(p.highTitle?' Ưu tiên cao: '+p.highTitle+(p.highCount>1?' · thêm '+(p.highCount-1)+' việc':'')+'.':''),
  p.rest?'Ngày nghỉ: không nhắc giờ.':p.current?'Đang trong khung '+timeSlot(p.current)+' · '+p.current.title:
    p.next?'Khung tiếp theo '+timeSlot(p.next)+' · '+p.next.title:'Chưa có khung nào sắp tới.',
  (p.current??p.next)?.goalTitle ? 'Góp vào '+(p.current??p.next).goalTitle : '',
  p.freeMinutes===null?'Chưa khai giờ rảnh.':'Chưa xếp trong giờ rảnh đã khai: '+duration(p.freeMinutes)+'.',
];
function decisionMarkup(q){
  if(!q)return '';
  const length=q.gap.end-q.gap.start;
  const lead='<h3>Khoảng làm được ngay</h3><p><strong>'+duration(length)+' liền</strong> · '+timeSlot(q.gap)+
    (q.next===q.gap.end?' · sau đó đã có lịch':'')+'</p>';
  const wait=q.waiting?'<p><strong>'+esc(q.waiting.title)+'</strong> cần khoảng '+duration(q.waiting.minutes)+
    '; nếu giữ lịch hiện tại thì chưa đủ chỗ trong khoảng này.</p>':'';
  if(!q.offer)return lead+wait+'<p>Chưa có việc đã ước tính nào được đề xuất cho khoảng này. Giữ trống cũng được.</p>';
  const b=q.offer;
  const left=length-(b.end-b.start);
  return lead+wait+'<p><strong>'+esc(b.title)+'</strong> vừa '+duration(b.end-b.start)+
    (left?' · giữ lại '+duration(left)+' trống':' · dùng hết khoảng trống')+
    '. Các lịch đã đặt giữ nguyên.</p>'+
    button('Xếp '+timeSlot(b),'cm-ui','data-cm="desk-book" '+attrs(b)+
      ' data-stamp="'+esc(b.stamp)+'" data-preview-at="'+b.previewAt+'" class="primary"')+
    '<small>Chỉ xếp giờ, không tự bắt đầu.</small>';
}
const opportunityMarkup=q=>q?'<p><strong>Còn kịp nếu đổi trước '+clock(q.cutoff)+'</strong><br>'+esc(q.title)+
  '</p>'+button('Xem lựa chọn','cm-ui','data-cm="desk-decision-window"'):'';
export function deskMarkup(s,d){
  const p=todayWorkDesk(s,d),[work,slot,goal,time]=viewText(p);
  return '<section class="tt-desk" data-today-desk aria-label="Bàn hôm nay">'+
    '<header><h2>Bàn hôm nay</h2>'+button('Mở Quỹ giờ','cm-ui','data-cm="today" class="tt-quy-gio"')+'</header>'+
    '<section class="tt-desk-cue" data-desk-cue hidden></section>'+
    '<p data-desk-work>'+esc(work)+'</p><p data-desk-slot>'+esc(slot)+'</p>'+
    '<div class="tt-desk-cue" data-desk-opportunity'+(p.opportunity?'':' hidden')+'>'+opportunityMarkup(p.opportunity)+'</div>'+
    '<p data-desk-goal'+(goal?'':' hidden')+'>'+esc(goal)+'</p><p data-desk-free>'+esc(time)+'</p>'+
    '<div data-desk-repair'+(p.next&&!s.timer?'':' hidden')+'>'+
      button('Lịch vừa thay đổi','cm-ui','data-cm="open-interruption"')+'</div>'+
    '<section class="tt-desk-cue tt-desk-decision" data-desk-decision>'+decisionMarkup(deskDecision(s,d))+'</section>'+
    '<div data-desk-setting hidden>'+button('Nhắc giờ trong Sổ','tt-desk-toggle','aria-pressed="false"')+
    '<small>Chỉ khi mở trang Hôm nay. Tắt khi tải lại.</small></div>'+
    '<div data-desk-announcement class="tt-visually-hidden" role="status" aria-live="polite"></div></section>';
}
const cache=new WeakMap();
export const newDeskSession=()=>({enabled:false,dismissed:new Set(),announced:new Set(),day:''});
export function paintDesk(root,s,session,d,context){
  if(!root)return;
  const control=root.querySelector('[data-desk-setting]');
  const toggle=control.querySelector('button');
  control.hidden=!context.standalone;
  toggle.setAttribute('aria-pressed',String(session.enabled));
  update(toggle,session.enabled?'Tắt nhắc giờ trong Sổ':'Nhắc giờ trong Sổ');
  const civil=d.getFullYear()+'-'+d.getMonth()+'-'+d.getDate();
  const minute=d.getHours()*60+d.getMinutes();
  if(session.day!==civil){session.day=civil;session.dismissed.clear();session.announced.clear();}
  const key=minute;
  const prior=cache.get(root);
  const p=prior?.state===s&&prior.key===key&&prior.day===civil?prior.p:todayWorkDesk(s,d);
  if(p!==prior?.p){
    cache.set(root,{p,state:s,key,day:civil});
    const [work,slot,goal,time]=viewText(p);
    update(root.querySelector('[data-desk-work]'),work);
    update(root.querySelector('[data-desk-slot]'),slot);
    const op=root.querySelector('[data-desk-opportunity]');
    if(op&&!op.contains(op.ownerDocument.activeElement)){
      const html=opportunityMarkup(p.opportunity);
      if(op.innerHTML!==html)op.innerHTML=html;
      op.hidden=!p.opportunity;
    }
    const repair=root.querySelector('[data-desk-repair]');
    if(repair)repair.hidden=!p.next||Boolean(s.timer);
    const g=root.querySelector('[data-desk-goal]');g.hidden=!goal;update(g,goal);
    update(root.querySelector('[data-desk-free]'),time);
    const area=root.querySelector('[data-desk-decision]');
    // Do not swap a real control under keyboard focus at a minute boundary.
    // The stamped planner still revalidates the chosen action on every write.
    if(area&&!area.contains(area.ownerDocument.activeElement))
      area.innerHTML=decisionMarkup(deskDecision(s,d));
  }
  const cue=root.querySelector('[data-desk-cue]');
  const b=context.standalone&&context.foreground&&session.enabled?p.cue:null;
  const active=b&&!session.dismissed.has(slotKey(b))?b:null;
  cue.hidden=!active;
  root.querySelector('[data-desk-slot]').hidden=Boolean(active);
  if(!active){
    if(cue.childElementCount)cue.replaceChildren();
    delete cue.dataset.slot;
    return;
  }
  const id=slotKey(active);
  if(cue.dataset.slot!==id){
    cue.dataset.slot=id;
    cue.innerHTML='<p><strong>'+esc(active.title)+'</strong> · <time>'+timeSlot(active)+'</time></p>'+
      '<p data-desk-elapsed></p><div class="tt-desk-actions">'+
      button('Bắt đầu','cm-focus-start',attrs(active)+' data-desk-start="true" class="primary"')+
      button('Xem việc','tt-slot-task','data-id="'+esc(active.id)+'"')+
      button('Ẩn lần này','tt-desk-dismiss','data-slot="'+esc(id)+'"')+'</div>';
  }
  update(cue.querySelector('[data-desk-elapsed]'),active.elapsed?
    'Từ giờ hẹn đã qua khoảng '+duration(active.elapsed)+'. Còn khoảng '+duration(active.remaining)+' trong khung.':
    'Đã đến giờ hẹn. Còn khoảng '+duration(active.remaining)+' trong khung.');
  if(!session.announced.has(id)){
    session.announced.add(id);
    update(root.querySelector('[data-desk-announcement]'),'Đã đến giờ hẹn: '+active.title+'.');
  }
}
