import {qmReviewCard} from './quan-menh-review.js';
import {quanMenhDoor} from './quan-menh-week.js';
import {consultationDoor} from './vd-consult-direct.js';
import {transferEntry} from './van-dao-transfer.js';
import {followPreferences} from './van-dao-follow.js';
import {thienCoView} from '../game/thien-co.js';
import {METHODS,lesson,feedback} from '../game/thien-co-learning.js';
import {worldEvidence} from '../game/thien-co-world.js';
import {canLinkFocus} from '../game/focus.js';
import {today,shiftDay} from '../game/tasks.js';
import {button,esc} from './markup.js';

const aims=[
  ['unsure','Chưa biết bắt đầu từ đâu'],
  ['space','Muốn dành thời gian cho việc quan trọng'],
  ['explore','Muốn thử điều chưa chắc'],
  ['continue','Muốn làm tiếp một việc đang dở']
];
const contexts=[
  ['required','Có phần tôi buộc phải làm'],
  ['enjoy','Có phần tôi thích làm'],
  ['capable','Tôi nghĩ mình làm được'],
  ['noChance','Tôi chưa có dịp thử'],
  ['busy','Tôi ít thời gian hoặc chưa đủ điều kiện']
];
const paceOptions=[['normal','Xem khi cần'],['small','Mẫu ngắn'],['solo','Tự thử, không dùng mẫu']];
const resultLabels={met:'Như dự tính',different:'Khác dự tính',unclear:'Chưa rõ',blocked:'Chưa đủ điều kiện để thử',skip:'Dừng, chưa thử'};
const methodName=id=>METHODS.find(m=>m.id===id)?.title??'Một lần thử';
const revAttr=v=>'data-rev="'+esc(v.rev??'')+'"';
const actionBtn=(text,action,v,extra='')=>button(text,action,revAttr(v)+' '+extra);
const dateLabel=day=>typeof day==='string'?day.split('-').reverse().join('/'):'';
const revision=v=>'<input type="hidden" name="rev" value="'+esc(v.rev??'')+'">';
const close=button('Khép lại','close');
const later=button('Để sau','close');
const choices=(v,items)=>items.map(([key,label])=>'<option value="'+esc(key)+'"'+(v===key?' selected':'')+'>'+esc(label)+'</option>').join('');
const check=(name,value,label,selected=false)=>'<label class="tc-check"><input type="checkbox" name="'+name+'" value="'+esc(value)+'"'+(selected?' checked':'')+'><span>'+esc(label)+'</span></label>';
const facts=entries=>'<dl class="tc-plan-facts">'+entries.map(([name,text])=>'<div><dt>'+esc(name)+'</dt><dd>'+esc(text)+'</dd></div>').join('')+'</dl>';
const list=items=>'<ul>'+items.map(x=>'<li>'+esc(x)+'</li>').join('')+'</ul>';

function header(compact){
  return '<header class="tc-hero'+(compact?' tc-hero-compact':'')+'"><div><span class="eyebrow">THÔN KHỞI NGUYÊN</span><h1>Thiên Cơ Đài</h1></div><div class="tc-sigil" aria-hidden="true"><b>機</b><small>QUAN</small><small>VẤN</small><small>THỬ</small><small>SOI</small></div></header>';
}
function worldCard(){
  return '<article class="tc-card tc-world-entry"><span class="eyebrow">BÊN DÒNG NƯỚC</span><h3>Phiến đá hai bờ</h3><p>Trong lòng phiến đá, một nhánh máng vòng xa hơn nhánh kia.</p>'+button('Xem phiến đá','tc-world-open')+'</article>';
}
export function tcLink(){
  return button('<b>Thiên Cơ</b><small>Một dịp để quan sát trong làng</small>','tc-open','class="tc-inline-link"');
}
function selectedTask(s,v){
  return v.status==='current'&&v.permission?.taskId?s.tasks.find(t=>t.id===v.permission.taskId):null;
}
function linkedFocus(s,task,d){
  return task&&!s.timer&&canLinkFocus(s,task,d)
    ?button('Bế quan cho việc này','focus-for','data-id="'+esc(task.id)+'"')
    :'';
}
function practical(v){
  // This doorway never reads task data to decide which action to offer.
  return '<section class="tc-section tc-now"><h2>Sổ hành trình</h2>'+
    '<div class="tc-actions">'+button('Làm tiếp việc đang dở','nav','data-target="tasks" class="primary"')+
    button('Mở Bế quan','nav','data-target="focus"')+'</div>'+
    (v.status==='off'&&!v.course?.plan&&!v.course?.history?.length?
      '<p class="detail">Trong Sổ, ghi hoặc sửa lời nhắc ngay dưới tên việc.</p>':'')+'</section>';
}
function statusCard(s,v,d,active){
  if(v.paused)return '<section class="tc-section"><h2>Thiên Cơ đang nghỉ</h2><p>Đã ngừng xem Sổ. Bạn vẫn chơi được ở phiến đá.</p>'+actionBtn('Mở lại Thiên Cơ','tc-resume',v)+'</section>';
  if(v.status!=='current'){
    const note={
      retracted:'Đã rút gợi ý và ngừng xem Sổ. Lựa chọn trước đây vẫn còn trong dữ liệu riêng.',
      stale:'Đã hết hạn dùng lựa chọn cũ. Thiên Cơ không xem tiếp Sổ.',
      missing:'Việc đã chọn không còn trong Sổ. Thiên Cơ không xem việc khác.'
    }[v.status];
    if(active&&!note)return '';
    const actions='<div class="tc-actions">'+actionBtn('Tự chọn cách thử','tc-methods',v)+
      actionBtn(v.status==='off'?'Nhờ gợi ý':'Xin gợi ý mới','tc-context',v)+'</div>';
    if(note)return '<section class="tc-section"><p>'+esc(note)+'</p>'+
      (active?'':'<details class="tc-fold"><summary>Mở lại các lựa chọn</summary>'+actions+'</details>')+'</section>';
    return '<section class="tc-section"><h2>Muốn thử một cách khác?</h2>'+actions+
      '<p class="detail">Thiên Cơ chỉ xem việc trong Sổ khi bạn cho phép.</p></section>';
  }
  const perm=v.permission,task=selectedTask(s,v),method=v.method,door=consultationDoor(v);
  const expires=dateLabel(shiftDay(perm.day,6));
  const label=door?.kind==='agenda'?'Xem ngày làm và hạn':door?.kind==='world'?'Xem một lượt ở Phiến đá':
    door?.kind==='resume'?(task?'Ghi lời nhắc cho việc này':'Mở Sổ hành trình'):'';
  const entry=door?(door.kind==='resume'&&!task
    ?button(label,'nav','data-target="tasks" class="primary"'):actionBtn(label,'tc-consult-direct',v,'class="primary"')):'';
  const status='<section class="tc-section"><span class="eyebrow">QUAN MỆNH</span>'+
    '<h2>'+esc(door?.title??(method?methodName(method):'Chưa đủ thông tin để gợi ý'))+'</h2>'+
    (task?'<p>Việc đã chọn: <strong>'+esc(task.title)+'</strong></p>':'')+
    '<div class="tc-actions">'+entry+
    (!active&&method?actionBtn('Tự thiết kế phép thử','tc-consult-advanced',v):'')+
    (method?actionBtn('Không hợp với tôi','tc-reject-confirm',v,'data-id="'+esc(method)+'"'):'')+'</div>'+
    '<details class="tc-fold"><summary>'+(method?'Vì sao có gợi ý này?':'Xem thông tin đang dùng')+'</summary>'+
    '<div class="tc-panes"><article><h3>Bạn đã chọn</h3>'+list(v.reported)+'</article>'+
    '<article><h3>Sổ hành trình</h3>'+(task?list(v.observed):'<p>Không xem Sổ.</p>')+'</article>'+
    '<article><h3>Chưa biết</h3><p>'+esc(v.unknown)+'</p></article></div>'+
    (method?'<p>'+esc(v.why)+'</p><p>'+esc(v.hypothesis)+'</p><p>'+esc(v.question)+'</p>':'')+
    (task?'<p class="detail">'+esc(v.source)+'</p>':'')+'</details>'+
    '<p class="detail">'+(task?'Được xem tiến độ và số phiên đến hết ':'Dùng lựa chọn này đến hết ')+esc(expires)+'.</p>'+
    '<div class="tc-actions">'+(!active?actionBtn('Tự chọn cách thử','tc-methods',v)+actionBtn('Đổi hoàn cảnh','tc-context',v):'')+
    actionBtn('Xóa lựa chọn và rút quyền','tc-detach',v)+'</div></section>';
  return active?'<details class="tc-private"><summary>Gợi ý và quyền đang dùng</summary>'+status+'</details>':status;
}
function planMarkup(s,v,d){
  const p=v.course.plan;
  const task=p.taskId===v.permission?.taskId?selectedTask(s,v):null;
  return '<section class="tc-section tc-plan"><span class="eyebrow">ĐANG THỬ · '+esc(dateLabel(p.day))+'</span><h2>'+esc(methodName(p.method))+'</h2>'+
    facts([['Dự định',p.action],['Điều muốn kiểm tra',p.criterion]])+
    (task?'<p>Việc đã chọn: '+esc(task.title)+'</p>':'')+
    '<div class="tc-actions">'+linkedFocus(s,task,d)+actionBtn('Ghi kết quả','tc-review',v,'class="primary"')+
    actionBtn('Bỏ lần thử này','tc-plan-cancel-confirm',v)+'</div>'+
    '<p class="detail">Không có hạn. Kết quả ở đây được ghi riêng với việc trong Sổ.</p></section>';
}
function historyMarkup(v){
  const h=v.course.history,latest=h.at(-1),f=feedback(latest);
  const prior=h.slice(0,-1).reverse().find(a=>a.method===latest.method&&a.result!=='skip');
  const receipt=(r,i)=>r.receipt?'<details class="tc-receipt"><summary>Xem ba dòng đã lưu</summary>'+
    facts([['Dự định',r.receipt.action],['Điều muốn kiểm tra',r.receipt.criterion],['Điều đã thấy',r.receipt.observation]])+
    actionBtn('Xóa riêng ba dòng này','tc-remove-receipt-confirm',v,'data-i="'+i+'"')+'</details>':'';
  const compare=prior&&latest.result!=='skip'?'<div class="tc-compare">'+
    facts([['Lần trước · '+dateLabel(prior.day),resultLabels[prior.result]],['Lần này · '+dateLabel(latest.day),resultLabels[latest.result]]])+
    '<p class="detail">Hai lần cùng cách thử, nhưng việc hoặc hoàn cảnh có thể khác.</p></div>':'';
  // A receipt records a choice, not permission to make unsolicited suggestions.
  // No auto-retry, including after withdrawal, pause or a stale permission.
  const more=!v.course.plan&&latest.result!=='skip'&&['off','current'].includes(v.status)?
    '<details class="tc-fold"><summary>Xem gợi ý cho lần sau</summary><p>'+esc(f.text)+'</p><p>'+esc(f.next)+'</p>'+
    actionBtn('Tự chọn cách thử','tc-methods',v)+'</details>':'';
  return '<section class="tc-card tc-past">'+
    (v.status==='retracted'||v.status==='stale'||v.course.plan?'':
      '<h3>Lần gần nhất · '+esc(methodName(latest.method))+'</h3><p>'+esc(dateLabel(latest.day))+' · '+esc(f.label)+'</p>')+
    '<details class="tc-fold"><summary>Xem lại các lần thử ('+h.length+')</summary>'+compare+
    '<ul class="tc-history">'+h.map((a,i)=>({a,i})).reverse().map(({a,i})=>'<li><time>'+esc(dateLabel(a.day))+'</time><b>'+esc(methodName(a.method))+'</b> · '+esc(resultLabels[a.result])+(a.transfer?' · Bạn cho biết đã tự thử ở việc khác':'')+receipt(a,i)+'</li>').join('')+'</ul></details>'+more+'</section>';
}
function privacyMarkup(v,s,ev){
  return '<details class="tc-private"><summary>Dữ liệu và quyền của bạn</summary>'+
    '<p>Thiên Cơ không đọc Nhật ký, không phân tích tên việc, lời nhắc hay những dòng bạn viết. Dữ liệu Thiên Cơ lưu trong trình duyệt, không gửi qua mạng.</p>'+
    '<p>Thiên Cơ dùng lựa chọn của bạn trong 7 ngày, tính cả ngày cho phép. Nếu bạn chọn việc, chỉ tính số ngày có tiến độ hoặc hoàn tất và số phiên Bế quan đã lưu của việc ấy trong 7 ngày gần nhất. Hết hạn không tự xóa lựa chọn.</p>'+
    '<p>Lưu lần đang thử và tối đa 12 kết quả gần nhất. Tạm dừng xóa lựa chọn hoàn cảnh, rút quyền xem Sổ, ngừng tin trong thôn, gỡ liên kết việc và rút điều đã gửi từ phiến đá. Các lần thử vẫn còn.</p>'+
    '<div class="tc-actions">'+actionBtn('Xem dữ liệu đã lưu','tc-data',v)+
    (v.permission?actionBtn('Xóa lựa chọn và rút quyền','tc-detach',v):'')+
    (!v.paused?actionBtn('Tạm dừng','tc-pause',v):'')+
    (s.tc||s.vdFollow?.choiceDay||ev?actionBtn('Xóa dữ liệu Thiên Cơ','tc-forget-confirm',v):'')+'</div>'+
    '<p>Bản sao tự động không giữ hồ sơ Thiên Cơ. Tệp bạn tự tải có thể chứa dữ liệu riêng và phải xóa riêng.</p></details>';
}
export function thienCoPanel(s,d=new Date()){
  const v=thienCoView(s,d),ev=v.paused?null:worldEvidence(s);
  const active=!v.paused&&!!v.course?.plan,hasHistory=!v.paused&&!!v.course?.history?.length;
  const status=statusCard(s,v,d,active),now=practical(v),door=consultationDoor(v);
  const left=active?planMarkup(s,v,d)+now+status:v.status==='current'?status+(door?.kind==='resume'?'':now):now+status;
  return '<section class="tc-book">'+header(active||hasHistory||v.status==='current')+
    '<div class="tc-shell"><div class="tc-column">'+quanMenhDoor()+qmReviewCard(s,d)+left+(hasHistory?historyMarkup(v):'')+
    '<p class="inline-error" data-tc-error role="alert"></p></div><aside class="tc-column">'+(door?.kind==='world'?'':worldCard())+
    (ev?'<article class="tc-card"><h3>'+esc(ev.title)+'</h3><p>'+esc(ev.observed)+'</p><p>'+esc(ev.question)+'</p><div class="tc-actions">'+button(transferEntry(s),'tc-transfer')+actionBtn('Tự thiết kế phép thử','tc-transfer-advanced',v)+button('Rút khỏi Thiên Cơ','tc-world-withdraw')+'</div></article>':'')+followPreferences(s,{supported:typeof globalThis.navigator?.locks?.request==='function'})+privacyMarkup(v,s,ev)+'</aside></div></section>';
}

export function contextForm(s,v,withTasks=false,draft={}){
  const old={...(v.status==='current'?v.permission:{}),...draft};
  // Task names enter the picker only after a local, explicit request. A stale
  // or rejected choice cannot repopulate it. Consent is never pre-checked.
  const taskOptions=withTasks?'<label>Cho phép xem tiến độ của<select name="taskId"><option value="">Không chọn việc</option>'+
    s.tasks.map(t=>'<option value="'+esc(t.id)+'"'+(old.taskId===t.id?' selected':'')+'>'+esc(t.title)+'</option>').join('')+'</select></label>'+
    (s.tasks.length?'<p class="detail">Với việc đã chọn, chỉ đếm số ngày có tiến độ hoặc hoàn tất và số phiên Bế quan đã lưu trong 7 ngày gần nhất. Không phân tích nội dung.</p>':
      '<p class="detail">Sổ chưa có việc. Bạn vẫn có thể xin gợi ý.</p>'):
    '<input type="hidden" name="taskId" value="">'+button('Chọn thêm một việc từ Sổ','tc-context-task');
  return '<article class="tc-section"><span class="eyebrow">QUAN MỆNH</span><h2>Nhờ Thiên Cơ gợi ý</h2>'+
    '<form data-form="tc-consult">'+revision(v)+'<label>Lúc này<select name="aim">'+choices(old.aim??'unsure',aims)+'</select></label>'+
    '<details class="tc-fold"'+(old.context?.length?' open':'')+'><summary>Thêm hoàn cảnh (tùy chọn)</summary>'+
    '<fieldset><legend>Có thể chọn nhiều mục</legend>'+contexts.map(([k,l])=>check('context',k,l,old.context?.includes(k))).join('')+'</fieldset></details>'+
    taskOptions+(v.permission?'<p class="detail">Xác nhận sẽ thay lựa chọn cũ.'+(!withTasks&&v.permission.taskId?' Nếu không chọn việc, quyền xem Sổ cũ sẽ bị rút.':'')+'</p>':'')+
    check('consent','yes',withTasks?'Cho phép lưu lựa chọn và dùng thông tin trên trong 7 ngày, kể cả hôm nay.':'Cho phép lưu và dùng lựa chọn này trong 7 ngày, kể cả hôm nay. Không xem Sổ.')+
    '<p class="detail">Hết hạn, lựa chọn vẫn lưu trên máy đến khi bạn thay hoặc xóa.</p>'+
    '<div class="tc-actions"><button class="primary">Xem gợi ý</button>'+later+'</div></form></article>';
}
export function methodsForm(v,method){
  const selection=METHODS.filter(m=>!method||method===m.id);
  return '<article class="tc-section tc-picker"><h2>Chọn cách thử</h2>'+
    '<label>Ví dụ minh họa<select data-tc-pace>'+choices(v.status==='current'?v.pace:'normal',paceOptions)+'</select></label>'+
    '<div class="tc-method-list">'+selection.map(m=>actionBtn('<b>'+esc(m.title)+'</b><span>'+esc(m.need)+'</span>','tc-method',v,'data-id="'+esc(m.id)+'" data-pace="normal" class="tc-method-choice"')).join('')+
    '</div>'+later+'</article>';
}
function optionSample(ls,ev){
  if(!ls.action&&!ev)return '';
  const action=ev?.action??ls.action,criterion=ev?.criterion??ls.criterion;
  return '<details class="tc-fold tc-example"><summary>Xem ví dụ</summary>'+
    (!ev?'<p>'+esc(ls.example)+'</p>':'')+
    facts([['Việc định làm',action],['Điều muốn kiểm tra',criterion]])+
    button('Điền mẫu vào ô trống','tc-use-sample','data-sample-action="'+esc(action)+'" data-sample-criterion="'+esc(criterion)+'"')+'</details>';
}
export function planForm(v,method,pace,d,ev=null){
  const ls=lesson({method,history:v.course?.history??[],context:v.status==='current'?(v.permission?.context??[]):[],pace,day:today(d)});
  return '<article class="tc-section"><h2>'+esc(ls.title)+'</h2>'+
    (ev?'<div class="tc-status"><b>'+esc(ev.title)+'</b><p>'+esc(ev.observed)+'</p><p>'+esc(ev.question)+'</p></div>':
    pace==='solo'?'':'<p>'+esc(ls.prompt)+'</p>')+
    '<form data-form="tc-plan">'+revision(v)+'<input type="hidden" name="method" value="'+esc(method)+'"><input type="hidden" name="pace" value="'+esc(pace)+'">'+
    optionSample(ls,ev)+
    '<label>Việc tôi định làm<textarea name="action" maxlength="160" required rows="2"></textarea></label>'+
    '<label>Điều tôi muốn kiểm tra<textarea name="criterion" maxlength="160" required rows="2"></textarea></label>'+
    (v.status==='current'&&v.permission?.taskId?check('linkTask','yes','Gắn với việc đã chọn trong Sổ. Không tạo việc mới.'):'')+
    '<p class="detail">Lưu hai dòng ở Thiên Cơ để xem lại khi có dịp.</p><div class="tc-actions"><button class="primary">Lưu để thử</button>'+later+'</div></form></article>';
}
export function reviewForm(v,d){
  const p=v.course?.plan;if(!p)return '';
  const ls=lesson({method:p.method,history:v.course?.history??[],context:v.status==='current'?(v.permission?.context??[]):[],pace:p.pace,day:today(d)});
  const full=v.course?.history?.length>=12;
  return '<article class="tc-section"><h2>'+esc(methodName(p.method))+'</h2>'+
    facts([['Dự định',p.action],['Điều muốn kiểm tra',p.criterion]])+
    '<form data-form="tc-result">'+revision(v)+button('Để sau · giữ nguyên','close')+'<fieldset><legend>'+esc(ls.reviewTitle)+'</legend>'+
    ls.choices.filter(x=>x.id!=='skip').map(x=>'<label class="tc-check"><input type="radio" name="result" value="'+esc(x.id)+'" required><span>'+esc(x.label)+'</span></label>').join('')+
    '</fieldset>'+
    (p.pace==='solo'?check('transfer','yes','Tôi đã tự thử ở việc khác, không xem mẫu và đã có kết quả rõ.'):'')+
    check('keep','yes','Lưu cả hai dòng trên và điều tôi thấy.')+
    '<label class="tc-observation">Điều tôi thấy<textarea name="observation" maxlength="160" rows="2"></textarea></label>'+
    '<p class="detail">Nếu không chọn giữ phần chữ, hai dòng đã lưu sẽ bị xóa khi khép lại. Chỉ lưu ngày, cách thử và kết quả.'+
    (full?' Lần cũ nhất trong 12 lần đã lưu sẽ bị xóa, kể cả phần chữ.':'')+'</p>'+
    '<button class="primary">Lưu kết quả và khép lại</button></form></article>';
}
export function thienCoExport(s){
  return {thienCo:s.tc??null,dauChuyenTuPhienDa:worldEvidence(s)??null,tinTrongThon:s.vdFollow??null};
}
export function dataForm(s,v){
  const ev=worldEvidence(s),metadata=JSON.stringify(thienCoExport(s),null,2);
  return '<article class="tc-section"><h2>Dữ liệu Thiên Cơ đang lưu</h2><p>Không gồm Sổ hành trình hay Nhật ký. Tệp tải về có thể chứa chữ bạn đã lưu.</p><textarea readonly rows="11" aria-label="Dữ liệu Thiên Cơ">'+esc(metadata)+'</textarea><div class="tc-actions">'+
    (s.tc||s.vdFollow?.choiceDay||ev?actionBtn('Xóa dữ liệu Thiên Cơ','tc-forget-confirm',v):'')+button('Tải dữ liệu Thiên Cơ','tc-export')+close+'</div></article>';
}
