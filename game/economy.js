import {fields, priorities} from './content.js';
import {today} from './tasks.js';
const baseXp = [10,25,50,100,200];
export const totals = s => Object.values(s.grants).reduce((sum,g)=>({
  xp:sum.xp+g.xp, stone:sum.stone+g.stone, spirit:sum.spirit+g.spirit
}),{xp:0,stone:0,spirit:-s.spent});
export function taskReward(s,t,d) {
  const day=today(d);
  const small = Object.values(s.grants).filter(g=>g.type==='task' && g.day===day && g.small).length;
  const factor = t.difficulty < 2 && small >= 4 ? .4 : 1;
  return {
    type:'task',day,small:t.difficulty<2,field:fields[t.field],
    xp:Math.round(baseXp[t.difficulty]*[.9,1,1.2][priorities.indexOf(t.priority)]*factor),
    stone:Math.max(1,Math.round((3+t.difficulty*3)*factor)),
    spirit:Math.max(1,Math.round((6+t.difficulty*2)*factor))
  };
}
