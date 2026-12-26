import {esc} from './markup.js';
import {boardKey} from '../game/ban-hom-nay.js';
export function stressInput(b,x){
 const selected=new Set(x.blocks.map(z=>z.id)),tasks=b.eligible.filter(t=>selected.has(t.id));
 if(!tasks.length||tasks.length>9)return '';
 const t=tasks[0],v=Math.min(1440,t.remaining+5);
 return '<details class="bhn-stress"><summary>Thử nếu lâu hơn</summary><form data-form="bhn-stress" data-key="'+esc(boardKey(x.blocks))+'" data-stamp="'+esc(b.stamp)+'" data-elapsed="'+b.p.elapsedBefore+'"><label>Việc cần thử <select name="id">'+tasks.map(t=>'<option value="'+esc(t.id)+'" data-minutes="'+t.remaining+'">'+esc(t.title)+' · '+t.remaining+' phút</option>').join('')+'</select></label><label>Nếu còn cần (phút) <input type="number" name="minutes" value="'+v+'" min="'+t.remaining+'" max="1440" required></label><button class="quiet" type="submit">Xem nếu lâu hơn</button><small>Chỉ thử giả định; không sửa dự tính hoặc lịch.</small><div data-stress-result aria-live="polite"></div></form></details>';
}
export function stressResult(v){
 if(v.kind==='unknown')return '<p>'+esc(v.reason)+'</p>';
 const names=v.named.map(t=>t.title).join(' + ');
 const list=v.alternatives.map(a=>'<li>Giữ '+esc(a.kept.map(t=>t.title).join(' + '))+(a.lost.length?'; mất chỗ của '+esc(a.lost.map(t=>t.title).join(', '))+' trong nhóm đang xem':'')+(v.protectedId&&!a.kept.some(t=>t.id===v.protectedId)?' (không giữ cam kết đã chọn)':'')+'</li>').join('');
 return '<p><b>'+esc(v.kind==='fits'?'Vẫn vừa: '+names:'Không còn giữ được cả '+names)+'</b> nếu '+esc(v.target.title)+' cần '+v.assume+' phút.</p><p>Giữ nguyên nhóm này: '+esc(v.target.title)+' tối đa <b>'+v.max+' phút</b> (dư '+v.slack+' phút so với dự tính hiện tại). '+(v.firstFail?'Từ '+v.firstFail+' phút, nhóm không còn cách xếp.':'')+' Có xét lại thứ tự, giữ nguyên hẹn và hạn.</p>'+
 (v.kind==='cost'?'<p>Vượt ngưỡng '+v.excess+' phút. '+(v.assume+(v.selectedMinutes-v.target.remaining)<=v.free?'Tổng giờ vẫn đủ nhưng không vừa các khoảng/hạn hiện tại.':'')+'</p><p>Những nhóm còn xếp được nếu chỉ thay dự tính này:</p>'+(list?'<ul>'+list+'</ul>':'<p>Không tìm được nhóm nào.</p>')+(v.alternativesUnknown?'<small>Danh sách giới hạn: chưa kết luận đầy đủ các ngả khác.</small>':''):'')+
 '<small>Chỉ thay một dự tính; các việc khác và khung giờ giữ nguyên. Không phải xác suất hay bảo đảm kết quả.</small>';
}
