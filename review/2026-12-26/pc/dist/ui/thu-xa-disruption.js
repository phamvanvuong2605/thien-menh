import {disruptView} from '../game/thu-xa-disruption.js';
import {button,esc} from './markup.js';
const clock=n=>String(Math.floor(n/60)).padStart(2,'0')+':'+String(n%60).padStart(2,'0');
const span=b=>clock(b.start)+'–'+clock(b.end);
const minutes=n=>n+' phút';
const idLabel=(rows,id)=>rows.find(r=>r.id===id)?.title??id;
function rowReason(row){
 if(row.remaining===null)return 'Chưa rõ thời lượng, không được tính như đã hoàn tất.';
 if(row.blocked)return 'Còn việc tiên quyết; chưa xếp.';
 if(row.earnedSeconds===null)return 'Chưa xác định đầy đủ giờ đã ghi.';
 const c=row.capacity;
 if(!c?.missing)return row.split&&c.largest<row.remaining?'Có thể giữ bằng nhiều phần nếu chọn đúng khung.':'Có thể giữ, nếu chọn khung phù hợp.';
 const totalMissing=Math.max(0,row.remaining-c.full);
 const base='Còn '+minutes(c.full)+' trước hạn; khoảng liền dài nhất '+minutes(c.largest)+(c.longest?' ('+span(c.longest)+')':'')+'.';
 if(totalMissing)return base+' Thiếu tổng '+minutes(totalMissing)+' kể cả chia'+(row.split?'.':'; nếu cần liền, thiếu '+minutes(c.missing)+'.');
 return base+' Thiếu '+minutes(c.missing)+' liên tục. Chỉ thử chia nếu việc thực sự chia được.';
}
export function disruptMarkup(s,d,b){
 if(!s.thuXa?.receipt||s.thuXa.receipt.day!==b.day||s.thuXa.receipt.epoch!==(s.restoreEpoch??''))return '';
 const v=disruptView(s,d,b.at),sample=b.thuSample;
 const form='<details class="tx-disrupt-input"'+(v?' open':'')+'><summary>Phát sinh cuộc hẹn</summary>'+
 '<form data-form="bhn-disruption-preview"><label>Tên cuộc hẹn<input name="title" required maxlength="100" value="'+esc(v?.draft?.title??'')+'" placeholder="Ví dụ · Hẹn phát sinh"></label><label>Từ<input name="from" type="time" required value="'+(v?clock(v.draft.start):sample?'09:20':'')+'"></label><label>Đến<input name="to" type="time" required value="'+(v?clock(v.draft.end):sample?'09:30':'')+'"></label><button class="primary" type="submit"'+(s.timer?' disabled':'')+'>Xem điều còn cứu được</button></form>'+
 (s.timer?'<small>Ghi phiên đang làm trước khi xếp lại. Không tự ghi giờ công hay đổi lịch.</small>':'<small>Chỉ xem trước; chưa ghi hẹn, chưa đổi lịch hoặc hạn.</small>')+'</details>';
 if(!v)return '<section class="tx-disrupt">'+form+'</section>';
 if(v.error)return '<section class="tx-disrupt">'+form+'<p class="bhn-warning">'+esc(v.error)+'</p>'+button('Bỏ xem trước','bhn-disruption-cancel','class="quiet"')+'</section>';
 const r=v.projection,stamp='data-stamp="'+esc(v.stamp)+'"',draft=v.draft;
 const title=esc(draft.title)+' · '+span(draft);
 if(v.quiet)return '<section class="tx-disrupt"><h3>Không cần chọn lại</h3><p>Cuộc hẹn '+title+' không làm mất công việc đã chọn; lịch cũ đủ.</p>'+button('Ghi hẹn, giữ lịch cũ','bhn-disruption-apply',stamp+' data-key="quiet" class="primary"')+' '+button('Bỏ xem trước','bhn-disruption-cancel','class="quiet"')+form+'</section>';
 const rows=r.rows.filter(t=>t.previouslyKept||t.eligible);
 const obligations=rows.map(t=>'<li><div><b>'+esc(t.title)+'</b> · '+(t.remaining===null?'chưa rõ':minutes(t.remaining)+' còn lại')+(t.earnedSeconds>0?' · đã ghi '+minutes(Math.floor(t.earnedSeconds/60))+(t.earnedSeconds%60?' '+(t.earnedSeconds%60)+' giây':''):'')+'</div><small>'+esc(rowReason(t))+'</small>'+(t.remaining!==null&&!t.blocked&&(t.eligible||t.previouslyKept)?'<div class="tx-permission"><span>'+(t.split?'Đã cho phép chia':'Cần một khoảng liền')+'</span>'+button(t.split?'Trở lại làm liền':'Cho phép chia việc này','bhn-split','data-id="'+esc(t.id)+'" data-allow="'+(!t.split)+'" class="quiet" aria-label="'+(t.split?'Không chia ':'Cho phép chia ')+esc(t.title)+'"')+'</div>':'')+'</li>').join('');
 const options=v.choices.map(c=>{
  const lost=rows.filter(t=>!c.ids.includes(t.id));
  return '<article class="tx-disrupt-choice"><b>'+(c.ids.length?'Giữ '+esc(c.ids.map(id=>idLabel(rows,id)).join(', ')):'Chưa xếp lại được việc nào')+'</b>'+
   (c.blocks.length?'<ol class="bhn-timeline">'+c.blocks.map(x=>'<li><time>'+span(x)+'</time><span>'+esc(idLabel(rows,x.id))+(c.blocks.filter(y=>y.id===x.id).length>1?' · phần '+(x.end-x.start)+' phút':'')+'</span></li>').join('')+'</ol>':'')+
   '<p>'+minutes(c.unused)+' còn rảnh. '+(lost.length?'Chưa giữ '+esc(lost.map(t=>t.title).join(', '))+'.':'Không mất cam kết trước.')+'</p>'+
   button('Ghi hẹn và chọn lịch này','bhn-disruption-apply',stamp+' data-key="'+esc(c.key)+'" class="primary"')+'</article>';
 }).join('');
 return '<section class="tx-disrupt"><h3>'+(v.preserveAll?'Giữ được cam kết, đổi khung cần thiết':'Tình thế đổi · chọn điều còn cứu được')+'</h3><p>Cuộc hẹn mới: <b>'+title+'</b>. Sau khi ghi hẹn, còn <b>'+minutes(r.available)+'</b> khả dụng. Hạn cũ vẫn giữ; giờ công đã ghi không mất.</p><ul class="tx-disrupt-facts">'+obligations+'</ul>'+
 '<div class="tx-disrupt-options">'+options+'</div>'+(v.truncated?'<small>Liệt kê các phương án đã tìm được, không bảo đảm tối ưu toàn cục.</small>':'')+
 '<p class="bhn-note">Chỉ xếp khung chưa qua. Khi áp dụng, lịch Thủ Xả tương lai được đổi theo đúng lựa chọn; giờ đã qua, hẹn cố định và công việc giữ nguyên. Hoàn tác chỉ gỡ khung mới chưa làm; không khôi phục phần xung đột hẹn.</p>'+button('Bỏ xem trước','bhn-disruption-cancel','class="quiet"')+form+'</section>';
}
