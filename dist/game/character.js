import {wardInheritanceBonus} from './inheritance.js';
import {realmStats} from './realms.js';
import {fields,items} from './content.js';
import {grantsAttribute,taskGrant,totals} from './economy.js';
import {equipmentOrders} from './equipment-stock.js';
import {methodDefense,methodHealing} from './dao-state.js';
const levelFor=xp=>Math.min(100,1+Math.floor(xp/75));
export function equipmentRestriction(state,level,item){
  if(item.realm&&state.realm?.id!==item.realm)return 'Cần cảnh giới Luyện Khí';
  if(level<(item.level??1))return 'Cần cấp '+item.level;
  return '';
}
export function activeWeapon(s){
  const id=s.equipped.weapon;
  return inventory(s).includes(id)&&!equipmentRestriction(s,levelFor(totals(s).xp),items[id])?id:null;
}
export function inventory(s) {
  const earned = Object.values(s.grants);
  return [...new Set([
    ...(earned.some(g=>taskGrant(g)&&(g.xp>0||grantsAttribute(g))) ? ['sword'] : []),
    ...earned.map(g=>g.loot).filter(Boolean),...equipmentOrders(s)
  ])];
}
export function character(s) {
  const resources=totals(s),realm=realmStats(s);
  const level=levelFor(resources.xp);
  const attributes=Object.fromEntries([...new Set(Object.values(fields))].map(field=>[field,1]));
  for (const g of Object.values(s.grants)) if(grantsAttribute(g)) attributes[g.field]++;
  const owned=inventory(s);
  const equipped=Object.entries(s.equipped).filter(([slot,id])=>owned.includes(id)&&items[id]?.slot===slot&&
    !equipmentRestriction(s,level,items[id])).map(([,id])=>items[id]);
  const bonus=stat=>equipped.filter(item=>item.stat===stat).reduce((sum,item)=>sum+item.power,0);
  const hp=26+(level-1)*5+(attributes['Thể chất']-1)*2+realm.hp+bonus('Sinh mệnh tối đa');
  return { ...resources, spirit:Math.max(0,resources.spirit), level, attributes,
    hp,currentHp:Math.max(0,hp-(s.groveProgress?.injury??0)),maxSpirit:resources.spirit+s.spent,
    attack:5+(level-1)*3+Math.floor((attributes['Năng lực']+attributes['Ý chí']-2)/2)+bonus('Công kích')+(realm.attack??0),
    defense:2+(level-1)+Math.floor((attributes['Thể chất']-1)/2)+bonus('Phòng ngự')+realm.defense+methodDefense(s),
    wardBonus:wardInheritanceBonus(s)+bonus('Thời gian Hộ Thể'),moveBonus:bonus('Bước chân'),
    healingBonus:methodHealing(s),
    strikeRecovery:equipped.find(item=>item.slot==='weapon')?.strikeRecovery??0,
    speed:5+level+Math.floor((attributes['Ý chí']-1)/2),
    xpInLevel:level===100?75:resources.xp%75
  };
}
