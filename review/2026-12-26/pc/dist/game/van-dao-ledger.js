// Thẻ hai tai: actual handoff, not a learning score or diary inference.
// Only a scene's witnessed public markings can enter the ledger. It is a
// different action to carry a copy and to leave it with the named keeper.
const days=d=>Math.floor(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/86400000);
const ids=/^[a-f0-9]{32}$/;
const signs=new Set(['','bare','tested','round']);
const plans=new Set(['two','wood','old']);
const witnesses=new Set(['player','lam']);
const exact=(o,ks)=>o&&Object.getPrototypeOf(o)===Object.prototype&&Object.keys(o).length===ks.length&&ks.every(k=>Object.hasOwn(o,k));
const dayOK=v=>Number.isInteger(v)&&v>=10000&&v<=100000;
export function validLedger(s){
 const q=s.vdLedger;
 if(s.vdLedgerFloor!==undefined&&(!s.profile||!s.vdStone||!dayOK(s.vdLedgerFloor)||s.vdLedgerFloor<Math.max(q?.copied??0,q?.filed??0,q?.reviewed??0)))return false;
 if(q===undefined)return s.vdLedgerEpoch===undefined||!!(s.profile&&typeof s.vdLedgerEpoch==='string'&&ids.test(s.vdLedgerEpoch));
 if(s.vdLedgerEpoch!==undefined)return false;
 const keys=['v','rev','stage','source','sign','plan','witness','copied','filed','reviewed'];
 return !!(s.profile&&s.vdStone&&(exact(q,keys)||(exact(q,[...keys,'archive'])&&q.archive==='source-date'))&&
   q.v===1&&typeof q.rev==='string'&&typeof q.source==='string'&&ids.test(q.rev)&&ids.test(q.source)&&['carried','filed'].includes(q.stage)&&signs.has(q.sign)&&
   plans.has(q.plan)&&witnesses.has(q.witness)&&dayOK(q.copied)&&
   (q.stage==='filed'?dayOK(q.filed)&&q.filed>=q.copied&&(q.reviewed===null||dayOK(q.reviewed)&&q.reviewed>=q.filed+7):q.filed===null&&q.reviewed===null));
}
export function ledgerRevision(s){return (s.restoreEpoch??'')+'|'+(s.vdLedger?.rev??s.vdLedgerEpoch??'0')+'|'+(s.vdStone?s.vdStone.session+':'+s.vdStone.n:'0');}
const stoneDay=s=>{
 const w=s.vdStone?.floor;
 const floor=typeof w==='string'?Math.floor(Date.parse(w+'T00:00:00Z')/86400000):0;
 return Number.isFinite(floor)?floor:0;
};
// Old research exports may contain a receipt with a date earlier than the
// same immutable source's last action. Do not rewrite its date or turn it
// into new evidence. It can be viewed, voluntarily replaced or discarded.
export function ledgerInconsistent(s){
 const q=s.vdLedger,w=s.vdStone;
 return Boolean(q&&(q.archive==='source-date'||w&&q.source===w.session&&q.copied<stoneDay(s)));
}
// A voluntary reset changes the source session; retain the pre-reset
// discrepancy as an archival marker, without changing any historic date.
export function archiveLedgerSourceDate(s){
 const q=s.vdLedger;if(!q||q.archive==='source-date')return;
 s.vdLedger={...q,archive:'source-date',rev:crypto.randomUUID().replaceAll('-','')};
}
export function ledgerTemporalFloor(s){
 const q=s.vdLedger;
 return Math.max(s.vdLedgerFloor??0,q?.copied??0,q?.filed??0,q?.reviewed??0);
}
export function ledgerClockBack(s,d=new Date()){
 const day=days(d);
 return !dayOK(day)||day<Math.max(stoneDay(s),ledgerTemporalFloor(s));
}
export function canCopyStone(s){
 const w=s.vdStone;
 return !!(w?.phase==='quiet'&&w.seen===true&&w.session&&plans.has(w.plan)&&signs.has(w.sign)&&witnesses.has(w.witness)&&
    (!s.vdLedger||s.vdLedger.stage==='carried'));
}
export function applyLedger(s,a,d=new Date()){
 if(!s.profile||s.battle||s.groveBattle||!validLedger(s)||a.type!=='vdLedger'||a.rev!==ledgerRevision(s))throw Error('Tờ dập đã đổi. Hãy mở lại.');
 const day=days(d),q=s.vdLedger,priorFloor=ledgerTemporalFloor(s);
 if(!dayOK(day))throw Error('Ngày trên máy chưa phù hợp.');
 if(a.pick!=='discard'&&ledgerClockBack(s,d))throw Error('Ngày trên máy đã lùi. Chỉ xem dấu cũ.');
 if(a.pick==='copy'){
  if(a.site!=='trail'||!canCopyStone(s))throw Error('Chưa có dấu đã xem để dập.');
  const w=s.vdStone;
  if(q?.stage==='carried'&&q.source===w.session&&q.sign===w.sign&&q.plan===w.plan&&q.witness===w.witness&&!ledgerInconsistent(s))return null;
  // A previously filed record cannot silently be overwritten at the rock.
  if(q?.stage==='filed')throw Error('Sổ đã giữ một bản. Hãy xem lại ở đình trước.');
  delete s.vdLedgerEpoch;
  s.vdLedger={v:1,rev:crypto.randomUUID().replaceAll('-',''),stage:'carried',source:w.session,sign:w.sign,plan:w.plan,witness:w.witness,copied:day,filed:null,reviewed:null};
 }else if(a.pick==='file'){
  if(ledgerInconsistent(s))throw Error('Tờ dập cũ mang ngày không khớp dấu nguồn. Hãy dập lại ở gờ.');
  if(a.site!=='elder'||q?.stage!=='carried'||day<q.copied)throw Error('Chưa có bản dập để trao ở đình.');
  s.vdLedger={...q,rev:crypto.randomUUID().replaceAll('-',''),stage:'filed',filed:day};
 }else if(a.pick==='review'){
  if(ledgerInconsistent(s))throw Error('Tờ dập cũ mang ngày không khớp dấu nguồn. Chỉ xem bản cũ.');
  if(a.site!=='elder'||q?.stage!=='filed'||day<q.filed+7)throw Error('Chưa đến lượt xem bản dập ở đình.');
  if(q.reviewed!==null)return null;
  s.vdLedger={...q,rev:crypto.randomUUID().replaceAll('-',''),reviewed:day};
 }else if(a.pick==='discard'){
  if(!q||q.stage==='filed'&&a.site!=='elder'||q.stage==='carried'&&!['elder','trail'].includes(a.site))return null;
  delete s.vdLedger;
  s.vdLedgerEpoch=crypto.randomUUID().replaceAll('-','');
 }else throw Error('Chưa có cách đó.');
 // A removed receipt must not erase a date already witnessed in this
 // profile. Keep only the latest public civil day, not its contents.
 s.vdLedgerFloor=Math.max(priorFloor,day);
 return '';
}
export function ledgerStory(s,d=new Date()){
 const q=s.vdLedger;
 if(!q)return {stage:'none',version:ledgerRevision(s),stale:false,arrangement:'none'};
 const stale=Boolean(s.vdStone&&s.vdStone.session!==q.source);
 // An sees only the copy that reached the desk, and never assumes a mark
 // from one day will hold under today's conditions. Clock rollback cannot
 // infer progress; future actions must observe a new event.
 const inconsistent=ledgerInconsistent(s);
 const mature=!inconsistent&&q.stage==='filed'&&(q.reviewed!==null||days(d)>=q.filed+7);
 const arrangement=!mature?'none':q.sign==='tested'?'recheck':'ask';
 return {...q,version:ledgerRevision(s),stale,inconsistent,mature,arrangement};
}

// Restore rotates live scene sessions to reject stale UI. If the copy still
// referenced that scene, rotate its provenance in lockstep, not its contents.
export function rotateLedgerSource(s,oldSession,newSession){
 if(s.vdLedger&&s.vdLedger.source===oldSession){s.vdLedger.source=newSession;s.vdLedger.rev=crypto.randomUUID().replaceAll('-','');}
}
