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

export function residentGreeting(state,id){
  const story=state.chronicle?.events;
  if(id==='forge'){
    if(story?.rootblade?.node==='carried'&&story?.ironforge?.node!=='repaired')
      return 'Khoan đặt kiếm xuống. Cho ta xem ba dấu lửa trên chuôi trước đã.';
    if(learnedPath(state,'body'))
      return 'Hồi trẻ ta chỉ lo mài cho sắc lưỡi mà quên cân độ nặng ở chuôi. Giờ nhìn ngươi giữ thế bên đe, ta cũng nhớ lại mấy chuyện cũ trong xưởng.';
    if(learnedMethod(state,'iron'))
      return 'Bữa nay ngươi bước vào lò thấy bước chân chắc hơn trước. Than đang đỏ, có món đồ nào mẻ cứ đặt lên đe.';
    if(story?.ironforge?.node==='repaired')
      return 'Lưỡi Thanh Khê đã bén. Đừng siết tay khi thu kiếm. Cứ mang về đây nếu muốn hỏi chuyện người đã dùng nó.';
    return '';
  }
  if(id==='elder'&&story?.bridgeguide?.node==='spoken')return 'Hãy ghé ghế đá khi thấy mình cần nghỉ. Người đi xa đâu nhất thiết phải đi liền một mạch.';
  if(id==='elder'&&story?.injured?.node==='aided')return 'Ta đã thấy vết chân con sói vòng khỏi đường. Nó vẫn còn sức đi, kể ta nghe ngươi đã để lại thứ gì.';
  const lines=Object.hasOwn(encounterResidents,id)&&encounterResidents[id].village;
  if(!lines)return '';
  const record=state.chronicle?.npcs[id];
  if(id==='hermit')return record?.moments['village-return']?lines.later:lines.first;
  if(!record)return lines.first;
  if(id==='elder'&&record.moments['steward-current'])
    return 'Sáng nay nước đã đến ruộng mới gieo sớm hơn một lượt. Ta chép Cách mở máng của ngươi ngay dưới lời ước cũ.';
  if(id==='elder'&&record.moments['guardian-current'])
    return 'Dân thôn đã đi lại qua bãi trúc. Ta ghi thêm vào sổ rằng người canh lối cũng có phần trong việc giữ dòng.';
  if(id==='elder'&&(record.moments['water-record']||record.moments['water-memory']))
    return 'Ta đã chừa một dòng dưới chuyện tấm bia. Hôm nào có thêm tên người sửa máng, ta sẽ ghi vào đó.';
  if(id==='market'&&record.moments['seed-keeping'])
    return 'Hôm qua ta treo dấu ở vạt cây. Tới khi quả chín, ta sẽ mang giống về thôn.';
  if(state.realm?.id==='qi')return lines.realm;
  if(Object.values(state.grants).some(grant=>grant.type==='milestone'&&grant.xp>0))return lines.milestone;
  return lines.later;
}
