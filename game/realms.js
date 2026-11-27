import {realmInsights,realms} from './content.js';
import {grantsAttribute,taskGrant} from './economy.js';

export const realmThresholds={tuvi:realms.qi.stages[0][0],goals:4,minutes:70,mixedGoals:2,mixedMinutes:30};
const nonnegative=value=>Number.isSafeInteger(value)&&value>=0;
const timestamp=value=>typeof value==='string'&&value.length===24&&Number.isFinite(Date.parse(value));

export function foundationOf(s){
  const awards=Object.values(s.grants).filter(g=>taskGrant(g)&&(g.xp>0||grantsAttribute(g)));
  const minutes=Math.floor(s.seconds/60);
  const goalXp=awards.reduce((sum,g)=>sum+g.xp,0);
  const composure=awards.filter(g=>grantsAttribute(g)&&g.field==='Tâm cảnh').length;
  const composureBonus=Math.min(18,composure*3);
  return {tuvi:goalXp+2*minutes+composureBonus,goals:awards.length,minutes,goalXp,composureBonus};
}
export function readyFoundation(record){
  const t=realmThresholds;
  return record.tuvi>=t.tuvi&&(
    record.goals>=t.goals||record.minutes>=t.minutes||
    record.goals>=t.mixedGoals&&record.minutes>=t.mixedMinutes
  );
}
export function realmProgress(s){
  const foundation=foundationOf(s);
  const record=s.realm??null;
  if(!record)return {id:'mortal',name:realms.mortal.name,stage:'',foundation,eligible:readyFoundation(foundation)};
  const tuvi=Math.max(record.foundation.tuvi,foundation.tuvi);
  const index=realms.qi.stages.findLastIndex(([required])=>tuvi>=required);
  return {id:'qi',name:realms.qi.name,stage:realms.qi.stages[Math.max(0,index)][1],foundation,record};
}
export function realmRank(s){
  const {name,stage}=realmProgress(s);
  return stage?name+' · '+stage:name;
}
export const realmStats=s=>s.realm?.id==='qi'?realms.qi:realms.mortal;
export function validRealm(realm){
  if(!realm||realm.id!=='qi'||!timestamp(realm.at)||!Object.hasOwn(realmInsights,realm.insight))return false;
  const f=realm.foundation;
  return !!f&&[f.tuvi,f.goals,f.minutes].every(nonnegative)&&readyFoundation(f)&&
    (realm.traceAt===undefined||timestamp(realm.traceAt)&&Date.parse(realm.traceAt)>=Date.parse(realm.at));
}
