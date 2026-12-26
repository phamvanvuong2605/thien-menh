import {receiveHoldView} from '../game/nhan-them.js';
import {shiftDay} from '../game/tasks.js';
import {button,esc} from './markup.js';
const clock=n=>String(Math.floor(n/60)).padStart(2,'0')+':'+String(n%60).padStart(2,'0');
const date=x=>esc(x.split('-').reverse().join('/'));
const title=t=>esc(t.title)+(t.goal?' · góp vào '+esc(t.goal):'');
export function receiveInput(s,b){
 const sample=s.thuXa?.receiveSample===true,hold=receiveHoldView(s,b.at);
 return '<details class="bhn-input nt-input"'+(sample||hold?' open':'')+'><summary>Trước khi nhận thêm việc · Xem cái giá</summary><p>Thử một việc liền mạch có hạn trong 2–7 ngày. Xét việc cũ có ngày làm trong khoảng này; giữ nguyên ngày làm và hẹn. Chỉ thử đặt việc mới trong khoảng bạn cho phép, chưa xếp lịch.</p>'+
 (hold?'<div class="nt-held"><p><b>Khung vừa giữ:</b> '+esc(hold.title)+' · '+date(hold.r.day)+' '+clock(hold.r.start)+'–'+clock(hold.r.end)+'.</p>'+(hold.undoable?button('Hoàn tác riêng khung vừa giữ','bhn-receive-undo','class="quiet"')+'<small>Không xóa việc mới hoặc giờ công.</small>':'<small>Khung đã tới giờ hoặc đã thay đổi; không hoàn tác tự động.</small>')+'</div>':'')+
 '<form data-form="bhn-receive-preview"><label>Tên việc mới<input name="title" maxlength="100" required value="'+(sample?'N · Việc mới':'')+'"></label><label>Dự tính (phút)<input name="minutes" type="number" min="1" max="1440" required value="'+(sample?'45':'30')+'"></label><label>Ngày sớm nhất<input name="from" type="date" value="'+b.day+'" required></label><label>Hạn ngày<input name="due" type="date" value="'+shiftDay(b.day,1)+'" required></label><label>Giờ hạn<input name="dueTime" type="time" required value="10:30"></label><button type="submit" class="primary">Xem ảnh hưởng</button><div class="nt-result" data-nt-result aria-live="polite"></div></form></details>';
}
export function receiveResult(v){
 const known=v.days.map(r=>date(r.day)+': '+(r.rest?'nghỉ, 0 phút':r.declared?r.free.reduce((n,b)=>n+b.end-b.start,0)+' phút chưa giữ khung':'chưa khai giờ')).join(' · ');
 const fixed=v.days.flatMap(r=>r.blocks.map(b=>date(r.day)+' '+clock(b.start)+'–'+clock(b.end)+' '+esc(b.title))).join('; ');
 let text='';
 if(v.kind==='fits'){
  const w=v.witness;text='<p><b>Chưa cần đánh đổi.</b> Theo dự tính và giờ đã khai, một khung có thể vừa là '+date(w.day)+' '+clock(w.start)+'–'+clock(w.end)+' mà vẫn có chỗ cho các việc cũ.</p>';
 }else if(v.kind==='unknown'||v.kind==='baseline'){
  text='<p><b>'+ (v.kind==='baseline'?'Lịch cũ đã không vừa.':'Chưa đủ căn cứ.')+'</b> '+esc(v.why)+' Không quy phần thiếu này cho việc mới.</p>';
 }else{
  text='<p><b>'+(v.kind==='no-room'?'Việc mới chưa có khoảng liền phù hợp.':'Nhận việc này có cái giá.')+'</b> Trước khi nhận, các việc cũ ('+v.oldMinutes+' phút) có chỗ dự kiến. Thêm '+v.draft.minutes+' phút, cần '+(v.oldMinutes+v.draft.minutes)+' phút trong '+v.totalFree+' phút chưa giữ khung.'+(v.shortage?' Thiếu ít nhất '+v.shortage+' phút.':' Tổng phút chưa nói hết; các ngày/khoảng liền có thể không vừa.')+'</p>'+
   (v.choices?.length?'<ul>'+v.choices.map(c=>'<li>Thử việc mới '+date(c.day)+' '+clock(c.slot.start)+'–'+clock(c.slot.end)+': <b>'+c.omitted.map(title).join(', ')+'</b> chưa có chỗ.</li>').join('')+'</ul>':'')+
   (v.otherChoices?'<small>Còn '+v.otherChoices+' cách đánh đổi đã tìm được.</small>':'')+
   (v.smaller?'<p>Nếu việc mới thực sự chỉ cần tối đa '+v.smaller+' phút, có thể giữ việc cũ. Chỉ sửa dự tính nếu bạn xác nhận đúng khối lượng; Thiên Cơ không tự rút việc.</p>':'')+
   '<small>Nếu có quyền thay đổi hạn, nhập hạn mới và khai giờ ngày thêm trước khi xem lại.</small>';
 }
 return text+'<small>'+known+(fixed?'<br>Giữ nguyên: '+fixed:'')+'.</small><label class="nt-consent"><input name="accept" type="checkbox">Tôi xác nhận dự tính và có quyền chọn ngày/hạn này; muốn thực hiện đúng thao tác tôi chọn.</label><div class="bhn-actions">'+button('Ghi vào Sổ (chưa giữ giờ) · '+v.draft.minutes+' phút','bhn-receive-commit','class="'+(v.kind==='fits'?'quiet':'primary')+'"')+' '+(v.kind==='fits'?button('Ghi việc & giữ khung '+date(v.witness.day)+' '+clock(v.witness.start)+'–'+clock(v.witness.end),'bhn-receive-hold','class="primary" data-slot-day="'+v.witness.day+'" data-slot-start="'+v.witness.start+'" data-slot-end="'+v.witness.end+'"'):'')+' '+button('Bỏ bản nháp','bhn-receive-cancel','class="quiet"')+'</div>';
}
