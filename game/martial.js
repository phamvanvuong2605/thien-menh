import {character} from './character.js';
import {groveSkills} from './content.js';
import {taskGrant} from './economy.js';

export const baseSlots=['strike','gale','ward','dash','','',''];
export const fixedMartialSlot=index=>index===0||index===3;
export const martialUnlocks={
  leaf:{text:'Cấp 2 hoặc 15 phút tập trung đã xác nhận',check:s=>character(s).level>=2||s.seconds>=900},
  thunder:{text:'Hạ Thanh Lang lần đầu hoặc 30 phút tập trung đã xác nhận',check:s=>!!s.grants['grove:wolf']||s.seconds>=1800},
  frost:{text:'Ba khoản ghi nhận từ mục tiêu thực tế',check:s=>Object.values(s.grants).filter(g=>taskGrant(g)&&(g.xp>0||g.attribute===true)).length>=3}
};
export const martialOf=s=>s.martial??{learned:[],slots:[...baseSlots]};
export const knowsMartial=(s,id)=>!!id&&(baseSlots.includes(id)||martialOf(s).learned.includes(id));
export function validMartial(data){
  if(!data||!Array.isArray(data.learned)||!Array.isArray(data.slots))return false;
  const {learned,slots}=data,filled=slots.filter(Boolean);
  return new Set(learned).size===learned.length&&learned.every(id=>Object.hasOwn(martialUnlocks,id))&&
    slots.length===baseSlots.length&&new Set(filled).size===filled.length&&
    slots.every((id,index)=>fixedMartialSlot(index)?id===baseSlots[index]:id===''||knowsMartial({martial:data},id));
}
export const martialActions=new Set(['martialLearn','martialSlot']);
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
  const slot=action.slot,id=action.id;
  if(!Number.isInteger(slot)||slot<0||slot>=baseSlots.length||fixedMartialSlot(slot)||id!==''&&!knowsMartial(s,id)||['strike','dash'].includes(id)){
    throw Error('Ô hoặc kỹ năng chưa hợp lệ.');
  }
  if(data.slots[slot]===id)return null;
  const old=id?data.slots.indexOf(id):-1;
  if(old>=0)data.slots[old]=data.slots[slot];
  data.slots[slot]=id;
  s.martial=data;
  return 'Đã lưu thanh kỹ năng.';
}
