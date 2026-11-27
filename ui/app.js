import {apply,fresh} from '../game/engine.js';
import {previous,read,restore,SAVE_KEY,write} from '../game/storage.js';
import {today} from '../game/tasks.js';
import {esc,shell,taskForm,views,welcome} from './views.js';
import {chime} from './audio.js';

const main=document.querySelector('#main');
const dialog=document.querySelector('#dialog');
const toast=document.querySelector('#toast');
const picker=document.querySelector('#import');
let state=fresh(), screen='home', failed=false, localDay=today(), toastTimeout, ticking=false;
const atomically=fn=>navigator.locks?navigator.locks.request(SAVE_KEY,fn):fn();
const errorMessage=error=>error.name==='QuotaExceededError'?'Bộ nhớ trình duyệt đã đầy. Hãy xuất bản sao để giữ tiến trình.':error.message;
function notify(message) {
  if (!message) return;
  toast.textContent=message;
  clearTimeout(toastTimeout);
  toastTimeout=setTimeout(()=>{toast.textContent='';},4400);
}
function render() {
  const header=shell(state,screen);
  document.querySelector('#sidebar').innerHTML=header.sidebar;
  document.querySelector('.layout').classList.toggle('solo',!state.profile);
  document.querySelector('#resources').innerHTML=header.resources;
  main.innerHTML=failed?'<section class="panel block"><h1>Cần khôi phục tiến trình</h1><p>Trò chơi gặp lỗi khi đọc dữ liệu cục bộ.</p><div class="row-actions"><button data-action="import">Nhập bản sao</button><button data-action="raw">Tải dữ liệu hiện tại</button><button data-action="previous">Tải bản trước lần nhập</button></div></section>':state.profile?views[screen](state):welcome();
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
}
function updateClock() {
  const clock=document.querySelector('#clock');
  if (!clock) return;
  const minutes=Number(document.querySelector('#focus-minutes')?.value)||25;
  const seconds=state.timer?Math.max(0,Math.ceil((state.timer.end-Date.now())/1000)):minutes*60;
  clock.textContent=[Math.floor(seconds/60),seconds%60].map(n=>String(n).padStart(2,'0')).join(':');
}
async function dispatch(action,next) {
  try {
    const result=await atomically(()=>{
      const original=read(localStorage);
      const result=apply(original,action);
      if (result.state!==original) write(localStorage,result.state);
      return result;
    });
    state=result.state;
    if (next) screen=next;
    const active=document.activeElement?.closest('button[data-action]');
    const selector=active?['action','id','move'].filter(k=>active.dataset[k]).map(k=>'[data-'+k+'="'+CSS.escape(active.dataset[k])+'"]').join(''):'';
    render();
    if (selector && !next && !dialog.open) main.querySelector(selector)?.focus({preventScroll:true});
    if (action.type==='turn') main.querySelector('.arena')?.animate(
      [{opacity:.76,transform:'translateX(2px)'},{opacity:1,transform:'translateX(0)'}],
      {duration:matchMedia('(prefers-reduced-motion: reduce)').matches?0:240});
    if (['complete','equip','turn','create','tick'].includes(action.type) && result.message) chime(state.muted);
    notify(result.message);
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
  screen=next;
  render();
  main.querySelector('h1')?.setAttribute('tabindex','-1');
  main.querySelector('h1')?.focus({preventScroll:true});
  window.scrollTo(0,0);
}
document.addEventListener('click',async event=>{
  const button=event.target.closest('[data-action]');
  if (!button) return;
  const {action,id,target,i,move}=button.dataset;
  const task=state.tasks.find(t=>t.id===id);
  switch(action) {
    case 'nav': return navigate(target);
    case 'jump': return state.grants['battle:0']?navigate('map'):document.querySelector('#journey').scrollIntoView({block:'nearest'});
    case 'add': return modal(taskForm());
    case 'edit': if (task) modal(taskForm(task)); return;
    case 'close': return dialog.close();
    case 'delete':
      return modal('<h2>Xóa mục tiêu</h2><p>Xóa “'+esc(task?.title)+'”? Phần thưởng đã ghi nhận vẫn được giữ.</p><form data-form="delete" data-id="'+esc(id)+'"><div class="row-actions"><button class="primary">Xác nhận xóa</button><button type="button" data-action="close">Hủy</button></div></form>');
    case 'advance':
    case 'decrease':
      return modal('<h2>'+(action==='advance'?'Ghi tiến độ':'Giảm tiến độ')+'</h2><form data-form="'+action+'" data-id="'+esc(id)+'"><label>Số đơn vị<input name="amount" type="number" min="1" max="10000" value="1" required></label><div class="row-actions"><button class="primary">Xác nhận</button><button type="button" data-action="close">Hủy</button></div></form>');
    case 'import': return picker.click();
    case 'export': return download(JSON.stringify(state,null,2),'thien-menh-'+today()+'.json');
    case 'raw': return download(localStorage.getItem(SAVE_KEY),'thien-menh-du-lieu.json');
    case 'previous': return download(previous(localStorage),'thien-menh-truoc-khi-nhap.json');
    default: return dispatch({type:action,id,i:Number(i),move});
  }
});
document.addEventListener('change',event=>{
  if (event.target.name==='period') dialog.querySelector('[data-target-field]').hidden=event.target.value!=='long';
});
document.addEventListener('input',event=>{if(event.target.id==='focus-minutes') updateClock();});
document.addEventListener('submit',async event=>{
  const form=event.target;
  const type=form.dataset.form;
  if (!type) return;
  event.preventDefault();
  if (form.dataset.pending) return;
  form.dataset.pending='true';
  try {
    const data=Object.fromEntries(new FormData(form));
    const id=form.dataset.id;
    if (type==='restore') {
      try {
        state=await atomically(()=>restore(localStorage,picker.pendingBackup));
        picker.pendingBackup=null;
        failed=false;
        dialog.close();
        navigate('home');
        notify('Đã khôi phục tiến trình.');
      } catch (error) { dialog.querySelector('[data-error]').textContent=errorMessage(error); }
      return;
    }
    const action=({
      create:{type,...data}, task:{type:id?'edit':'add',id,data}, delete:{type,id},
      advance:{type:'complete',id,amount:data.amount}, decrease:{type:'undo',id,amount:data.amount},
      focus:{type:'focusStart',minutes:data.minutes},rest:{type,minutes:data.minutes}
    })[type];
    if (await dispatch(action,type==='task'?'tasks':null) && dialog.open) dialog.close();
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
window.addEventListener('storage',event=>{if (event.key===SAVE_KEY||event.key===null) sync();});
async function pulse() {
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
document.addEventListener('visibilitychange',pulse);
sync();
void pulse();
setInterval(pulse,500);
