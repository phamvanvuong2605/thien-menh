// First public world appearance, not a task, achievement or inferred
// interest. Used to preserve the date of an autonomous village event.
export const pinnedDay=(d,offset=d.getTimezoneOffset())=>Math.floor((+d-offset*60000)/86400000);
const goodDay=v=>Number.isInteger(v)&&v>=10000&&v<=49999;
const goodOffset=v=>Number.isInteger(v)&&v>=-840&&v<=720;
export function validCultureOrigin(s){
 const o=s.vdCultureOrigin;
 if(o===undefined)return true;
 if(!s.profile||!o||Object.getPrototypeOf(o)!==Object.prototype||Object.keys(o).length!==3||!goodDay(o.day)||!goodOffset(o.offset)||!['water','stone','forge'].includes(o.source))return false;
 return o.source==='water'?typeof s.chronicle?.places?.vdWaterBank==='string'&&pinnedDay(new Date(s.chronicle.places.vdWaterBank),o.offset)===o.day:o.source==='stone'?!!s.vdStone:typeof s.chronicle?.npcs?.forge?.first==='string';
}
export function seedCultureOrigin(s,d,source){
 if(s.vdCultureOrigin)return false;
 const stamp=s.chronicle?.places?.vdWaterBank;
 // A prior Bát discovery has a timestamp; a mutable Stone floor does not.
 // A migrated test save with only Stone begins at a genuine new encounter.
 if(typeof stamp==='string'){
  const offset=s.vdWater?.offset??d.getTimezoneOffset(),day=pinnedDay(new Date(stamp),offset);
  if(goodDay(day)&&goodOffset(offset)){s.vdCultureOrigin={day,offset,source:'water'};return true;}
 }
 if((source==='stone'&&s.vdStone||source==='forge'&&typeof s.chronicle?.npcs?.forge?.first==='string')&&goodDay(pinnedDay(d))&&goodOffset(d.getTimezoneOffset())){
  s.vdCultureOrigin={day:pinnedDay(d),offset:d.getTimezoneOffset(),source};
  return true;
 }
 return false;
}
