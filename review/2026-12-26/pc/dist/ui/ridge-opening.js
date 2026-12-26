// Read-only glimpse. No input from tasks, grants, story unlocks or identity.
import {STORY_BOOKS} from '../game/truyen-content.js';
import {esc} from './markup.js';
const opening=STORY_BOOKS[0].chapters[0];
export function openRidge(dialog,modal,phase,asked=false){
  const night=phase==='night';
  const sight=night?'Qua cọc có ba vạch, một vai đá lộ giữa sương. Một ngọn lửa vàng gần nghiêng theo gió; trên vai đá có đốm xanh đứng yên.':'Qua cọc có ba vạch, một vai đá lộ giữa sương.';
  modal('<article class="ridge-opening" aria-labelledby="ridge-heading" data-ridge-phase="'+(night?'night':'day')+'">'+
    '<header><h2 id="ridge-heading" tabindex="-1">Qua ba vạch sơn</h2><button data-action="close" type="button">Về cổng</button></header>'+
    '<div class="ridge-view"><div class="ridge-art"><img src="/assets/hoi-nguyen/tay-linh-vista.webp" alt="'+sight+'">'+
    (night?'<i class="ridge-amber" aria-hidden="true"></i><i class="ridge-green" aria-hidden="true"></i>':'')+
    '</div></div>'+(asked?'<p class="ridge-voice"><small>Người giữ đèn</small> '+esc(opening.paragraphs[5])+'</p>':'')+'<div class="ridge-under"><button type="button" data-ridge-zoom aria-pressed="false">Nhìn xa</button>'+
    (night?'<details><summary>Lời mở</summary><blockquote>'+esc(opening.paragraphs[0])+
    '</blockquote></details>':'')+
    '</div></article>');
  const scene=dialog.querySelector('.ridge-opening');
  if(!scene)return;
  scene.querySelector('h2').focus({preventScroll:true});
  scene.querySelector('[data-ridge-zoom]').addEventListener('click',ev=>{
    const zoom=scene.classList.toggle('ridge-near');
    ev.currentTarget.textContent=zoom?'Nhìn toàn cảnh':'Nhìn xa';
    ev.currentTarget.setAttribute('aria-pressed',zoom?'true':'false');
  });
}
