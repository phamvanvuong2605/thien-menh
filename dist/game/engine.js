import {outfitOf,selectAppearance} from './identity.js';
import {avatars,items} from './content.js';
import {available,current,key,taskInput,today} from './tasks.js';
import {taskReward} from './economy.js';
import {inventory} from './character.js';
import {encounter,turn} from './combat.js';

export const fresh = () => ({version:1,profile:null,tasks:[],grants:{},spent:0,equipped:{},battle:null,result:null,
  timer:null,seconds:0,log:[],muted:true});
function journal(s,d,message) {
  s.log.unshift({at:d.toISOString(),message});
  s.log=s.log.slice(0,300);
}
export function apply(original,action,d=new Date(),id=()=>crypto.randomUUID()) {
  const s=structuredClone(original);
  const {type}=action;
  const task=s.tasks.find(t=>t.id===action.id);
  const now=d.getTime();
  let message='';
  if (!s.profile && type!=='create') throw Error('Hãy tạo nhân vật trước.');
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
    case 'add':
      s.tasks.push({...taskInput(action.data),id:id(),progress:0});
      message='Đã ghi mục tiêu mới.';
      break;
    case 'edit': {
      if (!task) throw Error('Không tìm thấy mục tiêu.');
      const next=taskInput(action.data);
      if ((next.period!==task.period || next.target!==task.target) &&
          (task.progress || Object.keys(s.grants).some(k=>k.startsWith(task.id+':')))) {
        throw Error('Chu kỳ và chỉ tiêu được cố định sau khi đã ghi tiến độ.');
      }
      Object.assign(task,next);
      message='Đã cập nhật mục tiêu.';
      break;
    }
    case 'delete':
      if (!task) throw Error('Không tìm thấy mục tiêu.');
      s.tasks=s.tasks.filter(t=>t!==task);
      message='Đã xóa mục tiêu: '+task.title;
      break;
    case 'complete':
      if (!task || !available(task,d) || current(s,task,d)) throw Error('Mục tiêu chưa đến ngày hoặc đã hoàn thành trong kỳ này.');
      const previousProgress=task.progress;
      if (task.period==='long') {
        const amount=Number(action.amount);
        if (!Number.isInteger(amount) || amount<1) throw Error('Nhập số đơn vị tiến độ hợp lệ.');
        task.progress=Math.min(task.target,task.progress+amount);
        if (task.progress<task.target) {
          message='Đã cập nhật tiến độ: '+task.title+' ('+task.progress+'/'+task.target+').';
          break;
        }
      }
      s.grants[key(task,d)]=taskReward(s,task,d);
      if (task.period==='long') s.grants[key(task,d)].previousProgress=previousProgress;
      message='Hoàn thành '+task.title+' · +'+s.grants[key(task,d)].xp+' EXP';
      break;
    case 'undo':
      if (s.battle) throw Error('Hãy kết thúc trận đấu trước khi hoàn tác phần thưởng.');
      if (!task) throw Error('Không tìm thấy mục tiêu.');
      if (current(s,task,d)) {
        if (task.period==='long') task.progress=current(s,task,d).previousProgress ?? task.target-1;
        delete s.grants[key(task,d)];
        for (const slot of Object.keys(s.equipped)) {
          if (!inventory(s).includes(s.equipped[slot])) delete s.equipped[slot];
        }
        message='Đã hoàn tác và thu hồi thưởng: '+task.title;
      } else if (task.period==='long' && task.progress>0) {
        const amount=Number(action.amount);
        if (!Number.isInteger(amount) || amount<1) throw Error('Nhập số đơn vị tiến độ cần giảm.');
        task.progress=Math.max(0,task.progress-amount);
        message='Đã giảm tiến độ: '+task.title;
      } else throw Error('Mục tiêu chưa có tiến độ để hoàn tác.');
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
        s.grants[rewardId]={type:'focus',day:today(new Date(end)),xp:Math.min(30,duration),stone:0,spirit:Math.min(10,Math.ceil(duration/5))};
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
