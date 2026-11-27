import {art,icon} from '../art.js';
import {esc,views} from '../views.js';

const titles={tasks:'Bảng nhiệm vụ',bag:'Trang bị',focus:'Tĩnh tu'};
export const inWorldPanel=screen=>Object.hasOwn(titles,screen);
export function panelMarkup(screen,state,prefs) {
  return '<div class="world-panel-bar"><span>'+icon(screen)+' '+titles[screen]+'</span><button type="button" data-action="close-world">Quay lại làng</button></div>'+
    views[screen](state,prefs);
}
const portraits={elder:'elder',market:'merchant',shrine:'keeper'};
export function placeMarkup(place,unlocked) {
  if (!place.npc) return '<h2>Quảng trường</h2><p>Đường đá qua quảng trường nối bảng nhiệm vụ, lò rèn và cổng làng. Khi đến gần một địa điểm, nhấn E hoặc chọn nút tương tác.</p><button type="button" data-action="close">Tiếp tục</button>';
  const portrait=portraits[place.id]==='keeper'?art('keeper','place-portrait'):'<canvas class="npc-portrait" width="120" height="140" data-npc-portrait="'+place.style+'" aria-hidden="true"></canvas>';
  const cta=unlocked?'<button class="primary" type="button" data-action="place-panel" data-target="'+place.panel+'">'+place.cta+'</button>':'<p class="detail">Hãy đánh bại Vụ Hồ để mở chế độ tĩnh tu.</p>';
  return '<article class="place-dialog">'+portrait+'<div><h2>'+esc(place.npc)+'</h2><p>'+esc(place.text)+'</p>'+
    '<div class="row-actions">'+cta+'<button type="button" data-action="close">Rời đi</button></div></div></article>';
}
