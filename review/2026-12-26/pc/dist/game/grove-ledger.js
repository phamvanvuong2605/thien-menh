import {activePath} from './cultivation-paths.js';
import {chronicleOf,eventRecord,hasGrowth} from './exploration.js';
import {activeMartial,knowsActiveMartial,martialBenefits} from './martial.js';
import {groveEncounters,groveEnemies,groveHarvest,groveMaterials,groveRemedy,groveSkills,items} from './content.js';
import {swordMartial} from './sword-content.js';
import {methodTempo} from './dao-state.js';
import {recordMastery} from './dao.js';
import {activeWeapon,character} from './character.js';
import {equipmentExpenses} from './equipment-stock.js';
import {today} from './tasks.js';

export const groveKind=s=>s.groveBattle?.kind??'patrol';
export const grovePractice=s=>s.groveBattle?.practice===true;
export const groveExpedition=s=>s.groveBattle?.expedition===true;
export const groveSupplies=s=>{
  const used=s.groveProgress?.remedies??0;
  const collected=Object.fromEntries(Object.keys(groveMaterials).map(id=>[id,0]));
  for(const grant of Object.values(s.grants)){
    if(Object.hasOwn(collected,grant.material))collected[grant.material]++;
  }
  const {materials}=equipmentExpenses(s);
  return {collected,used,available:Object.fromEntries(Object.entries(collected).map(([id,n])=>[id,n-used*groveRemedy.ingredients[id]-(materials[id]??0)]))};
};
export function canUseGroveRemedy(s){
  const {currentHp,hp}=character(s);
  return currentHp>0&&currentHp<hp&&Object.values(groveSupplies(s).available).every(n=>n>0);
}
export function groveStats(s){
  const stats=character(s);
  stats.path=activePath(s);
  stats.groveIntegrated=true;
  stats.skills=activeMartial(s).slots.filter(Boolean);
  stats.weapon=activeWeapon(s);
  if(stats.path==='sword')stats.tempoBonus=methodTempo(s);
  stats.martialBenefits=martialBenefits(s);
  if(!grovePractice(s))return stats;
  const borrowedSword=activeWeapon(s)?0:items.sword.power;
  return {...stats,weapon:stats.weapon??'sword',attack:stats.attack+borrowedSword,currentHp:stats.hp,spirit:10,maxSpirit:10};
}
export function canTrialFromSluice(s){
  const record=eventRecord(s,'inheritance');
  return !!chronicleOf(s).places.sluice&&!!record&&
    (record.waterWitnessAt?hasGrowth(s)&&['seal','observed'].includes(record.node):record.node==='seal');
}
export const canChallengeGrove=(s,kind)=>kind==='patrol'||
  kind==='elite'&&(!!s.grants['grove:wolf']&&!!s.grants['grove:wraith']||
    canTrialFromSluice(s))||
  kind==='king'&&!!s.grants['grove:elite'];
export const groveActions=new Set(['groveEnter','groveSpend','groveDefeat','groveLeave','groveWound','groveFinish','groveRest','groveRemedy']);
const condition=s=>s.groveProgress??={injury:0,remedies:0};
function victory(s,kind,day){
  const rewards=[];
  for(const id of groveEncounters[kind].foes){
    const {xp,stone,loot}=groveEnemies[id];
    const first='grove:'+id,previous=s.grants[first],material=groveHarvest[id];
    if(!previous){
      s.grants[first]={type:'grove',day,xp,stone,spirit:0,...(loot?{loot}:{}),...(material?{material}:{})};
      rewards.push('+'+xp+' EXP, +'+stone+' linh thạch'+(loot?' và '+items[loot].name:''));
    }else if(material&&!(previous.day===day&&previous.material)){
      const key='grove-haul:'+id+':'+day;
      if(!Object.hasOwn(s.grants,key)){
        s.grants[key]={type:'grove-haul',day,xp:0,stone:0,spirit:0,material};
        rewards.push(groveMaterials[material].name);
      }
      continue;
    }
    if(material&&!previous)rewards.push(groveMaterials[material].name);
  }
  return rewards.length?'Thắng trận · '+rewards.join(' · ')+'.':'Thắng trận. Chiến lợi phẩm hôm nay đã về túi.';
}
export function applyGrove(s,action,d,id){
  if(action.type==='groveRest'){
    if(s.battle)throw Error('Hãy rời trận trước khi dưỡng thương.');
    if(!(s.groveProgress?.injury>0))return null;
    condition(s).injury=0;
    delete s.groveBattle;
    return 'Đã hồi đầy sinh mệnh tại Thôn Khởi Nguyên.';
  }
  if(action.type==='groveRemedy'){
    if(s.battle||action.id&&(s.groveBattle?.id!==action.id||!groveExpedition(s)||s.groveBattle.outcome))
      throw Error('Hiện chưa thể dùng thuốc dưỡng thương.');
    if(!canUseGroveRemedy(s))throw Error('Cần sinh mệnh trên 0, có vết thương, một nanh và một Mộc tinh.');
    const progress=condition(s);
    progress.injury=Math.max(0,progress.injury-groveRemedy.heal-character(s).healingBonus);
    progress.remedies++;
    if(!action.id)delete s.groveBattle;
    return 'Đã dùng '+groveRemedy.name.toLowerCase()+'.';
  }
  if(action.type==='groveEnter'){
    const practice=action.practice===true,kind=action.kind??'patrol';
    const expedition=action.expedition===true&&!practice;
    if(s.battle||!practice&&(!activeWeapon(s)||activePath(s)==='sword'&&!swordMartial.weapons.includes(activeWeapon(s))))
      throw Error('Kết thúc ải theo lượt và trang bị kiếm trước khi vào Thanh Trúc Lâm.');
    if(practice&&(kind!=='patrol'||action.origin))throw Error('Lượt tập dùng bãi tuần rừng.');

    if(!canChallengeGrove(s,kind))throw Error('Hãy hoàn thành thử thách trước ở bãi trúc.');
    const fromSluice=action.origin==='sluice';
    const fromTrail=expedition&&kind==='patrol'&&action.origin==='trail';
    if(fromSluice&&(kind!=='elite'||!canTrialFromSluice(s)))throw Error('Hãy đọc dấu bên phiến đá trước.');
    if(expedition&&!character(s).currentHp)throw Error('Hãy dưỡng thương tại Thôn Khởi Nguyên trước khi xuất phát.');
    s.groveBattle={id:id(),...(practice?{practice:true}:{}),...(expedition?{expedition:true,checkpoint:0}:{}),
      ...(kind==='patrol'?{}:{kind}),...(fromSluice?{origin:'sluice'}:fromTrail?{origin:'trail'}:{})};
    if(practice)return 'Bắt đầu luyện tập với linh lực mượn.';
    return 'Đã vào Thanh Trúc Lâm · '+groveEncounters[kind].name+'.';
  }
  if(!s.groveBattle||s.groveBattle.id!==action.id)return null;
  const session=s.groveBattle;
  if(action.type==='groveLeave'){
    const returnToSluice=s.groveBattle.origin==='sluice';
    const practice=grovePractice(s);
    delete s.groveBattle;
    if(practice)return 'Đã rời lượt tập.';
    if(session.expedition&&!session.outcome)return 'Đã rút lui. Vết thương và linh lực tiêu hao được giữ lại.';
    if(session.origin==='trail'&&session.outcome!=='defeat')return 'Đã trở lại lối dạo Thanh Trúc Lâm.';
    return returnToSluice&&session.outcome!=='defeat'?'Đã trở về phiến đá giữ dòng.':'Đã trở về Thôn Khởi Nguyên.';
  }
  if(s.battle)throw Error('Một trận theo lượt đang diễn ra.');
  const practice=grovePractice(s);
  if(action.type==='groveFinish'&&(session.expedition||practice)){
    if(session.outcome||session.practiceRecorded)return null;
    if(action.outcome==='defeat'&&session.checkpoint>0){
      session.outcome='defeat';
      return 'Thất bại ở Thanh Trúc Lâm. Hãy về làng dưỡng thương.';
    }
    if(practice&&action.outcome!=='victory')return null;
    const kind=groveKind(s),enemies=groveEncounters[kind].foes;
    if(action.outcome!=='victory'||(!practice&&!character(s).currentHp)||!Array.isArray(action.enemies)||
        action.enemies.length!==enemies.length||!enemies.every(enemy=>action.enemies.includes(enemy)))
      throw Error('Kết quả lượt thách đấu chưa hợp lệ.');
    const day=today(d),mastery=recordMastery(s,action.proofs,day,key=>knowsActiveMartial(s,key));
    if(practice){
      session.practiceRecorded=true;
      return mastery;
    }
    session.outcome='victory';
    return [victory(s,kind,day),mastery].filter(Boolean).join(' ');
  }
  if(practice||session.outcome)return null;
  if(action.type==='groveWound'){
    if(!session.expedition||action.sequence<=session.checkpoint)return null;
    if(action.sequence!==session.checkpoint+1||!Number.isSafeInteger(action.amount)||action.amount<1||action.amount>1e6)
      throw Error('Mốc sinh mệnh không hợp lệ.');
    const progress=condition(s);
    progress.injury=Math.min(1e9,progress.injury+Math.min(action.amount,character(s).currentHp));
    session.checkpoint=action.sequence;
    return '';
  }
  if(action.type==='groveFinish')return null;
  if(action.type==='groveSpend'){
    const key=action.skill??'gale';
    const skill=Object.hasOwn(groveSkills,key)?groveSkills[key]:null;
    if(!knowsActiveMartial(s,key))throw Error('Chưa lĩnh ngộ kỹ năng này.');
    if(activePath(s)==='sword'&&!activeMartial(s).slots.includes(key))throw Error('Võ học chưa gắn trên thanh Kiếm đạo.');
    if(!skill?.cost)throw Error('Kỹ năng này không cần giao dịch linh lực.');
    if(character(s).spirit<skill.cost)throw Error(skill.name+' cần '+skill.cost+' linh lực.');
    s.spent+=skill.cost;
    return '';
  }
  if(session.expedition)throw Error('Chiến lợi phẩm được ghi khi kết thúc lượt thách đấu.');
  if(!groveEncounters[groveKind(s)].foes.includes(action.enemy))throw Error('Đối thủ không thuộc lượt thách đấu này.');
  const key='grove:'+action.enemy;
  if(Object.hasOwn(s.grants,key))return null;
  const {name,xp,stone,loot}=groveEnemies[action.enemy];
  s.grants[key]={type:'grove',day:today(d),xp,stone,spirit:0,...(loot?{loot}:{})};
  return 'Hạ '+name+' · +'+xp+' EXP · +'+stone+' linh thạch.';
}
