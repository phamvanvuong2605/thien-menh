import {vetCanLink,forgeGreeting} from '../vd-forge-panel.js';
import {residentFollowLinks} from '../van-dao-follow-resident.js';
import {ledgerLink} from '../van-dao-ledger.js';
import {stallLink} from '../van-dao-world.js';
import {stallScene} from '../../game/van-dao-world.js';
import {pathLessonPrompt} from '../cultivation-paths.js';
import {eventNode,pendingWith} from '../../game/exploration.js';
import {encounterResidents} from '../../game/content.js';
import {residentGreeting,returnedHermit} from '../../game/relationships.js';
import {realmProgress} from '../../game/realms.js';
import {button} from '../markup.js';
import {gearTraderLink} from '../gear-trader.js';
import {residentLine} from './routines.js';
import {icon} from '../art.js';
import {esc,renderView} from '../views.js';

const titles={tasks:'Sổ hành trình',bag:'Trang bị',focus:'Tu luyện',log:'Thiên Địa Ký',thienco:'Thiên Cơ Đài'};
export const inWorldPanel=screen=>screen!=='log'&&Object.hasOwn(titles,screen);
export function panelMarkup(screen,state,prefs,journeyTab,focusUI,planning,onTrail=false,bagFilters) {
  return '<div class="world-panel-bar"><span>'+icon(screen==='thienco'?'scroll':screen)+' '+(screen==='tasks'&&onTrail?'Sổ hành trình':titles[screen])+'</span><button type="button" data-action="close-world">'+(onTrail?'Về lối dạo':'Quay lại làng')+'</button></div>'+
    renderView(screen,state,{prefs,journeyTab,focusUI,planning,bagFilters});
}
export function placeMarkup(place,unlocked,climate,state,{atReceivingBank=false,stallWitness=null}={}) {
  const progress=state?realmProgress(state):null;
  const rite=progress?button(progress.record?'Dấu mạch Bạch Hoa':'Hỏi về Ngộ Linh','realm-visit'):'';

  if(place.panel==='landmark'){
    const action=unlocked?'<button class="primary" type="button" data-action="place-panel" data-target="focus">Tĩnh tu dưới tán cây</button>':
      '<button class="primary" type="button" data-action="place-panel" data-target="tasks">Mở sổ mục tiêu</button>';
    return '<h2>'+esc(place.name)+'</h2><p>Người trong thôn buộc một dải lụa đỏ lên cành sau mỗi lời hứa đã giữ. Dưới gốc cây, tiếng suối nghe rõ hơn tiếng bước chân.</p><div class="row-actions">'+action+rite+'<button type="button" data-action="close">Rời gốc cây</button></div>';
  }
  if(place.id==='shrine'&&!place.npc){
    return '<article class="place-dialog" data-gear-site="shrine"><div><h2>Khu tu luyện</h2>'+
      '<p>Khoảng thềm trống. Vẫn nghe tiếng nước qua bậc đá.</p><div class="row-actions">'+
      button('Bắt đầu tĩnh tu','place-panel','data-target="focus"')+
      button('Rời đi','close')+'</div></div></article>';
  }
  if (!place.npc) return '<h2>Quảng trường</h2><p>Đường đá qua quảng trường nối bảng nhiệm vụ, lò rèn và cổng làng. Khi đến gần một địa điểm, nhấn E hoặc chọn nút tương tác.</p><button type="button" data-action="close">Tiếp tục</button>';
  const resident=encounterResidents[place.id];
  const portrait='<img class="place-portrait" src="/assets/cinematic/'+resident.portrait+'-portrait.webp" width="96" height="118" alt="">';
  const cta=!place.cta?'':unlocked?'<button class="primary" type="button" data-action="place-panel" data-target="'+place.panel+'">'+place.cta+'</button>':'<p class="detail">Hãy đánh bại Vụ Hồ để mở chế độ tĩnh tu.</p>';
  const remembered=state&&residentGreeting(state,place.id);
  let dialogue=remembered||residentLine(place,climate);
  if(!remembered&&state&&place.id==='forge'&&dialogue===place.text)dialogue=forgeGreeting(state)||dialogue;
  const shift=stallScene(state?.vdStall);
  const nativeShop=!!(stallWitness?.nativeReceiptResearch&&shift.active&&shift.shop);
  const returnedToDesk=!!(nativeShop&&stallWitness.atAn&&stallWitness.anReturn?.arrived);
  const elderAtDesk=place.id==='elder'&&!atReceivingBank&&(!(shift.active&&shift.shop)||returnedToDesk);
  if(atReceivingBank&&place.id==='elder')dialogue='Ta đứng đầu này coi lượt nước. Sổ còn trên hiên.';
  if(shift.active&&place.id==='elder'&&shift.shop&&!returnedToDesk)dialogue=nativeShop?
    (stallWitness.receipt?.custody?.redBasket===0?'Thúng đã rỗng rồi.':stallWitness.outdoorDeposit?'Thúng buộc lạt đỏ ở ngoài sân.':'Ta sang đây trông thúng giống một lát.'):
    'Sổ còn trên hiên đình. Ta sang đây trông thúng giống một lát. Xóm dưới chưa đến.';
  if(shift.away&&place.id==='market')dialogue='Ta mang vải ra cổng trước đã. Thúng giống có người trông rồi.';
  if(new URLSearchParams(globalThis.location?.search||'').has('vdGroundConversationResearch')&&stallWitness?.nativeReceiptResearch&&!stallWitness.receiptElsewhere){
    if(place.id==='market'&&stallWitness.originalDutyDone&&stallWitness.receipt?.custody?.phase==='outside-rest'&&stallWitness.receipt.custody.redBasket===0)dialogue='Thúng đã nhẹ rồi. Ta còn vải phải gánh.';
    if(place.id==='elder'&&returnedToDesk)dialogue='Ta còn mấy dòng sổ dở.';
  }
  if(place.id==='shrine'&&progress?.eligible)dialogue='Ta nghe nhịp khí của ngươi đã liền mạch. Hãy đến Linh Thụ Bạch Hoa khi ngươi sẵn lòng nhập đạo.';
  if(place.id==='shrine'&&progress?.record)dialogue='Linh khí đã theo nhịp thở của ngươi, lữ khách Luyện Khí. Khi Bạch Hoa rụng, hãy lắng nghe dưới rễ cây.';
  const direct=place.id==='elder'&&!atReceivingBank&&stallWitness?.nativeReceiptResearch&&!stallWitness.receiptElsewhere&&stallWitness.autonomousOriginal&&new URLSearchParams(globalThis.location?.search||'').has('vdGroundConversationResearch');
  const c=stallWitness?.receipt?.custody;
  const directNote=direct?'<p class="detail" data-stall-current>'+esc(c?.phase==='outside-rest'?'Ở sạp, Lâm đã trông thúng giống. Người xóm dưới đã qua cổng.':'Ở sạp, Lâm đã nhận trông thúng giống. Không còn chờ An nhận việc này.')+'</p>':'';
  const directWalk=direct&&c?.phase!=='outside-rest'?button('Đi bộ tới Lâm','vd-live-stall-walk'):'';
  const follow=(state&&place.id==='forge'?vetCanLink(state):'')+(state&&elderAtDesk?ledgerLink(state):'')+(state&&!atReceivingBank?stallLink(state,place.id,stallWitness):'')+(state&&place.id==='hermit'&&returnedHermit(state)?button('Xem tờ vẽ bên khe','vd-khe-open'):'')+(place.id==='elder'?(elderAtDesk?button('Xem phiến đá hai bờ','tc-world-open'):'')+(!nativeShop||elderAtDesk?button('Hỏi về sổ chia nước','vd-elder-memory'):''):'')+(state?pendingWith(state,place.id).map(id=>
    button(eventNode(state,id).label,'resident-event','data-id="'+id+'" data-target="'+place.id+'"')).join(''):'');
  const lesson=state&&place.id==='shrine'?button('Xem Dẫn Khí Quyết','dao-visit','data-target="shrine"'):
    state&&place.id==='forge'?button('Xem Thiết Cốt Công','dao-visit','data-target="forge"')+pathLessonPrompt(state,'body'):'';
  return '<article class="place-dialog'+(place.id==='forge'?' forge-conversation':'')+'" data-gear-site="'+place.id+'">'+portrait+'<div><h2>'+esc(place.npc)+'</h2><small class="resident-title">'+resident.role+'</small><p>'+esc(dialogue)+'</p>'+directNote+
    '<div class="row-actions">'+directWalk+follow+lesson+(state?gearTraderLink(place.id):'')+cta+(place.id==='shrine'?rite:'')+'<button type="button" data-action="close">Rời đi</button>'+(state&&place.id==='elder'&&!atReceivingBank?residentFollowLinks(state,typeof globalThis.navigator?.locks?.request==='function'):'')+'</div></div></article>';
}
