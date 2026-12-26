import {decisionWindow,nextDecision} from '../game/decision-window.js';
import {quanMenhDoor} from './quan-menh-week.js';
// Chấp Mệnh • single shared planner. Views are disposable; accepted changes
// go through the same stamped, transactional dispatch as the rest of the book.
import {snapshotPlan,periodPlan,applyPlan,windowConflicts,commitmentPreview,weekHours,disruptionOptions,protectDraft} from '../game/chap-menh-plan.js';
import {today,dayDate,validDay,shiftDay} from '../game/tasks.js';
import {button,esc} from './markup.js';
import {chapMenhInsight} from './chap-menh-insight.js';
import {capture} from './tu-than-planning.js';

const n2=n=>String(n).padStart(2,'0');
const time=n=>n2(Math.floor(n/60))+':'+n2(n%60);
const range=x=>time(x.start)+'–'+time(x.end);
const dur=n=>n==null?'Chưa rõ':n>=60?Math.floor(n/60)+' giờ'+(n%60?' '+n2(n%60)+'′':''):n+' phút';
const durationSeconds=n=>n<60&&n>0?n+' giây':dur(Math.floor(n/60))+(n%60?' '+(n%60)+' giây':'');
const dateVN=d=>d.slice(8)+'/'+d.slice(5,7);
const weekday=d=>['CN','Th 2','Th 3','Th 4','Th 5','Th 6','Th 7'][dayDate(d).getDay()];
const idAttr=id=>'data-id="'+esc(id)+'"';
const act=(label,cmd,attrs='')=>button(label,'cm-ui','data-cm="'+cmd+'" '+attrs);
const form=(cmd,attrs='')=>'<form data-form="cm-ui" data-cm="'+cmd+'" '+attrs+'>';
const err='<span role="alert" class="cm-error"></span>';
const submit=text=>'<button type="submit" class="primary">'+text+'</button>';
const modes={day:'Ngày',week:'Tuần',month:'Tháng'};
const legal=d=>validDay(d)&&d>='1000-01-01'&&d<='9999-12-24';
const card=(label,value)=>'<div><small>'+label+'</small><strong>'+value+'</strong></div>';
const countUnknown=p=>p.unknown?' + '+p.unknown+' việc chưa rõ thời lượng':'';

function step(day,mode,direction){
  if(mode!=='month')return shiftDay(day,direction*(mode==='week'?7:1));
  const date=dayDate(day);
  date.setDate(1);date.setMonth(date.getMonth()+direction);
  return today(date);
}
function navigation(day,mode){
  const stepBtn=(dir,label)=>{
    const to=step(day,mode,dir);
    return act(dir>0?'›':'‹','goto','aria-label="'+modes[mode]+' '+label+'" data-day="'+to+'" class="cm-step"'+(legal(to)?'':' disabled'));
  };
  return '<nav class="cm-nav" aria-label="Chọn thời gian"><div class="cm-views">'+Object.entries(modes).map(([k,v])=>act(v,'mode','data-view="'+k+'" aria-pressed="'+(mode===k)+'"')).join('')+act('Về hôm nay','today')+'</div>'+
    '<div class="cm-move">'+stepBtn(-1,'trước')+form('date')+'<input type="date" min="1000-01-01" max="9999-12-24" aria-label="Ngày muốn xem" name="day" value="'+day+'" required><button type="submit">Tới</button></form>'+stepBtn(1,'sau')+'</div></nav>';
}
// Per-task infeasibility only; multiple tasks can compete for the same free
// minute. A good day's total never implies that every deadline is feasible.
const deadlineTrouble=t=>Boolean(t.dueTime&&(t.deadlinePassed||t.lateReservations.length||
  t.remaining>0&&t.freeBeforeDeadline!==null&&t.remaining-t.reserved>t.freeBeforeDeadline));
function dayStatus(p,now){
  const past=p.day<now;
  if(past)return 'Đã xếp '+dur(p.planned)+' · Đã tập trung '+dur(p.actual);
  if(p.rest)return 'Ngày nghỉ';
  if(!p.items.length)return p.declared?'Trống '+dur(p.freeMinutes):'Chưa xếp việc';
  return p.items.length+' việc'+(p.unknown?' · '+p.unknown+' chưa rõ giờ':'')+
    (p.items.some(deadlineTrouble)?' · Có hạn cần xem':'')+
    (p.shortage?' · Thiếu '+dur(p.shortage):p.declared?' · Trống '+dur(p.freeMinutes):' · Chưa đặt giờ rảnh');
}
function period(s,day,mode,d){
  const p=periodPlan(s,day,mode,d),now=today(d),days=p.days;
  const label=mode==='week'?'Tuần '+dateVN(days[0].day)+' – '+dateVN(days.at(-1).day)+'/'+days.at(-1).day.slice(0,4):
    'Tháng '+day.slice(5,7)+'/'+day.slice(0,4);
  const rows=days.map(x=>{
    const deadline=x.items.some(deadlineTrouble),hot=x.day>=now&&(x.shortage>0||deadline)&&!x.rest,status=dayStatus(x,now);
    const attrs='data-day="'+x.day+'" aria-label="'+weekday(x.day)+' '+dateVN(x.day)+': '+status+'"'+(x.day===now?' aria-current="date"':'')+(hot?' class="cm-hot"':'')+(legal(x.day)?'':' disabled');
    if(mode==='week')return act('<b>'+weekday(x.day)+' · '+dateVN(x.day)+'</b><span>'+status+'</span>'+(x.day>=now?'<small>Đã xếp '+dur(x.planned)+' / '+(x.declared?dur(x.capacity):'chưa rõ quỹ giờ')+'</small>':''),'day',attrs);
    const code=x.rest?'Nghỉ':x.day<now?(x.actual?dur(x.actual).replace(' giờ','h').replace(' phút','′'):''):hot?(deadline?'Xem hạn':'Thiếu'):x.items.length?x.items.length+' việc':x.declared?(x.freeMinutes?'Rảnh':'Kín'):'';
    return act('<b>'+Number(x.day.slice(8))+'</b><span>'+code+'</span>','day',attrs);
  }).join('');
  const offset=(dayDate(days[0].day).getDay()+6)%7;
  return '<h2>'+label+'</h2><div class="cm-cards">'+card('Quỹ giờ',p.declaredDays?dur(p.capacity):'Chưa đặt')+card('Đã xếp',dur(p.planned))+card('Tập trung',dur(p.actual))+'</div>'+
    '<p>'+p.declaredDays+'/'+days.length+' ngày có quỹ giờ. Chọn ngày để xem và xếp lịch.</p>'+
    (mode==='week'?'<div class="cm-week">'+rows+'</div>':'<div class="cm-scroll"><div class="cm-month">'+
      ['T2','T3','T4','T5','T6','T7','CN'].map(v=>'<small>'+v+'</small>').join('')+'<i aria-hidden="true"></i>'.repeat(offset)+rows+'</div></div>'+
      '<p>Ngày đã qua hiện thời gian tập trung. “Thiếu” chỉ tính phần việc đã biết thời lượng.</p>');
}

const hoursText=w=>w===null?'Không đặt mẫu':w.length?w.map(range).join(' · '):'Không rảnh cả ngày';
const weekReason={past:'Ngày đã qua',rest:'Ngày nghỉ',declared:'Đã đặt giờ rảnh',unset:'Mẫu không có giờ cho ngày này'};
function templates(s,day,d){
  const w=weekHours(s,day,d);
  return '<details class="cm-template" data-template-stamp="'+esc(w.stamp)+'"><summary>Mẫu giờ tuần'+(w.savedCount?' · '+w.savedCount+' ngày':'')+'</summary>'+
    '<p>Dùng lại giờ rảnh theo từng thứ. Mẫu không tự áp vào tuần mới và không đổi công việc đã xếp.</p>'+
    (w.savedCount?'<ul class="cm-template-rows">'+w.rows.filter(r=>r.saved!==null).map(r=>
      '<li><b>'+weekday(r.day)+'</b><span>'+hoursText(r.saved)+'</span></li>').join('')+'</ul>':'<p>Chưa có mẫu. Đặt giờ rảnh cho các ngày bạn muốn lặp lại rồi lưu tuần đó làm mẫu.</p>')+
    '<div class="cm-actions">'+(w.sourceCount?act(w.savedCount?'Thay mẫu bằng tuần này':'Lưu tuần này làm mẫu','template-save-preview'):'')+
    (w.savedCount?act('Xem trước áp mẫu','template-apply-preview','class="primary"')+act('Bỏ mẫu','template-clear-preview'):'')+'</div>'+
    '<div class="cm-template-review"></div>'+err+'</details>';
}
const templateDraft=new WeakMap();
const templatePreviews={
  'template-save-preview':{type:'cm-template-save',title:'Lưu giờ tuần làm mẫu?',commit:'Lưu mẫu'},
  'template-apply-preview':{type:'cm-template-apply',title:'Áp mẫu vào tuần đang xem?',commit:'Áp mẫu giờ'},
  'template-clear-preview':{type:'cm-template-clear',title:'Bỏ mẫu giờ đang lưu?',commit:'Bỏ mẫu giờ'}
};
function reviewTemplate(details,w,config,day){
  const review=details.querySelector('.cm-template-review');
  const saving=config.type==='cm-template-save',applying=config.type==='cm-template-apply';
  const canWrite=applying?w.eligibleCount:saving?w.sourceCount:w.savedCount;
  const intro=applying?'Chỉ điền ngày chưa đặt giờ rảnh. Không ghi đè ngày đã đặt, không chạm ngày nghỉ hoặc đã qua.':
    saving?'Giờ rảnh hiện có của tuần đang xem sẽ thay toàn bộ mẫu, kể cả các thứ chưa đặt giờ. Lịch các ngày không đổi.':
    'Mẫu sẽ bị xóa; giờ rảnh đã áp và lịch đã xếp vẫn giữ nguyên.';
  const rows=applying||saving?'<ul class="cm-template-rows">'+w.rows.map(r=>'<li><b>'+weekday(r.day)+' · '+dateVN(r.day)+'</b><span>'+
    (saving?hoursText(r.source):r.reason?'Giữ nguyên · '+weekReason[r.reason]:hoursText(r.saved))+'</span></li>').join('')+'</ul>':'';
  review.innerHTML=form('template-confirm')+'<h3 tabindex="-1">'+config.title+'</h3><p>'+intro+'</p>'+rows+
    (applying&&!canWrite?'<p>Tuần này không có ngày phù hợp để áp.</p>':'')+
    '<div class="cm-actions">'+(canWrite?submit(config.commit):'')+act('Đóng xem trước','template-cancel')+'</div>'+err+'</form>';
  if(canWrite)templateDraft.set(review.querySelector('form'),{type:config.type,day,stamp:w.stamp});
  show(review.querySelector('h3'));
}

function inputs(x={},remove=false){
  return '<div class="cm-hours"><label>Từ<input name="start" aria-label="Từ giờ" required type="time" value="'+(x.start!=null?time(x.start):'')+'"></label>'+
    '<label>Đến<input name="end" aria-label="Đến giờ" required type="time" value="'+(x.end!=null?time(x.end%1440):'')+'"></label>'+
    (remove?act('×','remove-window','aria-label="Bỏ khoảng giờ này"'):'')+'</div>';
}
function windows(p){
  return '<details class="cm-settings" data-cm-editor="windows"><summary>'+(p.declared?'Sửa giờ rảnh':'Đặt giờ rảnh')+'</summary>'+
    form('save-windows')+'<p>Chỉ nhập lúc bạn có thể làm việc. Tách giờ nghỉ và lịch bận thành khoảng trống giữa các dòng. Kết thúc 00:00 là hết ngày.</p>'+
    '<div class="cm-lines">'+(p.windows.length?p.windows:[{}]).map(x=>inputs(x,true)).join('')+'</div>'+
    '<div class="cm-actions">'+act('+ Khoảng giờ','new-window')+submit('Lưu giờ rảnh')+'</div>'+
    '<div class="cm-actions">'+act('Không rảnh cả ngày','none','class="cm-plain"')+(p.declared?act('Xóa giờ rảnh','clear','class="cm-plain"'):'')+'</div>'+err+'</form></details>';
}
function slotClockLabel(minute,start,end){
  return minute>=end?'Khung đã qua':minute>=start?'Đang trong khung giờ':'Chưa đến giờ';
}
globalThis.window?.setInterval?.(()=>{
  if(document.hidden)return;
  const d=new Date(),day=today(d),minute=d.getHours()*60+d.getMinutes();
  for(const el of document.querySelectorAll('[data-cm-clock]')){
    const {day:key,start,end}=el.dataset;
    const label=slotClockLabel(key===day?minute:1440,Number(start),Number(end));
    if(el.textContent!==label)el.textContent=label;
  }
  for(const card of document.querySelectorAll('[data-opportunity]:not([data-closed])')){
    const dayKey=card.dataset.windowDay,cutoff=Number(card.dataset.windowCutoff);
    const minuteCeil=minute+Number(Boolean(d.getSeconds()||d.getMilliseconds()));
    if(dayKey<day||dayKey===day&&minuteCeil>cutoff){
      card.dataset.closed='true';
      card.querySelector('h3').textContent='Đã qua mốc đổi lịch lúc '+time(cutoff);
      const c=card.querySelector('[data-decision-replay]');
      if(c)c.textContent='Lựa chọn được hiển thị trước đó không còn dùng được. Lịch chưa đổi.';
    }
  }
},5000);
const interruptionDraft=new WeakMap();
function interruptionEditor(sample,p,names){
  return '<details class="cm-interruption"><summary>Có việc đột xuất?</summary>'+
    form('interruption-preview')+'<p>Nhập giờ của việc phát sinh. Bạn sẽ thấy những khung bị ảnh hưởng trước khi quyết định.</p>'+
    inputs(sample?{start:840,end:930}:{})+
    '<details class="cm-extra"><summary>Có một khung khác cũng đổi được?</summary><label>Chỉ chọn nếu bạn được phép dời khung này<select name="extra"><option value="">Không dời thêm</option>'+
    p.blocks.filter(b=>b.start>=p.elapsedBefore&&names.has(b.id)).map(b=>'<option value="'+b.start+'">'+range(b)+' · '+esc(names.get(b.id))+'</option>').join('')+
    '</select></label></details>'+submit('Xem cách điều chỉnh')+err+'</form><div data-interruption-result></div></details>';
}
function interruptionReview(host,result,from,to,day,stamp,extra){
  const target=host.querySelector('[data-interruption-result]');
  target.replaceChildren();
  const edit=host.querySelector('form[data-cm=interruption-preview]');
  if(result.reason){edit.hidden=false;target.textContent=result.reason;return;}
  if(result.impacted){
    const affected=result.impacted.length-Number(Boolean(result.optional));
    edit.hidden=true;
    target.innerHTML='<h3 tabindex="-1">'+affected+' khung bị vướng · '+range({start:from,end:to})+'</h3>'+
      '<p>'+(result.optional?'Có tính khung bạn cho phép dời. ':'')+'Giờ nghỉ và các khung khác không đổi.</p>'+
      '<div class="cm-recovery-options">'+result.options.map(o=>{
        const kept=o.changes.filter(x=>x.block),waiting=o.changes.filter(x=>!x.block);
        return form('interruption-commit')+'<p><strong>'+(waiting.length?
          'Giữ giờ cho '+kept.map(x=>esc(x.title)).join(', '):'Dời trọn cả '+kept.length+' khung')+
          '</strong></p><ul>'+kept.map(x=>'<li>'+esc(x.title)+' · '+range(x.original)+' → '+range(x.block)+'</li>').join('')+
          waiting.map(x=>'<li><strong>Chưa xếp lại:</strong> '+esc(x.title)+' · '+dur(x.original.end-x.original.start)+'</li>').join('')+
          '</ul>'+submit(waiting.length?'Chọn cách này':'Áp dụng cách này')+err+'</form>';
      }).join('')+'</div>'+act('Sửa giờ phát sinh hoặc chọn thêm khung','edit-interruption');
    [...target.querySelectorAll('form')].forEach((f,i)=>{
      const {kind,changes}=result.options[i];
      interruptionDraft.set(f,{type:'cm-adjust-day',day,stamp,from,to,kind,extra,blocks:changes.flatMap(x=>x.block?[x.block]:[])});
    });
    const heading=target.querySelector('h3');
    heading.focus({preventScroll:true});
    heading.scrollIntoView({block:'start',behavior:'instant'});
    return;
  }
  edit.hidden=false;
  const title=esc(result.task.title);
  target.innerHTML='<p><b>'+title+'</b> đang giữ '+range(result.original)+
    '. Việc đột xuất chiếm '+range({start:from,end:to})+'. Giữ nguyên các khung việc khác và giờ nghỉ.</p>'+
    result.options.map(o=>form('interruption-commit')+'<p><strong>'+
      (o.lost?'Giữ một phần':'Dời nguyên khung')+'</strong> · '+range(o.block)+(o.lost?' · Còn '+dur(o.lost)+
      ' chưa xếp; không đổi ước tính của việc.':' · Giữ đủ '+dur(o.block.end-o.block.start)+'.')+'</p>'+
      submit(o.lost?'Chọn khung ngắn hơn':'Chọn dời nguyên khung')+err+'</form>').join('');
  [...target.querySelectorAll('form')].forEach((f,i)=>{
    const {kind,block}=result.options[i];
    interruptionDraft.set(f,{type:'cm-adjust-day',day,stamp,from,to,kind,block});
  });
  show(target.querySelector('button'));
}
function sampleRecoveryDay(s){
  return s.profile?.name==='Lữ khách · lịch mẫu'?s.tasks.find(t=>t.id==='sample-recovery-review')?.start:null;
}
function schedule(s,p,now,names,d){
  const sample=sampleRecoveryDay(s)===p.day&&p.elapsedBefore<=840&&p.blocks.some(b=>b.id==='sample-recovery-review'&&b.start===840);

  const past=p.day<now,stale=new Set(p.staleBlocks.map(b=>b.id));
  const details=new Map(p.items.map(t=>[t.id,t]));
  const givingBack=new Map(p.yielding.map(b=>[b.start,b]));
  const completed=new Set(p.yielding.map(b=>b.id));
  const minute=d.getHours()*60+d.getMinutes();
  const nearest=new Map();
  if(p.day===now&&!p.rest)for(const b of p.blocks)
    if(b.end>minute&&!stale.has(b.id)&&!nearest.has(b.id))nearest.set(b.id,b.start);
  const blocks=p.blocks.map(b=>{
    const old=stale.has(b.id),title=names.get(b.id)||'Việc không còn trong sổ';
    const t=details.get(b.id),late=t?.lateReservations.some(x=>x.start===b.start);
    const link=old||past?esc(title):act(esc(title),'locate',idAttr(b.id)+' class="cm-plain" aria-label="Đến việc '+esc(title)+'"');
    const edit=late&&b.end>p.elapsedBefore&&!p.rest&&!t.deadlinePassed&&p.day<=t.due?
      act('Đổi khung','edit-block',idAttr(b.id)+' data-replace-start="'+b.start+'" class="cm-plain" aria-label="Đổi khung vượt hạn '+range(b)+' của '+esc(title)+'"'):'';
    const deadline=late?'<small class="cm-warn">Vượt hạn '+esc(t.dueTime)+' · '+dateVN(t.due)+'</small>':'';
    const start=nearest.get(b.id)===b.start&&!t?.blockedBy&&!s.timer&&!(t?.dueTime&&(t.deadlinePassed||late)) ?
      button('Bắt đầu','cm-focus-start',idAttr(b.id)+' data-day="'+p.day+'" data-start="'+b.start+
        '" data-end="'+b.end+'" aria-label="Bắt đầu '+esc(title)+'"') : '';
    const cap=start&&b.end-b.start>120?'<small>Phiên đếm tối đa 2 giờ; khung đã xếp không đổi.</small>':'';
    const timing=p.day===now&&!old?'<small data-cm-clock data-day="'+p.day+'" data-start="'+b.start+
      '" data-end="'+b.end+'">'+slotClockLabel(minute,b.start,b.end)+'</small>':'';
    const give=givingBack.get(b.start);
    const alt=past?'':give
      ? act('Trả giờ dư','yield-tail',idAttr(b.id)+' data-start="'+b.start+'" aria-label="Trả giờ dư của '+esc(title)+' '+range(b)+'"')
      :act('Gỡ','unblock',idAttr(b.id)+' data-start="'+b.start+'" aria-label="Gỡ khung '+range(b)+' của '+esc(title)+'"');
    return '<li'+(late?' data-late="true"':'')+'><time>'+range(b)+'</time><span>'+link+deadline+edit+timing+start+cap+
      (old&&!past?'<small>'+(completed.has(b.id)?'Việc đã xong':'Không còn trong danh sách cần làm')+'</small>':'')+'</span>'+alt+'</li>';
  }).join('');
  const lead=p.rest?'Ngày nghỉ':!p.declared?'Chưa đặt giờ rảnh':p.capacity===0?'Không rảnh cả ngày':p.windows.map(range).join(' · ');
  const session=p.day===now&&s.timer?
    '<div class="cm-now-session"><p>'+esc(s.timer.linked?.title??(s.timer.phase==='rest'?'Giờ nghỉ':'Phiên tập trung'))+'</p>'+
    button('Mở phiên đang có','cm-focus-open',idAttr(s.timer.id)+' class="primary"')+'</div>':'';
  const audit=p.yielded.length?'<details class="cm-yield-log"><summary>Giờ đã trả · '+p.yielded.length+' lần'+
    '</summary><ul>'+p.yielded.map(b=>'<li><strong>'+esc(names.get(b.id)||'Việc không còn trong Sổ')+
      '</strong><br>Đã hẹn '+range(b)+' · Trả '+range({start:b.from,end:b.end})+'</li>').join('')+'</ul></details>':'';
  return '<section class="cm-sheet"><h3>'+lead+'</h3>'+session+
    (!past&&!p.rest?windows(p):'')+
    (p.declared&&!past&&!p.rest?'<p>'+(p.free.length?'Còn trống: '+p.free.map(range).join(' · '):'Không còn giờ trống.')+'</p>':'')+
    (blocks?'<h3>Lịch đã xếp</h3>'+(p.day===now?'<p>Khung giờ là cam kết. Chỉ tính thời gian thực khi bạn bắt đầu và xác nhận phiên.</p>':'')+
      '<ol class="cm-blocks">'+blocks+'</ol>':'')+audit+
    (!past&&!p.rest&&p.declared&&p.items.length?act('Xem trước lịch','preview','class="primary"'):'')+
    (!past&&!p.rest&&p.declared&&p.blocks.some(b=>b.start>=p.elapsedBefore)?interruptionEditor(sample,p,names):'')+
    (past?'<p>Chỉ xem. Giờ đã xếp không đồng nghĩa với giờ đã làm.</p>':'')+'</section>';
}
const decisionDraft=new WeakMap();
const serialSlot=x=>[x.id,x.start,x.end].join('|');
function decisionCard(s,p){
  const deal=nextDecision(p);
  if(!deal)return '';
  const {target,paths,freeBefore}=deal,first=paths[0],sample=target.id==='sample-choice-main'&&s.profile?.name==='Lữ khách · lịch mẫu';
  return '<section aria-label="Cửa Cơ" class="cm-opportunity" data-opportunity data-window-target="'+esc(target.id)+'" data-window-day="'+p.day+'" data-window-cutoff="'+first.actBy+'">'+
    '<div class="cm-opportunity-kicker">CỬA CƠ <span>· Một thay đổi có thể giữ được việc trước hạn</span></div>'+
    '<h3 tabindex="-1">Lựa chọn này khép lúc '+time(first.actBy)+'</h3>'+
    '<p><strong>'+esc(target.title)+'</strong> · Giữ lịch hiện tại: '+(freeBefore?'còn '+dur(freeBefore)+' rải trong các khung':'không còn giờ trống')+
    ', không có '+dur(target.remaining)+' liền trước hạn.</p>'+
    '<div class="cm-opportunity-timeline" aria-label="Ba mốc giờ"><div><strong>'+time(first.actBy)+'</strong><small>Muộn nhất để đổi lịch</small></div>'+
    '<div><strong>'+time(first.keep.start)+'</strong><small>Bắt đầu việc chính</small></div>'+
    '<div><strong>'+esc(target.dueTime)+'</strong><small>Hạn chót</small></div></div>'+
    '<p><strong>Nếu đổi được '+esc(first.mover.title)+'</strong> từ '+range(first.old)+' sang '+range(first.move)+
    ', bạn giữ được '+range(first.keep)+' cho việc chính. Không đụng các khung còn lại.</p>'+
    act('Xem cách đổi','open-decision-window','class="primary" '+idAttr(target.id))+
    (sample?act('Nếu để qua '+time(first.actBy)+'?','replay-decision-window',idAttr(target.id)+' data-cutoff="'+first.actBy+'"'):'')+
    '<div data-decision-replay role="status"></div><div data-decision-body></div></section>';
}
function decisionReview(el,p,day){
  const host=el.closest('[data-opportunity]');
  if(!host)return;
  const target=host.querySelector('[data-decision-body]'),deal=decisionWindow(p,el.dataset.id);
  if(deal?.mode!=='trade'){
    target.textContent='Lịch hoặc thời điểm đã đổi; không còn phương án vừa hiện. Chưa đổi lịch.';
    return;
  }
  target.innerHTML='<p>Chỉ đổi lịch trong Sổ; Sổ không báo người khác hay xin phép thay bạn.</p>'+
    deal.paths.slice(0,3).map(x=>form('apply-decision-window',idAttr(deal.target.id))+
      '<p><b>Dời '+esc(x.mover.title)+'</b> · '+range(x.old)+' → '+range(x.move)+'</p>'+
      '<p><b>Giữ '+esc(deal.target.title)+'</b> · '+range(x.keep)+'. Đổi chậm nhất '+time(x.actBy)+'.</p>'+
      '<label><input type="checkbox" name="consent"> Tôi có quyền dời khung này.</label>'+submit('Áp dụng hai thay đổi')+err+'</form>').join('');
  [...target.querySelectorAll('form')].forEach((f,i)=>{
    const {old,move,keep,actBy}=deal.paths[i];
    decisionDraft.set(f,{type:'cm-decision-window',day,id:deal.target.id,stamp:p.stamp,old,move,keep,actBy});
  });
  return show(target.querySelector('input'));
}
function lastStarts(p){
  if(p.rest||!p.declared)return [];
  return p.items.filter(t=>t.deadlineMinute!==null&&!t.deadlinePassed&&!t.blocks.length&&!t.blockedBy&&
    t.remaining>0).map(t=>{
    const margin=p.free.flatMap(w=>{
      const end=Math.min(w.end,t.deadlineMinute),start=end-t.remaining;
      return start>=w.start?[{start,end}]:[];
    }).at(-1);
    return {t,margin};
  }).filter(x=>x.margin).sort((a,b)=>a.margin.start-b.margin.start);
}
function lastStart(p){
  const first=lastStarts(p)[0];
  if(!first)return '';
  const {t,margin}=first;
  return '<section class="cm-protected"><h3>Giờ bắt đầu muộn nhất</h3><p><strong>'+esc(t.title)+'</strong> · cần '+dur(t.remaining)+
    ' trước '+esc(t.dueTime)+'. Nếu làm trong một phiên và giữ nguyên lịch, khung muộn nhất là <strong>'+range(margin)+'</strong>.</p>'+
    '<p>Đây là giờ bắt đầu, không phải giờ đến hạn.</p>'+
    act('Xem khung '+range(margin),'open-last-start',idAttr(t.id)+' data-start="'+margin.start+'" data-end="'+margin.end+'"')+'</section>';
}
function protectedWork(p,names,draft=false){
  const key=p.items.filter(t=>t.priority==='Cao'||t.goal);
  if(!key.length)return '';
  const proposals=new Map(p.proposals.map(b=>[b.id,b]));
  return '<section class="cm-protected" aria-label="Việc quan trọng và mục tiêu">'+
    '<h3>Giờ cho việc quan trọng</h3>'+
    '<p>Chỉ tính giờ đã giữ'+(draft?' và đề xuất được chọn.':'; chưa tính là đã làm xong.')+'</p>'+
    '<ul>'+key.map(t=>{
      const b=draft?proposals.get(t.id):null;
      const goal=names.get(t.goal);
      const times=t.blocks.filter(x=>x.end>p.elapsedBefore&&x.end<=(t.deadlineMinute??1440)&&!t.deadlinePassed&&(!t.dueTime||p.day<=t.due)).map(range);
      const unknown=t.remaining===null;
      return '<li data-protected-id="'+esc(t.id)+'" data-kept="'+t.reserved+'" data-need="'+(t.remaining??'')+'"'+
        (b?' data-extra="'+(b.end-b.start)+'" data-offer="'+range(b)+'"':'')+' data-held="'+esc(times.join(' · '))+'">'+
        '<strong>'+esc(t.title)+'</strong>'+(goal?' <small>→ '+esc(goal)+'</small>':'')+
        (t.blockedBy?' <small>· Làm sau '+esc(names.get(t.blockedBy)??'việc liên kết')+'</small>':'')+
        '<div data-protected-note>'+esc(coverageText(t.reserved+(b?b.end-b.start:0),unknown?null:t.remaining,[...times,...(b?[range(b)]:[])]))+'</div></li>';
    }).join('')+'</ul></section>';
}
function coverageText(held,need,times){
  const detail=times.length?' · '+times.join(' · '):'';
  if(need===null)return (held?'Có '+dur(held):'Chưa giữ giờ')+'; chưa biết thời lượng cần'+detail;
  if(held>=need)return 'Đủ '+dur(need)+' theo ước tính'+detail;
  return (held?'Còn thiếu '+dur(need-held):'Chưa có khung · cần '+dur(need))+detail;
}
globalThis.document?.addEventListener?.('change',e=>{
  if(!e.target.matches?.('.cm-preview input[name=slot]'))return;
  const section=e.target.closest('.cm-preview');
  const selected=new Set([...section.querySelectorAll('input[name=slot]:checked')].map(x=>x.dataset.id));
  for(const row of section.querySelectorAll('[data-protected-id]')){
    const {protectedId,kept,need,extra,offer,held}=row.dataset,add=offer&&selected.has(protectedId);
    row.querySelector('[data-protected-note]').textContent=coverageText(Number(kept)+(add?Number(extra):0),
      need===''?null:Number(need),[held,add?offer:''].filter(Boolean));
  }
});
function pressureReview(p,names,nowDate){
  const unplaced=p.items.filter(t=>(t.priority==='Cao'||t.goal)&&t.remaining>t.reserved&&
    !p.proposals.some(b=>b.id===t.id));
  if(!unplaced.length)return '';
  const describe=t=>{
    const need=t.remaining-t.reserved;
    const free=p.free.map(w=>Math.max(0,Math.min(t.deadlineMinute??1440,w.end)-w.start));
    const total=free.reduce((a,b)=>a+b,0),longest=Math.max(0,...free);
    const key=t.dueTime&&(t.deadlinePassed||p.day>t.due)?'Đã qua hạn hoặc ngày này nằm sau hạn.':
      !p.declared?'Chưa đặt giờ rảnh.':
      t.blockedBy?'Cần làm trước: '+(names.get(t.blockedBy)??'việc liên kết')+'.':
      total<need?'Còn thiếu ít nhất '+dur(need-total)+(t.deadlineMinute!==null?' trước '+t.dueTime:'')+'.':
      longest<need?'Còn '+dur(total)+' trống, nhưng khung liền dài nhất chỉ '+dur(longest)+'.':
      t.block?'Đã giữ một phần; cần thêm '+dur(need)+'.':
      'Có khung đủ dài, nhưng đề xuất hiện tại đã dùng giờ đó cho việc khác.';
    return '<li><strong>'+esc(t.title)+'</strong> · Cần thêm '+dur(need)+'. '+esc(key)+
      (!t.block&&!t.blockedBy&&p.declared&&!p.rest&&p.day>=today(nowDate)&&longest>=need&&
        !(t.dueTime&&(t.deadlinePassed||p.day>t.due))?'<div>'+act('Thử dành giờ cho việc này','priority-preview',idAttr(t.id))+'</div>':'')+'</li>';
  };
  return '<section class="cm-protected" data-pressure><h3>Việc quan trọng còn thiếu giờ</h3><ul>'+
    unplaced.map(describe).join('')+'</ul><p>Đây là thời lượng dự kiến, không phải kết luận bạn sẽ trễ.</p></section>';
}
function tradeReview(p,names){
  const picked=p.proposals.find(b=>b.id===p.protectedId);
  return '<section class="cm-protected" data-trade><h3>'+esc(names.get(p.protectedId))+' · '+range(picked)+'</h3>'+
    '<p>Chỉ đổi lịch đề xuất; mọi giờ đã xác nhận giữ nguyên.</p>'+
    (p.trade.length?'<ul>'+p.trade.map(x=>'<li>'+esc(x.t?.title??names.get(x.before.id))+' · '+range(x.before)+' → '+
      (x.after?range(x.after):'Chưa có giờ trong đề xuất này')+'</li>').join('')+'</ul>':'')+
    act('Về lịch đề xuất ban đầu','preview')+'</section>';
}
function preview(s,p,names,now,nowDate,rationale=''){
  const deadline=p.items.find(t=>!t.block&&!t.blockedBy&&t.remaining>0&&
    t.largestBeforeDeadline!==null&&t.remaining>t.largestBeforeDeadline&&t.remaining<=p.largest);
  const captured=p.items.find(t=>t.dueTime&&t.deadlinePassed&&!t.block);
  const why=deadline?
    '<p>“'+esc(deadline.title)+'” cần '+dur(deadline.remaining)+' nhưng trước '+esc(deadline.dueTime)+
      ' không có khung trống dài như vậy. Có thể tự chia nếu tổng giờ trước hạn đủ.</p>':
    captured?'<p>Không xếp sau hạn của “'+esc(captured.title)+'”.</p>':'';
  const reason=p.day<now?'Ngày đã qua.':p.rest?'Ngày nghỉ.':!p.declared?'Đặt giờ rảnh trước khi xếp.':p.day===now&&s.timer?'Đang trong phiên. Kết thúc phiên rồi xem lại.':
    !p.free.length?'Không còn giờ trống.':p.items.every(x=>x.blocks.length)?'Các việc đã có ít nhất một khung. Dùng “Thêm khung” để xếp tiếp một phần còn thiếu.':
    'Chưa có việc chưa xếp vừa một khung. Kiểm tra thời lượng, việc cần làm trước và độ dài khoảng trống. Có thể tự xếp từng phần.';
  return '<section class="cm-preview" tabindex="-1"><h3>Lịch đề xuất · '+dateVN(p.day)+'</h3>'+
    (p.protectedId?tradeReview(p,names):pressureReview(p,names,nowDate))+
    (rationale?'<p role="status">'+esc(rationale)+'</p>':'')+
    (!p.proposals.length?'<p>'+reason+'</p>'+why+protectedWork(p,names)+act('Đóng','reject'):form('accept')+
    '<p>'+p.proposals.length+'/'+p.unassigned+' việc chưa có giờ được đề xuất. Các giờ dưới đây giữ nguyên cho đến khi bạn yêu cầu xếp lại. Bỏ chọn những khung bạn không muốn giữ.</p>'+why+
    p.proposals.map(b=>{
      const t=p.items.find(x=>x.id===b.id);
      return '<label><input type="checkbox" name="slot" checked '+idAttr(b.id)+' data-start="'+b.start+'" data-end="'+b.end+'"><b>'+range(b)+'</b><span>'+
        esc(names.get(b.id))+(t?.deadlineMinute!==null&&t?.dueTime?'<small>Hạn '+esc(t.dueTime)+'</small>':'')+'</span></label>';
    }).join('')+
    protectedWork(p,names,true)+'<div class="cm-actions">'+submit('Áp dụng lịch')+act('Bỏ đề xuất','reject')+'</div>'+err+'</form>')+'</section>';
}
function slotEditor(p,t,replace){
  const slots=p.blocks.filter(b=>!replace||b.start!==replace.start);
  const occupied=slots.map(b=>({...b,title:p.items.find(x=>x.id===b.id)?.title??'Khung đã giữ'}));
  const limits={windows:p.windows,occupied,earliest:p.elapsedBefore,cutoff:t.deadlineMinute??1440,
    minutes:replace?replace.end-replace.start:t.remaining===null?null:Math.max(0,t.remaining-t.reserved)||null};
  return '<div class="cm-slot-editor" data-slot-options="'+esc(JSON.stringify(limits))+'">'+inputs(replace??t.proposal??{})+
    '<p data-slot-note role="status">'+(limits.minutes?'Chọn giờ bắt đầu. Sổ tự tính '+dur(limits.minutes)+'; có thể chỉnh ô Đến để chia phiên.':'Chưa có số phút cần xếp. Chọn cả hai mốc hoặc bổ sung ước tính.')+
    '</p><button type="button" data-slot-fit hidden></button></div>';
}
function inputMinute(value,end=false){
  if(!/^\d{2}:\d{2}$/.test(value))return null;
  const [h,m]=value.split(':').map(Number),n=h*60+m;
  return end&&n===0?1440:n;
}
function refreshSlot(editor,recalculate=false){
  const o=JSON.parse(editor.dataset.slotOptions),start=editor.querySelector('[name=start]'),end=editor.querySelector('[name=end]');
  const note=editor.querySelector('[data-slot-note]'),fit=editor.querySelector('[data-slot-fit]');
  const a=inputMinute(start.value);
  fit.hidden=true;
  if(a===null){if(recalculate&&o.minutes)end.value='';note.textContent='Chọn giờ bắt đầu.';return;}
  const inferred=recalculate&&o.minutes ? a+o.minutes:null;
  if(inferred!==null)end.value=inferred<=1440?time(inferred%1440):'';
  const b=inferred??inputMinute(end.value,true),overlap=o.occupied.filter(x=>b!==null&&a<x.end&&b>x.start);
  const reason=b===null?'Chọn giờ kết thúc.':b>1440?'Khung này vượt sang ngày sau.':
    a>=b?'Giờ kết thúc phải sau giờ bắt đầu.':a<o.earliest?'Giờ bắt đầu đã qua.':
    overlap.length?'Trùng giờ với '+overlap.map(x=>x.title+' ('+range(x)+')').join(', ')+'.':
    b>o.cutoff?'Khung này vượt giờ chót '+time(o.cutoff)+'.':
    !o.windows.some(w=>w.start<=a&&b<=w.end)?'Khung này nằm ngoài giờ rảnh hoặc đi qua giờ nghỉ.':'';
  const submit=editor.closest('form').querySelector('[type=submit]');
  submit.disabled=Boolean(reason);
  note.textContent=reason||'Khung '+range({start:a,end:b})+' · '+dur(b-a)+(o.minutes&&b-a<o.minutes?' · Còn '+dur(o.minutes-(b-a))+' chưa xếp.':'.');
  if(!reason||!o.minutes)return;
  for(const w of o.windows){
    let x=Math.max(w.start,a,o.earliest),last=Math.min(w.end,o.cutoff);
    for(const busy of [...o.occupied,{start:last,end:last}]){
      if(busy.end<=x)continue;
      if(x+o.minutes<=Math.min(busy.start,last)){
        fit.dataset.start=time(x);fit.textContent='Chọn '+range({start:x,end:x+o.minutes});fit.hidden=false;return;
      }
      x=Math.max(x,busy.end);
      if(x>=last)break;
    }
  }
}
globalThis.document?.addEventListener?.('input',e=>{
  const editor=e.target.closest?.('.cm-slot-editor');
  if(editor&&e.target.matches('[name=start],[name=end]'))refreshSlot(editor,e.target.name==='start');
});
globalThis.document?.addEventListener?.('click',e=>{
  const fit=e.target.closest?.('[data-slot-fit]');
  if(!fit||fit.hidden)return;
  const editor=fit.closest('.cm-slot-editor');
  editor.querySelector('[name=start]').value=fit.dataset.start;
  refreshSlot(editor,true);
  editor.querySelector('[name=start]').focus();
});
function blockControls(p,t){
  if(!p.declared||p.rest||!p.capacity||t.dueTime&&(t.deadlinePassed||p.day>t.due))return '';
  const id=idAttr(t.id);
  const cutoff=t.deadlineMinute===null?'':' Kết thúc trước hoặc đúng '+esc(t.dueTime)+'.';
  const editing=t.blocks.filter(b=>b.end>p.elapsedBefore).map(b=>
    '<details data-cm-editor="edit-block" data-replace-start="'+b.start+'"><summary aria-label="Đổi khung '+range(b)+' của '+esc(t.title)+'">Đổi '+range(b)+'</summary>'+
    form('save-block',id+' data-replace-start="'+b.start+'"')+slotEditor(p,t,b)+
    '<p>Chỉ đổi khung này; giữ các khung còn lại.'+cutoff+'</p>'+submit('Lưu giờ mới')+err+'</form></details>').join('');
  const adding=p.free.length&&(t.freeBeforeDeadline===null||t.freeBeforeDeadline>0)?
    '<details data-cm-editor="block"><summary>'+(t.blocks.length?'Thêm khung':'Xếp giờ')+'</summary>'+
    form('save-block',id+(t.blocks.length?' data-append="true"':''))+slotEditor(p,t)+
    '<p>Có thể xếp từng phần và thêm khung sau.'+
    (cutoff||' 00:00 ở ô kết thúc nghĩa là hết ngày.')+'</p>'+
    submit('Lưu khung giờ')+err+'</form></details>':'';
  return adding+editing;
}
function task(p,t,names,now){
  const id=idAttr(t.id),prior=names.get(t.blockedBy),goal=names.get(t.goal);
  const meta=[t.priority==='Cao'?'Ưu tiên cao':'',t.due?(t.deadlinePassed?'Quá hạn ':'Hạn ')+(t.dueTime?t.dueTime+' · ':'')+dateVN(t.due):'',t.estimate?'Dự kiến '+dur(t.estimate):'',t.actual?'Đã tập trung '+dur(t.actual):t.seconds?'Đã tập trung dưới 1 phút':'',t.actualUnknown?'Thiếu dữ liệu tập trung':'',t.overrun?'Đã hết dự toán':''].filter(Boolean);
  const has=t.blocks.length>0, left=t.reserved, partial=has&&t.remaining>left;
  const held=has?'<span class="cm-held'+(partial?' cm-partial':'')+'">Còn giữ '+dur(left)+(t.deadlineMinute!==null?' trước hạn':'')+
    (t.remaining!=null?' / '+dur(t.remaining)+' cần':'')+'</span>':'';
  const note=!has?'': partial?'Chưa xếp đủ, còn '+dur(t.remaining-left)+'.':!left&&!t.lateReservations.length?'Các khung đã qua.':
    t.remaining==null?'Chưa biết số phút cần nên chưa thể nói lịch đã đủ.':'';
  const timing=t.dueTime&&(t.deadlinePassed||p.day>t.due)?'Không xếp thêm sau hạn. Sửa hạn nếu kế hoạch thực tế đã đổi.':
    t.freeBeforeDeadline!==null&&t.remaining>0&&t.remaining-t.reserved>t.freeBeforeDeadline?
      'Còn '+dur(t.freeBeforeDeadline)+' trống trước hạn; thiếu ít nhất '+dur(t.remaining-t.reserved-t.freeBeforeDeadline)+'.':
    t.largestBeforeDeadline!==null&&t.remaining>t.largestBeforeDeadline&&!has?
      'Trước hạn còn '+dur(t.freeBeforeDeadline)+' trống, khung dài nhất '+dur(t.largestBeforeDeadline)+'. Có thể tự chia việc.':'';
  return '<article class="cm-task" tabindex="-1" data-cm-task="'+esc(t.id)+'">'+
    (goal?button(esc(goal),'task-plan',idAttr(t.goal)+' class="cm-plain"'):'')+
    '<div class="cm-name"><h3>'+esc(t.title)+'</h3>'+held+'</div>'+
    (meta.length?'<p>'+esc(meta.join(' · '))+'</p>':'')+
    (t.blockedBy?'<p class="cm-warn">Làm trước: '+esc(prior||'việc liên kết')+'</p>':'')+
    (note?'<p class="cm-warn">'+note+'</p>':'')+
    (t.lateReservations.length?'<p class="cm-warn">'+t.lateReservations.length+' khung vượt hạn. Được giữ nguyên, chỉ đổi hoặc gỡ theo lựa chọn của bạn.</p>':'')+
    (timing?'<p class="cm-warn">'+timing+'</p>':'')+
    '<div class="cm-tools"><details data-cm-editor="remaining"><summary>'+(t.remaining?'Còn '+dur(t.remaining):'Ước tính còn lại')+'</summary>'+
    form('save-remaining',id)+'<label>Phút còn cần trong ngày<input name="minutes" type="number" inputmode="numeric" min="1" max="1440" required value="'+(t.remaining??'')+'"></label>'+
    '<div class="cm-actions">'+submit('Lưu ước tính')+(t.override?act('Dùng dự kiến gốc','reset',id):'')+'</div>'+err+'</form></details>'+
    blockControls(p,t)+
    (p.day===now?button('Tập trung','focus-for',id):'')+
    (t.period==='once'?button('Hẹn lại','tt-move',id):'')+button('Sửa','edit',id)+'</div></article>';
}

export function chapMenhPage(s,d=new Date(),planning={}){
  const now=today(d),day=legal(planning.cmDay)?planning.cmDay:now;
  const mode=Object.hasOwn(modes,planning.cmView)?planning.cmView:'day';
  const open='<div class="cm-plan" data-day="'+day+'">'+navigation(day,mode);
  if(mode!=='day')return open+period(s,day,mode,d)+(mode==='week'?templates(s,day,d)+quanMenhDoor():'')+'</div>';
  const p=snapshotPlan(s,day,d),names=new Map(s.tasks.map(t=>[t.id,t.title])),past=day<now;
  const title=(day===now?'Hôm nay · ':'')+weekday(day)+', '+dateVN(day);
  const capacity=p.declared?dur(p.capacity):'Chưa đặt';
  const demand=p.items.length?(p.minutes?dur(p.minutes)+countUnknown(p):p.unknown+' việc chưa rõ thời lượng'):'Chưa có việc cần xếp';
  const work=past?'':'<p class="cm-demand"><b>'+(p.minutes?'Còn cần ':'')+esc(demand)+'</b>'+(p.shortage&&!p.rest?' <span class="cm-warn">· Thiếu ít nhất '+dur(p.shortage)+'</span>':'')+'</p>';
  const urgent=p.items.filter(deadlineTrouble).length;
  const deadlineStatus=!past&&urgent?'<p class="cm-warn">'+urgent+' việc có hạn cần xem lại. Giờ trống sau hạn không giúp xếp các việc này.</p>':'';
  const readout=card('Quỹ cả ngày',capacity)+card('Đã xếp',dur(p.planned))+card('Tập trung',durationSeconds(p.actualSeconds))+
    (past?'':card('Giờ trống còn lại',p.rest?'Nghỉ':dur(p.freeMinutes)));
  return open+'<div class="cm-day" data-stamp="'+esc(p.stamp)+'"><h2>'+title+'</h2>'+
    (!past&&sampleRecoveryDay(s)>day?'<section class="cm-protected"><h3>Lịch đã kín, rồi có việc đột xuất</h3><p>Xem cách giữ khung cho việc chính mà không dời cuộc hẹn với nhóm. Chỉ với lịch mẫu.</p>'+
      act('Thử xử lý lịch bị vỡ','sample-recovery','data-day="'+sampleRecoveryDay(s)+'"')+'</section>':'')+
    (!past?decisionCard(s,p):'')+'<div class="cm-cards">'+readout+'</div>'+work+deadlineStatus+
    (p.actualUnknown?'<p>'+p.actualUnknown+' phiên chưa rõ thời lượng, chưa cộng vào tổng.</p>':'')+
    (p.actualFallback?'<p class="detail">'+p.actualFallback+' phiên không đủ dấu để chia theo ngày, vẫn ghi vào ngày kết thúc.</p>':'')+
    '<div class="cm-columns"><div>'+schedule(s,p,now,names,d)+
    (!past?chapMenhInsight(s,day,d):'')+'</div><div>'+
    (!past?lastStart(p)+protectedWork(p,names)+capture(day,planning,d):'')+
    (p.items.length?p.items.map(t=>task(p,t,names,now)).join(''):'')+
    (past?button('Xem việc đã hoàn thành','journey-tab','data-id="done"'):'')+
    '</div></div></div></div>';
}

function readTimes(row){
  const parse=name=>{
    const value=row.querySelector('input[name="'+name+'"]').value;
    const [h,m]=value.split(':').map(Number);
    return h*60+m;
  };
  const start=parse('start'),end=parse('end');
  return {start,end:end===0?1440:end};
}
// Release is an explicit second action. Drafts live only with the form and
// cannot survive a tab/save/profile repaint or adopt a newer revision.
const releaseDraft=new WeakMap();
const yieldDraft=new WeakMap();
const proposalDraft=new WeakMap();
const readWindows=(f,source)=>source==='clear'?null:source==='none'?[]:
  [...f.querySelectorAll('.cm-hours')].map(readTimes);
const windowInputs=f=>[...f.querySelectorAll('.cm-hours input')].map(i=>i.value).join('|');
function discardRelease(f){
  releaseDraft.delete(f);
  f.querySelector('.cm-release')?.remove();
}
function previewRelease(f,state,action,slots){
  discardRelease(f);
  releaseDraft.set(f,{action,typed:windowInputs(f)});
  const proposed=action.windows===null?'Bỏ khai báo giờ rảnh.':!action.windows.length?'Không rảnh cả ngày.':
    [...action.windows].sort((a,b)=>a.start-b.start).map(range).join(' · ');
  const titles=new Map(state.tasks.map(t=>[t.id,t.title]));
  const html='<section class="cm-release" tabindex="-1"><h3>Xem trước khi đổi giờ</h3>'+
    '<p><strong>Giờ rảnh mới:</strong> '+proposed+'</p><p>Gỡ đúng '+slots.length+
    ' khung không còn nằm trong giờ rảnh. Việc, tiến độ và các khung phù hợp được giữ.</p>'+
    '<ul>'+slots.map(b=>'<li><time>'+range(b)+'</time> · '+esc(titles.get(b.id)||'Việc không còn trong sổ')+'</li>').join('')+'</ul>'+
    '<div class="cm-actions">'+act('Lưu và gỡ '+slots.length+' khung','confirm-release','class="primary"')+
    act('Giữ lịch cũ','cancel-release')+'</div></section>';
  f.querySelector('.cm-error').insertAdjacentHTML('beforebegin',html);
  show(f.querySelector('.cm-release'));
}
function show(node){
  if(!node)return;
  if(node.tagName==='DETAILS')node.open=true;
  const target=node.matches('details')?node.querySelector('input')||node.querySelector('summary'):node;
  target?.focus({preventScroll:true});
  node.scrollIntoView({block:'nearest'});
}
export async function chapMenhEvent(el,{state,planning,dispatch,refresh,notify}){
  const {cm,id}=el.dataset,box=el.closest('.cm-plan'),f=el.closest('form');
  const d=new Date(),now=today(d),day=el.dataset.day||box?.dataset.day||now;
  const fail=message=>{
    const target=f?.querySelector('.cm-error');
    if(target){target.textContent=message;target.scrollIntoView({block:'nearest'});}
    else notify(message);
  };
  if(!legal(day))return fail('Chọn ngày hợp lệ.');
  const go=(date,mode='day')=>{
    if(!legal(date))return fail('Chọn ngày hợp lệ.');
    planning.cmDay=date;
    planning.cmView=mode;
    refresh();
  };
  if(cm==='desk-book'){
    if(!el.closest('[data-desk-decision]')||el.disabled||day!==now)return;
    const {start,end,stamp,previewAt}=el.dataset;
    el.disabled=true;
    try {
      return await dispatch({type:'cm-apply',day,stamp,previewAt:Number(previewAt),
        proposals:[{id,start:Number(start),end:Number(end)}]});
    } finally {el.disabled=false;}
  }
  if(cm==='desk-decision-window'){
    go(now);
    const opportunity=document.querySelector('.cm-plan[data-day="'+now+'"] [data-opportunity]');
    if(!opportunity)return notify('Lựa chọn cũ đã thay đổi. Xem Quỹ giờ hiện tại.');
    opportunity.querySelector('h3')?.focus({preventScroll:true});
    opportunity.scrollIntoView({block:'start',behavior:'instant'});
    return;
  }
  if(cm==='open-decision-window')return decisionReview(el,snapshotPlan(state,day,d),day);
  if(cm==='replay-decision-window'){
    if(state.profile?.name!=='Lữ khách · lịch mẫu'||id!=='sample-choice-main')return;
    const p=snapshotPlan(state,day,d),elapsed=Math.max(p.elapsedBefore,Number(el.dataset.cutoff)+1);
    const result=decisionWindow(p,id,elapsed);
    const note=el.closest('[data-opportunity]').querySelector('[data-decision-replay]');
    note.textContent=result?.mode==='none'?'Giả sử bây giờ là '+time(elapsed)+
      ': không còn cách dời việc ngắn mà vẫn mở được một giờ liền cho việc chính. Chưa đổi giờ hay lịch của bạn.':
      'Giả sử bây giờ là '+time(elapsed)+': phương án ban đầu đã đổi. Không thay đổi lịch.';
    return;
  }
  if(cm==='open-last-start'){
    const option=lastStarts(snapshotPlan(state,day,d)).find(x=>x.t.id===id);
    if(!option||option.margin.start!==Number(el.dataset.start)||option.margin.end!==Number(el.dataset.end)){
      go(day);
      return notify('Giờ trống đã đổi. Hãy xem lại khung mới.');
    }
    const item=[...box.querySelectorAll('[data-cm-task]')].find(x=>x.dataset.cmTask===id);
    const draft=item?.querySelector('[data-cm-editor="block"]');
    if(!draft)return;
    draft.open=true;
    const start=draft.querySelector('[name=start]'),end=draft.querySelector('[name=end]');
    start.value=time(Number(el.dataset.start));
    start.dispatchEvent(new Event('input',{bubbles:true}));
    end.value=time(Number(el.dataset.end)%1440);
    end.dispatchEvent(new Event('input',{bubbles:true}));
    return show(draft);
  }
  if(cm==='open-interruption'){
    go(now);
    const host=document.querySelector('.cm-plan[data-day="'+now+'"] .cm-interruption');
    if(host)return show(host);
    return notify('Không có khung sắp tới để điều chỉnh.');
  }
  if(cm==='sample-recovery'){
    if(sampleRecoveryDay(state)!==day)return;
    go(day);
    const host=document.querySelector('.cm-plan[data-day="'+day+'"] .cm-interruption');
    if(host){
      host.open=true;
      host.querySelector('form[data-cm="interruption-preview"] button[type="submit"]')?.click();
    }
    return;
  }
  if(cm==='mode')return go(day,el.dataset.view);
  if(cm==='today')return go(now);
  if(cm==='date')return go(f.elements.day.value,planning.cmView);
  if(cm==='goto')return go(day,planning.cmView);
  if(cm==='day')return go(day);
  if(cm.startsWith('template-')){
    const details=el.closest('.cm-template'),review=details?.querySelector('.cm-template-review');
    if(!review)return;
    const issue=message=>{
      const node=f?.querySelector('.cm-error')??details.querySelector(':scope > .cm-error');
      if(node)node.textContent=message;
      else notify(message);
    };
    if(cm==='template-cancel'){
      review.replaceChildren();
      return show(details.querySelector('summary'));
    }
    const w=weekHours(state,day,d);
    if(w.stamp!==details.dataset.templateStamp)return issue('Tuần đã đổi. Hãy mở lại để xem đúng giờ.');
    const config=templatePreviews[cm];
    if(config){details.querySelector(':scope > .cm-error').textContent='';return reviewTemplate(details,w,config,day);}
    const draft=templateDraft.get(f);
    if(cm!=='template-confirm'||!draft||draft.day!==day||draft.stamp!==w.stamp)return issue('Hãy mở xem trước mới.');
    if(details.dataset.writing)return;
    details.dataset.writing='1';
    try{
      if(!applyPlan({...state},draft,d))return issue('Mẫu đang lưu không thay đổi.');
      if(!await dispatch(draft))return issue('Chưa lưu. Hãy mở lại tuần để xem giờ mới nhất.');
      return show(document.querySelector('.cm-plan[data-day="'+day+'"] .cm-template summary'));
    }catch(error){return issue(error.message);}
    finally{delete details.dataset.writing;}
  }
  if(cm==='new-window'){
    discardRelease(f);
    const list=f.querySelector('.cm-lines');
    if(list.children.length>=24)return fail('Tối đa 24 khoảng trong một ngày.');
    list.insertAdjacentHTML('beforeend',inputs({},true));
    return show(list.lastElementChild.querySelector('input'));
  }
  if(cm==='remove-window'){
    discardRelease(f);
    const line=el.closest('.cm-hours');
    line.remove();
    return show(f.querySelector('[data-cm="new-window"]'));
  }
  if(cm==='cancel-release'){
    discardRelease(f);
    return show(f.querySelector('button[type="submit"]'));
  }
  if(cm==='locate'){
    const row=[...box.querySelectorAll('[data-cm-task]')].find(x=>x.dataset.cmTask===id);
    return show(row);
  }
  if(cm==='reject'){
    box.querySelector('.cm-preview')?.remove();
    return show(box.querySelector('[data-cm="preview"]'));
  }
  if(['windows','remaining','block','edit-block','preview','priority-preview'].includes(cm)){
    if(!box)go(day);
    const active=box||document.querySelector('.cm-plan[data-day="'+day+'"]');
    if(!active)return;
    if(cm==='preview'||cm==='priority-preview'){
      const base=commitmentPreview(state,day,d);
      const alt=cm==='priority-preview'?protectDraft(state,day,d,id,base):null;
      const p=alt??base;
      const rationale=cm==='priority-preview'&&!alt?'Không tìm được cách dành đủ giờ mà vẫn giữ các đề xuất có hạn trong ngày. Lịch chưa đổi.':'';
      if(p.stamp!==active.querySelector('.cm-day')?.dataset.stamp)return fail('Kế hoạch đã thay đổi. Hãy mở lại ngày này.');
      active.querySelector('.cm-preview')?.remove();
      active.querySelector('.cm-sheet').insertAdjacentHTML('beforeend',preview(state,p,new Map(state.tasks.map(t=>[t.id,t.title])),now,d,rationale));
      const section=active.querySelector('.cm-preview');
      const acceptance=section.querySelector('form');
      if(acceptance)proposalDraft.set(acceptance,{previewAt:+d,stamp:p.stamp,protectedId:p.protectedId});
      return show(section);
    }
    const container=cm==='windows'?active:[...active.querySelectorAll('[data-cm-task]')].find(x=>x.dataset.cmTask===id);
    const editors=container?.querySelectorAll('[data-cm-editor="'+cm+'"]');
    const editor=cm==='edit-block'?[...(editors??[])].find(x=>x.dataset.replaceStart===el.dataset.replaceStart):editors?.[0];
    if(!editor)return fail('Chưa thể sửa mục này. Kiểm tra ngày làm và giờ rảnh.');
    return show(editor);
  }
  if(!box&&cm==='yield-tail'){
    go(day,'day');
    const page=document.querySelector('.cm-plan[data-day="'+day+'"]');
    const target=[...(page?.querySelectorAll('[data-cm="yield-tail"]')??[])].find(b=>
      b.dataset.id===id&&b.dataset.start===el.dataset.start);
    return target?chapMenhEvent(target,{state,planning,dispatch,refresh,notify}):
      fail('Khung không còn phần giờ có thể trả.');
  }
  if(!box)return;
  const stamp=box.querySelector('.cm-day')?.dataset.stamp;
  let payload;
  if(cm==='cancel-yield'){
    f.closest('.cm-yield-review')?.remove();
    return show(box.querySelector('[data-cm="yield-tail"]'));
  }
  if(cm==='yield-tail'){
    const p=snapshotPlan(state,day,d);
    if(p.stamp!==stamp)return fail('Lịch đã đổi. Hãy mở lại ngày này.');
    const b=p.yielding.find(x=>x.id===id&&x.start===Number(el.dataset.start));
    if(!b)return fail('Khung không còn phần giờ có thể trả.');
    const row=el.closest('li');
    box.querySelector('.cm-yield-review')?.remove();
    const name=state.tasks.find(t=>t.id===id)?.title??'Việc đã xong';
    row.insertAdjacentHTML('afterend','<li class="cm-yield-review"><div role="group">'+
      form('confirm-yield')+'<h3>Trả giờ về Quỹ giờ?</h3><p>'+esc(name)+' · Đã hẹn '+range(b)+'.</p>'+
      '<p>Trả tối đa <strong>'+range({start:b.from,end:b.end})+'</strong>; chỉ trả phần chưa qua lúc bạn xác nhận. Không tự xếp việc khác.</p>'+
      '<div class="cm-actions">'+submit('Trả giờ')+act('Giữ nguyên','cancel-yield')+'</div>'+err+'</form></div></li>');
    const draft=row.nextElementSibling.querySelector('form');
    yieldDraft.set(draft,{type:'cm-yield-tail',day,stamp,id:b.id,start:b.start,end:b.end,from:b.from});
    return show(draft.querySelector('button[type=submit]'));
  }
  if(cm==='edit-interruption'){
    const host=el.closest('.cm-interruption');
    const entry=host.querySelector('form[data-cm="interruption-preview"]');
    entry.hidden=false;
    host.querySelector('[data-interruption-result]').replaceChildren();
    return show(entry.querySelector('input'));
  }
  if(cm==='interruption-preview'){
    const host=f.closest('.cm-interruption');
    const {start,end}=readTimes(f);
    const p=snapshotPlan(state,day,d);
    if(stamp!==p.stamp)return fail('Lịch đã đổi. Mở lại ngày này.');
    if(day===now&&state.timer)return fail('Kết thúc phiên đang mở trước khi đổi lịch.');
    const value=f.elements.extra.value,extra=value===''?null:Number(value);
    return interruptionReview(host,disruptionOptions(p,start,end,extra),start,end,day,stamp,extra);
  }
  if(cm==='apply-decision-window'){
    const draft=decisionDraft.get(f);
    if(!draft||draft.stamp!==stamp||draft.day!==day)return fail('Phương án đã cũ, hãy xem lại.');
    if(!f.elements.consent.checked)return fail('Chưa đổi lịch: hãy xác nhận quyền dời khung.');
    payload={...draft,consent:true};
  }else if(cm==='interruption-commit'){
    const draft=interruptionDraft.get(f);
    const entry=f.closest('.cm-interruption').querySelector('[data-cm="interruption-preview"]');
    const typed=readTimes(entry);
    const value=entry.elements.extra.value,extra=value===''?null:Number(value);
    if(!draft||draft.stamp!==stamp||draft.day!==day||typed.start!==draft.from||typed.end!==draft.to||
      extra!==(draft.extra??null))
      return fail('Khoảng giờ đã đổi. Hãy xem lại trước khi áp dụng.');
    payload=draft;
  }else if(cm==='confirm-yield'){
    const draft=yieldDraft.get(f);
    if(!draft||draft.stamp!==stamp||draft.day!==day)return fail('Lịch đã đổi. Hãy chọn lại khung cần trả.');
    payload=draft;
  }else if(cm==='confirm-release'){
    const draft=releaseDraft.get(f);
    if(!draft||draft.action.day!==day||draft.action.stamp!==stamp||
       draft.typed!==windowInputs(f)){
      discardRelease(f);
      return fail('Ô giờ đã đổi. Chọn lại thao tác đổi giờ để xem các khung cần gỡ.');
    }
    payload=draft.action;
  }else if(cm==='clear'||cm==='none'||cm==='save-windows'){
    discardRelease(f);
    const windows=readWindows(f,cm);
    if(cm==='save-windows'&&!windows.length)return fail('Hãy thêm khoảng giờ hoặc chọn “Không rảnh cả ngày”.');
    payload={type:'cm-windows',windows};
    try{
      const p=snapshotPlan(state,day,d);
      if(p.stamp!==stamp)return fail('Lịch hoặc công việc đã đổi. Hãy mở lại ngày này.');
      const slots=windowConflicts(p,windows);
      if(slots.length){
        f.querySelector('.cm-error').textContent='';
        return previewRelease(f,state,{...payload,day,stamp,release:slots.map(({id,start})=>({id,start}))},slots);
      }
    }catch(error){return fail(error.message);}
  }else if(cm==='save-block'){
    payload={type:'cm-block',id,...readTimes(f)};
    if(f.dataset.append==='true')payload.append=true;
    if(f.dataset.replaceStart!==undefined)payload.replaceStart=Number(f.dataset.replaceStart);
  }else if(cm==='unblock')payload={type:'cm-unblock',id,start:Number(el.dataset.start)};
  else if(cm==='save-remaining'||cm==='reset')payload={type:'cm-remaining',id,minutes:cm==='reset'?null:Number(f.elements.minutes.value)};
  else if(cm==='accept'){
    const proposals=[...f.querySelectorAll('input[name="slot"]:checked')].map(({dataset:b})=>({id:b.id,start:Number(b.start),end:Number(b.end)}));
    if(!proposals.length)return fail('Chọn ít nhất một khung giờ hoặc bỏ đề xuất.');
    const draft=proposalDraft.get(f);
    if(!draft||draft.stamp!==stamp)return fail('Hãy chọn “Xem trước lịch” để tạo lại đề xuất.');
    if(draft.protectedId&&!proposals.some(b=>b.id===draft.protectedId))return fail('Giữ chọn việc chính hoặc quay về lịch ban đầu.');
    payload={type:'cm-apply',proposals,previewAt:draft.previewAt,...(draft.protectedId?{protectedId:draft.protectedId}:{})};
  }
  if(!payload)return;
  if(box.dataset.writing)return;
  box.dataset.writing='1';
  try{
    // A detached shallow root is enough: applyPlan replaces the plan tree
    // and never mutates tasks or the original rows. Validate locally for inline
    // feedback (especially inside the village dialog). The store MUST still
    // validate atomically against its latest revision.
    const action={...payload,day,stamp};
    try{
      if(!applyPlan({...state},action,d))return fail('Kế hoạch không thay đổi.');
    }catch(error){
      return fail(error.message);
    }
    if(await dispatch(action)){
      const page=document.querySelector('.cm-plan[data-day="'+day+'"]');
      if(!page)return;
      if(cm==='confirm-yield'){
        const audit=page.querySelector('.cm-yield-log');
        if(audit){audit.open=true;return show(audit.querySelector('summary'));}
      }
      const item=id&&[...page.querySelectorAll('[data-cm-task]')].find(x=>x.dataset.cmTask===id);
      const editor=cm==='save-block'?item?.querySelector('[data-cm-editor="block"] summary'):item?.querySelector('[data-cm-editor="remaining"] summary');
      show(editor||item||page.querySelector('[data-cm="preview"]')||page.querySelector('summary'));
    }else fail('Chưa lưu. Mở lại ngày này để xem kế hoạch mới nhất.');
  }finally{delete box.dataset.writing;}
}
