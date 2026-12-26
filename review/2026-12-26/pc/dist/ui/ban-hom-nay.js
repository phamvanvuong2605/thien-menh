import {forkTailOffer} from '../game/fork-tail.js';
import {carryMarkup} from './noi-tiep.js';
import {openingMarkup} from './mo-loi.js';
import {compareTomorrow} from '../game/gcl-compare.js';
import {gclMarkup,compareMarkup} from './giap-cot-luc.js';
import {stressInput} from './bien-do.js';
import {inlineEnrollmentStamp} from '../game/tu-biet-suc.js';
import {receiveInput} from './nhan-them.js';
import {inboxCandidates,inboxHoldView} from '../game/unplanned-preview.js';
import {giuNgaMarkup} from './giu-nga.js';
import {tbsMarkup} from './tu-biet-suc.js';
import {isOwnedPart,splitAllowed,partMinutes} from '../game/thu-xa-split.js';
import {boardOptions,boardKey} from '../game/ban-hom-nay.js';
import {disruptMarkup} from './thu-xa-disruption.js';
import {todayPlan} from '../game/tu-than-planning.js';
import {current,progressOf,today} from '../game/tasks.js';
import {litOn} from '../game/tu-hanh.js';
import {button,esc} from './markup.js';
const clock=n=>String(Math.floor(n/60)).padStart(2,'0')+':'+String(n%60).padStart(2,'0');
const duration=n=>n===null?'Chưa khai':n>=60?Math.floor(n/60)+' giờ'+(n%60?' '+n%60+' phút':''):n+' phút';
const span=b=>clock(b.start)+'–'+clock(b.end);
const ago=d=>d.getHours()*60+d.getMinutes();
const row=(b,title)=>'<li><time>'+span(b)+'</time><span>'+esc(title)+'</span></li>';
const reason=t=>t.overrun?'đã hết dự tính; cần ước lượng lại':t.deadlinePassed?'đã qua hạn':t.blockedBy?'còn việc tiên quyết':t.block?'đã có khung, phần thiếu chưa tự đổi':t.freeBeforeDeadline!==null&&t.remaining>t.freeBeforeDeadline?'tổng giờ trước hạn không đủ':!t.split&&t.largestBeforeDeadline!==null&&t.remaining>t.largestBeforeDeadline?'không đủ khoảng liền trước hạn':'';
const id=t=>'data-id="'+esc(t.id)+'"';
function omitted(rows,day){
 return rows.length?'<ul class="bhn-missing">'+rows.map(t=>'<li><b>'+esc(t.title)+'</b><span>'+(t.uncovered?duration(t.uncovered):'Chưa rõ lượng giờ')+
  (t.dueTime&&t.due===day?' · hạn '+esc(t.dueTime):'')+(reason(t)?'<br>'+esc(reason(t)):'')+'</span>'+button('Sửa','edit',id(t)+' class="quiet bhn-edit" aria-label="Sửa '+esc(t.title)+'"')+'</li>').join('')+'</ul>':'<p>Không còn việc thiếu khung trong nhóm có ước tính.</p>';
}
function inboxMarkup(s,b,d){
 const q=inboxCandidates(s,b),h=inboxHoldView(s,d);
 return (h&&h.r.day===b.day?'<div class="bhn-inbox-held"><p>Đã nhận '+esc(h.title)+' vào hôm nay.</p>'+(h.can?button('Hoàn tác: trả về Chưa xếp ngày','bhn-inbox-undo','class="quiet"'):'<small>Không thể tự hoàn tác; giờ hoặc việc đã đổi.</small>')+'</div>':'')+
 (q.length?'<details class="bhn-input"><summary>Xem thử việc chưa xếp ngày</summary><form data-form="bhn-inbox-preview"><label>Chọn việc trong Sổ<select name="id" required><option value="">Chọn việc</option>'+q.map(t=>'<option value="'+esc(t.id)+'">'+esc(t.title)+' · '+t.minutes+' phút</option>').join('')+'</select></label><button type="submit" class="quiet">Xem phương án</button><div data-inbox-result aria-live="polite"></div></form><small>Chỉ xem thử, chưa chọn ngày hoặc giữ giờ. Không tự xác định công việc nào thay thế được mục tiêu.</small></details>':'');
}
export function inboxResult(s,q){
 const cancel=button('Hủy xem','bhn-inbox-cancel','class="quiet"');
 if(!q.blocks.length)return '<p>Chưa tìm được phương án phù hợp. Chưa ghi gì.</p>'+cancel;
 return '<p><b>Thử nhận '+esc(q.title)+' vào hôm nay</b> · chưa ghi.</p><ol class="bhn-timeline">'+q.blocks.map(b=>row(b,s.tasks.find(t=>t.id===b.id)?.title??b.id)).join('')+'</ol>'+(q.omitted.length?'<p>Chưa có chỗ: '+q.omitted.map(t=>esc(t.title)+' · '+t.uncovered+' phút').join('; ')+'</p>':'')+'<p class="bhn-note">Giữ nguyên các hẹn đã có; đây chỉ là phương án lịch, không phải kết quả đã đạt.</p><div class="bhn-actions">'+button('Xác nhận nhận việc và giữ đúng khung','bhn-inbox-hold','class="primary" data-id="'+esc(q.id)+'"')+' '+cancel+'</div>';
}
export function banHomNay(s,d){
 const b=boardOptions(s,d),{p}=b;
 const names=new Map(s.tasks.map(t=>[t.id,t.title]));
 const tail=forkTailOffer(s,b);
 const tailMarkup=tail?'<div class="giu-nga bhn-fork-tail"><p><b>'+esc(tail.t.title)+' · Bù giờ gián đoạn</b> · Đã ghi '+duration(Math.floor(tail.t.seconds/60))+'; còn '+duration(tail.t.remaining)+', giữ '+duration(tail.t.reserved)+', thiếu '+duration(tail.missing)+'.</p>'+
 (tail.allowed?'<details><summary>Xem cách bù '+tail.extra+' phút</summary><p>Nới đúng đoạn '+span(tail.last)+' thành <b>'+span(tail.newSlot)+'</b>. Không thêm đoạn thứ ba, không chọn A/B, không đổi hẹn hoặc hạn.</p><div class="bhn-actions">'+button('Xác nhận nới '+tail.extra+' phút','bhn-fork-tail','data-stamp="'+esc(tail.stamp)+'" class="primary"')+' '+button('Hủy','bhn-fork-tail-cancel','class="quiet"')+'</div></details>':
 '<p>'+ (tail.branchLoss?'Nới đoạn này có thể làm mất một ngả đang còn. Không tự thay đổi lịch.':'Chỉ có thể nới '+duration(tail.extra)+' liền; vẫn thiếu '+duration(tail.shortfall)+'. Giữ nguyên hẹn và hạn, chưa thay đổi lịch.')+'</p>')+'</div>':'';

 const tbsStamp=inlineEnrollmentStamp(s);
 const tbsInline=tbsStamp?'<div class="bhn-inline-tbs"><label><input type="checkbox" name="tbsEnroll" value="yes"><span>Việc này tương đương nhóm <b>'+esc(s.tuBietSuc.group)+'</b>. Lưu dự tính ban đầu cho Tự biết sức.</span></label><input type="hidden" name="tbsEnrollStamp" value="'+esc(tbsStamp)+'"><small>Tùy chọn, không dùng cho hẹn cố định. Giờ thực tế chỉ được xác nhận riêng sau khi làm xong.</small></div>':'';
 const completed=todayPlan(s,d).done;
 const goals=s.tasks.filter(t=>t.creditSteps&&!current(s,t,d));
 const fixed=p.blocks.map(x=>row(x,names.get(x.id)||'Khung cũ'));
 const held=!s.timer&&p.blocks.find(x=>{
  const t=p.items.find(t=>t.id===x.id);
  return t&&!t.blockedBy&&!t.deadlinePassed&&(!isOwnedPart(s,x,b.at)||s.thuXa?.keepFork?.common!==x.id||b.sample||x.start<=ago(d))&&(isOwnedPart(s,x,b.at)&&partMinutes(x,b.at)<1?false:b.thuSample?x.start<=ago(b.at)&&x.end>ago(b.at):b.sample?!x.id.startsWith('bhn-call'):
    x.start-ago(d)<=2&&x.end>ago(d)&&!p.blocks.some(y=>y.id!==x.id&&y.start<=ago(d)&&y.end>ago(d)));
 });
 const receipt=s.banHomNayUndo?.day===b.day&&s.banHomNayUndo.epoch===(s.restoreEpoch??'');
 const actual=completed.filter(t=>t.goal).map(t=>{
  const parent=s.tasks.find(x=>x.id===t.goal);
  return parent?'<li><b>'+esc(t.title)+'</b> · +'+(t.contribution||1)+' vào '+esc(parent.title)+' · '+progressOf(s,parent,d)+'/'+parent.target+' '+esc(parent.unit)+'</li>':'';
 }).join('');
 const stamp='data-stamp="'+esc(b.stamp)+'" data-day="'+b.day+'"';
 const showStart=x=>b.thuSample?x.blocks[0].start===ago(b.at):b.sample||x.blocks[0].start-ago(d)>=0&&x.blocks[0].start-ago(d)<=2&&!p.blocks.some(y=>y.start<=ago(d)&&y.end>ago(d));
 const allFit=b.options.length>0&&b.options.every(x=>!x.omitted.length)&&!p.unknown;
 const tbsLayout={},gclLayout={neutral:compareTomorrow(s,b)};
 const tbs=tbsMarkup(s,d,tbsLayout),gcl=gclMarkup(s,d,b,gclLayout),disrupt=disruptMarkup(s,d,b),hasDisruption=Boolean(disrupt&&s.thuXa?.disruption?.day===b.day);
 const neutral=gclLayout.comparison?null:gclLayout.neutral;
 const choice=(x,i)=>{
  const kept=[...new Set(x.blocks.map(z=>z.id))].map(id=>names.get(id)||'Việc đã xếp');
  const label=allFit?'Giữ được tất cả':'Giữ '+kept.join(' + ');
  const startName=names.get(x.blocks[0].id)||'việc đầu';
  const total=x.omitted.reduce((n,t)=>n+t.uncovered,0);
  const trade=x.omitted.filter(t=>t.due===b.day&&t.dueTime);
  const splitFirst=x.blocks.filter(y=>y.id===x.blocks[0].id).length>1;
  const data=stamp+' data-key="'+esc(boardKey(x.blocks))+'"'+(splitFirst?' data-part-minutes="'+partMinutes(x.blocks[0],b.at)+'"':'');
  return '<article class="bhn-choice"><header><span>'+esc(label)+'</span><b>'+duration(x.total)+' đã xếp · '+duration(p.freeMinutes-x.total)+' còn trống</b></header>'+
   '<ol class="bhn-timeline">'+x.blocks.map(z=>row(z,names.get(z.id)+(x.blocks.filter(y=>y.id===z.id).length>1?' · phần '+(z.end-z.start)+' phút':''))).join('')+'</ol>'+
   (x.omitted.length?'<h4>Chưa có chỗ · '+duration(total)+'</h4>'+omitted(x.omitted,b.day):'')+
   (trade.length?'<p class="bhn-warning">Hạn giữ nguyên: '+esc(trade.map(t=>t.title).join(', '))+' cần quyết định khác.</p>':'')+
   '<div class="bhn-actions">'+(showStart(x)?button('Áp dụng lịch & bắt đầu '+esc(startName)+(splitFirst?' · phần '+partMinutes(x.blocks[0],b.at)+' phút (đếm ngược)':''),'bhn-apply',data+' data-start-now="true" class="primary"'):button('Áp dụng lịch','bhn-apply',data+' class="primary"'))+
   (showStart(x)?button('Chỉ áp dụng lịch','bhn-apply',data+' class="quiet"'):'')+'</div>'+stressInput(b,x)+'</article>';
 };
 const initialPlans=b.options.slice(0,2);
 const morePlans=b.options.slice(2);
 const a1=initialPlans[0]?.blocks.find(z=>!initialPlans[1]?.blocks.some(y=>y.id===z.id));
 const a2=initialPlans[1]?.blocks.find(z=>!initialPlans[0]?.blocks.some(y=>y.id===z.id));
 const protection=b.remaining.filter(t=>!t.block);
 const protectedTask=p.items.find(t=>t.id===b.protectedId);
 const both=a1&&a2&&a1.start===a2.start&&a1.end===a2.end?
  '<p class="bhn-fork"><b>'+esc(names.get(a1.id))+' hoặc '+esc(names.get(a2.id))+':</b> cùng cần khung '+span(a1)+', chỉ giữ được một trong hai.</p>':'';

 return '<section class="bhn-board" aria-label="Bàn hôm nay · Chọn việc cần giữ"><header class="bhn-hero"><div><small>THIÊN MỆNH · THIÊN CƠ</small><h2>Thủ Xả · Bàn hôm nay</h2><p>'+(allFit?'Hôm nay đủ giờ cho các việc đã khai.':'Xem điều giữ được trong quỹ giờ hiện tại.')+'</p></div><span class="bhn-lamp">◈ '+litOn(s,today(d))+' đèn hôm nay</span></header>'+
 (b.thuSample?'<div class="bhn-sample">Tình huống giả lập '+clock(ago(b.at))+' · Đồng hồ tập trung đo giây thật. <form class="tx-clock" data-form="bhn-clock"><label>Giờ mẫu <input name="clock" type="time" value="'+clock(ago(b.at))+'" required></label><button type="submit" class="quiet"'+(s.timer?' disabled':'')+'>Đổi giờ</button></form></div>':b.sample?'<div class="bhn-sample">Tình huống giả lập 09:00–17:00 · Đồng hồ tập trung dùng giờ thật từ lúc bấm. Không phải lịch hẹn thật.</div>':'<div class="bhn-sample">Lập lịch theo giờ hiện tại · Không dời hẹn hoặc hạn chót.</div>')+
 (s.thuXa?.disruptionSeed===true?'<p class="bhn-note">Hồ sơ mẫu dựng sẵn 10 phút bằng thao tác đồng hồ mô phỏng, không phải giờ làm của bạn. Giờ mẫu không tạo thêm giờ công.</p>':'')+
 '<div class="bhn-metrics"><div><span>Việc cần làm</span><strong>'+duration(b.obligation)+'</strong><small>'+duration(p.missingBlockMinutes)+' chưa có khung</small></div><div><span>Giờ còn dùng được</span><strong>'+duration(b.capacity)+'</strong><small>'+duration(b.fixed)+' đã xếp · '+duration(p.freeMinutes)+' chưa xếp</small></div><div class="'+(b.shortage>0?'bhn-over':'')+'"><span>Thiếu ít nhất</span><strong>'+duration(b.shortage)+'</strong></div></div>'+
 (hasDisruption?disrupt:'')+(tbsLayout.contextual?tbs:'')+(gclLayout.contextual?gcl:'')+
 (hasDisruption?'<h3>Lịch đang giữ · trước khi áp dụng biến cố</h3>':'')+
 (p.unknown?'<p class="bhn-warning">'+p.unknown+' việc chưa rõ thời lượng; tổng chưa đủ để kết luận mọi việc đều vừa.</p>':'')+
 (fixed.length?'<div class="bhn-fixed"><b>Giữ nguyên các khung đã xác nhận</b><ol class="bhn-timeline">'+fixed.join('')+'</ol></div>':'')+tailMarkup+
 (allFit?'<h3>Đủ chỗ cho mọi việc</h3>':b.options.some(x=>x.omitted.length)?'<h3>Chọn điều bạn muốn giữ</h3>':'')+
 (b.solution.truncated?'<p class="bhn-note">Hiển thị tối đa 4 phương án khác nhau đã tìm được. Không cam kết tối ưu toàn cục.</p>':'')+
 '<div class="bhn-plan-controls">'+
 (!s.timer&&p.declared&&protection.length&&(!b.options.length||b.options.some(x=>x.omitted.length))?'<div class="tx-commit"><form data-form="bhn-protect"><label>Cam kết cần giữ hôm nay <select name="id"><option value="">Tự xem các phương án</option>'+protection.map(t=>'<option value="'+esc(t.id)+'"'+(t.id===b.protectedId?' selected':'')+'>'+esc(t.title)+'</option>').join('')+'</select></label><button class="quiet" type="submit">Xem theo cam kết</button></form><small class="bhn-control-hint">Chỉ áp dụng hôm nay; không đổi mức ưu tiên. Giữ chỗ, không nhất thiết làm trước.</small></div>':'')+
 (!s.timer&&protection.length?'<details class="tx-split-settings"><summary>Việc nào có thể chia?</summary><p>Chỉ cho phép chia khi công việc thực sự có thể dừng và làm tiếp. Quyền áp dụng cho đề xuất hôm nay; không tự đổi khung đã xác nhận.</p>'+protection.map(t=>'<div class="tx-permission"><span>'+esc(t.title)+' · '+(splitAllowed(s,t.id,d)?'được chia':'cần làm liền')+'</span>'+button(splitAllowed(s,t.id,d)?'Trở lại làm liền':'Cho phép chia','bhn-split','data-id="'+esc(t.id)+'" data-allow="'+(!splitAllowed(s,t.id,d))+'" class="quiet" aria-label="'+(splitAllowed(s,t.id,d)?'Không chia ':'Cho phép chia ')+esc(t.title)+'"')+'</div>').join('')+'</details>':'')+
 '</div>'+
 (protectedTask&&!protectedTask.block&&b.solution.protectedFeasible===false?'<p class="bhn-warning">Chưa tìm được cách giữ '+esc(protectedTask.title)+'. '+esc(reason(protectedTask)||'Các khung và hạn hiện tại không tạo được phương án phù hợp.')+' Các phương án dưới không giữ cam kết này.</p>':'')+
 inboxMarkup(s,b,d)+openingMarkup(s,b)+giuNgaMarkup(s,b,d)+(neutral?compareMarkup(s,d,b,neutral,true):'')+
 (initialPlans.length?'<div data-bhn-proposals>'+both+'<div class="bhn-choices">'+initialPlans.map(choice).join('')+'</div>'+
 (morePlans.length?'<details><summary>Xem thêm cách xếp</summary><div class="bhn-choices">'+morePlans.map((x,i)=>choice(x,i+2)).join('')+'</div></details>':'')+
 '<p class="bhn-note">Các khung chỉ được giữ sau khi bấm Áp dụng. Phiên chia dùng đếm ngược từng phần (tối đa 120 phút); nếu tạm dừng, tự dừng trước hẹn. Phiên liền vẫn dùng đồng hồ native.</p>'+
 '<div class="bhn-actions">'+button('Chưa chọn / từ chối','bhn-decline','class="quiet"')+
 button('Chỉnh lịch đã xếp','journey-tab','data-id="planner"')+button('Tính lại theo giờ hiện tại','bhn-refresh','class="quiet"')+'</div></div>':'<p>'+(!p.declared?'Khai giờ khả dụng ở dưới để tìm phương án.':s.timer?'Đang có phiên tập trung. Kết thúc hoặc tiếp tục phiên đó trước khi xếp mới.':b.remaining.length?'Không thấy cách xếp thêm việc trong các khoảng hiện tại. Xem phần chưa có chỗ ở dưới.':'Không còn việc nào cần xếp thêm.')+'</p>')+
 (held?'<div class="bhn-actions">'+button((isOwnedPart(s,held,b.at)?'Bắt đầu phần '+partMinutes(held,b.at)+' phút (đếm ngược) · ':'Bắt đầu ')+esc(names.get(held.id)),'bhn-start-held','data-id="'+esc(held.id)+'" data-day="'+b.day+'" data-slot-start="'+held.start+'" data-slot-end="'+held.end+'"'+(isOwnedPart(s,held,b.at)?' data-part-minutes="'+partMinutes(held,b.at)+'"':'')+' class="primary"')+'</div>':'')+
 (s.timer?button('Mở phiên đang ghi','cm-focus-open','data-id="'+esc(s.timer.id)+'" class="primary"'):'')+
 carryMarkup(s,b)+
 (receipt?'<div class="bhn-actions">'+button('Hoàn tác khung chưa làm','bhn-undo','class="quiet"')+'<small>Không xóa thời gian đã ghi hoặc khung đã bắt đầu/chỉnh riêng.</small></div>':'')+
 (!hasDisruption?disrupt:'')+
 '<details class="bhn-input bhn-quick-add"'+(!p.items.length?' open':'')+'><summary>Ghi nhanh việc hoặc cuộc hẹn</summary><form data-form="bhn-add"><label>Tên việc<input name="title" maxlength="100" required placeholder="Việc cần làm"></label><label>Thời lượng (phút)<input name="minutes" type="number" min="1" max="1440" required value="30"></label><label>Giờ hạn (nếu có)<input name="dueTime" type="time"></label><label>Giờ hẹn cố định hôm nay<input name="fixed" type="time"></label><label>Ưu tiên<select name="priority"><option>Vừa</option><option>Cao</option><option>Thấp</option></select></label><label>Góp 1 vào mục tiêu<select name="goal"><option value="">Không liên kết</option>'+goals.map(g=>'<option value="'+esc(g.id)+'">'+esc(g.title)+'</option>').join('')+'</select></label><details class="bhn-dates"><summary>Ngày làm hoặc hạn vào ngày khác</summary><div class="bhn-date-fields"><label>Ngày làm (trống = hôm nay)<input name="plannedDay" type="date" min="'+b.day+'"></label><label>Ngày hạn (nếu có)<input name="deadlineDay" type="date" min="'+b.day+'"></label></div><small>Không khai ngày hạn thì giờ hạn ở trên áp dụng cho ngày làm. Nếu cả hai đều trống, việc chưa có hạn. Ghi việc ngày khác không giữ giờ hẹn.</small></details>'+tbsInline+'<div class="bhn-add-actions"><button class="primary" type="submit">Ghi vào Sổ</button>'+button(p.declared?'Xong, xem phương án':'Xong, khai giờ','bhn-add-finish','class="quiet" data-declared="'+p.declared+'"')+'</div><small>Giờ hẹn cố định phải nằm trong quỹ giờ đã khai và không trùng hẹn khác. Ghi xong một việc, có thể nhập tiếp ngay.</small></form></details>'+
 receiveInput(s,b)+
 '<details class="bhn-input bhn-window-input"'+(!p.declared?' open':'')+'><summary>Khai quỹ giờ khả dụng</summary><form data-form="bhn-window"><label>Từ<input type="time" name="from" required value="'+clock(p.windows[0]?.start??540)+'"></label><label>Đến<input type="time" name="to" required value="'+clock(p.windows.at(-1)?.end??1020)+'"></label><button class="primary">Lưu quỹ giờ</button><small>Không tự gỡ giờ hẹn. Dùng Quỹ giờ để chia nhiều khoảng.</small></form></details>'+
 (!tbsLayout.contextual?tbs:'')+(!gclLayout.contextual?gcl:'')+
 '<details class="bhn-summary"'+(completed.length?' open':'')+'><summary>Tóm tắt hôm nay · '+completed.length+' việc xong · '+b.remaining.length+' việc thiếu khung</summary>'+
 (completed.length?'<h4>Điều đã làm</h4><p>'+completed.map(t=>esc(t.title)).join(' · ')+'</p>':'<p>Chưa ghi hoàn thành việc nào hôm nay.</p>')+
 (actual?'<ul class="bhn-contribution">'+actual+'</ul>':'')+
 '<p>Ngọn Đèn: '+litOn(s,today(d))+' đèn đã thắp hôm nay.</p><h4>Việc chưa đủ giờ</h4>'+omitted(b.remaining,b.day)+
 '<p class="bhn-note">Chưa có chỗ không đồng nghĩa phải bỏ. Hạn vẫn còn nguyên; bạn quyết định sửa phạm vi, xin đổi hạn hoặc sắp xếp khác.</p></details></section>';
}
