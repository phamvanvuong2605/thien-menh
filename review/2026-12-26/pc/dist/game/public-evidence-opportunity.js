// Research-only projection for a *public* question, distinct from TC personal
// records. The caller passes precisely two encounter records and whether the
// known water conversation has started. No observations of tasks or grants.
import {waterEvidenceSources} from './water-evidence-sources.js';
const validAt=(v,now)=>typeof v==='string'&&v.length===24&&Number.isFinite(Date.parse(v))&&Date.parse(v)<=+now;
export function publicWaterEvidence({stream,stele,placesExist=false,started=false}={},now=new Date()){
 if(started||!placesExist||!(now instanceof Date)||!Number.isFinite(+now))return null;
 const e=waterEvidenceSources({stream,stele});
 if(!e||!validAt(e.streamAt,now)||!validAt(e.steleAt,now))return null;
 const first=e.streamKind==='ask'?'Tạ Vân đã kể về những dấu đá bên suối.':'Lối qua nước cạn bên suối đã được ghi.';
 const second=e.steleKind==='compare'?'Ba vạch trên bia đã được đối chiếu với sổ của thôn.':e.steleKind==='listen'?'An đã kể về người sửa máng, nhưng chưa tìm ra tên.':'Lời ước khắc trên bia đã được đọc.';
 return Object.freeze({
  key:'water-evidence',
  title:'Hai dấu về người giữ nước',
  fact:first+' '+second+' Có thể hỏi An hai dấu ấy nối với nhau ở đâu.',
  detail:'Đi tới hiên đình khi An đang ở đó, rồi tự hỏi ông.',
  action:['elder','Đi bộ tới hiên đình']
 });
}

// A known public direction after An has actually pointed it out. No claim
// about the player's cultivation or readiness for combat. No source before
// the native council action, no repeat invitation after watering/resolving.
export function publicWaterContinuation(record,{screen,now=new Date()}={}){
 if(!record||!['seal','channel'].includes(record.node)||!Array.isArray(record.trail)||!(now instanceof Date)||!Number.isFinite(+now))return null;
 const [one,two]=record.trail;
 if(one?.node!=='council'||one.choice!=='correlate'||!validAt(one.at,now))return null;
 if(record.node==='seal'&&record.trail.length!==1)return null;
 if(record.node==='channel'&&(record.trail.length!==2||two?.node!=='seal'||two.choice!=='read'||!validAt(two.at,now)||Date.parse(two.at)<Date.parse(one.at)))return null;
 return Object.freeze({
  key:record.node==='seal'?'water-seal':'water-channel',
  title:record.node==='seal'?'Phiến đá ở bờ đông cầu':'Ba rãnh nước bên cầu',
  fact:record.node==='seal'?'An đã chỉ một phiến đá thấp bên bờ đông cầu, giữa cầu và ngã rẽ. Có thể tìm lại dấu ấy.':'Ba rãnh đã được quan sát. Ở cuối máng còn vạt đất vừa gieo; lượt mở nước chưa diễn ra.',
  detail:screen==='home'?'Đi qua cổng và dạo Thanh Trúc Lâm.':'Tìm phía đông cầu đá, theo lối về ngã rẽ.',
  action:screen==='home'?['gate','Đi bộ tới cổng làng']:null
 });
}

// A material/source question the traveler explicitly chose to carry.
// Only the existing unfinished native conversation, not a predicted interest.
export function publicPendingCopy(record,{screen,now=new Date(),atSite=false}={}){
 if(!atSite||!record||!Array.isArray(record.trail)||record.trail.length!==1||!(now instanceof Date)||!Number.isFinite(+now))return null;
 const one=record.trail[0];
 if(one?.node!=='inscription'||!validAt(one.at,now))return null;
 const copy=one.choice==='copy'&&record.node==='rubbing', question=one.choice==='ask'&&record.node==='question';
 if(!copy&&!question)return null;
 return {
  key:copy?'water-copy':'water-question',
  title:copy?'Ba vạch trên bản dập':'Người sửa máng vô danh',
  fact:copy?'Bản sao còn ba vạch từ bia đá. An có sổ của thôn để đối chiếu.':'Câu hỏi về người dựng bia còn bỏ ngỏ. Có thể nghe An kể chuyện người sửa máng.',
  detail:'Gặp An khi ông ở hiên đình; tự chọn lời muốn hỏi.',
  action:screen==='home'?['elder','Đi bộ tới hiên đình']:null
 };
}

// A promise or a direction literally given by Tạ Vân. No invented
// relationship, no automatic visit, no claim he stays at one exact tile.
export function publicStreamLead(record,{screen,now=new Date(),atSite=false,seenStele=false,metAgain=false,boardInMotion=false}={}){
 if(!atSite||!record||!Array.isArray(record.trail)||record.trail.length!==1||!(now instanceof Date)||!Number.isFinite(+now))return null;
 const one=record.trail[0];
 if(one?.node!=='bank'||!validAt(one.at,now))return null;
 if(one.choice==='help'&&record.node==='helped'&&!metAgain&&!boardInMotion)return {
  key:'hermit-return',title:'Lời hẹn dưới Linh Thụ',
  fact:'Tạ Vân đã hẹn trở lại khoảng đất cạnh Linh Thụ. Có thể tìm ông trong thôn.',
  detail:screen==='home'?'Đến gần Tạ Vân, rồi tự chọn có muốn trò chuyện.':'Trở về thôn, tìm Tạ Vân cạnh Linh Thụ.',
  action:screen==='home'?['hermit','Đi bộ tới Tạ Vân']:null
 };
 if(one.choice==='ask'&&record.node==='heard'&&!seenStele)return {
  key:'stele-trail',title:'Dấu nước khuất nắng',
  fact:'Tạ Vân kể người xưa đặt đá dọc dòng để nhớ cách chia nước. Ông chỉ triền trúc phía khuất nắng.',
  detail:'Theo lối dạo Thanh Trúc Lâm, tìm dấu tích bên triền phía bắc.',
  action:screen==='home'?['gate','Đi bộ tới cổng làng']:null
 };
 return null;
}
