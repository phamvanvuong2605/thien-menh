// A single public place and its present custodian. Not a follow subscription,
// journal, personalized advice or new quest. Read the narrow public adapter only.
import {elderDuty} from './van-dao-elder-duty.js';
import {publicWaterReturn} from './public-water-return.js';
import {validHallMemory} from './public-hall-memory.js';
import {validWayboard} from './public-wayboard-state.js';
import {validProspect} from './prospective-wayboard.js';
import {publicWaterEvidence,publicWaterContinuation,publicPendingCopy,publicStreamLead} from './public-evidence-opportunity.js';
export function publicOpening(s,{screen,phase,now=new Date()}={}){
 const input={
  vdStall:s.vdStall,vdWater:s.vdWater,restoreEpoch:s.restoreEpoch,
  chronicle:{places:{vdWaterBank:s.chronicle?.places?.vdWaterBank}}
 };
 const duty=elderDuty(input,now,phase);
 const events=s.chronicle?.events;
 const continuation=publicWaterContinuation(events?.inheritance,{screen,now});
 if(continuation)return continuation;
 if(duty==='stall')return {
  key:'unconfirmed',title:'Chưa có dịp mới ở hiên',
  fact:'Việc ở sạp đang diễn ra. Chưa xác nhận An có rảnh xem sổ ở hiên hay không.'
 };
 if(duty==='bank')return {
  key:'bank',title:'An đang ở bờ nhận nước',fact:'Trưởng làng đã rời hiên đình. Có thể gặp ông ở đầu nhận nước dưới chân cầu Thanh Trúc Lâm.',
  action:screen==='home'?['gate','Đi bộ tới cổng làng']:null,
  detail:screen==='home'?'Qua cổng, chọn lối dạo Thanh Trúc Lâm.':'Tìm An ở bờ nhận nước, không phải hiên đình.'
 };
 const pending=publicPendingCopy(events?.stele,{screen,now,atSite:Boolean(s.chronicle?.places?.stele)});
 if(pending)return pending;
 const evidence=publicWaterEvidence({stream:events?.stream,stele:events?.stele,placesExist:Boolean(s.chronicle?.places?.stream&&s.chronicle?.places?.stele),started:Boolean(events?.inheritance)},now);
 if(evidence)return {...evidence,action:screen==='home'?evidence.action:null};
 const water=publicWaterReturn(input,{screen,now});
 if(water?.key==='water-return')return water;
 // A public artifact that is physically posted and durable, not an
 // inferred future opportunity. No need to inspect profile, tasks or diary.
 const board=s.vdWayboard;
 const p=s.vdProspectiveBoard;
 const quietBoard=Boolean(!board&&p?.artifact&&p.plan?.floor<=+now&&validProspect({
  profile:true,vdProspectiveBoard:p,restoreEpoch:s.restoreEpoch,vdWater:s.vdWater,
  chronicle:{events:events?.stream?{stream:events.stream}:{},places:input.chronicle.places,npcs:{
   hermit:{moments:{'village-return':s.chronicle?.npcs?.hermit?.moments?.['village-return']}}
  }}
 }));
 if(quietBoard||board?.gate&&Date.parse(board.gate)<=+now&&validWayboard({
  profile:true,vdWayboard:board,vdWater:s.vdWater,
  chronicle:{events:events?.stream?{stream:events.stream}:{},places:input.chronicle.places}
 }))return {
  key:'wayboard',title:'Tấm ván ở cổng làng',
  origin:quietBoard?'simulated-unwitnessed':'performed-live',
  fact:quietBoard?'Ở cổng có ván chỉ lối qua bờ suối, theo nét vẽ của Tạ Vân.':'Tạ Vân đã vẽ lối qua bờ suối. An đem ván ra treo bên cổng; người đi sau có thể đọc dấu đường ấy.',
  detail:'Đọc ván ngay bên cổng. Đây là dấu đường về thôn, không phải một lối vừa mở.',
  action:screen==='home'?['public-wayboard','Đi bộ tới ván chỉ lối']:null
 };
 const streamLead=publicStreamLead(events?.stream,{
  screen,now,atSite:Boolean(s.chronicle?.places?.stream),seenStele:Boolean(s.chronicle?.places?.stele),
  metAgain:Boolean(s.chronicle?.npcs?.hermit?.moments?.['village-return']),boardInMotion:Boolean(board)
 });
 if(streamLead)return streamLead;
 if(water)return water;
 const heard=s.vdHallMemory;
 if(heard&&Date.parse(heard.heard)<=+now&&validHallMemory({
  vdHallMemory:heard,restoreEpoch:s.restoreEpoch,chronicle:{npcs:{elder:{first:s.chronicle?.npcs?.elder?.first}}}
 }))return s.chronicle?.places?.vdWaterBank||s.vdWater||['observed','steward','guardian'].includes(events?.inheritance?.node)?{
  key:'quiet',title:'Chưa có dịp mới',fact:'Chưa có việc mới được xác nhận ở máng và hiên đình. Đường làng vẫn mở.',action:null
 }:{
  key:'hall-heard',title:'Máng cũ dưới chân cầu phía tây',
  fact:'An đã chỉ máng cũ dưới chân cầu phía tây Thanh Trúc Lâm.',
  detail:screen==='home'?'Qua cổng làng, chọn lối dạo Thanh Trúc Lâm.':'Máng nằm dưới chân cầu phía tây Thanh Trúc Lâm.',
  action:screen==='home'?['gate','Đi bộ tới cổng làng']:null
 };
 // Do not recycle a first-visit tale after the actual route already
 // finished. There may still be other encounters in the landscape.
 if(s.vdWater||['observed','steward','guardian'].includes(events?.inheritance?.node))return {
  key:'quiet',title:'Chưa có dịp mới',
  fact:'Chưa có việc mới được xác nhận ở máng và hiên đình. Đường làng vẫn mở.',
  action:null
 };
 return {
  key:'hall',title:'Một trang sổ dưới ánh hiên',fact:'An đang ở hiên đình. Trong sổ chia nước, cột người trực có một chỗ giấy mòn khác thường.',
  action:screen==='home'?['elder','Đi bộ tới hiên đình']:null
 };
}

// A future candidate might target the same resident for a different reason.
// Reusing the destination is not sufficient to reuse an earlier invitation.
export const samePublicAction=(a,b)=>Boolean(a?.action&&b?.action&&a.key===b.key&&a.action[0]===b.action[0]);
