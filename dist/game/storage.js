import {canWear} from './identity.js';
import {avatars,enemies,fields,items} from './content.js';
import {fresh} from './engine.js';
import {inventory} from './character.js';
import {safeId,validDay} from './tasks.js';
import {upgradeJourney,validateJourney} from './journey-save.js';
export const SAVE_KEY='thien-menh.save';
const PREVIOUS=SAVE_KEY+'.previous';
export const LEGACY_BACKUP=SAVE_KEY+'.v1';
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
  requireValid(object(s.grants) && object(s.equipped) && int(s.spent) && int(s.seconds) && typeof s.muted==='boolean');
  if(s.profile){
    requireValid(s.profile.originAvatar===undefined||avatars.includes(s.profile.originAvatar));
    requireValid(s.profile.outfit===undefined||canWear(s,s.profile.outfit));
  }
  for (const [key,g] of Object.entries(s.grants)) {
    requireValid(object(g) && ['task','milestone','battle','focus'].includes(g.type) &&
      validDay(g.day) && int(g.xp,0,240) && int(g.stone,0,40) && int(g.spirit,0,14));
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
    if(g.type==='focus')requireValid(/^focus:[A-Za-z0-9_-]+$/.test(key)&&g.loot===undefined&&(g.minutes===undefined||int(g.minutes,1,120)));
    if (g.type==='battle') {
      const match=/^battle:([0-3])$/.exec(key);
      requireValid(match && enemies[Number(match[1])].loot===g.loot);
    }
  }
  validateJourney(s,requireValid);
  for (const [slot,item] of Object.entries(s.equipped)) requireValid(inventory(s).includes(item) && items[item].slot===slot);
  requireValid(s.timer===null || (object(s.timer) && id(s.timer.id) && ['focus','rest'].includes(s.timer.phase) &&
    int(s.timer.end,1,8640000000000000) && int(s.timer.duration,1,s.timer.phase==='focus'?120:30)));
  requireValid(s.battle===null || (object(s.battle) && int(s.battle.i,0,enemies.length-1) &&
    int(s.battle.hp,1) && int(s.battle.enemyHp,1,enemies[s.battle.i].hp) && int(s.battle.attack,1) &&
    int(s.battle.defense) && int(s.battle.turn) && str(s.battle.message,300)));
  requireValid(s.result===null || (object(s.result) && int(s.result.i,0,enemies.length-1) &&
    typeof s.result.win==='boolean' && str(s.result.message,300)));
  requireValid(Array.isArray(s.log) && s.log.length<=300 && s.log.every(l=>object(l) && date(l.at) && str(l.message,300)));
  requireValid(s.profile || (!s.tasks.length && !Object.keys(s.grants).length && !s.spent && !s.seconds && !s.timer && !s.battle && !s.result && !s.log.length && !s.groups.length && !s.rest.length && !Object.keys(s.diary).length));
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
    if(v===1&&state.version===2)storage.setItem(LEGACY_BACKUP,raw);
  }
  storage.setItem(SAVE_KEY,JSON.stringify(state));
}
export function restore(storage,raw) {
  const state=decode(raw);
  const old=storage.getItem(SAVE_KEY);
  if (old!==null) storage.setItem(PREVIOUS,old);
  write(storage,state);
  return state;
}
export const previous=storage=>storage.getItem(PREVIOUS);
