import {priorities} from './content.js';
import {lookupField,today} from './tasks.js';
import {destinyStock} from './destiny-stock.js';
import {equipmentExpenses} from './equipment-stock.js';

const baseXp=[10,25,50,100,200];
export const taskLimits={xp:750,stone:130,spirit:135,attributes:12};
export function totals(s){
  const total=Object.values(s.grants).reduce((sum,g)=>({
    xp:sum.xp+g.xp,stone:sum.stone+g.stone,spirit:sum.spirit+g.spirit
  }),{xp:0,stone:0,spirit:-s.spent});
  total.stone=Math.max(0,total.stone-destinyStock(s).spent.stone-equipmentExpenses(s).stone);
  return total;
}
export const taskGrant=g=>g.type==='task'||g.type==='milestone';
export const grantsAttribute=g=>taskGrant(g)&&g.attribute!==false;
export function nominalTaskReward(task){
  const effort=1+Math.min(.2,Math.max(0,(task.minutes??0)-20)/500);
  return {
    xp:Math.min(240,Math.round(baseXp[task.difficulty]*[.9,1,1.2][priorities.indexOf(task.priority)]*effort)),
    stone:Math.round((3+task.difficulty*3)*effort),
    spirit:Math.min(14,Math.round((6+task.difficulty*2)*effort))
  };
}
export function taskReward(s,task,d,{part,attribute=true}={}){
  const day=today(d),small=task.difficulty<2;
  const earned=Object.values(s.grants).filter(g=>taskGrant(g)&&g.day===day);
  const reduced=small&&earned.filter(g=>g.type==='task'&&g.small&&g.attribute!==false).length>=4;
  const budget=nominalTaskReward(task);
  for(const kind of ['xp','stone','spirit']){
    const base=budget[kind];
    const share=part?Math.floor(base*part.to/task.target)-Math.floor(base*part.from/task.target):base;
    const value=reduced?(share?Math.max(1,Math.round(share*.4)):0):share;
    budget[kind]=Math.min(value,Math.max(0,taskLimits[kind]-earned.reduce((total,g)=>total+g[kind],0)));
  }
  return {
    type:part?'milestone':'task',day,small,field:lookupField(s,task),...budget,
    attribute:attribute&&earned.filter(grantsAttribute).length<taskLimits.attributes
  };
}
