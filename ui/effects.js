import {identityProgress,milestones} from '../game/identity.js';
import {climate,phases,skies} from './world/climate.js';
import {character,inventory} from '../game/character.js';
import {items} from '../game/content.js';
import {art,icon} from './art.js';

const systemMotion=globalThis.matchMedia?.('(prefers-reduced-motion: reduce)');
let queuedPointer=0;
export const moving=()=>document.documentElement.dataset.moving==='true' && !document.hidden;

export function applyGraphics(prefs) {
  const root=document.documentElement;
  const weak=(navigator.hardwareConcurrency>0&&navigator.hardwareConcurrency<=4)||
    (navigator.deviceMemory>0&&navigator.deviceMemory<=4)||navigator.connection?.saveData;
  root.dataset.combatShake=String(prefs.combatShake!==false);
  root.dataset.moving=String(prefs.motion!=='reduced'&&!systemMotion?.matches);
  root.dataset.detail=prefs.detail==='auto'?(weak?'light':'full'):prefs.detail;
  root.dataset.hidden=String(document.hidden);
  for (const frame of document.querySelectorAll('[data-world]')) {
    frame.style.removeProperty('--mx');
    frame.style.removeProperty('--my');
  }
}
export function watchMotion(onChange) {
  systemMotion?.addEventListener('change',onChange);
  document.addEventListener('pointermove',event=>{
    const frame=event.target.closest?.('[data-world]');
    if (!frame || event.pointerType!=='mouse' || !moving() || document.documentElement.dataset.detail==='light') return;
    if (queuedPointer) return;
    queuedPointer=requestAnimationFrame(()=>{
      const r=frame.getBoundingClientRect();
      frame.style.setProperty('--mx',((event.clientX-r.left)/r.width-.5)*14+'px');
      frame.style.setProperty('--my',((event.clientY-r.top)/r.height-.5)*12+'px');
      queuedPointer=0;
    });
  });
  document.addEventListener('pointerout',event=>{
    const frame=event.target.closest?.('[data-world]');
    if (frame && !frame.contains(event.relatedTarget)) {
      if (queuedPointer) cancelAnimationFrame(queuedPointer);
      queuedPointer=0;
      frame.style.removeProperty('--mx');
      frame.style.removeProperty('--my');
    }
  });
}
export function setWorldTime(now=new Date(),prefs={}) {
  const {phase,weather}=climate(prefs,now);
  for (const frame of document.querySelectorAll('[data-world],.focus')) {
    frame.dataset.light=phase;
    frame.dataset.weather=weather;
    frame.dataset.weatherFx=prefs.weatherFx??'full';
    const time=frame.querySelector('[data-world-time]');
    if (time) time.innerHTML=icon(phases[phase].icon)+' '+phases[phase].label;
    const sky=frame.querySelector('[data-world-weather]');
    if (sky) sky.innerHTML=icon(weather)+' '+skies[weather].label;
  }
}
export function rewardChanges(before,after) {
  const a=character(before);
  const b=character(after);
  const added=inventory(after).filter(id=>!inventory(before).includes(id));
  return {xp:b.xp-a.xp,stone:b.stone-a.stone,spirit:b.spirit-a.spirit,
    level:b.level>a.level?b.level:0,added};
}
function flight(content, origin, target) {
  const t=target?.getBoundingClientRect();
  if (!t || !t.width || t.bottom<0 || t.top>innerHeight) return;
  const node=document.createElement('span');
  node.className='reward-flight';
  node.innerHTML=content;
  const x=Math.min(innerWidth-20,Math.max(20,origin?.x??innerWidth*.56));
  const y=Math.min(innerHeight-20,Math.max(20,origin?.y??innerHeight*.46));
  const dx=t.left+t.width/2-x;
  const dy=t.top+t.height/2-y;
  node.style.left=x-19+'px';
  node.style.top=y-19+'px';
  document.body.append(node);
  const animation=node.animate([{transform:'scale(.7)',opacity:0},{transform:'translate('+dx*.25+'px,'+(dy*.25-55)+'px) scale(1.25)',opacity:1,offset:.35},
    {transform:'translate('+dx+'px,'+dy+'px) scale(.55)',opacity:.92}],{duration:680,easing:'ease-in-out'});
  animation.onfinish=()=>{
    node.remove();
    if (!moving()||!target.isConnected) return;
    target.animate([{filter:'brightness(1)'},{filter:'brightness(1.8)'},{filter:'brightness(1)'}],{duration:420});
  };
  animation.oncancel=()=>node.remove();
}
export function animateMeters(previous,resetXp=false) {
  if(!moving())return;
  const bars=document.querySelectorAll('[data-reward="xp"] progress,.hud-profile .hp progress');
  bars.forEach((bar,i)=>{
    const end=bar.value;
    const start=resetXp&&bar.closest('[data-reward="xp"]')?0:previous[i];
    if(!Number.isFinite(start)||start===end)return;
    const first=performance.now();
    bar.value=start;
    function step(now){
      if(!bar.isConnected)return;
      const elapsed=Math.min(1,(now-first)/380);
      bar.value=start+(end-start)*(1-(1-elapsed)**3);
      if(elapsed<1&&moving())requestAnimationFrame(step);
      else bar.value=end;
    }
    requestAnimationFrame(step);
  });
}
export function rewardEffects(reward,origin) {
  if (!moving()) return;
  if (reward.xp>0) flight(icon('crest'),origin,document.querySelector('[data-reward="xp"]'));
  for (const key of ['stone','spirit']) {
    if (reward[key]>0) flight(art(key,'flight-icon'),origin,document.querySelector('[data-reward="'+key+'"]'));
  }
  if (reward.added.length) flight(art(reward.added[0],'flight-icon'),origin,document.querySelector('nav [data-target="bag"]'));
}
export function progressionChanges(before,after) {
  if(before.grants===after.grants)return null;
  const a=character(before),b=character(after);
  const old=identityProgress(before),next=identityProgress(after);
  const level=b.level>a.level?b.level:0;
  const newly=next.achieved.filter(id=>!old.achieved.includes(id));
  if(!level&&!newly.length)return null;
  const stats=level?Object.entries({
    'Sinh mệnh':b.hp-a.hp,'Công kích':b.attack-a.attack,'Phòng ngự':b.defense-a.defense,'Tốc độ':b.speed-a.speed,
    ...Object.fromEntries(Object.entries(b.attributes).map(([name,value])=>[name,value-a.attributes[name]]))
  }).filter(([,increase])=>increase>0):[];
  return {level,stats,milestones:newly};
}
export function evolutionNotice(evolution,container) {
  if(!evolution)return;
  document.querySelector('.evolution-notice')?.remove();
  const {level,stats,milestones:achieved}=evolution;
  const detail=achieved.map(id=>id==='still'?'Đã mở Lam Ngọc Pháp Y':id==='gate'?'Đã mở Nhật ký phiêu lưu':'Thành tựu '+milestones[id].name);
  const box=document.createElement('section');
  box.className='evolution-notice';
  box.dataset.level=String(Boolean(level));
  box.innerHTML='<div role="status"><strong>'+ (level?'Đạt cấp '+level:'Dấu mốc mới')+'</strong>'+
    (stats.length?'<p>'+stats.map(([name,increase])=>'+'+increase+' '+name).join(' · ')+'</p>':'')+
    detail.map(name=>'<p>'+name+'</p>').join('')+'</div><button type="button" data-action="dismiss-evolution" aria-label="Bỏ qua hiệu ứng và đóng thông báo">Đóng</button>';
  container.append(box);
  setTimeout(()=>box.remove(),3400);
}
export function rewardReceipt(panel,{xp,stone,spirit,level}) {
  if(xp<=0&&stone<=0&&spirit<=0)return;
  const receipt=document.createElement('div');
  receipt.className='world-receipt';
  receipt.setAttribute('role','status');
  panel.querySelector('.world-panel-bar')?.after(receipt);
  const entries=[
    xp>0?icon('crest')+' +'+xp+' EXP':'',
    stone>0?art('stone','')+' +'+stone+' linh thạch':'',
    spirit>0?art('spirit','')+' +'+spirit+' linh lực':'',
    level?'<strong>Đạt cấp '+level+'</strong>':''
  ];
  requestAnimationFrame(()=>{
    if(!receipt.isConnected)return;
    receipt.innerHTML=entries.filter(Boolean).map(entry=>'<span>'+entry+'</span>').join('');
    if(moving())receipt.animate([{opacity:.3,transform:'translateY(3px)'},{opacity:1}],{duration:190});
  });
}
export function actionEffects(action, reward) {
  if (!moving()) return;
  if (action.type==='complete' && reward.xp>0) {
    const row=document.querySelector('[data-task-row="'+CSS.escape(action.id)+'"]');
    row?.animate([{boxShadow:'inset 0 0 45px #e2d48b60'},{boxShadow:'inset 0 0 0 #e2d48b00'}],{duration:580});
  }
  if (action.type==='turn' && ['strike','skill'].includes(action.move)) {
    const slash=document.querySelector('.slash');
    if (!slash) return;
    slash.hidden=false;
    if (action.move==='skill') slash.classList.add('skill-slash');
    slash.addEventListener('animationend',()=>{slash.hidden=true;},{once:true});
  }
}
export function chestContent(id,opened) {
  const item=items[id];
  const rare=item.quality==='Linh phẩm';
  return '<div class="reward-card"><h2>'+(opened?'Nhận '+item.name:'Chiến lợi phẩm')+'</h2><div class="reward-art" data-rare="'+(opened&&rare)+'">'+
    (opened?art('chest-open','opened-chest')+art(id,'reward-object'):art('chest','reward-object'))+
    '</div><p>'+(opened?item.quality+' · +'+item.power+' '+item.stat:'Phần thưởng đã được cất vào túi đồ.')+'</p>'+
    '<button type="button" class="primary" data-action="'+(opened?'close':'reveal')+'" '+(opened?'':'data-id="'+id+'"')+'>'+(opened?'Tiếp tục':'Mở rương')+'</button></div>';
}
