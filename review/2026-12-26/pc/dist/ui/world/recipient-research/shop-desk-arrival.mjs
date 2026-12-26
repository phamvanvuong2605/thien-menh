// Optional immutable continuation proof; the terminal record remains untouched.
const desk={x:11.51,y:8.70};
const exact=(o,fields)=>o&&Object.getPrototypeOf(o)===Object.prototype&&Object.keys(o).length===fields.length&&fields.every(k=>Object.hasOwn(o,k));
const point=o=>exact(o,['x','y'])&&Number.isFinite(o.x)&&Number.isFinite(o.y)&&o.x>=0&&o.x<=24&&o.y>=0&&o.y<=24;
const distance=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
const near=(a,b,t)=>point(a)&&point(b)&&distance(a,b)<=t;
const equal=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
const sameAnchor=(a,b)=>a&&b&&equal(a,b);
const keyOf=a=>'thien-menh.recipient-terminal-v2.'+a.profile+'.'+a.epoch;
export function validDesk(d,terminal,a){
 if(terminal?.kind!=='shop'||!sameAnchor(terminal.anchor,a)||
 !exact(d,['v','anchor','terminalRev','from','dest','arrived','walked','moves'])||d.v!==1||
 !sameAnchor(d.anchor,a)||d.terminalRev!==terminal.data?.frame?.rev||
 !near(d.from,terminal.data.actors?.an,.04)||!near(d.dest,desk,.02)||!near(d.arrived,desk,.06)||
 !Number.isSafeInteger(d.moves)||d.moves<60||d.moves>5000||!Number.isFinite(d.walked)||
 d.walked<distance(d.from,d.arrived)-.03||d.walked>20)return false;
 return true;
}
export function captureDesk({terminal,a,observed,actor,goal,deposit,tag}){
 if(!observed?.arrived||actor?.id!=='elder'||actor.pose!=='read'||goal!==null||
    !near(actor.pos,observed.arrived,.008)||!tag?.tag||tag.tag.deposit!==deposit||tag.latches!==1||
    !near(deposit?.basket,terminal?.data?.deposit?.basket,.008))return null;
 const v={v:1,anchor:a,terminalRev:terminal.data.frame.rev,from:observed.from,dest:observed.dest,
   arrived:observed.arrived,walked:observed.walked,moves:observed.moves};
 return validDesk(v,terminal,a)?structuredClone(v):null;
}
export function createDeskStore(storage,lock,terminalStore,getCurrent,mountHeld){
 const load=(terminal,a)=>{
  try{
   const current=terminalStore.load(a);
   if(current.status!=='terminal'||!equal(current.record,terminal))return null;
   const d=JSON.parse(storage.getItem(keyOf(a)+':desk'));
   return validDesk(d,terminal,a)?d:null;
  }catch{return null;}
 };
 const put=async(d,terminal,a)=>{
  if(!validDesk(d,terminal,a))return false;
  try{return await lock(keyOf(a),()=>{
   if(!mountHeld(a)||!sameAnchor(getCurrent(),a))return false;
   const current=terminalStore.load(a);
   if(current.status!=='terminal'||!equal(current.record,terminal))return false;
   const key=keyOf(a)+':desk',raw=JSON.stringify(d),prior=storage.getItem(key);
   if(prior!==null)return prior===raw;
   storage.setItem(key,raw);
   return storage.getItem(key)===raw;
  });}catch{return false;}
 };
 return {load,put};
}
