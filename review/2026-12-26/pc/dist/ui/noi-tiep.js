import {carryCandidates,carryHoldView,carryView,returnChoiceView} from '../game/noi-tiep.js';
import {shiftDay} from '../game/tasks.js';
import {esc,button} from './markup.js';
const clock=n=>String(Math.floor(n/60)).padStart(2,'0')+':'+String(n%60).padStart(2,'0');
const date=s=>esc(s.split('-').reverse().join('/'));
const span=b=>clock(b.start)+'–'+clock(b.end);
export function carryMarkup(s,v){
 const cs=carryCandidates(s,v),h=carryHoldView(s,v.at),expected=s.thuXa?.carryChoice?.preview;
 const ready=cs.some(t=>t.id===expected?.id);
 return returnMarkup(returnChoiceView(s,v))+(h?'<aside class="bhn-carry-held"><p><b>Đã chuyển:</b> '+esc(h.title)+' · '+date(h.h.day)+' '+span(h.h)+'. Hạn và giờ công giữ nguyên.</p>'+(h.can?button('Hoàn tác: trả về '+date(h.h.oldDay)+' (chưa xếp giờ)','bhn-carry-undo','class="quiet"'):'<small>Ngày cũ đã qua, khung đã sửa hoặc có tiến độ mới; không tự hoàn tác.</small>')+'</aside>':'')+
 (cs.length?'<details class="bhn-carry"'+(ready?' open':'')+'><summary>'+(ready?'Nối tiếp · Giữ khung ngày mai đã xem':'Việc chưa có chỗ · Xem ngày khác')+'</summary><p>Chỉ giữ sau khi bạn xác nhận; không tự đổi hạn.'+(s.timer?' Phiên đang ghi không bị ngắt.':'')+'</p>'+cs.map(t=>{
  const pre=t.id===expected?.id,day=pre?expected.day:shiftDay(v.day,1),q=pre?carryView(s,v,{id:t.id,day}):null;
  return '<form data-form="bhn-carry-preview" data-id="'+esc(t.id)+'"'+(q?.stamp?' data-stamp="'+esc(q.stamp)+'"':'')+'><b>'+esc(t.title)+' · còn '+t.remaining+' phút</b><label>Ngày muốn thử <input name="day" type="date" min="'+shiftDay(v.day,1)+'" max="'+t.lastDay+'" value="'+esc(day)+'" required></label><button type="submit" class="quiet">'+(pre?'Tính lại khung':'Xem có chỗ không')+'</button><div data-carry-result aria-live="polite">'+(pre?carryResult(q):'')+'</div></form>';
 }).join('')+'</details>':'');
}
function returnMarkup(q){
 if(!q)return '';
 const old=esc(q.oldTitle),kept=esc(q.keptTitle);
 const title='Quay lại lịch '+old;
 return '<details class="bhn-return-choice"><summary>'+title+'</summary><p>Khung trước: '+old+' '+span(q.r.old)+'. Hiện giữ '+kept+' '+span(q.r.kept)+'. Gỡ riêng khung hiện tại vẫn là lựa chọn khác.</p>'+
 (q.kind==='fits'?'<p><b>'+ (q.exact?'Khung trước vẫn hợp lệ: ':'Khung trước đã đổi; đề xuất mới: ')+old+' '+span(q.slot)+'</b>. '+kept+' chưa có chỗ trong lịch này. Chưa bắt đầu phiên.</p><label><input type="checkbox" name="returnConfirm">Tôi chọn khung này; chấp nhận '+kept+' chưa có chỗ.</label>'+button('Xác nhận giữ '+old,'bhn-return-choice','class="primary" data-start="'+q.slot.start+'" data-end="'+q.slot.end+'" data-stamp="'+esc(q.stamp)+'"'):
 '<p class="bhn-warning">Chưa thể giữ lại '+old+'. '+(q.loss?'Còn '+q.loss.total+' phút rảnh; khung liền dài nhất '+q.loss.longest+' phút, cần '+q.loss.need+' phút. Thiếu '+q.loss.missing+' phút'+(q.loss.kind==='continuous'?' liền':' tổng thời gian')+'. ':'')+'Không gỡ khung '+kept+' hiện tại.</p>')+'</details>';
}
export function carryResult(v){
 const old=v?.expected;
 if(!v||v.kind!=='fits'){
  const why=(old?'<p>Khung đã xem '+date(old.day)+' '+span(old)+' chưa thể xác nhận lại'+(v.conflict?' vì trùng '+esc(v.conflict.title)+' '+span(v.conflict):'')+'.</p>':'')+'<p>'+esc(v?.why??'Việc hoặc phương án đã đổi; xem lại.')+'</p>';
  if(v?.kind!=='blocked')return why;
  const l=v.loss;
  const gap=l?'<p><b>Trước '+clock(l.cutoff)+':</b> còn '+l.total+' phút rảnh, khung liền dài nhất '+l.longest+' phút; '+esc(v.t.title)+' cần '+l.need+' phút liền.</p>'+
    '<p class="bhn-warning"><b>Thiếu '+l.missing+' phút'+(l.kind==='continuous'?' liền':' tổng thời gian')+'.</b> Tính trên giờ chưa bị giữ, chưa xếp thêm các việc khác.</p>':
    '<p>Riêng việc này có khung đủ dài, nhưng không thể xếp chung mọi việc trước hạn. Không quy thành thiếu phút liền hay thiếu phút tổng.</p>';
  const t=v.today;
  const back=t?.kind==='active'?'<p>Phiên '+esc(t.title)+' đang mở; không gỡ khung đã chọn để hứa giữ việc hôm nay. Phiên và các hẹn vẫn giữ nguyên.</p>':
    t?.kind==='fits'?'<p><b>Nếu tự hoàn tác lịch hôm nay chưa làm:</b> '+t.blocks.map(b=>esc(b.title)+' '+span(b)).join('; ')+'.</p>'+
     '<p>Phải gỡ các khung đã chọn: '+t.released.map(b=>esc(b.title)+' '+span(b)).join('; ')+'. '+(t.misses.length?'Chưa có chỗ trong phương án này: '+t.misses.map(x=>esc(x.title)+' '+x.remaining+' phút').join('; ')+'. ':'')+'Chỉ là xem lại, chưa đổi lịch hay hẹn.</p>'+
     (t.switchStamp?'<label><input name="switchConfirm" type="checkbox">Tôi chọn giữ việc này hôm nay; chấp nhận việc kia chưa có chỗ.</label><div class="bhn-actions">'+button('Đổi & giữ '+esc(v.t.title),'bhn-carry-switch','class="primary" data-day="'+v.day+'" data-stamp="'+esc(t.switchStamp)+'" data-start="false"')+(t.canStart?button('Đổi & bắt đầu '+esc(v.t.title),'bhn-carry-switch','class="quiet" data-day="'+v.day+'" data-stamp="'+esc(t.switchStamp)+'" data-start="true"'):'')+'</div><p class="subtle">Hoàn tác sau đó chỉ gỡ khung mới chưa làm; không tự giữ lại việc vừa nhường.</p>':''):'';
  return why+gap+back;
 }
 const changed=old&&(old.start!==v.slot.start||old.end!==v.slot.end);
 const prior=old?(changed?'<p class="bhn-warning">Khung đã xem '+span(old)+' không còn giữ được'+(v.conflict?' vì trùng '+esc(v.conflict.title)+' '+span(v.conflict):' cùng các việc và hạn hiện tại')+'. Khung khác ở dưới chỉ là dự kiến mới; hãy xác nhận lại.</p>':'<p>Khung '+span(old)+' đã xem vẫn vừa với lịch hiện tại.</p>'):'';
 return prior+'<p><b>Có thể chuyển '+esc(v.t.title)+' · '+date(v.day)+' '+span(v.slot)+'</b>; còn '+v.t.remaining+' phút. Hạn cũ giữ nguyên.</p>'+
 (v.other.length?'<p>Việc cũ vẫn có chỗ dự kiến: '+v.other.map(t=>esc(t.title)+' '+span(v.blocks.find(x=>x.id===t.id))).join('; ')+'. Chưa giữ các khung dự kiến này.</p>':'')+
 '<label><input name="confirm" type="checkbox">Tôi chọn chuyển việc này sang ngày đã xem, giữ đúng khung.</label><div class="bhn-actions">'+button('Chuyển & giữ '+date(v.day)+' '+span(v.slot),'bhn-carry-commit','class="primary" data-day="'+v.day+'" data-start="'+v.slot.start+'" data-end="'+v.slot.end+'"')+button('Chưa chuyển','bhn-carry-cancel','class="quiet"')+'</div>';
}
