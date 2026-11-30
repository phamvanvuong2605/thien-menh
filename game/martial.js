import {autoModes} from './grove-auto.js';
import {activeWeapon,character} from './character.js';
import {groveSkills,items,masterySpecs} from './content.js';
import {masteryOf} from './dao-state.js';
import {taskGrant} from './economy.js';

export const baseSlots=['strike','gale','ward','dash','','',''];
export const fixedMartialSlot=index=>index===0||index===3;
export const martialUnlocks={
  leaf:{text:'Cấp 2, 15 phút tập trung đã xác nhận hoặc lĩnh ngộ dấu kiếm trên vách đá',
    check:s=>character(s).level>=2||s.seconds>=900||s.chronicle?.events.bladecliff?.node==='understood'},
  thunder:{text:'Hạ Thanh Lang lần đầu hoặc 30 phút tập trung đã xác nhận',check:s=>!!s.grants['grove:wolf']||s.seconds>=1800},
  frost:{text:'Ba khoản ghi nhận từ mục tiêu thực tế hoặc Dấu mạch Bạch Hoa',check:s=>!!s.realm?.traceAt||Object.values(s.grants).filter(g=>taskGrant(g)&&(g.xp>0||g.attribute===true)).length>=3}
};
export const defaultGroveAuto={mode:'normal',allowed:[]};
export const martialOf=s=>s.martial??{learned:[],slots:[...baseSlots]};
export const knowsMartial=(s,id)=>!!id&&(baseSlots.includes(id)||martialOf(s).learned.includes(id));
export function martialBenefits(s){
  const mastered=id=>masteryOf(s,id).rank*masterySpecs[id].step;
  return {leafRecovery:mastered('leaf')+(items[activeWeapon(s)]?.leafRecovery??0),
    wardDuration:mastered('ward'),dashCooldown:mastered('dash')};
}
export function validMartial(data){
  if(!data||!Array.isArray(data.learned)||!Array.isArray(data.slots))return false;
  const {learned,slots,auto}=data,filled=slots.filter(Boolean);
  if(auto!==undefined&&(!auto||!Object.hasOwn(autoModes,auto.mode)||!Array.isArray(auto.allowed)||
    new Set(auto.allowed).size!==auto.allowed.length||auto.allowed.some(id=>!id||!slots.includes(id)||['strike','dash'].includes(id))))return false;
  return new Set(learned).size===learned.length&&learned.every(id=>Object.hasOwn(martialUnlocks,id))&&
    slots.length===baseSlots.length&&new Set(filled).size===filled.length&&
    slots.every((id,index)=>fixedMartialSlot(index)?id===baseSlots[index]:id===''||knowsMartial({martial:data},id));
}
export const martialActions=new Set(['martialLearn','martialSlot','martialAuto']);
export function applyMartial(s,action){
  const data=martialOf(s);
  if(action.type==='martialLearn'){
    const id=action.id,unlock=Object.hasOwn(martialUnlocks,id)?martialUnlocks[id]:null;
    if(!unlock)throw Error('Không tìm thấy bí quyết.');
    if(knowsMartial(s,id))return null;
    if(!unlock.check(s))throw Error('Điều kiện học chưa đủ.');
    data.learned.push(id);
    s.martial=data;
    return 'Đã học '+groveSkills[id].name+'. Chọn ô để gắn chiêu vào thanh.';
  }
  if(action.type==='martialAuto'){
    data.auto={mode:action.mode,allowed:action.allowed};
    if(!validMartial(data))throw Error('Chọn các chiêu đang gắn và cách tự chiến hợp lệ.');
    s.martial=data;
    return 'Đã lưu tùy chọn tự chiến.';
  }
  const slot=action.slot,id=action.id;
  if(!Number.isInteger(slot)||slot<0||slot>=baseSlots.length||fixedMartialSlot(slot)||id!==''&&!knowsMartial(s,id)||['strike','dash'].includes(id)){
    throw Error('Ô hoặc kỹ năng chưa hợp lệ.');
  }
  if(data.slots[slot]===id)return null;
  const old=id?data.slots.indexOf(id):-1;
  if(old>=0)data.slots[old]=data.slots[slot];
  data.slots[slot]=id;
  if(data.auto)data.auto.allowed=data.auto.allowed.filter(id=>data.slots.includes(id));
  s.martial=data;
  return 'Đã lưu thanh kỹ năng.';
}
