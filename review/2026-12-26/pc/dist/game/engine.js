import {detachCarry,invalidateCarryAfterPlan} from './noi-tiep.js';
import {gclActions,applyGcl,gclPlanChanged,gclTaskChanged,gclPrune} from './giap-cot-luc.js';
import {detachReceiveHold,invalidateReceiveHoldAfterPlan} from './nhan-them.js';
import {tbsActions,applyTbs,detachTbs,pruneTbs} from './tu-biet-suc.js';
import {dxActions,applyDx} from './diem-xoay.js';
import {boardActions,applyBoard} from './ban-hom-nay.js';
import {invalidateInbox} from './unplanned-preview.js';
import {applyQmReview,detachQmReview,qmReviewActions,qmReviewSubjectChanged} from './quan-menh-review.js';
import {planActions,applyPlan} from './chap-menh-plan.js';
import {applyHallHearing} from './public-hall-memory.js';
import {applyWayboard} from './public-wayboard-state.js';
import {applyVdForge,vdForgeActions} from './vd-forge-native.js';
import {seedCultureOrigin} from './van-dao-origin.js';
import {applyStone,stoneClockBack} from './van-dao-stone.js';
import {applyLedger,ledgerInconsistent,archiveLedgerSourceDate} from './van-dao-ledger.js';
import {stopNativeFollow} from './van-dao-follow.js';
import {applyVdWater,vdWaterActions} from './van-dao-water.js';
import {applyFlow,linkedCount,pruneFlow} from './van-dao-flow.js';
import {applyStall} from './van-dao-world.js';
import {applyCue} from './van-dao-cue.js';
import {tcActions,applyThienCo,detachThienCo} from './thien-co.js';
import {worldActions,applyWorld} from './thien-co-world.js';
import {cultivationActions,applyCultivation} from './tu-than-cultivation.js';
import {echoActions,applyEcho} from './tu-than-echo.js';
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
  if(gclActions.has(type))return {state:s,message:applyGcl(s,action,d)};
  if(tbsActions.has(type)){
    const result=applyTbs(s,action,d);
    // Tự biết sức changes the native remaining estimate directly; a pending
    // decision witnessed against the former plan may no longer be comparable.
    if(type==='tbs-apply'||type==='tbs-undo')gclPlanChanged(s,{day:today(d),id:action.id??original.tuBietSuc?.receipt?.id});
    return {state:s,message:result};
  }
  if(dxActions.has(type))return applyDx(original,action,d,id,apply);
  if(boardActions.has(type)){const out=applyBoard(original,action,d,id,apply);if(type!=='bhn-inbox-hold'&&type!=='bhn-inbox-undo'&&out.message&&out.state!==original)invalidateInbox(out.state,action,'board');return out;}
  if(qmReviewActions.has(type)){
    message=applyQmReview(s,action,d);
    return message===null?{state:original,message:''}:{state:s,message};
  } // Consent is private, creates no game rewards, and is separate from task saving.
  if(planActions.has(type)){
    message=applyPlan(s,action,d);
    const retiredReceiveHold=invalidateReceiveHoldAfterPlan(s,action);
    const retiredCarry=invalidateCarryAfterPlan(s,action);
    const retiredInbox=invalidateInbox(s,action,'plan');
    const retiredGcl=gclPlanChanged(s,action);
    if(type==='cm-remaining'&&s.tuBietSuc?.receipt?.id===action.id&&s.tuBietSuc.receipt.day===action.day){
      delete s.tuBietSuc.receipt;return {state:s,message:message??'Đã giữ dự toán theo chỉnh sửa của bạn.'};
    }
    return message===null&&!retiredReceiveHold&&!retiredGcl&&!retiredCarry&&!retiredInbox?{state:original,message:''}:{state:s,message:message??(retiredReceiveHold?'Đã kết thúc quyền gỡ khung cũ.':'Đã bảo lưu lịch theo lựa chọn mới.')};
  } // Planning is a reservation; never creates rewards, story progress, or personal reflection.

  if(type==='vdHallHearing')return {state:applyHallHearing(s,action,d)?s:original,message:''};
  if(type==='vdPublicWayboard'){
    applyWayboard(s,action,d);
    return {state:s,message:''};
  }
  if(type==='vdStall'){
    message=applyStall(s,action);
    return message===null?{state:original,message:''}:{state:s,message};
  }
  if(type==='vdStone'||type==='vdLedger'){
    const archive=type==='vdStone'&&action.pick==='restart'&&ledgerInconsistent(s);
    message=(type==='vdStone'?applyStone:applyLedger)(s,action,d);
    if(archive&&message!==null)archiveLedgerSourceDate(s);
    const anchored=type==='vdStone'&&action.pick==='arrive'&&!stoneClockBack(s,d)&&seedCultureOrigin(s,d,'stone');
    return message===null&&!anchored?{state:original,message:''}:{state:s,message:message??''};
  }
  if(vdForgeActions.has(type)){
    message=applyVdForge(s,action,d);
    return message===null?{state:original,message:''}:{state:s,message};
  }
  if(vdWaterActions.has(type)){
    message=applyVdWater(s,action,d);
    return message===null?{state:original,message:''}:{state:s,message};
  }
  if(type==='vdFlow'){
    message=applyFlow(s,action);
    return message===null?{state:original,message:''}:{state:s,message};
  }
  if(type==='vdCue'){
    message=applyCue(s,action,d);
    return message===null?{state:original,message:''}:{state:s,message};
  }
  if(tcActions.has(type)){
    message=applyThienCo(s,action,d,id);
    if(['tc-forget','tc-pause'].includes(type)){
      if(s.qmReview&&detachQmReview(s,s.qmReview.taskId)){
        message=message?message+' Đã bỏ lần xem lại Quan Mệnh.':'Đã bỏ lần xem lại Quan Mệnh. Việc vẫn ở trong Sổ.';
      }
      delete s.tuBietSuc;
      delete s.giapCotLuc;
      const follow=stopNativeFollow(s,{forget:type==='tc-forget'});
      if(follow!==s){s.vdFollow=follow.vdFollow;message??='Đã ngừng nhận tin và rút quyền liên quan.';}
    }
    if(['tc-forget','tc-pause'].includes(type)&&s.thienCoWorld?.sent){s.thienCoWorld.sent='';s.thienCoWorld.n++;return {state:s,message:message??'Đã rút dấu chuyển vào Thiên Cơ.'};}
    if(message===null&&original.tuBietSuc&&!s.tuBietSuc)return {state:s,message:'Đã rút quyền Tự biết sức.'};
    if(message===null&&original.giapCotLuc&&!s.giapCotLuc)return {state:s,message:'Đã rút quyền Dấu vết lựa chọn.'};
    if(message===null)return {state:original,message:''};
    return {state:s,message}; // Deliberate private input, no game reward or journal.
  }
  if(worldActions.has(type)){
    message=applyWorld(s,action,d);
    return message===null?{state:original,message:''}:{state:s,message};
  }
  if(cultivationActions.has(type)){
    message=applyCultivation(s,action,d);
    if(message===null)return {state:original,message:''};
    if(message)journal(s,d,message);
    return {state:s,message};
  }
  if(echoActions.has(type)){
    message=applyEcho(s,action,d,id);
    if(message===null)return {state:original,message:''};
    return {state:s,message}; // No diary reads, grants, or log content.
  }
  if(isJourneyAction(type)){
    const linkCount=['edit','delete'].includes(type)?linkedCount(s,action.id):0;
    if(type==='edit'&&linkCount&&action.data?.period!=='once')throw Error('Bỏ thứ tự việc trước khi đổi sang lịch lặp hoặc mục tiêu dài hạn.');
    message=journeyAction(s,action,d,id);
    if(type==='plan-move'&&message===null)return {state:original,message:'Ngày làm không đổi.'};
    invalidateInbox(s,action,'journey');
    if(type==='delete'&&linkCount){pruneFlow(s);message+=' Đã bỏ '+linkCount+' liên kết thứ tự.';}
    if(['edit','delete','undo','plan-move'].includes(type))detachTbs(s,action.id);
    if(['edit','delete','undo','plan-move'].includes(type))gclTaskChanged(s,action.id,type);
    gclPrune(s,{close:type==='complete'||type==='step'});
    if(['edit','delete','undo','plan-move','complete','step'].includes(type)){detachReceiveHold(s,action.id);detachCarry(s,action.id);}
    pruneTbs(s);
    if(['edit','delete'].includes(type)){
      detachThienCo(s,action.id,id);
      if(s.qmReview?.taskId===action.id&&(type==='delete'||qmReviewSubjectChanged(
        original.tasks.find(t=>t.id===action.id),s.tasks.find(t=>t.id===action.id)))&&detachQmReview(s,action.id)){
        message+=' Đã tắt xem lại Quan Mệnh cho việc này.';
      }
    }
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
    if(message!==null)invalidateInbox(s,action,'focus');
    gclPrune(s);
    if(type==='focusStart'){detachReceiveHold(s,action.task);detachCarry(s,action.task);}
    pruneTbs(s);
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
    if(type==='exploreDiscover'&&action.id==='vdWaterBank'||type==='meetResident'&&action.id==='forge'&&!s.battle&&!s.groveBattle){
      const anchored=seedCultureOrigin(s,d,type==='meetResident'?'forge':'water');
      if(message===null&&anchored)return {state:s,message:''};
    }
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
