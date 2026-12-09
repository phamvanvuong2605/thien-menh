import {encounterResidents,relationshipMoments} from './content.js';
import {learnedPath} from './cultivation-paths.js';
import {learnedMethod} from './dao-state.js';

export const returnedHermit=state=>state.chronicle?.events.stream?.node==='helped';
export function markMeeting(chronicle,id,at,moment){
  const meeting=chronicle.npcs[id]??(chronicle.npcs[id]={first:at,moments:{}});
  if(moment)meeting.moments[moment]??=at;
}

export function meetInVillage(state,chronicle,id,at){
  if(!Object.hasOwn(encounterResidents,id))return null;
  const record=chronicle.npcs[id];
  if(id==='hermit'){
    if(!returnedHermit(state)||record?.moments['village-return'])return null;
    markMeeting(chronicle,id,at,'village-return');
    return 'Đã gặp lại Tạ Vân bên Linh Thụ Bạch Hoa.';
  }
  if(record)return null;
  markMeeting(chronicle,id,at);
  return 'Đã gặp '+encounterResidents[id].name+'.';
}

const ranks=['Sơ giao','Quen biết','Thiện hữu','Tri kỷ'];
export function relationshipRank(record){
  if(!record)return 'Chưa quen biết';
  return Object.keys(record.moments).reduce((best,key)=>{
    const rank=relationshipMoments[key].rank;
    return ranks.indexOf(rank)>ranks.indexOf(best)?rank:best;
  },ranks[0]);
}

const stampMs=value=>{
  const ms=typeof value==='string'?Date.parse(value):NaN;
  return Number.isFinite(ms)?ms:0;
};
const eventStamp=(story,id)=>stampMs(story?.[id]?.trail?.at(-1)?.at);
function dayStartMs(day){
  if(typeof day!=='string'||!/^\d{4}-\d{2}-\d{2}$/.test(day))return 0;
  const ms=new Date(day+'T00:00:00').getTime();
  return Number.isFinite(ms)?ms:0;
}
function latestMilestoneMs(state){
  let found=false,latest=0;
  for(const grant of Object.values(state.grants??{})){
    if(grant.type!=='milestone'||!(grant.xp>0))continue;
    found=true;
    const ms=dayStartMs(grant.day);
    if(ms>latest)latest=ms;
  }
  return found?latest:null;
}
function pickGreeting(candidates){
  let best=null;
  for(const item of candidates){
    if(!best||item.at>best.at||(item.at===best.at&&item.priority>best.priority))best=item;
  }
  return best?.text??'';
}
function sharedGreeting(state,lines){
  const candidates=[];
  if(state.realm?.id==='qi')candidates.push({at:stampMs(state.realm.at),priority:20,text:lines.realm});
  const milestoneAt=latestMilestoneMs(state);
  if(milestoneAt!==null)candidates.push({at:milestoneAt,priority:10,text:lines.milestone});
  return pickGreeting(candidates);
}

export function residentGreeting(state,id){
  const story=state.chronicle?.events;
  const record=state.chronicle?.npcs[id];
  if(id==='forge'){
    const storyCandidates=[];
    if(story?.rootblade?.node==='carried'&&story?.ironforge?.node!=='repaired')
      storyCandidates.push({at:0,priority:50,
        text:'Khoan đặt kiếm xuống. Cho ta xem ba dấu lửa trên chuôi trước đã.'});
    if(learnedPath(state,'body'))
      storyCandidates.push({at:0,priority:40,
        text:'Hồi trẻ ta chỉ lo mài cho sắc lưỡi mà quên cân độ nặng ở chuôi. Giờ nhìn ngươi giữ thế bên đe, ta cũng nhớ lại mấy chuyện cũ trong xưởng.'});
    if(learnedMethod(state,'iron'))
      storyCandidates.push({at:0,priority:30,
        text:'Bữa nay ngươi bước vào lò thấy bước chân chắc hơn trước. Than đang đỏ, có món đồ nào mẻ cứ đặt lên đe.'});
    if(story?.ironforge?.node==='repaired')
      storyCandidates.push({at:0,priority:20,
        text:'Lưỡi Thanh Khê đã bén. Đừng siết tay khi thu kiếm. Cứ mang về đây nếu muốn hỏi chuyện người đã dùng nó.'});
    return pickGreeting(storyCandidates);
  }
  const lines=Object.hasOwn(encounterResidents,id)&&encounterResidents[id].village;
  if(!lines)return '';
  if(id==='hermit')return record?.moments['village-return']?lines.later:lines.first;
  if(id==='elder'){
    const storyCandidates=[];
    if(record?.moments['steward-current'])
      storyCandidates.push({at:stampMs(record.moments['steward-current']),priority:50,
        text:'Sáng nay nước đã đến ruộng mới gieo sớm hơn một lượt. Ta chép Cách mở máng của ngươi ngay dưới lời ước cũ.'});
    if(record?.moments['guardian-current'])
      storyCandidates.push({at:stampMs(record.moments['guardian-current']),priority:50,
        text:'Dân thôn đã đi lại qua bãi trúc. Ta ghi thêm vào sổ rằng người canh lối cũng có phần trong việc giữ dòng.'});
    if(story?.bridgeguide?.node==='spoken')
      storyCandidates.push({at:stampMs(record?.moments['bridge-lesson'])||eventStamp(story,'bridgeguide'),priority:40,
        text:'Hãy ghé ghế đá khi thấy mình cần nghỉ. Người đi xa đâu nhất thiết phải đi liền một mạch.'});
    else if(story?.injured?.node==='aided')
      storyCandidates.push({at:eventStamp(story,'injured'),priority:35,
        text:'Ta đã thấy vết chân con sói vòng khỏi đường. Nó vẫn còn sức đi, kể ta nghe ngươi đã để lại thứ gì.'});
    if(record?.moments['water-record']||record?.moments['water-memory'])
      storyCandidates.push({at:Math.max(stampMs(record.moments['water-record']),stampMs(record.moments['water-memory'])),priority:30,
        text:'Ta đã chừa một dòng dưới chuyện tấm bia. Hôm nào có thêm tên người sửa máng, ta sẽ ghi vào đó.'});
    return pickGreeting(storyCandidates)||(record?sharedGreeting(state,lines)||lines.later:lines.first);
  }
  if(!record)return lines.first;
  const storyCandidates=[];
  if(id==='market'&&record.moments['seed-keeping'])
    storyCandidates.push({at:stampMs(record.moments['seed-keeping']),priority:30,
      text:'Hôm qua ta treo dấu ở vạt cây. Tới khi quả chín, ta sẽ mang giống về thôn.'});
  return pickGreeting(storyCandidates)||sharedGreeting(state,lines)||lines.later;
}
