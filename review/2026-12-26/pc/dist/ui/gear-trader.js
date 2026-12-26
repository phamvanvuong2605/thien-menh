import {equipmentOffers,groveMaterials,items} from '../game/content.js';
import {character,inventory} from '../game/character.js';
import {offerRestriction} from '../game/equipment.js';
import {art} from './art.js';
import {gearBattleNotice,itemPower,itemQuality} from './equipment.js';
import {button} from './markup.js';

const traders={
  forge:{name:'Lò rèn của Đào',line:'“Một kiếm để đánh chắc tay, một đôi giày để kịp bước ra trước khi yêu thú quét ngang.”',label:'Xem đồ ở lò rèn'},
  market:{name:'Sạp hàng của Lâm',line:'“Thanh Y lót vải dày vừa đủ cho đoạn đường qua rặng trúc.”',label:'Xem hàng của Lâm'},
  shrine:{name:'Khu tu luyện',line:'“Khi ngươi giữ được nhịp nước trong hơi thở, miếng ngọc này mới có thể theo ngươi.”',label:'Hỏi về Tĩnh Vân Ngọc'}
};
const confirmLabels={Mua:'Xác nhận mua','Chế tác':'Xác nhận chế tác',Nhận:'Nhận pháp bảo'};

export function gearTraderLink(site){
  const trader=traders[site];
  return trader?button(trader.label,'gear-trader','data-target="'+site+'"'):'';
}

function price(offer){
  const costs=Object.entries(offer.materials??{}).map(([id,n])=>n+' '+groveMaterials[id].name);
  if(offer.stone)costs.push(offer.stone+' linh thạch');
  return costs.join(' + ')||'Quà của Người giữ đèn';
}

export function gearTrader(state,site,selected){
  const trader=traders[site],owned=inventory(state);
  const offers=Object.entries(equipmentOffers).filter(([id,offer])=>offer.site===site&&(!selected||selected===id));
  const cards=offers.map(([id,offer])=>{
    const item=items[id],collected=owned.includes(id);
    const restriction=collected?'':offerRestriction(state,id);
    return '<article class="gear-offer equipment-card" data-tier="'+itemQuality(item)+'"><div class="item-frame">'+
      art(id,'item-icon','width="112" height="112"')+'</div><div><span class="item-grade">'+item.quality+'</span><h3>'+item.name+'</h3><p class="item-power">'+
      itemPower(item)+'</p><p>'+item.description+'</p><p class="detail">'+price(offer)+'</p>'+
      (collected?'<p class="item-compare">Đã có trong túi</p>':restriction?'<p class="detail">'+restriction+'</p>':
        button(selected?confirmLabels[offer.action]:offer.label,selected?'gear-confirm':'gear-select',
          'class="primary" data-id="'+id+'" data-target="'+site+'"'))+'</div></article>';
  }).join('');
  return '<section class="gear-trader" data-gear-site="'+site+'" aria-labelledby="gear-trader-title"><h2 id="gear-trader-title" tabindex="-1">'+trader.name+'</h2><p>'+trader.line+'</p><p class="detail">Đang có '+character(state).stone+' linh thạch</p>'+
    gearBattleNotice(state)+'<div class="gear-offers">'+cards+'</div><div class="row-actions">'+
    (selected?button('Quay lại danh sách','gear-trader','data-target="'+site+'"'):'')+
    button('Rời đi','close')+'</div></section>';
}
