import {activeWeapon,character,inventory} from '../game/character.js';
import {destinyItems,items} from '../game/content.js';
import {destinyStock} from '../game/destiny-stock.js';
import {groveSupplies} from '../game/grove-ledger.js';
import {gearBattleNotice,itemCard,qualityLegend} from './equipment.js';
import {groveMaterialsPanel} from './grove/progression.js';
import {art} from './art.js';
import {button} from './markup.js';
import {methodHealing} from '../game/dao-state.js';

export const bagKinds={all:'Tất cả',equipment:'Trang bị',material:'Nguyên liệu',remedy:'Thuốc dưỡng thương',herb:'Linh dược',story:'Vật phẩm cơ duyên',artifact:'Pháp bảo'};
export const bagSorts={name:'Tên',value:'Giá trị tham chiếu'};
const sortByName=(a,b)=>a.name.localeCompare(b.name,'vi');
const select=(values,name,value)=>'<select data-bag-'+name+'>'+Object.entries(values).map(([id,label])=>
  '<option value="'+id+'"'+(id===value?' selected':'')+'>'+label+'</option>').join('')+'</select>';

export function bagContents(state,{kind='all',sort='name'}={}){
  const stash=destinyStock(state).stock,{currentHp,hp}=character(state);
  const equipment=inventory(state).map(id=>({id,...items[id]}));
  const finds=Object.entries(destinyItems).filter(([id,item])=>stash[id]>0&&
    (kind==='all'||(item.heal?kind==='herb':kind==='story'))).map(([id,item])=>({id,...item}));
  const order=(a,b)=>(sort==='value'?(b.value??0)-(a.value??0):0)||sortByName(a,b);
  const filtered=equipment.filter(item=>kind==='all'||kind==='equipment'&&item.slot!=='artifact'||kind==='artifact'&&item.slot==='artifact');
  const cards=filtered.length?'<div class="cards">'+filtered.sort(order).map(({id})=>itemCard(state,id)).join('')+'</div>'+qualityLegend():'';
  const {collected}=groveSupplies(state);
  const materials=['all','material','remedy'].includes(kind)&&(collected.fang||collected.wood)?groveMaterialsPanel(state,kind):'';
  const special=finds.length?'<div class="cards">'+finds.sort(order).map(item=>
    '<article class="item equipment-card panel block"><div class="item-frame">'+art(item.art,'item-icon','width="168" height="168"')+
    '</div><div><span class="item-grade">'+item.kind+' · ×'+stash[item.id]+'</span><h3>'+item.name+'</h3><p>'+item.description+
    '</p><p class="detail">Nguồn · '+item.source+'</p>'+
    (item.heal?(methodHealing(state)?'<p class="detail">Công pháp đang vận chuyển nâng mức hồi lên '+(item.heal+methodHealing(state))+' sinh mệnh.</p>':'')+
      button('Dùng '+item.name,'destinyUse','data-id="'+item.id+'" '+(!state.battle&&!state.groveBattle&&currentHp>0&&currentHp<hp?'':'disabled')):'')+
    '</div></article>').join('')+'</div>':'';
  return gearBattleNotice(state)+'<div class="bag-filters row-actions"><label>Loại vật phẩm '+select(bagKinds,'kind',kind)+'</label>'+
    '<label>Sắp xếp '+select(bagSorts,'sort',sort)+'</label></div>'+
    (cards+materials+special||'<p class="panel block">'+(kind==='all'?'Hoàn thành mục tiêu đầu tiên để nhận Mộc Kiếm. '+
      button('Xem mục tiêu','nav','data-target="tasks"'):'Chưa có vật phẩm thuộc nhóm này.')+'</p>')+
    (activeWeapon(state)&&!state.grants['battle:0']?'<p>'+button('Đến cổng làng','nav','class="primary" data-target="map"')+'</p>':'');
}
