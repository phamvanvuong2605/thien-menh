import {chronicleOf} from './exploration.js';
import {groveSupplies} from './grove-ledger.js';
import {groveQuestSpecs} from './content.js';

export function groveQuests(state){
  const {collected,used}=groveSupplies(state);
  const complete={
    place:Object.keys(chronicleOf(state).places).length>0,
    wolf:Boolean(state.grants['grove:wolf']),
    wraith:Boolean(state.grants['grove:wraith']),
    harvest:collected.fang>0&&collected.wood>0,
    remedy:used>0,
    realm:Boolean(state.realm?.at),
    purchased:Boolean(state.equipmentOrders?.trailRobe||state.equipmentOrders?.darkIron),
    repaired:state.grants['encounter:ironforge']?.loot==='reedIron',
    madeBoots:Boolean(state.equipmentOrders?.bambooBoots),
    daoLearned:Boolean(state.dao?.learned.length),
    daoPracticed:Object.values(state.dao?.practice??{}).some(days=>days.length),
    daoOpened:(state.realm?.stage??0)>=1
  };
  return groveQuestSpecs.map(({name,steps})=>({name,steps:Object.entries(steps).map(([id,label])=>[label,complete[id]])}));
}
