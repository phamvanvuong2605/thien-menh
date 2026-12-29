import {learnedPath,pathProof} from '../game/cultivation-paths.js';
import {avatars,cultivationTracks,explorationPlaces,groveEncounters} from '../game/content.js';
import {pathLesson} from './cultivation-paths.js';
import {grovePractice} from '../game/grove-ledger.js';
import {explorationAtlas,groveAtlas,locateTraveler} from './exploration-map.js';
import {trailEntry} from '../game/trail-layout.js';
import {returnedHermit} from '../game/relationships.js';
import {explorationGuest} from './world/layout.js';
import {encounterDialog,quietDialog,trailVitals,visibleSpots} from './exploration.js';
import {chronicleOf,eventRecord,pendingWith} from '../game/exploration.js';
import {mountGroveWalk} from './grove/walk.js';
import {realmRank} from '../game/realms.js';
import {realmReel,realmRite} from './realms.js';
import {groveRemedyCount,groveSetup} from './grove/setup.js';
import {mountGrove} from './grove/scene.js';
import {activeWeapon,character} from '../game/character.js';
import {bagKinds,bagSorts} from './bag.js';
import {gearTrader} from './gear-trader.js';
import {CHECKPOINT_MS,MAX_GAP_MS,focusThreads,focusRunning,timerDisplay} from '../game/focus.js';
import {clockText,updateFocusPreview} from './cultivation.js';
import {journeyTabs} from './journey.js';
import {enteredAmount,inHours,planDetails} from './journey-plans.js';
import {groupForm,restForm,taskFormValues,updateTaskForm} from './journey-forms.js';
import {current,horizons,modeOf,mondayOf,shiftDay,today} from '../game/tasks.js';
import {outfitFits,outfitOf,positionIdentity} from '../game/identity.js';
import {profileSelection} from './profile.js';
import {climate} from './world/climate.js';
import {apply,fresh} from '../game/engine.js';
import {LEGACY_BACKUP,PRE_COMBAT_BACKUP,PRE_DAO_BACKUP,PRE_DESTINY_BACKUP,PRE_EQUIPMENT_BACKUP,PRE_EXPLORATION_BACKUP,PRE_GROVE_BACKUP,PRE_PATHS_BACKUP,PRE_PLANS_BACKUP,backupDay,backupTrouble,copies,damaged,decode,describe,dropCopy,dropDamaged,isFull,morning,previous,read,restore,retryBackup,SAVE_KEY,seenBackupTrouble,untouched,write} from '../game/storage.js';
import {backupAlert,vaultAlert,characterPanel,describeCopy,recovery,esc,renderView,shell,taskForm,views,welcome} from './views.js';
import {configureAudio,cue} from './audio.js';
import {PREF_KEY,normalizePrefs,readPrefs} from './preferences.js';
import {actionEffects,animateMeters,applyGraphics,chestContent,evolutionNotice,progressionChanges,rewardReceipt,rewardChanges,rewardEffects,setWorldTime,watchMotion} from './effects.js';

import {createVillage,readPosition} from './world/scene.js';
import {chapterReader,congPhapPage,kyNgoReveal,ngamDenClosing,ngamDenPanel,storyIndex,tangKinhCac} from './tu-hanh.js';
import {lampCount,lampsShown,litOn,slotOf} from '../game/tu-hanh.js';
import {CHAPTERS} from '../game/tu-hanh.js';
import {saveVault} from '../game/kho-luu.js';
import {clockLabel} from '../game/doc-viec.js';
import {checkGuard,daySnapshot,itemOf,leftToday,planDay,plannedDay,shelves} from '../game/dong-ngay.js';
import {LONG_RUN,altIndexes,runLength,dayBook,dayProgress,dayUI,diaryForm,draftMarkup,editForm,editPreview,hudDay,runningClock} from './dong-ngay.js';
import {inWorldPanel,panelMarkup,placeMarkup} from './world/panels.js';

const main=document.querySelector('#main');
const dialog=document.querySelector('#dialog');
const worldDialog=document.querySelector('#village-panel');
let profileUI, journeyTab='today';
const planning={week:null,filter:'all'};
const bagFilters={kind:'all',sort:'name'};
const focusUI={client:crypto.randomUUID(),task:'',quiet:false,result:''};
dayUI.client=focusUI.client;
const guardFor=(s,ids)=>({ids,value:daySnapshot(s,ids)});
// Mỗi biểu mẫu sửa hay xoá nhớ việc trông ra sao lúc nó mở.
const formGuards=new WeakMap();
const cultivating=()=>state.timer?.phase==='focus'&&focusRunning(state.timer);
let village, grove, groveId, walk, walkPosition, realmRitual, openPanel='', trackerOpen=true, cameraView='normal', returnView='normal';
const toast=document.querySelector('#toast');
const picker=document.querySelector('#import');
let pathTrial;
const groveSession=()=>pathTrial??state.groveBattle;
let state=fresh(), screen='home', failed=false, localDay=today(), toastTimeout, ticking=false, clockDirty=false;
let prefs=readPrefs(localStorage), animationScreen='', lastHour=-1, chestTimer;
const sound=(gesture=false)=>configureAudio({...prefs,...climate(prefs),muted:state.muted,cultivating:cultivating()},gesture);
// Bản lưu nằm trong IndexedDB. "kho" đọc được ngay lần ghi gần nhất; mọi thay đổi đi qua kho.write và chỉ xong khi giao dịch khép lại.
// localStorage chỉ còn giữ thiết lập hiển thị, chỗ đứng của nhân vật và nguyên các ô của bản trò chơi cũ.
const kho=saveVault({idb:window.indexedDB,source:localStorage,channel:window.BroadcastChannel?new window.BroadcastChannel(SAVE_KEY):null,changed:()=>sync({})});
await kho.ready();
const errorMessage=error=>isFull(error)?'Bộ nhớ trình duyệt đã đầy. Hãy xuất bản sao để giữ tiến trình'+(localCopies().some(c=>c.id!=='memory')?', rồi vào Cài đặt bỏ bớt một bản cũ.':'.'):error.message;
// Bản chính hỏng giữa chừng mà tab còn giữ trạng thái cuối đọc được thì đó cũng là một bản cứu được.
function localCopies(){
  let list=[];
  try{list=copies(kho);}catch{}
  const open=failed&&state.profile?JSON.stringify(state):null;
  return open?[{id:'memory',raw:open,...describe(open)},...list.filter(c=>c.raw!==open)]:list;
}
// Chuỗi bản chính đã được tải ra tệp trong lần mở này.
let exported=null;
function askRestore(raw,from,note=''){
  const next=describe(raw);
  if(!next){decode(raw);return;}
  if(!next.name)throw Error('Tệp này chưa có nhân vật nào nên không có gì để khôi phục. Tiến trình hiện tại chưa thay đổi.');
  const now=!failed&&state.profile?describe(JSON.stringify(state)):null;
  picker.pendingBackup=raw;
  // Lời xác nhận chỉ có giá trị với đúng tiến trình nêu trong hộp này.
  picker.pendingFrom=from;picker.pendingEra=era;
  exported=null;
  modal('<h2>Khôi phục tiến trình</h2><p>'+from+': '+describeCopy(next)+'.</p>'+(now?'<p>Bản đang dùng: '+describeCopy(now)+'. <span data-kept>'+(untouched(kho)?'Bản này vừa được nhập và chưa có thay đổi.':'Bản này được giữ lại trong Cài đặt.')+'</span></p>':'')+
    '<form data-form="restore"><div class="row-actions"><button class="primary">Xác nhận khôi phục</button><button type="button" data-action="raw" data-needs-export hidden>Tải dữ liệu hiện tại</button><button type="button" data-action="raw-check" data-needs-export hidden>Chọn lại tệp vừa tải</button><button type="button" data-action="close">Hủy</button></div></form>');
  if(note)dialog.querySelector('[data-error]').textContent=note;
}
// Bản dự phòng không giữ được thì báo ở mọi màn và đứng yên tới khi người chơi đã thấy; không chỉ là một dòng thoáng qua.
let alertShown='';
function showBackupAlert(){
  const box=document.querySelector('#backup-alert');
  let trouble=null;
  try{trouble=state.profile&&!failed?backupTrouble(kho):null;}catch{}
  const text=vaultAlert(kho.trouble||kho.notice,kho.since,!!state.profile)||(trouble&&!trouble.seen?backupAlert(trouble,backupDay(kho)):'');
  if(text===alertShown)return;
  alertShown=text;box.hidden=!text;box.innerHTML=text;
}
// Mã đời của tiến trình đang hiện trên màn hình, và của tiến trình mà phần đang gõ dở hay hộp thoại đang mở thuộc về.
let era=kho.era,heldEra=era;
const holding=()=>dialog.open||!!dayUI.text;
const seenEra=()=>holding()?heldEra:era;
function followEra(){
  if(era===kho.era)return;
  era=kho.era;dayUI.undo=null;
  if(!holding())heldEra=era;
}
const markBackupSeen=()=>void kho.write(seenBackupTrouble).then(showBackupAlert,()=>{});
function notify(message) {
  if (!message) return;
  toast.textContent=message;
  clearTimeout(toastTimeout);
  toastTimeout=setTimeout(()=>{toast.textContent='';},4400);
}
const canStayInGrove=()=>pathTrial||grovePractice(state)||!!activeWeapon(state);
// Cửa sổ khác vừa ghi thì màn này vẽ lại. Người chơi đang gõ dở phải còn nguyên con trỏ, nếu không phím kế tiếp rơi ra ngoài ô.
function heldField(){
  const from=document.activeElement;
  if(!from?.id||!main.contains(from)||!['INPUT','TEXTAREA'].includes(from.tagName))return null;
  const {id,selectionStart,selectionEnd}=from;
  return ()=>{
    const to=document.getElementById(id);
    if(!to||to===from||!main.contains(to))return;
    to.focus({preventScroll:true});
    if(Number.isInteger(selectionStart))try{to.setSelectionRange(selectionStart,selectionEnd);}catch{}
  };
}
function render() {
  showBackupAlert();
  if(walk&&screen==='explore'&&!failed&&state.profile&&!state.battle){
    walk.update(visibleSpots(state),cultivating());
    main.querySelector('[data-trail-vitals]').innerHTML=trailVitals(state);
    main.querySelector('[data-walk-atlas]').innerHTML=groveAtlas(state,walkPosition??trailEntry);
    if(worldDialog.open&&openPanel)drawWorldPanel();
    updateClock();
    return;
  }
  walk?.destroy();
  walk=null;
  if(screen==='explore'&&state.battle)screen='map';
  if(grove && screen==='grove' && !failed && groveSession()?.id===groveId && !state.battle && canStayInGrove()){
    if(!pathTrial&&!grovePractice(state)){
      const {spirit,maxSpirit}=character(state);
      grove.spirit(spirit,maxSpirit);
    }
    return;
  }
  grove?.destroy();
  grove=null;
  if(screen==='grove'&&(failed||!state.profile||!groveSession()||state.battle||!canStayInGrove()||groveId&&groveSession().id!==groveId)){
    pathTrial=undefined;
    screen='map';
    notify('Phiên chiến đấu đã thay đổi. Hãy vào rừng lại từ cổng làng.');
  }
  if(screen!=='grove')groveId=null;
  const tracker=main.querySelector('[data-tracker]');
  if (tracker) trackerOpen=tracker.open;
  const oldVillageZoom=screen==='home'?village?.zoomSetting():undefined;
  village?.destroy();
  village=null;
  const header=shell(state,screen);
  document.querySelector('#sidebar').innerHTML=header.sidebar;
  document.querySelector('.layout').classList.toggle('solo',!state.profile||screen==='grove'||screen==='explore');
  document.querySelector('#resources').innerHTML=header.resources;
  const view=state.profile?screen:'welcome';
  document.body.classList.toggle('at-trail',view==='explore'&&!failed);
  document.body.classList.toggle('at-village',view==='home'&&!failed);
  document.body.classList.toggle('at-grove',(view==='grove'||view==='explore')&&!failed);
  main.removeAttribute('data-enter');
  const transitioning=animationScreen!==view;
  const typing=transitioning?null:heldField();
  animationScreen=view;
  const backupKeys={
    'legacy-backup':LEGACY_BACKUP,'grove-backup':PRE_GROVE_BACKUP,'plans-backup':PRE_PLANS_BACKUP,
    'exploration-backup':PRE_EXPLORATION_BACKUP,'combat-backup':PRE_COMBAT_BACKUP,'destiny-backup':PRE_DESTINY_BACKUP,
    'equipment-backup':PRE_EQUIPMENT_BACKUP,'dao-backup':PRE_DAO_BACKUP,'paths-backup':PRE_PATHS_BACKUP
  };
  const backups=screen==='settings'?Object.entries(backupKeys).filter(([,key])=>kho.getItem(key)!==null).map(([action])=>action):undefined;
  main.innerHTML=failed?recovery(localCopies()):state.profile?renderView(screen,state,{prefs,journeyTab,focusUI,planning,bagFilters,pathTrial,backups,
    safety:screen==='settings'?{day:backupDay(kho),trouble:backupTrouble(kho),copies:localCopies(),damaged:damaged(kho)!==null}:undefined}):welcome(localCopies());
  setWorldTime(new Date(),prefs);
  if(realmRitual&&(view!=='home'||failed||state.realm?.at!==realmRitual.at))realmRitual=null;
  if (view==='home'&&!failed) {
    if(realmRitual){
      const world=main.querySelector('.village-world');
      world.dataset.rite='running';
      world.querySelector('.village-hud').inert=true;
      world.insertAdjacentHTML('beforeend',realmReel(realmRitual.kind));
    }
    mountVillage(oldVillageZoom);
    applyCameraView();
    main.querySelector('[data-tracker]').open=trackerOpen;
    if(realmRitual)main.querySelector('[data-action="realm-skip"]').focus({preventScroll:true});
  }
  if(view==='explore'&&!failed)mountExploreView();
  if(view==='grove'&&!failed){
    mountGroveView();
    return;
  }
  if (worldDialog.open && openPanel && state.profile) drawWorldPanel();
  else if(worldDialog.open)worldDialog.close();
  if (transitioning) requestAnimationFrame(()=>main.setAttribute('data-enter',''));
  typing?.();
  updateClock();
}
function sync(event) {
  try {
    const next=read(kho);
    followEra();
    if(event&&state.timer?.id===next.timer?.id&&next.timer&&focusRunning(state.timer)&&focusRunning(next.timer)&&
      state.timer.owner===next.timer.owner&&state.timer.duration===next.timer.duration&&next.timer.at!==state.timer.at&&
      JSON.stringify({...state,timer:null})===JSON.stringify({...next,timer:null})){
      state=next;
      updateClock();
      return;
    }
    state=next;
    failed=false;
  } catch (error) {
    failed=true;
    notify(errorMessage(error));
  }
  render();
  if(event&&dialog.open){
    const encounter=dialog.querySelector('[data-scene-event]');
    if(encounter){
      const {sceneEvent,sceneSite,sceneNode}=encounter.dataset;
      const record=eventRecord(state,sceneEvent);
      if(failed||!record)dialog.close();
      else if(record.node!==sceneNode)showEncounter(sceneEvent,sceneSite);
    }
  }
  sound();
}
// Ngày được tính lại theo giờ thật: mỗi phút chỉ thay phần hiển thị, không đụng ô đang gõ hay menu đang mở.
let dayMinute=-1;
function refreshDay(){
  const now=new Date(),minute=now.getHours()*60+now.getMinutes();
  if(minute===dayMinute||failed||!state.profile)return;
  dayMinute=minute;
  const swap=(node,html)=>{
    if(!node||node.querySelector('.day-more[open]')||node.innerHTML===html)return;
    const held=node.contains(document.activeElement)?document.activeElement.closest('[data-action]'):null;
    const {action,id}=held?.dataset??{};
    node.innerHTML=html;
    if(held)node.querySelector('[data-action="'+action+'"]'+(id?'[data-id="'+CSS.escape(id)+'"]':''))?.focus({preventScroll:true});
  };
  if(screen==='home'){
    const day=hudDay(state,now),count=main.querySelector('[data-day-count]'),{done,total}=dayProgress(state,day.plan,now);
    swap(main.querySelector('[data-day-now]'),day.now);
    swap(main.querySelector('[data-day-list]'),day.list);
    if(count)count.textContent=done+' / '+total;
  }
  const book=document.querySelector('[data-day-book]');
  if(book&&!book.querySelector('select:focus')){
    const holder=document.createElement('div');
    holder.innerHTML=dayBook(state,now);
    swap(book,holder.firstElementChild.innerHTML);
  }
}
function drawDraft(field){
  const box=field.closest('form').parentElement.querySelector('[data-day-preview]');
  if(!box)return;
  if(field.closest('[data-form="day-edit"]'))box.innerHTML=editPreview(field.value);
  else{
    if(!dayUI.text&&!dialog.open)heldEra=era;
    dayUI.text=field.value;
    try{box.innerHTML=draftMarkup(state,field.value);}catch{box.innerHTML='';}
  }
  field.style.height='auto';
  field.style.height=Math.min(field.scrollHeight+2,220)+'px';
}
// Nhắc trước giờ hẹn năm phút, ngay trên trang và ở tiêu đề thẻ trình duyệt khi người chơi đang ở cửa sổ khác.
const pageTitle=document.title;
let reminded='',nudged='';
// Máy ngủ giữa phiên: số phút phải do người chơi xác nhận.
const elsewhere=()=>state.timer?.phase==='focus'&&focusRunning(state.timer)&&state.timer.owner!==focusUI.client;
// Đồng hồ đang ở tab khác mà người chơi bấm ở tab này: nhận đồng hồ rồi làm đúng điều được bấm.
async function takeClock(){
  if(!elsewhere())return true;
  await dispatch({type:'focusTake',id:state.timer.id});
  return !state.timer||state.timer.status!=='review'&&!elsewhere();
}
const sleptThrough=t=>t.status==='review'?t.uncertain>=60000:focusRunning(t)&&Date.now()-t.at>MAX_GAP_MS;
function remind(){
  if(failed||!state.profile)return;
  if(!state.timer)dayUI.since=0;
  if(runLength(state)>=LONG_RUN&&nudged!==state.timer.id+dayUI.since){
    nudged=state.timer.id+dayUI.since;
    notify('Bạn đã làm liền 90 phút. Nghỉ một lát rồi tiếp.');
  }
  const soon=planDay(state).fixed.map(b=>({...b,left:b.start-new Date().getHours()*60-new Date().getMinutes()})).find(b=>b.left>=0&&b.left<=5);
  const text=soon?clockLabel(soon.start)+' '+state.tasks.find(t=>t.id===soon.id).title:'';
  document.title=text?text+' · Thiên Mệnh':pageTitle;
  if(text&&reminded!==today()+text){
    reminded=today()+text;
    notify((soon.left?soon.left+' phút nữa tới giờ: ':'Tới giờ: ')+text.slice(6));
    cue('focusBell');
  }
}
function moveBack(ids){
  const day=today();
  return {type:'dayMove',moves:ids.map(id=>{
    const t=state.tasks.find(row=>row.id===id),item=itemOf(state,id);
    return {id,to:item?.day??plannedDay(state,t,day),item:item??undefined};
  })};
}
async function moveTasks(moves,relief=false){
  const ids=moves.map(m=>m.id),back=moveBack(ids);
  return dispatch({type:'dayMove',moves,relief,guard:guardFor(state,ids)},null,undefined,r=>({message:r.message,action:{...back,guard:guardFor(r.state,ids)}}));
}
function updateClock() {
  for(const el of document.querySelectorAll('[data-day-clock]'))if(state.timer)el.textContent=runningClock(state);
  const clock=document.querySelector('#clock');
  if(!clock)return;
  const set=Math.max(1,Math.min(120,Number(document.querySelector('#focus-minutes')?.value)||25));
  clock.textContent=clockText(state.timer?timerDisplay(state.timer,Date.now()):set*60);
  if(!state.timer)updateFocusPreview(state,set);
}
async function catchUp(){
  await kho.refresh().catch(()=>{});
  if(era!==kho.era)sync({});
}
async function dispatch(action,next,origin,undo,at=seenEra()) {
  try {
    const result=await kho.write(luu=>{
      const original=read(luu);
      const now=new Date();
      if(action.thread){
        const row=focusThreads(original,now).find(r=>r.task.id===action.id);
        if(original.timer||row?.mode!=='check'||row.day!==action.thread.day||row.task.title!==action.thread.title)
          throw Error('Việc hoặc ngày đã thay đổi. Hãy mở lại Sổ để kiểm tra.');
      }
      checkGuard(original,action.guard);
      const result=apply(original,{...action,client:focusUI.client},now);
      if (result.state!==original) write(luu,result.state,{from:original});
      const task=original.tasks.find(t=>t.id===action.id);
      const important=task&&(task.priority==='Cao'||task.difficulty>=3)&&!current(original,task)&&current(result.state,task);
      return {...result,reward:rewardChanges(original,result.state),evolution:progressionChanges(original,result.state),important};
    },{era:at});
    if(action.type==='meetResident'&&!result.message)return true;
    const beforeMeters=Array.from(document.querySelectorAll('[data-reward="xp"] progress,.hud-profile .hp progress'),bar=>bar.value);
    state=result.state;
    if(['dayStart','rest','focusStart'].includes(action.type))dayUI.breath=false;
    else if(['dayDone','dayStop'].includes(action.type))dayUI.breath=result.worked>=25;
    if(['focusPause','focusResume'].includes(action.type))dayUI.since=state.timer?.elapsed??0;
    else if(!state.timer||action.type==='dayStart'||action.type==='focusStart')dayUI.since=0;
    if(undo||/^day|^(complete|edit|delete|undo|skip|add)$/.test(action.type)){const back=undo?.(result);dayUI.undo=back?{...back,at:Date.now()}:null;}
    const breakthrough=['realmBreakthrough','realmAdvance'].includes(action.type)&&!!result.message;
    if(breakthrough){
      if(dialog.open)dialog.close();
      if(worldDialog.open)worldDialog.close();
      realmRitual={at:state.realm.at,rank:realmRank(state),elapsed:0,message:result.message,
        kind:action.type==='realmAdvance'?'Khai Mạch':'Ngộ Linh'};
    }
    if(action.type==='focusStart'||action.type==='rest'){focusUI.result='';focusUI.quiet=false;}
    if(action.type==='focusConfirm'&&result.message){focusUI.result='focus:'+action.id;focusUI.task='';focusUI.quiet=false;}
    if (next) screen=next;
    const active=document.activeElement?.closest('button[data-action]');
    const selector=active?['action','id','move','i'].filter(k=>active.dataset[k]).map(k=>'[data-'+k+'="'+CSS.escape(active.dataset[k])+'"]').join(''):'';
    render();
    if(action.type==='focusConfirm'&&result.message){
      const resultPanel=document.querySelector('.cultivation-result');
      resultPanel?.setAttribute('tabindex','-1');
      resultPanel?.focus();
    }
    if (selector && !next && !dialog.open) (worldDialog.open?worldDialog:main).querySelector(selector)?.focus({preventScroll:true});
    sound(action.type==='sound');
    const reward=result.reward;
    if (!next) animateMeters(beforeMeters,!!reward.level);
    actionEffects(action,reward);
    rewardEffects(reward,origin);
    if(worldDialog.open&&openPanel==='tasks')rewardReceipt(worldDialog,reward);
    const completedFocus=action.type==='focusConfirm'&&result.message;
    if((reward.xp>0||completedFocus)&&document.documentElement.dataset.moving!=='false')village?.reward(Boolean(reward.level||completedFocus));
    if(result.tuHanh)playTuHanh(result.tuHanh);
    evolutionNotice(result.evolution,worldDialog.open?worldDialog:document.body);
    if(result.important)noticeJourneySummary();
    if(completedFocus)cue('focusBell');
    if (reward.level) cue('level');
    else if (reward.xp>0) cue('reward');
    else if (action.type==='turn') cue('strike');
    if(!breakthrough)notify(result.message);
    if (action.type==='turn' && reward.added.length) {
      clearTimeout(chestTimer);
      const item=reward.added[0];
      const result=state.result;
      chestTimer=setTimeout(()=>{
        if (!dialog.open && screen==='map' && state.result===result && result?.win) modal(chestContent(item,false));
      },document.documentElement.dataset.moving==='true'?720:0);
    }
    return true;
  } catch (error) {
    if(error.moved){
      // Cho người chơi thấy tiến trình mới rồi mới nói. Lần gửi kế tiếp là đã xem lại và đồng ý.
      await catchUp();
      heldEra=era;
      error=Error('Tiến trình đang dùng vừa đổi sang '+(state.profile?.name??'một tiến trình khác')+'. Chưa có gì được ghi. Hãy xem lại, nếu vẫn muốn ghi vào đây thì gửi lần nữa.');
    }
    notify(errorMessage(error));
    const target=dialog.open?dialog.querySelector('[data-error]'):document.querySelector('[data-focus-error]');
    if(target)target.textContent=errorMessage(error);
    return false;
  }
}
function modal(content) {
  if(!dayUI.text)heldEra=era;
  dialog.classList.remove('reading');
  dialog.innerHTML=content+'<p class="inline-error" data-error role="alert"></p>';
  if (!dialog.open) dialog.showModal();
}
function showEncounter(id,site,flags){
  modal(encounterDialog(state,id,site,flags));
  dialog.querySelector('#encounter-heading')?.focus({preventScroll:true});
}
function showGearTrader(site,id){
  modal(gearTrader(state,site,id));
  dialog.querySelector('#gear-trader-title').focus({preventScroll:true});
}
function mountExploreView(){
  try {
    locateTraveler(main.querySelector('[data-explore-position]'),walkPosition??trailEntry);
    walk=mountGroveWalk(main.querySelector('.exploration-world'),{
      position:walkPosition,meditating:cultivating(),appearance:{style:avatars.indexOf(state.profile.avatar),outfit:outfitOf(state.profile)},
      spots:visibleSpots(state),blocked:()=>dialog.open||worldDialog.open,onGesture:()=>sound(true),
      onMove:position=>{
        walkPosition=position;
        locateTraveler(main.querySelector('[data-explore-position]'),position);
      },
      onInteract:async id=>{
        const place=explorationPlaces[id],known=Object.hasOwn(chronicleOf(state).places,id);
        if(await dispatch({type:'exploreDiscover',id})&&screen==='explore'&&Object.hasOwn(chronicleOf(state).places,id)){
          if(place.event)showEncounter(place.event,'forest',{found:!known});
          else modal(quietDialog(place));
          cue('landmark');
        }
      }
    });
  }catch(error){
    notify(errorMessage(error));
    navigate('map');
  }
}
function mountGroveView(){
  const trial=pathTrial,{id,origin}=groveSession();
  const setup=groveSetup(state,trial),{practice}=setup;
  const leaveTo=practice?'map':origin?'explore':'home';
  groveId=id;
  const record=async action=>{
    const at=era;
    const result=await kho.write(luu=>{
    const saved=read(luu);
    if(saved.groveBattle?.id!==id)throw Error('Phiên chiến đấu đã thay đổi. Hãy vào rừng lại từ cổng làng.');
    const result=apply(saved,{...action,id});
    if(result.state!==saved)write(luu,result.state,{from:saved});
    return result;
    },{era:at});
    state=result.state;
    return result;
  };
  const persistence=trial?{}:{
    onSpend:async skill=>character((await record({type:'groveSpend',skill})).state).spirit,
    onDefeat:async enemy=>(await record({type:'groveDefeat',enemy})).message,
    onWound:wound=>record({type:'groveWound',...wound}),
    onFinish:async (outcome,enemies,proofs)=>(await record({type:'groveFinish',outcome,enemies,proofs})).message,
    onRemedy:async ()=>{
      const next=(await record({type:'groveRemedy'})).state;
      return {hp:character(next).currentHp,remedies:groveRemedyCount(next)};
    }
  };
  try{
    grove=mountGrove(main.querySelector('.grove-world'),{
      ...setup,...persistence,
      style:Math.max(0,avatars.indexOf(state.profile.avatar)),outfit:outfitOf(state.profile),
      blocked:()=>dialog.open||worldDialog.open,
      onGesture:()=>sound(true),onCue:cue,
      onLeave:trial?leavePathTrial:outcome=>dispatch({type:'groveLeave',id},!practice&&outcome==='defeat'?'home':leaveTo)
    });
    window.scrollTo(0,0);
    main.querySelector('[data-grove-canvas]').focus({preventScroll:true});
  }catch(error){
    notify(errorMessage(error));
    if(trial)leavePathTrial();
    else void dispatch({type:'groveLeave',id},'map');
  }
}
function enterPathTrial(path,kind,lesson=false){
  pathTrial={id:crypto.randomUUID(),path,kind,returnTo:screen,lesson};
  if(dialog.open)dialog.close();
  if(worldDialog.open)worldDialog.close();
  openPanel='';
  screen='grove';
  render();
}
function leavePathTrial(){
  const trial=pathTrial;
  pathTrial=undefined;
  screen=trial.returnTo;
  render();
  if(trial.lesson){
    modal(pathLesson('sword'));
    return true;
  }
  showWorldPanel('character','paths');
  profileUI.arena=trial.kind;
  changePreview('path',trial.path,'path-preview');
  return true;
}
function finishRitual(){
  if(!realmRitual)return;
  const message=realmRitual.message;
  realmRitual=null;
  village?.endRitual();
  const world=main.querySelector('.village-world');
  if(world){
    delete world.dataset.rite;
    world.querySelector('.village-hud').inert=false;
    world.querySelector('.realm-reel')?.remove();
    world.querySelector('.village-canvas')?.focus({preventScroll:true});
  }
  notify(message);
}
function ritualFrame(caption,done){
  if(done){finishRitual();return;}
  const label=main.querySelector('[data-rite-caption]');
  if(!label||label.textContent===caption)return;
  label.textContent=caption;
  if(caption==='Linh khí hội tụ')cue('rite-wind');
  if(caption.startsWith('Luyện Khí'))cue('rite');
}
window.addEventListener('keydown',event=>{
  if(realmRitual&&event.key==='Escape'){event.preventDefault();finishRitual();}
});
function mountVillage(zoom) {
  const canvas=main.querySelector('.village-canvas');
  const identity=positionIdentity(state.profile);
  try {
    village=createVillage(canvas,{
      location:readPosition(localStorage,identity),guest:returnedHermit(state)?explorationGuest:null,
      realm:state.realm?.id==='qi',ritual:realmRitual,onRitual:ritualFrame,
      view:cameraView,zoom,onLeaveScenic:()=>toggleScenic(),
      style:Math.max(0,avatars.indexOf(state.profile.avatar)),outfit:outfitOf(state.profile),
      onMove:p=>{try {localStorage.setItem('thien-menh.position.'+identity,JSON.stringify(p));} catch {}},
      onInteract:goToPlace,
      onNearby:place=>{
        const button=main.querySelector('[data-world-interact]');
        if(!button) return;
        button.hidden=!place;
        if(place) button.textContent='Tương tác · '+place.name;
      },
      blocked:()=>dialog.open||worldDialog.open||!!realmRitual||!!ngamDen,
      minimap:main.querySelector('[data-world-minimap]'),
      lampCount:()=>lampsShown(state),
      waiting:()=>{const {done,total}=dayProgress(state,planDay(state));return total-done;}
    });
    if(cultivating()){
      village.setPose('meditate');
      if(cameraView!=='scenic')village.setView('close');
    }
  } catch (error) { notify(error.message); }
}
function applyCameraView() {
  const scenery=main.querySelector('.village-world');
  if(!scenery)return;
  const scenic=cameraView==='scenic';
  scenery.dataset.view=cameraView;
  const toggle=scenery.querySelector('[data-action="world-scenic"]');
  toggle.setAttribute('aria-pressed',String(scenic));
  toggle.querySelector('[data-scenic-text]').textContent=scenic?'Hiện giao diện':'Ngắm cảnh';
  scenery.querySelector('[data-action="world-close"]').setAttribute('aria-pressed',String(cameraView==='close'));
}
function setCameraView(next) {
  cameraView=next;
  village?.setView(next);
  applyCameraView();
}
function toggleScenic() {
  if(cameraView==='scenic')setCameraView(returnView);
  else {
    returnView=cameraView;
    setCameraView('scenic');
  }
  if(cameraView!=='scenic')main.querySelector('[data-action="world-scenic"]')?.focus({preventScroll:true});
}
function drawWorldPanel(resetScroll=false) {
  const characterOpen=openPanel==='character';
  worldDialog.dataset.panel=openPanel;
  worldDialog.setAttribute('aria-label',characterOpen?'Hồ sơ nhân vật':openPanel==='tasks'?'Sổ hành trình':'Bảng chức năng trong làng');
  const slot=[...worldDialog.querySelectorAll('.equipment-slot[open]')].map(entry=>entry.dataset.slot);
  const column=worldDialog.querySelector('.character-content');
  const scroll=resetScroll?0:column?.scrollTop??0;
  worldDialog.innerHTML=characterOpen?characterPanel(state,profileUI):panelMarkup(openPanel,state,prefs,journeyTab,focusUI,planning,screen==='explore',bagFilters);
  for(const detail of worldDialog.querySelectorAll('.equipment-slot[data-slot]')){
    detail.open=slot.includes(detail.dataset.slot);
  }
  if(openPanel==='focus')setWorldTime(new Date(),prefs);
  const nextColumn=worldDialog.querySelector('.character-content');
  if(nextColumn)nextColumn.scrollTop=scroll;
}
function noticeJourneySummary(){
  const page=(worldDialog.open?worldDialog:main).querySelector('.journey-page');
  if(!page||journeyTab==='journal')return;
  const note=document.createElement('div');
  note.className='journey-review';
  note.innerHTML='<span role="status">Đã ghi một mục tiêu quan trọng.</span><button type="button" data-action="journey-tab" data-id="journal">Xem tổng kết</button>';
  page.prepend(note);
}
function switchJourney(tab){
  if(!Object.hasOwn(journeyTabs,tab))return;
  journeyTab=tab;
  const inVillage=openPanel==='tasks'&&worldDialog.open;
  if(inVillage){drawWorldPanel();worldDialog.scrollTop=0;}
  else if(screen==='tasks')render();
  const container=inVillage?worldDialog:main;
  container.querySelector('[data-action="journey-tab"][data-id="'+tab+'"]')?.focus({preventScroll:true});
}
function openTaskForm(task,field){
  focusUI.practice=Boolean(field);
  const week=planning.week??mondayOf(new Date());
  const defaults=field?{field}:journeyTab==='goals'?{period:'long'}:journeyTab==='week'?
    {period:'weekly',mode:'count',weekStart:week,start:week===mondayOf(new Date())?today():week,due:shiftDay(week,6),unit:'lần'}:{};
  modal(taskForm(task??defaults,state));
  const form=dialog.querySelector('[data-form="task"]');
  if(task)formGuards.set(form,guardFor(state,[task.id]));
  updateTaskForm(form);
}
const trailPanel=next=>['tasks','focus','log'].includes(next);
function showWorldPanel(next,characterTab) {
  if(!state.profile||realmRitual||next!=='character'&&!inWorldPanel(next)&&!(screen==='explore'&&trailPanel(next)))return;
  if(dialog.open)dialog.close();
  if(worldDialog.open&&openPanel===next&&!characterTab)return;
  if(next==='character'&&openPanel!=='character')profileUI=profileSelection(state.profile);
  if(characterTab)profileUI.tab=characterTab;
  openPanel=next;
  drawWorldPanel();
  if(!worldDialog.open) worldDialog.showModal();
  village?.setPose(cultivating()?'meditate':'idle');
  updateClock();
}
function changePreview(key,value,trigger){
  if(openPanel!=='character')return;
  profileUI[key]=value;
  if(key==='avatar'&&!outfitFits(profileUI.outfit,value))profileUI.outfit='traveler';
  drawWorldPanel(key==='tab');
  worldDialog.querySelector('[data-action="'+trigger+'"][data-id="'+CSS.escape(value)+'"]')?.focus({preventScroll:true});
}
function goToPlace(place) {
  sound(true);
  cue(place.panel==='landmark'?'landmark':place.npc?'greet':'click');
  if(place.panel==='landmark'){
    modal(placeMarkup(place,true,null,state));
  } else if(place.npc || place.panel==='square'){
    modal(placeMarkup(place,true,climate(prefs),state));
    if(place.npc)void dispatch({type:'meetResident',id:place.id});
  } else if(place.panel==='character') showWorldPanel('character');
  else navigate(place.panel);
}
worldDialog.addEventListener('close',()=>{
  if(worldDialog.open)return;
  openPanel='';
  profileUI=undefined;
  if(!cultivating())village?.setPose('idle');
  if(deferredMoment){const events=deferredMoment;deferredMoment=null;setTimeout(()=>playTuHanh(events),260);}
});
dialog.addEventListener('close',()=>{
  if(dialog.open)return;
  if(deferredMoment&&!worldDialog.open){const events=deferredMoment;deferredMoment=null;setTimeout(()=>playTuHanh(events),260);}
});
// ---- Tu hành: khoảnh khắc thắp đèn, truyện, kỳ ngộ, ngắm đèn ----
let deferredMoment=null,momentTimer,ngamDen=null;
const KEEPER_LINES=['Ngọn này cháy đều.','Bấc khô, lửa đứng.','Dầu mới, ít khói.','Gió hướng núi, lửa vẫn đứng.','Thêm một ngọn bên lối.'];
function mergeMoment(a,b){
  if(!a)return b;
  return {lit:a.lit+b.lit,chapter:a.chapter??b.chapter,find:a.find??b.find};
}
function playTuHanh(events){
  if(!events||(!events.lit&&!events.chapter&&!events.find))return;
  const visible=screen==='home'&&village&&!worldDialog.open&&!dialog.open&&!realmRitual;
  if(!visible&&events.lit&&screen==='home'){
    deferredMoment=mergeMoment(deferredMoment,events);
    if(events.lit)notify('Một ngọn đèn vừa sáng trong thôn.');
    return;
  }
  const moving=document.documentElement.dataset.moving!=='false';
  if(events.lit&&village){
    village.lightLamp(slotOf(lampCount(state)));
    cue('reward');
    const n=lampCount(state);
    if(n===1||n%3===0||events.chapter)setTimeout(()=>village?.say('shrine',KEEPER_LINES[n%KEEPER_LINES.length]),moving?900:0);
  }
  clearTimeout(momentTimer);
  momentTimer=setTimeout(()=>{
    if(events.chapter){
      const c=CHAPTERS.find(x=>x.id===events.chapter);
      // Chương đầu tiên mở thẳng ra: đây là lời mời vào câu chuyện.
      if(events.chapter===CHAPTERS[0].id&&!dialog.open&&!worldDialog.open){openChapter(c.id);cue('landmark');return;}
      notify('Chương mới đã mở · '+c.title);
      cue('landmark');
    }
    if(events.find&&!dialog.open&&!worldDialog.open){
      modal(kyNgoReveal(events.find));
      dialog.querySelector('#ky-ngo-title')?.focus({preventScroll:true});
      cue('landmark');
    }else if(events.find)deferredMoment=mergeMoment(deferredMoment,{lit:0,chapter:null,find:events.find});
  },events.lit&&moving?2100:250);
}
function openChapter(id){
  modal(chapterReader(state,id));
  dialog.classList.add('reading');
  dialog.querySelector('#chapter-title')?.focus({preventScroll:true});
  dialog.scrollTop=0;
  void dispatch({type:'storyRead',id});
}
function openStory(){
  const open=state.tuHanh?.story.open??[];
  const unread=open.find(o=>!state.tuHanh.story.read.includes(o.id));
  if(unread)return openChapter(unread.id);
  modal(storyIndex(state));dialog.classList.add('reading');
  dialog.querySelector('#story-title')?.focus({preventScroll:true});
}
function openCongPhap(id){
  modal(congPhapPage(state,id));
  dialog.classList.add('reading');
  dialog.querySelector('#cp-title')?.focus({preventScroll:true});
  dialog.scrollTop=0;
  if(!state.tuHanh?.cp?.[id]?.seen||state.tuHanh?.pending===id)void dispatch({type:'cpSeen',id});
}
function refreshCongPhap(id){
  if(!dialog.open)return;
  const scroll=dialog.scrollTop;
  dialog.innerHTML=congPhapPage(state,id)+'<p class="inline-error" data-error role="alert"></p>';
  dialog.scrollTop=scroll;
}
function startNgamDen(){
  if(dialog.open)dialog.close();
  if(worldDialog.open)worldDialog.close();
  if(screen!=='home'){navigate('home');}
  const world=main.querySelector('.village-world');
  if(!world||!village)return;
  const day=today(),total=lampCount(state),todayCount=litOn(state,day);
  const count=Math.min(total,todayCount||Math.min(total,8));
  const list=[];for(let k=total-count+1;k<=total;k++)list.push(slotOf(k));
  ngamDen={list};
  world.dataset.ngam='on';
  world.insertAdjacentHTML('beforeend',ngamDenPanel(state));
  village.tourLamps(list,()=>finishTour());
}
function finishTour(){
  if(!ngamDen)return;
  const world=main.querySelector('.village-world');
  world?.querySelector('.ngam-den-list')?.remove();
  if(world)delete world.dataset.ngam;
  ngamDen=null;
  modal(ngamDenClosing(state));
  dialog.querySelector('#ngam-title')?.focus({preventScroll:true});
}
window.addEventListener('keydown',event=>{
  if(ngamDen&&event.key==='Escape'){event.preventDefault();village?.endTour();}
});
// Chỉ tin là đã có tệp khi đọc lại được chính tệp ấy và nó giữ đủ từng chữ của bản đang dùng.
function checkExport(){
  const input=document.createElement('input');
  input.type='file';input.accept='.json,application/json';
  input.addEventListener('change',async()=>{
    const file=input.files[0],say=text=>{const box=dialog.querySelector('[data-error]');if(box)box.textContent=text;};
    if(!file)return;
    const main=kho.getItem(SAVE_KEY),wanted=new Blob([main??'']);
    exported=null;
    try{
      if(main===null||file.size!==wanted.size||await file.text()!==await wanted.text())
        return say('Tệp “'+file.name+'” không khớp với tiến trình hiện tại nên chưa thể thay. Chưa có gì thay đổi. Hãy tải lại rồi chọn đúng tệp vừa tải.');
    }catch{return say('Không đọc được tệp vừa chọn. Chưa có gì thay đổi. Hãy tải lại rồi chọn đúng tệp vừa tải.');}
    exported=main;
    say('Đã đối chiếu: tệp “'+file.name+'” giữ đủ tiến trình hiện tại. Hãy cất kỹ tệp này, rồi bấm Xác nhận khôi phục.');
  });
  input.click();
}
function download(raw,name) {
  if (raw===null) return notify('Chưa có bản sao này.');
  const url=URL.createObjectURL(new Blob([raw],{type:'application/json'}));
  const link=document.createElement('a');
  link.href=url;
  link.download=name;
  link.click();
  setTimeout(()=>URL.revokeObjectURL(url),1000);
}
function navigate(next) {
  if(next==='grove'||screen==='grove'||!Object.hasOwn(views,next))return;
  if(next!=='focus')focusUI.rite=false;
  if(state.profile&&(screen==='home'&&inWorldPanel(next)||screen==='explore'&&trailPanel(next)))return showWorldPanel(next);
  if(worldDialog.open) worldDialog.close();
  openPanel='';
  if(next==='home')walkPosition=undefined;
  screen=next;
  render();
  main.querySelector('h1')?.setAttribute('tabindex','-1');
  main.querySelector('h1')?.focus({preventScroll:true});
  window.scrollTo(0,0);
  clearTimeout(chestTimer);
}
document.addEventListener('click',async event=>{
  const button=event.target.closest('[data-action]');
  if (!button) return;
  const {action,id,target,i,move}=button.dataset;
  sound(true);
  if (!['complete','turn','world-interact'].includes(action)) cue('click');
  const rect=button.getBoundingClientRect();
  const origin={x:rect.left+rect.width/2,y:rect.top+rect.height/2};
  const task=state.tasks.find(t=>t.id===id);
  switch(action) {
    case 'sword-robe-preview':
      if(!worldDialog.open||openPanel!=='character')return;
      Object.assign(profileUI,{avatar:'Thanh Vân',outfit:'swordrobe'});
      return changePreview('tab','looks','profile-tab');
    case 'path-preview':
      if(Object.hasOwn(cultivationTracks,id))changePreview('path',id,action);
      return;
    case 'path-lesson': {
      const {dataset}=button.closest('[data-scene-event],[data-path-site],[data-gear-site]')??{};
      const site=screen==='explore'?dataset?.sceneEvent:screen==='home'?dataset?.pathSite??dataset?.gearSite:'';
      if(!dialog.open||!dialog.contains(button)||!Object.hasOwn(cultivationTracks,id)||
        site!==target||target!==cultivationTracks[id].site||!pathProof(state,id))return;
      return modal(pathLesson(id));
    }
    case 'sword-transmission':
      if(!dialog.open||screen!=='explore'||!learnedPath(state,'sword')||
        button.closest('[data-scene-event]')?.dataset.sceneEvent!=='bladecliff')return;
      return modal('<article class="realm-dialog"><span class="eyebrow">DẤU KIẾM TRÊN VÁCH ĐÁ</span>'+
        '<h2>Thanh Phong Kiếm Truyền</h2><p>Ở dưới nét kiếm thứ ba có hàng chữ nhỏ. Người đi tuần qua bãi trúc để lại lời này cho đệ tử sau cùng.</p>'+
        '<p>“Thế kiếm còn khi người biết thu tay. Hãy giữ một hơi thở giữa hai nhịp. Có chỗ hở mới dốc cả đường kiếm.”</p>'+
        '<div class="row-actions"><button type="button" data-action="dao-visit">Vận khí theo Thanh Phong Kiếm Quyết</button>'+
        '<button type="button" data-action="close">Rời vách đá</button></div></article>');
    case 'path-lesson-trial':
      if(!dialog.open||screen!=='explore'||state.battle||state.groveBattle||
        button.closest('[data-path-lesson]')?.dataset.pathLesson!=='sword'||!pathProof(state,'sword'))return;
      return enterPathTrial('sword','patrol',true);
    case 'pathLearn':
      if(button.disabled||screen==='grove'||!dialog.open||button.closest('[data-path-lesson]')?.dataset.pathLesson!==id)return;
      button.disabled=true;
      if(await dispatch({type:action,id,site:target})){
        showWorldPanel('character','paths');
        changePreview('path',id,'path-preview');
      }else button.disabled=false;
      return;
    case 'pathSet':
      if(button.disabled||screen==='grove'||!worldDialog.open||openPanel!=='character')return;
      button.disabled=true;
      if(!await dispatch({type:action,id:id??''}))button.disabled=false;
      return;
    case 'path-trial':
      if(button.disabled||screen==='grove'||!worldDialog.open||openPanel!=='character'||
        state.battle||state.groveBattle||!Object.hasOwn(cultivationTracks,id))return;
      if(!Object.hasOwn(groveEncounters,profileUI.arena))return;
      return enterPathTrial(id,profileUI.arena);
    case 'dao-visit':
      if(screen==='grove')return;
      if(['forge','shrine'].includes(target)&&button.closest('[data-gear-site]')?.dataset.gearSite===target){
        await dispatch({type:'meetResident',id:target});
      }
      return showWorldPanel('character','dao');
    case 'daoLearn':
    case 'daoSet':
      if(button.disabled||!worldDialog.open||openPanel!=='character')return;
      button.disabled=true;
      if(!await dispatch({type:action,id:id??''}))button.disabled=false;
      return;
    case 'equip':
      if(button.disabled||screen==='grove')return;
      button.disabled=true;
      if(!await dispatch({type:'equip',id,wear:button.dataset.wear==='true'}))button.disabled=false;
      return;
    case 'gear-leave-grove': {
      if(screen==='grove'||button.disabled||!state.groveBattle)return;
      const site=button.closest('.gear-trader')?.dataset.gearSite;
      button.disabled=true;
      if(await dispatch({type:'groveLeave',id:state.groveBattle.id})){
        if(site&&dialog.open&&button.isConnected)showGearTrader(site);
      }else button.disabled=false;
      return;
    }
    case 'gear-trader':
    case 'gear-select':
    case 'gear-confirm': {
      const trader=button.closest('[data-gear-site]');
      if(screen!=='home'||button.disabled||!dialog.open||!dialog.contains(trader)||trader.dataset.gearSite!==target)return;
      if(action!=='gear-confirm')return showGearTrader(target,id);
      button.disabled=true;
      if(await dispatch({type:'gearAcquire',id,site:target},undefined,origin)){
        if(dialog.open&&trader.isConnected)showGearTrader(target);
      }else button.disabled=false;
      return;
    }
    case 'realm-skip': return finishRitual();
    case 'realm-stage-visit':
      if(screen==='grove')return;
      if(worldDialog.open)worldDialog.close();
      return modal(realmRite(state,true));
    case 'realmAdvance':
      if(button.disabled||!dialog.open||screen==='grove')return;
      button.disabled=true;
      if(!await dispatch({type:action,stage:Number(i)},'home'))button.disabled=false;
      return;
    case 'realm-visit':
      if(screen==='grove')return;
      if(worldDialog.open)worldDialog.close();
      return modal(realmRite(state));
    case 'realmTrace':
      if(await dispatch({type:action}))modal(realmRite(state));
      return;
    case 'realm-focus':
      if(dialog.open)dialog.close();
      focusUI.rite=true;
      return navigate('focus');
    case 'realm-martial':
      if(dialog.open)dialog.close();
      return navigate('martial');
    case 'martialLearn': return dispatch({type:action,id});
    case 'resident-event':
      if(!dialog.open||screen!=='home'||!pendingWith(state,target).includes(id))return;
      if(!eventRecord(state,id)&&!await dispatch({type:'encounterOpen',id,site:target}))return;
      if(dialog.open&&eventRecord(state,id))showEncounter(id,target);
      return;
    case 'grove-inheritance':
      if(!dialog.open||screen!=='explore'||button.disabled)return;
      button.disabled=true;
      if(await dispatch({type:'groveEnter',kind:'elite',origin:'sluice',expedition:true},'grove'))dialog.close();
      else button.disabled=false;
      return;
    case 'trail-atlas':
      if(screen==='explore')modal(explorationAtlas(state,walkPosition??trailEntry)+
        '<button type="button" data-action="close">Về lối dạo</button>');
      return;
    case 'explore-focus':
      if(!dialog.open||screen!=='explore')return;
      focusUI.rite=false;
      return showWorldPanel('focus');
    case 'encounter-choice': {
      const encounter=button.closest('[data-scene-event]');
      if(!dialog.open||!dialog.contains(encounter)||button.disabled||encounter.hasAttribute('aria-busy'))return;
      encounter.setAttribute('aria-busy','true');
      button.disabled=true;
      const saved=await dispatch({type:'encounterChoose',id,node:button.dataset.node,choice:move,site:target},undefined,origin);
      const current=eventRecord(state,id);
      if(saved&&dialog.open&&dialog.contains(encounter)&&current)
        showEncounter(id,target,{resolved:current.trail.at(-1)?.choice===move});
      else{
        encounter.removeAttribute('aria-busy');
        button.disabled=false;
      }
      return;
    }
    case 'destiny-refresh':
    case 'destinyGather': {
      if(!dialog.open||screen!=='explore'||dialog.querySelector('[data-scene-event]')?.dataset.sceneEvent!==id)return;
      button.disabled=true;
      if(action==='destiny-refresh'||await dispatch({type:action,id,site:'forest'}))showEncounter(id,'forest');
      else button.disabled=false;
      return;
    }
    case 'destinyUse': return screen!=='grove'&&dispatch({type:action,id});
    case 'destiny-backup': return download(kho.getItem(PRE_DESTINY_BACKUP),'thien-menh-truoc-0.3.7.json');
    case 'equipment-backup': return download(kho.getItem(PRE_EQUIPMENT_BACKUP),'thien-menh-truoc-0.3.8.json');
    case 'paths-backup': return download(kho.getItem(PRE_PATHS_BACKUP),'thien-menh-truoc-0.4.0.json');
    case 'dao-backup': return download(kho.getItem(PRE_DAO_BACKUP),'thien-menh-truoc-0.3.9.json');
    case 'exploration-backup': return download(kho.getItem(PRE_EXPLORATION_BACKUP),'thien-menh-truoc-0.3.4.json');
    case 'plans-backup': return download(kho.getItem(PRE_PLANS_BACKUP),'thien-menh-truoc-0.3.3b.json');
    case 'grove-backup': return download(kho.getItem(PRE_GROVE_BACKUP),'thien-menh-truoc-thanh-truc-lam.json');
    case 'combat-backup': return download(kho.getItem(PRE_COMBAT_BACKUP),'thien-menh-truoc-0.3.6.json');
    case 'grove-rest': return ['home','map'].includes(screen)&&dispatch({type:'groveRest'});
    case 'grove-remedy': return screen!=='grove'&&dispatch({type:'groveRemedy'});
    case 'nav': return navigate(target);
    case 'grove-practice':
    case 'grove-challenge':
    case 'grove-enter':
      if(button.disabled||screen!=='map'&&!(screen==='explore'&&action==='grove-enter'))return;
      button.disabled=true;
      if(!await dispatch({type:'groveEnter',kind:id,practice:action==='grove-practice',expedition:true,
        origin:screen==='explore'?'trail':undefined},'grove'))button.disabled=false;
      return;
    case 'place-panel': return showWorldPanel(target);
    case 'close-world': return worldDialog.close();
    case 'world-interact': return village?.interact();
    case 'world-close': return setCameraView(cameraView==='close'?'normal':'close');
    case 'world-scenic': return toggleScenic();
    case 'world-zoom': return village?.changeZoom(Number(i));
    case 'character': return showWorldPanel('character');
    case 'dismiss-evolution':
      button.closest('.evolution-notice')?.remove();
      village?.dismissReward();
      return;
    case 'profile-tab': return changePreview('tab',id,action);
    case 'profile-avatar': return changePreview('avatar',id,action);
    case 'profile-outfit': return changePreview('outfit',id,action);
    case 'profile-pose': return changePreview('pose',id,action);
    case 'profile-apply':
      if(openPanel==='character'){
        await dispatch({type:'appearance',avatar:profileUI.avatar,outfit:profileUI.outfit},null,origin);
        worldDialog.querySelector('[data-action="profile-tab"][data-id="looks"]')?.focus({preventScroll:true});
      }
      return;
    case 'focus-done':
      return dispatch({type:'complete',id,thread:{day:button.dataset.day,title:button.dataset.title}},null,origin);
    case 'focus-again':{
      const row=focusThreads(state).find(r=>r.task.id===id&&r.day===button.dataset.day);
      const form=button.closest('.cultivation').querySelector('[data-form="focus"]');
      if(!row||!form)return render();
      focusUI.task=id;
      form.elements.task.value=id;
      form.elements.minutes.value=row.minutes;
      form.querySelector('[value="pomodoro"]').checked=true;
      updatePresets(form.elements.minutes);
      updateClock();
      form.querySelector('[type="submit"]').focus();
      return;
    }
    case 'focus-for':
      focusUI.task=id;
      return navigate('focus');
    case 'focus-practice':
      return openTaskForm(undefined,['','Học tập','Sức khỏe','Tinh thần'][Number(i)]);
    case 'focus-preset':{
      const input=document.querySelector('#focus-minutes');
      input.value=i;
      updateClock();
      updatePresets(input);
      return;
    }
    case 'focus-quiet':
      focusUI.quiet=!focusUI.quiet;
      button.closest('.cultivation').dataset.quiet=String(focusUI.quiet);
      button.textContent=focusUI.quiet?'Hiện điều khiển':'Ẩn điều khiển';
      button.setAttribute('aria-pressed',String(focusUI.quiet));
      return;
    case 'focus-result-close':
      focusUI.result='';
      village?.dismissReward();
      button.closest('.cultivation-result')?.remove();
      return;
    case 'focus-discard':
      return modal('<h2>Bỏ phiên này?</h2><p>Thời gian của phiên chưa được ghi vào tiến trình.</p><form data-form="focus-discard" data-id="'+esc(id)+'"><div class="row-actions"><button class="primary">Bỏ phiên</button><button type="button" data-action="close">Quay lại</button></div></form>');
    case 'journey-tab': return switchJourney(id);
    case 'journey-week':
      planning.week=i==='0'?null:shiftDay(planning.week??mondayOf(new Date()),7*Number(i));
      return switchJourney('week');
    case 'task-plan':
      if(task)modal(planDetails(state,task,button.dataset.week));
      return;
    case 'undoWork':
      if(await dispatch({type:action,id},null,origin)){
        const viewed=state.tasks.find(t=>t.id===target);
        if(viewed)modal(planDetails(state,viewed,button.dataset.week));
      }
      return;
    case 'copyWeek':
    case 'carryWeek':
      if(await dispatch({type:action,id,week:button.dataset.week})){
        planning.week=shiftDay(button.dataset.week,7);
        switchJourney('week');
      }
      return;
    case 'plan-rest': return modal(restForm());
    case 'new-group': return modal(groupForm());
    case 'rest-remove': return dispatch({type:action,from:button.dataset.from,to:button.dataset.to});
    case 'add': return openTaskForm();
    case 'edit': if(task)openTaskForm(task); return;
    case 'close': return dialog.close();
    case 'day-open':
      if(dialog.open)dialog.close();
      journeyTab='today';
      return navigate('tasks');
    case 'day-alt': {
      const {source}=button.dataset,field=(button.closest('dialog')??main).querySelector('[data-day-line]');
      if(!dayUI.alts.delete(source))dayUI.alts.add(source);
      if(field){drawDraft(field);field.focus({preventScroll:true});}
      return;
    }
    case 'day-undo': {
      const back=dayUI.undo?.action;
      if(back)await dispatch(back);
      return;
    }
    case 'day-move': {
      const to=button.dataset.to;
      return moveTasks([{id,to:to==='today'?today():to==='tomorrow'?shiftDay(today(),1):to}]);
    }
    case 'day-tomorrow': {
      if(dialog.open)dialog.close();
      journeyTab='today';dayUI.shelves['Ngày mai']=true;
      await navigate('tasks');
      const shelf=document.querySelector('.day-tomorrow');
      shelf?.scrollIntoView({block:'center'});
      return shelf?.querySelector('summary').focus({preventScroll:true});
    }
    case 'day-first-next': return dispatch({type:'dayFirst',id,day:button.dataset.day});
    case 'day-diary': modal(diaryForm(state));return dialog.querySelector('textarea').focus();
    case 'day-rest-tomorrow': return moveTasks(leftToday(state,planDay(state)).map(id=>({id,to:shiftDay(today(),1)})));
    case 'day-rest': return dispatch({type:'rest',minutes:5});
    case 'day-held-done':
      for(const t of shelves(state).left.filter(t=>itemOf(state,t.id)?.at!=null&&modeOf(t)==='check'))if(!await dispatch({type:'dayDone',id:t.id}))return;
      return;
    case 'day-no-rest': return dispatch({type:'dayRest',today:false});
    case 'day-move-all': return moveTasks(shelves(state).left.filter(t=>itemOf(state,t.id)?.at==null).map(t=>({id:t.id,to:button.dataset.to===''?'':today()})));
    case 'day-relief': return moveTasks(JSON.parse(button.dataset.moves),true);
    case 'dayLate': return dispatch({type:action,end:Number(button.dataset.end)});
    case 'dayPace': return dispatch({type:action,on:button.dataset.on==='1'});
    case 'day-edit':
      if(task){modal(editForm(state,task));formGuards.set(dialog.querySelector('form'),guardFor(state,[id]));dialog.querySelector('textarea').focus();}
      return;
    case 'day-steps':
      if(worldDialog.open||screen==='tasks'){dayUI.shelves.all=true;return switchJourney('today');}
      return navigate('tasks');
    case 'dayStart':
      if(dialog.open)dialog.close();
      if(!await takeClock())return navigate('focus');
      if(state.timer?.linked&&sleptThrough(state.timer)){
        if(state.timer.status!=='review')await dispatch({type:'focusEnd',id:state.timer.id});
        return navigate('focus');
      }
      return dispatch({type:action,id},null,origin);
    case 'dayStop':
    case 'dayDone': {
      // Phiên có khoảng máy ngủ thì để người chơi tự xác nhận số phút trước.
      if(state.timer?.linked?.id===id&&!await takeClock())return navigate('focus');
      const t=state.timer,gap=t?.linked?.id===id&&sleptThrough(t);
      if(gap){
        if(t.status!=='review')await dispatch({type:'focusEnd',id:t.id});
        return navigate('focus');
      }
      return dispatch({type:action,id,guard:guardFor(state,[id])},null,origin);
    }
    case 'story': return openStory();
    case 'story-index': modal(storyIndex(state));dialog.classList.add('reading');return dialog.querySelector('#story-title')?.focus({preventScroll:true});
    case 'story-read': return openChapter(id);
    case 'tkc':
      modal(tangKinhCac(state));dialog.classList.add('reading');
      return dialog.querySelector('#tkc-title')?.focus({preventScroll:true});
    case 'cp-open': return openCongPhap(id);
    case 'cp-later': {const at=seenEra();dialog.close();return dispatch({type:'cpSeen',id},undefined,undefined,undefined,at);}
    case 'cp-practice':
    case 'cp-unpractice':
      if(await dispatch({type:action==='cp-practice'?'cpPractice':'cpUnpractice',id}))refreshCongPhap(id);
      return;
    case 'cp-focus': dialog.close();return navigate('focus');
    case 'cp-journal': dialog.close();journeyTab='journal';return navigate('tasks');
    case 'ngam-den': return startNgamDen();
    case 'ngam-skip': return village?.endTour();
    case 'ngam-done': {const at=seenEra();dialog.close();return dispatch({type:'ngamDen',line:''},undefined,undefined,undefined,at);}
    case 'reveal':
      modal(chestContent(id,true));
      dialog.querySelector('button').focus({preventScroll:true});
      cue('chest');
      return;
    case 'delete':
      modal('<h2>Xóa mục tiêu</h2><p>Xóa “'+esc(task?.title)+'”? Phần thưởng đã ghi nhận vẫn được giữ.</p><form data-form="delete" data-id="'+esc(id)+'"><div class="row-actions"><button class="primary">Xác nhận xóa</button><button type="button" data-action="close">Hủy</button></div></form>');
      formGuards.set(dialog.querySelector('form'),guardFor(state,[id]));
      return;
    case 'advance':
    case 'decrease':
      if(!task)return;
      return modal('<h2>'+(action==='advance'?'Ghi tiến độ':'Giảm tiến độ')+'</h2><p>'+esc(task.title)+'</p><form data-form="'+action+'" data-id="'+esc(id)+'"><label>'+
        (modeOf(task)==='percent'?'Số điểm phần trăm':inHours(task)?'Số giờ':task.unit?'Số '+esc(task.unit):'Số đơn vị')+
        '<input name="amount" type="number" min="'+(inHours(task)?'0.016666':'1')+'" step="'+(inHours(task)?'any':'1')+'" max="'+(inHours(task)?task.target/60:task.target)+'" value="'+(inHours(task)?Math.min(1,task.target/60):1)+'" required></label><div class="row-actions"><button class="primary">Xác nhận</button><button type="button" data-action="close">Hủy</button></div></form>');
    case 'import': return picker.click();
    case 'export':
      download(JSON.stringify(state,null,2),'thien-menh-'+today()+'.json');
      markBackupSeen();
      return;
    case 'vault-retry': return location.reload();
    case 'vault-seen': kho.notice='';return showBackupAlert();
    case 'backup-seen': return markBackupSeen();
    case 'backup-retry': {
      const kept=await kho.write(retryBackup);
      notify(kept?'Đã giữ một bản dự phòng của lúc này.':'Vẫn chưa đủ chỗ. Hãy xuất bản sao ra tệp.');
      return render();
    }
    case 'raw':
      return download(kho.getItem(SAVE_KEY),'thien-menh-du-lieu.json');
    case 'raw-check': return checkExport();
    case 'recover':
    case 'copy-save': {
      const copy=localCopies().find(c=>c.id===id);
      if(!copy)return notify('Bản này không còn trên trình duyệt.');
      return action==='recover'?askRestore(copy.raw,'Bản được chọn'):download(copy.raw,'thien-menh-'+id+'-'+(copy.day??today())+'.json');
    }
    case 'copy-drop': {
      const copy=localCopies().find(c=>c.id===id);
      if(!copy)return notify('Bản này không còn trên trình duyệt.');
      picker.pendingDrop=copy;
      return modal('<h2>Bỏ bản cũ</h2><p>'+describeCopy(copy)+'.</p><p>Bản này sẽ bị xóa hẳn khỏi trình duyệt. Nếu còn cần, hãy tải về trước. Tiến trình đang dùng không bị ảnh hưởng.</p><form data-form="copy-drop"><div class="row-actions"><button class="primary">Xóa bản này</button><button type="button" data-action="copy-save" data-id="'+copy.id+'">Tải về</button><button type="button" data-action="close">Hủy</button></div></form>');
    }
    case 'damaged-save': return download(damaged(kho),'thien-menh-ban-hong.json');
    case 'damaged-drop':
      picker.pendingDamaged=damaged(kho);
      return modal('<h2>Bỏ bản hỏng</h2><p>Bản lưu hỏng sẽ bị xóa hẳn khỏi trình duyệt này. Tiến trình đang dùng không bị ảnh hưởng.</p><form data-form="damaged-drop"><div class="row-actions"><button class="primary">Xóa bản hỏng</button><button type="button" data-action="close">Hủy</button></div></form>');
    case 'legacy-backup': return download(kho.getItem(LEGACY_BACKUP),'thien-menh-truoc-0.2.7.json');
    case 'morning': return morning(kho)?download(morning(kho),'thien-menh-du-phong-'+backupDay(kho)+'.json'):notify('Trình duyệt này chưa có bản dự phòng nào.');
    case 'previous': return download(previous(kho),'thien-menh-truoc-khi-nhap.json');
    case 'hours-toggle': return dispatch({type:'hours-toggle'});
    case 'hours-forget': {
      const count=Object.values(state.grants).filter(g=>g.hour!==undefined).length;
      if(!count)return;
      return modal('<h2>Xoá giờ đã ghi</h2><p>Xoá giờ của '+count+' lần hoàn thành? Việc đã làm, EXP và mọi thứ khác vẫn giữ nguyên.</p><form data-form="hours-forget"><div class="row-actions"><button class="primary">Xoá giờ đã ghi</button><button type="button" data-action="close">Hủy</button></div></form>');
    }
    default: return dispatch({type:action,id,i:Number(i),move},null,origin);
  }
});
document.addEventListener('change',event=>{
  const arena=event.target;
  if(arena.matches?.('[data-path-arena]')&&worldDialog.open&&openPanel==='character'&&Object.hasOwn(groveEncounters,arena.value)){
    profileUI.arena=arena.value;
    return;
  }
  const {pref,martialSlot,bagKind,bagSort}=event.target.dataset;
  if(bagKind!==undefined||bagSort!==undefined){
    const key=bagKind!==undefined?'kind':'sort';
    const choices=key==='kind'?bagKinds:bagSorts;
    if(!Object.hasOwn(choices,event.target.value))return;
    bagFilters[key]=event.target.value;
    const area=worldDialog.open?worldDialog:main;
    if(worldDialog.open&&openPanel==='bag')drawWorldPanel();
    else if(screen==='bag')render();
    area.querySelector('[data-bag-'+key+']')?.focus({preventScroll:true});
    return;
  }
  if(martialSlot!==undefined&&screen==='martial'){
    const slot=Number(martialSlot),id=event.target.value;
    void dispatch({type:'martialSlot',slot,id}).then(()=>{
      main.querySelector('[data-martial-slot="'+slot+'"]')?.focus({preventScroll:true});
    });
    return;
  }
  if (pref) {
    prefs=normalizePrefs({...prefs,[pref]:event.target.type==='checkbox'?event.target.checked:pref==='volume'?Number(event.target.value):event.target.value});
    try { localStorage.setItem(PREF_KEY,JSON.stringify(prefs)); }
    catch (error) { notify(errorMessage(error)); }
    applyGraphics(prefs);
    setWorldTime(new Date(),prefs);
    sound(true);
  }
  if(event.target.hasAttribute('data-day-rest')){void dispatch({type:'dayRest',rest:event.target.value?event.target.value.split(',').map(Number):false});return;}
  if(event.target.hasAttribute('data-day-end')){void dispatch({type:'dayClose',end:Number(event.target.value)});return;}
  if(event.target.name==='task'&&event.target.closest('[data-form="focus"]'))updateClock();
  if(event.target.hasAttribute('data-journey-filter')){
    const value=event.target.value;
    planning.filter=Object.hasOwn(horizons,value)?value:'all';
    switchJourney('goals');
    (worldDialog.open?worldDialog:main).querySelector('[data-journey-filter]')?.focus();
    return;
  }
  const taskEditor=event.target.closest('[data-form="task"]');
  if(taskEditor&&['period','mode','displayUnit','flow','goal','start','horizon'].includes(event.target.name))updateTaskForm(taskEditor,event.target.name);
});
function updatePresets(input){
  for(const item of input.closest('form').querySelectorAll('[data-action="focus-preset"]')){
    item.setAttribute('aria-pressed',String(item.dataset.i===input.value));
  }
}
document.addEventListener('input',event=>{
  if(event.target.id==='focus-minutes'){updateClock();updatePresets(event.target);}
  if(event.target.matches('[data-day-line]'))drawDraft(event.target);
});
// Enter ghi ngay, Shift+Enter xuống dòng. Bộ gõ đang ghép chữ thì Enter thuộc về bộ gõ.
document.addEventListener('keydown',event=>{
  if(event.key!=='Enter'||event.shiftKey||event.isComposing||event.keyCode===229||!event.target.matches?.('[data-day-line]'))return;
  event.preventDefault();
  event.target.form.requestSubmit();
});
document.addEventListener('toggle',event=>{
  const shelf=event.target.dataset?.shelf;
  if(shelf)dayUI.shelves[shelf]=event.target.open;
  if(event.target.open&&event.target.matches('.day-more'))
  {
    for(const other of document.querySelectorAll('.day-more[open]'))if(other!==event.target)other.open=false;
    event.target.querySelector('div').scrollIntoView({block:'nearest'});
  }
},true);
document.addEventListener('submit',async event=>{
  const form=event.target;
  const type=form.dataset.form;
  if (!type) return;
  event.preventDefault();
  sound(true);
  if (form.dataset.pending) return;
  form.dataset.pending='true';
  try {
    const values=new FormData(form);
    const id=form.dataset.id;
    if(type==='quick'){
      const text=String(values.get('title')??'').trim(),alts=altIndexes(text),wide=!!form.querySelector('#day-lines');
      if(!text)return;
      const at=seenEra();
      dayUI.text='';
      if(await dispatch({type:'dayAdd',text,alts},null,undefined,r=>({message:r.message,action:{type:'dayForget',ids:r.ids,guard:guardFor(r.state,r.ids)}}),at)){
        dayUI.alts.clear();
        if(wide)(worldDialog.open?worldDialog:main).querySelector('#day-lines')?.focus({preventScroll:true});
        else main.querySelector('#quick-title')?.focus({preventScroll:true});
      }else{
        // Màn có thể đã vẽ lại theo tiến trình khác trong lúc chờ: trả chữ về đúng ô.
        dayUI.text=text;
        const field=(worldDialog.open?worldDialog:main).querySelector(wide?'#day-lines':'#quick-title');
        if(field&&!field.value){field.value=text;drawDraft(field);}
      }
      return;
    }
    if(type==='day-edit'){
      const text=String(values.get('text')??'').trim();
      if(await dispatch({type:'dayEdit',id,text,guard:formGuards.get(form),alt:dayUI.alts.has(text),...(form.dataset.open==='true'?{keepDay:''}:{})})){
        dayUI.alts.clear();
        dialog.close();
      }
      return;
    }
    if(type==='cp-tool'){
      if(await dispatch({type:'cpTool',id,values:Object.fromEntries(values)}))refreshCongPhap(id);
      return;
    }
    if(type==='ngam'){
      const line=String(values.get('line')??'').trim();
      const at=seenEra();
      dialog.close();
      // Chưa ghi được thì mở lại, chữ còn nguyên.
      if(!await dispatch({type:'ngamDen',line},undefined,undefined,undefined,at)&&!dialog.open&&dialog.contains(form))dialog.showModal();
      return;
    }
    const data=type==='task'?taskFormValues(values,!id):Object.fromEntries(values);
    if (type==='restore') {
      try {
        state=await kho.write(luu=>restore(luu,picker.pendingBackup,{exported}),{era:picker.pendingEra});
        // Chính người chơi vừa đổi tiến trình ở cửa sổ này: không có gì để hỏi lại, trừ chữ còn gõ dở cho tiến trình trước.
        followEra();
        // Bản trước đó không còn chỗ trong trình duyệt thì phải nói đúng là nó chỉ còn trong tệp.
        const gone=exported!==null&&!copies(kho).some(c=>c.raw===exported);
        exported=null;
        picker.pendingBackup=null;
        failed=false;
        dialog.close();
        navigate('home');
        sound();
        notify('Đã khôi phục tiến trình.'+(gone?' Bản trước đó chỉ còn trong tệp bạn vừa đối chiếu, hãy giữ tệp ấy.':localCopies().length?' Các bản cũ còn trong Cài đặt.':''));
      } catch (error) {
        if(error.moved){
          await catchUp();
          return askRestore(picker.pendingBackup,picker.pendingFrom,'Tiến trình đang dùng vừa đổi. Chưa có gì được khôi phục. Hãy xem lại thông tin ở trên rồi xác nhận.');
        }
        dialog.querySelector('[data-error]').textContent=errorMessage(error);
        const kept=error.needsExport&&dialog.querySelector('[data-kept]');
        if(kept)kept.textContent='Trình duyệt không còn chỗ giữ bản này. Nếu khôi phục, nó chỉ còn trong tệp bạn tải ra.';
        if(error.needsExport)for(const step of dialog.querySelectorAll('[data-needs-export]'))step.hidden=false;
      }
      return;
    }
    if(type==='copy-drop'){
      // Tab khác có thể đã thay bản ở ô này: chỉ bỏ đúng bản đã hiện trong hộp thoại.
      await kho.write(luu=>{const {id,raw}=picker.pendingDrop;if(copies(luu).some(c=>c.id===id&&c.raw===raw))dropCopy(luu,id);});
      dialog.close();
      return render();
    }
    if(type==='damaged-drop'){
      // Cửa sổ khác có thể đã thay phần hỏng: chỉ bỏ đúng phần đã hiện lúc hỏi.
      const same=await kho.write(luu=>{const same=damaged(luu)===picker.pendingDamaged;if(same)dropDamaged(luu);return same;});
      dialog.close();
      if(!same)notify('Phần dữ liệu hỏng vừa đổi nên chưa bỏ gì. Hãy xem lại trong Cài đặt.');
      return render();
    }
    const amount=['advance','decrease'].includes(type)?enteredAmount(state.tasks.find(task=>task.id===id)??{},data.amount):undefined;
    const action=({
      'realm-breakthrough':{type:'realmBreakthrough',insight:data.insight},
      create:{type,...data}, task:{type:id?'edit':'add',id,data,guard:formGuards.get(form)}, delete:{type,id,guard:formGuards.get(form)},
      advance:{type:'complete',id,amount}, decrease:{type:'undo',id,amount},
      focus:{type:'focusStart',minutes:data.minutes,mode:data.mode,rest:data.rest,task:data.task},rest:{type,minutes:data.minutes},
      'focus-confirm':{type:'focusConfirm',id,extra:data.extra},'focus-discard':{type:'focusCancel',id},
      'focus-rest-adjust':{type:'focusRestAdjust',id,minutes:data.minutes},
      'martial-auto':{type:'martialAuto',mode:data.mode,allowed:values.getAll('allowed')},
      'hours-forget':{type:'hours-forget'},
      group:{type,...data},'rest-plan':{type,...data},diary:{type,...data}
    })[type];
    if(type==='task'&&!id){
      journeyTab=data.period==='long'?'goals':data.period==='weekly'?'week':
        ['weekdays','interval','monthly'].includes(data.period)?'habits':'today';
      if(data.period==='weekly')planning.week=data.weekStart??null;
      if(data.period==='long')planning.filter='all';
    }
    const inScene=screen==='home'||screen==='explore';
    const next=type==='realm-breakthrough'?'home':type==='task'&&!inScene?'tasks':null;
    if (await dispatch(action,next)) {
      const wasOpen=dialog.open;
      if (wasOpen) dialog.close();
      if(type==='task'&&inScene&&(!worldDialog.open||focusUI.practice))showWorldPanel('tasks');
    }
  } finally { delete form.dataset.pending; }
});
picker.addEventListener('change',async()=>{
  const file=picker.files[0];
  picker.value='';
  if (!file) return;
  // Phải rộng hơn mọi tệp trò chơi có thể xuất ra: đã xuất được thì phải nhập lại được. Chỉ chặn tệp chọn nhầm quá lớn.
  if (file.size>200*1024*1024) return notify('Tệp này lớn hơn 200 MB nên không phải bản sao của Thiên Mệnh.');
  try {
    askRestore(await file.text(),'Tệp “'+esc(file.name)+'”');
  } catch (error) { notify(errorMessage(error)); }
});
window.addEventListener('storage',event=>{
  if (event.key===PREF_KEY||event.key===null) {
    prefs=readPrefs(localStorage);
    applyGraphics(prefs);
    setWorldTime(new Date(),prefs);
    sound();
    for(const el of document.querySelectorAll('[data-pref]')){
      if(el.type==='checkbox')el.checked=prefs[el.dataset.pref];
      else el.value=prefs[el.dataset.pref];
    }
  }
  if (event.key===SAVE_KEY||event.key===null) void kho.check().catch(()=>{});
});
async function pulse() {
  const now=new Date();
  if(!document.hidden)showBackupAlert();
  if(!document.hidden && now.getHours()!==lastHour) {
    lastHour=now.getHours();
    setWorldTime(now,prefs);
    sound();
  }
  if(!document.hidden && today()!==localDay) {
    localDay=today();
    if(['home','tasks','focus'].includes(screen))render();
  }
  if(!document.hidden)refreshDay();
  updateClock();
  const timer=state.timer,stamp=now.getTime();
  if(failed||ticking||!timer)return;
  const gap=stamp-(timer.at??stamp);
  const due=!timer.status||focusRunning(timer)&&(gap>MAX_GAP_MS||timer.phase==='rest'&&stamp>=timer.end||
    timer.owner===focusUI.client&&(gap<0||gap>=CHECKPOINT_MS||stamp>=timer.end));
  if(!due)return;
  ticking=true;
  try{
    const next=await kho.write(luu=>{
      const live=read(luu);
      if(!live.profile||live.timer?.id!==timer.id)return live;
      const r=apply(live,{type:'tick',id:timer.id,client:focusUI.client},new Date());
      if(r.state!==live)write(luu,r.state,{from:live});
      return r.state;
    });
    const statusChanged=state.timer?.id!==next.timer?.id||state.timer?.status!==next.timer?.status;
    state=next;
    if(statusChanged){
      focusUI.quiet=false;
      clockDirty=document.hidden;
      if(!document.hidden){
        render();
        sound();
        if(next.timer?.status==='review'&&!next.timer.uncertain)cue('focusBell');
      }
    }
  }catch(error){if(!document.hidden)notify(errorMessage(error));}
  finally{ticking=false;}
}
window.addEventListener('pagehide',()=>{
  const {timer}=state;
  // Kỳ nghỉ không cần tab nào giữ: đóng tab đi nghỉ thì giờ nghỉ vẫn trôi.
  if(!focusRunning(timer)||timer.phase==='rest'||timer.owner!==focusUI.client)return;
  const at=new Date();
  const commit=luu=>{
    const live=read(luu);
    if(live.timer?.id!==timer.id||live.timer.owner!==focusUI.client||!focusRunning(live.timer))return;
    const next=apply(live,{type:'focusPause',id:timer.id,client:focusUI.client},at).state;
    if(next!==live)write(luu,next,{from:live});
  };
  // Trang đang đóng: kịp thì ghi, không kịp thì phiên thành đoạn chờ xác nhận khi mở lại.
  void kho.write(commit).catch(()=>{});
});
window.addEventListener('pageshow',event=>{
  if(event.persisted){dayUI.client=focusUI.client=crypto.randomUUID();void kho.refresh().catch(()=>{}).then(pulse);}
});
document.addEventListener('visibilitychange',()=>{
  applyGraphics(prefs);
  sound();
  if (document.hidden) {
    for (const effect of document.querySelectorAll('.reward-flight')) {
      for (const animation of effect.getAnimations()) animation.cancel();
    }
  } else {
    if(clockDirty){clockDirty=false;render();}
    void kho.refresh().catch(()=>{});
    void pulse();
  }
});
watchMotion(()=>applyGraphics(prefs));
applyGraphics(prefs);
sync();
void pulse();
setInterval(()=>{if(!document.hidden||state.timer)void pulse();},500);
remind();
setInterval(remind,10000);
