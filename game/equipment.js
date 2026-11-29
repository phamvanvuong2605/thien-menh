import {character,equipmentRestriction,inventory} from './character.js';
import {equipmentOffers,groveMaterials,items} from './content.js';
import {groveSupplies} from './grove-ledger.js';
import {foundationOf} from './realms.js';
import {today} from './tasks.js';

export const equipmentBusy=state=>Boolean(state.battle||state.groveBattle);
const battleNotice='Hãy rời trận trước khi đổi hoặc nhận trang bị.';

export function equipItem(state,id,wear){
  if(equipmentBusy(state))throw Error(battleNotice);
  if(!inventory(state).includes(id))throw Error('Vật phẩm chưa có trong túi đồ.');
  if(wear!==undefined&&typeof wear!=='boolean')throw Error('Thao tác trang bị không hợp lệ.');
  const item=items[id],worn=state.equipped[item.slot]===id;
  const shouldWear=wear??!worn;
  if(shouldWear===worn)return null;
  const before=character(state);
  if(shouldWear){
    const restriction=equipmentRestriction(state,before.level,item);
    if(restriction)throw Error(item.name+' '+restriction.toLocaleLowerCase('vi')+'.');
    state.equipped[item.slot]=id;
  }else delete state.equipped[item.slot];

  const {hp}=character(state);
  if(hp!==before.hp){
    const progress=state.groveProgress??={injury:0,remedies:0};
    progress.injury=Math.max(0,hp-before.currentHp);
  }
  return (shouldWear?'Đã trang bị ':'Đã tháo ')+item.name+'.';
}

export function offerRestriction(state,id){
  const offer=equipmentOffers[id],item=items[id];
  if(equipmentBusy(state))return battleNotice;
  const {level,stone}=character(state);
  const restriction=equipmentRestriction(state,level,item);
  if(restriction)return restriction+'.';
  if(offer.requiresInsight&&!foundationOf(state).insight)return 'Cần học Nhịp Tĩnh Vân ở ghế đá và có ít nhất 10 phút tập trung đã xác nhận.';
  if(offer.materials){
    const {available}=groveSupplies(state);
    const missing=Object.entries(offer.materials).filter(([key,amount])=>available[key]<amount);
    if(missing.length)return 'Còn thiếu '+missing.map(([key,amount])=>(amount-available[key])+' '+groveMaterials[key].name).join(', ')+'.';
  }
  if(stone<offer.stone)return 'Cần thêm '+(offer.stone-stone)+' linh thạch.';
  return '';
}

export function acquireEquipment(state,id,site,date){
  const offer=Object.hasOwn(equipmentOffers,id)?equipmentOffers[id]:null;
  if(!offer||offer.site!==site)throw Error('Hãy hỏi đúng người phụ trách món trang bị này.');
  if(inventory(state).includes(id))return null;
  const restriction=offerRestriction(state,id);
  if(restriction)throw Error(restriction);
  state.equipmentOrders??={};
  state.equipmentOrders[id]=today(date);
  return 'Đã '+offer.action.toLocaleLowerCase('vi')+' '+items[id].name+'.';
}
