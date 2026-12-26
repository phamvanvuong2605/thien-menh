import {destinyItems,encounters,ironRepair} from './content.js';
import {today,validDay} from './tasks.js';

const recipes={ironRepair};
export const encounterRecipe=choice=>recipes[choice.recipe];
export function encounterReceipt(choice){
  return choice.recipe?{loot:encounterRecipe(choice).product}:choice.reward;
}
export function destinyStock(state){
  const stock=Object.fromEntries(Object.keys(destinyItems).map(id=>[id,0]));
  const spent={stone:0};
  for(const {find} of Object.values(state.grants)){
    if(Object.hasOwn(stock,find))stock[find]++;
  }
  for(const [id,record] of Object.entries(state.chronicle?.events??{})){
    for(const step of record.trail){
      const choice=encounters[id].nodes[step.node].choices[step.choice];
      const recipe=encounterRecipe(choice);
      if(recipe)spent.stone+=recipe.stone;
      for(const [item,n] of Object.entries(recipe?.ingredients??choice.uses??{}))stock[item]-=n;
    }
  }
  stock.dewLeaf-=state.destinyUses??0;
  return {stock,spent};
}

const haul='destiny-haul:dew:';
export function canGatherDew(state,date){
  const first=state.grants['encounter:dewbank'];
  const day=today(date);
  return state.chronicle?.events.dewbank?.node==='picked'&&first?.find==='dewLeaf'&&first.day<day&&
    !Object.keys(state.grants).some(key=>key.startsWith(haul)&&key.slice(haul.length)>=day);
}
export function gatherDew(state,date){
  if(!canGatherDew(state,date))return null;
  const day=today(date);
  state.grants[haul+day]={type:'destiny-haul',day,xp:0,stone:0,spirit:0,find:'dewLeaf'};
  return 'Đã hái một Lá Ngưng Lộ. Vạt cây nghỉ đến ngày tiếp theo.';
}
export function validDewHaul(state,key,grant){
  const day=key.slice(haul.length),first=state.grants['encounter:dewbank'];
  return key.startsWith(haul)&&validDay(day)&&grant.day===day&&first?.find==='dewLeaf'&&first.day<day&&
    grant.find==='dewLeaf'&&!grant.xp&&!grant.stone&&!grant.spirit&&grant.loot===undefined;
}
