// Nội bộ, đối chứng: không nhập/xuất bản lưu Thiên Mệnh.
// Đây là hình dung định tính cho huyền cảnh, không phải mô phỏng thủy văn.
// Các dấu hiện trên máng không suy được ai chăm ruộng hay quy luật nước ở nơi khác.
export const cases=Object.freeze([
 Object.freeze({id:'near',travel:2,leak:false}),
 Object.freeze({id:'far',travel:3,leak:false}),
 Object.freeze({id:'seep',travel:3,leak:true})
]);
export const skies=Object.freeze(['Nắng xiên','Sương sớm','Trời mưa']);
export const moves=Object.freeze(['bowl','wait','retry','early','seat','carry','leave','keepCup','keepMark','keepDry','advance','join','skip','mute']);
export const start=(caseNo=0,date=0,want=false)=>({caseNo,sky:0,date,at:date,phase:'watch',cup:false,tick:0,retries:0,seen:[],answer:null,
  prior:null,way:null,tool:null,who:null,invite:want?'offered':'no'});
const seenIf=(s,o)=>s.seen.includes(o)?s.seen:[...s.seen,o];
export function visible(s){
 const c=cases[s.caseNo];
 // Initial marks are intentionally identical at all three water states.
 // A diagnostic glimpse is evidence-dependent, only after observing a pulse.
 const bowl=s.cup?(s.tick>=2&&c.leak?'wet':'dry'):null;
 const far=!c.leak&&s.tick>=c.travel;
 const water=s.answer?flow(c,s.answer):null;
 const canRetry=s.tick>=2&&s.retries===0&&!s.answer;
 const stale=s.phase==='return'||s.phase==='quiet';
 const result=water??(stale?s.prior?.next:null);
 const method=s.answer??(stale?s.prior?.plan:null);
 const surfaces={
   far:(far&&!method)||((result?.field??0)>0&&['early','seat'].includes(method)&&!(method==='early'&&bowl==='wet')),
   leak:bowl==='wet'&&(!method||method==='early'||method==='carry'),
   wet:far&&!method||(result?.field??0)>0,
   plots:result?.field??(far?2:0)
 };
 return {far,bowl,water,canRetry,surfaces,tried:s.tick>=2,prior:s.prior,who:s.who};
}
export function flow(c,answer){
 if(answer==='early')return {field:c.leak?1:2,stall:true,mat:null};
 if(answer==='seat')return {field:c.leak?2:1,stall:true,mat:'spare'};
 return {field:2,stall:false,mat:null};
}
export function step(s,pick,date=s.date){
 if(!moves.includes(pick))return s;
 if(pick==='mute')return {...s,invite:'no'};
 if(s.phase==='watch'){
  if(pick==='bowl'&&s.tick<2)return {...s,cup:!s.cup};
  if(pick==='wait'&&s.tick<3){
   const n={...s,tick:s.tick+1};
   const v=visible(n);
   if(v.bowl==='wet')n.seen=seenIf(n,'cup');
   if(v.far)n.seen=seenIf(n,'bank');
   if(s.cup&&n.tick>=2)n.seen=seenIf(n,'paired');
   return n;
  }
  if(pick==='retry'&&visible(s).canRetry)
   return {...s,tick:0,retries:s.retries+1};
  if(['early','seat','carry','leave'].includes(pick))return {
   ...s,phase:'done',date,answer:pick==='leave'?'carry':pick,who:pick==='leave'?'lam':'player'
  };
 }
 if(s.phase==='done'&&!s.prior&&['keepCup','keepMark','keepDry'].includes(pick)){
  if(pick==='keepMark'&&!s.seen.length)return s;
  return {...s,tool:pick,phase:'rest'};
 }
 if(s.phase==='rest'&&pick==='advance'&&Number.isSafeInteger(date)&&date>s.date){
  if(date<s.at+7)return {...s,date};
  // Weather is a fixed shift selected by the prototype, not a punishment.
  // An's own choice has real effects even if the player does not return.
  const following=prev=>prev===2?1:2;
  const ni=following(s.caseNo),next=cases[ni];
  const spate=s.caseNo===1;
  const note=s.tool==='keepMark'?(s.seen.includes('paired')?'paired':s.seen.includes('cup')?'cup':'bank'):null;
  // A bowl alone can be washed away. A two-place note preserves where to
  // look, not yesterday's diagnosis. In the later episode An looks anew.
  const source=s.tool==='keepCup'&&!spate?'cup':note==='paired'?'mark':null;
  const learned=source?(next.leak?'cup':'bank'):null;
  // With no instrument AND no relevant record, Lâm will play safe, not blame.
  const oldWater=flow(cases[s.caseNo],s.answer);
  const plan=learned==='cup'?'seat':learned==='bank'?'early':'carry';
  return {...start(ni,date),sky:(s.sky+1)%3,phase:'return',prior:{next:flow(next,plan),old:oldWater,note,learned,date:s.at+7,tool:s.tool,plan,source,spate},
   at:s.at,tool:s.tool,invite:s.invite==='offered'&&date<=s.at+14?'one':'no',who:'lam',cup:s.tool==='keepCup'&&!spate};
 }
 if(s.phase==='return'&&pick==='join'){
  // A new observation of the new weather, not XP or a skill label.
  return {...s,phase:'watch',seen:[],invite:'no',tick:0,retries:0};
 }
 if(s.phase==='return'&&pick==='skip')return {...s,phase:'quiet',invite:'no'};
 if(s.phase==='done'&&s.prior&&pick==='skip')return {...s,phase:'quiet',invite:'no'};
 return s;
}
export const outline=state=>({
 canJoin:state.phase==='return',
 canLook:state.phase==='watch',
 mustShowGuide:false,
 notice:state.invite==='one'&&state.phase==='return'
});


const tokenFor={bowl:'b',wait:'w',retry:'r',early:'e',seat:'s',carry:'c',leave:'l',keepCup:'u',keepMark:'m',keepDry:'d'};
const opFor=Object.fromEntries(Object.entries(tokenFor).map(([k,v])=>[v,k]));
const traceSyntax=/^[bwr]*[escl]?[umd]?$/;
const goodDay=d=>Number.isInteger(d)&&d>=10000&&d<=100000;
const goodOffset=o=>Number.isInteger(o)&&o>=-840&&o<=720;
const pinnedDay=(d,offset)=>Math.floor((+d-offset*60000)/86400000);
const findOffset=(s,d)=>s.vdWater?.offset??d.getTimezoneOffset();
const discover=(s,offset)=>{
 const value=s.chronicle?.places?.vdWaterBank;
 if(typeof value!=='string')return null;
 const d=pinnedDay(new Date(value),offset);
 return goodDay(d)?d:null;
};
const empty=(day,offset)=>({
 v:1,session:'',n:0,started:day,offset,floor:day,seenReturn:false,
 closed:null,opened:null,a:'',b:'',left:false
});
const beforePlan=s=>s.phase==='watch'&&!s.prior;
const trace=(s,t,day)=>{
 for(const char of t){
  const next=step(s,opFor[char],day);
  if(next===s)return null;
  s=next;
 }
 return s;
};
function model(w,day){
 // Rhythms vary by the civil day of the witnessed meeting; no inferred
 // state or player task info. The clock zone is fixed on the first visit.
 const initial={...start(w.started%3,w.started),sky:Math.floor(w.started/3)%3};
 let a=trace(initial,w.a,w.closed??w.started);
 if(!a||(a.phase==='rest')!==(w.closed!==null))return null;
 const deadline=w.started+1;
 const delegated=a.phase==='watch'&&day>=deadline;
 let noPlacement=false;
 if(w.closed===null&&day>=deadline){
  if(delegated)a=step(a,'leave',deadline);
  if(a.phase==='done'){a=step(a,'keepDry',deadline);noPlacement=true;}
 }
 if(a.phase!=='rest')return w.opened===null&&w.b===''&&!w.left?a:null;
 const at=w.closed??deadline;
 const settled={...a,at,date:at};
 if(w.opened===null){
  if(w.b||w.left)return null;
  const next=day>=at+7?step(settled,'advance',day):settled;
  return {...next,delegated,noPlacement,nextDay:at+7};
 }
 if(w.opened<at+7)return null;
 const elapsed=step(settled,'advance',w.opened);
 const b=trace(step(elapsed,'join'),w.b,w.opened);
 if(!b||!b.prior)return null;
 const after=w.left?(b.phase==='done'?step(b,'skip'):null):b;
 return after?{...after,delegated,noPlacement,nextDay:at+7}:null;
}
function compress(t,token){
 if(token==='b'&&t.endsWith('b'))return t.slice(0,-1);
 return t+token;
}
function derive(s,d){
 const offset=findOffset(s,d), found=discover(s,offset);
 return goodOffset(offset)&&found!==null? s.vdWater??empty(found,offset):null;
}
export const vdWaterActions=new Set(['vdWater']);
export const validVdWater=s=>{
 const w=s.vdWater;
 if(w===undefined)return true;
 return !!(s.profile&&w&&Object.getPrototypeOf(w)===Object.prototype&&Object.keys(w).length===12&&
    Object.keys(empty(0,0)).every(k=>Object.hasOwn(w,k))&&w.v===1&&
    typeof w.session==='string'&&/^[a-f0-9]{32}$/.test(w.session)&&Number.isSafeInteger(w.n)&&w.n>0&&w.n<Number.MAX_SAFE_INTEGER&&
    goodOffset(w.offset)&&goodDay(w.started)&&w.started===discover(s,w.offset)&&goodDay(w.floor)&&w.floor>=w.started&&
    (w.closed===null||w.closed===w.started)&&
    (w.opened===null||goodDay(w.opened)&&w.opened>=(w.closed??(w.started+1))+7&&w.opened<=w.floor)&&
    typeof w.a==='string'&&typeof w.b==='string'&&
    w.a.length<=18&&w.b.length<=17&&traceSyntax.test(w.a)&&traceSyntax.test(w.b)&&!/[umd]/.test(w.b)&&
    typeof w.left==='boolean'&&typeof w.seenReturn==='boolean'&&
    (!w.seenReturn||w.floor>=(w.closed??(w.started+1))+7)&&
    (w.opened===null||w.seenReturn)&&model(w,w.floor)!==null);
};
export function vdWaterRev(s,d=new Date()){
 const w=s.vdWater,offset=findOffset(s,d),day=pinnedDay(d,offset);
 return (s.restoreEpoch??'')+'|'+(w?w.session+':'+w.n:'0'+(discover(s,offset)??''))+'|'+day;
}
export function vdWaterScene(s,d=new Date()){
 const w=derive(s,d);if(!w)return null;
 const day=pinnedDay(d,w.offset),effective=Math.max(day,w.floor);
 const scene=model(w,effective);
 return scene?{...scene,rev:vdWaterRev(s,d),clockBack:effective!==day}:null;
}
export function applyVdWater(s,a,d=new Date()){
 if(a.type!=='vdWater'||!s.profile||s.battle||s.groveBattle||!validVdWater(s))throw Error('Chưa thể ghé chân cầu.');
 const seed=derive(s,d);
 if(!seed)throw Error('Hãy đến chân cầu trong lối dạo trước.');
 const day=pinnedDay(d,seed.offset),w={...seed};
 if(!goodDay(day)||a.rev!==vdWaterRev(s,d))throw Error('Đã đổi ngày hoặc cảnh ở cửa sổ khác. Hãy mở lại.');
 // A look during rollback may display the pinned fact but cannot write.
 if(day<w.floor){
  if(a.pick==='observe')return null;
  throw Error('Ngày trên máy đang lùi so với lần ghé trước. Chưa thay đổi lượt nước.');
 }
 const c=model(w,day);
 if(!c)throw Error('Lượt nước chưa sẵn sàng.');
 if(a.pick==='observe'){
  const seen=c.phase==='return'||w.seenReturn;
  if(w.session&&w.floor===day&&w.seenReturn===seen)return null;
  w.seenReturn=seen;
 }else if(a.pick==='join'){
  if(c.phase!=='return'||w.opened!==null)throw Error('Chưa đến lượt nước sau.');
  w.opened=day;w.seenReturn=true;
 }else if(a.pick==='skip'){
  if(c.phase==='done'&&c.prior)w.left=true;
  else return null;
 }else{
  const k=Object.hasOwn(tokenFor,a.pick)?tokenFor[a.pick]:undefined;
  if(!k||step(c,a.pick,day)===c)throw Error('Không thể làm điều đó ở lượt này.');
  if(beforePlan(c)||c.phase==='done'&&!c.prior){
   w.a=compress(w.a,k);
   if(['u','m','d'].includes(k))w.closed=day;
  }else if(c.prior&&w.opened!==null&&c.phase==='watch')w.b=compress(w.b,k);
  else throw Error('Máng đã thay đổi. Hãy mở lại.');
 }
 w.floor=day;
 if(!w.session)w.session=crypto.randomUUID().replaceAll('-','');
 w.n++;
 if(!validVdWater({profile:s.profile,chronicle:s.chronicle,vdWater:w}))throw Error('Chưa lưu được lượt ở chân cầu.');
 s.vdWater=w;
 return '';
}
export function waterBankProps(s,d=new Date()){
 const c=vdWaterScene(s,d);
 if(!c)return {bowl:false,slat:false,wedge:false,plots:0,satchel:null,load:false,available:false,phase:'unknown',nextDay:null};
 const current=visible(c).water;
 const result=current??c.prior?.next;
 return {
  bowl:c.tool==='keepCup'&&!c.prior?.spate,
  slat:c.tool==='keepMark',
  wedge:c.answer==='seat'||!current&&c.prior?.plan==='seat',
  plots:result?.field??0,satchel:result?result.stall?'hall':'stall':null,
  load:result?.stall===false,available:c.phase==='return'&&!c.clockBack,
  phase:c.phase,nextDay:c.nextDay??null,
 };
}
export function waterFollowView(s,d=new Date()){
 const c=vdWaterScene(s,d),w=s.vdWater;
 return {
  rev:vdWaterRev(s,d),firstSeen:Boolean(w&&/[escl]/.test(w.a)),
  returnReady:Boolean(c?.phase==='return'&&!c.clockBack),
  returnObserved:Boolean(w?.seenReturn),dateFloor:w?new Date(w.floor*86400000).toISOString().slice(0,10):null
 };
}

