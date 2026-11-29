import {equipmentOffers} from './equipment-content.js';
import {validDay} from './tasks.js';

export const equipmentOrders=state=>Object.keys(state.equipmentOrders??{});

export function equipmentExpenses(state){
  const spent={stone:0,materials:{}};
  for(const id of equipmentOrders(state)){
    const offer=equipmentOffers[id];
    spent.stone+=offer.stone;
    for(const [key,amount] of Object.entries(offer.materials??{})){
      spent.materials[key]=(spent.materials[key]??0)+amount;
    }
  }
  return spent;
}

export function validEquipmentOrders(state){
  const orders=state.equipmentOrders;
  return orders===undefined||Boolean(state.profile&&orders&&typeof orders==='object'&&!Array.isArray(orders)&&
    Object.entries(orders).every(([id,day])=>Object.hasOwn(equipmentOffers,id)&&validDay(day)));
}
