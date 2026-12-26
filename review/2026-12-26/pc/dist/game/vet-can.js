// Một vệt cấn — isolated model for a canonical world episode.
// No app state, personal text, plans, timestamps from a timer, combat/trade
// or real mechanical safety claim. Dates supplied are pinned civil days.
const DAY=86400000;
const object='thung-go-cu';
const loan='thung-go-dinh';
const days=n=>Number.isSafeInteger(n)&&n>=0&&n<=49999;
const shape=(o,k)=>!!o&&Object.getPrototypeOf(o)===Object.prototype&&Object.keys(o).length===k.length&&k.every(x=>Object.hasOwn(o,x));
const done=(beat,settled)=>beat>0||settled;
const needs=(m)=>m.count===1?'full':m.count===2?'empty':'full';
export const civilLabel=d=>new Date(d*DAY).toISOString().slice(0,10);

export function forgeAnchor({d0,water=null}){
 if(!days(d0))return null;
 // The frozen first outcome must precede the second-week visit, not be the
 // current view. Null is absence of a record, not that a paddy was dry.
 if(water!==null&&(!shape(water,['day','plots'])||!days(water.day)||water.day<d0||water.day>d0+6||![1,2].includes(water.plots)))return null;
 return Object.freeze({day:d0,count:water?.plots??null,waterDay:water?.day??null});
}
export function freshForge(anchor){return anchor?{v:2,opened:anchor.day,source:anchor.count,sourceDay:anchor.waterDay,floor:anchor.day,holds:0,settled:0}:null}
const fields=['v','opened','source','sourceDay','floor','holds'];
const bitset=n=>[0,1,2,3].includes(n);
const eventsOf=w=>w.v===1?w.holds:w.settled;
export function validForge(anchor,w){
 if(!anchor||!((w?.v===1&&shape(w,fields))||(w?.v===2&&shape(w,[...fields,'settled']))))return false;
 const marked=eventsOf(w);
 return !!(w.opened===anchor.day&&w.source===anchor.count&&w.sourceDay===anchor.waterDay&&days(w.floor)&&
  w.floor>=anchor.day&&bitset(w.holds)&&bitset(marked)&&!(w.holds&~marked)&&
  (!(marked&1)||w.floor>=anchor.day+7)&&(!(marked&2)||w.floor>=anchor.day+14));
}
const task2=a=>needs(a);
const task3=a=>a.count===1?'empty':'full';
const purpose=(a,w)=>a.count===null?'forge-tank':a.count===1?(w===2?'dry-bed':'store'):(w===2?'store':'new-bed');
function consequence({need,part,hold,phase,kind}){
 const loaded=need==='full',catches=loaded&&part==='rough';
 if(phase==='before')return {
  position:'step',arrivedFrom:kind==='used-empty'?'barn':'workshop',
  vessel:object,loaded,part,post:'step',take:null,
  stain:false,mark:null,process:null,stage:'about',
 };
 if(catches)return {
   position:'bench',vessel:object,loaded:false,part,
   post:'bench',take:loan,stain:!hold,
   mark:hold?'cloth':'palm',process:'borrow',stage:'done',
 };
 return {position:loaded?'path':'wagon',vessel:object,loaded,part,
   post:'away',take:object,stain:false,mark:null,process:loaded?'carry':'hang',stage:'done'};
}
export function forgeScene(anchor,w,nowDay){
 if(!validForge(anchor,w)||!days(nowDay))return null;
 const day=Math.max(nowDay,w.floor),age=day-anchor.day,clockBack=nowDay<w.floor;
 const week=age<7?1:age<14?2:3,key=week===2?1:2,due=week===2?7:14;
 if(week===1)return {week,clockBack,age,from:anchor.day,slot:null,option:null,principal:null,repair:null,earlier:null};
 const from=anchor.day, Need=week===2?task2(anchor):task3(anchor);
 const held=Boolean(w.holds&key),settled=Boolean(eventsOf(w)&key);
 const earlier=week===3?consequence({need:task2(anchor),part:'rough',hold:!!(w.holds&1),phase:'after'}):null;
 const firstRough=task2(anchor)==='full';
 // Repair and full rehearsal are separate scheduled acts by the smith.
 // Merely returning to the site cannot grant a completed test.
 const mended=firstRough&&age>=10||!firstRough&&week===3&&Need==='full'&&age>=17;
 const repair=mended?{
   vessel:object,
   repairDay:from+(firstRough?9:16),
   fullTestDay:from+(firstRough?10:17),
   print:'full',
 }:firstRough&&age>=9||!firstRough&&week===3&&Need==='full'&&age>=16?{vessel:object,repairDay:from+(firstRough?9:16),fullTestDay:null,print:null}:null;
 const part=week===3&&firstRough?'mended':'rough';
 const phase=done(age-due,settled)?'after':'before';
 const principal=consequence({need:Need,part,hold:held,phase,kind:!firstRough&&week===3?'used-empty':null});
 // Avoid drawing the old displaced bucket on a bench forever after repair.
 // Physical plot retelling is tied to the same object, not a third bucket.
 const stored=principal.process==='borrow'&&repair&&repair.repairDay>=from+due?
   {...principal,position:'bench',loaded:false,part:'mended',mark:null}:principal;
 const stain=principal.stain&&age===due;
 const leftAt=age===due;
 const towel=Boolean((w.holds&1)&&firstRough||(w.holds&2)&&Need==='full'&&!firstRough&&week===3);
 const process=principal.process;
 const loanState=process!=='borrow'||age>=due+5?'available':leftAt?'reserved':'away';
 const props={
  barrel:stored.position==='wagon'&&!leftAt?'barn':stored.position==='path'&&leftAt?'step':stored.position,full:stored.loaded,rim:stored.part,chalk:true,
  notch:stored.part==='rough',towel,waterOnStep:stain,
  loanAtHall:loanState!=='away',loanReserved:loanState==='reserved',cart:Need==='empty'&&(principal.stage==='about'||leftAt),emptyHook:process==='hang'&&!leftAt,benchWitness:process==='borrow'||Boolean(earlier?.process==='borrow'),
  fullSlip:Boolean(repair?.fullTestDay),carried:principal.take===object,
 };
 return {
  week,clockBack,age,from,slot:from+due,nowAt:day,
  option:phase==='before'&&!clockBack?'hold':null,seenAct:settled,helped:held,need:Need,purpose:purpose(anchor,week),earlyWeek:day<from+21,
  repair,earlier,principal:stored,props,
 };
}
export function applyForge(anchor,w,{type,at,slot},nowDay){
 const v=forgeScene(anchor,w,nowDay);
 if(!v||!days(at)||at!==nowDay)return w;
 if(type==='look'){
   if(v.clockBack||w.floor===nowDay)return w;
   return {...w,v:2,floor:nowDay,settled:eventsOf(w)};
 }
 if(!['hold','watch'].includes(type)||v.option!=='hold'||slot!==v.slot)return w;
 const bit=v.week===2?1:2;
 return {...w,v:2,floor:nowDay,holds:type==='hold'?w.holds|bit:w.holds,settled:eventsOf(w)|bit};
}
export function forgeQuestion(written,scene){
 // This consumes the provenance projection of the existing ledger, never
 // the original free text. No branch of forgeScene calls forgeQuestion.
 if(!scene?.principal||scene.clockBack||!written||!['filed','reviewed'].includes(written.status??written.stage)||
    !days(written.filed)||!days(written.reviewed)||written.reviewed<written.filed+7||written.reviewed>scene.nowAt)return null;
 if(written.sign==='tested')return {subject:'Đào', ask:'Hỏi Đào đã cầm quai lúc nào', basis:'Tờ này ghi chỗ hụt gờ. Còn cái quai, có ai đã xách đầy chưa?'};
 if(written.sign==='bare')return {subject:'Lâm',ask:'Hỏi Lâm bữa ấy mang thứ gì',basis:'Chỉ có dấu chân trần.'};
 return null;
}

