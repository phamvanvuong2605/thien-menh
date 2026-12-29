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
export const isSaveKey=key=>key===SAVE_KEY||key.startsWith(SAVE_KEY+'.')||key===DAY_BACKUP||key===BACKUP_NOTE;
const PREVIOUS=SAVE_KEY+'.previous';
// Chỗ cho những tiến trình tách riêng. Ô đầu là bản ngay trước lần nhập gần nhất.
const SPARES=[PREVIOUS,PREVIOUS+'.2',PREVIOUS+'.3',PREVIOUS+'.4'];
// Phả hệ: {dấu vân của một bản: [dấu vân các bản đang giữ mà nó đi tiếp từ đó]}.
const LINEAGE=SAVE_KEY+'.nguon';
// Dấu vân của bản vừa nhập, để biết người chơi đã làm gì trên đó chưa.
const IMPORTED=SAVE_KEY+'.nhap';
// Bản lưu không đọc được để riêng một chỗ cho việc cứu thủ công, không bao giờ nằm vào chỗ của bản đọc được.
export const DAMAGED=SAVE_KEY+'.hong';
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
// Nhớ mỗi trạng thái đã đọc ra từ đúng chuỗi nào, để lần ghi sau biết nó có còn là bản chính hay không.
const origins=new WeakMap();
export function read(storage) {
  const raw=storage.getItem(SAVE_KEY),state=raw===null?fresh():decode(raw);
  origins.set(state,raw);
  return state;
}
// trial: nội dung vừa nhập, chưa chắc thay được cho bản nào.
// from: trạng thái do read trả về mà "state" sinh ra từ đó. Bản chính đã khác đi thì từ chối trước khi chạm vào bất cứ gì.
export function write(storage,state,{trial=false,from}={}) {
  const raw=storage.getItem(SAVE_KEY);
  if(from!==undefined&&(!origins.has(from)||origins.get(from)!==raw))
    throw Error('Tiến trình vừa được cập nhật ở một cửa sổ khác. Chưa có gì thay đổi, hãy thử lại.');
  // Không thao tác nào của trò chơi đưa người đang có nhân vật về trạng thái trống.
  if(!state.profile&&usable(raw))throw Error('Trạng thái chưa có nhân vật không thể thay tiến trình đang dùng. Chưa có gì thay đổi.');
  // Bản giữ trước khi nâng cấp cấu trúc: có chỗ thì giữ, không được giành chỗ của chính lần lưu này.
  // Lúc khôi phục chỉ giữ bản cấu trúc 1, vì bản đang dùng đã được cất nguyên vẹn.
  const made=[],upgrade=key=>raw!==null&&(!trial||key===LEGACY_BACKUP)&&storage.getItem(key)===null;
  const snap=key=>{
    try{storage.setItem(key,raw);made.push(key);}
    catch(error){if(!isFull(error))throw error;}
  };
  if(upgrade(LEGACY_BACKUP)){
    let v;
    try {v=JSON.parse(raw)?.version;} catch {}
    // The upgrade remains in memory until a save succeeds. Keep one legacy snapshot for rollback.
    if(v===1&&state.version===2)snap(LEGACY_BACKUP);
  }
  if(state.groveBattle&&upgrade(PRE_GROVE_BACKUP)){
    let before;
    try {before=decode(raw);} catch {}
    if(before?.profile&&!before.groveBattle&&!Object.hasOwn(before.grants,'grove:wolf')&&!Object.hasOwn(before.grants,'grove:wraith'))snap(PRE_GROVE_BACKUP);
  }
  if(hasPlanning(state)&&upgrade(PRE_PLANS_BACKUP)){
    let before;
    try{before=decode(raw);}catch{}
    if(before?.profile&&!hasPlanning(before))snap(PRE_PLANS_BACKUP);
  }
  if(state.chronicle&&upgrade(PRE_EXPLORATION_BACKUP)){
    let before;
    try{before=decode(raw);}catch{}
    if(before?.profile&&!before.chronicle)snap(PRE_EXPLORATION_BACKUP);
  }
  if(state.groveBattle?.expedition&&upgrade(PRE_COMBAT_BACKUP)){
    let before;
    try{before=decode(raw);}catch{}
    if(before?.profile&&!before.groveBattle?.expedition&&!before.groveProgress)snap(PRE_COMBAT_BACKUP);
  }
  const newChronicle=Object.keys(state.chronicle?.events??{}).some(id=>encounters[id]?.release==='0.3.7');
  if(newChronicle&&upgrade(PRE_DESTINY_BACKUP)){
    let before;
    try{before=decode(raw);}catch{}
    if(before?.profile&&!Object.keys(before.chronicle?.events??{}).some(id=>encounters[id]?.release==='0.3.7'))snap(PRE_DESTINY_BACKUP);
  }
  if(state.equipmentOrders&&upgrade(PRE_EQUIPMENT_BACKUP)){
    let before;
    try{before=decode(raw);}catch{}
    if(before?.profile&&!before.equipmentOrders)snap(PRE_EQUIPMENT_BACKUP);
  }
  if((state.dao||state.realm?.stage!==undefined)&&upgrade(PRE_DAO_BACKUP)){
    let before;
    try{before=JSON.parse(raw);decode(raw);}catch{before=null;}
    if(before?.profile&&!before.dao&&before.realm?.stage===undefined)snap(PRE_DAO_BACKUP);
  }
  if(state.paths&&upgrade(PRE_PATHS_BACKUP)){
    let before;
    try{before=decode(raw);}catch{before=null;}
    if(before?.profile&&!before.paths)snap(PRE_PATHS_BACKUP);
  }
  const text=JSON.stringify(state);
  // Đã có thao tác trên bản vừa nhập thì từ đây nó là tiến trình thật. Gỡ nhãn trước khi ghi,
  // để quay về đúng từng chữ cũ cũng không thành tệp thử trở lại.
  if(!trial&&raw!==text&&storage.getItem(IMPORTED)!==null)storage.removeItem(IMPORTED);
  const trouble=keepMorning(storage,raw,trial);
  let given=false;
  try{
    try{put(storage,SAVE_KEY,text,trial?null:raw);}
    catch(error){
      if(!isFull(error)||!made.length)throw error;
      for(const key of made)storage.removeItem(key);
      put(storage,SAVE_KEY,text,trial?null:raw);
    }
  }catch(error){
    // Bản lưu đang dùng quan trọng hơn bản dự phòng: hết chỗ thì nhường chỗ rồi ghi lại.
    const spare=storage.getItem(DAY_BACKUP);
    if(!isFull(error)||spare===null||!expendable(storage,DAY_BACKUP,trial?null:raw,SAVE_KEY))throw error;
    storage.removeItem(DAY_BACKUP);
    try{storage.setItem(SAVE_KEY,text);}
    catch(second){
      // Nhường chỗ rồi vẫn không đủ: bản lưu cũ còn nguyên, trả bản dự phòng về chỗ cũ.
      try{storage.setItem(DAY_BACKUP,spare);}catch{}
      throw second;
    }
    given=true;
  }
  if(storage.getItem(SAVE_KEY)!==text)throw Error('Trình duyệt không giữ được thay đổi vừa rồi. Hãy tải dữ liệu ra tệp trong Cài đặt rồi thử lại.');
  noteBackup(storage,given?'full':trouble);
  if(!trial)descend(storage,raw,text);
}
// Trước lần ghi đầu tiên của mỗi ngày, giữ nguyên bản lưu cuối cùng của hôm trước.
// Giữ không được thì việc đang ghi vẫn phải ghi được; lý do được trả về để nói cho người chơi, không nuốt đi.
function keepMorning(storage,raw,trial,day=today()){
  // Bản chính mất, hỏng hoặc chưa có nhân vật thì không có gì đáng giữ: bản dự phòng đứng yên.
  if(!usable(raw))return noteOf(storage)?.reason??'';
  if(storage.getItem(DAY_BACKUP)?.startsWith(day))return '';
  // Trong ngày đã một lần không đủ chỗ thì không thử lại ở mỗi lần ghi; "Thử giữ lại" mới thử.
  const known=noteOf(storage)??memory.get(storage);
  if(known?.day===day)return known.reason;
  return saveMorning(storage,raw,day,trial);
}
// "replacing": bản chính sắp bị thay bằng một tiến trình khác, nên không được dựa vào nó để bỏ qua một ô chưa trả lại được.
function saveMorning(storage,raw,day,replacing=false){
  try{
    if(!expendable(storage,DAY_BACKUP,raw)){
      // Bản chính đã nằm ở ô khác thì để yên bản dự phòng của hành trình kia.
      if(SPARES.some(key=>storage.getItem(key)===raw))return '';
      if(!shelve(storage,morning(storage)))return 'full';
    }
    put(storage,DAY_BACKUP,day+raw,raw);
    return storage.getItem(DAY_BACKUP)===day+raw?'':'blocked';
  }catch(error){
    if(replacing&&error.owed)throw error;
    return isFull(error)?'full':'blocked';
  }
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
  if(!usable(raw))return false;
  const reason=saveMorning(storage,raw,today());
  noteBackup(storage,reason);
  return !reason;
}
export const morning=storage=>storage.getItem(DAY_BACKUP)?.slice(10)??null;
// "Đọc được" là đúng cấu trúc; "dùng được" là có nhân vật. Chỉ bản dùng được mới đáng giữ và mới được thế chỗ bản khác.
const readable=raw=>{try{return raw===null?null:decode(raw);}catch{return null;}};
export const usable=raw=>!!readable(raw)?.profile;
// Dấu vân 53 bit kèm độ dài: đủ để nhận ra đúng một nội dung, không dùng để chống giả mạo.
export function mark(text){
  let a=0xdeadbeef,b=0x41c6ce57;
  for(let i=0;i<text.length;i++){const c=text.charCodeAt(i);a=Math.imul(a^c,2654435761);b=Math.imul(b^c,1597334677);}
  a=Math.imul(a^a>>>16,2246822507)^Math.imul(b^b>>>13,3266489909);
  b=Math.imul(b^b>>>16,2246822507)^Math.imul(a^a>>>13,3266489909);
  return text.length.toString(36)+'.'+(4294967296*(2097151&b)+(a>>>0)).toString(36);
}
const bare=(storage,key)=>key===DAY_BACKUP?morning(storage):storage.getItem(key);
function lineage(storage){
  try{const tree=JSON.parse(storage.getItem(LINEAGE));return object(tree)?tree:{};}catch{return {};}
}
// Nguồn gốc được ghi lúc bản mới thật sự sinh ra từ bản cũ, không đoán từ tên, nhật ký hay nội dung.
// Mỗi dòng nói về đúng một nội dung nên không bao giờ cũ: ghi hỏng hay bị mã cũ bỏ qua thì chỉ thiếu dòng, và thiếu thì xem là tách riêng.
function descend(storage,raw,text){
  if(!usable(raw)||raw===text)return;
  const tree=lineage(storage),held=[DAY_BACKUP,...SPARES].map(key=>bare(storage,key)).filter(x=>x!==null).map(mark),from=mark(raw),to=mark(text);
  const next={[to]:[...new Set([from,...(Array.isArray(tree[from])?tree[from]:[])])].filter(m=>held.includes(m))};
  for(const m of held)if(m!==to&&Array.isArray(tree[m]))next[m]=tree[m].filter(x=>held.includes(x));
  const line=JSON.stringify(next);
  try{if(storage.getItem(LINEAGE)!==line)storage.setItem(LINEAGE,line);}catch{}
}
// Bản sau còn đủ mọi thứ của bản trước: cùng nội dung, hoặc đã đi tiếp từ chính nó.
const holds=(tree,newer,older)=>newer===older||Array.isArray(tree[mark(newer)])&&tree[mark(newer)].includes(mark(older));
// Luật duy nhất cho mọi lần thế chỗ: một ô chỉ được nhường khi nó không có nhân vật, hoặc khi một ô khác giữ bản đi tiếp từ nó.
// Tệp vừa nhập mà chưa dùng tới không được tính là chỗ giữ, vì nó có thể bị thay ngay ở lần nhập sau.
function expendable(storage,key,incoming=null,gone=null){
  const raw=bare(storage,key);
  if(!usable(raw))return true;
  const others=[SAVE_KEY,DAY_BACKUP,...SPARES].filter(k=>k!==key&&k!==gone&&!(k===SAVE_KEY&&untouched(storage))).map(k=>bare(storage,k));
  const tree=lineage(storage);
  return [incoming,...others].some(other=>other!==null&&holds(tree,other,raw));
}
// Hết chỗ thì các ô nhường được sẽ nhường, ô cuối trước. Bản duy nhất của một tiến trình chỉ người chơi mới bỏ được.
// "source" là bản mà nội dung đang ghi chứa đủ.
function put(storage,key,text,source=null){
  const given=[];
  for(;;)try{return storage.setItem(key,text);}
  catch(error){
    const spare=isFull(error)?SPARES.findLast(k=>k!==key&&storage.getItem(k)!==null&&expendable(storage,k,source,key)):null;
    if(!spare){
      // Nhường rồi vẫn không đủ thì trả lại, không để mất công.
      // Trả không nổi thì nơi giữ duy nhất còn lại là chỗ đã khiến ô kia được nhường: phải nói cho người gọi biết.
      let owed=false;
      for(const [k,v] of given)try{storage.setItem(k,v);}catch{owed=true;}
      throw owed?Object.assign(Error('Bộ nhớ không nhận lại bản vừa nhường chỗ.',{cause:error}),{name:error.name,code:error.code,owed}):error;
    }
    given.push([spare,storage.getItem(spare)]);
    storage.removeItem(spare);
  }
}
const roomFor=(storage,except)=>SPARES.find(key=>key!==except&&!usable(storage.getItem(key)))??SPARES.findLast(key=>key!==except&&expendable(storage,key));
// Cất một tiến trình tách riêng. Không ô nào nhường được thì báo lại để nó đứng yên.
function shelve(storage,raw){
  const tree=lineage(storage);
  if(SPARES.some(key=>storage.getItem(key)!==null&&holds(tree,storage.getItem(key),raw)))return true;
  const key=roomFor(storage);
  if(!key)return false;
  put(storage,key,raw,raw);
  return true;
}
// Tiến trình do bản trò chơi cũ ghi thêm ở nơi khác: đã có trong bản chính thì thôi, chưa thì cất vào một ô. Không còn ô nào thì trả về sai.
export function keepAside(storage,raw){
  const main=storage.getItem(SAVE_KEY);
  if(!usable(raw)||main!==null&&(main===raw||holds(lineage(storage),main,raw)))return true;
  // Đồng hồ ở cửa sổ cũ chạy thêm vài giây không được chiếm thêm một ô.
  const same=SPARES.find(key=>storage.getItem(key)!==null&&ticked(raw,storage.getItem(key)));
  if(same){put(storage,same,raw,raw);return true;}
  return shelve(storage,raw);
}
// Hai nội dung chỉ khác nhau ở chỗ đồng hồ của cùng một phiên chạy thêm. Không đoán gì ngoài điều ấy.
function ticked(newer,older){
  const a=readable(newer),b=readable(older);
  return !!a?.timer&&!!b?.timer&&a.timer.id===b.timer.id&&a.timer.elapsed>=b.timer.elapsed&&JSON.stringify({...a,timer:null})===JSON.stringify({...b,timer:null});
}
// "storage" đang chứa nguyên các ô của bản trò chơi cũ, sắp thay cho "held" là các ô trong kho. Bản trò chơi cũ chỉ giữ một bản trước khi nhập,
// nên một tiến trình còn trong kho có thể đã mất ở phía nó. Mọi thứ chỉ còn trong kho phải có chỗ; thiếu chỗ thì trả về sai và người gọi không thay gì.
export function carry(storage,held){
  storage.removeItem(IMPORTED);
  let moved=false;
  for(const [key,value] of held){
    if([BACKUP_NOTE,IMPORTED,LINEAGE].includes(key))continue;
    const raw=body(key,value),places=HOLDERS.includes(key)?HOLDERS:GUARDED,state=readable(raw);
    if(state&&!state.profile||places.some(k=>body(k,storage.getItem(k))===raw))continue;
    if(key===SAVE_KEY&&ticked(storage.getItem(SAVE_KEY),raw))continue;
    if(storage.getItem(key)===null)storage.setItem(key,value);
    else if(state){if(!shelve(storage,raw))return null;}
    else if(HOLDERS.includes(key)&&damaged(storage)===null)storage.setItem(DAMAGED,today()+raw);
    else return null;
    moved=true;
  }
  return {moved};
}
// Những tiến trình nằm ở ô phụ: bản trò chơi cũ có thể chỉ đổi ở đây mà bản chính vẫn như trước.
export const sideCopies=storage=>[DAY_BACKUP,...SPARES].map(key=>bare(storage,key)).filter(usable);
export const untouched=storage=>storage.getItem(IMPORTED)!==null&&storage.getItem(IMPORTED)===mark(storage.getItem(SAVE_KEY)??'');
// Trước khi nhập: bản đang dùng vào PREVIOUS, bản ở đó dời sang ô còn chỗ.
function archiveCurrent(storage,main){
  const last=storage.getItem(PREVIOUS);
  if(SPARES.some(key=>storage.getItem(key)===main))return;
  const room=roomFor(storage,PREVIOUS);
  if(untouched(storage)&&usable(last)){
    // Thử lần lượt nhiều tệp: bản người chơi thật sự dùng đứng yên ở PREVIOUS, tệp chỉ mới nhập thử giữ được thì giữ.
    if(room)try{storage.setItem(room,main);}catch(error){if(!isFull(error))throw error;}
    return;
  }
  const passing=expendable(storage,PREVIOUS);
  if(usable(last)&&room){
    try{storage.setItem(room,last);}
    catch(error){if(!isFull(error)||!passing)throw error;}
  }else if(!passing)throw Object.assign(Error('Mọi chỗ giữ bản cũ đều đang có một tiến trình riêng.'),{name:'QuotaExceededError'});
  put(storage,PREVIOUS,main,main);
}
// Mọi khóa mà một lần khôi phục có thể chạm tới, bản chính trước hết.
const GUARDED=[SAVE_KEY,DAY_BACKUP,...SPARES,BACKUP_NOTE,IMPORTED,DAMAGED,LINEAGE,LEGACY_BACKUP,PRE_GROVE_BACKUP,PRE_PLANS_BACKUP,
  PRE_EXPLORATION_BACKUP,PRE_COMBAT_BACKUP,PRE_DESTINY_BACKUP,PRE_EQUIPMENT_BACKUP,PRE_DAO_BACKUP,PRE_PATHS_BACKUP];
// Những ô giữ một tiến trình. Nội dung của chúng không được vắng mặt ở bất cứ bước nào, kể cả lúc hoàn lại.
const HOLDERS=[SAVE_KEY,DAY_BACKUP,...SPARES,DAMAGED];
const body=(key,value)=>value!==null&&(key===DAY_BACKUP||key===DAMAGED)?value.slice(10):value;
// Hoàn lại từng ô. Trước mỗi lần xóa hay ghi đè đều đọc lại bộ nhớ: ô đang giữ bản duy nhất của một tiến trình cũ thì để yên
// cho tới khi bản ấy có mặt ở chỗ khác. Bộ nhớ từ chối mãi thì dừng, để nguyên các bản thừa: thừa còn hơn thiếu.
// Trả về đúng khi mọi khóa đã như cũ.
function rollback(storage,before){
  const old=new Set(before.filter(([key,value])=>value!==null&&HOLDERS.includes(key)).map(([key,value])=>body(key,value)));
  const last=key=>{
    const now=HOLDERS.includes(key)?body(key,storage.getItem(key)):null;
    return now!==null&&old.has(now)&&!HOLDERS.some(k=>k!==key&&body(k,storage.getItem(k))===now);
  };
  const differ=()=>before.filter(([key,value])=>storage.getItem(key)!==value);
  // Dọn trước để có chỗ ghi trả. Mỗi vòng phải tiến được ít nhất một ô.
  for(let left=Infinity;differ().length<left;){
    left=differ().length;
    for(const clear of [true,false])for(const [key,value] of differ()){
      if((value===null)!==clear||last(key))continue;
      try{if(clear)storage.removeItem(key);else storage.setItem(key,value);}catch{}
    }
  }
  return !differ().length;
}
// Khôi phục là một giao dịch: hoặc xong và mọi bản đọc được vẫn còn, hoặc không có gì thay đổi.
// "exported" là đúng chuỗi bản chính đã được đọc lại từ tệp của người chơi; chỉ khi ấy mới được bỏ qua việc cất nó lại.
// Bấm tải không chứng minh là có tệp: trình duyệt có thể chặn, hủy hoặc hết chỗ mà trang không biết.
export function restore(storage,raw,{exported=null}={}) {
  const state=decode(raw);
  if(!state.profile)throw Error('Tệp này chưa có nhân vật nào nên không có gì để khôi phục. Tiến trình hiện tại chưa thay đổi.');
  const text=JSON.stringify(state),main=storage.getItem(SAVE_KEY),current=readable(main);
  // Chỉ nội dung thật sự đến từ bên ngoài mới là tệp nhập thử, được phép bỏ khi nhập tệp kế tiếp.
  // Thứ đang nằm trong trình duyệt này đã được bảo vệ; đưa nó lên bản chính không được làm mất sự bảo vệ ấy.
  const outside=[SAVE_KEY,DAY_BACKUP,...SPARES].every(key=>{
    if(key===SAVE_KEY&&untouched(storage))return true;
    const held=readable(bare(storage,key));
    return !held||JSON.stringify(held)!==text;
  });
  const before=GUARDED.map(key=>[key,storage.getItem(key)]),note=memory.get(storage);
  const run=keep=>{
    try{
      if(keep&&current?.profile)archiveCurrent(storage,main);
      else if(keep&&main!==null&&!current&&damaged(storage)!==main){
        // Ô này chỉ có một và không ai đoán được phần hỏng nào cứu được: phần cũ đứng yên, phần mới phải ra tệp trước.
        if(damaged(storage)===null)put(storage,DAMAGED,today()+main);
        else if(exported!==main)throw Object.assign(Error('Trình duyệt đang giữ một phần dữ liệu hỏng từ trước. Chưa có gì thay đổi. Hãy tải dữ liệu hiện tại ra tệp, rồi chọn lại tệp ấy để đối chiếu.'),{needsExport:true});
      }
      write(storage,state,{trial:true});
      // Nhãn không đáng để bất cứ bản nào nhường chỗ. Không ghi được thì thôi: không nhãn nghĩa là được bảo vệ.
      try{if(outside)storage.setItem(IMPORTED,mark(text));else if(storage.getItem(IMPORTED)!==null)storage.removeItem(IMPORTED);}catch{storage.removeItem(IMPORTED);}
    }catch(error){
      const whole=rollback(storage,before);
      if(note)memory.set(storage,note);else memory.delete(storage);
      if(!whole)throw Object.assign(Error('Trình duyệt ngừng nhận dữ liệu giữa lúc khôi phục và chưa hoàn lại được đầy đủ. Các bản cũ vẫn còn, xem trong Cài đặt. Hãy tải từng bản ra tệp ngay trước khi làm gì khác.'),{needsExport:storage.getItem(SAVE_KEY)!==null,broken:true});
      throw error;
    }
  };
  try{run(true);}
  catch(error){
    if(!isFull(error))throw error;
    if(main===null||exported!==main)throw Object.assign(Error('Trình duyệt không đủ chỗ để giữ lại dữ liệu hiện tại. Chưa có gì thay đổi. Hãy tải dữ liệu hiện tại ra tệp, rồi chọn lại tệp ấy để đối chiếu.'),{needsExport:main!==null});
    run(false);
  }
  // Từ đây bản chính là một tiến trình khác: kho cần biết để chặn thao tác còn đang chờ của tiến trình trước.
  if(main!==text)storage.replaced?.();
  return state;
}
export const previous=storage=>storage.getItem(PREVIOUS);
export const damaged=storage=>storage.getItem(DAMAGED)?.slice(10)??null;
export const dropDamaged=storage=>storage.removeItem(DAMAGED);
const slots={morning:DAY_BACKUP,previous:SPARES[0],older:SPARES[1],older2:SPARES[2],older3:SPARES[3]};
export const dropCopy=(storage,id)=>storage.removeItem(slots[id]);
export function describe(raw){
  const state=readable(raw);
  return state&&{name:state.profile?.name??'',tasks:state.tasks.length,at:state.log[0]?.at??''};
}
// Mọi bản còn đọc được trên trình duyệt này, mới nhất trước, bỏ bản trùng với bản đang dùng.
export function copies(storage){
  const seen=new Set([storage.getItem(SAVE_KEY)]);
  return Object.entries(slots).flatMap(([id,key])=>{
    const raw=bare(storage,key);
    if(!usable(raw)||seen.has(raw))return [];
    seen.add(raw);
    return [{id,raw,...(id==='morning'?{day:backupDay(storage)}:{}),...describe(raw)}];
  }).sort((a,b)=>a.at<b.at?1:a.at>b.at?-1:0);
}
