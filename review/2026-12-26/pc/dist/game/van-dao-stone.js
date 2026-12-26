import {today,validDay} from './tasks.js';
import {ledgerTemporalFloor} from './van-dao-ledger.js';
// Gờ đá không còn ngang — một cảnh chuyển giao sau Bát, không phụ thuộc Bát.
// State kể chuyện cô lập; không ghi công, không đọc việc hoặc Nhật ký.
//
// Dép của Tạ Vân qua được ở gờ dưới. Gánh của Lâm cần ngang gờ cao ở
// CẢ hai lá khi đặt tải. Lá ở dưới chân luôn đẩy một phần sương qua
// lá bên kia (không lấp hỗng). Ở hôm thưa sương chỉ còn tổng bốn gờ.
const steps=new Set(['near','active','sent','away','tail','quiet']);
const plans=new Set(['','two','wood','old']);
const marks=new Set(['','bare','tested']);
const gestures=new Set(['','inspect','valve','foot','yoke','peg','leaveCleared','separate','detour','observe']);
const samples=new Set(['','dippedNear','dippedFar','footed']);
const observed=new Set(['','player','lam']);
const epoch=/^[a-f0-9]{32}$/;
export const stonePosition=Object.freeze({id:'vd-stone',x:563,y:366,name:'Máng đá thở'});
const own=(x,k)=>x&&Object.hasOwn(x,k);
const blank=()=>({phase:'near',tilt:0,probe:'',sign:'bare',plan:'',witness:'',seen:false,noticed:false,measured:false,gesture:''});
const match=(o,ks)=>o&&Object.getPrototypeOf(o)===Object.prototype&&ks.length===Object.keys(o).length&&ks.every(k=>own(o,k));
const dayKey=d=>d instanceof Date&&Number.isFinite(+d)?today(d):null;
const date=x=>x===null||validDay(x);
const move=(p,k)=>p[k]>1?(k===0?[p[0]-1,p[1]+1]:[p[0]+1,p[1]-1]):p;
const bands=t=>[2+t,2-t];
const knownPressure=p=>Array.isArray(p)&&p.length===2&&p.every(n=>Number.isInteger(n)&&n>=1&&n<=3)&&p[0]+p[1]===4;
// The record still stores only final tilt and probe. The leg sequence exists
// for the action which produced that result, not for loading an old save.
export function stoneAttempt(pressure,gesture){
 if(!knownPressure(pressure)||!['valve','foot','yoke'].includes(gesture))return null;
 let levels=[...pressure];const legs=[];
 const push=from=>{
  const before=levels,after=move(before,from);
  if(after!==before)legs.push({from,to:1-from,before,after});
  levels=after;
 };
 if(gesture==='valve'){push(1);return {pressure:levels,legs,probe:null};}
 const need=gesture==='foot'?2:3;
 const near=levels[0]>=need;
 push(0);
 const far=levels[1]>=need;
 if(near)push(1); // A touched far leaf can move even when it cannot bear the yoke.
 return {pressure:levels,legs,probe:!near?'dippedNear':!far?'dippedFar':'footed'};
}
export const stoneRev=s=>s.vdStone?s.vdStone.session+':'+s.vdStone.n:'0';
export function validStone(s){
 const w=s.vdStone;
 if(w===undefined)return true;
 if(!s.profile||!match(w,['v','session','n','floor',...Object.keys(blank())])||w.v!==1||
 typeof w.session!=='string'||!epoch.test(w.session)||
 !Number.isSafeInteger(w.n)||w.n<1||w.n>=Number.MAX_SAFE_INTEGER||
 !date(w.floor)||!steps.has(w.phase)||![-1,0,1].includes(w.tilt)||
 !samples.has(w.probe)||!marks.has(w.sign)||!plans.has(w.plan)||!observed.has(w.witness)||
 typeof w.seen!=='boolean'||typeof w.noticed!=='boolean'||typeof w.measured!=='boolean'||!gestures.has(w.gesture))return false;
 const after=['sent','away','tail','quiet'].includes(w.phase);
 if(after!==Boolean(w.plan)||after!==Boolean(w.witness)||w.seen!==(w.phase==='quiet'))return false;
 if(w.phase==='near'&&(w.tilt!==0||w.sign!=='bare'||w.probe))return false;
 if(w.sign==='tested'&&!w.measured||w.measured&&!w.noticed||w.phase==='active'&&!w.noticed||w.witness==='player'&&!w.noticed)return false;
 return w.plan!=='old'||w.witness==='lam';
}
export function stoneModel(s){
 const w=s.vdStone??blank(),pressure=bands(w.tilt);
 return {phase:w.phase,pressure,probe:w.probe,gesture:w.gesture,sign:w.sign,plan:w.plan,witness:w.witness,seen:w.seen,
    attached:Boolean(s.vdStone),rev:stoneRev(s)};
}
export function stoneFollowView(s){
 const w=s.vdStone;
 return {rev:stoneRev(s),markSet:w?.sign==='tested',
  returnReady:w?.phase==='away'||w?.phase==='tail',returnObserved:w?.phase==='quiet',
  thinReady:w?.phase==='near',thinObserved:Boolean(w?.noticed),
  dateFloor:w?.floor??null};
}
export function stoneClockBack(s,d=new Date()){
 const day=dayKey(d),floor=s.vdStone?.floor,ledger=ledgerTemporalFloor(s);
 const civil=day?Math.floor(Date.parse(day+'T00:00:00Z')/86400000):NaN;
 return Boolean((floor||ledger)&&(!day||floor&&day<floor||civil<ledger));
}
export function stoneAmbient(s,where,d){
 const w=s.vdStone,day=dayKey(d);
 return (where==='home'||where==='explore')&&!stoneClockBack(s,d)&&w?.floor&&day&&day>w.floor&&
  ['near','active','sent'].includes(w.phase)?'worldReturn':null;
}
export function stoneChoices(s){
 const q=stoneModel(s);
 if(q.phase==='near')return [['inspect','Đến mép hai phiến đá']];
 if(q.phase==='tail')return [['observe','Xem tấm thẻ ở bờ trên']];
 if(q.phase!=='active')return [];
 const list=[['foot','Thử bậc bằng chân không'],['yoke','Tì đầu đòn gánh'],['separate','Chia vào hai quang'],['detour','Gánh theo đường vòng']];
 if(q.pressure[1]>1)list.unshift(['valve','Mở lá van cạnh mình']);
 if(s.vdStone?.measured&&q.sign!=='tested')list.push(['peg','Đóng đinh ở gờ hụt gánh']);
 if(q.sign==='tested')list.push(['leaveCleared','Giữ chỗ chưa thử trống']);
 return list;
}
export function applyStone(s,a,d){
 if(!s.profile||s.battle||s.groveBattle||!validStone(s)||a.type!=='vdStone'||a.site!=='trail'||
 a.rev!==stoneRev(s)||typeof a.pick!=='string')throw Error('Dấu bên máng đã đổi. Hãy ghé lại.');
 const p=a.pick,day=dayKey(d);
 if(!day)throw Error('Ngày trên máy chưa phù hợp.');
 if(stoneClockBack(s,d)){
  if(['arrive','depart','worldReturn'].includes(p))return null;
  throw Error('Ngày trên máy đã lùi. Chỉ xem dấu cũ.');
 }
 const w={...(s.vdStone??{v:1,session:crypto.randomUUID().replaceAll('-',''),n:0,floor:null,...blank()})};
 if(p==='arrive'){
  if(!s.vdStone)w.phase='near';
  else if(w.phase==='away')w.phase='tail';
  else return null;
 }else if(p==='depart'||p==='worldReturn'){
  if(p==='worldReturn'&&(!w.floor||!day||day<=w.floor))return null;
  // Called only after leaving the trail or walking clear of the apron.
  // If the player ignores the scene, Lâm still solves his own problem.
  if(!s.vdStone)return null;
  if(w.phase==='near'||w.phase==='active'){
   w.phase='away';w.plan='old';w.witness='lam';
  }else if(w.phase==='sent')w.phase='away';
  else return null;
 }else if(p==='restart'){
  if(!s.vdStone)return null;
  Object.assign(w,blank(),{session:crypto.randomUUID().replaceAll('-',''),n:0});
 }else{
  if(!stoneChoices(s).some(x=>x[0]===p))throw Error('Chưa có chỗ đặt gánh ở đó.');
  w.gesture=p;
  if(p==='inspect'){w.phase='active';w.noticed=true;}
  if(p==='observe'){w.phase='quiet';w.seen=true;}
  if(p==='valve'||p==='foot'||p==='yoke'){
   const attempt=stoneAttempt(bands(w.tilt),p);
   w.tilt=attempt.pressure[0]-2;
   if(attempt.probe!==null)w.probe=attempt.probe;
   if(p==='yoke'&&w.probe!=='footed')w.measured=true;
  }
  if(p==='peg')w.sign='tested';
  if(p==='leaveCleared')w.sign='';
  if(p==='separate'||p==='detour'){
   w.plan=p==='separate'?'two':'wood';w.phase='sent';w.witness='player';
  }
 }
 w.n++;
 if(day&&(!w.floor||day>w.floor))w.floor=day;
 if(!validStone({profile:s.profile,vdStone:w}))throw Error('Không khớp dấu ở máng.');
 s.vdStone=w;
 return '';
}
export function rotateStone(s){if(s.vdStone)s.vdStone.session=crypto.randomUUID().replaceAll('-','');}
