import {validGiapCotLuc} from './giap-cot-luc.js';
import {validTuBietSuc} from './tu-biet-suc.js';
import {validDiemXoay} from './diem-xoay.js';
import {validBoard} from './ban-hom-nay.js';
import {validQmReview,withoutQmReview} from './quan-menh-review.js';
import {validPlan} from './chap-menh-plan.js';
import {validProspect,rotateProspect} from './prospective-wayboard.js';
import {validHallMemory} from './public-hall-memory.js';
import {validWayboard} from './public-wayboard-state.js';
import {validVdForge} from './vd-forge-native.js';
import {validCultureOrigin} from './van-dao-origin.js';
import {validStone,rotateStone} from './van-dao-stone.js';
import {validLedger,rotateLedgerSource} from './van-dao-ledger.js';
import {validNativeFollow} from './van-dao-follow.js';
import {validVdWater} from './van-dao-water.js';
import {validFlow} from './van-dao-flow.js';
import {validStall} from './van-dao-world.js';
import {validCue} from './van-dao-cue.js';
import {validThienCo,revokeImportedThienCo} from './thien-co.js';
import {validWorld} from './thien-co-world.js';
import {validCultivation} from './tu-than-cultivation.js';
import {validEcho} from './tu-than-echo.js';
import {learnedPath,validPaths} from './cultivation-paths.js';
import {validChronicle} from './exploration.js';
import {foundationOf,pinLegacyStage,validRealm} from './realms.js';
import {knowsMartial,validMartial} from './martial.js';
import {learnedMethod,validDao} from './dao-state.js';
import {recoverFocusOrigin,validFocusGrant,validFocusOrigin,validateFocus} from './focus-save.js';
import {canWear} from './identity.js';
import {avatars,encounters,enemies,fields,groveEncounters,groveEnemies,groveHarvest,items} from './content.js';
import {groveSupplies} from './grove-ledger.js';
import {destinyStock,validDewHaul} from './destiny-stock.js';
import {validEquipmentOrders} from './equipment-stock.js';
import {fresh} from './engine.js';
import {inventory} from './character.js';
import {safeId,validDay} from './tasks.js';
import {upgradeJourney,validateJourney} from './journey-save.js';
import {validTuHanh} from './tu-hanh.js';
export const SAVE_KEY='thien-menh.s3-prospect-v1.save';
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
    requireValid(g.aggregate===undefined||g.type==='task');
    requireValid(g.stepCredit===undefined||g.type==='task'&&g.stepCredit===true&&!g.aggregate&&!g.goal);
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
        (g.aggregate===undefined||g.aggregate===true&&g.type==='task'&&!g.xp&&!g.stone&&!g.spirit&&g.attribute===false&&!g.goal)&&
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
  requireValid(validDiemXoay(s)&&validBoard(s)&&validPlan(s)&&(s.chapMenh===undefined||Boolean(s.profile)));
  requireValid(validQmReview(s));
  if(!validTuBietSuc(s))delete s.tuBietSuc;
  if(!validGiapCotLuc(s))delete s.giapCotLuc;
  requireValid(validChronicle(s));
  // Optional research record cannot invalidate a recoverable unrelated save.
  // Keep strict validation for writes; recovery only omits this one field.
  if(!validWayboard(s))delete s.vdWayboard;
  if(!validHallMemory(s))delete s.vdHallMemory;
  if(!validProspect(s)){delete s.vdProspectiveBoard;delete s.vdProspectiveDeposit;}
  requireValid(validPaths(s)&&(!s.martial?.sword||learnedPath(s,'sword')));
  requireValid(validDao(s)&&Object.keys(s.dao?.practice??{}).every(id=>knowsMartial(s,id)||id==='leaf'&&learnedPath(s,'sword')));
  requireValid(!s.equipmentOrders?.calmJade||s.realm?.id==='qi'&&foundationOf(s).insight);
  requireValid((s.destinyUses===undefined||s.profile&&int(s.destinyUses))&&
    Object.values(destinyStock(s).stock).every(count=>count>=0));
  for (const [slot,item] of Object.entries(s.equipped)) requireValid(inventory(s).includes(item) && items[item].slot===slot);
  recoverFocusOrigin(s);
  validateFocus(s,requireValid);
  requireValid(validTuHanh(s)&&(s.tuHanh===undefined||s.profile));
  requireValid(validEcho(s)&&validCultivation(s));
  requireValid(validThienCo(s)&&validNativeFollow(s)&&validWorld(s)&&validStall(s)&&validVdWater(s)&&validCultureOrigin(s)&&validVdForge(s)&&validStone(s)&&validLedger(s)&&validFlow(s)&&s.tasks.every(validCue)&&(s.restoreEpoch===undefined||typeof s.restoreEpoch==='string'&&/^[a-f0-9]{32}$/.test(s.restoreEpoch)));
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
const snapshotKeys=[PREVIOUS,LEGACY_BACKUP,PRE_GROVE_BACKUP,PRE_PLANS_BACKUP,PRE_EXPLORATION_BACKUP,
  PRE_COMBAT_BACKUP,PRE_DESTINY_BACKUP,PRE_EQUIPMENT_BACKUP,PRE_DAO_BACKUP,PRE_PATHS_BACKUP];
// Auto-rollback copies must NOT retain TC plans, consent, or the optional
// transfer flag. Keep the underlying game puzzle and non-TC bytes intact
// where no change is necessary. Never reinterpret or rewrite legacy schemas.
function withoutTC(raw) {
  if(!raw)return raw;
  let saved;
  try{saved=JSON.parse(raw);}catch{return raw;} // preserve damaged recovery bytes
  if(!object(saved)||!Object.hasOwn(saved,'tc')&&!Object.hasOwn(saved,'tcEpoch')&&!Object.hasOwn(saved,'vdFollow')&&!saved.thienCoWorld?.sent&&
    !Object.hasOwn(saved,'qmReview')&&!Object.hasOwn(saved,'qmReviewEpoch')&&!Object.hasOwn(saved,'tuBietSuc')&&!Object.hasOwn(saved,'giapCotLuc'))return raw;
  saved=withoutQmReview(saved);
  delete saved.tuBietSuc;
  delete saved.giapCotLuc;
  delete saved.tc;
  delete saved.tcEpoch;
  delete saved.vdFollow;
  if(object(saved.thienCoWorld))saved.thienCoWorld.sent='';
  return JSON.stringify(saved);
}
function sanitizeQmRaw(raw){
  try{
    const before=JSON.parse(raw);
    const after=withoutQmReview(before);
    return before===after?raw:JSON.stringify(after);
  }catch{return raw;}
}
function cleanSnapshots(storage,onlyQm=false){
  for(const key of snapshotKeys){
    const before=storage.getItem(key);
    const after=onlyQm?sanitizeQmRaw(before):withoutTC(before);
    if(before===after)continue;
    // Validate before touching an older rollback copy. A failure must not
    // be reported to the player as successful erasure.
    decode(after);
    storage.setItem(key,after);
  }
}
export function write(storage,state,{forget=false,forgetFollow=false}={}) {
  requireValid(validWayboard(state)&&validHallMemory(state)&&validProspect(state)&&validFocusOrigin(state)&&validTuBietSuc(state)&&validGiapCotLuc(state));
  const serialized=JSON.stringify(state);
  decode(serialized); // Reject invalid candidate before overwriting any save.
  const raw=storage.getItem(SAVE_KEY);
  // All in-game saves are JSON.stringify output. Explicit forget also
  // sweeps if the active consent profile has already been removed.
  if(forget||forgetFollow||(!state.tc&&raw?.includes('"tc":'))||(!state.tuBietSuc&&raw?.includes('"tuBietSuc":'))||(!state.giapCotLuc&&raw?.includes('"giapCotLuc":')))cleanSnapshots(storage);
  else if(!state.qmReview&&raw?.includes('"qmReview":'))cleanSnapshots(storage,true);
  if(raw!==null && storage.getItem(LEGACY_BACKUP)===null){
    let v;
    try {v=JSON.parse(raw)?.version;} catch {}
    // The upgrade remains in memory until a save succeeds. Keep one legacy snapshot for rollback.
    if(v===1&&state.version===2){
      try{storage.setItem(LEGACY_BACKUP,withoutTC(raw));}
      catch(error){if(error.name!=='QuotaExceededError')throw error;}
    }
  }
  if(raw!==null&&state.groveBattle&&storage.getItem(PRE_GROVE_BACKUP)===null){
    let before;
    try {before=decode(raw);} catch {}
    if(before&&!before.groveBattle&&!Object.hasOwn(before.grants,'grove:wolf')&&!Object.hasOwn(before.grants,'grove:wraith')){
      try{storage.setItem(PRE_GROVE_BACKUP,withoutTC(raw));}
      catch(error){if(error.name!=='QuotaExceededError')throw error;}
    }
  }
  if(raw!==null&&hasPlanning(state)&&storage.getItem(PRE_PLANS_BACKUP)===null){
    let before;
    try{before=decode(raw);}catch{}
    if(before&&!hasPlanning(before)){
      try{storage.setItem(PRE_PLANS_BACKUP,withoutTC(raw));}
      catch(error){if(error.name!=='QuotaExceededError')throw error;}
    }
  }
  if(raw!==null&&state.chronicle&&storage.getItem(PRE_EXPLORATION_BACKUP)===null){
    let before;
    try{before=decode(raw);}catch{}
    if(before&&!before.chronicle){
      try{storage.setItem(PRE_EXPLORATION_BACKUP,withoutTC(raw));}
      catch(error){if(error.name!=='QuotaExceededError')throw error;}
    }
  }
  if(raw!==null&&state.groveBattle?.expedition&&storage.getItem(PRE_COMBAT_BACKUP)===null){
    let before;
    try{before=decode(raw);}catch{}
    if(before&&!before.groveBattle?.expedition&&!before.groveProgress){
      try{storage.setItem(PRE_COMBAT_BACKUP,withoutTC(raw));}
      catch(error){if(error.name!=='QuotaExceededError')throw error;}
    }
  }
  const newChronicle=Object.keys(state.chronicle?.events??{}).some(id=>encounters[id]?.release==='0.3.7');
  if(raw!==null&&newChronicle&&storage.getItem(PRE_DESTINY_BACKUP)===null){
    let before;
    try{before=decode(raw);}catch{}
    if(before&&!Object.keys(before.chronicle?.events??{}).some(id=>encounters[id]?.release==='0.3.7')){
      try{storage.setItem(PRE_DESTINY_BACKUP,withoutTC(raw));}
      catch(error){if(error.name!=='QuotaExceededError')throw error;}
    }
  }
  if(raw!==null&&state.equipmentOrders&&storage.getItem(PRE_EQUIPMENT_BACKUP)===null){
    let before;
    try{before=decode(raw);}catch{}
    if(before?.profile&&!before.equipmentOrders){
      try{storage.setItem(PRE_EQUIPMENT_BACKUP,withoutTC(raw));}
      catch(error){if(error.name!=='QuotaExceededError')throw error;}
    }
  }
  if(raw!==null&&(state.dao||state.realm?.stage!==undefined)&&storage.getItem(PRE_DAO_BACKUP)===null){
    let before;
    try{before=JSON.parse(raw);decode(raw);}catch{before=null;}
    if(before?.profile&&!before.dao&&before.realm?.stage===undefined){
      try{storage.setItem(PRE_DAO_BACKUP,withoutTC(raw));}
      catch(error){if(error.name!=='QuotaExceededError')throw error;}
    }
  }
  if(raw!==null&&state.paths&&storage.getItem(PRE_PATHS_BACKUP)===null){
    let before;
    try{before=decode(raw);}catch{before=null;}
    if(before?.profile&&!before.paths){
      try{storage.setItem(PRE_PATHS_BACKUP,withoutTC(raw));}
      catch(error){if(error.name!=='QuotaExceededError')throw error;}
    }
  }
  storage.setItem(SAVE_KEY,serialized);
}
export function restore(storage,raw) {
  // Strip embedded authorization before decoding. Even forged/invalid
  // optional fields cannot prevent recovery of ordinary valid native tasks.
  const state=decode(sanitizeGclRaw(sanitizeTbsRaw(sanitizeQmRaw(raw))));
  delete state.vdFollow; // Import a world, not permission for notices.
  if(state.diemXoay){delete state.diemXoay.reminder;delete state.diemXoay.dismiss;delete state.diemXoay.retired;}
  const old=storage.getItem(SAVE_KEY);
  state.restoreEpoch=crypto.randomUUID().replaceAll('-','');
  rotateProspect(state);
  if(state.vdHallMemory)state.vdHallMemory.epoch=state.restoreEpoch;
  if(state.vdStall)state.vdStall.session=crypto.randomUUID().replaceAll('-','');
  if(state.vdStone){const oldStone=state.vdStone.session;rotateStone(state);rotateLedgerSource(state,oldStone,state.vdStone.session);}
  // File import restores the exercise, NOT consent from another context.
  let before;
  try{before=JSON.parse(old);}catch{}
  revokeImportedThienCo(state,undefined,Boolean(before?.tc||before?.tcEpoch));
  if(state.thienCoWorld){
    state.thienCoWorld.sent='';
    state.thienCoWorld.session=crypto.randomUUID().replaceAll('-','');
  }
  decode(JSON.stringify(state));
  cleanSnapshots(storage);
  const previousRaw=storage.getItem(PREVIOUS);
  // A corrupt active file cannot be safely sanitized. Preserve existing
  // rollback bytes instead; manual raw download is offered in recovery.
  const keepOld=object(before);
  if (keepOld)storage.setItem(PREVIOUS,withoutTC(old));
  try{write(storage,state);}
  catch(error){
    if(keepOld){
      if(previousRaw===null)storage.removeItem?.(PREVIOUS);
      else storage.setItem(PREVIOUS,previousRaw);
    }
    throw error;
  }
  return state;
}
function sanitizeTbsRaw(raw){
  if(!raw)return raw;
  try{const x=JSON.parse(raw);if(!object(x)||!Object.hasOwn(x,'tuBietSuc'))return raw;delete x.tuBietSuc;return JSON.stringify(x);}catch{return raw;}
}
function sanitizeGclRaw(raw){
  try{const parsed=JSON.parse(raw);if(object(parsed)&&Object.hasOwn(parsed,'giapCotLuc')){delete parsed.giapCotLuc;return JSON.stringify(parsed);}}catch{}
  return raw;
}
export const previous=storage=>sanitizeGclRaw(sanitizeTbsRaw(sanitizeQmRaw(storage.getItem(PREVIOUS))));
