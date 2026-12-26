import {echoIntervals,visibleLetters,echoDueCount} from '../game/tu-than-echo.js';
import {esc,button} from './markup.js';
const date=day=>day.split('-').reverse().join('/');
export function echoPanel(s,d=new Date()){
  const rows=visibleLetters(s,d);
  const list=rows.map(x=>'<article class="tt-echo-card"><div><p class="eyebrow">'+(x.ready?x.opened?'Đã mở':'Đến ngày nhận':'Đang cất')+' · '+date(x.due)+'</p>'+
    (x.ready&&x.opened?'<blockquote>'+esc(x.text)+'</blockquote>':x.ready?button('Mở lời gửi','tt-echo-read','data-id="'+esc(x.id)+'" class="primary"'):'<p>Gửi ngày '+date(x.day)+'. Nội dung chưa mở lại.</p>')+
    '</div>'+button('Xóa','tt-echo-delete','data-id="'+esc(x.id)+'" aria-label="Xóa lời gửi ngày '+date(x.day)+'"')+'</article>').join('');
  return '<article class="tt-echo"><header><span class="eyebrow">HỒI ÂM · TU THÂN</span><h2>Lời gửi mai sau</h2><p>Chỉ những dòng bạn chủ động viết ở đây mới được cất. Thiên Mệnh không tự lấy lời từ Nhật ký, không đọc nghĩa, không chấm điểm hay tặng thưởng. Bạn có thể xóa bất cứ lúc nào.</p></header>'+
    (echoDueCount(s,d)?'<p class="tt-echo-ready" role="status">Có '+echoDueCount(s,d)+' lời gửi đã đến ngày nhận.</p>':'')+
    '<form data-form="tt-echo-save"><label>Điều muốn gửi cho mình trong tương lai<textarea name="text" rows="3" required maxlength="280" placeholder="Một lời tự chọn…"></textarea></label><label>Nhận lại sau<select name="delay">'+echoIntervals.map(n=>'<option value="'+n+'">'+n+' ngày</option>').join('')+'</select></label><button class="primary">Cất lời gửi</button></form>'+
    (rows.length?'<section><h3>Các lời đã cất</h3>'+list+'</section>':'<p class="detail">Chưa có lời gửi. Bạn không cần ghi gì để tu luyện.</p>')+
    '<div class="row-actions">'+button('Đóng','close')+'</div></article>';
}
