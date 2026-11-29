import {applyExploration,explorationActions} from './exploration.js';
import {applyRealm,realmActions} from './realms.js';
import {applyMartial,martialActions} from './martial.js';
import {applyGrove,groveActions} from './grove-ledger.js';
import {outfitOf,selectAppearance} from './identity.js';
import {avatars,items} from './content.js';
import {totals} from './economy.js';
import {applyFocus,focusActions} from './focus.js';
import {isJourneyAction,journeyAction} from './journey.js';
import {character,equipmentReady,inventory} from './character.js';
import {encounter,turn} from './combat.js';

export const fresh = () => ({version:2,profile:null,tasks:[],grants:{},groups:[],rest:[],diary:{},spent:0,equipped:{},battle:null,result:null,
  timer:null,seconds:0,log:[],muted:true});
function journal(s,d,message) {
  s.log.unshift({at:d.toISOString(),message});
  s.log=s.log.slice(0,300);
}
export function apply(original,action,d=new Date(),id=()=>crypto.randomUUID()) {
  const s=structuredClone(original);
  const {type}=action;
  let message='';
  if (!s.profile && type!=='create') throw Error('Hãy tạo nhân vật trước.');
  if(isJourneyAction(type)){
    message=journeyAction(s,action,d,id);
    if(['complete','undo','step','undoWork'].includes(type)){
      const before=totals(original),after=totals(s);
      const changes=[['xp','EXP'],['stone','linh thạch'],['spirit','linh lực']].map(([key,label])=>{
        const difference=after[key]-before[key];
        return difference?(difference>0?'+':'')+difference+' '+label:'';
      }).filter(Boolean);
      if(changes.length)message+=' · '+changes.join(' · ');
    }
    journal(s,d,message);
    return {state:s,message};
  }
  if(focusActions.has(type)){
    message=applyFocus(s,action,d,id);
    if(message===null)return {state:original,message:''};
    if(message)journal(s,d,message);
    return {state:s,message};
  }
  if(realmActions.has(type)||groveActions.has(type)||martialActions.has(type)||explorationActions.has(type)){
    if(realmActions.has(type))message=applyRealm(s,action,d);
    else if(martialActions.has(type))message=applyMartial(s,action);
    else if(groveActions.has(type))message=applyGrove(s,action,d,id);
    else message=applyExploration(s,action,d);
    if(message===null)return {state:original,message:''};
    if(message)journal(s,d,message);
    return {state:s,message};
  }
  switch(type) {
    case 'create': {
      const name=String(action.name ?? '').trim();
      if (s.profile || !name || name.length>24 || !avatars.includes(action.avatar)) throw Error('Chọn ngoại hình và tên từ 1 đến 24 ký tự.');
      s.profile={name,avatar:action.avatar};
      message='Bắt đầu hành trình tại Thôn Khởi Nguyên.';
      break;
    }
    case 'appearance':
      if(action.avatar===s.profile.avatar && action.outfit===outfitOf(s.profile))return {state:original,message};
      selectAppearance(s,action.avatar,action.outfit);
      message='Đã đổi ngoại hình.';
      break;
    case 'equip': {
      const item=items[action.id];
      if (s.battle || !inventory(s).includes(action.id)) throw Error('Chỉ đổi trang bị sở hữu khi ở ngoài trận đấu.');
      if (s.equipped[item.slot]===action.id) {
        delete s.equipped[item.slot];
        message='Đã tháo '+item.name;
      } else {
        if(!equipmentReady(character(s).level,item))throw Error(item.name+' cần cấp '+item.level+'.');
        s.equipped[item.slot]=action.id;
        message='Đã trang bị '+item.name;
      }
      break;
    }
    case 'encounter':
      encounter(s,action.i);
      message='Tiến vào trận đấu.';
      break;
    case 'turn':
      message=turn(s,action.move,d);
      break;
    case 'sound':
      s.muted=!s.muted;
      break;
    default:
      throw Error('Thao tác không hợp lệ.');
  }
  if (message) journal(s,d,message);
  return {state:s,message};
}
