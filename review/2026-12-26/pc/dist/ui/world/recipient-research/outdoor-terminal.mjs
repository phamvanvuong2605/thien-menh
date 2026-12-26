// Terminal-only, local, research. Host owns live authority + native rebinding.
const exact=(o,ks)=>o&&Object.getPrototypeOf(o)===Object.prototype&&Object.keys(o).length===ks.length&&ks.every(k=>Object.hasOwn(o,k));
const id=x=>typeof x==='string'&&/^[a-f0-9]{32}$/.test(x);
const p=o=>exact(o,['x','y'])&&[o.x,o.y].every(v=>Number.isFinite(v)&&v>=0&&v<=24);
const near=(a,b,r)=>p(a)&&p(b)&&Math.hypot(a.x-b.x,a.y-b.y)<=r;
const xy=(x,y)=>({x,y});
const proofStep={hall:['atHall','outHall'],shop:['atShop','outShop'],direct:['rest']};
function anchor(a){
 return exact(a,['profile','epoch','stall'])&&id(a.profile)&&id(a.epoch)&&(a.stall===null||
  exact(a.stall,['session','n','step'])&&id(a.stall.session)&&Number.isSafeInteger(a.stall.n)&&a.stall.n>0&&
  typeof a.stall.step==='string');
}
const sameAnchor=(a,b)=>anchor(a)&&anchor(b)&&a.profile===b.profile&&a.epoch===b.epoch&&
 (a.stall===null?b.stall===null:a.stall.session===b.stall?.session&&a.stall.n===b.stall.n&&a.stall.step===b.stall.step);
const routeOK=(kind,a)=>Object.hasOwn(proofStep,kind)&&(a.stall===null?kind==='direct':
  proofStep[kind].includes(a.stall.step));
const keyOf=a=>'thien-menh.recipient-terminal-v2.'+a.profile+'.'+a.epoch;
const basketOK=d=>exact(d,['carrier','from','settledAt','basket','walked'])&&d.carrier==='market'&&
 near(d.from,xy(7.4,15.71),.09)&&near(d.settledAt,xy(10.62,14.78),.09)&&
 near(d.basket,xy(10.35,14.1),.04)&&Number.isFinite(d.walked)&&d.walked>3.45&&d.walked<12;
const outdoor={shop:'elder',direct:'market'};
const witnessOK=(kind,w)=>exact(w,['speaker','tag','cargo','from','heardAt','stance','gate'])&&
 w.speaker===outdoor[kind]&&w.tag===(kind==='shop'?'current-attached-prop':'red-tie-consented')&&
 w.cargo==='red-tied-seed-basket'&&near(w.from,xy(9.95,13.8),.32)&&
 near(w.heardAt,xy(9.15,14.90),.34)&&near(w.stance,xy(10.80,13.88),.30)&&near(w.gate,xy(12.05,18.73),.35);
export function kernel({validCapture,validHall}){
 function valid(s,a){
  if(!exact(s,['v','kind','anchor','data'])||s.v!==2||!sameAnchor(s.anchor,a)||!routeOK(s.kind,a))return false;
  if(s.kind==='hall')return validHall(s.data,a.stall);
  const o=s.data;
  return exact(o,['frame','deposit','witness','actors'])&&exact(o.actors,['an','lam'])&&p(o.actors.an)&&p(o.actors.lam)&&
   (s.kind==='direct'?near(o.actors.lam,o.witness?.from,.35):near(o.actors.an,o.witness?.from,.24)&&near(o.actors.lam,xy(9.00,14.91),.60))&&validCapture(o.frame)&&
   o.frame.phase==='outside-rest'&&o.frame.mode==='loaded-walk'&&o.frame.deposit==='shop'&&
   o.frame.session===(s.kind==='direct'?a.epoch:a.stall.session)&&
   near(o.frame.pos,xy(14,20.75),.05)&&basketOK(o.deposit)&&witnessOK(s.kind,o.witness);
 }
 function wrapHall(data,a){
  const s={v:2,kind:'hall',anchor:a,data};
  return valid(s,a)?structuredClone(s):null;
 }
 function captureOutdoor({anchor:a,kind,view,route,deposit,tag,call,consent,cargo,actors}){
  if(!anchor(a)||!['shop','direct'].includes(kind)||!routeOK(kind,a))return null;
  const c=view?.custody,tr=view?.transfer,rs=route?.records;
  if(view?.invalidated||view?.done!==true||c?.directCustody!==(kind==='direct')||c.place!=='shop'||
     !route?.loaded||route.phase!=='parked-at-walkable-edge'||!Array.isArray(rs)||
     !cargo?.ready||cargo.state!=='complete'||cargo.custody?.identity!=='red-tied-seed-basket'||
     cargo.custody?.phase!=='destination-supported'||cargo.custody?.owner!=='ground')return null;
  // Given the native chronological record, prove the sequence, not just flags.
  let last=-1;
  function next(f){let i=rs.findIndex((v,j)=>j>last&&f(v));if(i<0)return null;last=i;return rs[i];}
  const incoming=next(x=>x.type==='crossed-gate'&&x.direction==='in'&&near(x.p,xy(12.05,18.73),.35));
  const learned=next(x=>x.type==='witnessed-outdoor-location'&&x.text==='Thúng đã đặt ngoài sân.');
  const stance=next(x=>x.type==='reached-stance-no-transfer');
  const left=next(x=>x.type==='departed-stance-with-closed-bag');
  const gate=next(x=>x.type==='crossed-gate'&&x.direction==='out');
  const end=next(x=>x.type==='stopped-not-despawned');
  if(!incoming||!learned||!stance||!left||!gate||!end||!near(end.p,route.position,.05)||
     !near(left.p,stance.p,.06)||!near(learned.p,route.outdoorCue?.heardAt,.05)||
     route.outdoorCue?.speaker!==outdoor[kind]||call?.text!=='Thúng đã đặt ngoài sân.'||
     !near(call.from,route.outdoorCue?.at,.05)||!near(call.to,learned.p,.05))return null;
  if(kind==='shop'&&(tag?.latches!==1||tag.tag?.deposit!==deposit||tag.tag.which!=='basket-at-outdoor'||
     tag.tag.kind!=='current-attached-prop'||!near(tag.tag.basket,deposit?.basket,.04)||!near(tag.tag.anAt,call.from,.16)))return null;
  if(kind==='direct'&&(tag?.latches!==0||tag.tag||consent?.text!=='Đong đi.'||
     !near(consent.to,stance.p,.07)||!near(consent.from,call.from,.30)))return null;
  const data={frame:{v:1,session:kind==='direct'?a.epoch:a.stall.session,rev:c.rev,deposit:'shop',
    phase:c.phase,mode:view.mode,pos:route.position,counts:[c.redBasket,c.woodenScoop,c.inAir,c.clothBag],
    scoopParked:c.scoopParked,bagClosed:c.bagClosed,t:tr?.t,event:tr?.event,opening:view.opening,closing:view.closing},
   deposit:{carrier:deposit.carrier,from:deposit.from,settledAt:deposit.settledAt,basket:deposit.basket,walked:deposit.walked},actors,witness:{speaker:outdoor[kind],tag:kind==='shop'?'current-attached-prop':'red-tie-consented',
    cargo:cargo.custody.identity,from:call.from,heardAt:learned.p,stance:stance.p,gate:gate.p}};
  const s={v:2,kind,anchor:a,data};
  return valid(s,a)?structuredClone(s):null;
 }
 // Lock must already guard the live mount; lock adapter also protects competing
 // commits, not scene rendering. Wrong anchor/tombstone/corruption never resets.
 function store(storage,lock,getCurrent,mountHeld){
  const read=a=>{try{
   const raw=storage.getItem(keyOf(a));if(raw===null)return {status:'empty'};
   const record=JSON.parse(raw);return valid(record,a)?{status:'terminal',record}:{status:'quarantined'};
  }catch{return {status:'quarantined'};}};
  function load(a){return anchor(a)?read(a):{status:'quarantined'};}
  async function put(s,a){
   if(!valid(s,a)||typeof lock!=='function'||typeof mountHeld!=='function')return false;
   try{return await lock(keyOf(a),()=>{
    if(!mountHeld(a)||!sameAnchor(getCurrent(),a))return false;
    const old=read(a);
    if(old.status==='terminal')return JSON.stringify(old.record)===JSON.stringify(s);
    if(old.status!=='empty')return false;
    storage.setItem(keyOf(a),JSON.stringify(s));
    const committed=read(a);return committed.status==='terminal'&&JSON.stringify(committed.record)===JSON.stringify(s);
   });}catch{return false;}
  }
  return {load,put};
 }
 return {valid,wrapHall,captureOutdoor,store};
}
