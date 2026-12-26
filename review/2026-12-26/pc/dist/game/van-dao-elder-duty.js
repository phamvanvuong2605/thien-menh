import {vdWaterScene} from './van-dao-water.js';
import {stallScene} from './van-dao-world.js';

// Presentation of one public water shift. It is derived from the already
// scheduled return, not unlocked by a copy, task, relationship or timer.
const DAY=86400000;
export const receivingElder={id:'elder-receiving',name:'Trưởng làng An',x:384,y:432,style:3,known:true,receiving:true};
export function elderDuty(s,d=new Date(),shownPhase){
 const stall=stallScene(s.vdStall);
 if(stall.active)return 'stall'; // VD4 controls its whole existing cast.
 const water=vdWaterScene(s,d);
 if(!water||water.clockBack||!water.prior||!Number.isInteger(water.nextDay))return 'hall';
 const t=+d-(s.vdWater?.offset??d.getTimezoneOffset())*60000;
 const day=Math.floor(t/DAY),hour=Math.floor((t-day*DAY)/3600000);
 // The existing selectable village light phase already drives resident
 // rounds. It does not unlock the pinned date, authorise an action or save.
 const dawn=shownPhase==='auto'||shownPhase==='local'||shownPhase===undefined?hour>=5&&hour<8:shownPhase==='dawn';
 return day===water.nextDay&&dawn?'bank':'hall';
}
