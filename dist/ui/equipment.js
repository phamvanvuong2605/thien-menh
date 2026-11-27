import {items} from '../game/content.js';
import {inventory} from '../game/character.js';
import {art,icon} from './art.js';
import {button} from './markup.js';

export const qualities=['Phàm phẩm','Linh phẩm','Huyền phẩm','Địa phẩm','Thiên phẩm','Tiên phẩm','Thần phẩm'];
const descriptions={
  sword:'Kiếm gỗ đầu tiên được trao cho lữ khách sau khi giữ lời hứa trong sổ mục tiêu.',
  charm:'Miếng ngọc xanh thu được ở rặng trúc, giúp lữ khách vững thế phòng ngự.',
  armor:'Áo bảo hộ dệt sợi xanh đậm, nhặt được sau trận với Thạch Vệ.',
  blade:'Lưỡi kiếm thu được trên đỉnh đền sau khi đánh bại Vụ Linh.'
};
const slots=[
  ['weapon','Vũ khí','slot-weapon'],['armor','Áo','slot-armor'],['hair','Phụ kiện tóc','slot-hair'],
  ['shoes','Giày','slot-shoes'],['ring','Nhẫn','slot-ring'],['neck','Dây chuyền','slot-neck'],
  ['charm','Pháp bảo','slot-charm']
];
export const itemQuality=item=>qualities.indexOf(item.quality);
export function itemCard(state,id,compact=false){
  const item=items[id],worn=state.equipped[item.slot],equipped=worn===id;
  const current=items[worn],delta=item.power-(current?.stat===item.stat?current.power:0);
  const compare=current&&!equipped?'<p class="item-compare">So với '+current.name+': '+(delta>0?'+':'')+delta+' '+item.stat+'</p>':'';
  const condition=state.battle?'Chỉ đổi trang bị sau khi rời trận.':'Có thể dùng khi sở hữu vật phẩm và ở ngoài trận.';
  return '<article class="item equipment-card'+(compact?' equipment-compact':' panel block')+'" data-tier="'+itemQuality(item)+'">'+
    '<div class="item-frame">'+art(id,'item-icon','width="220" height="220"')+'</div><div><span class="item-grade">'+item.quality+
    (equipped?' · Đang dùng':'')+'</span><h3>'+item.name+'</h3><p class="item-power">+'+item.power+' '+item.stat+'</p>'+
    '<p>'+descriptions[id]+'</p><p class="detail">Nhận từ '+item.source+'. '+condition+'</p>'+compare+
    button(equipped?'Tháo trang bị':'Trang bị','equip','data-id="'+id+'" '+(equipped?'':'class="primary" ')+(state.battle?'disabled':''))+'</div></article>';
}
export function equipmentSlots(state){
  const owned=inventory(state);
  return '<div class="equipment-slots">'+slots.map(([id,label,glyph])=>{
    const equippedId=state.equipped[id],equipped=items[equippedId];
    const choices=owned.filter(key=>items[key].slot===id);
    const title='<span class="equipment-slot-name">'+icon(glyph)+' '+label+'</span>';
    if(!choices.length)return '<div class="equipment-slot">'+title+'<small>'+(['weapon','armor','charm'].includes(id)?'Ô trống':'Chưa có cơ chế')+'</small></div>';
    return '<details class="equipment-slot" data-slot="'+id+'"><summary>'+title+'<small>'+ (equipped?art(equippedId,'slot-preview','width="24" height="24"')+equipped.name:'Chọn vật phẩm')+'</small></summary><div class="equipment-choices">'+
      choices.map(key=>itemCard(state,key,true)).join('')+'</div></details>';
  }).join('')+'</div>';
}
export function qualityLegend(){
  return '<details class="quality-legend"><summary>Thang phẩm chất</summary><div>'+qualities.map((q,i)=>'<span data-tier="'+i+'" class="item-grade">'+q+'</span>').join('')+'</div></details>';
}
