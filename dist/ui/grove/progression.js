import {groveMaterials,groveRemedy} from '../../game/content.js';
import {canUseGroveRemedy,groveSupplies} from '../../game/grove-ledger.js';
import {groveQuests} from '../../game/grove-quests.js';
import {button} from '../markup.js';
import {destinyJournalSummary} from '../exploration-map.js';

export function groveMaterialsPanel(state){
  const {available,collected}=groveSupplies(state);
  if(!collected.fang&&!collected.wood)return '';
  return '<section class="panel block"><h2>Nguyên liệu Thanh Trúc Lâm</h2><ul class="ledger">'+
    Object.entries(groveMaterials).map(([id,item])=>'<li><div><strong>'+item.name+'</strong><p>'+item.description+
      '</p><small>'+item.type+' · Thu từ '+item.source+'</small></div><b>×'+available[id]+'</b></li>').join('')+
    '</ul><p>'+groveRemedy.name+' dùng một nanh và một Mộc tinh để hồi tối đa '+groveRemedy.heal+' sinh mệnh.</p>'+
    button('Dùng thuốc dưỡng thương','grove-remedy',!state.battle&&canUseGroveRemedy(state)?'':'disabled')+'</section>';
}
export function groveQuestPanel(state){
  return '<section class="panel block"><h2>Nhiệm vụ nhập vai</h2><p>Tiến độ ghi từ chuyến đi, chiến lợi phẩm và tu luyện trong Thiên Mệnh.</p>'+
    groveQuests(state).map(quest=>{
      const done=quest.steps.filter(([,complete])=>complete).length;
      return '<h3>'+quest.name+' <small>'+done+' / '+quest.steps.length+'</small></h3><ul class="ledger">'+
        quest.steps.map(([goal,complete])=>'<li><span>'+goal+'</span><small>'+(complete?'Đã ghi':'Đang theo dõi')+'</small></li>').join('')+'</ul>';
    }).join('')+'</section>'+destinyJournalSummary(state);
}
