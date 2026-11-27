import {journeyTabs} from './journey.js';
import {groupForm,restForm,taskFormValues,updateTaskForm} from './journey-forms.js';
import {current,modeOf} from '../game/tasks.js';
import {outfitOf,positionIdentity} from '../game/identity.js';
import {profileSelection} from './profile.js';
import {climate} from './world/climate.js';
import {apply,fresh} from '../game/engine.js';
import {LEGACY_BACKUP,previous,read,restore,SAVE_KEY,write} from '../game/storage.js';
import {today} from '../game/tasks.js';
import {characterPanel,esc,shell,taskForm,views,welcome} from './views.js';
import {configureAudio,cue} from './audio.js';
import {PREF_KEY,normalizePrefs,readPrefs} from './preferences.js';
import {actionEffects,animateMeters,applyGraphics,chestContent,evolutionNotice,progressionChanges,rewardReceipt,rewardChanges,rewardEffects,setWorldTime,watchMotion} from './effects.js';

import {createVillage,readPosition} from './world/scene.js';
import {inWorldPanel,panelMarkup,placeMarkup} from './world/panels.js';
import {avatars} from '../game/content.js';

const main=document.querySelector('#main');
const dialog=document.querySelector('#dialog');
const worldDialog=document.querySelector('#village-panel');
let profileUI, journeyTab='today';
let village, openPanel='', trackerOpen=true, cameraView='normal', returnView='normal';
const toast=document.querySelector('#toast');
const picker=document.querySelector('#import');
let state=fresh(), screen='home', failed=false, localDay=today(), toastTimeout, ticking=false;
let prefs=readPrefs(localStorage), animationScreen='', lastHour=-1, chestTimer;
const sound=(gesture=false)=>configureAudio({...prefs,...climate(prefs),muted:state.muted},gesture);
const atomically=fn=>navigator.locks?navigator.locks.request(SAVE_KEY,fn):fn();
const errorMessage=error=>error.name==='QuotaExceededError'?'Bộ nhớ trình duyệt đã đầy. Hãy xuất bản sao để giữ tiến trình.':error.message;
function notify(message) {
  if (!message) return;
  toast.textContent=message;
  clearTimeout(toastTimeout);
  toastTimeout=setTimeout(()=>{toast.textContent='';},4400);
}
function render() {
  const tracker=main.querySelector('[data-tracker]');
  if (tracker) trackerOpen=tracker.open;
  village?.destroy();
  village=null;
  const header=shell(state,screen);
  document.querySelector('#sidebar').innerHTML=header.sidebar;
  document.querySelector('.layout').classList.toggle('solo',!state.profile);
  document.querySelector('#resources').innerHTML=header.resources;
  const view=state.profile?screen:'welcome';
  document.body.classList.toggle('at-village',view==='home'&&!failed);
  main.removeAttribute('data-enter');
  const transitioning=animationScreen!==view;
  animationScreen=view;
  main.innerHTML=failed?'<section class="panel block"><h1>Cần khôi phục tiến trình</h1><p>Trò chơi gặp lỗi khi đọc dữ liệu cục bộ.</p><div class="row-actions"><button data-action="import">Nhập bản sao</button><button data-action="raw">Tải dữ liệu hiện tại</button><button data-action="previous">Tải bản trước lần nhập</button></div></section>':state.profile?views[screen](state,screen==='tasks'?journeyTab:prefs):welcome();
  setWorldTime(new Date(),prefs);
  if (view==='home'&&!failed) {
    mountVillage();
    applyCameraView();
    main.querySelector('[data-tracker]').open=trackerOpen;
  }
  if (worldDialog.open && openPanel && state.profile) drawWorldPanel();
  else if(worldDialog.open)worldDialog.close();
  if (transitioning) requestAnimationFrame(()=>main.setAttribute('data-enter',''));
  updateClock();
}
function sync() {
  try {
    state=read(localStorage);
    failed=false;
  } catch (error) {
    failed=true;
    notify(errorMessage(error));
  }
  render();
  sound();
}
function updateClock() {
  const clock=document.querySelector('#clock');
  if (!clock) return;
  const minutes=Number(document.querySelector('#focus-minutes')?.value)||25;
  const seconds=state.timer?Math.max(0,Math.ceil((state.timer.end-Date.now())/1000)):minutes*60;
  clock.textContent=[Math.floor(seconds/60),seconds%60].map(n=>String(n).padStart(2,'0')).join(':');
}
async function dispatch(action,next,origin) {
  try {
    const result=await atomically(()=>{
      const original=read(localStorage);
      const result=apply(original,action);
      if (result.state!==original) write(localStorage,result.state);
      const task=original.tasks.find(t=>t.id===action.id);
      const important=task&&(task.priority==='Cao'||task.difficulty>=3)&&!current(original,task)&&current(result.state,task);
      return {...result,reward:rewardChanges(original,result.state),evolution:progressionChanges(original,result.state),important};
    });
    const beforeMeters=Array.from(document.querySelectorAll('[data-reward="xp"] progress,.hud-profile .hp progress'),bar=>bar.value);
    state=result.state;
    if (next) screen=next;
    const active=document.activeElement?.closest('button[data-action]');
    const selector=active?['action','id','move','i'].filter(k=>active.dataset[k]).map(k=>'[data-'+k+'="'+CSS.escape(active.dataset[k])+'"]').join(''):'';
    render();
    if (selector && !next && !dialog.open) (worldDialog.open?worldDialog:main).querySelector(selector)?.focus({preventScroll:true});
    sound(action.type==='sound');
    const reward=result.reward;
    if (!next) animateMeters(beforeMeters,!!reward.level);
    actionEffects(action,reward);
    rewardEffects(reward,origin);
    if(worldDialog.open&&openPanel==='tasks')rewardReceipt(worldDialog,reward);
    if(reward.xp>0&&document.documentElement.dataset.moving!=='false')village?.reward(Boolean(reward.level));
    evolutionNotice(result.evolution,worldDialog.open?worldDialog:document.body);
    if(result.important)noticeJourneySummary();
    if (reward.level) cue('level');
    else if (reward.xp>0) cue('reward');
    else if (action.type==='turn') cue('strike');
    notify(result.message);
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
    notify(errorMessage(error));
    const form=dialog.querySelector('[data-error]');
    if (form) form.textContent=errorMessage(error);
    return false;
  }
}
function modal(content) {
  dialog.innerHTML=content+'<p class="inline-error" data-error role="alert"></p>';
  if (!dialog.open) dialog.showModal();
}
function mountVillage() {
  const canvas=main.querySelector('.village-canvas');
  const identity=positionIdentity(state.profile);
  try {
    village=createVillage(canvas,{
      location:readPosition(localStorage,identity),
      view:cameraView,onLeaveScenic:()=>toggleScenic(),
      style:Math.max(0,avatars.indexOf(state.profile.avatar)),outfit:outfitOf(state.profile),
      onMove:p=>{try {localStorage.setItem('thien-menh.position.'+identity,JSON.stringify(p));} catch {}},
      onInteract:goToPlace,
      onNearby:place=>{
        const button=main.querySelector('[data-world-interact]');
        if(!button) return;
        button.hidden=!place;
        if(place) button.textContent='Tương tác · '+place.name;
      },
      blocked:()=>dialog.open||worldDialog.open,
      minimap:main.querySelector('[data-world-minimap]')
    });
    if (openPanel==='focus' || state.timer?.phase==='focus') village.setPose('meditate');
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
  worldDialog.setAttribute('aria-label',characterOpen?'Hồ sơ nhân vật':'Bảng chức năng trong làng');
  const slot=[...worldDialog.querySelectorAll('.equipment-slot[open]')].map(entry=>entry.dataset.slot);
  const column=worldDialog.querySelector('.character-content');
  const scroll=resetScroll?0:column?.scrollTop??0;
  worldDialog.innerHTML=characterOpen?characterPanel(state,profileUI):panelMarkup(openPanel,state,prefs,journeyTab);
  for(const detail of worldDialog.querySelectorAll('.equipment-slot[data-slot]')){
    detail.open=slot.includes(detail.dataset.slot);
  }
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
function openTaskForm(task){
  const defaults=journeyTab==='goals'?{period:'long'}:journeyTab==='week'?{period:'weekly'}:{};
  modal(taskForm(task??defaults,state));
  updateTaskForm(dialog.querySelector('[data-form="task"]'));
}
function showWorldPanel(next) {
  if (dialog.open) dialog.close();
  if(next==='character'&&openPanel!=='character')profileUI=profileSelection(state.profile);
  openPanel=next;
  drawWorldPanel();
  if(!worldDialog.open) worldDialog.showModal();
  if(next==='focus') village?.setPose('meditate');
  updateClock();
}
function changePreview(key,value,trigger){
  if(openPanel!=='character')return;
  profileUI[key]=value;
  drawWorldPanel(key==='tab');
  worldDialog.querySelector('[data-action="'+trigger+'"][data-id="'+CSS.escape(value)+'"]')?.focus({preventScroll:true});
}
function goToPlace(place) {
  sound(true);
  cue(place.panel==='landmark'?'landmark':place.npc?'greet':'click');
  if(place.panel==='landmark'){
    modal(placeMarkup(place,!!state.grants['battle:0']));
  } else if(place.npc || place.panel==='square'){
    modal(placeMarkup(place,place.panel!=='focus'||!!state.grants['battle:0'],climate(prefs)));
  } else if(place.panel==='character') showWorldPanel('character');
  else navigate(place.panel);
}
worldDialog.addEventListener('close',()=>{
  openPanel='';
  profileUI=undefined;
  if(state.timer?.phase!=='focus') village?.setPose('idle');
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
  if (!Object.hasOwn(views,next)) return;
  if(screen==='home'&&state.profile&&inWorldPanel(next)) return showWorldPanel(next);
  if(worldDialog.open) worldDialog.close();
  openPanel='';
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
    case 'nav': return navigate(target);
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
    case 'journey-tab': return switchJourney(id);
    case 'plan-rest': return modal(restForm());
    case 'new-group': return modal(groupForm());
    case 'rest-remove': return dispatch({type:action,from:button.dataset.from,to:button.dataset.to});
    case 'add': return openTaskForm();
    case 'edit': if(task)openTaskForm(task); return;
    case 'close': return dialog.close();
    case 'reveal':
      modal(chestContent(id,true));
      dialog.querySelector('button').focus({preventScroll:true});
      cue('chest');
      return;
    case 'delete':
      return modal('<h2>Xóa mục tiêu</h2><p>Xóa “'+esc(task?.title)+'”? Phần thưởng đã ghi nhận vẫn được giữ.</p><form data-form="delete" data-id="'+esc(id)+'"><div class="row-actions"><button class="primary">Xác nhận xóa</button><button type="button" data-action="close">Hủy</button></div></form>');
    case 'advance':
    case 'decrease':
      if(!task)return;
      return modal('<h2>'+(action==='advance'?'Ghi tiến độ':'Giảm tiến độ')+'</h2><p>'+esc(task.title)+'</p><form data-form="'+action+'" data-id="'+esc(id)+'"><label>'+
        (modeOf(task)==='percent'?'Số điểm phần trăm':task.unit?'Số '+esc(task.unit):'Số đơn vị')+
        '<input name="amount" type="number" min="1" max="'+task.target+'" value="1" required></label><div class="row-actions"><button class="primary">Xác nhận</button><button type="button" data-action="close">Hủy</button></div></form>');
    case 'import': return picker.click();
    case 'export': return download(JSON.stringify(state,null,2),'thien-menh-'+today()+'.json');
    case 'raw': return download(localStorage.getItem(SAVE_KEY),'thien-menh-du-lieu.json');
    case 'legacy-backup': return download(localStorage.getItem(LEGACY_BACKUP),'thien-menh-truoc-0.2.7.json');
    case 'previous': return download(previous(localStorage),'thien-menh-truoc-khi-nhap.json');
    default: return dispatch({type:action,id,i:Number(i),move},null,origin);
  }
});
document.addEventListener('change',event=>{
  const {pref}=event.target.dataset;
  if (pref) {
    prefs=normalizePrefs({...prefs,[pref]:pref==='volume'?Number(event.target.value):event.target.value});
    try { localStorage.setItem(PREF_KEY,JSON.stringify(prefs)); }
    catch (error) { notify(errorMessage(error)); }
    applyGraphics(prefs);
    setWorldTime(new Date(),prefs);
    sound(true);
  }
  const taskEditor=event.target.closest('[data-form="task"]');
  if(taskEditor&&['period','mode'].includes(event.target.name))updateTaskForm(taskEditor);
});
document.addEventListener('input',event=>{if(event.target.id==='focus-minutes') updateClock();});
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
    const data=type==='task'?taskFormValues(values):Object.fromEntries(values);
    const id=form.dataset.id;
    if (type==='restore') {
      try {
        state=await atomically(()=>restore(localStorage,picker.pendingBackup));
        picker.pendingBackup=null;
        failed=false;
        dialog.close();
        navigate('home');
        sound();
        notify('Đã khôi phục tiến trình.');
      } catch (error) { dialog.querySelector('[data-error]').textContent=errorMessage(error); }
      return;
    }
    const action=({
      create:{type,...data}, task:{type:id?'edit':'add',id,data}, delete:{type,id},
      advance:{type:'complete',id,amount:data.amount}, decrease:{type:'undo',id,amount:data.amount},
      focus:{type:'focusStart',minutes:data.minutes},rest:{type,minutes:data.minutes},
      group:{type,...data},'rest-plan':{type,...data},diary:{type,...data}
    })[type];
    if(type==='task'&&!id)journeyTab=data.period==='long'?'goals':data.period==='weekly'?'week':
      ['weekdays','interval','monthly'].includes(data.period)?'habits':'today';
    const next=type==='task'&&screen!=='home'?'tasks':null;
    if (await dispatch(action,next)) {
      const wasOpen=dialog.open;
      if (wasOpen) dialog.close();
      if (type==='task'&&screen==='home'&&!worldDialog.open) showWorldPanel('tasks');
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
    modal('<h2>Khôi phục tiến trình</h2><p>Nhập thay thế tiến trình hiện tại từ “'+esc(file.name)+'”?</p><form data-form="restore"><div class="row-actions"><button class="primary">Xác nhận khôi phục</button><button type="button" data-action="close">Hủy</button></div></form>');
  } catch (error) { notify(errorMessage(error)); }
});
window.addEventListener('storage',event=>{
  if (event.key===PREF_KEY||event.key===null) {
    prefs=readPrefs(localStorage);
    applyGraphics(prefs);
    setWorldTime(new Date(),prefs);
    sound();
    for(const el of document.querySelectorAll('[data-pref]')) el.value=prefs[el.dataset.pref];
  }
  if (event.key===SAVE_KEY||event.key===null) sync();
});
async function pulse() {
  const now=new Date();
  if (now.getHours()!==lastHour) {
    lastHour=now.getHours();
    setWorldTime(now,prefs);
    sound();
  }
  if (today()!==localDay) {
    localDay=today();
    if (screen==='home'||screen==='tasks') render();
  }
  updateClock();
  if (!failed && !ticking && state.timer && Date.now()>=state.timer.end) {
    ticking=true;
    try { await dispatch({type:'tick'}); } finally { ticking=false; }
  }
}
document.addEventListener('visibilitychange',()=>{
  applyGraphics(prefs);
  sound();
  if (document.hidden) {
    for (const effect of document.querySelectorAll('.reward-flight')) {
      for (const animation of effect.getAnimations()) animation.cancel();
    }
  } else void pulse();
});
watchMotion(()=>applyGraphics(prefs));
applyGraphics(prefs);
sync();
void pulse();
setInterval(()=>{if (!document.hidden) void pulse();},500);
