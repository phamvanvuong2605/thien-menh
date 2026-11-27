import {knowsMartial} from './martial.js';
import {groveEnemies,groveSkills} from './content.js';
import {character,inventory} from './character.js';
import {today} from './tasks.js';

export const groveActions=new Set(['groveEnter','groveSpend','groveDefeat','groveLeave']);
export function applyGrove(s,action,d,id){
  if(action.type==='groveEnter'){
    if(s.battle||!inventory(s).includes(s.equipped.weapon))throw Error('Kết thúc ải theo lượt và trang bị kiếm trước khi vào Thanh Trúc Lâm.');
    s.groveBattle={id:id()};
    return 'Đã vào Thanh Trúc Lâm.';
  }
  if(!s.groveBattle||s.groveBattle.id!==action.id)return null;
  if(action.type==='groveLeave'){
    delete s.groveBattle;
    return 'Đã trở về Thôn Khởi Nguyên.';
  }
  if(s.battle)throw Error('Một trận theo lượt đang diễn ra.');
  if(action.type==='groveSpend'){
    const key=action.skill??'gale';
    const skill=Object.hasOwn(groveSkills,key)?groveSkills[key]:null;
    if(!knowsMartial(s,key))throw Error('Chưa lĩnh ngộ kỹ năng này.');
    if(!skill?.cost)throw Error('Kỹ năng này không cần giao dịch linh lực.');
    if(character(s).spirit<skill.cost)throw Error(skill.name+' cần '+skill.cost+' linh lực.');
    s.spent+=skill.cost;
    return '';
  }
  if(!Object.hasOwn(groveEnemies,action.enemy))throw Error('Không tìm thấy đối thủ trong rừng.');
  const key='grove:'+action.enemy;
  if(Object.hasOwn(s.grants,key))return null;
  const {name,xp,stone}=groveEnemies[action.enemy];
  s.grants[key]={type:'grove',day:today(d),xp,stone,spirit:0};
  return 'Hạ '+name+' · +'+xp+' EXP · +'+stone+' linh thạch.';
}
