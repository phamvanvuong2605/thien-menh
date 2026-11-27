import {outfitOf,selectAppearance} from './identity.js';
import {avatars,items} from './content.js';
import {totals} from './economy.js';
import {today} from './tasks.js';
import {isJourneyAction,journeyAction} from './journey.js';
import {inventory} from './character.js';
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
  const now=d.getTime();
  let message='';
  if (!s.profile && type!=='create') throw Error('Hãy tạo nhân vật trước.');
  if(isJourneyAction(type)){
    message=journeyAction(s,action,d,id);
    if(['complete','undo','step'].includes(type)){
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
    case 'focusStart': {
      const minutes=Number(action.minutes);
      if (s.timer || !Number.isInteger(minutes) || minutes<1 || minutes>120) throw Error('Nhập thời lượng từ 1 đến 120 phút.');
      s.timer={id:id(),phase:'focus',end:now+minutes*60000,duration:minutes};
      break;
    }
    case 'rest': {
      const minutes=Number(action.minutes);
      if (s.timer || !Number.isInteger(minutes) || minutes<1 || minutes>30) throw Error('Nhập thời gian nghỉ từ 1 đến 30 phút.');
      s.timer={id:id(),phase:'rest',end:now+minutes*60000,duration:minutes};
      break;
    }
    case 'focusCancel':
      if (s.timer && now>=s.timer.end) throw Error('Phiên đã hết giờ. Hãy chờ ghi nhận kết quả.');
      s.timer=null;
      break;
    case 'tick': {
      if (!s.timer || now<s.timer.end) return {state:original,message};
      const {id:timerId,phase,duration,end}=s.timer;
      s.timer=null;
      if (phase==='rest') {
        message='Kỳ nghỉ đã kết thúc.';
        break;
      }
      const rewardId='focus:'+timerId;
      if (!s.grants[rewardId]) {
        s.seconds+=duration*60;
        s.grants[rewardId]={type:'focus',day:today(new Date(end)),minutes:duration,xp:Math.min(30,duration),stone:0,spirit:Math.min(10,Math.ceil(duration/5))};
        message='Hoàn thành '+duration+' phút tập trung.';
      }
      break;
    }
    case 'sound':
      s.muted=!s.muted;
      break;
    default:
      throw Error('Thao tác không hợp lệ.');
  }
  if (message) journal(s,d,message);
  return {state:s,message};
}
