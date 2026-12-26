import {forkStress,forkRescueCommit} from '../game/fork-stress.js';
import {forkStressResult} from './fork-stress.js';
import {carryView} from '../game/noi-tiep.js';
import {carryResult} from './noi-tiep.js';
import {giapCotLucSample,gclCompareSample} from '../game/giap-cot-luc-sample.js';
import {durationStress} from '../game/bien-do.js';
import {stressResult} from './bien-do.js';
import {nhanThemSample} from '../game/nhan-them-sample.js';
import {receiveView} from '../game/nhan-them.js';
import {inboxView} from '../game/unplanned-preview.js';
import {inboxResult} from './ban-hom-nay.js';
import {receiveResult} from './nhan-them.js';
import {boardDate,boardOptions} from '../game/ban-hom-nay.js';
import {giuNgaSample,giuNgaSplitSample} from '../game/giu-nga-sample.js';
import {tuBietSucSample} from '../game/tu-biet-suc-sample.js';
import {dxSample} from '../game/diem-xoay-sample.js';
import {dxMarkup} from './diem-xoay.js';
import {dxView} from '../game/diem-xoay.js';
import {thuXaSample,thuXaDisruptionSample} from '../game/thu-xa-sample.js';
import {boardSample} from '../game/ban-hom-nay-sample.js';
import {newDeskSession,paintDesk} from './today-work-desk.js';
import {qmReviewRecommendation,qmReviewView,withoutQmReview} from '../game/quan-menh-review.js';
import {qmReviewCard,qmReviewEnrollment,qmReviewPanel} from './quan-menh-review.js';

import {quanMenhDoor,quanMenhPanel,readQuanMenhInput} from './quan-menh-week.js';
import {chapMenhEvent} from './chap-menh-plan.js';
import {openingSample} from '../game/vong-sample.js';
import {chapMenhInsight} from './chap-menh-insight.js';
import {formCompare,renderComparison} from './two-sources.js';
import {practiceRoute} from './practice-route.mjs';
const capacityRestEnabled=()=>new URLSearchParams(globalThis.location?.search||'').has('capacityRestResearch');
import {handoff} from './handoff-practice.mjs';
import {captureSketchFrame,sketchMarkup,setSketchMode} from './sketch-practice.js';
import {capacityPanel} from './capacity-research.js';
import {openRidge} from './ridge-opening.js';
import {projectedWayboard,enrollSave,claimSave,settleSave} from '../game/prospective-wayboard.js';
import {issueHallHearing} from '../game/public-hall-memory.js';
import {wayboardCanResume,wayboardRev} from '../game/public-wayboard-state.js';
import {consultationClick} from './vd-consult-direct.js';
import {completionBand} from './vd-completion.js';
import {transferRoute,transferDatesPanel} from './van-dao-transfer.js';
import {elderDuty,receivingElder} from '../game/van-dao-elder-duty.js';
import {wayboardLookMarkup} from './world/public-wayboard.js';
import {createReaderHost} from './world/reader-host.mjs';
import {movementFrame,villageStep} from './world/movement.js';
import {deskMarkup} from './world/van-dao-elder-duty.js';
import {places as villagePlaces} from './world/layout.js';
import {openVetCan} from './vd-forge-panel.js';
import {vdForgeRev,vdForgeScene,forgeContext} from '../game/vd-forge-native.js';
import {residentFollowPanel} from './van-dao-follow-resident.js';
import {ledgerPanel,ledgerConfirm,ledgerProps} from './van-dao-ledger.js';
import {stoneRev,stonePosition,stoneModel,stoneAmbient,stoneClockBack} from '../game/van-dao-stone.js';
import {stonePanel,handleStone,STONE_RADIUS} from './van-dao-stone.js';
import {ledgerRevision,ledgerStory,canCopyStone,ledgerClockBack} from '../game/van-dao-ledger.js';
import {createFollowController} from './van-dao-follow-controller.js';
import {followRevision} from '../game/van-dao-follow.js';
import {nativeFollowProjection as followProject} from '../game/van-dao-public-notice.js';
import {openWater} from './vd-water-panel.js';
import {vdWaterRev,waterBankProps} from '../game/van-dao-water.js';
import {flowChoices,flowToken,flowView,linkedCount} from '../game/van-dao-flow.js';
import {button,button as markupButton} from './markup.js';
import {openKhe} from './van-dao-khe.js';
import {handleStall} from './van-dao-world.js';
import {stallRev,stallScene} from '../game/van-dao-world.js';
import {cueView} from '../game/van-dao-cue.js';
import {oldPageMarkup,tiltOldPage,revealOldMemory} from './van-dao-old-page.js';
import {elderMemoryAtShop} from '../game/encounter-data.js';
import {publicOpening,samePublicAction} from '../game/public-opportunity.js';
import {publicOpportunityMarkup} from './public-opportunity.js';
import {tcActions,thienCoView} from '../game/thien-co.js';
import {handleWorld,worldPanel} from './thien-co-world.js';
import {worldEvidence,worldRev} from '../game/thien-co-world.js';
import {contextForm,methodsForm,planForm,reviewForm,dataForm,thienCoExport} from './thien-co.js';
import {cultivationUnlock,handleCultivation} from './tu-than-cultivation.js';
import {captureTask} from '../game/tu-than-planning.js';
import {planningClick,planningSubmit,planningInput,holdCaptureFocus,resetCapture,captureBusy} from './tu-than-planning.js';
import {echoPanel} from './tu-than-echo.js';
import {learnedPath,pathProof} from '../game/cultivation-paths.js';
import {avatars,cultivationTracks,explorationPlaces,groveEncounters} from '../game/content.js';
import {pathLesson} from './cultivation-paths.js';
import {grovePractice} from '../game/grove-ledger.js';
import {explorationAtlas,groveAtlas,locateTraveler} from './exploration-map.js';
import {trailEntry} from '../game/trail-layout.js';
import {returnedHermit} from '../game/relationships.js';
import {explorationGuest} from './world/layout.js';
import {encounterDialog,quietDialog,trailVitals,visibleSpots} from './exploration.js';
import {chronicleOf,eventRecord,knownClues,pendingWith} from '../game/exploration.js';
import {mountGroveWalk} from './grove/walk.js';
import {realmRank} from '../game/realms.js';
import {realmReel,realmRite} from './realms.js';
import {groveRemedyCount,groveSetup} from './grove/setup.js';
import {mountGrove} from './grove/scene.js';
import {activeWeapon,character} from '../game/character.js';
import {bagKinds,bagSorts} from './bag.js';
import {gearTrader} from './gear-trader.js';
import {CHECKPOINT_MS,MAX_GAP_MS,focusRunning,timerDisplay,canLinkFocus} from '../game/focus.js';
import {clockText,updateFocusPreview} from './cultivation.js';
import {journeyTabs} from './journey.js';
import {enteredAmount,inHours,planDetails} from './journey-plans.js';
import {forwardView,forwardPanel,forwardToken} from './van-dao-flow-forward.js';
import {groupForm,restForm,taskFormValues,updateTaskForm,mountGoalPreview,destinationAcknowledgment,assertDestinationAcknowledgment} from './journey-forms.js';
import {available,current,horizons,modeOf,mondayOf,shiftDay,today} from '../game/tasks.js';
import {outfitFits,outfitOf,positionIdentity} from '../game/identity.js';
import {profileSelection} from './profile.js';
import {climate} from './world/climate.js';
import {apply,fresh} from '../game/engine.js';
import {LEGACY_BACKUP,PRE_COMBAT_BACKUP,PRE_DAO_BACKUP,PRE_DESTINY_BACKUP,PRE_EQUIPMENT_BACKUP,PRE_EXPLORATION_BACKUP,PRE_GROVE_BACKUP,PRE_PATHS_BACKUP,PRE_PLANS_BACKUP,previous,read,restore,SAVE_KEY,write} from '../game/storage.js';
import {characterPanel,esc,renderView,shell,taskForm,views,welcome,welcomeWork} from './views.js';
import {configureAudio,cue} from './audio.js';
import {PREF_KEY,normalizePrefs,readPrefs} from './preferences.js';
import {actionEffects,animateMeters,applyGraphics,chestContent,evolutionNotice,progressionChanges,rewardReceipt,rewardChanges,rewardEffects,setWorldTime,watchMotion} from './effects.js';

import {createVillage,readPosition} from './world/scene.js';
import {chapterReader,congPhapPage,kyNgoReveal,ngamDenClosing,ngamDenPanel,storyIndex,tangKinhCac} from './tu-hanh.js';
import {lampCount,lampsShown,litOn,quickTaskData,slotOf} from '../game/tu-hanh.js';
import {CHAPTERS} from '../game/tu-hanh.js';
import {inWorldPanel,panelMarkup,placeMarkup} from './world/panels.js';

const main=document.querySelector('#main');
const dialog=document.querySelector('#dialog');
const worldDialog=document.querySelector('#village-panel');
let profileUI, journeyTab='today';
const planning={week:null,filter:'all'};
const bagFilters={kind:'all',sort:'name'};
const focusUI={client:crypto.randomUUID(),task:'',quiet:false,result:''};
const cultivating=()=>state.timer?.phase==='focus'&&focusRunning(state.timer);
let village, grove, groveId, walk, walkPosition, realmRitual, openPanel='', trackerOpen=!(typeof window.matchMedia==='function'&&window.matchMedia('(max-width: 760px)').matches), cameraView='normal', returnView='normal';
const toast=document.querySelector('#toast');
const workStatus=document.createElement('span');
workStatus.className='sr-only';workStatus.setAttribute('role','status');
toast.after(workStatus);
function workRecorded(message){workStatus.textContent=message;}
const picker=document.querySelector('#import');
let pathTrial;
const groveSession=()=>pathTrial??state.groveBattle;
let state=fresh(), screen='home', failed=false, localDay=today(), toastTimeout, ticking=false, clockDirty=false;
let prefs=readPrefs(localStorage), animationScreen='', lastHour=-1, chestTimer;
// Optional direct work entry is local to the same save, not a second profile.
const requestedView=new URLSearchParams(window.location?.search??'').get('view');
if(requestedView==='today'||prefs.startPage==='tasks'&&requestedView!=='village')screen='tasks';
const sound=(gesture=false)=>configureAudio({...prefs,...climate(prefs),muted:state.muted,cultivating:cultivating()},gesture);
const boardLockAvailable=()=>typeof navigator.locks?.request==='function';
const atomically=fn=>boardLockAvailable()?navigator.locks.request(SAVE_KEY,fn):fn();
// Transient editing drafts survive redraws from another tab or midnight.
let diaryDraft=null;
let quickFailures=[],quickPending=0;
const diaryBase=new WeakMap();
const taskBase=new WeakMap();
function transientDraft(){
  const container=worldDialog.open?worldDialog:main;
  const forms=[...container.querySelectorAll('form[data-tu-dirty="true"]:not([data-pending])')];
  return forms.map(form=>({type:form.dataset.form,id:form.dataset.id??'',day:form.dataset.day??localDay,
    ...(form.dataset.form==='diary'?{baseline:diaryBase.get(form)??form.querySelector('textarea')?.defaultValue??''}:{}),
    values:[...form.querySelectorAll('input[name],textarea[name],select[name]')].map(el=>({name:el.name,type:el.type,value:el.value,checked:el.checked}))}));
}
function restoreTransient(drafts){
  const container=worldDialog.open?worldDialog:main;
  for(const draft of drafts){
    const form=[...container.querySelectorAll('form[data-form]')].find(f=>f.dataset.form===draft.type&&(f.dataset.id??'')===draft.id);
    if(draft.type==='diary'&&draft.day!==today()){
      // Do not turn yesterday's text into today's diary entry. Keep an unsaved copy until the user discards it.
      diaryDraft={day:draft.day,text:draft.values.find(v=>v.name==='text')?.value??''};
      continue;
    }
    if(!form)continue;
    const isBhn=draft.type==='bhn-add';
    const oldTbs=draft.values.find(v=>v.name==='tbsEnrollStamp')?.value;
    const currentTbs=form.querySelector('[name="tbsEnrollStamp"]')?.value;
    const oldChecked=draft.values.some(v=>v.name==='tbsEnroll'&&v.checked);
    for(const v of draft.values){
      // Never copy the old permission into a re-rendered form. Only preserve
      // its checked box if the same consent grant is still current.
      if(isBhn&&v.name==='tbsEnrollStamp')continue;
      if(isBhn&&v.name==='tbsEnroll'&&(!currentTbs||oldTbs!==currentTbs))continue;
      const candidates=[...form.querySelectorAll('[name]')].filter(el=>el.name===v.name);
      if(v.type==='radio'||v.type==='checkbox'){const el=candidates.find(el=>el.value===v.value);if(el)el.checked=v.checked;}
      else if(candidates[0])candidates[0].value=v.value;
    }
    if(draft.type==='diary')diaryBase.set(form,draft.baseline);
    if(isBhn){
      form.closest('.bhn-quick-add').open=true;
      if(draft.values.some(v=>['plannedDay','deadlineDay'].includes(v.name)&&v.value)){const dates=form.querySelector('.bhn-dates');if(dates)dates.open=true;}
      if(oldChecked&&(!currentTbs||oldTbs!==currentTbs)){
        const box=form.querySelector('[name="tbsEnroll"]');if(box)box.checked=false;
        let status=form.querySelector('[data-tbs-draft-status]');
        if(!status){status=document.createElement('small');status.dataset.tbsDraftStatus='true';status.setAttribute('role','status');form.prepend(status);}
        status.textContent='Quyền Tự biết sức đã đổi. Việc chưa lưu vẫn còn đây; dấu cũ đã bỏ chọn. Bạn có thể ghi việc bình thường hoặc xác nhận lại.';
      }
    }
    form.dataset.tuDirty='true';
  }
  const editor=container.querySelector('form[data-form="diary"]');
  if(editor&&diaryDraft&&!editor.parentElement.querySelector('.tt-draft-note')){
    editor.insertAdjacentHTML('beforebegin','<details class="tt-draft-note panel block"><summary>Bản nháp chưa lưu ngày '+esc(diaryDraft.day)+'</summary><p>Bạn có thể sao chép thủ công. Không tự chuyển sang Nhật ký hôm nay.</p><textarea rows="3" readonly>'+esc(diaryDraft.text)+'</textarea><button type="button" data-action="tt-diary-discard-draft">Bỏ bản nháp</button></details>');
  }
}
const errorMessage=error=>error.name==='QuotaExceededError'?'Bộ nhớ trình duyệt đã đầy. Hãy xuất bản sao để giữ tiến trình.':error.message;
function notify(message) {
  if (!message) return;
  toast.textContent=message;
  clearTimeout(toastTimeout);
  toastTimeout=setTimeout(()=>{toast.textContent='';},4400);
}
const canStayInGrove=()=>pathTrial||grovePractice(state)||!!activeWeapon(state);
function render() {
  followController.invalidate();
  const restoreCapture=holdCaptureFocus(document.activeElement);
  const drafts=transientDraft();
  if(walk&&screen==='explore'&&!failed&&state.profile&&!state.battle){
    walk.update(visibleSpots(state,atReceivingBank()),cultivating());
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
  const quickInput=main.querySelector('#quick-title');
  const quickDraft=quickInput?.value??'';
  const quickSelection=document.activeElement===quickInput&&quickInput?[quickInput.selectionStart,quickInput.selectionEnd]:null;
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
  document.body.classList.toggle('at-tu-than-desk',(view==='tasks'||view==='focus')&&!failed);
  document.body.classList.toggle('at-trail',view==='explore'&&!failed);
  document.body.classList.toggle('at-village',view==='home'&&!failed);
  document.body.classList.toggle('at-grove',(view==='grove'||view==='explore')&&!failed);
  main.removeAttribute('data-enter');
  const transitioning=animationScreen!==view;
  animationScreen=view;
  const backupKeys={
    'legacy-backup':LEGACY_BACKUP,'grove-backup':PRE_GROVE_BACKUP,'plans-backup':PRE_PLANS_BACKUP,
    'exploration-backup':PRE_EXPLORATION_BACKUP,'combat-backup':PRE_COMBAT_BACKUP,'destiny-backup':PRE_DESTINY_BACKUP,
    'equipment-backup':PRE_EQUIPMENT_BACKUP,'dao-backup':PRE_DAO_BACKUP,'paths-backup':PRE_PATHS_BACKUP
  };
  const backups=screen==='settings'?Object.entries(backupKeys).filter(([,key])=>localStorage.getItem(key)!==null).map(([action])=>action):undefined;
  main.innerHTML=failed?'<section class="panel block"><h1>Cần khôi phục tiến trình</h1><p>Trò chơi gặp lỗi khi đọc dữ liệu cục bộ.</p><div class="row-actions"><button data-action="import">Nhập bản sao</button><button data-action="raw">Tải dữ liệu hiện tại</button><button data-action="previous">Tải bản trước lần nhập</button></div></section>':state.profile?renderView(screen,state,{prefs,journeyTab,focusUI,planning,bagFilters,pathTrial,backups}):requestedView==='today'?welcomeWork():welcome();
  refreshDiemXoay();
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
    if(quickDraft)main.querySelector('#quick-title').value=quickDraft;
    showQuickFailures();showQuickStatus();
    if(quickSelection&&!worldDialog.open&&!dialog.open&&trackerOpen){const input=main.querySelector('#quick-title');input.focus({preventScroll:true});input.setSelectionRange?.(...quickSelection);}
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
  restoreTransient(drafts);
  restoreCapture(worldDialog.open?worldDialog:main);
  refreshTodayDesk();
  updateClock();
}
const profileStamp=s=>JSON.stringify([s.restoreEpoch??'',s.profile?positionIdentity(s.profile):null]);
const readerParams=new URLSearchParams(globalThis.location?.search||'');
const readerEnabled=readerParams.has('wayboardReaderResearch')&&(readerParams.has('wayboardReaderIntegratedResearch')||![...readerParams.keys()].some(k=>k.startsWith('recipient')));
const readerAutonomy=readerEnabled&&readerParams.has('wayboardAutonomyResearch');
const readerTerminal=readerAutonomy&&readerParams.has('wayboardTerminalResearch');
let authorityState=null,authorityMemo=null;
function publicReaderAuthority(s){
 const board=projectedWayboard(s);
 return {epoch:s.restoreEpoch,revision:board.phase==='gate'&&board.origin==='performed-live'?board.rev:null};
}
function quickReaderAuthority(){
 if(authorityState!==state){authorityState=state;authorityMemo=publicReaderAuthority(state);}
 return authorityMemo;
}
function freshReaderAuthority(){
 try{return publicReaderAuthority(JSON.parse(localStorage.getItem(SAVE_KEY)));}
 catch{return null;}
}
let readerHost=null,readerStamp=null,readerLast=null,readerCarry=0,readerPageFrozen=false;
function resetReaderClock(){readerLast=null;readerCarry=0;}
function runReaderClock(now){
 requestAnimationFrame(runReaderClock);
 // Eligibility does not depend on which world screen the observer opens.
 // There is no clock carry after tab hiding, long gaps or profile replacement.
 if(readerPageFrozen||document.hidden||document.documentElement.dataset.moving==='false'||failed||!state.profile){
   resetReaderClock();return;
 }
 const actor=readerForProfile();
 if(!actor)return;
 const frame=movementFrame(readerLast,now,readerCarry);
 readerLast=now;
 readerCarry=frame.carry;
 if(frame.reset||actor.ownGate())return;
 const mounted=screen==='explore'&&Boolean(walk);
 const blockers=[];
 if(mounted)blockers.push({id:'hero',pos:walk.feet(),radius:22});
 if(atReceivingBank())blockers.push({id:'elder',pos:receivingElder,radius:19});
 for(let i=0;i<frame.steps;i++)actor.tickTrail(villageStep,blockers,mounted);
}
function readerForProfile(){
 if(!readerEnabled||!state.profile||failed)return null;
 const stamp=profileStamp(state);
 if(stamp!==readerStamp){
   readerHost?.dispose();resetReaderClock();
   const terminalOptions=readerTerminal?{epoch:state.restoreEpoch,locks:navigator.locks,storage:localStorage,
     authority:freshReaderAuthority,quickAuthority:quickReaderAuthority}:null;
   readerHost=createReaderHost({autonomous:readerAutonomy,terminalOptions});readerStamp=stamp;
 }
 return readerHost;
}
let villageWayboardSession={};
const boardClient=crypto.randomUUID().replaceAll('-','');
let deskSession=newDeskSession();
let dxNudged='';
function refreshDiemXoay(now=new Date()){
  if(!failed&&state.profile&&!document.hidden&&state.diemXoay?.reminder){
    const v=dxView(state,now),key=v.reminder&&v.reminder.signature+':'+v.reminder.at;
    if(v.dueReminder&&dxNudged!==key){dxNudged=key;notify('Điểm Xoay: còn cơ hội giữ '+v.b.title+'. Mở Bế quan hoặc Hôm nay để xem lựa chọn. Không tự chuyển.');}
  }
  if(failed||!state.profile||!['focus','tasks'].includes(screen)||screen==='tasks'&&journeyTab!=='today')return;
  let host=main.querySelector('.dx-slot');
  if(!host){
   host=document.createElement('div');host.className='dx-slot';
   const anchor=screen==='focus'?main.querySelector('.cultivation-header'):main.querySelector('.bhn-board');
   if(!anchor)return;if(screen==='focus')anchor.after(host);else anchor.before(host);
  }
  const current=host.querySelector('[data-dx-content]');
  const elapsed=host.querySelector('[data-dx-elapsed]');
  if(elapsed&&state.timer)elapsed.textContent=clockText(timerDisplay(state.timer,+now));
  if(current?.contains(document.activeElement)||current?.querySelector('details[open]'))return;
  const html=dxMarkup(state,now,focusUI.client);
  if(host.dataset.last!==html){host.innerHTML=html;host.dataset.last=html;const e=host.querySelector('[data-dx-elapsed]');if(e&&state.timer)e.textContent=clockText(timerDisplay(state.timer,+now));}
}
function refreshTodayDesk(now=new Date()){
  const stand=screen==='tasks'&&journeyTab==='today'&&!worldDialog.open;
  const root=main.querySelector('[data-today-desk]');
  if(!root)return;
  paintDesk(root,state,deskSession,now,{standalone:stand,foreground:stand&&!dialog.open&&!document.hidden&&document.hasFocus?.()===true&&!failed});
}
function clearProfileTransient(){
  deskSession=newDeskSession();
  villageWayboardSession={};
  followController.invalidate();
  if(dialog.open)dialog.close();dialog.innerHTML='';
  if(worldDialog.open)worldDialog.close();worldDialog.innerHTML='';
  picker.pendingBackup=null;diaryDraft=null;quickFailures=[];resetCapture(planning);planning.query='';delete planning.cmDay;delete planning.cmView;
  main.querySelectorAll('form[data-tu-dirty]').forEach(f=>delete f.dataset.tuDirty);
  main.querySelectorAll('input,textarea').forEach(e=>{if(e.type!=='checkbox'&&e.type!=='radio')e.value='';});
  screen='home';openPanel='';profileUI=undefined;journeyTab='today';walkPosition=undefined;focusUI.task='';focusUI.result='';
  focusUI.site='';focusUI.rite=false;pathTrial=undefined;realmRitual=null;ngamDen=null;deferredMoment=null;clearTimeout(chestTimer);
}
function sync(event) {
  try {
    const next=read(localStorage);
    const replaced=event&&profileStamp(state)!==profileStamp(next);
    if(replaced){clearProfileTransient();notify('Tiến trình đã được thay ở cửa sổ khác. Bản nháp chưa lưu không được chuyển sang hồ sơ này.');}
    if(event&&!replaced&&state.timer?.id===next.timer?.id&&next.timer&&focusRunning(state.timer)&&focusRunning(next.timer)&&
      state.timer.owner===next.timer.owner&&state.timer.duration===next.timer.duration&&next.timer.at!==state.timer.at&&
      JSON.stringify({...state,timer:null})===JSON.stringify({...next,timer:null})){
      state=next;
      updateClock();
      return;
    }
    if(event&&dialog.open){
      if(dialog.querySelector('[data-quan-menh]')){
        dialog.close();dialog.innerHTML='';
        notify('Sổ vừa đổi trong cửa sổ khác. Mở lại để luận trên dữ liệu mới.');
      }
      if(dialog.querySelector('.capacity-panel,.cm-insight-result')){dialog.close();dialog.innerHTML='';notify('Lịch đã đổi. Mở lại để tính trên số liệu mới.');}
      if(dialog.querySelector('[data-wayboard-card]')&&(replaced||projectedWayboard(next).phase!=='gate')){dialog.close();dialog.innerHTML='';}
      const followChanged=followRevision(state)!==followRevision(next);
      const privateChanged=(state.tc?.rev??state.tcEpoch??'')!==(next.tc?.rev??next.tcEpoch??'');
      const worldChanged=worldRev(state)!==worldRev(next);
      const stallChanged=stallRev(state)!==stallRev(next);
      const waterChanged=vdWaterRev(state)!==vdWaterRev(next);
      const stoneChanged=stoneRev(state)!==stoneRev(next);
      const ledgerChanged=ledgerRevision(state)!==ledgerRevision(next);
      const forgeChanged=vdForgeRev(state)!==vdForgeRev(next);
      const transferChanged=(state.thienCoWorld?.sent??'')!==(next.thienCoWorld?.sent??'');
      if(followChanged&&dialog.querySelector('.vd-follow-note')){dialog.close();dialog.innerHTML='';}
      const forward=dialog.querySelector('[data-vd-flow-forward]')?.dataset.vdFlowForward;
      if(forward&&forwardToken(state,forward)!==forwardToken(next,forward)){
        dialog.close();dialog.innerHTML='';notify('Việc nối tiếp đã đổi ở cửa sổ khác. Hãy mở lại.');
      }
      if((privateChanged||transferChanged)&&dialog.querySelector('.tc-section')||worldChanged&&dialog.querySelector('.tcw')||stallChanged&&dialog.querySelector('.vd-stall')||waterChanged&&dialog.querySelector('.vd-water')||stoneChanged&&dialog.querySelector('.vd-stone')||ledgerChanged&&dialog.querySelector('.vd-ledger')||forgeChanged&&dialog.querySelector('.vc')){dialog.close();dialog.innerHTML='';notify('Nội dung đã đổi ở cửa sổ khác. Hãy mở lại.');}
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
function updateClock() {
  const clock=document.querySelector('#clock');
  if(!clock)return;
  const set=Math.max(1,Math.min(120,Number(document.querySelector('#focus-minutes')?.value)||25));
  clock.textContent=clockText(state.timer?timerDisplay(state.timer,Date.now()):set*60);
  if(!state.timer)updateFocusPreview(state,set);
}
async function dispatch(action,next,origin,publicWitness,encounterReceipt) {
  const stamp=profileStamp(state);
  try {
    const result=await atomically(async()=>{
      const original=read(localStorage);
      if(profileStamp(original)!==stamp){const e=Error('Tiến trình đã đổi ở cửa sổ khác; chưa ghi thao tác này.');e.replaced=true;throw e;}
      if(['edit','plan-move'].includes(action.type)&&action.expectedTask!==undefined&&JSON.stringify(original.tasks.find(t=>t.id===action.id))!==action.expectedTask)throw Error('Việc này đã thay đổi ở cửa sổ khác. Chưa lưu bản chỉnh sửa. Sao chép nếu cần, rồi mở lại việc.');
      if(action.type==='tc-consult'&&action.taskId&&action.expectedTitle!==undefined&&original.tasks.find(t=>t.id===action.taskId)?.title!==action.expectedTitle)throw Error('Việc đã đổi ở cửa sổ khác. Chưa cấp quyền xem dấu. Hãy mở lại và chọn việc.');
      // A verified physical receipt owns its legacy branch until a new
      // world generation. Do not invalidate its evidence with a stage edit.
      if(action.type==='vdStall'&&new URLSearchParams(globalThis.location?.search||'').has('recipientAllTerminalResearch')){
        const e=original.restoreEpoch;
        if((e&&localStorage.getItem('thien-menh.recipient-terminal-v2.'+e+'.'+e+':in-flight')!==null)||
           village?.stallWitness()?.receiptElsewhere){
          const authorized=action.pick==='lift'&&new URLSearchParams(globalThis.location?.search||'').has('recipientDepartureResearch')&&
            await village?.armReceiptDeparture(action.rev);
          if(!authorized)throw Error('Cảnh nhận giống đang được giữ nguyên. Chưa thể ghi một chuyến khác của Lâm.');
        }
      }
      const d=new Date();
      if(action.expectedReviewRevision){
        const view=qmReviewView(original,d);
        if(view.state!=='due'||view.rev!==action.expectedReviewRevision)
          throw Error('Quyền xem lại đã đổi. Chưa ghi bản nháp này.');
      }
      assertDestinationAcknowledgment(original,action,d);
      const result=apply(original,{...action,client:focusUI.client},d);
      if(result.state.diemXoay?.reminder&&!dxView(result.state,d).reminder){
        result.state=apply(result.state,{type:'dx-retire'},d).state;
      }
      if(action.type==='create'&&result.state!==original)result.state.restoreEpoch=crypto.randomUUID().replaceAll('-','');
      if(boardLockAvailable()&&result.state!==original&&!document.hidden){
        const checked=publicWitness?.();
        if(checked)result.state=enrollSave(original,result.state,action,d,checked);
      }
      if (result.state!==original||action.type==='tc-forget') write(localStorage,result.state,{forget:action.type==='tc-forget'});
      const task=original.tasks.find(t=>t.id===action.id);
      const important=task&&(task.priority==='Cao'||task.difficulty>=3)&&!current(original,task)&&current(result.state,task);
      const reward=rewardChanges(original,result.state);
      const completion=completionBand(original,result.state,action,result.tuHanh,reward,d);
      const fieldLesson=encounterReceipt&&action.type==='encounterChoose'&&action.site==='forest'
        ?cultivationUnlock(original,result.state,action.id==='inheritance'?'sluice':action.id):'';
      return {...result,changed:result.state!==original,reward,completion,fieldLesson,evolution:progressionChanges(original,result.state),important};
    });
    if(action.type==='meetResident'&&!result.message&&!result.changed)return true;
    const beforeMeters=Array.from(document.querySelectorAll('[data-reward="xp"] progress,.hud-profile .hp progress'),bar=>bar.value);
    // First meeting writes the existing relationship and log only. Do not
    // remount the village during a greeting: that teleports the resident back
    // from their current station, loses the visitor's facing and restarts the audio bed.
    const keepGreeting=action.type==='meetResident'&&!next&&
      screen==='home'&&village&&!worldDialog.open&&dialog.open&&dialog.querySelector('.place-dialog')?.dataset.gearSite===action.id&&
      state.profile&&result.state.profile&&positionIdentity(state.profile)===positionIdentity(result.state.profile)&&
      state.profile.avatar===result.state.profile.avatar&&outfitOf(state.profile)===outfitOf(result.state.profile);
    state=result.state;
    if(encounterReceipt)encounterReceipt.lesson=result.fieldLesson;
    if(action.type==='vdStone'||action.type==='vdLedger'||action.type==='vdForge'){
      if(screen==='explore')walk?.update(visibleSpots(state,atReceivingBank()),cultivating());
      return true;
    }
    if(tcActions.has(action.type)||action.type==='tcWorld'||action.type==='vdStall'){
      if(openPanel==='thienco'&&worldDialog.open)drawWorldPanel();
      else if(screen==='thienco')render();
      if(result.message)notify(result.message);
      return true;
    }
    const breakthrough=['realmBreakthrough','realmAdvance'].includes(action.type)&&!!result.message;
    if(breakthrough){
      if(dialog.open)dialog.close();
      if(worldDialog.open)worldDialog.close();
      realmRitual={at:state.realm.at,rank:realmRank(state),elapsed:0,message:result.message,
        kind:action.type==='realmAdvance'?'Khai Mạch':'Ngộ Linh'};
    }
    if(action.type==='focusStart'||action.type==='rest'){focusUI.result='';focusUI.quiet=false;}
    if(action.type==='focusStart')focusUI.task=action.task||'';
    if(action.type==='focusConfirm'&&result.message){focusUI.result='focus:'+action.id;focusUI.quiet=false;}
    if (next) screen=next;
    if(action.type==='create')screen=requestedView==='today'?'tasks':'home';
    const active=document.activeElement?.closest('button[data-action]');
    const selector=active?['action','id','move','i'].filter(k=>active.dataset[k]).map(k=>'[data-'+k+'="'+CSS.escape(active.dataset[k])+'"]').join(''):'';
    // Capturing a task never changes terrain or avatar. Keep the fast-entry DOM and
    // canvas alive, so consecutive keyboard events cannot land in a destroyed input.
    const quietWork=result.completion==='first'||result.completion==='routine';
    const hudEntry=action.type==='add'&&action.fromHud===true;
    const keepVillage=(['add','plan-project'].includes(action.type)||quietWork)&&!next&&screen==='home'&&village&&!failed;
    if(keepVillage){refreshHomeTracker(quietWork);if(worldDialog.open&&openPanel)drawWorldPanel();}
    else if(!keepGreeting)render();
    if(['focusStart','rest','focusEnd','focusConfirm','focusRecover'].includes(action.type)){if(worldDialog.open&&openPanel==='focus')worldDialog.scrollTop=0;else if(screen==='focus')window.scrollTo(0,0);}
    if (selector && !next && !dialog.open) (worldDialog.open?worldDialog:main).querySelector(selector)?.focus({preventScroll:true});
    sound(action.type==='sound');
    const reward=result.reward;
    if (!next) animateMeters(beforeMeters,!!reward.level);
    const utility=(worldDialog.open&&['tasks','focus'].includes(openPanel))||['tasks','focus'].includes(screen);
    if(!utility&&!quietWork){actionEffects(action,reward);rewardEffects(reward,origin);}
    const completedFocus=action.type==='focusConfirm'&&result.message;
    if(!quietWork&&(reward.xp>0||completedFocus)&&document.documentElement.dataset.moving!=='false')village?.reward(Boolean(reward.level||completedFocus));
    if(result.tuHanh)playTuHanh(result.tuHanh,result.completion);
    if(!utility&&!quietWork)evolutionNotice(result.evolution,worldDialog.open?worldDialog:document.body);
    if(completedFocus)cue('focusBell');
    if (reward.level) cue('level');
    else if (reward.xp>0&&!quietWork) cue('reward');
    else if (action.type==='turn') cue('strike');
    if(quietWork){clearTimeout(toastTimeout);toast.textContent='';workRecorded('Đã ghi xong '+(state.tasks.find(t=>t.id===action.id)?.title??'việc đã chọn')+'.');}
    else if(!breakthrough&&!hudEntry)notify(result.message);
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
    if(error.replaced)sync({});
    notify(errorMessage(error));
    const target=dialog.open?dialog.querySelector('[data-error]'):action.type==='diary'?document.querySelector('[data-diary-error]'):(document.querySelector('[data-tc-error]')??document.querySelector('[data-focus-error]'));
    if(target)target.textContent=errorMessage(error);
    return false;
  }
}
function refreshHomeTracker(withResources=false){
  const tracker=main.querySelector('[data-tracker]');
  if(!tracker){render();return;}
  const holder=document.createElement('div');holder.innerHTML=views.home(state,prefs);
  const fresh=holder.querySelector('[data-tracker]'),form=tracker.querySelector('[data-form="quick"]'),freshForm=fresh?.querySelector('[data-form="quick"]');
  if(!fresh||!form||!freshForm){render();return;}
  const receiptWasOpen=tracker.querySelector('.vd-work-receipt')?.open;
  tracker.querySelector('summary').innerHTML=fresh.querySelector('summary').innerHTML;
  if(withResources){
    for(const selector of ['.hud-profile .hp','.hud-profile .xp','.hud-resources [data-reward="stone"]','.hud-resources [data-reward="spirit"]']){
      const old=main.querySelector(selector),newer=holder.querySelector(selector);
      if(old&&newer)old.replaceWith(newer);
    }
  }
  const a=tracker.querySelector('progress'),b=fresh.querySelector('progress');
  a.setAttribute('max',b.getAttribute('max'));a.setAttribute('value',b.getAttribute('value'));
  // Only replace content AFTER the live editor; its selection, IME and focus stay put.
  for(const child of [...tracker.children])if(child!==form&&child.tagName!=='SUMMARY'&&child.tagName!=='PROGRESS')child.remove();
  const children=[...fresh.children].slice([...fresh.children].indexOf(freshForm)+1);
  for(const child of children)tracker.append(child);
  if(receiptWasOpen&&tracker.querySelector('.vd-work-receipt'))tracker.querySelector('.vd-work-receipt').open=true;
  showQuickFailures();showQuickStatus();
}
function showQuickStatus(){
  const form=main.querySelector('[data-form="quick"]');if(!form)return;
  let status=form.parentElement.querySelector('.tt-quick-status');
  if(!status){status=document.createElement('p');status.className='tt-quick-status';status.setAttribute('role','status');form.after(status);}
  status.hidden=!quickPending;status.textContent=quickPending?'Đang ghi '+quickPending+' việc…':'';
}
function showQuickFailures(){
  const form=main.querySelector('[data-form="quick"]');if(!form)return;
  form.parentElement.querySelector('.tt-quick-failures')?.remove();
  if(quickFailures.length)form.insertAdjacentHTML('afterend','<details class="tt-quick-failures" open><summary>Việc chưa lưu · '+quickFailures.length+'</summary>'+quickFailures.map((title,i)=>'<div><span>'+esc(title)+'</span> <button type="button" data-action="quick-retry" data-i="'+i+'">Dùng lại</button> <button type="button" data-action="quick-drop" data-i="'+i+'">Bỏ</button></div>').join('')+'</details>');
}
function modal(content) {
  followController.invalidate();
  dialog.classList.remove('reading');
  dialog.innerHTML=content+'<p class="inline-error" data-error role="alert"></p>';
  if (!dialog.open) dialog.showModal();
  mountGoalPreview(dialog,()=>state);
}
function showEncounter(id,site,flags){
  modal(encounterDialog(state,id,site,flags));
  dialog.querySelector('#encounter-heading')?.focus({preventScroll:true});
}
function showGearTrader(site,id){
  modal(gearTrader(state,site,id));
  dialog.querySelector('#gear-trader-title').focus({preventScroll:true});
}
let pendingStone=null;
function changeStone(pick){
 if(new URLSearchParams(globalThis.location?.search||'').has('vdStoneSketchResearch')&&['arrive','depart','worldReturn'].includes(pick))return Promise.resolve(false);
 if(!pendingStone)pendingStone=dispatch({type:'vdStone',site:'trail',pick,rev:stoneRev(state)}).finally(()=>pendingStone=null);
 return pendingStone;
}
let pendingForgeWorld=null;
function returnForgeWorld(){
 if(pendingForgeWorld||!['home','explore'].includes(screen)||state.battle||state.groveBattle)return;
 const d=new Date(),c=forgeContext(state,d);
 if(!c||c.day<c.anchor.day+7||c.day<=c.model.floor)return;
 pendingForgeWorld=dispatch({type:'vdForge',site:screen,pick:'worldReturn',rev:vdForgeRev(state,d)})
   .finally(()=>pendingForgeWorld=null);
}
let bankMemoState=null,bankMemoKey='',bankMemo=false,bankRender=null;
function atReceivingBank(d=new Date()){
 const key=Math.floor(+d/60000)+'|'+(prefs.time??'auto');
 if(bankMemoState!==state||bankMemoKey!==key){
   bankMemoState=state;bankMemoKey=key;bankMemo=elderDuty(state,d,prefs.time)==='bank';
 }
 return bankMemo;
}
function realElderContact(){
 return screen==='home'&&!atReceivingBank()||screen==='explore'&&atReceivingBank();
}
function mountExploreView(){
  try {
    returnForgeWorld();
    let stoneNear=walkPosition&&Math.hypot(walkPosition.x-stonePosition.x,walkPosition.y-stonePosition.y)<STONE_RADIUS;
    const elapsed=stoneAmbient(state,'explore',new Date());
    if(elapsed)void changeStone(elapsed);
    locateTraveler(main.querySelector('[data-explore-position]'),walkPosition??trailEntry);
    walk=mountGroveWalk(main.querySelector('.exploration-world'),{
      position:walkPosition,wayboardReader:readerForProfile(),readerExternalClock:readerAutonomy,meditating:cultivating(),appearance:{style:avatars.indexOf(state.profile.avatar),outfit:outfitOf(state.profile)},
      spots:visibleSpots(state,bankRender=atReceivingBank()),blocked:()=>dialog.open||worldDialog.open,onGesture:()=>sound(true),
      onMove:position=>{
        const gap=Math.hypot(position.x-stonePosition.x,position.y-stonePosition.y);
        const q=stoneModel(state);
        if(gap<STONE_RADIUS){
          stoneNear=true;
          if(!stoneClockBack(state)&&(!state.vdStone||q.phase==='away'))void changeStone('arrive');
        }else if(gap>STONE_RADIUS+30&&stoneNear){
          if(!pendingStone){stoneNear=false;if(!stoneClockBack(state)&&q.attached&&['near','active','sent'].includes(q.phase))void changeStone('depart');}
        }
        walkPosition=position;
        locateTraveler(main.querySelector('[data-explore-position]'),position);
      },
      onInteract:async id=>{
        if(id===receivingElder.id){
          if(screen==='explore'&&atReceivingBank()){
            const elder=villagePlaces.find(p=>p.id==='elder');
            modal(placeMarkup(elder,true,climate(prefs),state,{atReceivingBank:true}));
          }
          return;
        }
        if(id===stonePosition.id){
          if(pendingStone)await pendingStone;
          if(!stoneClockBack(state)&&(!state.vdStone||stoneModel(state).phase==='away'))await changeStone('arrive');
          if(screen==='explore')thienCoModal(stonePanel(state));
          return;
        }
        const place=explorationPlaces[id],known=Object.hasOwn(chronicleOf(state).places,id);
        if(await dispatch({type:'exploreDiscover',id})&&screen==='explore'&&Object.hasOwn(chronicleOf(state).places,id)){
          if(id==='vdWaterBank'){
            if(await dispatch({type:'vdWater',pick:'observe',rev:vdWaterRev(state)})&&screen==='explore')
              {
                const trail=walk;
                openWater({modal,dispatch:action=>dispatch(action,undefined,undefined,()=>
                  screen==='explore'&&walk===trail&&dialog.open&&dialog.querySelector('.vd-water')?'native-Bat-commit':null),
                  getState:()=>state,onClose:()=>{if(dialog.open)dialog.close();dialog.innerHTML='';}});
              }
          }else if(place.event)showEncounter(place.event,'forest',{found:!known});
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
  const record=action=>atomically(()=>{
    const saved=read(localStorage);
    if(saved.groveBattle?.id!==id)throw Error('Phiên chiến đấu đã thay đổi. Hãy vào rừng lại từ cổng làng.');
    const result=apply(saved,{...action,id});
    if(result.state!==saved)write(localStorage,result.state);
    state=result.state;
    return result;
  });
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
  clearTimeout(toastTimeout);toast.textContent='';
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
let cachedWaterState=null,cachedWaterDay='',cachedWaterProps=null;
let cachedForgeState=null,cachedForgeDay='',cachedForgeScene=null;
function villageForgeScene(){
 const d=new Date(),offset=state.vdCultureOrigin?.offset??d.getTimezoneOffset(),day=Math.floor((+d-offset*60000)/86400000);
 if(cachedForgeState!==state||cachedForgeDay!==day){
   cachedForgeState=state;cachedForgeDay=day;cachedForgeScene=vdForgeScene(state,d);
 }
 return cachedForgeScene;
}
function villageWaterProps(){
 const d=new Date(), offset=state.vdWater?.offset??d.getTimezoneOffset(), day=today(d)+'|'+Math.floor((+d-offset*60000)/86400000);
 if(cachedWaterState!==state||cachedWaterDay!==day){
   cachedWaterState=state;cachedWaterDay=day;cachedWaterProps={...waterBankProps(state,d),ledger:ledgerProps(state,d)};
 }
 return cachedWaterProps;
}
const hallContacts=new WeakMap(),hallPages=new WeakMap();
async function saveHallHearing(foot,stamp){
 if(typeof navigator.locks?.request!=='function')return;
 try{
  await navigator.locks.request(SAVE_KEY,{mode:'exclusive'},()=>{
   const live=read(localStorage);
   if(profileStamp(live)!==stamp||profileStamp(state)!==stamp)return;
   const applied=apply(live,{type:'vdHallHearing',site:'home',phase:readPrefs(localStorage).time,token:foot},new Date());
   if(applied.state!==live)write(localStorage,applied.state);
   state=applied.state;
   const card=dialog.open&&dialog.querySelector('.tp-entry[data-public="hall"]');
   if(card&&liveOpening().key!=='hall')thienCoModal(orientedPublicMarkup(liveOpening()));
  });
 }catch{ /* The words were visible; no saved-knowledge claim on failure. */ }
}
function journalWayboard(canvas){
 const profile=profileStamp(state),active=()=>canvas.isConnected&&screen==='home'&&!failed&&
   !document.hidden&&profileStamp(state)===profile;
 let ticket=null,waiting=false,deniedRevision=null;
 const boardStartKey=s=>[profileStamp(s),wayboardRev(s),s.vdProspectiveBoard?.plan.status??'',s.vdProspectiveBoard?.plan.owner??''].join('|');
 const refresh=s=>{state=s;};
 // Every S3 first native approach takes this fence before occupying either
 // a resident or the board, including old live-only routes.
 function authorizeStart(){
   if(!active()||!boardLockAvailable()||projectedWayboard(state).phase!=='none')return false;
   const key=boardStartKey(state);
   if(ticket===key)return true;
   if(waiting||deniedRevision===key)return false;
   waiting=true;
   void navigator.locks.request(SAVE_KEY,{mode:'exclusive'},()=>{
     const existing=read(localStorage);
     if(!active()||profileStamp(existing)!==profile)return;
     if(projectedWayboard(existing).phase!=='none'){refresh(existing);return;}
     const next=claimSave(existing,new Date(),boardClient);
     if(!next){refresh(existing);deniedRevision=boardStartKey(existing);return;}
     if(next!==existing)write(localStorage,next);
     refresh(next);ticket=boardStartKey(next);
   }).catch(()=>{}).finally(()=>{waiting=false;});
   return false;
 }
 function checkDue(){
   if(!active()||!boardLockAvailable()||state.vdProspectiveBoard?.plan.status!=='planned')return;
   void navigator.locks.request(SAVE_KEY,{mode:'exclusive'},()=>{
     const existing=read(localStorage);
     if(!active()||profileStamp(existing)!==profile)return false;
     const next=settleSave(existing,new Date());
     if(next===existing)return false;
     write(localStorage,next);refresh(next);
     return next.vdProspectiveBoard?.artifact!==null;
   }).then(repaint=>{if(repaint&&active())render();}).catch(()=>{});
 }
 checkDue();
 return {read:()=>projectedWayboard(state),authorizeStart,
  canResume:()=>boardLockAvailable()&&wayboardCanResume(state),commit:async(foot,rev,current=()=>true)=>{
   if(!active()||!boardLockAvailable())return {ok:false};
   try{
    return await navigator.locks.request(SAVE_KEY,{mode:'exclusive'},()=>{
      const existing=read(localStorage);
      if(!current()||!active()||profileStamp(existing)!==profile||existing.vdProspectiveBoard?.artifact)return {ok:false};
      const q=existing.vdProspectiveBoard?.plan,d=new Date();
      if(q&&+d<q.floor)return {ok:false};
      if(foot.kind==='desk'&&q?.status==='planned'&&(q.owner!==boardClient||!q.liveVeto))return {ok:false};
      const result=apply(existing,{type:'vdPublicWayboard',site:'home',phase:readPrefs(localStorage).time,foot,rev},d);
      write(localStorage,result.state);refresh(result.state);
      return {ok:true};
    });
   }catch{return {ok:false};}
 }};
}
function mountVillage(zoom) {
  returnForgeWorld();
  // NPC fallback after a genuine return to the world; never marks a player
  // observation or produces a notice. Earlier same-day visits are inert.
  const elapsed=stoneAmbient(state,'home',new Date());
  if(elapsed&&!pendingStone)void changeStone(elapsed);
  const canvas=main.querySelector('.village-canvas');
  const identity=positionIdentity(state.profile);
  // Reach controls hide while the modal blocks the world. Native dialog
  // restoration then falls to body unless we wait for the canvas to restore
  // reach. Never steal focus from another screen/dialog or a later gesture.
  const preserveObjectFocus=()=>{
    const entered=document.activeElement;
    const control=entered?.matches?.('[data-wayboard-inspect],[data-ridge-inspect]')?entered:canvas;
    dialog.addEventListener('close',()=>requestAnimationFrame(()=>requestAnimationFrame(()=>{
      const now=document.activeElement;
      if(!canvas.isConnected||dialog.open||worldDialog.open||now!==document.body&&now!==canvas&&!dialog.contains(now))return;
      (control.isConnected&&!control.hidden?control:canvas).focus({preventScroll:true});
    })),{once:true});
  };
  try {
    village=createVillage(canvas,{
      location:readPosition(localStorage,identity),wayboardReader:readerForProfile(),outdoorTerminalAuthority:()=>{
        try{
          // Only extract the opaque generation and public stall metadata.
          const {restoreEpoch,vdStall}=JSON.parse(localStorage.getItem(SAVE_KEY));
          if(!/^[a-f0-9]{32}$/.test(restoreEpoch??''))return null;
          return {profile:restoreEpoch,epoch:restoreEpoch,stall:vdStall?{session:vdStall.session,n:vdStall.n,step:vdStall.step}:null};
        }catch{return null;}
      },receiptTerminalStore:new URLSearchParams(globalThis.location?.search||'').has('recipientPersistResearch')?{storage:localStorage,key:'thien-menh.recipient-research-terminal-v1.'+identity}:null,guest:returnedHermit(state)?explorationGuest:null,
      safeCrossing:returnedHermit(state)&&knownClues(state).has('safe-crossing'),
      onWayboardLook:()=>{preserveObjectFocus();modal(wayboardLookMarkup());dialog.querySelector('#wayboard-title')?.setAttribute('tabindex','-1');dialog.querySelector('#wayboard-title')?.focus({preventScroll:true});},
      onRidgeLook:(phase,asked)=>{preserveObjectFocus();openRidge(dialog,modal,phase,asked);},
      onNearRidge:show=>{const b=main.querySelector('[data-ridge-inspect]');if(b)b.hidden=!show;},
      onNearWayboard:show=>{const b=main.querySelector('[data-wayboard-inspect]');if(b)b.hidden=!show;},
      realm:state.realm?.id==='qi',ritual:realmRitual,onRitual:ritualFrame,
      view:cameraView,zoom,onLeaveScenic:()=>toggleScenic(),
      style:Math.max(0,avatars.indexOf(state.profile.avatar)),outfit:outfitOf(state.profile),
      onMove:p=>{try {localStorage.setItem('thien-menh.s3-prospect-v1.position.'+identity,JSON.stringify(p));} catch {}},
      onInteract:place=>{const hint=main.querySelector('[data-tp-arrival]');if(hint)hint.hidden=true;goToPlace(place);},
      onPublicApproach:(place,state)=>{
        const hint=main.querySelector('[data-tp-arrival]');if(!hint)return;
        hint.dataset.place=place;
        hint.dataset.result=state;
        hint.hidden=state==='interrupted';
        hint.textContent=state==='arrived'?(place==='public-bong'?'Đã tới bàn Lâm. Chọn Nhìn mặt bàn nếu muốn thử.':place==='elder'?'Đã tới gần An. Chọn Tương tác hoặc nhấn E để hỏi ông về cuốn sổ.':place==='public-wayboard'?'Đã tới ván. Chọn Nhìn ván chỉ lối để đọc.':place==='hermit'?'Đã tới gần Tạ Vân. Chọn Tương tác hoặc nhấn E nếu muốn nói chuyện.':place==='market'?'Đã tới gần Lâm. Có thể quan sát ông làm việc.':'Đã tới cổng. Chọn Tương tác hoặc nhấn E nếu muốn đi tiếp.'):
          state==='moved'?'Dịp vừa đổi. Bạn có thể mở Thiên Cơ để xem lại.':state==='waiting'?'Người ấy đang đi. Chờ một lát hoặc dùng nút Tương tác khi nó hiện.':state==='moving'?'Người ấy vẫn đang đi. Hãy lại gần nếu muốn hỏi.':state==='no-path'?'Không tìm được chỗ đứng để tương tác. Bạn vẫn có thể tự đi tiếp.':'';
      },
      onForgeObject:t=>void inspectForgeGround(t.id),
      onForgeNearby:t=>{
        const action=main.querySelector('[data-vd-forge-touch]');
        if(!action)return;
        action.hidden=!t;
        if(t){action.textContent=t.label;action.dataset.witness=t.id;}
        else delete action.dataset.witness;
      },
      onNearby:(place,arrival)=>{
        const button=main.querySelector('[data-world-interact]');
        if(!button) return;
        button.hidden=!place;
        void followController.approach(place?.id??'',arrival);
        if(place){const shift=stallScene(state.vdStall);
          const label=place.id==='market'&&shift.away?'Thương nhân Lâm':place.id==='elder'&&shift.active&&shift.shop?'Trưởng làng An':place.name;
          button.textContent='Tương tác · '+label;}
      },
      blocked:()=>dialog.open||worldDialog.open||!!realmRitual||!!ngamDen,
      minimap:main.querySelector('[data-world-minimap]'),
      lampCount:()=>lampsShown(state),getStall:()=>state.vdStall,wayboardSession:villageWayboardSession,wayboardJournal:journalWayboard(canvas),elderAtBank:atReceivingBank,getWaterProps:villageWaterProps,getForgeScene:villageForgeScene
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
  const existing=scenery.querySelector('[data-task-sketch]');
  if(scenic&&sketchChosen&&taskPracticeEnabled()){
    if(!existing){const b=document.createElement('button');b.type='button';b.className='world-scenic';b.dataset.taskSketch='';b.dataset.action='tc-sketch-practice';b.textContent='Lấy mẫu cho việc này';scenery.querySelector('.world-actions').append(b);}
  }else {existing?.remove();if(!scenic)sketchChosen=null;}
}
function setCameraView(next) {
  followController.invalidate();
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
  const restoreCapture=holdCaptureFocus(document.activeElement);
  const drafts=transientDraft();
  const characterOpen=openPanel==='character';
  worldDialog.dataset.panel=openPanel;
  worldDialog.setAttribute('aria-label',characterOpen?'Hồ sơ nhân vật':openPanel==='tasks'?'Sổ hành trình':openPanel==='thienco'?'Thiên Cơ Đài':'Bảng chức năng trong làng');
  const slot=[...worldDialog.querySelectorAll('.equipment-slot[open]')].map(entry=>entry.dataset.slot);
  const column=worldDialog.querySelector('.character-content');
  const scroll=resetScroll?0:column?.scrollTop??0;
  const panelScroll=resetScroll?0:worldDialog.scrollTop;
  worldDialog.innerHTML=characterOpen?characterPanel(state,profileUI):panelMarkup(openPanel,state,prefs,journeyTab,focusUI,planning,screen==='explore',bagFilters);
  for(const detail of worldDialog.querySelectorAll('.equipment-slot[data-slot]')){
    detail.open=slot.includes(detail.dataset.slot);
  }
  if(openPanel==='focus')setWorldTime(new Date(),prefs);
  const nextColumn=worldDialog.querySelector('.character-content');
  if(nextColumn)nextColumn.scrollTop=scroll;
  if(openPanel==='tasks'||openPanel==='thienco')worldDialog.scrollTop=panelScroll;
  restoreTransient(drafts);
  restoreCapture(worldDialog);
}
function noticeJourneySummary(){
  const page=(worldDialog.open?worldDialog:main).querySelector('.journey-page');
  if(!page||journeyTab==='journal'||journeyTab==='review')return;
  const note=document.createElement('div');
  note.className='journey-review';
  note.innerHTML='<span role="status">Đã ghi một mục tiêu quan trọng.</span><button type="button" data-action="journey-tab" data-id="review">Xem tổng kết</button>';
  page.prepend(note);
}
function switchJourney(tab){
  if(!Object.hasOwn(journeyTabs,tab))return;
  journeyTab=tab;
  const inVillage=openPanel==='tasks'&&worldDialog.open;
  if(inVillage){drawWorldPanel();worldDialog.scrollTop=0;}
  else if(screen==='tasks')render();
  const container=inVillage?worldDialog:main;
  const selected=container.querySelector('[data-action="journey-tab"][data-id="'+tab+'"]');
  selected?.focus({preventScroll:true});
  selected?.scrollIntoView?.({block:'nearest',inline:'nearest'});
}
function openTaskForm(task,field){
  focusUI.practice=Boolean(field);
  const week=planning.week??mondayOf(new Date());
  const defaults=field?{field}:journeyTab==='goals'?{period:'long'}:journeyTab==='week'?
    {period:'weekly',mode:'count',weekStart:week,start:week===mondayOf(new Date())?today():week,due:shiftDay(week,6),unit:'lần'}:journeyTab==='habits'?{period:'daily'}:{period:'once'};
  modal(taskForm(task??defaults,state));
  const form=dialog.querySelector('[data-form="task"]');
  if(task)taskBase.set(form,JSON.stringify(task));
  updateTaskForm(form);
}
const trailPanel=next=>['tasks','focus','log','thienco'].includes(next);
function showWorldPanel(next,characterTab) {
  followController.invalidate();
  if(!state.profile||realmRitual||next!=='character'&&!inWorldPanel(next)&&!(screen==='explore'&&trailPanel(next)))return;
  if(next!=='tasks'){delete planning.tcTransfer;delete planning.tcPracticeEntry;}
  if(dialog.open)dialog.close();
  if(worldDialog.open&&openPanel===next&&!characterTab)return;
  if(next==='character'&&openPanel!=='character')profileUI=profileSelection(state.profile);
  if(characterTab)profileUI.tab=characterTab;
  openPanel=next;
  drawWorldPanel();
  if(!worldDialog.open) worldDialog.showModal();
  worldDialog.scrollTop=0;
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
let pendingForgeContact=false;
async function inspectForgeGround(id){
 if(pendingForgeContact||screen!=='home'||dialog.open||worldDialog.open||!village?.canInspectForgeObject(id))return;
 pendingForgeContact=true;
 try{
   if(pendingForgeWorld)await pendingForgeWorld;
   if(screen!=='home'||dialog.open||worldDialog.open||!village?.canInspectForgeObject(id)||!vdForgeScene(state)?.principal)return;
   const ok=await dispatch({type:'vdForge',site:'forge',pick:'observe',rev:vdForgeRev(state)});
   if(ok&&screen==='home'&&!dialog.open&&!worldDialog.open&&village?.canInspectForgeObject(id))
     openVetCan({modal,dispatch,getState:()=>state,initialProof:id==='slip',onClose:()=>{if(dialog.open)dialog.close();dialog.innerHTML='';}});
 }finally{pendingForgeContact=false;}
}
function goToPlace(place) {
  sound(true);
  if(place.id==='seed-desk'){
    if(screen!=='home'||!village?.seedDeskVacant())return;
    return modal('<article class="place-dialog vd-elder-away"><div style="grid-column:1/-1"><h2>Bàn chép sổ</h2><p>Sổ vẫn mở dưới hòn đá. An không ở bàn.</p>'+markupButton('Rời hiên','close')+'</div></article>');
  }
  if(place.id==='elder-desk'||place.id==='elder'&&atReceivingBank())return modal(deskMarkup(ledgerProps(state).papers));
  cue(place.panel==='landmark'?'landmark':place.npc?'greet':'click');
  if(place.panel==='landmark'){
    modal(placeMarkup(place,true,null,state));
  } else if(place.npc || place.panel==='square'||place.id==='shrine'){
    modal(placeMarkup(place,true,climate(prefs),state,{stallWitness:screen==='home'?village?.stallWitness():null}));
    if(place.npc){
      const contact=dialog.querySelector('.place-dialog');
      if(place.id==='elder'&&contact&&screen==='home')hallContacts.set(contact,profileStamp(state));
      void dispatch({type:'meetResident',id:place.id},undefined,undefined,()=>
      place.id==='hermit'&&screen==='home'&&dialog.open&&dialog.querySelector('[data-gear-site="hermit"]')?'native-hermit-at-home':null);
    }
  } else if(place.panel==='character') showWorldPanel('character');
  else {
    if(place.id==='gate'&&screen==='home')readerForProfile()?.requestFollow();
    navigate(place.panel);
  }
}
worldDialog.addEventListener('close',()=>{
  if(worldDialog.open)return;
  if(openPanel==='tasks'){delete planning.tcTransfer;delete planning.tcPracticeEntry;}
  if(worldDialog.querySelector('.tc-book,.tcw'))worldDialog.innerHTML='';
  openPanel='';
  profileUI=undefined;
  if(!cultivating())village?.setPose('idle');
  if(deferredMoment){const events=deferredMoment;deferredMoment=null;setTimeout(()=>playTuHanh(events),260);}
});
dialog.addEventListener('close',()=>{
  if(dialog.open)return;
  if(dialog.querySelector('[data-two-sources]'))dialog.replaceChildren();
  if(dialog.querySelector('[data-sketch-practice]'))sketchFrame=null;
  if(cameraView!=='scenic')sketchChosen=null;
  if(dialog.querySelector('[data-quan-menh],.cm-insight,.tc-section,.tcw,.vd-cue,.vd-stall,.vd-khe,.vd-water,.vd-stone,.vd-ledger,.vd-oldpage,.vc'))dialog.innerHTML='';
  picker.pendingBackup=null;
  if(deferredMoment&&!worldDialog.open){const events=deferredMoment;deferredMoment=null;setTimeout(()=>playTuHanh(events),260);}
});
// ---- Tu hành: khoảnh khắc thắp đèn, truyện, kỳ ngộ, ngắm đèn ----
let deferredMoment=null,momentTimer,ngamDen=null;
const KEEPER_LINES=['Ngọn này cháy đều.','Bấc khô, lửa đứng.','Dầu mới, ít khói.','Gió hướng núi, lửa vẫn đứng.','Thêm một ngọn bên lối.'];
function mergeMoment(a,b){
  if(!a)return b;
  return {lit:a.lit+b.lit,chapter:a.chapter??b.chapter,find:a.find??b.find};
}
function playTuHanh(events,completion=''){
  if(!events||(!events.lit&&!events.chapter&&!events.find))return;
  // Game rewards never seize the screen from a task, focus session or conversation.
  const visible=screen==='home'&&village&&!worldDialog.open&&!dialog.open&&!realmRitual;
  if(completion){
    if(visible&&completion==='first'&&events.lit)village.lightLamp(slotOf(1),{attention:false});
    return; // The live lamp count and story inventory already changed in the engine.
  }
  if(!visible&&events.lit&&screen==='home')deferredMoment=mergeMoment(deferredMoment,{lit:events.lit,chapter:null,find:null});
  if(visible&&events.lit){
    village.lightLamp(slotOf(lampCount(state)));
    const n=lampCount(state);
    if(n===1||n%3===0||events.chapter)setTimeout(()=>village?.say('shrine',KEEPER_LINES[n%KEEPER_LINES.length]),600);
  }
  const panel=worldDialog.open?worldDialog:main;
  if(events.chapter||events.find){
    // Unread chapters and pending discoveries remain in the existing Truyện / Tàng Kinh Các.
    const page=panel.querySelector('.journey-page,.cultivation');
    if(page){
      page.querySelector('.tt-moment')?.remove();
      const note=document.createElement('div');note.className='tt-moment';
      const c=CHAPTERS.find(x=>x.id===events.chapter);
      note.innerHTML='<span role="status">'+(c?'Chương mới · '+esc(c.title):'Có công pháp mới trong Tàng Kinh Các')+'</span>'+
        (c?'<button type="button" data-action="story-read" data-id="'+esc(c.id)+'">Đọc khi rảnh</button>':'<button type="button" data-action="tkc">Xem khi rảnh</button>');
      const aside=page.querySelector('.tt-aside');
      if(aside)aside.append(note);else page.append(note);
    }
  }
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
  if(next!=='tasks'){delete planning.tcTransfer;delete planning.tcPracticeEntry;}
  if(next!=='focus'){focusUI.rite=false;focusUI.site='';}
  if(state.profile&&(screen==='home'&&inWorldPanel(next)||screen==='explore'&&trailPanel(next)))return showWorldPanel(next);
  if(worldDialog.open) worldDialog.close();
  openPanel='';
  if(screen==='explore'&&next==='home'&&state.vdStone&&!stoneClockBack(state)&&['near','active','sent'].includes(stoneModel(state).phase))void changeStone('depart');
  if(next==='home'){
    walkPosition=undefined;const elapsed=stoneAmbient(state,'home',new Date());
    if(elapsed&&!pendingStone)void changeStone(elapsed);
  }
  if(next==='explore'&&!readerAutonomy)readerForProfile()?.enterTrail(screen==='map');
  else if(next!=='map')readerForProfile()?.cancelFollow();
  screen=next;
  render();
  main.querySelector('h1')?.setAttribute('tabindex','-1');
  main.querySelector('h1')?.focus({preventScroll:true});
  window.scrollTo(0,0);
  clearTimeout(chestTimer);
}
const liveOpening=()=>{
 const actual=screen==='home'?village?.publicBong?.():null;
 if(actual)return {key:'bong-table',title:actual.kind==='bong-residue'?'Dấu còn trên mặt bàn':actual.kind==='bong-ask'?'Hai hạt, cùng một bóng':'Lâm đang thử một dấu',
    fact:actual.kind==='bong-residue'?'Lượt thử đã xong. Trên bàn còn dấu vải và hạt giống.':actual.kind==='bong-ask'?'Hai hạt qua cùng một bóng; Lâm chưa rõ hạt sau.':'Lâm đang dùng hạt giống và mảnh vải để thử một dấu.',
    detail:actual.kind==='bong-residue'?'Bạn có thể nhìn lại dấu đã để lại.': 'Bạn có thể đứng cạnh bàn, nhìn ông thử. Nếu việc vẫn đang diễn ra, hãy cùng thử một cách phân biệt.',
    action:['public-bong','Đi bộ tới bàn Lâm']};
 return publicOpening(state,{screen,phase:prefs.time,now:new Date()});
};
let sketchFrame=null,sketchChosen=null,handoffChosen=null;
const handoffEnabled=()=>new URLSearchParams(globalThis.location?.search||'').has('tcHandoffResearch');
function handoffSurface(task){
 handoffChosen={id:task.id,title:task.title};
 return thienCoModal('<article class="tc-section" data-handoff><h2>Nếu có người đang đợi</h2><p><b>'+esc(task.title)+'</b></p><p>Nếu việc này chưa xong, có phần nào người sau có thể dùng trước không?</p><label for="handoff-part">Phần đã có thể dùng (nếu có)</label><textarea id="handoff-part" rows="2" maxlength="200" placeholder="Ví dụ: 3 biểu đồ đã đối chiếu"></textarea><div class="row-actions">'+
 markupButton('Họ dùng riêng được','tc-handoff-choice','data-choice="yes"')+markupButton('Chưa biết họ dùng được','tc-handoff-choice','data-choice="unknown"')+markupButton('Chưa có phần riêng','tc-handoff-choice','data-choice="no"')+
 markupButton('Không có ai đang đợi','tc-handoff-choice','data-choice="solo"')+markupButton('Để sau','close')+'</div></article>');
}
function handoffResult(choice){
 if(!handoffChosen||!state.tasks.some(t=>t.id===handoffChosen.id&&t.title===handoffChosen.title))return;
 const root=dialog.querySelector('[data-handoff]');if(!root)return;
 const a=handoff({title:handoffChosen.title,someoneWaiting:choice==='solo'?'no':'yes',shareable:choice==='solo'?'unknown':choice,readyPart:root.querySelector('#handoff-part')?.value});
 const body=a.options?.length?'<p>'+esc(a.why)+'</p>'+a.options.map((o,i)=>{
  const draft='<label for="handoff-msg-'+i+'"><b>'+esc(o.label)+'</b></label><textarea id="handoff-msg-'+i+'" rows="5">'+esc(o.draft)+'</textarea>'+markupButton('Sao chép lời báo','tc-handoff-copy','data-i="'+i+'"');
  return i===0?'<div class="row-actions">'+draft+'</div>':'<details><summary>Cách khác: Báo tình trạng</summary><div class="row-actions">'+draft+'</div></details>';
 }).join(''):'<p>'+esc(a.why)+'</p>';
 return thienCoModal('<article class="tc-section" data-handoff-result><h2>Lời báo nếu cần</h2>'+body+(a.options?.length?'<p class="detail">Bạn có thể sửa hoặc sao chép. Thiên Mệnh không tự gửi và không đổi việc.</p>':'')+markupButton('Khép lại','close')+'</article>');
}
async function copyHandoff(i){
 const field=dialog.querySelector('#handoff-msg-'+Number(i));if(!field)return;
 try{await navigator.clipboard.writeText(field.value);notify('Đã sao chép lời báo.');}
 catch{field.focus();field.select();notify('Bạn có thể sao chép phần chữ đã chọn.');}
}
const taskPracticeEnabled=()=>new URLSearchParams(globalThis.location?.search||'').has('tcTaskPracticeResearch');
// Literal capability lookup only after user selects one task, not inference
// about the person's aptitude, emotions, or the rest of their Sổ.
function openTaskPractice(task){
 if(!taskPracticeEnabled()||!task||screen!=='home'||!worldDialog.open)return;
 sketchChosen=null;handoffChosen=null;
 const route=practiceRoute(task.title,{sketch:true,handoff:handoffEnabled(),compare:new URLSearchParams(globalThis.location?.search||'').has('tcTwoSourcesResearch')});
 if(route==='compare')return thienCoModal(formCompare(task.title));
 if(route==='handoff')return handoffSurface(task);
 const title=esc(task.title);
 if(route!=='sketch')return thienCoModal('<article class="tc-section"><h2>Thiên Cơ · Cách thử</h2><p>Việc bạn chọn: <b>'+title+'</b></p><p>Chưa có phép thực hành phù hợp mà Thiên Mệnh có thể chỉ ra một cách đáng tin. Việc của bạn vẫn giữ nguyên.</p>'+markupButton('Khép lại','close')+'</article>');
 sketchChosen={id:task.id,title:task.title};
 thienCoModal('<article class="tc-section"><h2>Việc bạn chọn</h2><p><b>'+title+'</b></p><p>Bạn có thể dùng một góc thật trong Thiên Mệnh làm mẫu ký họa. Chọn cảnh, giữ ảnh sạch giao diện; nếu cần, xem thêm ảnh sắc độ xám.</p>'+markupButton('Ra cảnh chọn góc','tc-start-sketch-task','class="primary"')+markupButton('Để sau','close')+'</article>');
}
function beginTaskSketch(){
 if(!sketchChosen||!state.tasks.some(t=>t.id===sketchChosen.id&&t.title===sketchChosen.title)||screen!=='home')return;
 dialog.close();if(worldDialog.open)worldDialog.close();
 if(cameraView!=='scenic')returnView=cameraView;
 setCameraView('scenic');notify('Chọn góc bạn muốn, rồi nhấn Lấy mẫu cho việc này.');
}
function sketchEntryOpen(){
 if(screen!=='home'||cameraView!=='scenic'||!new URLSearchParams(globalThis.location?.search||'').has('tcSketchResearch'))return;
 sketchFrame=captureSketchFrame(main.querySelector('.village-canvas'));thienCoModal(sketchMarkup(sketchFrame));
}
function orientedPublicMarkup(card){
 const opts=new URLSearchParams(globalThis.location?.search||'');
 return publicOpportunityMarkup(card,{orient:opts.has('tcOrientationResearch'),taskPractice:taskPracticeEnabled(),staticPractice:opts.has('vdStoneSketchResearch'),comparePractice:opts.has('tcTwoSourcesResearch'),home:screen==='home'});
}
function openPublicDoor(){
 if(screen==='grove')return;
 const card=liveOpening();
 const practice=screen==='home'&&cameraView==='scenic'&&new URLSearchParams(globalThis.location?.search||'').has('tcSketchResearch');
 const content=quanMenhDoor()+qmReviewCard(state)+chapMenhInsight(state,today(),new Date())+orientedPublicMarkup(card);
 thienCoModal(practice?content.replace('</article>','<div class="row-actions"><button type="button" data-action="tc-sketch-practice">Giữ cảnh làm mẫu ký họa</button></div></article>'):content);
}
function choosePublicWalk(button){
 if(screen!=='home'||!dialog.open||!button.closest('.tp-entry')||worldDialog.open)return;
 const current=liveOpening();
 if(current.key!==button.closest('.tp-entry').dataset.public||current.action?.[0]!==button.dataset.target){
  thienCoModal(orientedPublicMarkup(current));return;
 }
 const stamp=profileStamp(state);
 const stillHere=()=>samePublicAction(current,liveOpening());
 dialog.addEventListener('close',()=>{
  if(screen==='home'&&!dialog.open&&!worldDialog.open&&!document.hidden&&profileStamp(state)===stamp&&stillHere())
   {if(current.action[0]==='public-wayboard'&&cameraView==='scenic')toggleScenic();village?.approach(current.action[0],stillHere);}
 },{once:true});
 dialog.close();
}
function openThienCo({fromWorld=false}={}){
  if(screen==='grove')return;
  if(dialog.open){const personal=dialog.querySelector('.tc-section');dialog.close();if(personal)dialog.innerHTML='';}
  if(screen==='thienco')render();
  else if(openPanel==='thienco'&&worldDialog.open)drawWorldPanel();
  else navigate('thienco');
  if(fromWorld)requestAnimationFrame(()=>{const area=worldDialog.open?worldDialog:main;area.querySelector('[data-action="tc-transfer"]')?.closest('article')?.scrollIntoView?.({block:'center'});});
}
function thienCoModal(content){
  modal(content);
  dialog.scrollTop=0;
  const title=dialog.querySelector('h2');
  title?.setAttribute('tabindex','-1');title?.focus({preventScroll:true});
}
function tcActivePlanNotice(){
  thienCoModal('<article class="tc-section"><h2>Bạn đang thử một cách khác</h2><p>Bạn có thể xem lại, bỏ lần thử này hoặc để nguyên.</p>'+button('Xem lại','tc-review')+button('Bỏ lần thử','tc-plan-cancel-confirm')+button('Để sau','close')+'</article>');
}
// A shared Sổ editor. Quan Mệnh does not display or save the note.
function openResumeCue(t,d){
  const cue=cueView(state,t,d);
  return modal('<article class="vd-cue"><h2>Lần sau làm gì tiếp?</h2><p><b>'+esc(t.title)+'</b></p><form data-form="vd-cue" data-id="'+esc(t.id)+'"><input type="hidden" name="expected" value="'+esc(cue.token)+'"><label>Lời nhắc <input name="text" maxlength="120" autocomplete="off" value="'+esc(cue.text)+'" placeholder="Ví dụ: trang 7, sửa đoạn hai"></label><p class="detail">Hiện ở việc này và Bế quan trong kỳ hiện tại. Để trống để bỏ lời nhắc; lịch sử phiên cũ vẫn còn.</p><div class="row-actions"><button class="primary" type="submit">Lưu lời nhắc</button>'+markupButton('Hủy','close')+'</div></form></article>');
}
async function followConsultation(el,advanced){
  if(screen==='grove'||!el.closest('.tc-book')||!(screen==='thienco'||openPanel==='thienco'&&worldDialog.open))return;
  const stamp=profileStamp(state),rev=el.dataset.rev;
  let authorized;
  try{
    authorized=await atomically(()=>{
      const live=read(localStorage);
      if(profileStamp(live)!==stamp)return null;
      const d=new Date(),v=thienCoView(live,d),tool=consultationClick(v,rev,{advanced});
      return tool?{live,d,tool,v}:null;
    });
  }catch(error){notify(errorMessage(error));return;}
  if(!el.isConnected||profileStamp(state)!==stamp)return;
  if(!authorized){openThienCo();notify('Lựa chọn đã đổi. Hãy xem lại quyền đang dùng.');return;}
  const {live,d,tool,v}=authorized;
  if(tool.kind==='advanced')return thienCoModal(planForm(v,tool.method,tool.pace,d));
  if(tool.kind==='world')return thienCoModal(worldPanel(live));

  // The user chose to enter their ordinary workbook. Only now may the
  // destination read the selected task's date or display its note.
  state=live;
  delete planning.tcTransfer;
  const task=tool.taskId?state.tasks.find(t=>t.id===tool.taskId):null,day=today(d);
  const upcoming=task?.start>day&&task.start<='9999-12-24'?task.start:null;
  const dateView=tool.kind==='agenda'||tool.kind==='resume'&&upcoming;
  journeyTab=dateView?'agenda':'today';
  if(dateView){planning.day=upcoming??day;planning.first=null;}
  if(dialog.open)dialog.close();
  navigate('tasks');
  if(worldDialog.open&&openPanel==='tasks'&&dateView){
    const heading=worldDialog.querySelector('.tt-calendar h2'),box=heading?.getBoundingClientRect(),clip=worldDialog.getBoundingClientRect();
    const fits=box&&box.top>=Math.max(0,clip.top)&&box.bottom<=Math.min(window.innerHeight,clip.bottom);
    const target=fits?heading:worldDialog.querySelector('[data-action="journey-tab"][data-id="agenda"]');
    if(target){if(target===heading)target.tabIndex=-1;target.focus({preventScroll:true});}
  }
  if(tool.kind==='resume'&&task){
    if(available(task,d,state)&&!current(state,task,d))return openResumeCue(task,d);
    notify('Việc này không mở để ghi lời nhắc hôm nay.');
  }
}
async function handleTC(el){
  const {action,id,pace,rev,i}=el.dataset;
  if(action==='tc-consult-direct'||action==='tc-consult-advanced')return followConsultation(el,action==='tc-consult-advanced');
  if(action==='tc-transfer'){
    const route=transferRoute(state);if(!route||screen==='grove')return;
    planning.tcTransfer=route;
    journeyTab='today';
    if(dialog.open)dialog.close();
    if(openPanel==='tasks'&&worldDialog.open)return drawWorldPanel();
    return navigate('tasks');
  }
  if(action==='tc-tool-clear'){
    delete planning.tcTransfer;
    return switchJourney(journeyTab);
  }
  if(action==='tc-tool-date'){
    if(!(openPanel==='tasks'&&worldDialog.open||screen==='tasks'))return;
    const card=transferDatesPanel(state,id,planning.tcTransfer);
    if(card)return thienCoModal(card);
    return;
  }
  const d=new Date(),v=thienCoView(state,d);
  const r=rev??v.rev??'';
  if(action==='tc-use-sample'){
    const f=el.closest('[data-form="tc-plan"]');if(!f)return;
    for(const key of ['action','criterion']){
      const input=f.elements.namedItem(key);
      if(input&&!input.value.trim())input.value=el.dataset[key==='action'?'sampleAction':'sampleCriterion']||'';
    }
    f.elements.namedItem('action')?.focus();return;
  }
  if(action==='tc-context'||action==='tc-context-task'){
    if(v.course?.plan)return tcActivePlanNotice();
    const old=dialog.querySelector('[data-form="tc-consult"]');
    const values=old?new FormData(old):null;
    const draft=values?{aim:values.get('aim'),context:values.getAll('context')}:{}; 
    return thienCoModal(contextForm(state,v,action==='tc-context-task',draft));
  }
  if(action==='tc-transfer-advanced'){
    if(v.course?.plan)return tcActivePlanNotice();
    const ev=worldEvidence(state);if(!ev||v.paused)return;
    return thienCoModal(planForm(v,ev.method??'probe','small',d,ev));
  }
  if(action==='tc-methods'||action==='tc-method'||action==='tc-plan-form'){
    if(v.course?.plan)return tcActivePlanNotice();
    if(v.paused)return thienCoModal('<h2>Thiên Cơ đang tạm dừng</h2><p>Quay lại khi sẵn lòng; không cần theo lịch.</p>'+button('Quay lại','tc-resume')+button('Để sau','close'));
    if(action==='tc-plan-form'||action==='tc-method'&&pace)return thienCoModal(planForm(v,id,el.closest('.tc-picker')?.querySelector('[data-tc-pace]')?.value||pace,d));
    return thienCoModal(methodsForm(v,action==='tc-method'?id:null));
  }
  if(action==='tc-review'&&v.course?.plan)return thienCoModal(reviewForm(v,d));
  if(action==='tc-wait'){if(dialog.open)dialog.close();return;} // Keep the plan without opening another teaching dialog.
  if(action==='tc-data')return thienCoModal(dataForm(state,v));
  if(action==='tc-export')return download(JSON.stringify(thienCoExport(state),null,2),'thien-co-'+today()+'.json');
  if(action==='tc-reject-confirm'||action==='tc-plan-cancel-confirm'||action==='tc-forget-confirm'||action==='tc-remove-receipt-confirm'){
    const next=action==='tc-reject-confirm'?'tc-reject':action==='tc-plan-cancel-confirm'?'tc-cancel':action==='tc-remove-receipt-confirm'?'tc-remove-receipt':'tc-forget';
    const title=next==='tc-remove-receipt'?'Xóa riêng phần bạn đã viết?':next==='tc-forget'?'Xóa toàn bộ dữ liệu Thiên Cơ?':next==='tc-cancel'?'Bỏ phép thử đang giữ?':'Rút lời gợi ý này?';
    const copy=next==='tc-remove-receipt'?'Bỏ các dòng tự viết của lượt này, giữ lựa chọn kết quả. Bạn có thể xóa cả hồ sơ nếu muốn.':next==='tc-forget'?'Xóa quyền quan sát, nhận định, bước thử, lịch sử đối chiếu, dấu chuyển từ phiến đá và tin trong thôn. Việc trong Sổ, Nhật ký, nhân vật và ván nước vẫn còn.':next==='tc-cancel'?'Xóa hai dòng của lần thử này, không ghi kết quả. Công việc và phiên Bế quan vẫn còn.':'Dừng gợi ý này và ngắt liên kết với Sổ. Lựa chọn của bạn và những lần thử vẫn còn. Nếu sau này bạn xin gợi ý mới, cách này có thể xuất hiện lại.';
    return thienCoModal('<article class="tc-section"><h2>'+title+'</h2><p>'+copy+'</p><div class="tc-actions">'+button('Xác nhận',next,'class="primary" data-rev="'+esc(v.rev??'')+'" data-id="'+esc(id??'')+'" data-i="'+esc(i??'')+'"')+button('Giữ lại','close')+'</div></article>');
  }
  if(['tc-reject','tc-cancel','tc-pause','tc-resume','tc-detach','tc-forget','tc-remove-receipt'].includes(action)){
    if(await dispatch({type:action,rev:r,method:id,index:i===undefined?undefined:Number(i)})){
      if(dialog.open){dialog.close();dialog.innerHTML='';}
      openThienCo();
    }
  }
}
async function submitTC(form,values){
  const type=form.dataset.form,rev=String(values.get('rev')??'');
  let a={type,rev};
  if(type==='tc-consult'){
    if(values.get('consent')!=='yes'){dialog.querySelector('[data-error]').textContent='Bạn chưa đồng ý lưu lựa chọn này. Có thể đóng mà không lưu.';return;}
    a={...a,consent:true,taskId:values.get('taskId')||null,expectedTitle:form.querySelector('select[name="taskId"]')?.selectedOptions?.[0]?.textContent,aim:values.get('aim'),context:values.getAll('context')};
  }else if(type==='tc-plan'){
    a={...a,method:values.get('method'),pace:values.get('pace'),action:values.get('action'),criterion:values.get('criterion'),useTask:values.get('linkTask')==='yes'};
  }else if(type==='tc-result'){
    a={...a,result:values.get('result'),transfer:values.get('transfer')==='yes',keep:values.get('keep')==='yes',observation:values.get('observation')||''};
  }else return;
  if(await dispatch(a)){if(dialog.open){dialog.close();dialog.innerHTML='';}openThienCo();requestAnimationFrame(()=>{const area=worldDialog.open?worldDialog:main;const target=type==='tc-plan'?area.querySelector('.tc-plan'):type==='tc-result'?area.querySelector('.tc-card:has(.tc-history)'):area.querySelector('.tc-hero');target?.scrollIntoView?.({block:'start'});});}
}
document.addEventListener('click',async event=>{
  const button=event.target.closest('[data-action]');
  if (!button) return;
  const {action,id,target,i,move}=button.dataset;
  if(action.startsWith('dx-')&&action!=='dx-opening-sample'){
    const area=button.closest('[data-dx-content]');if(!area||button.disabled)return;
    if(action==='dx-planner'){journeyTab='planner';navigate('tasks');switchJourney('planner');return;}
    if(action==='dx-switch'&&button.dataset.release&&!confirm('Bạn có quyền trả phần chưa dùng của khung '+button.dataset.release+' cho việc đang làm? Các hẹn khác và giờ thực đã ghi giữ nguyên.'))return;
    if(action==='dx-switch'&&button.dataset.trade==='yes'&&!confirm('Chuyển việc có thể làm việc đang làm lỡ hạn. Bạn chấp nhận đánh đổi?'))return;
    button.disabled=true;try{
      const next=action==='dx-switch'||action==='dx-return'?'focus':undefined;
      const note=area.querySelector('[data-dx-note]')?.value||'';
      if(await dispatch({type:action,id,signature:button.dataset.signature,note,trade:button.dataset.trade==='yes',release:Boolean(button.dataset.release)},next)&&next){
       focusUI.site='';focusUI.rite=false;focusUI.result='';focusUI.quiet=false;
       if(worldDialog.open)worldDialog.close();navigate('focus');
      }
    }finally{button.disabled=false;}return;
  }
  if(action==='gcl-show-keep'){
    const source=button.closest('.gcl-branch'),group=source?.parentElement;
    if(!group?.matches('.gcl-compare,.bhn-nextday')||!['0','1'].includes(button.dataset.branch))return;
    const target=group.querySelector(':scope > .gcl-branch[data-gcl-branch="'+button.dataset.branch+'"]');
    if(target&&target!==source){target.scrollIntoView({block:'start'});target.querySelector('[data-action="bhn-apply"]:not([data-start-now])')?.focus({preventScroll:true});}
    return;
  }
  if(action==='gcl-forget'){
    if(!button.closest('.gcl')||button.disabled)return;
    if(!confirm('Rút quyền và xóa các dấu lựa chọn? Công việc, lịch và giờ công giữ nguyên.'))return;
    button.disabled=true;try{if(await dispatch({type:action})){switchJourney('today');}}finally{button.disabled=false;}return;
  }
  if(action==='tbs-dismiss'||action==='tbs-undo'||action==='tbs-forget'||action==='tbs-remove'){
    if(!button.closest('.tbs')||button.disabled)return;
    if(action==='tbs-dismiss'){button.closest('article').hidden=true;notify('Dự tính không đổi.');return;}
    if(action==='tbs-forget'&&!confirm('Bỏ quyền và dấu so sánh? Không xóa việc, giờ đã ghi hay lịch đã chọn.'))return;
    button.disabled=true;try{if(await dispatch({type:action,id})){switchJourney('today');}}finally{button.disabled=false;}return;
  }
  if(action==='bhn-complete'&&button.closest('.cultivation-result')){
    button.disabled=true;try{if(await dispatch({type:'complete',id},'tasks')){focusUI.result='';switchJourney('today');}}finally{button.disabled=false;}return;
  }
  if(action==='bhn-opening-dismiss'||action==='bhn-opening-start'){
    const area=button.closest('.bhn-opening');if(!area||button.disabled)return;
    if(action==='bhn-opening-dismiss'){area.hidden=true;return;}
    const start=button.dataset.startNow==='true';
    button.disabled=true;try{
      if(await dispatch({type:action,stamp:button.dataset.stamp,start},start?'focus':'tasks')){
        if(start){focusUI.site='';focusUI.rite=false;focusUI.result='';focusUI.quiet=false;if(worldDialog.open)worldDialog.close();navigate('focus');}
        else switchJourney('today');
      }
    }finally{button.disabled=false;}return;
  }
  if(action==='bhn-fork-tail'||action==='bhn-fork-tail-cancel'){
    const area=button.closest('.bhn-fork-tail');if(!area||button.disabled)return;
    if(action==='bhn-fork-tail-cancel'){area.querySelector('details').open=false;return;}
    button.disabled=true;try{await dispatch({type:action,stamp:button.dataset.stamp,confirm:true});switchJourney('today');}finally{button.disabled=false;}return;
  }
  if(action==='bhn-fork-rescue'||action==='bhn-fork-rescue-cancel'){
    const f=button.closest('form[data-form="bhn-fork-stress"]');if(!f||button.disabled)return;
    if(action==='bhn-fork-rescue-cancel'){f.querySelector('[data-gn-stress-result]').textContent='';return;}
    if(!f.elements.confirmRescue?.checked){notify('Hãy xác nhận dự tính mới và quyền ngắt việc một lần.');return;}
    const start=button.dataset.startNow==='true';
    button.disabled=true;try{
      if(await dispatch({type:action,stamp:f.dataset.stamp,elapsed:f.dataset.elapsed,minutes:f.elements.minutes.value,rescueStamp:button.dataset.rescueStamp,confirm:true,start},start?'focus':'tasks')){
       if(start){focusUI.site='';focusUI.rite=false;focusUI.result='';focusUI.quiet=false;if(worldDialog.open)worldDialog.close();navigate('focus');}
       else switchJourney('today');
      }else switchJourney('today');
    }finally{button.disabled=false;}return;
  }
  if(action==='bhn-fork-dismiss'||action==='bhn-fork-start'){
    if(!button.closest('.giu-nga')||button.disabled)return;
    if(action==='bhn-fork-dismiss'){button.closest('.giu-nga').hidden=true;return;}
    button.disabled=true;try{if(await dispatch({type:action,stamp:button.dataset.stamp},'focus')){focusUI.site='';focusUI.rite=false;focusUI.result='';focusUI.quiet=false;if(worldDialog.open)worldDialog.close();navigate('focus');}else switchJourney('today');}finally{button.disabled=false;}return;
  }
  if(action==='bhn-split'){
    if(!button.closest('.bhn-board')||button.disabled)return;
    const disruption=Boolean(button.closest('.tx-disrupt'));
    button.disabled=true;try{if(await dispatch({type:action,id,allow:button.dataset.allow==='true'})){switchJourney('today');if(disruption)requestAnimationFrame(()=>main.querySelector('.tx-disrupt')?.scrollIntoView({block:'start'}));}}finally{button.disabled=false;}return;
  }
  if(action==='bhn-disruption-apply'||action==='bhn-disruption-cancel'){
    if(!button.closest('.tx-disrupt')||button.disabled)return;
    button.disabled=true;try{if(await dispatch({type:action,stamp:button.dataset.stamp,key:button.dataset.key})){switchJourney('today');}}finally{button.disabled=false;}return;
  }
  if(action==='bhn-carry-open'){
    if(!button.closest('.cultivation')||!state.timer)return;
    journeyTab='today';if(worldDialog.open)worldDialog.close();navigate('tasks');
    requestAnimationFrame(()=>main.querySelector('.bhn-carry')?.scrollIntoView({block:'start'}));return;
  }
  if(action==='bhn-carry-undo'){
    if(!button.closest('.bhn-carry-held')||button.disabled)return;
    button.disabled=true;try{if(await dispatch({type:action}))switchJourney('today');}finally{button.disabled=false;}return;
  }
  if(action==='bhn-return-choice'){
    const panel=button.closest('.bhn-return-choice');if(!panel||button.disabled)return;
    if(!panel.querySelector('[name="returnConfirm"]')?.checked){notify('Xác nhận khung và việc nhường chỗ trước khi quay lại.');return;}
    button.disabled=true;try{if(await dispatch({type:action,stamp:button.dataset.stamp,start:button.dataset.start,end:button.dataset.end,confirm:true}))switchJourney('today');else{sync();const fresh=(worldDialog.open?worldDialog:main).querySelector('.bhn-return-choice');if(fresh)fresh.open=true;}}finally{button.disabled=false;}return;
  }
  if(action==='bhn-carry-switch'){
    const f=button.closest('form[data-form="bhn-carry-preview"]');if(!f||button.disabled||f.dataset.pending)return;
    if(!f.elements.switchConfirm?.checked){notify('Xác nhận việc nhường chỗ trước khi đổi.');return;}
    button.disabled=true;try{if(await dispatch({type:action,id:f.dataset.id,day:button.dataset.day,stamp:button.dataset.stamp,start:button.dataset.start==='true',confirm:true},button.dataset.start==='true'?'focus':undefined)){if(button.dataset.start==='true'){focusUI.site='';focusUI.rite=false;focusUI.result='';focusUI.quiet=false;if(worldDialog.open)worldDialog.close();navigate('focus');}else switchJourney('today');}else{sync();const fresh=[...(worldDialog.open?worldDialog:main).querySelectorAll('form[data-form="bhn-carry-preview"]')].find(x=>x.dataset.id===f.dataset.id);if(fresh){fresh.closest('details').open=true;const q=carryView(state,boardOptions(state,new Date()),{id:f.dataset.id,day:button.dataset.day});fresh.elements.day.value=button.dataset.day;fresh.dataset.stamp=q?.stamp??'';fresh.querySelector('[data-carry-result]').innerHTML=carryResult(q);}}}finally{button.disabled=false;}return;
  }
  if(action==='bhn-carry-commit'||action==='bhn-carry-cancel'){
    const f=button.closest('form[data-form="bhn-carry-preview"]');if(!f||button.disabled||f.dataset.pending)return;
    if(action==='bhn-carry-cancel'){delete f.dataset.stamp;f.querySelector('[data-carry-result]').textContent='';return;}
    if(!f.elements.confirm?.checked){notify('Xác nhận ngày và khung bạn muốn giữ.');return;}
    button.disabled=true;try{if(await dispatch({type:'bhn-carry-hold',id:f.dataset.id,day:button.dataset.day,start:button.dataset.start,end:button.dataset.end,stamp:f.dataset.stamp,confirm:true}))switchJourney('today');else{sync();const fresh=[...(worldDialog.open?worldDialog:main).querySelectorAll('form[data-form="bhn-carry-preview"]')].find(x=>x.dataset.id===f.dataset.id);if(fresh){fresh.closest('details').open=true;const q=carryView(state,boardOptions(state,new Date()),{id:f.dataset.id,day:button.dataset.day});fresh.elements.day.value=button.dataset.day;fresh.dataset.stamp=q?.stamp??'';fresh.querySelector('[data-carry-result]').innerHTML=carryResult(q);}}}finally{button.disabled=false;}return;
  }
  if(action==='bhn-inbox-undo'){
    if(!button.closest('.bhn-inbox-held')||button.disabled)return;
    button.disabled=true;try{if(await dispatch({type:action}))switchJourney('today');}finally{button.disabled=false;}return;
  }
  if(action==='bhn-inbox-hold'||action==='bhn-inbox-cancel'){
    const form=button.closest('form[data-form="bhn-inbox-preview"]');if(!form||button.disabled||form.dataset.pending)return;
    const out=form.querySelector('[data-inbox-result]');
    if(action==='bhn-inbox-cancel'){delete form.dataset.inboxStamp;form.reset();out.replaceChildren();form.closest('details').open=false;return;}
    if(!form.dataset.inboxStamp||form.elements.id.value!==button.dataset.id){notify('Chọn và xem phương án lại.');return;}
    button.disabled=true;try{
      if(await dispatch({type:action,id:button.dataset.id,stamp:form.dataset.inboxStamp,confirm:true})){switchJourney('today');}
      else{delete form.dataset.inboxStamp;if(out)out.textContent='Dữ kiện đã đổi; xem lại.';}
    }finally{button.disabled=false;}return;
  }
  if(action==='bhn-receive-undo'){
    if(!button.closest('.nt-held')||button.disabled)return;
    button.disabled=true;try{if(await dispatch({type:action})){switchJourney('today');}}finally{button.disabled=false;}return;
  }
  if(action==='bhn-receive-commit'||action==='bhn-receive-hold'||action==='bhn-receive-cancel'){
    const form=button.closest('form[data-form="bhn-receive-preview"]');if(!form||button.disabled||form.dataset.pending)return;
    if(action==='bhn-receive-cancel'){
      form.reset();delete form.dataset.receiveStamp;form.querySelector('[data-nt-result]').replaceChildren();form.closest('details').open=false;return;
    }
    if(!form.querySelector('[name="accept"]')?.checked||!form.dataset.receiveStamp){notify('Xác nhận dự tính, ngày và hạn trước khi ghi.');return;}
    const data=Object.fromEntries(new FormData(form));button.disabled=true;
    try{if(await dispatch({type:action,...data,stamp:form.dataset.receiveStamp,confirm:true,slotDay:button.dataset.slotDay,slotStart:button.dataset.slotStart,slotEnd:button.dataset.slotEnd})){switchJourney('today');}
      else{delete form.dataset.receiveStamp;const out=form.querySelector('[data-nt-result]');if(out)out.textContent='Dữ kiện đã đổi hoặc chưa ghi được. Xem ảnh hưởng lại.';}}
    finally{button.disabled=false;}return;
  }
  if(action==='bhn-add-finish'){
    const section=button.closest('.bhn-quick-add'),board=section?.closest('.bhn-board'),form=section?.querySelector('[data-form="bhn-add"]');
    if(!board||!form||form.dataset.pending)return;
    if([...form.querySelectorAll('input,select')].some(el=>el.type==='checkbox'?el.checked!==el.defaultChecked:el.value!==(el.tagName==='SELECT'?([...el.options].find(o=>o.defaultSelected)??el.options[0]).value:el.defaultValue))){
      notify('Việc đang nhập chưa ghi. Bấm Ghi vào Sổ hoặc xóa phần đang nhập trước.');return;
    }
    section.open=false;
    if(button.dataset.declared==='true'){
      const target=board.querySelector('[data-bhn-proposals]')??board.querySelector('.bhn-metrics');
      target?.scrollIntoView({block:'start'});const next=target?.querySelector('button');if(next)next.focus({preventScroll:true});else section.querySelector('summary')?.focus({preventScroll:true});
    }else{
      const next=board.querySelector('.bhn-window-input');if(next){next.open=true;next.querySelector('[name="from"]')?.focus({preventScroll:true});next.scrollIntoView({block:'nearest'});}
    }return;
  }
  if(action==='bhn-apply'||action==='bhn-undo'||action==='bhn-decline'||action==='bhn-start-held'||action==='bhn-refresh'){
    if(!button.closest('.bhn-board')||button.disabled)return;
    if(action==='bhn-refresh'){switchJourney('today');return;}
    if(action==='bhn-decline'){const p=button.closest('[data-bhn-proposals]');p.hidden=true;notify('Chưa thay đổi lịch. Mở lại Hôm nay để xem phương án.');return;}
    button.disabled=true;
    try{
      const start=button.dataset.startNow==='true'||action==='bhn-start-held';
      const args=action==='bhn-start-held'?{id:button.dataset.id,start:button.dataset.slotStart,end:button.dataset.slotEnd}:{start};
      if(button.dataset.partMinutes!==undefined)args.expectedMinutes=Number(button.dataset.partMinutes);
      if(button.dataset.gclStamp!==undefined)args.gclStamp=button.dataset.gclStamp;
      if(button.dataset.tomorrowStamp!==undefined)args.tomorrowStamp=button.dataset.tomorrowStamp;
      if(await dispatch({type:action,stamp:button.dataset.stamp,day:button.dataset.day,key:button.dataset.key,...args},start?'focus':undefined)){
        if(start){focusUI.site='';focusUI.rite=false;focusUI.result='';focusUI.quiet=false;if(worldDialog.open)worldDialog.close();navigate('focus');}
        else if(button.dataset.gclNext==='true'){
          requestAnimationFrame(()=>{const area=worldDialog.open?worldDialog:main;const carry=area.querySelector('.bhn-carry[open]');if(carry){carry.scrollIntoView({block:'start'});carry.querySelector('summary')?.focus({preventScroll:true});}});
        }
      }else if(action==='bhn-apply'||action==='bhn-start-held')switchJourney('today');
    }finally{button.disabled=false;}
    return;
  }
  if(action==='vong-opening-sample'||action==='bhn-opening-sample'||action==='dx-opening-sample'||action==='tx-opening-sample'||action==='tx-disruption-opening-sample'||action==='tbs-opening-sample'||action==='gn-opening-sample'||action==='gn-split-opening-sample'||action==='nt-opening-sample'||action==='gcl-opening-sample'||action==='gcl-compare-opening-sample'){
    if(requestedView!=='today'||state.profile||failed||button.disabled||!button.closest('.cm-welcome'))return;
    if(!boardLockAvailable())return notify('Không thể mở lịch mẫu an toàn ở trình duyệt này. Bạn vẫn có thể tạo Sổ trống.');
    button.disabled=true;
    try{
      const sample=await atomically(()=>{
        if(localStorage.getItem(SAVE_KEY)!==null)throw Error('Đã có hồ sơ ở cửa sổ khác. Lịch mẫu không ghi đè hồ sơ đó.');
        const sample=action==='gcl-compare-opening-sample'?gclCompareSample():action==='gcl-opening-sample'?giapCotLucSample():action==='nt-opening-sample'?nhanThemSample():action==='gn-split-opening-sample'?giuNgaSplitSample():action==='gn-opening-sample'?giuNgaSample():action==='tbs-opening-sample'?tuBietSucSample():action==='tx-disruption-opening-sample'?thuXaDisruptionSample():action==='tx-opening-sample'?thuXaSample():action==='dx-opening-sample'?dxSample(focusUI.client):action==='bhn-opening-sample'?boardSample():openingSample();
        write(localStorage,sample.state);
        return sample;
      });
      state=sample.state;screen='tasks';planning.cmDay=sample.focusDay??sample.day;planning.cmView='day';
      if(action==='dx-opening-sample'){navigate('focus');return;}
      if(action==='bhn-opening-sample'||action==='tx-opening-sample'||action==='tx-disruption-opening-sample'||action==='tbs-opening-sample'||action==='gn-opening-sample'||action==='gn-split-opening-sample'||action==='nt-opening-sample'||action==='gcl-opening-sample'||action==='gcl-compare-opening-sample'){switchJourney('today');requestAnimationFrame(()=>main.querySelector('.bhn-board')?.scrollIntoView({block:'start',behavior:'instant'}));return;}
      switchJourney('planner');
      if(sample.focusDay)requestAnimationFrame(()=>{
        const card=main.querySelector('[data-opportunity]');
        card?.querySelector('h3')?.focus({preventScroll:true});
        card?.scrollIntoView({block:'start',behavior:'instant'});
      });
      else main.querySelector('.cm-sheet > [data-cm="preview"]')?.click();
    }catch(error){notify(errorMessage(error));}
    finally{button.disabled=false;}
    return;
  }
  if(action==='tt-desk-toggle'||action==='tt-desk-dismiss'){
    if(screen!=='tasks'||journeyTab!=='today'||worldDialog.open||dialog.open||
      !button.closest('[data-today-desk]'))return;
    if(action==='tt-desk-toggle')deskSession.enabled=!deskSession.enabled;
    else if(button.dataset.slot){
      deskSession.dismissed.add(button.dataset.slot);
      // Restore a stable point after dismissing the active cue deliberately.
      button.closest('[data-today-desk]').querySelector('[data-action="tt-desk-toggle"]')?.focus({preventScroll:true});
    }
    return refreshTodayDesk();
  }
  if(action==='cm-analyze'){
    const day=button.dataset.day||today();
    return thienCoModal(chapMenhInsight(state,day,new Date(),{granted:true}));
  }
  if(action==='cm-ui'){
    event.preventDefault();
    if(dialog.open&&!button.closest('.cm-plan')){dialog.close();dialog.innerHTML='';}
    const refresh=()=>{
      if(screen!=='tasks'&&!(worldDialog.open&&openPanel==='tasks')){journeyTab='planner';navigate('tasks');}
      switchJourney('planner');
    };
    return await chapMenhEvent(button,{state,planning,dispatch,refresh,notify});
  }
  if(action==='qm-review-enroll-open'){
    return thienCoModal('<div data-quan-menh>'+qmReviewEnrollment(state,state.tasks.find(t=>t.id===id))+'</div>');
  }
  if(action==='qm-review-enable'&&dialog.open&&button.closest('[data-quan-menh]')){
    if(await dispatch({type:'qm-review-enroll',taskId:id,kind:'custom',rev:button.dataset.rev,consent:true})){
      dialog.close();dialog.replaceChildren();
    }
    return;
  }
  if(action==='qm-review-open'){
    const view=qmReviewView(read(localStorage),new Date());
    return thienCoModal('<div data-quan-menh>'+qmReviewPanel(view)+'</div>');
  }
  if(action==='qm-review-forget'){
    if(await dispatch({type:'qm-review-forget',rev:button.dataset.rev})&&dialog.open&&button.closest('[data-quan-menh]')){
      dialog.close();dialog.replaceChildren();
    }
    return;
  }
  if(action==='qm-open')return thienCoModal('<div data-quan-menh>'+quanMenhPanel(state)+'</div>');
  if(action==='qm-clear'&&button.closest('[data-quan-menh]'))return thienCoModal('<div data-quan-menh>'+quanMenhPanel(state)+'</div>');
  if(action==='qm-handoff'&&dialog.open&&button.closest('[data-quan-menh]')){
    const {target,draft,minutes,method,reviewRev}=button.dataset;
    if(target==='focus'){
      if(!canLinkFocus(state,state.tasks.find(t=>t.id===id),new Date())){
        return thienCoModal('<div data-quan-menh>'+quanMenhPanel(state)+'</div>');
      }
      dialog.close();dialog.replaceChildren();
      focusUI.site='';focusUI.rite=false;focusUI.result='';focusUI.task=id;
      return navigate('focus');
    }
    if(target==='draft'&&draft?.trim()){
      if(reviewRev){
        const view=qmReviewView(read(localStorage),new Date());
        if(view.state!=='due'||view.rev!==reviewRev)
          return thienCoModal('<div data-quan-menh>'+qmReviewPanel({state:'off'})+'</div>');
      }
      focusUI.practice=false;
      thienCoModal('<section data-quan-menh class="tc-section qm-draft"><h2>Ghi bước thử vào Sổ</h2>'+
        '<form data-form="qm-draft"'+(reviewRev?' data-review-rev="'+esc(reviewRev)+'"':'')+'><label>Việc muốn thử<input name="title" required maxlength="100" value="'+esc(draft.trim().slice(0,100))+'"></label>'+
        '<label>Thời lượng dự kiến (phút)<input name="minutes" type="number" min="1" max="120" required value="'+
        ([5,10,15,25].includes(Number(minutes))?Number(minutes):15)+'"></label>'+
        '<label>Cách thử và dấu hiệu để xem lại<textarea name="method" rows="3" maxlength="400">'+esc(method?.slice(0,400))+'</textarea></label>'+
        '<p class="detail">Lưu thành việc thường trong Sổ, không tự chiếm giờ. Có thể sửa hoặc bỏ.</p>'+
        '<div class="tc-actions"><button class="primary" type="submit">Ghi vào Sổ</button>'+
        markupButton('Không lưu','close')+'</div></form></section>');
    }
    return;
  }
  if(action==='tc-open')return openPublicDoor();
  if(action==='tc-public-walk')return choosePublicWalk(button);
  if(action==='tc-stone-practice-walk'){
    if(!new URLSearchParams(globalThis.location?.search||'').has('tcOrientationResearch')||screen!=='home'||!dialog.open||worldDialog.open||!button.closest('.tp-alternative')||!village)return;
    const current=village,stamp=profileStamp(state),valid=()=>screen==='home'&&village===current&&profileStamp(state)===stamp&&!worldDialog.open;
    dialog.addEventListener('close',()=>{if(valid()&&!dialog.open&&!document.hidden)current.approach('gate',valid);},{once:true});
    dialog.close();return;
  }
  if(action==='tc-orient-journal'){
    if(!taskPracticeEnabled()||!new URLSearchParams(globalThis.location?.search||'').has('tcOrientationResearch')||screen!=='home'||!dialog.open||!button.closest('.tp-alternative'))return;
    dialog.close();dialog.innerHTML='';journeyTab='today';planning.tcPracticeEntry=true;return navigate('tasks');
  }
  if(action==='tc-practice-exit'){
    if(openPanel!=='tasks'||!worldDialog.open||!button.closest('[data-tc-practice-entry]'))return;
    delete planning.tcPracticeEntry;drawWorldPanel();return;
  }
  if(action==='tc-compare-sources'){const root=button.closest('[data-two-sources]');if(dialog.open&&root)renderComparison(root);return;}
  if(action==='tc-task-practice')return openTaskPractice(state.tasks.find(t=>t.id===id));
  if(action==='tc-handoff-choice')return handoffResult(button.dataset.choice);
  if(action==='tc-handoff-copy')return copyHandoff(i);
  if(action==='tc-start-sketch-task')return beginTaskSketch();
  if(action==='tc-sketch-practice')return sketchEntryOpen();
  if(action==='tc-sketch-original'||action==='tc-sketch-study')return setSketchMode(dialog.querySelector('[data-sketch-practice]'),sketchFrame,action==='tc-sketch-study'?'study':'original');
  if(action==='tc-legacy')return openThienCo();
  if(action==='close'&&button.closest('.tp-entry'))return dialog.close();
  sound(true);
  if (!['complete','turn','world-interact'].includes(action)) cue('click');
  const rect=button.getBoundingClientRect();
  const origin={x:rect.left+rect.width/2,y:rect.top+rect.height/2};
  const task=state.tasks.find(t=>t.id===id);
  if(action==='vd-read-empty-desk'){
    if(screen==='home'&&atReceivingBank()&&dialog.querySelector('.vd-elder-away'))return modal(ledgerPanel(state,new Date(),false,true));
    return;
  }
  if(action==='vd-follow-resident'){
    if(screen!=='home'||atReceivingBank()||!dialog.open||dialog.querySelector('.place-dialog')?.dataset.gearSite!=='elder')return;
    const panel=residentFollowPanel(state,button.dataset.route,typeof navigator.locks?.request==='function');
    if(panel)return thienCoModal(panel);
    return;
  }
  if(action==='vd-follow'){
    const source=followSource(button);if(!source)return;
    return followController.manual(button.dataset,source);
  }
  if(action==='vd-khe-open'){
    if(!returnedHermit(state)||!dialog.open||dialog.querySelector('.place-dialog')?.dataset.gearSite!=='hermit')return;
    return openKhe({modal:thienCoModal,onClose:()=>{if(dialog.open)dialog.close();}});
  }
  if(action==='vd-forge-open'){
    if(screen!=='home'||!dialog.open||dialog.querySelector('.place-dialog')?.dataset.gearSite!=='forge')return;
    if(pendingForgeWorld)await pendingForgeWorld;
    if(!vdForgeScene(state)?.principal)return;
    if(await dispatch({type:'vdForge',site:'forge',pick:'observe',rev:vdForgeRev(state)})&&screen==='home')
      openVetCan({modal,dispatch,getState:()=>state,onClose:()=>{if(dialog.open)dialog.close();dialog.innerHTML='';}});
    return;
  }
  if(action.startsWith('vd-ledger-')){
    const {site,rev}=button.dataset,pick=action.slice('vd-ledger-'.length);
    const realStone=screen==='explore'&&dialog.open&&!!dialog.querySelector('.vd-stone');
    const shift=stallScene(state.vdStall);
    const cameBack=!!(village?.stallWitness()?.anReturn?.arrived&&village?.stallWitness()?.atAn);
    const realElder=screen==='home'&&!atReceivingBank()&&(!(shift.active&&shift.shop)||cameBack)&&dialog.open&&Boolean(dialog.querySelector('[data-gear-site="elder"],.vd-ledger'));
    if(site==='trail'&&!realStone||site==='elder'&&!realElder||!['trail','elder'].includes(site))return;
    if(pick==='open'){
      const q=ledgerStory(state);
      if(!ledgerClockBack(state)&&q.stage==='filed'&&q.mature&&q.reviewed===null)await dispatch({type:'vdLedger',pick:'review',site,rev:ledgerRevision(state)});
      return modal(ledgerPanel(state));
    }
    if(pick==='ask')return modal(ledgerConfirm(state));
    if(!['copy','file','discard'].includes(pick))return;
    if(await dispatch({type:'vdLedger',pick,site,rev})){
      if(pick==='copy'&&realStone)return thienCoModal(stonePanel(state));
      if(realElder)return modal(ledgerPanel(state,new Date(),pick==='file'));
    }
    return;
  }
  if(action.startsWith('vd-stone-')){
    if(screen==='explore'&&dialog.querySelector('.vd-stone'))return handleStone(button,{state,modal:thienCoModal,dispatch,getState:()=>state});
    return;
  }
  if(action==='vd-live-stall-walk'){
    if(screen!=='home'||!dialog.open||!button.closest('[data-gear-site="elder"]')||!new URLSearchParams(globalThis.location?.search||'').has('vdGroundConversationResearch')||!village)return;
    const current=village,stamp=profileStamp(state),valid=()=>screen==='home'&&village===current&&profileStamp(state)===stamp&&!!current.stallWitness()?.autonomousOriginal&&!current.stallWitness()?.receiptElsewhere;
    if(!valid())return;
    dialog.addEventListener('close',()=>{if(valid()&&!dialog.open&&!worldDialog.open&&!document.hidden)current.approach('market',valid);},{once:true});dialog.close();return;
  }
  if(action.startsWith('vd-stall-')){
    // This illustrated view is the present village, not a flashback.
    // It's also reachable from Lâm and the map, so guard the shared handler.
    if(atReceivingBank())return thienCoModal('<article class="vd-stall"><h2>Dưới mái sạp</h2><p>Cuốn sổ còn mở trên hiên. An đang coi lượt nước.</p>'+markupButton('Khép lại','close')+'</article>');
    const stallFlags=new URLSearchParams(globalThis.location?.search||'');
    const groundWalk=stallFlags.has('stallGroundWalkResearch')||stallFlags.has('recipientReceiptResearch')&&stallFlags.has('recipientStanceResearch')&&stallFlags.has('recipientJoinedTagResearch')&&stallFlags.has('recipientCueResearch')&&stallFlags.has('recipientRouteProbe');
    if(stallFlags.has('vdLiveCaptionResearch')&&groundWalk&&screen==='home'&&action==='vd-stall-open'&&dialog.open&&!worldDialog.open){
      const w=village?.stallWitness(),phase=w?.receipt?.custody?.phase;
      const activelyMoving=w?.nativeReceiptResearch&&!w.receiptElsewhere&&
        (w.seedMoving||w.pickupStage&&w.pickupStage!=='none'&&(!w.outdoorDeposit&&!w.seedAtHall)&&w.lamGoal||
         ['verified','receiving','bag-full-open','departing'].includes(phase)&&!w.receipt?.done);
      if(activelyMoving){
        const prefix=stallFlags.has('vdGroundConversationResearch')&&w.autonomousOriginal&&button.dataset.from==='elder'?'Lâm đã nhận trông thúng. ':'';
        const text=prefix+(['verified','receiving','bag-full-open'].includes(phase)?'Người xóm dưới đang đong giống.':
          phase==='departing'?'Túi giống đã buộc. Người xóm dưới đang chuẩn bị đi.':
          w.seedMoving?'Lâm đang bưng thúng giống.':'Lâm đang đi về phía kệ hàng.');
        const current=village,stamp=profileStamp(state);
        dialog.addEventListener('close',()=>{
          if(screen!=='home'||village!==current||profileStamp(state)!==stamp||dialog.open||worldDialog.open)return;
          const hint=main.querySelector('[data-tp-arrival]');if(!hint)return;
          hint.textContent=text;hint.dataset.result='live-stall';hint.hidden=false;
          setTimeout(()=>{if(hint.isConnected&&hint.dataset.result==='live-stall')hint.hidden=true;},6500);
        },{once:true});dialog.close();return;
      }
    }
    if(groundWalk&&screen==='home'&&village&&action==='vd-stall-change'&&['watch','carry','switch','lift'].includes(button.dataset.pick)){
      const physical=village.stallWitness();
      if(stallFlags.has('vdGroundConversationResearch')&&physical?.nativeReceiptResearch&&['watch','carry'].includes(button.dataset.pick)&&!physical.atAn){
        const current=village;dialog.addEventListener('close',()=>{if(screen==='home'&&village===current)current.stallGroundWalk('elder')},{once:true});dialog.close();return;
      }
      village.stallBeginPhysical();
    }
    return handleStall(button,{state,modal:thienCoModal,dispatch,getState:()=>state,
      witness:groundWalk&&screen==='home'&&village?()=>village.stallWitness():undefined,
      travel:(groundWalk?screen==='home'&&Boolean(village):!['grove','explore'].includes(screen))?id=>{
        if(groundWalk){
          // The existing worldDialog close handler clears the native pose and
          // current path. Start only after that handler on the same mount.
          const current=village,launch=()=>{if(screen==='home'&&village===current)current?.stallGroundWalk(id);};
          if(dialog.open)dialog.close();
          if(worldDialog.open){worldDialog.addEventListener('close',launch,{once:true});worldDialog.close();}
          else launch();
          return;
        }
        if(dialog.open)dialog.close();if(worldDialog.open)worldDialog.close();
        if(screen!=='home')navigate('home');village?.travel(id);
      }:undefined});
  }
  if(action==='vd-flow-forward'){
    if(!(screen==='tasks'||worldDialog.open&&openPanel==='tasks')||button.closest('[data-task-row]')?.dataset.taskRow!==id)return;
    const forward=forwardView(state,id);if(!forward?.rows.length)return;
    modal(forwardPanel(forward));dialog.querySelector('.vd-forward h2')?.focus({preventScroll:true});
    return;
  }
  if(action==='vd-flow-forward-edit'){
    if(!dialog.open||!(screen==='tasks'||worldDialog.open&&openPanel==='tasks'))return;
    const source=button.closest('[data-vd-flow-forward]')?.dataset.vdFlowForward;
    if(source&&task&&forwardView(state,source)?.rows.some(row=>row.id===id)){
      openTaskForm(task);
      const title=dialog.querySelector('h2');
      if(title){title.tabIndex=-1;title.focus({preventScroll:true});}
    }
    return;
  }
  if(action==='vd-flow-detail'){
    const link=flowView(state,id),t=link&&state.tasks.find(x=>x.id===link.id);
    if(!t)return;
    const date=x=>x?x.split('-').reverse().join('/'):'Chưa đặt';
    return modal('<article class="vd-cue vd-flow"><small>VIỆC CẦN LÀM TRƯỚC</small><h2>'+esc(t.title)+'</h2><p>'+(link.done?'Đã ghi hoàn thành':'Chưa ghi hoàn thành')+' · '+esc(t.priority==='Cao'?'Ưu tiên cao':'Ưu tiên '+t.priority.toLocaleLowerCase('vi'))+'</p><p>Bắt đầu: '+esc(date(t.start))+' · Hạn: '+esc(date(t.due))+'</p><div class="row-actions">'+markupButton('Sửa việc trước','edit','data-id="'+esc(t.id)+'"')+markupButton('Quay lại','close')+'</div></article>');
  }
  if(action==='vd-flow-open'){
    const t=state.tasks.find(x=>x.id===id);if(!t||t.period!=='once')return;
    const linked=flowView(state,id),choices=flowChoices(state,id);
    return modal('<article class="vd-cue vd-flow"><h2>Thứ tự việc</h2><p><b>'+esc(t.title)+'</b></p><form data-form="vd-flow" data-id="'+esc(id)+'"><input type="hidden" name="expected" value="'+esc(flowToken(state,id))+'"><label>Việc cần làm trước<select name="before"><option value="">Không đặt thứ tự</option>'+choices.map(x=>'<option value="'+esc(x.id)+'"'+(linked?.id===x.id?' selected':'')+'>'+esc(x.title)+'</option>').join('')+'</select></label><p class="detail">Sổ hiện tình trạng của việc trước. Không khóa việc sau, không đổi ngày hoặc phần thưởng.</p><div class="row-actions"><button class="primary" type="submit">Lưu thứ tự</button>'+markupButton('Hủy','close')+'</div></form></article>');
  }
  if(action==='vd-cue-open'){
    const t=state.tasks.find(x=>x.id===id);if(!t)return;
    return openResumeCue(t,new Date());
  }
  if(action==='vd-elder-tilt'||action==='vd-elder-ask-memory'){
    if(!dialog.open||screen!=='home')return;
    const page=dialog.querySelector('.vd-oldpage');
    if(!page)return;
    // The book stays on the desk when its owner goes to the bank. The old
    // page can still be examined; his speaking voice cannot follow him.
    if(action==='vd-elder-tilt'){tiltOldPage(page);return;}
    const shift=stallScene(state.vdStall);
    if(!realElderContact()||shift.active&&shift.shop){
      page.querySelector('.vp-observation').textContent='An đã rời hiên. Cuốn sổ vẫn ở đây.';
      return;
    }
    const stamp=hallPages.get(page);
    if(stamp!==profileStamp(state)||button.hidden||!page.contains(button)||!page.querySelector('.vp-memory[hidden]'))return;
    revealOldMemory(page);
    if(shift.active||state.vdHallMemory||document.hidden)return;
    void saveHallHearing(issueHallHearing(state,new Date()),stamp);
    return;
  }
  if(action==='vd-elder-memory'){
    if(!dialog.open||dialog.querySelector('.place-dialog')?.dataset.gearSite!=='elder'||!realElderContact())return;
    const shift=stallScene(state.vdStall),atShop=shift.active&&shift.shop,atBank=screen==='explore';
    if(!atShop&&!atBank){
      const stamp=hallContacts.get(button.closest('.place-dialog'));
      if(stamp!==profileStamp(state))return;
      modal(oldPageMarkup());
      const page=dialog.querySelector('.vd-oldpage');
      hallPages.set(page,stamp);page.querySelector('h2')?.focus({preventScroll:true});return;
    }
    const memory=elderMemoryAtShop;
    const gesture=atBank?'An dời một chân để đứng vững hơn bên rãnh.':atShop?'An đưa mắt về phía hiên đình, tay giữ hờ miệng thúng.':'An khép cuốn sổ lại, để ngón tay ở mép trang.';
    return modal('<article class="place-dialog"><img class="place-portrait" src="/assets/cinematic/elder-portrait.webp" alt="" width="96" height="118"><div><h2>Trưởng làng An</h2><p>'+esc(memory)+'</p><p class="detail">'+esc(gesture)+'</p>'+markupButton('Rời đi','close')+'</div></article>');
  }
  if(action.startsWith('tc-world-'))return handleWorld(button,{state,modal:thienCoModal,dispatch,getState:()=>state,openHub:openThienCo});
  if(action.startsWith('tc-'))return handleTC(button);
  if(action==='quick-drop'){quickFailures.splice(Number(i),1);showQuickFailures();return;}
  if(action==='quick-retry'){const input=main.querySelector('#quick-title');if(input&&!input.value){input.value=quickFailures.splice(Number(i),1)[0]??'';showQuickFailures();input.focus();}else notify('Ghi hoặc xóa nháp hiện tại trước khi dùng lại việc.');return;}
  if(action==='tt-diary-discard-draft'){diaryDraft=null;button.closest('.tt-draft-note')?.remove();return;}
  if(action==='tt-echo-open')return modal(echoPanel(state));
  if(action==='tt-echo-read'){if(await dispatch({type:'ttEchoRead',id}))modal(echoPanel(state));return;}
  if(action==='tt-echo-delete'){
    return modal('<h2>Xóa lời gửi này?</h2><p>Lời gửi sẽ bị xóa, không ảnh hưởng tiến trình.</p><form data-form="tt-echo-delete" data-id="'+esc(id)+'"><div class="row-actions"><button class="primary">Xóa lời gửi</button><button type="button" data-action="tt-echo-open">Quay lại</button></div></form>');
  }
  if(action.startsWith('retreat-'))return handleCultivation(button,{
    state,modal,dispatch,notify,getState:()=>state,
    preview:id=>{if(screen==='grove'||!Object.hasOwn(cultivationTracks,id))return;showWorldPanel('character','paths');if(openPanel==='character')changePreview('path',id,'path-preview');},
    close:()=>{if(dialog.open)dialog.close();if(worldDialog.open)worldDialog.close();openPanel='';},
    travel:(id,mode)=>{if(screen==='grove')return false;if(screen!=='explore')navigate('explore');return walk?.travel(id,mode)??false;},
    focus:(taskId,placeId)=>{focusUI.result='';focusUI.rite=false;focusUI.site=placeId||'';focusUI.task=taskId||'';return navigate('focus');}
  });
  if(action.startsWith('tt-'))return planningClick(button,{state,planning,dispatch,modal,dialog,switchJourney,getState:()=>state});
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
      const fromHc=Boolean(button.closest('.hc-core'));
      showWorldPanel('character','dao');
      if(fromHc)worldDialog.querySelector('.dao-sheet')?.scrollIntoView?.({block:'start'});
      return;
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
      modal(realmRite(state,true));dialog.scrollTop=0;return;
    case 'realmAdvance':
      if(button.disabled||!dialog.open||screen==='grove')return;
      button.disabled=true;
      if(!await dispatch({type:action,stage:Number(i)},'home'))button.disabled=false;
      return;
    case 'realm-visit':
      if(screen==='grove')return;
      if(worldDialog.open)worldDialog.close();
      modal(realmRite(state));dialog.scrollTop=0;return;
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
      if(!dialog.open||(target==='elder'?!realElderContact():screen!=='home')||!pendingWith(state,target).includes(id))return;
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
      focusUI.site='';focusUI.rite=false;
      return showWorldPanel('focus');
    case 'encounter-choice': {
      const encounter=button.closest('[data-scene-event]');
      if(!dialog.open||!dialog.contains(encounter)||button.disabled||encounter.hasAttribute('aria-busy'))return;
      if(target==='elder'&&!realElderContact()){
        dialog.querySelector('[data-error]').textContent=atReceivingBank()?'An đang ở bờ nhận nước.':'An đã trở về đình.';
        return;
      }
      encounter.setAttribute('aria-busy','true');
      button.disabled=true;
      const receipt={};
      const saved=await dispatch({type:'encounterChoose',id,node:button.dataset.node,choice:move,site:target},undefined,origin,undefined,receipt);
      const current=eventRecord(state,id);
      if(saved&&dialog.open&&dialog.contains(encounter)&&current&&id==='rootblade'&&move==='leave'&&current.node==='marked'&&new URLSearchParams(globalThis.location?.search||'').has('vdGroundConversationResearch')){
        dialog.close();notify('Đã ghi dấu rễ trúc. Có thể quay lại lấy kiếm.');return;
      }
      if(saved&&dialog.open&&dialog.contains(encounter)&&current)
        showEncounter(id,target,{resolved:current.trail.at(-1)?.choice===move,fieldLesson:receipt.lesson});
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
    case 'destiny-backup': return download(localStorage.getItem(PRE_DESTINY_BACKUP),'thien-menh-truoc-0.3.7.json');
    case 'equipment-backup': return download(localStorage.getItem(PRE_EQUIPMENT_BACKUP),'thien-menh-truoc-0.3.8.json');
    case 'paths-backup': return download(localStorage.getItem(PRE_PATHS_BACKUP),'thien-menh-truoc-0.4.0.json');
    case 'dao-backup': return download(localStorage.getItem(PRE_DAO_BACKUP),'thien-menh-truoc-0.3.9.json');
    case 'exploration-backup': return download(localStorage.getItem(PRE_EXPLORATION_BACKUP),'thien-menh-truoc-0.3.4.json');
    case 'plans-backup': return download(localStorage.getItem(PRE_PLANS_BACKUP),'thien-menh-truoc-0.3.3b.json');
    case 'grove-backup': return download(localStorage.getItem(PRE_GROVE_BACKUP),'thien-menh-truoc-thanh-truc-lam.json');
    case 'combat-backup': return download(localStorage.getItem(PRE_COMBAT_BACKUP),'thien-menh-truoc-0.3.6.json');
    case 'grove-rest': return ['home','map'].includes(screen)&&dispatch({type:'groveRest'});
    case 'grove-remedy': return screen!=='grove'&&dispatch({type:'groveRemedy'});
    case 'nav':
      if(button.closest('.tc-section,.tc-book')){if(dialog.open){dialog.close();dialog.innerHTML='';}if(target==='tasks')journeyTab='today';}
      if(target==='focus')focusUI.site='';return navigate(target);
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
    case 'vd-forge-ground': return village?.inspectForgeObject(button.dataset.witness);
    case 'world-ridge':return village?.inspectRidge();
    case 'world-wayboard':return village?.inspectWayboard();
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
    case 'cm-focus-start':{
      const {day,start,end}=button.dataset;
      if(button.disabled)return;
      button.disabled=true;
      try{
        if(await dispatch({type:'focusStart',task:id,mode:'continuous',minutes:Math.min(120,Number(end)-Number(start)),
          commitment:{day,start:Number(start),end:Number(end)},fromDeskCue:button.dataset.deskStart==='true'})){
          focusUI.site='';focusUI.rite=false;
          navigate('focus');
        }
      }finally{button.disabled=false;}
      return;
    }
    case 'cm-focus-open':
      if(state.timer?.id!==id)return;
      focusUI.site='';focusUI.rite=false;
      return navigate('focus');
    case 'focus-for':
      if(button.closest('.tc-section,.tc-book')&&dialog.open){dialog.close();dialog.innerHTML='';}
      focusUI.site='';focusUI.result='';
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
    case 'capacity-look':
      if(task?.period==='long')modal(capacityPanel(state,task,undefined,new Date(),{restEnabled:capacityRestEnabled()}));
      return;
    case 'capacity-recheck':
      if(task?.period==='long')modal(capacityPanel(state,task,dialog.querySelector('#capacity-cut')?.value,new Date(),{restEnabled:capacityRestEnabled()}));
      return;
    case 'capacity-rest-recheck':
      if(capacityRestEnabled()&&task?.period==='long'&&button.closest('.capacity-panel')){
        modal(capacityPanel(state,task,button.dataset.cutoff,new Date(),{
          restEnabled:true,restDay:dialog.querySelector('#capacity-rest-day')?.value??''
        }));
        const answer=dialog.querySelector('[data-rest-answer]');
        answer?.focus({preventScroll:true});answer?.scrollIntoView({block:'nearest'});
      }
      return;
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
    case 'hud-complete': return dispatch({type:'complete',id});
    case 'story': return openStory();
    case 'story-index': modal(storyIndex(state));dialog.classList.add('reading');return dialog.querySelector('#story-title')?.focus({preventScroll:true});
    case 'story-read': return openChapter(id);
    case 'tkc':
      modal(tangKinhCac(state));dialog.classList.add('reading');
      return dialog.querySelector('#tkc-title')?.focus({preventScroll:true});
    case 'cp-open': return openCongPhap(id);
    case 'cp-later': {dialog.close();return dispatch({type:'cpSeen',id});}
    case 'cp-practice':
    case 'cp-unpractice':
      if(await dispatch({type:action==='cp-practice'?'cpPractice':'cpUnpractice',id}))refreshCongPhap(id);
      return;
    case 'cp-focus': dialog.close();return navigate('focus');
    case 'cp-journal': dialog.close();journeyTab='journal';return navigate('tasks');
    case 'ngam-den': return startNgamDen();
    case 'ngam-skip': return village?.endTour();
    case 'ngam-done': {dialog.close();return dispatch({type:'ngamDen',line:''});}
    case 'reveal':
      modal(chestContent(id,true));
      dialog.querySelector('button').focus({preventScroll:true});
      cue('chest');
      return;
    case 'delete':
      return modal('<h2>Xóa mục tiêu</h2><p>Xóa “'+esc(task?.title)+'”? Phần thưởng đã ghi nhận vẫn được giữ.'+(linkedCount(state,id)?' '+linkedCount(state,id)+' liên kết thứ tự cũng sẽ bị bỏ.':'')+(state.tasks.find(t=>t.id===task?.goal)?.creditSteps?' Giữ phần góp đã ghi. Hoàn tác lần ghi qua Chi tiết của dự án sẽ thu hồi thưởng của bước đã xóa.':'')+'</p><form data-form="delete" data-id="'+esc(id)+'"><div class="row-actions"><button class="primary">Xác nhận xóa</button><button type="button" data-action="close">Hủy</button></div></form>');
    case 'advance':
    case 'decrease':
      if(!task)return;
      return modal('<h2>'+(action==='advance'?'Ghi tiến độ':'Giảm tiến độ')+'</h2><p>'+esc(task.title)+'</p><form data-form="'+action+'" data-id="'+esc(id)+'"><label>'+
        (modeOf(task)==='percent'?'Số điểm phần trăm':inHours(task)?'Số giờ':task.unit?'Số '+esc(task.unit):'Số đơn vị')+
        '<input name="amount" type="number" min="'+(inHours(task)?'0.016666':'1')+'" step="'+(inHours(task)?'any':'1')+'" max="'+(inHours(task)?task.target/60:task.target)+'" value="'+(inHours(task)?Math.min(1,task.target/60):1)+'" required></label><div class="row-actions"><button class="primary">Xác nhận</button><button type="button" data-action="close">Hủy</button></div></form>');
    case 'import': return picker.click();
    case 'export': {
      const {vdFollow,...transferable}=withoutQmReview(state);
      return download(JSON.stringify(transferable),'thien-menh-'+today()+'.json');
    }
    case 'raw': return download(localStorage.getItem(SAVE_KEY),'thien-menh-du-lieu.json');
    case 'legacy-backup': return download(localStorage.getItem(LEGACY_BACKUP),'thien-menh-truoc-0.2.7.json');
    case 'previous': return download(previous(localStorage),'thien-menh-truoc-khi-nhap.json');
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
  planningInput(event,planning);
  const edited=event.target.closest?.('form[data-form]');
  if(edited?.dataset.form==='bhn-fork-stress'&&event.target.name==='minutes')edited.querySelector('[data-gn-stress-result]').textContent='';

  if(edited?.dataset.form==='bhn-inbox-preview'&&event.target.name==='id'){delete edited.dataset.inboxStamp;edited.querySelector('[data-inbox-result]')?.replaceChildren();}
  if(edited?.dataset.form==='bhn-carry-preview'&&event.target.name==='day'){delete edited.dataset.stamp;edited.querySelector('[data-carry-result]').textContent='';}

  if(edited?.dataset.form==='bhn-stress'){
    if(event.target.name==='id'){const n=Number(event.target.selectedOptions[0].dataset.minutes),input=edited.elements.minutes;input.min=n;input.value=Math.min(1440,n+5);}
    edited.querySelector('[data-stress-result]').textContent='';
  }
  if(edited?.dataset.form==='bhn-receive-preview'&&event.target.name!=='accept'){
    delete edited.dataset.receiveStamp;const out=edited.querySelector('[data-nt-result]');if(out?.children.length)out.textContent='Đã sửa bản nháp. Xem ảnh hưởng lại trước khi ghi.';
  }
  if(edited&&['diary','focus','focus-confirm','bhn-add'].includes(edited.dataset.form)){
    if(edited.dataset.form==='diary'&&!diaryBase.has(edited))diaryBase.set(edited,edited.querySelector('textarea')?.defaultValue??'');
    edited.dataset.tuDirty='true';
  }
  if(event.target.id==='focus-minutes'){updateClock();updatePresets(event.target);}
});
document.addEventListener('submit',async event=>{
  const form=event.target;
  const type=form.dataset.form;
  if (!type) return;
  event.preventDefault();
  sound(true);
  if (form.dataset.pending&&!['quick','tt-capture'].includes(type)) return;
  form.dataset.pending='true';
  try {
    const values=new FormData(form);
    const id=form.dataset.id;
    if(type==='gcl-opt-in'){
      if(!form.closest('.gcl'))return;
      if(await dispatch({type,...Object.fromEntries(values)})){switchJourney('today');}return;
    }
    if(['tbs-opt-in','tbs-enroll','tbs-confirm','tbs-apply'].includes(type)){
      if(!form.closest('.tbs'))return;
      if(await dispatch({type,...Object.fromEntries(values),stamp:form.dataset.stamp})){switchJourney('today');}return;
    }
    if(type==='bhn-fork-stress'){
      const out=form.querySelector('[data-gn-stress-result]');if(!out||!form.closest('.giu-nga'))return;
      try{const v=boardOptions(state,new Date()),r=forkStress(state,v,{minutes:values.get('minutes'),stamp:form.dataset.stamp,elapsed:form.dataset.elapsed});out.innerHTML=forkStressResult(r,forkRescueCommit(state,v,r));}
      catch(e){out.textContent=errorMessage(e);}return;
    }
    if(type==='bhn-stress'){
      const out=form.querySelector('[data-stress-result]');if(!out||!form.closest('.bhn-choice'))return;
      try{out.innerHTML=stressResult(durationStress(boardOptions(state,new Date()),{...Object.fromEntries(values),key:form.dataset.key,stamp:form.dataset.stamp,elapsed:form.dataset.elapsed}));}
      catch(error){out.textContent=errorMessage(error);}return;
    }
    if(type==='bhn-carry-preview'){
      const out=form.querySelector('[data-carry-result]');if(!out||!form.closest('.bhn-carry'))return;
      try{const q=carryView(state,boardOptions(state,new Date()),{id,day:values.get('day')});form.dataset.stamp=q?.stamp??'';out.innerHTML=carryResult(q);}
      catch(e){delete form.dataset.stamp;out.textContent=errorMessage(e);}return;
    }
    if(type==='bhn-inbox-preview'){
      const out=form.querySelector('[data-inbox-result]');if(!out||!form.closest('.bhn-board'))return;
      try{const q=inboxView(state,new Date(),values.get('id'));form.dataset.inboxStamp=q.stamp;out.innerHTML=inboxResult(state,q);}
      catch(error){delete form.dataset.inboxStamp;out.textContent=errorMessage(error);}return;
    }
    if(type==='bhn-receive-preview'){
      const out=form.querySelector('[data-nt-result]');if(!out||!form.closest('.bhn-board'))return;
      try{const v=receiveView(state,Object.fromEntries(values),boardDate(state,new Date()));form.dataset.receiveStamp=v.stamp;out.innerHTML=receiveResult(v);}
      catch(error){delete form.dataset.receiveStamp;out.textContent=errorMessage(error);}return;
    }
    if(type==='dx-clock'||type==='dx-config'){
      if(form.closest('[data-dx-content]'))await dispatch({type,...Object.fromEntries(values)});return;
    }
    if(type==='bhn-add'||type==='bhn-window'||type==='bhn-protect'||type==='bhn-clock'||type==='bhn-disruption-preview'){
      if(!form.closest('.bhn-board'))return;
      const data=Object.fromEntries(values);
      const draft=type==='bhn-add'?{type,id:'',day:localDay,values:[...form.querySelectorAll('input[name],select[name]')].map(el=>({name:el.name,type:el.type,value:el.value,checked:el.checked}))}:null;
      const identity=profileStamp(state);
      if(await dispatch({type,...data})){
        switchJourney('today');
        if(type==='bhn-add'){
          const container=worldDialog.open?worldDialog:main,section=container.querySelector('.bhn-quick-add');
          if(section){section.open=true;const next=section.querySelector('[data-form="bhn-add"]');next?.reset();if(next)delete next.dataset.tuDirty;next?.querySelector('[name="title"]')?.focus();}
        }
      }else if(draft&&!form.isConnected&&profileStamp(state)===identity){
        // A concurrent save can replace the pending form. Keep the ordinary
        // task draft but never transplant a stale checked consent.
        restoreTransient([draft]);
      }
      return;
    }
    if(type==='cm-ui'){
      const refresh=()=>switchJourney('planner');
      return await chapMenhEvent(form,{state,planning,dispatch,refresh,notify});
    }
    if(type==='qm-draft'&&dialog.open&&form.closest('.qm-draft')){
      const title=String(values.get('title')??'').trim(),minutes=Number(values.get('minutes'));
      const description=String(values.get('method')??'').trim().slice(0,400);
      if(!title||!Number.isInteger(minutes)||minutes<1||minutes>120){
        dialog.querySelector('[data-error]').textContent='Hãy nhập tên và thời lượng từ 1–120 phút.';return;
      }
      if(await dispatch({type:'add',data:{...captureTask(title,{minutes}),description},
        ...(form.dataset.reviewRev?{expectedReviewRevision:form.dataset.reviewRev}:{})})){
        dialog.close();dialog.replaceChildren();
        journeyTab='today';navigate('tasks');switchJourney('today');
      }
      return;
    }
    if(type==='qm-review'&&dialog.open&&form.closest('[data-quan-menh]')){
      const freshState=read(localStorage),d=new Date();
      const answer=qmReviewRecommendation(freshState,{...Object.fromEntries(values),rev:form.dataset.rev},d);
      const view=answer?qmReviewView(freshState,d):{state:'off'};
      return thienCoModal('<div data-quan-menh>'+qmReviewPanel(view,answer)+'</div>');
    }
    if(type==='qm-consult'&&dialog.open&&form.closest('[data-quan-menh]')){
      thienCoModal('<div data-quan-menh>'+quanMenhPanel(state,readQuanMenhInput(form,event.submitter))+'</div>');
      if(event.submitter?.name==='qm-audience'){
        const result=dialog.querySelector('.qm-answer h2');
        result?.setAttribute('tabindex','-1');result?.focus({preventScroll:true});
      }
      return;
    }
    if(type.startsWith('tc-'))return await submitTC(form,values);
    if(type==='vd-flow'){
      if(await dispatch({type:'vdFlow',id,expected:values.get('expected'),before:values.get('before')})){if(dialog.open)dialog.close();dialog.innerHTML='';}
      return;
    }
    if(type==='vd-follow-consent'){
      const source=followSource(form);if(!source)return;
      if(values.get('allow')!=='yes'){followMessage('Chưa cho phép dùng dấu ở nơi này.');return;}
      return await followController.manual({pick:'enable',route:values.get('route'),rev:values.get('rev'),consent:true},source);
    }
    if(type==='vd-cue'){
      if(await dispatch({type:'vdCue',id,expected:values.get('expected'),text:values.get('text')})){if(dialog.open)dialog.close();dialog.innerHTML='';}
      return;
    }
    if(type==='tt-echo-save'){if(await dispatch({type:'ttEchoSave',text:values.get('text'),delay:values.get('delay')}))modal(echoPanel(state));return;}
    if(type==='tt-echo-delete'){if(await dispatch({type:'ttEchoDelete',id}))modal(echoPanel(state));return;}
    if(type.startsWith('tt-'))return await planningSubmit(form,{state,planning,submitter:event.submitter,dispatch:(a,...args)=>dispatch({...a,...(['tt-next','tt-move'].includes(type)?{destinationAcknowledgment:destinationAcknowledgment(form)}:{})},...args),modal,dialog,switchJourney});
    if(type==='quick'){
      const title=String(values.get('title')??'').trim();
      if(!title)return;
      // Take a snapshot and clear immediately. Distinct Enter submissions can queue; repeated Enter on empty cannot.
      form.querySelector('[name="title"]').value='';
      quickPending++;showQuickStatus();
      const stamp=profileStamp(state);
      const saved=await dispatch({type:'add',data:captureTask(title),fromHud:true});
      quickPending--;showQuickStatus();
      if(stamp!==profileStamp(state))return;
      if(saved){
        workRecorded('Đã ghi việc: '+title+'.');
        main.querySelector('#quick-title')?.focus({preventScroll:true});
      }else{
        const input=main.querySelector('#quick-title');
        if(input&&!input.value)input.value=title;else{quickFailures.push(title);showQuickFailures();}
      }
      return;
    }
    if(type==='cp-tool'){
      if(await dispatch({type:'cpTool',id,values:Object.fromEntries(values)}))refreshCongPhap(id);
      return;
    }
    if(type==='ngam'){
      const line=String(values.get('line')??'').trim();
      if(await dispatch({type:'ngamDen',line}))dialog.close();
      return;
    }
    const data=type==='task'?taskFormValues(values,!id):Object.fromEntries(values);
    if (type==='restore') {
      if(quickPending||captureBusy(planning)){dialog.querySelector('[data-error]').textContent='Đợi các việc đang ghi xong rồi nhập lại.';return;}
      try {
        state=await atomically(()=>restore(localStorage,picker.pendingBackup));
        picker.pendingBackup=null;
        clearProfileTransient();
        failed=false;
        dialog.close();
        navigate('home');
        sound();
        notify('Đã khôi phục tiến trình.');
      } catch (error) { dialog.querySelector('[data-error]').textContent=errorMessage(error); }
      return;
    }
    const amount=['advance','decrease'].includes(type)?enteredAmount(state.tasks.find(task=>task.id===id)??{},data.amount):undefined;
    const action=({
      'realm-breakthrough':{type:'realmBreakthrough',insight:data.insight},
      create:{type,...data}, task:{type:id?'edit':'add',id,data,expectedTask:taskBase.get(form),destinationAcknowledgment:destinationAcknowledgment(form)}, delete:{type,id},
      advance:{type:'complete',id,amount}, decrease:{type:'undo',id,amount},
      focus:{type:'focusStart',minutes:data.minutes,mode:data.mode,rest:data.rest,task:data.task,origin:focusUI.site},rest:{type,minutes:data.minutes},
      'focus-confirm':{type:'focusConfirm',id,extra:data.extra,extraSec:data.extraSec,cut:data.cut,next:data.next},'focus-discard':{type:'focusCancel',id},
      'focus-rest-adjust':{type:'focusRestAdjust',id,minutes:data.minutes},
      'martial-auto':{type:'martialAuto',mode:data.mode,allowed:values.getAll('allowed')},
      'hours-forget':{type:'hours-forget'},
      group:{type,...data},'rest-plan':{type,...data},diary:{type,...data,day:form.dataset.day,expected:diaryBase.get(form)??form.querySelector('textarea')?.defaultValue??''}
    })[type];
    if(type==='task'&&!id){
      journeyTab=data.period==='long'?'goals':data.period==='weekly'?'week':
        ['weekdays','interval','monthly'].includes(data.period)?'habits':'today';
      if(data.period==='once'&&data.start&&data.start>today()){journeyTab='agenda';planning.day=data.start;}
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
  if (file.size>5*1024*1024) return notify('Tệp sao lưu tối đa 5 MB.');
  try {
    picker.pendingBackup=await file.text();
    modal('<h2>Khôi phục tiến trình</h2><p>Nhập thay thế tiến trình hiện tại từ “'+esc(file.name)+'”? Quyền Thiên Cơ từ bản nhập sẽ được rút; cần tự chọn lại nếu muốn dùng. Bản tự giữ không gồm phần riêng Thiên Cơ. Hãy lưu bản nháp ở các cửa sổ khác trước; chúng không được chuyển vào hồ sơ nhập. Nếu bản hiện tại bị hỏng, hãy tải dữ liệu hiện tại trước khi nhập.</p><form data-form="restore"><div class="row-actions"><button class="primary">Xác nhận khôi phục</button><button type="button" data-action="close">Hủy</button></div></form>');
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
  if (event.key===SAVE_KEY||event.key===null) sync(event);
});
let dxRetiring=false;
async function retireDiemXoay(now){
 if(dxRetiring||failed||!state.diemXoay?.reminder||dxView(state,now).reminder)return;
 dxRetiring=true;try{const next=await atomically(()=>{const live=read(localStorage);const r=apply(live,{type:'dx-retire'},new Date());if(r.state!==live)write(localStorage,r.state);return r.state;});state=next;refreshDiemXoay(now);}catch{}finally{dxRetiring=false;}
}
async function pulse() {
  const now=new Date();
  if(!document.hidden&&screen==='explore'&&walk&&bankRender!==atReceivingBank(now)){
    bankRender=atReceivingBank(now);walk.update(visibleSpots(state,bankRender),cultivating());
  }
  if(!document.hidden && now.getHours()!==lastHour) {
    lastHour=now.getHours();
    setWorldTime(now,prefs);
    sound();
  }
  if(!document.hidden && today()!==localDay) {
    localDay=today();
    if(dialog.open&&dialog.querySelector('.capacity-panel,.cm-insight-result,[data-quan-menh]')){dialog.close();dialog.innerHTML='';}
    const tcVisible=screen==='thienco'||openPanel==='thienco';
    if((tcVisible||dialog.open&&dialog.querySelector('.tc-section'))&&state.tc?.permission){
      const status=thienCoView(state,now).status;
      if(status==='stale'&&dialog.open&&dialog.querySelector('.tc-section')){
        dialog.close();dialog.innerHTML='';
        notify('Quyền xem việc đã hết hạn. Hãy mở lại nếu muốn chọn quyền mới; những gì đã lưu vẫn còn.');
      }
    }
    if(['home','tasks','focus','thienco'].includes(screen)||tcVisible)render();
  }
  // The read selection must not outlive its real-time comparison.
  // The existing native apply stamp remains the authority on all writes.
  for(const chooser of document.querySelectorAll('[data-gcl-read-minute]')){
    if(Number(chooser.dataset.gclReadMinute)!==Math.floor(+now/60000)){
      delete chooser.dataset.gclReadMinute;
      chooser.innerHTML='<summary>Đối chiếu đã hết hiệu lực</summary><p>Giờ đã đổi. Tính lại lịch trước khi chọn căn cứ.</p><button type="button" data-action="bhn-refresh" class="quiet">Tính lại theo giờ hiện tại</button>';
    }
  }
  refreshTodayDesk(now);
  refreshDiemXoay(now);
  void retireDiemXoay(now);
  updateClock();
  const timer=state.timer,stamp=now.getTime();
  if(failed||ticking||!timer)return;
  const gap=stamp-(timer.at??stamp);
  const due=!timer.status||focusRunning(timer)&&(gap<0||gap>MAX_GAP_MS||timer.phase==='rest'&&stamp>=timer.end||
    timer.owner===focusUI.client&&(gap>=CHECKPOINT_MS||stamp>=timer.end));
  if(!due)return;
  ticking=true;
  try{
    const next=await atomically(()=>{
      const live=read(localStorage);
      if(!live.profile||live.timer?.id!==timer.id)return live;
      const r=apply(live,{type:'tick',id:timer.id,client:focusUI.client},now);
      if(r.state!==live)write(localStorage,r.state);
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
        if(timer.phase==='rest'&&!next.timer)notify('Kỳ nghỉ đã kết thúc. Tiếp tục khi bạn sẵn sàng.');
      }
    }
  }catch(error){if(!document.hidden)notify(errorMessage(error));}
  finally{ticking=false;}
}
window.addEventListener('pagehide',()=>{
  if(readerAutonomy)resetReaderClock();
  if(readerTerminal)readerHost?.dispose();
  const {timer}=state;
  if(!focusRunning(timer)||timer.owner!==focusUI.client||timer.phase==='rest')return;
  const at=new Date();
  const commit=()=>{
    const live=read(localStorage);
    if(live.timer?.id!==timer.id||live.timer.owner!==focusUI.client||!focusRunning(live.timer))return;
    const next=apply(live,{type:'focusPause',id:timer.id,client:focusUI.client},at).state;
    if(next!==live)write(localStorage,next);
  };
  if(navigator.locks)void navigator.locks.request(SAVE_KEY,{ifAvailable:true}, lock=>{if(lock)commit();}).catch(()=>{});
  else try {commit();} catch {}
});
window.addEventListener('pageshow',event=>{
  if(event.persisted){focusUI.client=crypto.randomUUID();sync(event);void pulse();}
});
document.addEventListener('focusin',event=>{
  if(event.target.matches?.('#quick-title,[data-form="tt-capture"] input,[data-form="task"] input,[data-form="diary"] textarea'))
    followController.invalidate();
});
document.addEventListener('visibilitychange',()=>{
  if(readerAutonomy)resetReaderClock();
  if(document.hidden)followController.invalidate();
  applyGraphics(prefs);
  sound();
  if (document.hidden) {
    for (const effect of document.querySelectorAll('.reward-flight')) {
      for (const animation of effect.getAnimations()) animation.cancel();
    }
  } else {
    if(clockDirty){clockDirty=false;render();}
    void pulse();
  }
});
function followGate(){
  return {screen,locked:typeof navigator.locks?.request==='function',visible:!document.hidden,
    unblocked:!failed&&!realmRitual&&!ngamDen,modal:dialog.open||worldDialog.open,scenic:cameraView==='scenic',
    quick:quickPending>0||captureBusy(planning)||!!document.activeElement?.matches('input,textarea,[contenteditable]')};
}
function followSource(el){
  if(el.closest('.vd-follow-resident')&&dialog.open&&screen==='home')return 'resident';
  if(el.closest('.vd-follow-note')&&dialog.open)return 'ambient';
  if(el.closest('[data-follow-here]')&&screen==='home'&&!dialog.open&&!worldDialog.open)return 'ambient';
  if(el.closest('.vd-follow-settings')&&(screen==='thienco'||worldDialog.open&&openPanel==='thienco'))return 'dai';
  return null;
}
function followMessage(text){
  const right=dialog.open?dialog.querySelector('.vd-follow-note~[data-error]'):(worldDialog.open?worldDialog:main).querySelector('[data-follow-message]');
  if(right)right.textContent=text;else notify(text); // This path is only from an explicit button.
}
const followController=createFollowController({
  lock:atomically,load:()=>read(localStorage),getState:()=>state,identity:profileStamp,
  holder:()=>main.querySelector('[data-follow-here]'),project:followProject,
  persist:s=>{write(localStorage,s,{forgetFollow:!s.vdFollow?.choiceDay});state=s;},
  approachGate:followGate,
  shelfGate:source=>({...followGate(),quick:quickPending>0||captureBusy(planning),
    unblocked:!failed&&!realmRitual&&!ngamDen&&(
      source==='ambient'&&(dialog.open?!!dialog.querySelector('.vd-follow-note'):screen==='home'&&!worldDialog.open)||
      source==='dai'&&(screen==='thienco'||worldDialog.open&&openPanel==='thienco')||source==='resident'&&screen==='home'&&!atReceivingBank()&&dialog.open&&!!dialog.querySelector('.vd-follow-resident'))}),
  modal:thienCoModal,manualMessage:followMessage,
  refreshControls:(source)=>{
    if(dialog.open&&dialog.querySelector('.vd-follow-note')){dialog.close();dialog.innerHTML='';}
    if(worldDialog.open&&openPanel==='thienco'||screen==='thienco'){
      openThienCo();
      (worldDialog.open?worldDialog:main).querySelector('.vd-follow-settings')?.setAttribute('open','');
    }
  },
  openWorld:({route})=>{
    const stamp=profileStamp(state);
    const start=()=>{
      if(profileStamp(state)!==stamp||document.hidden||dialog.open||worldDialog.open||failed||realmRitual)return;
      if(route==='forge'){if(screen!=='home')navigate('home');if(screen==='home')village?.travel('forge');return;}
      if(screen!=='explore')navigate('explore');
      if(screen==='explore')walk?.travel(route==='water'?'vdWaterBank':'vd-stone','notice');
    };
    if(dialog.open){dialog.close();dialog.innerHTML='';}
    if(worldDialog.open){
      // The panel's close handler resets the world pose/path. Start only
      // after that handler, otherwise the user's chosen walk can be lost.
      worldDialog.addEventListener('close',start,{once:true});
      worldDialog.close();
    }else start();
  }
});
watchMotion(()=>applyGraphics(prefs));
applyGraphics(prefs);
sync();
void pulse();
setInterval(()=>{if(!document.hidden||state.timer)void pulse();},500);
if(readerAutonomy){
 document.addEventListener('freeze',()=>{readerPageFrozen=true;resetReaderClock();});
 document.addEventListener('resume',()=>{readerPageFrozen=false;resetReaderClock();});
 window.addEventListener('pageshow',()=>{readerPageFrozen=false;resetReaderClock();});
 requestAnimationFrame(runReaderClock);
}

dialog.addEventListener('input',e=>{if(e.target.matches('[data-compare-a],[data-compare-b]'))e.target.closest('[data-two-sources]').querySelector('[data-compare-output]').replaceChildren();});
