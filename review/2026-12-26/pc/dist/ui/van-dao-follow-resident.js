// Review attachment: typed allowlist of publicly visited world records only.
// Do not call either private follow projector before consent to choose a CTA.
import {button,esc} from './markup.js';
import {followState} from '../game/van-dao-follow.js';

const labels={water:'Nhận tin khi máng đổi lượt',bridge:'Nhận tin bên khe',forge:'Nhận tin khi Đào thử đầy'};
const place={water:'máng dưới cầu',bridge:'máng đá thở',forge:'chiếc quai bên lò'};

export function residentFollowRoutes(s,supported){
  if(supported!==true||!s.profile||s.tc?.paused||s.timer||s.battle||s.groveBattle)return [];
  const m=followState(s);
  return Object.keys(labels).filter(route=>!m.scopes.includes(route)&&!m.muted.includes(route)&&
    // Public encounters, not inference from a person's task or old trial.
    (route==='water'?Boolean(s.chronicle?.places?.vdWaterBank):route==='bridge'?s.vdStone?.noticed===true:Boolean(s.vdForge?.model&&(s.vdForge.model.settled??s.vdForge.model.holds)&&s.vdForge.seenFull==null)));
}
export function residentFollowLinks(s,supported){
  const list=residentFollowRoutes(s,supported);
  if(!list.length)return '';
  return '<div class="vd-resident-follow" aria-label="Nhắn một lời với An">'+list.map(route=>
    button(labels[route],'vd-follow-resident','data-route="'+route+'" class="quiet"')).join('')+'</div>';
}
export function residentFollowPanel(s,route,supported){
  if(!residentFollowRoutes(s,supported).includes(route))return '';
  const m=followState(s);
  return '<article class="tc-section vd-follow-note vd-follow-resident">'+
    '<small class="eyebrow">TRƯỞNG LÀNG AN</small><h2>'+labels[route]+'</h2>'+
    '<p>Ta chỉ để lời nhắn khi có chuyện đổi ở '+place[route]+'. Không cần ghé nếu đang bận.</p>'+
    '<form data-form="vd-follow-consent"><label class="tc-check"><input type="checkbox" name="allow" value="yes"><span>'+
    'Cho Thiên Cơ dùng những cảnh tôi đã gặp ở '+place[route]+' để báo tin về nơi đó.</span></label>'+
    '<input type="hidden" name="rev" value="'+esc(m.rev)+'"><input type="hidden" name="route" value="'+route+'">'+
    '<p class="detail">Tin có thể hiện khi bạn đi qua chỗ An. Tối đa một tin trong bảy ngày theo ngày trên máy, tính cả các nơi đã bật. Không xem Sổ hoặc Nhật ký.</p>'+
    '<div class="tc-actions"><button type="submit" class="primary">Cho báo tin</button>'+button('Để sau','close')+button('Không cần nhận','vd-follow','data-pick="decline" data-route="'+route+'" data-rev="'+esc(m.rev)+'" class="quiet"')+'</div>'+
    '</form></article>';
}
