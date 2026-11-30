import {realmInsights,realms} from './content.js';
import {grantsAttribute,taskGrant} from './economy.js';
import {activeMethod,masteryOf,methodTuvi} from './dao-state.js';

export const realmThresholds={tuvi:realms.qi.stages[0][0],goals:4,minutes:70,mixedGoals:2,mixedMinutes:30};
const nonnegative=value=>Number.isSafeInteger(value)&&value>=0;
const timestamp=value=>typeof value==='string'&&value.length===24&&Number.isFinite(Date.parse(value));

export function foundationOf(s){
  const awards=Object.values(s.grants).filter(g=>taskGrant(g)&&(g.xp>0||grantsAttribute(g)));
  const minutes=Math.floor(s.seconds/60);
  const goalXp=awards.reduce((sum,g)=>sum+g.xp,0);
  const composure=awards.filter(g=>grantsAttribute(g)&&g.field==='Tâm cảnh').length;
  const composureBonus=Math.min(18,composure*3);
  const insight=minutes>=10&&s.chronicle?.events.stillbridge?.node==='settled'?6:0;
  const methodBonus=methodTuvi(s);
  return {tuvi:goalXp+2*minutes+composureBonus+insight+methodBonus,goals:awards.length,minutes,goalXp,composureBonus,
    ...(insight?{insight}:{}),...(methodBonus?{methodBonus}:{})};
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
  const index=realmStage(s,foundation);
  return {id:'qi',name:realms.qi.name,stage:realms.qi.stages[index][1],foundation,record,next:stageProgress(s,index,foundation)};
}
function realmStage(s,foundation){
  if(s.realm.stage!==undefined)return s.realm.stage;
  if(!s.realm.foundation)return 0;
  const old=foundation??foundationOf(s);
  const tuvi=Math.max(s.realm.foundation.tuvi,old.tuvi-(old.methodBonus??0));
  return Math.max(0,realms.qi.stages.findLastIndex(([required])=>tuvi>=required));
}
export function pinLegacyStage(s){
  if(s.realm?.id==='qi'&&s.realm.stage===undefined)s.realm.stage=realmStage(s);
}
function stageProgress(s,index,foundation){
  const next=realms.qi.stages[index+1];
  if(!next)return null;
  const [threshold,name]=next,ranked=['leaf','ward','dash'].filter(id=>masteryOf(s,id).rank>=2).length;
  const checks=[['Đạt '+threshold+' tu vi',foundation.tuvi>=threshold],['Đang vận chuyển một công pháp',!!activeMethod(s)],
    ['Đã ghi Dấu mạch Bạch Hoa',!!s.realm.traceAt]];
  if(index>=1)checks.push([`${index} võ học đạt Tiểu thành`,ranked>=index]);
  return {stage:index+1,name,threshold,checks,eligible:checks.every(([,met])=>met),bonus:index>=1?'+1 phòng ngự · +1 công kích':'+1 phòng ngự'};
}
export function realmRank(s){
  const {name,stage}=realmProgress(s);
  return stage?name+' · '+stage:name;
}
export function realmStats(s){
  if(s.realm?.id!=='qi')return realms.mortal;
  const stage=realmStage(s);
  return {hp:realms.qi.hp,defense:realms.qi.defense+stage,attack:Math.max(0,stage-1)};
}
export function validRealm(realm){
  if(!realm||realm.id!=='qi'||!timestamp(realm.at)||!Object.hasOwn(realmInsights,realm.insight))return false;
  const f=realm.foundation;
  return !!f&&[f.tuvi,f.goals,f.minutes].every(nonnegative)&&readyFoundation(f)&&
    (realm.stage===undefined||nonnegative(realm.stage)&&realm.stage<realms.qi.stages.length)&&
    (realm.traceAt===undefined||timestamp(realm.traceAt)&&Date.parse(realm.traceAt)>=Date.parse(realm.at));
}

export const realmActions=new Set(['realmBreakthrough','realmAdvance','realmTrace']);
export function applyRealm(s,action,date){
  if(action.type==='realmTrace'){
    if(!s.realm)throw Error('Cần nhập Luyện Khí để đọc mạch linh khí.');
    if(s.realm.traceAt)return null;
    s.realm.traceAt=new Date(Math.max(+date,Date.parse(s.realm.at))).toISOString();
    return 'Đã ghi Dấu mạch Bạch Hoa và mở đường học Hàn Băng Quyết.';
  }
  if(action.type==='realmAdvance'){
    if(s.battle||s.groveBattle)throw Error('Hãy rời trận trước khi đột phá.');
    if(!s.realm)throw Error('Cần nhập Luyện Khí trước.');
    if(Number.isInteger(action.stage)&&action.stage<=realmStage(s))return null;
    const next=realmProgress(s).next;
    if(!next?.eligible||next.stage!==action.stage)throw Error('Chưa đủ điều kiện khai mạch cho bậc này.');
    s.realm.stage=next.stage;
    return 'Khai Mạch · Luyện Khí '+next.name+' · '+next.bonus+'.';
  }
  if(s.realm)return null;
  if(s.battle||s.groveBattle)throw Error('Hãy rời trận trước khi đột phá.');
  const {insight}=action;
  if(!Object.hasOwn(realmInsights,insight))throw Error('Chọn một lời cảm ngộ trước khi nhập đạo.');
  const foundation=foundationOf(s);
  if(!readyFoundation(foundation))throw Error('Căn cơ chưa đủ để nhập Luyện Khí.');
  s.realm={id:'qi',stage:0,at:date.toISOString(),insight,
    foundation:{tuvi:foundation.tuvi,goals:foundation.goals,minutes:foundation.minutes}};
  return 'Ngộ Linh · Nhập Luyện Khí · Cảm ngộ '+realmInsights[insight].name+'.';
}
