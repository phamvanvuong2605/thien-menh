import {carryCandidates} from '../game/noi-tiep.js';
import {boardOptions} from '../game/ban-hom-nay.js';
import {cultivationMethods,daoMethods,focusMilestones,focusPresets,explorationPlaces} from '../game/content.js';
import {activeMethod} from '../game/dao-state.js';
import {focusPlan,timerDisplay} from '../game/focus.js';
import {durationText,focusSetup,restoreChoice,reviewTime,sessionResult,refreshBrief,methodDetail} from './tu-than-time.js';
import {outfitOf} from '../game/identity.js';
import {dailySummary} from '../game/journey-stats.js';
import {environment,heroSrc,icon} from './art.js';
import {button,esc} from './markup.js';

export function clockText(seconds){
  return [Math.floor(seconds/60),seconds%60].map(n=>String(n).padStart(2,'0')).join(':');
}
function controls(s,t,client){
  const id='data-id="'+esc(t.id)+'"';
  if(!t.status)return '<p>Đang đọc phiên từ bản trước.</p>'+button('Xem lại phiên','focusRecover',id);
  if(t.status==='review')return reviewTime(s,t,id);
  const other=t.status==='running'&&t.owner!==client;
  return '<p class="detail">'+(other?'Phiên chưa nối lại ở cửa sổ này. Nếu vừa tải lại, hãy xem phần đã lưu. Nếu đang chạy ở tab khác, bạn có thể quay về tab đó.':t.status==='paused'?'Đồng hồ đã tạm dừng.':t.phase==='rest'?'Đang tĩnh dưỡng. Có thể dừng nghỉ bất cứ lúc nào.':'Nếu trình duyệt ngủ lâu, bạn có thể xác nhận phần thời gian bị ngắt.')+'</p>'+
    '<div class="focus-actions">'+(other?button('Xem lại phiên','focusRecover',id):
      button(t.status==='paused'?'Tiếp tục':'Tạm dừng',t.status==='paused'?'focusResume':'focusPause',id+' class="primary"')+
      button(t.phase==='rest'?'Kết thúc nghỉ':'Kết thúc phiên','focusEnd',id))+'</div>'+
    '<details class="rest-adjust"><summary>Điều chỉnh giờ nghỉ</summary><form data-form="focus-rest-adjust" '+id+'>'+
      '<label>Số phút nghỉ<input name="minutes" type="number" min="1" max="30" value="'+focusPlan(s).rest+'" required></label><button>Lưu</button></form></details>';
}
function archive(s){
  const records=Object.entries(s.grants).filter(([,g])=>g.type==='focus').reverse()
    .sort(([,a],[,b])=>b.day.localeCompare(a.day));
  const rows=records.slice(0,30).concat(records.slice(30).filter(([,g])=>g.next));
  const history=rows.map(([id,g])=>'<li><time>'+g.day.split('-').reverse().join('/')+'</time><span>'+
    (g.taskTitle?'<b>'+esc(g.taskTitle)+'</b><br>':'')+
    (g.seconds?durationText(g.seconds):g.minutes?g.minutes+' phút':'≥ '+g.xp+' phút')+
    (g.planned?' / dự tính '+g.planned+' phút':'')+(g.cut?' · đã trừ '+g.cut+' phút':'')+
    (g.extra||g.extraSec?' · tự xác nhận thêm '+durationText(g.extra*60+(g.extraSec||0)):'')+
    (g.next?'<br>Chỗ dừng: '+esc(g.next)+'<details><summary>Quản lý chỗ dừng</summary>'+button('Xóa chỗ dừng','focusForgetNext','data-id="'+esc(id)+'"')+'</details>':'')+
    '</span><span>+'+g.xp+' EXP · +'+g.spirit+' linh lực'+
    (g.applied?' · '+g.applied+' phút vào sổ':'')+'</span></li>').join('');
  return '<div class="cultivation-extra"><details><summary>Lịch sử tập trung'+(records.length?' · '+records.length+' phiên':'')+
    '</summary>'+(history?'<ol class="focus-history">'+history+'</ol>':'<p>Chưa có phiên nào được xác nhận.</p>')+
    (records.length>30?'<p class="detail">30 phiên gần nhất và các chỗ dừng cũ. Phiên trước vẫn nằm trong bản sao tiến trình.</p>':'')+'</details>'+
    '<details><summary>Mốc tu luyện · '+Math.floor(s.seconds/60)+' phút</summary><ol class="focus-milestones">'+focusMilestones.map(([h,name])=>
      '<li data-earned="'+(s.seconds>=h*3600)+'">'+icon(s.seconds>=h*3600?'check':'crest')+' <b>'+h+' giờ</b> '+name+'</li>').join('')+'</ol></details>'+
    '<details><summary>Phương thức tu luyện</summary><ul class="cultivation-methods">'+cultivationMethods.map((method,i)=>
      '<li>'+icon(method.icon)+'<div><strong>'+method.name+'</strong><p>'+method.detail+'</p>'+
      (i>=1&&i<=3?button('Ghi mục tiêu','focus-practice','data-i="'+i+'"'):'')+'</div></li>').join('')+'</ul></details></div>';
}
function soundControls(s,prefs){
  const switches=[['soundWater','Tiếng suối'],['soundRain','Tiếng mưa'],['soundWind','Gió và trúc'],
    ['soundWildlife','Chim và côn trùng'],['soundBell','Chuông nhẹ']];
  return '<details class="cultivation-sound"><summary>Âm thanh</summary>'+
    button(s.muted?'Bật âm thanh':'Tắt âm thanh','sound','aria-pressed="'+!s.muted+'"')+
    '<label>Âm lượng<input data-pref="volume" type="range" min="0" max="100" value="'+(prefs?.volume??55)+'"></label>'+
    '<label>Lớp âm<select data-pref="ambience">'+[['off','Tắt nền'],['forest','Thiên nhiên'],['music','Nhạc nền'],['both','Cả hai']].map(([id,label])=>
      '<option value="'+id+'"'+((prefs?.ambience??'off')===id?' selected':'')+'>'+label+'</option>').join('')+'</select></label>'+
    '<div class="focus-audio-switches">'+switches.map(([id,label])=>'<label><input type="checkbox" data-pref="'+id+'"'+
      (prefs?.[id]!==false?' checked':'')+'>'+label+'</label>').join('')+'</div></details>';
}
export function focus(s,prefs={},ui={}){
  const t=s.timer,daily=dailySummary(s),setup=t?null:focusSetup(s,ui,focusPresets);
  const seconds=t?timerDisplay(t,Date.now()):setup.minutes*60;
  const result=t?'':sessionResult(s,ui.result);
  const origin=t?t.origin:ui.site;
  const site=Object.hasOwn(explorationPlaces,origin)?explorationPlaces[origin].name:'Tu Thân';
  const title=t?.phase==='rest'?'Tĩnh dưỡng':ui.rite&&s.realm?.traceAt?'Dẫn khí Bạch Hoa':'Bế quan';
  const source=heroSrc(s.profile.avatar,'meditate',outfitOf(s.profile));
  const quiet=Boolean(ui.quiet&&t?.status==='running');
  const part=t?.id===s.thuXa?.partTimer?.id?s.thuXa.partTimer:null;
  const method=t?t.method:activeMethod(s);
  const motes='<div class="focus-glints" aria-hidden="true">'+Array.from({length:7},(_,i)=>'<i style="--x:'+(18+i*11)+'%;--shift:'+(i%2?1:-1)+';--delay:-'+(i*1.2)+'s"></i>').join('')+'</div>';
  return '<section class="focus cultivation" data-session="'+(t?.status??'setup')+'" data-world data-quiet="'+quiet+'" data-active="'+(t?.status==='running')+ '">'+environment()+motes+
    '<header class="cultivation-header"><div><p class="eyebrow">'+esc(site)+'</p><h1>'+title+'</h1></div>'+
    '<div class="focus-top">'+(t?.status==='running'?button(quiet?'Hiện điều khiển':'Ẩn điều khiển','focus-quiet','aria-pressed="'+quiet+'"'):'')+
    soundControls(s,prefs)+'</div></header>'+
    result+'<div class="cultivation-stage"><figure class="cultivation-figure"><span class="focus-circle"></span><img src="'+source+'" alt="Lữ khách đang ngồi thiền" width="330" height="405"></figure>'+
    '<div class="cultivation-clockwork"><span class="eyebrow">'+(t?.phase==='rest'?'Giờ nghỉ':t?.status==='review'?'Chờ xác nhận':t?.linked?'Việc đang làm':t?.mode==='continuous'?'Tập trung liên tục':t?'Thời gian còn lại':'Dự tính')+'</span>'+
    (t?.linked?'<h2>'+esc(t.linked.title)+'</h2>':'')+
    (part?'<p class="detail tx-part-focus">'+(part.common?'Việc chung ':'Phần ')+t.duration+' phút · đồng hồ đếm ngược. Kết thúc/xác nhận để ghi giờ thực; nếu tạm dừng, tự kết thúc trước cuộc hẹn. Không tự chuyển phần.</p>':'')+
    '<div id="clock" class="clock" role="timer" aria-label="'+(!t?'Thời gian dự tính':t.mode==='continuous'||t.status==='review'?'Thời gian đã đếm':'Thời gian còn lại')+'">'+clockText(seconds)+'</div>'+
    '<p class="cultivation-today">Hôm nay · '+(daily.estimated?'≥ ':'')+durationText(daily.focusSeconds)+'</p>'+
    (t?.phase==='focus'&&method?'<p class="detail">'+daoMethods[method].name+'</p>':'')+
    '</div></div>'+
    '<div class="cultivation-controls">'+(t?controls(s,t,ui.client):setup.form)+
    '<p class="inline-error" data-focus-error role="alert"></p>'+
    (t&&s.thuXa?.carryChoice?.preview&&carryCandidates(s,boardOptions(s,new Date())).some(x=>x.id===s.thuXa.carryChoice.preview.id)?'<p>'+button('Xem khung ngày mai trong Sổ · phiên vẫn chạy','bhn-carry-open','class="quiet"')+'</p>':'')+
    (t?'':restoreChoice(s))+
    (t?.phase==='rest'?'':'<div class="ttf-method">'+methodDetail(s,method)+button('Xem công pháp','dao-visit')+'</div>')+
    '</div>'+archive(s)+'</section>';
}
export function updateFocusPreview(s){
  const form=document.querySelector('[data-form="focus"]');
  if(form)refreshBrief(s,form);
}
