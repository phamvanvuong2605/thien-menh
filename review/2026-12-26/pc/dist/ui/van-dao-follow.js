import {button,esc} from './markup.js';
import {followState,noticeRoutes} from '../game/van-dao-follow.js';

const names={bridge:['Tin ở khe','những cảnh bạn đã gặp ở khe để báo khi lối qua đổi'],water:['Tin bên máng','những cảnh bạn đã gặp bên máng để báo khi việc ở đó đổi'],forge:['Tin ở lò','những lần bạn đã ghé xem chiếc quai để báo khi bên lò có dấu thử đầy']};
const attrs=(pick,m,more='')=>'data-pick="'+pick+'" data-route="'+esc(m.route??'')+'" data-rev="'+esc(m.rev)+'" '+more;
const action=(label,pick,m,more='')=>button(label,'vd-follow',attrs(pick,m,more));

function choice(m,route){
  return '<form data-form="vd-follow-consent">'+
    '<label class="tc-check"><input type="checkbox" name="allow" value="yes"><span>Cho Thiên Cơ xem '+names[route][1]+'.</span></label>'+
    '<input type="hidden" name="rev" value="'+esc(m.rev)+'"><input type="hidden" name="route" value="'+route+'">'+
    '<button type="submit">Bật '+names[route][0].toLowerCase()+'</button></form>';
}
export function followPreferences(s,{supported=true,available=noticeRoutes}={}){
  const m=followState(s);
  return '<details class="tc-private vd-follow-settings"><summary>Tin trong thôn</summary><p>Nếu bạn bật, Trưởng làng An có thể để lại một mẩu tin khi bạn đi ngang qua. Tối đa một tin trong bảy ngày, tính cả những nơi đã bật. Không đọc Sổ, Nhật ký hay gửi tin ra ngoài.</p><p>Không nhận tin vẫn đi được mọi lối đã mở.</p>'+
    (!supported?'<p>Trình duyệt này không bảo đảm chỉ báo một lần khi mở nhiều cửa sổ. Tính năng báo tin đang tắt.</p>':'')+
    (s.tc?.paused?'<p>Thiên Cơ đang nghỉ. Không dùng dấu vết để báo tin.</p>':'')+
    noticeRoutes.filter(r=>available.includes(r)).map(route=>'<section class="vd-follow-topic"><h3>'+names[route][0]+'</h3>'+
      (m.scopes.includes(route)?action('Ngừng nhận '+names[route][0].toLowerCase(),'disable',{...m,route}):
        supported&&!s.tc?.paused?choice(m,route):'')+'</section>').join('')+
    '<div class="tc-actions">'+(supported&&m.scopes.length&&m.card?action('Xem tin đã để lại','read',m):'')+
    (s.vdFollow?action('Xóa dữ liệu tin trong thôn','clear',m):'')+'</div>'+
    '<p>Ngừng nhận sẽ bỏ tin đang giữ của nơi đó. Hệ thống giữ tên những tin đã báo để không báo lại; bạn có thể xóa riêng.</p><p class="inline-error" role="status" data-follow-message></p></details>';
}
// Ambient holder near An's own world interaction, not a new panel placed on
// input forms. No focus grab, toast, sound or aria-live announcement.
export function followNoticeBadge(preview){
  return '<aside class="vd-follow-ambient" aria-label="Tin từ Trưởng làng An">'+
    action(esc(preview.title),'read',preview)+
    action('Bỏ tin','dismiss',preview,'data-scene="'+esc(preview.scene)+'"')+'</aside>';
}
export function followNoticeRead(card){
  const fields='data-scene="'+esc(card.id)+'" data-world-rev="'+esc(card.worldRev)+'"';
  return '<article class="tc-section vd-follow-note"><h2>'+esc(card.title)+'</h2><p>'+esc(card.body)+'</p>'+
    '<div class="tc-actions">'+action('Đến xem','open',card,fields+' class="primary"')+
    action('Bỏ tin này','dismiss',card,fields)+button('Để sau','close')+'</div>'+
    '<details class="tc-fold"><summary>Vì sao có tin này?</summary><p>'+esc(card.because)+'</p><p>Chỉ dùng những cảnh ở nơi bạn đã chọn.</p>'+
    action('Không báo '+names[card.route][0].toLowerCase(),'mute',card)+'</details></article>';
}
