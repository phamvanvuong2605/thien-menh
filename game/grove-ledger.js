import {chronicleOf,eventRecord} from './exploration.js';
import {knowsMartial} from './martial.js';
import {groveEncounters,groveEnemies,groveSkills,items} from './content.js';
import {character,inventory} from './character.js';
import {today} from './tasks.js';

export const groveKind=s=>s.groveBattle?.kind??'patrol';
export const grovePractice=s=>s.groveBattle?.practice===true;
export function groveStats(s){
  const stats=character(s);
  if(!grovePractice(s))return stats;
  const borrowedSword=inventory(s).includes(s.equipped.weapon)?0:items.sword.power;
  return {...stats,attack:stats.attack+borrowedSword,spirit:10};
}
const canTrialFromSluice=s=>!!chronicleOf(s).places.sluice&&eventRecord(s,'inheritance')?.node==='seal';
export const canChallengeGrove=(s,kind)=>kind==='patrol'||
  kind==='elite'&&(!!s.grants['grove:wolf']&&!!s.grants['grove:wraith']||
    canTrialFromSluice(s))||
  kind==='king'&&!!s.grants['grove:elite'];
export const groveActions=new Set(['groveEnter','groveSpend','groveDefeat','groveLeave']);
export function applyGrove(s,action,d,id){
  if(action.type==='groveEnter'){
    const practice=action.practice===true,kind=action.kind??'patrol';
    if(s.battle||!practice&&!inventory(s).includes(s.equipped.weapon))
      throw Error('Kết thúc ải theo lượt và trang bị kiếm trước khi vào Thanh Trúc Lâm.');
    if(practice&&(kind!=='patrol'||action.origin))throw Error('Lượt tập dùng bãi tuần rừng.');

    if(!canChallengeGrove(s,kind))throw Error('Hãy hoàn thành thử thách trước ở bãi trúc.');
    const fromSluice=action.origin==='sluice';
    if(fromSluice&&(kind!=='elite'||!canTrialFromSluice(s)))throw Error('Hãy đọc dấu bên phiến đá trước.');
    s.groveBattle={id:id(),...(practice?{practice:true}:{}),...(kind==='patrol'?{}:{kind}),...(fromSluice?{origin:'sluice'}:{})};
    if(practice)return 'Bắt đầu luyện tập với linh lực mượn.';
    return 'Đã vào Thanh Trúc Lâm · '+groveEncounters[kind].name+'.';
  }
  if(!s.groveBattle||s.groveBattle.id!==action.id)return null;
  if(action.type==='groveLeave'){
    const returnToSluice=s.groveBattle.origin==='sluice';
    const practice=grovePractice(s);
    delete s.groveBattle;
    if(practice)return 'Đã rời lượt tập.';
    return returnToSluice?'Đã trở về phiến đá giữ dòng.':'Đã trở về Thôn Khởi Nguyên.';
  }
  if(s.battle)throw Error('Một trận theo lượt đang diễn ra.');
  if(grovePractice(s))return null;
  if(action.type==='groveSpend'){
    const key=action.skill??'gale';
    const skill=Object.hasOwn(groveSkills,key)?groveSkills[key]:null;
    if(!knowsMartial(s,key))throw Error('Chưa lĩnh ngộ kỹ năng này.');
    if(!skill?.cost)throw Error('Kỹ năng này không cần giao dịch linh lực.');
    if(character(s).spirit<skill.cost)throw Error(skill.name+' cần '+skill.cost+' linh lực.');
    s.spent+=skill.cost;
    return '';
  }
  if(!groveEncounters[groveKind(s)].foes.includes(action.enemy))throw Error('Đối thủ không thuộc lượt thách đấu này.');
  const key='grove:'+action.enemy;
  if(Object.hasOwn(s.grants,key))return null;
  const {name,xp,stone,loot}=groveEnemies[action.enemy];
  s.grants[key]={type:'grove',day:today(d),xp,stone,spirit:0,...(loot?{loot}:{})};
  return 'Hạ '+name+' · +'+xp+' EXP · +'+stone+' linh thạch.';
}
