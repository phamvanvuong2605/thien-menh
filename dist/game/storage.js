import {learnedPath,validPaths} from './cultivation-paths.js';
import {validChronicle} from './exploration.js';
import {foundationOf,pinLegacyStage,validRealm} from './realms.js';
import {knowsMartial,validMartial} from './martial.js';
import {learnedMethod,validDao} from './dao-state.js';
import {validFocusGrant,validateFocus} from './focus-save.js';
import {canWear} from './identity.js';
import {avatars,encounters,enemies,fields,groveEncounters,groveEnemies,groveHarvest,items} from './content.js';
import {groveSupplies} from './grove-ledger.js';
import {destinyStock,validDewHaul} from './destiny-stock.js';
import {validEquipmentOrders} from './equipment-stock.js';
import {fresh} from './engine.js';
import {inventory} from './character.js';
import {safeId,today,validDay} from './tasks.js';
import {upgradeJourney,validateJourney} from './journey-save.js';
import {validTuHanh} from './tu-hanh.js';
import {validDongNgay} from './dong-ngay.js';
export const SAVE_KEY='thien-menh.save';
export const DAY_BACKUP='thien-menh.dau-ngay';
const BACKUP_NOTE='thien-menh.du-phong';
// Mỗi trình duyệt đặt một tên cho lỗi hết chỗ.
export const isFull=error=>['QuotaExceededError','NS_ERROR_DOM_QUOTA_REACHED'].includes(error?.name)||[22,1014].includes(error?.code);
const PREVIOUS=SAVE_KEY+'.previous';
export const LEGACY_BACKUP=SAVE_KEY+'.v1';
export const PRE_GROVE_BACKUP=SAVE_KEY+'.pre-grove';
export const PRE_PLANS_BACKUP=SAVE_KEY+'.pre-plans';
export const PRE_EXPLORATION_BACKUP=SAVE_KEY+'.pre-exploration';
export const PRE_COMBAT_BACKUP=SAVE_KEY+'.pre-combat-integration';
export const PRE_DESTINY_BACKUP=SAVE_KEY+'.pre-destiny';
export const PRE_EQUIPMENT_BACKUP=SAVE_KEY+'.pre-equipment';
export const PRE_DAO_BACKUP=SAVE_KEY+'.pre-dao';
export const PRE_PATHS_BACKUP=SAVE_KEY+'.pre-paths';
const hasPlanning=state=>state.journeyWork?.length||state.tasks.some(task=>
  task.flow||task.weekStart||task.displayUnit||task.reason||['open','multi'].includes(task.horizon));
const object=o=>o!==null && typeof o==='object' && !Array.isArray(o);
const int=(n,min=0,max=1e9)=>Number.isSafeInteger(n) && n>=min && n<=max;
const str=(s,max)=>typeof s==='string' && s.length<=max;
const date=s=>str(s,24) && Number.isFinite(Date.parse(s));
const id=s=>str(s,80) && /^[A-Za-z0-9_-]+$/.test(s);
const requireValid=v=>{if(!v) throw Error('Dữ liệu lưu không hợp lệ. Tiến trình hiện tại chưa thay đổi.');};
const currentVersion=2;
const migrations={1:state=>upgradeJourney(state,requireValid)};
export function decode(raw) {
  let s;
  try { s=JSON.parse(raw); } catch { throw Error('Tệp sao lưu phải là JSON hợp lệ.'); }
  requireValid(object(s) && int(s.version,1));
  while (s.version<currentVersion && migrations[s.version]) s=migrations[s.version](s);
  if (s.version!==currentVersion) throw Error('Phiên bản cấu trúc dữ liệu chưa được hỗ trợ.');
  requireValid(s.profile===null || (object(s.profile) && str(s.profile.name,24) && s.profile.name.trim() && avatars.includes(s.profile.avatar)));
  requireValid(object(s.grants) && object(s.equipped) && int(s.spent) && int(s.seconds) && typeof s.muted==='boolean' &&
    (s.noHours===undefined||typeof s.noHours==='boolean') && validEquipmentOrders(s));
  if(s.profile){
    requireValid(s.profile.originAvatar===undefined||avatars.includes(s.profile.originAvatar));
    requireValid(s.profile.outfit===undefined||canWear(s,s.profile.outfit));
  }
  for (const [key,g] of Object.entries(s.grants)) {
    requireValid(object(g) && ['task','milestone','battle','focus','grove','grove-haul','encounter','destiny-haul'].includes(g.type) &&
      validDay(g.day) && int(g.xp,0,240) && int(g.stone,0,40) && int(g.spirit,0,g.type==='focus'?16:14));
    requireValid(g.hour===undefined||(int(g.hour,0,23)&&['task','milestone','focus'].includes(g.type)));
    requireValid(g.material===undefined||g.type==='grove'||g.type==='grove-haul');
    requireValid(g.find===undefined||g.type==='encounter'||g.type==='destiny-haul');
    requireValid(g.method===undefined||g.type==='focus'&&g.seconds!==undefined&&learnedMethod(s,g.method));
    if(g.type==='destiny-haul')requireValid(validDewHaul(s,key,g));
    if(g.type==='task'||g.type==='milestone'){
      const match=/^([A-Za-z0-9_-]+):(all|\d{4}-\d{2}-\d{2})$/.exec(key);
      const milestone=/^milestone:([A-Za-z0-9_-]+):([1-9][0-9]*)$/.exec(key);
      requireValid((g.type==='task'?match&&(match[2]==='all'||validDay(match[2])):milestone&&int(g.milestone,1,600000)&&Number(milestone[2])===g.milestone)&&
        Object.values(fields).includes(g.field)&&typeof g.small==='boolean'&&g.loot===undefined&&
        (g.attribute===undefined||typeof g.attribute==='boolean')&&
        (g.title===undefined||str(g.title,100))&&(g.group===undefined||str(g.group,40))&&
        (g.previousProgress===undefined||int(g.previousProgress,0,599999))&&
        (g.previousSteps===undefined||(Array.isArray(g.previousSteps)&&g.previousSteps.length<=30&&g.previousSteps.every(i=>int(i,0,29))))&&
        (g.goal===undefined?g.contribution===undefined:g.type==='task'&&safeId(g.goal)&&int(g.contribution,1,600000)&&
          !g.xp&&!g.stone&&!g.spirit&&g.attribute===false));
    }
    if(g.type==='focus')requireValid(/^focus:[A-Za-z0-9_-]+$/.test(key)&&g.loot===undefined&&validFocusGrant(g));
    if(g.type==='grove'){
      const enemy=key.startsWith('grove:')&&Object.hasOwn(groveEnemies,key.slice(6))?groveEnemies[key.slice(6)]:null;
      requireValid(enemy&&g.spirit===0&&g.loot===enemy.loot&&(g.material===undefined||g.material===groveHarvest[key.slice(6)]));
    }
    if(g.type==='grove-haul'){
      const match=/^grove-haul:(wolf|wraith):(\d{4}-\d{2}-\d{2})$/.exec(key);
      const first=match&&s.grants['grove:'+match[1]];
      requireValid(match&&match[2]===g.day&&g.material===groveHarvest[match[1]]&&!g.xp&&!g.stone&&!g.spirit&&
        g.loot===undefined&&first?.type==='grove'&&!(first.day===g.day&&first.material));
    }
    if (g.type==='battle') {
      const match=/^battle:([0-3])$/.exec(key);
      requireValid(match && enemies[Number(match[1])].loot===g.loot);
    }
  }
  requireValid(s.martial===undefined||(s.profile&&validMartial(s.martial)));
  requireValid(s.realm===undefined||(s.profile&&validRealm(s.realm)));
  validateJourney(s,requireValid);
  requireValid(validChronicle(s));
  requireValid(validPaths(s)&&(!s.martial?.sword||learnedPath(s,'sword')));
  requireValid(validDao(s)&&Object.keys(s.dao?.practice??{}).every(id=>knowsMartial(s,id)||id==='leaf'&&learnedPath(s,'sword')));
  requireValid(!s.equipmentOrders?.calmJade||s.realm?.id==='qi'&&foundationOf(s).insight);
  requireValid((s.destinyUses===undefined||s.profile&&int(s.destinyUses))&&
    Object.values(destinyStock(s).stock).every(count=>count>=0));
  for (const [slot,item] of Object.entries(s.equipped)) requireValid(inventory(s).includes(item) && items[item].slot===slot);
  validateFocus(s,requireValid);
  requireValid(validTuHanh(s)&&(s.tuHanh===undefined||s.profile));
  requireValid(validDongNgay(s)&&(s.dongNgay===undefined||s.profile));
  requireValid(s.groveBattle===undefined||(s.profile&&object(s.groveBattle)&&id(s.groveBattle.id)&&(s.groveBattle.kind===undefined||Object.hasOwn(groveEncounters,s.groveBattle.kind))&&
    (s.groveBattle.origin===undefined||s.groveBattle.origin==='sluice'&&s.groveBattle.kind==='elite'||
      s.groveBattle.origin==='trail'&&s.groveBattle.expedition===true&&s.groveBattle.kind===undefined)&&
    (s.groveBattle.practice===undefined||s.groveBattle.practice===true&&
      (s.groveBattle.kind===undefined||s.groveBattle.kind==='patrol')&&!s.groveBattle.origin)&&
    (s.groveBattle.practiceRecorded===undefined||s.groveBattle.practice===true&&s.groveBattle.practiceRecorded===true)&&
    (s.groveBattle.expedition===undefined?s.groveBattle.checkpoint===undefined&&s.groveBattle.outcome===undefined:
      s.groveBattle.expedition===true&&!s.groveBattle.practice&&int(s.groveBattle.checkpoint)&&
      (s.groveBattle.outcome===undefined||['defeat','victory'].includes(s.groveBattle.outcome)))));
  requireValid(s.groveProgress===undefined||(s.profile&&object(s.groveProgress)&&int(s.groveProgress.injury)&&
    int(s.groveProgress.remedies)&&Object.values(groveSupplies(s).available).every(count=>count>=0)));
  requireValid(s.battle===null || (object(s.battle) && int(s.battle.i,0,enemies.length-1) &&
    int(s.battle.hp,1) && int(s.battle.enemyHp,1,enemies[s.battle.i].hp) && int(s.battle.attack,1) &&
    int(s.battle.defense) && int(s.battle.turn) && str(s.battle.message,300)));
  requireValid(s.result===null || (object(s.result) && int(s.result.i,0,enemies.length-1) &&
    typeof s.result.win==='boolean' && str(s.result.message,300)));
  requireValid(Array.isArray(s.log) && s.log.length<=300 && s.log.every(l=>object(l) && date(l.at) && str(l.message,300)));
  requireValid(s.profile || (!s.tasks.length && !Object.keys(s.grants).length && !s.spent && !s.seconds && !s.timer && !s.battle && !s.result && !s.log.length && !s.groups.length && !s.rest.length && !Object.keys(s.diary).length));
  pinLegacyStage(s);
  return s;
}
export function read(storage) {
  const raw=storage.getItem(SAVE_KEY);
  return raw===null?fresh():decode(raw);
}
export function write(storage,state) {
  const raw=storage.getItem(SAVE_KEY);
  if(raw!==null && storage.getItem(LEGACY_BACKUP)===null){
    let v;
    try {v=JSON.parse(raw)?.version;} catch {}
    // The upgrade remains in memory until a save succeeds. Keep one legacy snapshot for rollback.
    if(v===1&&state.version===2){
      try{storage.setItem(LEGACY_BACKUP,raw);}
      catch(error){if(!isFull(error))throw error;}
    }
  }
  if(raw!==null&&state.groveBattle&&storage.getItem(PRE_GROVE_BACKUP)===null){
    let before;
    try {before=decode(raw);} catch {}
    if(before&&!before.groveBattle&&!Object.hasOwn(before.grants,'grove:wolf')&&!Object.hasOwn(before.grants,'grove:wraith')){
      try{storage.setItem(PRE_GROVE_BACKUP,raw);}
      catch(error){if(!isFull(error))throw error;}
    }
  }
  if(raw!==null&&hasPlanning(state)&&storage.getItem(PRE_PLANS_BACKUP)===null){
    let before;
    try{before=decode(raw);}catch{}
    if(before&&!hasPlanning(before)){
      try{storage.setItem(PRE_PLANS_BACKUP,raw);}
      catch(error){if(!isFull(error))throw error;}
    }
  }
  if(raw!==null&&state.chronicle&&storage.getItem(PRE_EXPLORATION_BACKUP)===null){
    let before;
    try{before=decode(raw);}catch{}
    if(before&&!before.chronicle){
      try{storage.setItem(PRE_EXPLORATION_BACKUP,raw);}
      catch(error){if(!isFull(error))throw error;}
    }
  }
  if(raw!==null&&state.groveBattle?.expedition&&storage.getItem(PRE_COMBAT_BACKUP)===null){
    let before;
    try{before=decode(raw);}catch{}
    if(before&&!before.groveBattle?.expedition&&!before.groveProgress){
      try{storage.setItem(PRE_COMBAT_BACKUP,raw);}
      catch(error){if(!isFull(error))throw error;}
    }
  }
  const newChronicle=Object.keys(state.chronicle?.events??{}).some(id=>encounters[id]?.release==='0.3.7');
  if(raw!==null&&newChronicle&&storage.getItem(PRE_DESTINY_BACKUP)===null){
    let before;
    try{before=decode(raw);}catch{}
    if(before&&!Object.keys(before.chronicle?.events??{}).some(id=>encounters[id]?.release==='0.3.7')){
      try{storage.setItem(PRE_DESTINY_BACKUP,raw);}
      catch(error){if(!isFull(error))throw error;}
    }
  }
  if(raw!==null&&state.equipmentOrders&&storage.getItem(PRE_EQUIPMENT_BACKUP)===null){
    let before;
    try{before=decode(raw);}catch{}
    if(before?.profile&&!before.equipmentOrders){
      try{storage.setItem(PRE_EQUIPMENT_BACKUP,raw);}
      catch(error){if(!isFull(error))throw error;}
    }
  }
  if(raw!==null&&(state.dao||state.realm?.stage!==undefined)&&storage.getItem(PRE_DAO_BACKUP)===null){
    let before;
    try{before=JSON.parse(raw);decode(raw);}catch{before=null;}
    if(before?.profile&&!before.dao&&before.realm?.stage===undefined){
      try{storage.setItem(PRE_DAO_BACKUP,raw);}
      catch(error){if(!isFull(error))throw error;}
    }
  }
  if(raw!==null&&state.paths&&storage.getItem(PRE_PATHS_BACKUP)===null){
    let before;
    try{before=decode(raw);}catch{before=null;}
    if(before?.profile&&!before.paths){
      try{storage.setItem(PRE_PATHS_BACKUP,raw);}
      catch(error){if(!isFull(error))throw error;}
    }
  }
  const trouble=keepMorning(storage,raw);
  const text=JSON.stringify(state);
  let given=false;
  try{storage.setItem(SAVE_KEY,text);}
  catch(error){
    // Bản lưu đang dùng quan trọng hơn bản dự phòng: hết chỗ thì nhường chỗ rồi ghi lại.
    const spare=storage.getItem(DAY_BACKUP);
    if(!isFull(error)||spare===null)throw error;
    storage.removeItem(DAY_BACKUP);
    try{storage.setItem(SAVE_KEY,text);}
    catch(second){
      // Nhường chỗ rồi vẫn không đủ: bản lưu cũ còn nguyên, trả bản dự phòng về chỗ cũ.
      try{storage.setItem(DAY_BACKUP,spare);}catch{}
      throw second;
    }
    given=true;
  }
  noteBackup(storage,given?'full':trouble);
}
// Trước lần ghi đầu tiên của mỗi ngày, giữ nguyên bản lưu cuối cùng của hôm trước.
// Giữ không được thì việc đang ghi vẫn phải ghi được; lý do được trả về để nói cho người chơi, không nuốt đi.
function keepMorning(storage,raw,day=today()){
  if(raw===null||storage.getItem(DAY_BACKUP)?.startsWith(day))return '';
  // Trong ngày đã một lần không đủ chỗ thì không thử lại ở mỗi lần ghi; "Thử giữ lại" mới thử.
  const known=noteOf(storage)??memory.get(storage);
  if(known?.day===day)return known.reason;
  return saveMorning(storage,raw,day);
}
function saveMorning(storage,raw,day){
  try{
    storage.setItem(DAY_BACKUP,day+raw);
    return storage.getItem(DAY_BACKUP)===day+raw?'':'blocked';
  }catch(error){return isFull(error)?'full':'blocked';}
}
function noteOf(storage){
  const [day,reason,seen]=storage.getItem(BACKUP_NOTE)?.split('|')??[];
  return validDay(day)&&['full','blocked'].includes(reason)?{day,reason,seen:seen==='seen'}:null;
}
// Ghi chú nhỏ để tab khác và lần mở sau cùng biết. Không ghi nổi thì tab này vẫn giữ trong bộ nhớ.
const memory=new WeakMap();
function noteBackup(storage,reason,seen){
  const old=backupTrouble(storage),day=today();
  if(!reason){
    memory.delete(storage);
    try{if(storage.getItem(BACKUP_NOTE)!==null)storage.removeItem(BACKUP_NOTE);}catch{}
    return;
  }
  const note={day,reason,seen:seen??(old?.day===day&&old.seen)};
  memory.set(storage,note);
  const text=day+'|'+reason+(note.seen?'|seen':'');
  try{if(storage.getItem(BACKUP_NOTE)!==text)storage.setItem(BACKUP_NOTE,text);}catch{}
}
export const backupDay=storage=>storage.getItem(DAY_BACKUP)?.slice(0,10)??'';
// Trục trặc còn hiệu lực: chừng nào chưa giữ lại được một bản mới hơn thì vẫn còn.
export function backupTrouble(storage){
  const note=noteOf(storage)??memory.get(storage)??null;
  return note&&backupDay(storage)<note.day?note:null;
}
export function seenBackupTrouble(storage){
  const note=backupTrouble(storage);
  if(note)noteBackup(storage,note.reason,true);
}
// Người chơi đã dọn chỗ: giữ một bản của lúc này.
export function retryBackup(storage){
  const raw=storage.getItem(SAVE_KEY);
  if(raw===null)return true;
  const reason=saveMorning(storage,raw,today());
  noteBackup(storage,reason);
  return !reason;
}
export const morning=storage=>storage.getItem(DAY_BACKUP)?.slice(10)??null;
export function restore(storage,raw) {
  const state=decode(raw);
  const old=storage.getItem(SAVE_KEY);
  if (old!==null) storage.setItem(PREVIOUS,old);
  write(storage,state);
  return state;
}
export const previous=storage=>storage.getItem(PREVIOUS);
