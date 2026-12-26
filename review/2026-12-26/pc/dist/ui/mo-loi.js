import {openingOffer} from '../game/mo-loi.js';
import {esc,button} from './markup.js';
const clock=n=>String(Math.floor(n/60)).padStart(2,'0')+':'+String(n%60).padStart(2,'0');
const span=b=>clock(b.start)+'–'+clock(b.end);
export function openingMarkup(s,v){
 const o=openingOffer(s,v);if(!o)return '';
 const {x,y,z}=o;
 return '<aside class="bhn-opening"><header><b>Mở lối · Một việc nhỏ giữ được việc sau</b></header><p>'+esc(y.title)+' đang chờ bạn ghi xong '+esc(x.title)+' (thứ tự bạn đã đặt).</p>'+
 '<p>Nếu làm '+esc(x.title)+' <b>'+span(o.slot)+'</b> và thực sự xong, '+esc(y.title)+' còn có thể xếp '+span(o.yFirst)+'. '+esc(z.title)+' vẫn là lựa chọn khác, chưa bị bỏ.</p>'+
 '<p>Nếu '+esc(z.title)+' làm trước '+span(o.other)+', sớm nhất '+esc(x.title)+' xong '+clock(o.xAfter.end)+': '+esc(y.title)+' còn thiếu '+o.missing+' phút liền trước hạn'+(o.lowerLate?', kể cả có giờ liền ngay sau đó thì muộn ít nhất '+o.lowerLate+' phút':'')+'.</p>'+
 '<p><b>Cần xong '+esc(x.title)+' chậm nhất '+clock(o.latest)+'</b> để đường tới '+esc(y.title)+' còn mở, theo quỹ giờ và dự tính hiện tại.</p>'+
 '<div class="bhn-actions">'+(o.canStart?button('Giữ riêng '+esc(x.title)+' & bắt đầu','bhn-opening-start','data-stamp="'+esc(o.stamp)+'" data-start-now="true" class="primary"'):'')+button(o.canStart?'Chỉ giữ giờ '+esc(x.title):'Giữ riêng '+esc(x.title)+' · '+span(o.slot),'bhn-opening-start','data-stamp="'+esc(o.stamp)+'" class="'+(o.canStart?'quiet':'primary')+'"')+button('Chưa chọn','bhn-opening-dismiss','class="quiet"')+'</div><small>Chỉ giữ giờ việc trước. Thiên Cơ sẽ xét lại việc sau khi bạn ghi việc trước thật sự xong; gửi yêu cầu chưa chắc đã có kết quả.</small></aside>';
}
