import {begin,step,view} from '../game/van-dao-khe.js';

const light=(id,x,y,own=false)=>`<g id="${id}" class="dk-light" style="--x:${x}px;--y:${y}px">
  <g class="dk-lantern" transform="scale(${own?1.37:1})">
    <path fill="#172228" stroke="#94866b" stroke-width="1.25" d="M-6-10H6L10-6V8L6 12H-6L-10 8V-6Z"/>
    <g class="dk-glow"><circle r="87" fill="url(#dk-halo)"/><ellipse rx="8" ry="11" fill="#ffd381"/><ellipse rx="4" ry="7" fill="#fffadc"/></g>
    <path d="M-7-11H7M-8 11H8M0 12V20 M-4 11L-5-10M4 11L5-10" stroke="#b7915e" fill="none" stroke-width="1.25"/>
  </g>
</g>`;
const wand=(x,y)=>`<g transform="translate(${x} ${y})" stroke="#a29575" fill="none">
<path d="M0 14 v15 M-13 31 h26 M-5 34h18" opacity=".7"/><circle r="17" stroke-dasharray="2 6"/></g>`;
const crane=`<g id="dk-bird">
<path d="M-9 3 L-38 -11 L-14 10 L6 7 L23 -18 L37 -12 L25 -22 L8 -7 L-13 -25 L-8 3" fill="#fff5d8"/>
<path d="M-24 -15 L10 2 L-7 15 Z" fill="#f6d190"/><path d="M-24 -15 L-12 9 L-7 15 Z" fill="#ae714e"/>
<path d="M10 2 L12 -7 L-5 -4 Z M25 -22 L37 -12 L23 -18" fill="#c28355"/>
<path d="M-8 10l8-11m-5 12l6-9" stroke="#cf7a50"/></g>`;
export function openKhe({modal,onClose}){
  modal('<div class="vd-khe"></div>');
  const root=document.querySelector('#dialog .vd-khe');
  if(!root)return;
  let s=begin();
  root.innerHTML=`<section class="dk" aria-labelledby="dk-title">
    <header><div><small>Tranh của Tạ Vân · <span id="dk-leaf"></span></small><h2 tabindex="-1" id="dk-title">Đốm lửa bên kia</h2></div><button type="button" data-k="close">Khép tranh</button></header>
    <figure>
      <svg viewBox="0 0 776 540" role="img" aria-label="Bức vẽ hai ngọn lửa trong sương, hạc giấy, chiếc đèn của bạn và một nét mực đứt bên khe">
        <defs><radialGradient id="dk-halo">
        <stop stop-color="#ffdd94" stop-opacity=".92"/><stop offset=".07" stop-color="#ffc051" stop-opacity=".8"/>
        <stop offset=".23" stop-color="#fb982e" stop-opacity=".45"/><stop offset=".54" stop-color="#e47726" stop-opacity=".17"/><stop offset="1" stop-color="#da6415" stop-opacity="0"/>
        </radialGradient>
        <linearGradient id="dk-floor" x2="0" y2="1"><stop stop-color="#08232c" stop-opacity=".08"/><stop offset=".36" stop-color="#08232c" stop-opacity=".28"/><stop offset="1" stop-color="#06191f" stop-opacity=".92"/></linearGradient>
        <linearGradient id="dk-mist" x2="0" y2="1"><stop stop-color="#86cccb" stop-opacity="0"/><stop offset=".62" stop-color="#79b7bf" stop-opacity=".16"/><stop offset="1" stop-color="#86cccb" stop-opacity="0"/></linearGradient>
        </defs>
        <image href="/assets/valley.webp" width="1600" height="900" x="-411" y="-165" opacity=".9"/>
        <rect width="776" height="540" fill="url(#dk-floor)"/>
        <path d="M0 120H776V420H0Z" fill="url(#dk-mist)"/>
        <path d="M0 431 Q158 462 202 434T524 444T780 425V540H0Z" fill="#082126" opacity=".48"/>
        ${wand(223,346)}${wand(627,331)}${light('dk-left',223,346)}${light('dk-right',627,331)}
        ${light('dk-mine',388,436,true)}
        <g fill="none" stroke-linejoin="round" stroke-linecap="round" stroke="#dea458" stroke-width="3">
          <path d="M68 493Q138 469 148 485T207 484T255 498T371 488" />
          <path d="M390 466Q387 488 380 506 M402 463Q401 483 391 518" stroke="#95b8b2"/>
          <g id="dk-mark"><path id="dk-road" stroke="#bcf4dd" d="M401 496Q471 482 492 498T551 489T638 488L655 469"/>
          <path id="dk-leaves" stroke="#bcf4dd" d="M644 478L637 474M651 471L654 457"/></g>
        </g>${crane}
      </svg>
      <figcaption aria-live="polite"></figcaption>
    </figure>
    <div class="dk-words" aria-live="polite"></div>
    <div class="dk-before">
      <div class="dk-pair"><button type="button" data-k="toggle">Che đèn</button><button type="button" data-k="stay">Đợi một lát</button></div>
      <div class="dk-pair"><button type="button" data-k="west">Thả hạc sang trái</button><button type="button" data-k="east">Thả hạc sang phải</button></div>
      <button class="dk-clean" data-k="keep">Giữ hạc lại</button>
    </div>
    <div class="dk-after" hidden>
      <div class="dk-pair"><button type="button" data-k="recall">Thử cách khác</button><button type="button" data-k="next">Lật sang tờ khác</button></div>
      <button class="dk-clean" data-k="again">Mở lại tờ này</button>
    </div>
  </section>`;
  const $=sel=>root.querySelector(sel);
  const update=(restore=false,action)=>{
    const {observed:[a,b],arrived}=view(s),result=s.send!==null;
    const words=i=>i.move?'đổi chỗ':i.glow?'sáng':'tắt';
    $('#dk-leaf').textContent=['Tờ đầu','Tờ thứ hai','Tờ cuối'][s.page];
    $('#dk-left').classList.toggle('dim',!a.glow);$('#dk-right').classList.toggle('dim',!b.glow);
    $('#dk-left').classList.toggle('cross',!!a.move);$('#dk-right').classList.toggle('cross',!!b.move);
    $('#dk-mine').classList.toggle('dim',!s.mine);
    $('#dk-bird').setAttribute('class',s.send==='west'?'west'+(a.move?' follow':''):s.send==='east'?'east'+(b.move?' follow':''):'');
    $('#dk-mark').setAttribute('class',arrived?'written':'');
    $('#dk-road').setAttribute('d',s.page===1?'M401 496L454 482L479 501L534 482L576 481L608 490L675 478':'M401 496Q471 482 492 498T551 489T638 488L655 469');
    $('#dk-leaves').setAttribute('d',s.page===1?'M517 489Q551 439 591 485M532 484V471M572 469V480':'M644 478Q635 479 626 462Q644 461 644 478M648 475Q649 458 666 457Q665 467 648 475');
    const report=s.send==='keep'?'Hạc vẫn ở bờ này.':arrived?'Một nét mực nối qua khe.':'Nét mực dừng ở bờ bên này.';
    $('figcaption').textContent=result?report:'Trái: '+words(a)+' · Đèn bạn: '+(s.mine?'sáng':'khép')+' · Phải: '+words(b);
    const pageLine=['Tạ Vân lật qua trang vẽ khúc suối. “Ta vẽ tới mép khe rồi. Bên kia còn ai thức, nhờ họ vẽ nốt.”','Mép giấy còn vướng một sợi chỉ từ gáy sổ.','Tờ cuối gấp làm tư. Cánh hạc có một nếp gãy.'];
    const keep=['Hạc giấy rúc đầu vào ống tay áo.','Tạ Vân xích nghiên mực ra cho hạc đậu.','Tạ Vân vuốt lại cánh hạc rồi kẹp nó vào sổ.'];
    const drift=['Hạc sà xuống một vũng nước trong hõm đá.','Hạc đáp xuống. Một giọt sương lăn từ mỏ hạc xuống rêu.','Sương táp ướt cánh hạc.'];
    const resting=action==='stay'&&!a.move&&!b.move;
    const still=s.move?'Hạc nghiêng đầu nhìn xuống nước.':'Một lá trúc trôi qua mỏ hạc.';
    $('.dk-words').textContent=!result?(resting?still:pageLine[s.page]):
      s.send==='keep'?keep[s.page]:arrived?s.page===0?'Cuối lối vừa vẽ, ai chấm thêm hai chiếc lá.':'Một cây cầu con. Tạ Vân ghé mắt sát mặt giấy.':drift[s.page];
    $('.dk-before').hidden=result;$('.dk-after').hidden=!result;
    $('[data-k=toggle]').textContent=s.mine?'Che đèn':'Hé đèn';
    $('[data-k=next]').textContent=s.page===2?'Về tờ đầu':'Lật sang tờ sau';
    if(restore)$('[data-k='+(result?'recall':'toggle')+']').focus({preventScroll:true});
  };
  root.addEventListener('click',e=>{
    const k=e.target.closest('[data-k]')?.dataset.k;if(!k)return;
    if(k==='close'){onClose();return;}
    const old=s;s=step(s,k);update(old.send!==s.send,k);
  });
  root.closest('dialog').scrollTop=0;
  update();
  $('#dk-title').focus({preventScroll:true});
}
