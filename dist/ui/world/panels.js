import {pathLessonPrompt} from '../cultivation-paths.js';
import {eventNode,pendingWith} from '../../game/exploration.js';
import {encounterResidents} from '../../game/content.js';
import {residentGreeting} from '../../game/relationships.js';
import {realmProgress} from '../../game/realms.js';
import {button} from '../markup.js';
import {gearTraderLink} from '../gear-trader.js';
import {residentLine} from './routines.js';
import {icon} from '../art.js';
import {keeperBrief} from '../dong-ngay.js';
import {esc,renderView} from '../views.js';

const titles={tasks:'Bảng nhiệm vụ',bag:'Trang bị',focus:'Tu luyện',log:'Thiên Địa Ký'};
export const inWorldPanel=screen=>screen!=='log'&&Object.hasOwn(titles,screen);
export function panelMarkup(screen,state,prefs,journeyTab,focusUI,planning,onTrail=false,bagFilters) {
  return '<div class="world-panel-bar"><span>'+icon(screen)+' '+(screen==='tasks'&&onTrail?'Sổ hành trình':titles[screen])+'</span><button type="button" data-action="close-world">'+(onTrail?'Về lối dạo':'Quay lại làng')+'</button></div>'+
    renderView(screen,state,{prefs,journeyTab,focusUI,planning,bagFilters});
}
export function placeMarkup(place,unlocked,climate,state) {
  const progress=state?realmProgress(state):null;
  const rite=progress?button(progress.record?'Dấu mạch Bạch Hoa':'Hỏi về Ngộ Linh','realm-visit'):'';

  if(place.panel==='landmark'){
    const action=unlocked?'<button class="primary" type="button" data-action="place-panel" data-target="focus">Tĩnh tu dưới tán cây</button>':
      '<button class="primary" type="button" data-action="place-panel" data-target="tasks">Mở sổ mục tiêu</button>';
    return '<h2>'+esc(place.name)+'</h2><p>Người trong thôn buộc một dải lụa đỏ lên cành sau mỗi lời hứa đã giữ. Dưới gốc cây, tiếng suối nghe rõ hơn tiếng bước chân.</p><div class="row-actions">'+action+rite+'<button type="button" data-action="close">Rời gốc cây</button></div>';
  }
  if (!place.npc) return '<h2>Quảng trường</h2><p>Đường đá qua quảng trường nối bảng nhiệm vụ, lò rèn và cổng làng. Khi đến gần một địa điểm, nhấn E hoặc chọn nút tương tác.</p><button type="button" data-action="close">Tiếp tục</button>';
  const resident=encounterResidents[place.id];
  const portrait='<img class="place-portrait" src="/assets/cinematic/'+resident.portrait+'-portrait.webp" width="96" height="118" alt="">';
  const cta=!place.cta?'':unlocked?'<button class="primary" type="button" data-action="place-panel" data-target="'+place.panel+'">'+place.cta+'</button>':'<p class="detail">Hãy đánh bại Vụ Hồ để mở chế độ tĩnh tu.</p>';
  let dialogue=(state&&residentGreeting(state,place.id))||residentLine(place,climate);
  if(place.id==='shrine'&&progress?.eligible)dialogue='Ta nghe nhịp khí của ngươi đã liền mạch. Hãy đến Linh Thụ Bạch Hoa khi ngươi sẵn lòng nhập đạo.';
  if(place.id==='shrine'&&progress?.record)dialogue='Linh khí đã theo nhịp thở của ngươi, lữ khách Luyện Khí. Khi Bạch Hoa rụng, hãy lắng nghe dưới rễ cây.';
  const follow=state?pendingWith(state,place.id).map(id=>
    button(eventNode(state,id).label,'resident-event','data-id="'+id+'" data-target="'+place.id+'"')).join(''):'';
  const lesson=state&&place.id==='shrine'?button('Hỏi về Dẫn Khí Quyết','dao-visit','data-target="shrine"'):
    state&&place.id==='forge'?button('Hỏi về Thiết Cốt Công','dao-visit','data-target="forge"')+pathLessonPrompt(state,'body'):'';
  return '<article class="place-dialog" data-gear-site="'+place.id+'">'+portrait+'<div><h2>'+esc(place.npc)+'</h2><small class="resident-title">'+resident.role+'</small><p>'+esc(dialogue)+'</p>'+(state&&place.id==='shrine'?keeperBrief(state):'')+
    '<div class="row-actions">'+follow+lesson+(state?gearTraderLink(place.id):'')+cta+(place.id==='shrine'?rite:'')+'<button type="button" data-action="close">Rời đi</button></div></div></article>';
}
