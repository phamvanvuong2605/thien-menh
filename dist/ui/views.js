import {phases,skies} from './world/climate.js';
import {avatars,difficulties,enemies,fields,items,periods,priorities} from '../game/content.js';
import {character,inventory} from '../game/character.js';
import {available,current,dailyProgress,today} from '../game/tasks.js';

import {actor,art,beast,environment,icon} from './art.js';
import {normalizePrefs} from './preferences.js';

export const esc=value=>String(value??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const button=(text,action,extra='')=>'<button type="button" data-action="'+action+'" '+extra+'>'+text+'</button>';
const headings=(k,title,desc='')=>'<header class="section-title"><span class="eyebrow">'+k+'</span><h1>'+title+'</h1>'+(desc?'<p>'+desc+'</p>':'')+'</header>';
const portrait=(a)=>'<span class="portrait avatar-'+avatars.indexOf(a)+'" aria-hidden="true"></span>';
const bar=(value,max,label)=>'<progress value="'+value+'" max="'+Math.max(1,max)+'" aria-label="'+label+'"></progress>';
const options=(list,value)=>list.map(([key,label])=>'<option value="'+esc(key)+'" '+(String(value)===String(key)?'selected':'')+'>'+esc(label)+'</option>').join('');
const named=list=>list.map(a=>[a,a]);
const time=d=>new Date(d).toLocaleString('vi-VN',{dateStyle:'short',timeStyle:'short'});
const grantType={task:'Mục tiêu',battle:'Chiến đấu',focus:'Tập trung'};
const locations=['Cổng làng','Rặng trúc','Chân đền','Đỉnh đền'];
const navigation=[['home','Thôn Khởi Nguyên'],['tasks','Mục tiêu'],['bag','Túi đồ'],['map','Khám phá'],['focus','Tập trung'],['log','Nhật ký'],['settings','Cài đặt']];

function resources(c) {
  return '<span class="currency" data-reward="stone">'+art('stone','currency-icon','width="30" height="30"')+'<span>Linh thạch<b>'+c.stone+'</b></span></span><span class="currency" data-reward="spirit">'+art('spirit','currency-icon','width="30" height="30"')+'<span>Linh lực<b>'+c.spirit+'</b></span></span>';
}
function profile(s,c,hud=false) {
  const hp=s.battle?.hp??c.hp;
  return '<section class="profile panel">'+(hud?'<div class="hud-portrait-frame">'+portrait(s.profile.avatar)+'</div>':portrait(s.profile.avatar))+'<div><strong>'+esc(s.profile.name)+'</strong><small>Phàm Nhân · Cấp '+c.level+'</small></div>'+
    (hud?'<div class="hp"><div class="xp-label"><b>Sinh mệnh</b><small>'+hp+' / '+c.hp+'</small></div>'+bar(hp,c.hp,'Sinh mệnh')+'</div>':'')+
    '<div class="xp" data-reward="xp"><div class="xp-label"><b>'+ (hud?'EXP':'Cấp '+c.level)+'</b><small>'+c.xpInLevel+' / 75 EXP</small></div>'+bar(c.xpInLevel,75,'Kinh nghiệm')+'</div></section>';
}
function menu(s,screen,hud=false) {
  const isUnlocked=key=>{
    if (key==='bag') return hud || inventory(s).length;
    if (key==='focus'||key==='log') return s.grants['battle:0'];
    return true;
  };
  const links=navigation.filter(([key])=>(!hud||key!=='home')&&(isUnlocked(key)||screen===key)).map(([key,label])=>
    button(icon(key)+'<span>'+(hud&&key==='map'?'Bản đồ':label)+'</span>','nav','title="'+label+'" data-target="'+key+'" '+(screen===key?'aria-current="page"':'')));
  if (hud) links.unshift(button(icon('portrait')+'<span>Nhân vật</span>','character'));
  return '<nav class="'+(hud?'hud-dock':'panel')+'" aria-label="Điều hướng">'+links.join('')+'</nav>';
}
export function shell(s,screen) {
  if (!s.profile || screen==='home') return {resources:'',sidebar:''};
  const c=character(s);
  return {resources:resources(c),sidebar:profile(s,c)+menu(s,screen)};
}

const scene=(content,character='',mode='')=>'<section class="hero world '+mode+'" data-world>'+environment()+character+content+'</section>';
const tip=(symbol,label,action,extra='')=>button(icon(symbol)+'<span class="hud-tip" aria-hidden="true">'+label+'</span>',action,'aria-label="'+label+'" '+extra);
const worldTime='<span class="world-time" data-world-time></span>';

export function welcome() {
  const setup='<section class="panel welcome"><h2>Thắp ngọn đèn đầu tiên</h2><div class="keeper">'+art('keeper','keeper-image','width="400" height="650"')+'<p><strong>Người giữ đèn</strong>“Mỗi việc ngươi hoàn thành ngoài đời sẽ thắp thêm ánh sáng cho thôn.”</p></div><form data-form="create"><label>Tên lữ khách<input name="name" maxlength="24" required placeholder="Nhập tên nhân vật" autocomplete="off"></label><fieldset><legend>Ngoại hình</legend><div class="avatar-options">'+avatars.map((a,i)=>'<label><input type="radio" name="avatar" value="'+a+'" '+(i===0?'checked':'')+'>'+actor(a,'avatar-preview')+'<span>'+a+'</span></label>').join('')+'</div></fieldset><button class="primary">Bắt đầu hành trình</button></form><button type="button" class="quiet" data-action="import">Khôi phục từ bản sao lưu</button></section>';
  return scene('<div class="welcome-layout"><div class="hero-copy">'+worldTime+'<h1>Thôn Khởi Nguyên</h1><p>Hắc Vụ đã phủ kín đường lên đền cổ. Một ngọn đèn vẫn sáng dưới chân núi Tây Lĩnh.</p></div>'+setup+'</div>','','world-welcome');
}
function tutorial(s) {
  if (s.grants['battle:0']) return ['Ánh đèn ở cổng làng đã sáng trở lại.','Tiếp tục khám phá','map'];
  if (s.equipped.weapon) return ['Mộc Kiếm đã sẵn sàng. Tìm Vụ Hồ ở cổng làng.','Đến cổng làng','map'];
  if (inventory(s).includes('sword')) return ['Người giữ đèn gửi bạn Mộc Kiếm. Hãy trang bị nó trong túi đồ.','Mở túi đồ','bag'];
  if (s.tasks.length) return ['Hoàn thành mục tiêu ngoài đời rồi ghi nhận để nhận kinh nghiệm và Mộc Kiếm.','Xem mục tiêu','tasks'];
  return ['Ghi một việc bạn muốn làm ngoài đời. Nó sẽ trở thành mục tiêu đầu tiên của lữ khách.','Tạo mục tiêu đầu tiên','add'];
}
export function characterPanel(s) {
  const c=character(s);
  const values={...c.attributes,'Sinh mệnh':c.hp,'Công kích':c.attack,'Phòng ngự':c.defense,'Tốc độ':c.speed};
  return '<h2>Nhân vật</h2><p>'+esc(s.profile.name)+' · Phàm Nhân · Cấp '+c.level+'</p><dl class="stats">'+
    Object.entries(values).map(([label,n])=>'<div><dt>'+label+'</dt><dd>'+n+'</dd></div>').join('')+
    '</dl><div class="row-actions character-actions">'+button('Đóng','close')+'</div>';
}
const labeledOptions=data=>Object.entries(data).map(([id,v])=>[id,v.label]);
function landscapeOptions(p) {
  return '<div class="setting-grid landscape-fields"><label>Thời gian trong làng<select data-pref="time">'+options([['local','Theo giờ địa phương'],...labeledOptions(phases)],p.time)+'</select></label>'+
    '<label>Thời tiết<select data-pref="weather">'+options(labeledOptions(skies),p.weather)+'</select></label>'+
    '<label>Hiệu ứng thời tiết<select data-pref="weatherFx">'+options([['full','Đầy đủ'],['light','Nhẹ'],['off','Tắt']],p.weatherFx)+'</select></label></div>';
}
export function home(s,prefs=normalizePrefs()) {
  const [hint,label,target]=tutorial(s);
  const p=dailyProgress(s);
  const c=character(s);
  const daily=s.tasks.filter(t=>t.period==='daily'&&available(t))
    .sort((a,b)=>Number(!!current(s,a))-Number(!!current(s,b))).slice(0,3);
  const list=daily.length?'<ul class="hud-quests">'+daily.map(t=>{
    const done=!!current(s,t);
    return '<li class="'+(done?'hud-quest-done':'')+'"><span role="img" aria-label="'+(done?'Đã hoàn thành':'Đang chờ')+'">'+icon(done?'check':'crest')+'</span><span>'+esc(t.title)+'</span></li>';
  }).join('')+'</ul>':'<p>Chưa có mục tiêu hằng ngày.</p>';
  const tracked='<details class="hud-tracker panel" data-tracker open><summary class="hud-tracker-title"><span>'+icon('tasks')+' Mục tiêu hôm nay</span><span>'+p.done+' / '+p.total+'</span></summary>'+
    bar(p.done,p.total,'Tiến độ hằng ngày')+list+
    '<div class="hud-chapter"><h3>Ngọn đèn trước sương</h3><p>'+hint+'</p>'+
    button(label,target==='add'?'add':'nav','class="primary" data-target="'+target+'"')+'</div></details>';
  const minimap='<div class="hud-map">'+button('<canvas width="144" height="144" data-world-minimap aria-hidden="true"></canvas>','nav','class="mini-map" data-target="map" aria-label="Mở bản đồ Thôn Khởi Nguyên" title="Mở bản đồ khu vực"')+
    '<h1>Thôn Khởi Nguyên</h1><span>Tây Lĩnh</span></div>';
  const controls='<div class="world-controls" aria-label="Điều khiển thế giới"><p class="world-help" id="world-help">WASD, phím mũi tên hoặc chạm để di chuyển · E để tương tác</p>'+
    '<div class="world-actions">'+button('Tương tác','world-interact','data-world-interact hidden')+
    tip('zoom-out','Thu nhỏ','world-zoom','data-i="-1" class="world-adjust"')+
    tip('zoom-in','Phóng to','world-zoom','data-i="1" class="world-adjust"')+
    tip('camera-close','Quan sát gần','world-close','class="world-adjust" aria-pressed="false"')+
    button(icon('scenic')+'<span data-scenic-text>Ngắm cảnh</span>','world-scenic','class="world-scenic" aria-pressed="false"')+'</div></div>';
  return '<section class="hero world world-home village-world" data-world><canvas class="village-canvas" tabindex="0" role="img" aria-label="Cảnh isometric Thôn Khởi Nguyên" aria-describedby="world-help"></canvas>'+
    '<div class="village-hud"><div class="hud-profile">'+profile(s,c,true)+'</div><div class="resources hud-resources">'+resources(c)+'<details class="landscape-picker"><summary class="world-time" title="Chỉnh thời gian và thời tiết" aria-label="Chỉnh thời gian và thời tiết trong làng"><span data-world-time></span></summary><div class="landscape-popover"><strong data-world-weather></strong>'+landscapeOptions(prefs)+'</div></details></div>'+
    minimap+tracked+controls+menu(s,'home',true)+'</div></section>';
}

function taskRow(s,t) {
  const grant=current(s,t);
  const long=t.period==='long';
  const ready=available(t);
  const id='data-id="'+esc(t.id)+'"';
  return '<article class="task '+(grant?'task-done':'')+'" data-task-row="'+esc(t.id)+'"><span class="task-mark">'+icon(grant?'check':'crest')+'</span><div class="task-text"><p class="tags">'+esc(t.field)+' <span>·</span> '+difficulties[t.difficulty]+' <span>·</span> Ưu tiên '+t.priority.toLowerCase()+'</p><h3>'+esc(t.title)+'</h3>'+
    (t.notes?'<p class="notes">'+esc(t.notes)+'</p>':'')+
    '<div class="detail">'+[t.start?'Bắt đầu '+t.start:'',t.due?(t.due<today()&&!grant?'Quá hạn ':'Hạn ')+t.due:'',grant?'Đã hoàn thành · +'+grant.xp+' EXP':!ready?'Chưa đến ngày':''].filter(Boolean).join(' · ')+'</div>'+
    (long?'<p class="detail">'+t.progress+' / '+t.target+' đơn vị</p>'+bar(t.progress,t.target,'Tiến độ mục tiêu'):'')+
    '</div><div class="row-actions">'+(grant?button('Hoàn tác','undo',id):ready?button(long?'Ghi tiến độ':'Hoàn thành',long?'advance':'complete',id+' class="primary"'):'')+
    (long&&!grant&&t.progress?button('Giảm tiến độ','decrease',id):'')+
    button('Sửa','edit',id)+button('Xóa','delete',id+' class="quiet"')+'</div></article>';
}
export function tasks(s) {
  return '<div class="section-actions">'+headings('SỔ HÀNH TRÌNH','Mục tiêu','Ghi lại những việc bạn muốn hoàn thành ngoài đời.')+button('Thêm mục tiêu','add','class="primary"')+'</div>'+
    (!s.grants['battle:0'] && inventory(s).includes('sword') ? '<section class="panel block quest-banner">'+art('sword','banner-item','width="80" height="80"')+'<div><h2>Mộc Kiếm đã vào túi</h2><p>Trang bị kiếm để mở lối ra cổng làng.</p></div>'+button('Mở túi đồ','nav','class="primary" data-target="bag"')+'</section>' : '')+
    '<div class="quest-book panel">'+Object.entries(periods).map(([period,label])=>{
      const rows=s.tasks.filter(t=>t.period===period).sort((a,b)=>Number(!!current(s,a))-Number(!!current(s,b))||priorities.indexOf(b.priority)-priorities.indexOf(a.priority)||(a.due||'9999').localeCompare(b.due||'9999'));
      return '<section class="task-group"><h2>'+icon('crest')+label+'</h2>'+(rows.length?rows.map(t=>taskRow(s,t)).join(''):'<p class="empty">Chưa có mục tiêu.</p>')+'</section>';
    }).join('')+'</div>';
}
export function taskForm(t={}) {
  return '<h2>'+(t.id?'Sửa mục tiêu':'Tạo mục tiêu')+'</h2><form data-form="task" data-id="'+esc(t.id)+'"><label>Tên mục tiêu<input name="title" maxlength="100" required value="'+esc(t.title)+'" placeholder="Ví dụ: Đọc 10 trang sách"></label>'+
    '<div class="form-grid"><label>Chu kỳ<select name="period">'+options(Object.entries(periods),t.period||'daily')+'</select></label><label>Lĩnh vực<select name="field">'+options(named(Object.keys(fields)),t.field)+'</select></label>'+
    '<label>Độ khó<select name="difficulty">'+options(difficulties.map((x,i)=>[i,x]),t.difficulty??1)+'</select></label><label>Mức ưu tiên<select name="priority">'+options(named(priorities),t.priority||'Vừa')+'</select></label>'+
    '<label>Ngày bắt đầu<input type="date" name="start" value="'+esc(t.start)+'"></label><label>Thời hạn<input type="date" name="due" value="'+esc(t.due)+'"></label></div>'+
    '<label data-target-field '+(t.period==='long'?'':'hidden')+'>Chỉ tiêu (ví dụ: 12 cuốn sách)<input name="target" type="number" min="1" max="10000" value="'+(t.target||1)+'"></label><label>Ghi chú<textarea name="notes" maxlength="1000" rows="3">'+esc(t.notes)+'</textarea></label>'+
    '<div class="row-actions"><button class="primary">Lưu mục tiêu</button>'+button('Hủy','close')+'</div></form>';
}
export function bag(s) {
  const owned=inventory(s);
  return headings('HÀNH TRANG','Túi đồ','Trang bị vật phẩm để thay đổi chỉ số chiến đấu.')+
    (owned.length?'<div class="cards">'+owned.map(id=>{
      const item=items[id];
      const equipped=s.equipped[item.slot]===id;
      return '<article class="panel block item" data-quality="'+(item.quality==='Linh phẩm'?'rare':'common')+'"><div class="item-frame">'+art(id,'item-icon','width="220" height="220"')+'</div><span class="eyebrow">'+item.quality+(equipped?' · Đang dùng':'')+'</span><h2>'+item.name+'</h2><p>+'+item.power+' '+item.stat+' · '+item.source+'</p>'+
        button(equipped?'Tháo trang bị':'Trang bị','equip','data-id="'+id+'" '+(!equipped?'class="primary"':'')+(s.battle?' disabled':''))+'</article>';
    }).join('')+'</div>':'<section class="panel block"><p>Hoàn thành mục tiêu đầu tiên để nhận Mộc Kiếm.</p>'+button('Xem mục tiêu','nav','data-target="tasks"')+'</section>')+
    (s.equipped.weapon&&!s.grants['battle:0']?'<p>'+button('Đến cổng làng','nav','class="primary" data-target="map"')+'</p>':'');
}
export function map(s) {
  if (s.battle) {
    const b=s.battle;
    const e=enemies[b.i];
    return headings('GIAO CHIẾN',e.name)+ '<section class="panel arena"><div class="duel"><div class="duel-unit">'+actor(s.profile.avatar,'duelist')+'<div class="vitals"><h2>'+esc(s.profile.name)+'</h2>'+bar(b.hp,character(s).hp,'Sinh mệnh nhân vật')+'<p>'+b.hp+' sinh mệnh</p></div></div><div class="duel-unit foe">'+beast(e,'duelist')+'<div class="vitals"><h2>'+e.name+'</h2>'+bar(b.enemyHp,e.hp,'Sinh mệnh đối thủ')+'<p>'+b.enemyHp+' / '+e.hp+' sinh mệnh</p></div></div><img class="slash" src="/assets/qi.svg" alt="" hidden></div>'+
      '<p aria-live="polite">'+esc(b.message)+'</p><div class="row-actions">'+button('Đánh thường','turn','class="primary" data-move="strike"')+button('Kiếm Khí · 2 linh lực','turn','data-move="skill" '+(character(s).spirit<2?'disabled':''))+button('Thủ thế','turn','data-move="guard"')+button('Rút lui','turn','data-move="retreat"')+'</div></section>';
  }
  const c=character(s);
  const atlas='<section class="atlas" aria-label="Bản đồ Thôn Khởi Nguyên"><svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path d="M18 76Q31 76 40 60T62 44 81 25"/></svg>'+locations.map((place,i)=>'<a class="map-pin" data-cleared="'+Boolean(s.grants['battle:'+i])+'" href="#encounter-'+i+'">'+icon(s.grants['battle:'+i]?'check':'pin')+'<span>'+place+'</span></a>').join('')+'</section>';
  return headings('TÂY LĨNH','Khám phá Thôn Khởi Nguyên','Vượt qua từng địa điểm để tìm đường lên đền cổ.')+atlas+
    (!s.equipped.weapon&&!s.grants['battle:0']?'<p>Trang bị Mộc Kiếm để khiêu chiến tại cổng làng.</p>':'')+
    (s.result?'<p class="panel result" role="status">'+esc(s.result.message)+'</p>':'')+
    '<div class="cards">'+enemies.map((e,i)=>{
      const unlocked=c.level>=e.level && (!i||s.grants['battle:'+(i-1)]) && (s.equipped.weapon||s.grants['battle:0']);
      const defeated=s.grants['battle:'+i];
      return '<article id="encounter-'+i+'" class="panel block encounter"><div class="beast-frame">'+beast(e)+'</div><span class="eyebrow">'+locations[i]+(i===3?' · Boss':'')+'</span><h2>'+e.name+'</h2><p>'+e.detail+'</p><p class="detail">Cấp '+e.level+' · '+e.cost+' linh lực'+(defeated?' · Đã đánh bại':'')+'</p>'+
        button(!unlocked?'Chưa mở khóa':'Khiêu chiến','encounter','data-i="'+i+'" '+(unlocked&&c.spirit>=e.cost?'class="primary"':'disabled'))+
        (unlocked&&c.spirit<e.cost?'<small>Cần thêm linh lực</small>':'')+'</article>';
    }).join('')+'</div>';
}
export function focus(s) {
  return headings('TĨNH TU','Tập trung','Dành một khoảng thời gian cho việc bạn đang làm.')+
    '<section class="panel block focus">'+environment()+'<div class="focus-content"><span class="eyebrow">'+(s.timer?.phase==='rest'?'NGHỈ NGƠI':'PHIÊN TẬP TRUNG')+'</span><div id="clock" class="clock" aria-label="Thời gian còn lại">25:00</div>'+
      (s.timer?button('Dừng phiên','focusCancel'):'<form data-form="focus" class="focus-options"><label>Phút tập trung<input id="focus-minutes" type="number" name="minutes" min="1" max="120" value="25" required></label><button class="primary">Bắt đầu tập trung</button></form><form data-form="rest" class="focus-options"><label>Phút nghỉ<input type="number" name="minutes" min="1" max="30" value="5" required></label><button>Bắt đầu nghỉ</button></form>')+
      '<p>Tổng thời gian tập trung · '+Math.floor(s.seconds/60)+' phút</p></div></section>';
}
export function log(s) {
  const grants=Object.values(s.grants).reverse();
  return headings('SỬ KÝ','Nhật ký')+
    '<section class="panel block"><h2>Hoạt động</h2><ul class="ledger">'+s.log.map(l=>'<li><span>'+esc(l.message)+'</span><time>'+esc(time(l.at))+'</time></li>').join('')+'</ul></section>'+
    '<section class="panel block"><h2>Phần thưởng hiện có</h2>'+(grants.length?'<ul class="ledger">'+grants.map(g=>'<li><span>'+grantType[g.type]+' · '+esc(g.day)+'</span><span>+'+g.xp+' EXP · +'+g.stone+' linh thạch · +'+g.spirit+' linh lực</span></li>').join('')+'</ul>':'<p>Chưa có phần thưởng.</p>')+'<p>Linh lực đã dùng trong chiến đấu · '+s.spent+'</p></section>';
}
export function settings(s,p=normalizePrefs()) {
  return headings('DỮ LIỆU CỤC BỘ','Cài đặt')+
    '<section class="panel block"><h2>Sao lưu tiến trình</h2><p>Tải tệp JSON để giữ một bản sao. Khi khôi phục, trò chơi giữ lại dữ liệu ngay trước lần nhập gần nhất.</p><div class="row-actions">'+button('Xuất bản sao','export','class="primary"')+button('Nhập bản sao','import')+button('Tải bản trước lần nhập','previous')+'</div></section>'+
    '<section class="panel block"><h2>Âm thanh</h2><div class="setting-grid"><label>Âm lượng <input data-pref="volume" type="range" min="0" max="100" value="'+p.volume+'"></label><label>Nền âm thanh<select data-pref="ambience">'+options([['off','Tắt'],['forest','Gió, suối và rừng'],['music','Nhạc nền'],['both','Thiên nhiên và nhạc nền']],p.ambience)+'</select></label></div>'+button(s.muted?'Bật âm thanh':'Tắt âm thanh','sound','aria-pressed="'+!s.muted+'"')+'</section>'+
    '<section class="panel block"><h2>Thôn Khởi Nguyên</h2>'+landscapeOptions(p)+'</section>'+
    '<section class="panel block"><h2>Đồ họa</h2><div class="setting-grid"><label>Chuyển động<select data-pref="motion">'+options([['auto','Theo thiết bị'],['reduced','Giảm chuyển động']],p.motion)+'</select></label><label>Hiệu ứng đồ họa<select data-pref="detail">'+options([['auto','Tự động'],['light','Nhẹ'],['full','Đầy đủ']],p.detail)+'</select></label></div></section>';
}
export const views={home,tasks,bag,map,focus,log,settings};
