import {applyExploration,explorationActions} from './exploration.js';
import {applyRealm,pinLegacyStage,realmActions} from './realms.js';
import {activePath,applyPath,pathActions} from './cultivation-paths.js';
import {applyDao,daoActions} from './dao.js';
import {applyMartial,martialActions} from './martial.js';
import {applyGrove,groveActions} from './grove-ledger.js';
import {outfitOf,selectAppearance} from './identity.js';
import {avatars} from './content.js';
import {acquireEquipment,equipItem} from './equipment.js';
import {totals} from './economy.js';
import {applyFocus,focusActions} from './focus.js';
import {isJourneyAction,journeyAction} from './journey.js';
import {today} from './tasks.js';
import {encounter,turn} from './combat.js';
import {applyDay,dayActions,keepWithinDue,prune} from './dong-ngay.js';
import {applyBig,bigActions} from './khai-nguyen.js';
import {afterAction,applyTuHanh,isTuHanhAction} from './tu-hanh.js';

export const fresh = () => ({version:2,profile:null,tasks:[],grants:{},groups:[],rest:[],diary:{},spent:0,equipped:{},battle:null,result:null,
  timer:null,seconds:0,log:[],muted:true});
function journal(s,d,message) {
  s.log.unshift({at:d.toISOString(),message});
  s.log=s.log.slice(0,300);
}
export function apply(original,action,d=new Date(),id=()=>crypto.randomUUID()) {
  const s=structuredClone(original);
  pinLegacyStage(s);
  const {type}=action;
  let message='';
  if (!s.profile && type!=='create') throw Error('Hãy tạo nhân vật trước.');
  if(dayActions.has(type))return applyDay(s,action,d,id,(state,next,nextId=id)=>apply(state,next,d,nextId));
  if(bigActions.has(type)){
    const result=applyBig(s,action,d);
    if(result.message)journal(result.state,d,result.message);
    return result;
  }
  if(isJourneyAction(type)){
    if(type==='edit'&&s.tasks.some(t=>t.id===action.id&&t.lon)&&(action.data?.period!=='once'||(action.data.mode??'check')!=='check'))throw Error('Việc lớn giữ kiểu một lần. Muốn đổi, hãy đưa nó về việc thường trước.');
    message=journeyAction(s,action,d,id);
    if(type==='delete')prune(s);
    if(type==='edit')keepWithinDue(s,action.id);
    const day=today(d),hour=d.getHours();
    for(const [k,grant] of Object.entries(s.grants)){
      if(!['task','milestone'].includes(grant.type))continue;
      if(Object.hasOwn(original.grants,k)){
        const prev=original.grants[k];
        if(prev.hour!==undefined&&grant.day===prev.day)grant.hour=prev.hour;
      }else if(!s.noHours&&grant.day===day){
        grant.hour=hour;
      }
    }
    if(['complete','undo','step','undoWork'].includes(type)){
      const before=totals(original),after=totals(s);
      const changes=[['xp','EXP'],['stone','linh thạch'],['spirit','linh lực']].map(([key,label])=>{
        const difference=after[key]-before[key];
        return difference?(difference>0?'+':'')+difference+' '+label:'';
      }).filter(Boolean);
      if(changes.length)message+=' · '+changes.join(' · ');
    }
    journal(s,d,message);
    return {state:s,message,tuHanh:afterAction(original,s,action,d)};
  }
  if(focusActions.has(type)){
    message=applyFocus(s,action,d,id);
    if(message===null)return {state:original,message:''};
    if(message)journal(s,d,message);
    return {state:s,message,tuHanh:afterAction(original,s,action,d)};
  }
  if(isTuHanhAction(type)){
    const result=applyTuHanh(s,action,d);
    if(result===null)return {state:original,message:''};
    const text=typeof result==='string'?result:result.message;
    return {state:s,message:text,tuHanh:{lit:0,chapter:null,find:typeof result==='object'?result.find:null}};
  }
  if(realmActions.has(type)||groveActions.has(type)||martialActions.has(type)||explorationActions.has(type)||daoActions.has(type)||pathActions.has(type)){
    if(realmActions.has(type))message=applyRealm(s,action,d);
    else if(martialActions.has(type))message=applyMartial(s,action);
    else if(groveActions.has(type))message=applyGrove(s,action,d,id);
    else if(daoActions.has(type))message=applyDao(s,action);
    else if(pathActions.has(type))message=applyPath(s,action);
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
    case 'equip':
      if(activePath(s)==='sword'&&(s.battle||s.groveBattle))throw Error('Hãy rời trận trước khi đổi trang bị.');
      message=equipItem(s,action.id,action.wear);
      if(message===null)return {state:original,message:''};
      break;
    case 'gearAcquire':
      message=acquireEquipment(s,action.id,action.site,d);
      if(message===null)return {state:original,message:''};
      break;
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
    case 'hours-toggle':
      s.noHours=!s.noHours;
      message=s.noHours?'Đã tạm dừng ghi giờ hoàn thành.':'Đã ghi giờ hoàn thành trở lại.';
      break;
    case 'hours-forget':
      for(const grant of Object.values(s.grants))delete grant.hour;
      message='Đã xoá giờ hoàn thành đã ghi.';
      break;
    default:
      throw Error('Thao tác không hợp lệ.');
  }
  if (message) journal(s,d,message);
  return {state:s,message};
}
