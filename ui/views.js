import {explorationAtlas,explorationJournal} from './exploration-map.js';
import {explore} from './exploration.js';
import {realmRank} from '../game/realms.js';
import {martial} from './grove/martial.js';
import {grove,groveEntrance} from './grove/view.js';
import {bagContents} from './bag.js';
import {focus} from './cultivation.js';
import {tasks} from './journey.js';
export {taskForm} from './journey-forms.js';
import {outfitOf} from '../game/identity.js';
import {bar,button,esc} from './markup.js';
export {esc,focus,tasks};
export {characterPanel} from './profile.js';
import {phases,skies} from './world/climate.js';
import {avatars,enemies} from '../game/content.js';
import {character,inventory} from '../game/character.js';

import {art,beast,environment,heroArt,heroSrc,icon} from './art.js';
import {normalizePrefs} from './preferences.js';
import {lampGuide} from './tu-hanh.js';
import {composer,dayProgress,hudDay} from './dong-ngay.js';

const headings=(k,title,desc='')=>'<header class="section-title"><span class="eyebrow">'+k+'</span><h1>'+title+'</h1>'+(desc?'<p>'+desc+'</p>':'')+'</header>';
const dayText=day=>day?Number(day.slice(8))+'/'+Number(day.slice(5,7))+'/'+day.slice(0,4):'';
const whyNoBackup=trouble=>trouble.reason==='full'?'Bộ nhớ trình duyệt đã đầy':'Trình duyệt không cho ghi thêm';
const lastBackup=day=>day?'Bản gần nhất còn giữ là của ngày '+dayText(day)+'.':'Hiện không còn bản dự phòng nào trên trình duyệt này.';
export const backupAlert=(trouble,day)=>'<p><strong>Không giữ được bản dự phòng ngày '+dayText(trouble.day)+'.</strong> '+whyNoBackup(trouble)+'. '+lastBackup(day)+
  ' Việc bạn vừa ghi vẫn được lưu. Hãy xuất một bản ra tệp cho chắc.</p><div class="row-actions">'+button('Xuất bản sao','export','class="primary"')+button('Để sau','backup-seen')+'</div>';
// Chuyện của chính kho lưu. "closed", "full", "old": không dùng được kho, chỉ xem và xuất được. Các loại còn lại chỉ báo một lần.
const vaultNews={
  closed:()=>['Trình duyệt chưa mở được kho lưu.','Bạn xem và xuất được tiến trình, nhưng chưa ghi thêm được gì. Hãy đóng bớt cửa sổ Thiên Mệnh rồi thử lại.'],
  full:()=>['Máy đã hết chỗ nên chưa chuyển được bản lưu sang kho mới.','Tiến trình cũ còn nguyên, xem và xuất được, nhưng chưa ghi thêm được gì. Hãy dọn bớt ổ đĩa rồi thử lại.'],
  old:since=>['Trình duyệt chưa mở được kho lưu.','Đang hiện bản cũ'+(since?' ngày '+dayText(since):'')+'. Tiến trình mới hơn vẫn nằm trong kho và chưa ghi thêm được gì. Hãy đóng bớt cửa sổ Thiên Mệnh rồi thử lại.'],
  newer:()=>['Kho lưu đã được một bản trò chơi mới hơn sử dụng.','Trang này còn chạy bản cũ nên chỉ xem được, và tiến trình ở đây có thể không phải mới nhất. Hãy tải lại trang. Nếu vẫn thấy dòng này, hãy mở bản trò chơi mới hơn.'],
  lost:since=>['Kho lưu của trình duyệt đã bị xóa.','Đang dùng phần còn lại từ lúc chuyển kho'+(since?' ngày '+dayText(since):'')+'. Nếu bạn có tệp xuất mới hơn, hãy nhập tệp ấy.'],
  aside:()=>['Một cửa sổ chạy bản trò chơi cũ vừa ghi tiến trình riêng.','Phần ấy đã được cất trong Cài đặt. Hãy đóng cửa sổ cũ để không tách thành hai tiến trình.'],
  followed:()=>['Đã lấy tiến trình vừa ghi ở cửa sổ chạy bản trò chơi cũ.','Phần đang có ở đây trước đó được giữ trong Cài đặt. Hãy đóng cửa sổ cũ rồi chơi tiếp ở đây.'],
  crowded:()=>['Một cửa sổ chạy bản trò chơi cũ vừa ghi tiến trình riêng.','Các chỗ cất bản cũ đều đã đầy nên phần ấy chưa được đưa vào đây. Hãy xuất nó ra tệp từ cửa sổ cũ, rồi đóng cửa sổ ấy.']};
export function vaultAlert(kind,since,playing){
  if(!kind)return '';
  const [title,text]=vaultNews[kind](since),shut=['closed','full','old','newer'].includes(kind);
  return '<p><strong>'+title+'</strong> '+text+'</p><div class="row-actions">'+(shut?button(kind==='newer'?'Tải lại trang':'Thử lại','vault-retry','class="primary"'):kind==='lost'?button('Nhập bản sao từ tệp','import','class="primary"'):'')+
    (shut&&playing?button('Xuất bản sao','export'):'')+(shut?'':button('Đã rõ','vault-seen'))+'</div>';
}
function backupState(safety){
  if(!safety)return '';
  if(safety.trouble)return '<div class="backup-state bad"><p><strong>Bản dự phòng đang không được giữ.</strong> '+whyNoBackup(safety.trouble)+' từ ngày '+dayText(safety.trouble.day)+'. '+lastBackup(safety.day)+' Xuất một bản ra tệp, rồi thử giữ lại.</p>'+button('Thử giữ lại','backup-retry')+'</div>';
  return '<p class="backup-state">'+(safety.day?'Bản dự phòng gần nhất: ngày '+dayText(safety.day)+'.':'Chưa có bản dự phòng. Bản đầu tiên được giữ ở lần ghi kế tiếp.')+'</p>';
}
const copyNames={memory:'Bản đang mở trong tab này',morning:'Bản dự phòng',previous:'Bản trước khi nhập',older:'Bản cũ hơn',older2:'Bản cũ hơn',older3:'Bản cũ hơn'};
const stamp=at=>at?new Date(at).toLocaleString('vi-VN',{hour:'2-digit',minute:'2-digit',day:'numeric',month:'numeric',year:'numeric'}):'chưa rõ';
export const describeCopy=c=>(c.name?'“'+esc(c.name)+'” · ':'chưa có nhân vật · ')+c.tasks+' việc · ghi lần cuối '+stamp(c.at);
export const copyList=(list,drop=false)=>'<ul class="copy-list">'+list.map(c=>'<li><div><strong>'+copyNames[c.id]+(c.day?' ngày '+dayText(c.day):'')+'</strong><small>'+describeCopy(c)+'</small></div><div class="row-actions">'+
  button('Khôi phục bản này','recover','data-id="'+c.id+'"')+button('Tải về','copy-save','data-id="'+c.id+'"')+(drop?button('Bỏ bản này','copy-drop','data-id="'+c.id+'"'):'')+'</div></li>').join('')+'</ul>';
export const recovery=list=>'<section class="panel block recovery"><h1>Cần khôi phục tiến trình</h1><p>Bản đang dùng không đọc được. '+
  (list.length?'Trình duyệt này còn '+list.length+' bản đọc được, bản mới nhất đứng đầu. Chọn một bản để tiếp tục.':'Không tìm thấy bản dự phòng nào đọc được trên trình duyệt này. Hãy nhập tệp bạn đã xuất.')+
  ' Dữ liệu hỏng sẽ được cất riêng, không bị xóa.</p>'+copyList(list)+'<div class="row-actions">'+button('Nhập bản sao từ tệp','import')+button('Tải dữ liệu hiện tại','raw')+'</div></section>';
const portrait=profile=>'<img class="portrait" src="'+heroSrc(profile.avatar,'portrait',outfitOf(profile))+'" alt="" width="64" height="64">';
const options=(list,value)=>list.map(([key,label])=>'<option value="'+esc(key)+'" '+(String(value)===String(key)?'selected':'')+'>'+esc(label)+'</option>').join('');
const time=d=>new Date(d).toLocaleString('vi-VN',{dateStyle:'short',timeStyle:'short'});
const grantType={task:'Mục tiêu',milestone:'Cột mốc',battle:'Chiến đấu',grove:'Thanh Trúc Lâm','grove-haul':'Thu hoạch Thanh Trúc Lâm',
  'destiny-haul':'Hái Lá Ngưng Lộ',focus:'Tập trung',encounter:'Kỳ ngộ'};
const locations=['Cổng làng','Rặng trúc','Chân đền','Đỉnh đền'];
const navigation=[['home','Thôn Khởi Nguyên'],['tasks','Mục tiêu'],['bag','Túi đồ'],['map','Khám phá'],['focus','Tập trung'],['log','Nhật ký'],['settings','Cài đặt']];

function resources(c) {
  return '<span class="currency" data-reward="stone">'+art('stone','currency-icon','width="30" height="30"')+'<span>Linh thạch<b>'+c.stone+'</b></span></span><span class="currency" data-reward="spirit">'+art('spirit','currency-icon','width="30" height="30"')+'<span>Linh lực<b>'+c.spirit+'</b></span></span>';
}
function profile(s,c,hud=false) {
  const hp=s.battle?.hp??c.currentHp;
  return '<section class="profile panel">'+(hud?'<div class="hud-portrait-frame">'+portrait(s.profile)+'</div>':portrait(s.profile))+'<div><strong>'+esc(s.profile.name)+'</strong><small>'+realmRank(s)+' · Cấp '+c.level+'</small></div>'+
    (hud?'<div class="hp"><div class="xp-label"><b>Sinh mệnh</b><small>'+hp+' / '+c.hp+'</small></div>'+bar(hp,c.hp,'Sinh mệnh')+'</div>':'')+
    '<div class="xp" data-reward="xp"><div class="xp-label"><b>'+ (hud?'EXP':'Cấp '+c.level)+'</b><small>'+c.xpInLevel+' / 75 EXP</small></div>'+bar(c.xpInLevel,75,'Kinh nghiệm')+'</div></section>';
}
function menu(s,screen,hud=false) {
  const isUnlocked=key=>{
    if (key==='bag') return hud || inventory(s).length;
    return true;
  };
  const links=navigation.filter(([key])=>(!hud||key!=='home')&&(isUnlocked(key)||screen===key)).map(([key,label])=>
    button(icon(key)+'<span>'+(hud&&key==='map'?'Bản đồ':label)+'</span>','nav','title="'+label+'" data-target="'+key+'" '+(screen===key?'aria-current="page"':'')));
  links.unshift(button(icon('portrait')+'<span>Nhân vật</span>','character'));
  return '<nav class="'+(hud?'hud-dock':'panel')+'" aria-label="Điều hướng">'+links.join('')+'</nav>';
}
export function shell(s,screen) {
  if (!s.profile || screen==='home'||screen==='grove'||screen==='explore') return {resources:'',sidebar:''};
  const c=character(s);
  return {resources:resources(c),sidebar:profile(s,c)+menu(s,screen)};
}

const scene=(content,character='',mode='')=>'<section class="hero world '+mode+'" data-world>'+environment()+character+content+'</section>';
const tip=(symbol,label,action,extra='')=>button(icon(symbol)+'<span class="hud-tip" aria-hidden="true">'+label+'</span>',action,'aria-label="'+label+'" '+extra);
const worldTime='<span class="world-time" data-world-time></span>';

export function welcome(list=[]) {
  const found=list.length?'<section class="panel welcome recovery"><h2>Còn bản dự phòng trên trình duyệt này</h2><p>Không thấy bản đang dùng, nhưng vẫn còn bản đọc được. Khôi phục trước khi tạo nhân vật mới.</p>'+copyList(list)+'</section>':'';
  const setup='<section class="panel welcome"><h2>Thắp ngọn đèn đầu tiên</h2><div class="keeper">'+art('keeper','keeper-image','width="400" height="650"')+'<p><strong>Người giữ đèn</strong>“Mỗi việc ngươi hoàn thành ngoài đời sẽ thắp thêm ánh sáng cho thôn.”</p></div><form data-form="create"><label>Tên lữ khách<input name="name" maxlength="24" required placeholder="Nhập tên nhân vật" autocomplete="off"></label><fieldset><legend>Ngoại hình</legend><div class="avatar-options">'+avatars.map((a,i)=>'<label><input type="radio" name="avatar" value="'+a+'" '+(i===0?'checked':'')+'>'+heroArt(a,'traveler','avatar-preview')+'<span>'+a+'</span></label>').join('')+'</div></fieldset><button class="primary">Bắt đầu hành trình</button></form><button type="button" class="quiet" data-action="import">Khôi phục từ bản sao lưu</button></section>';
  return scene('<div class="welcome-layout"><div class="hero-copy">'+worldTime+'<h1>Thôn Khởi Nguyên</h1><p>Hắc Vụ đã phủ kín đường lên đền cổ. Một ngọn đèn vẫn sáng dưới chân núi Tây Lĩnh.</p></div>'+(found?'<div>'+found+setup+'</div>':setup)+'</div>','','world-welcome');
}
const labeledOptions=data=>Object.entries(data).map(([id,v])=>[id,v.label]);
function landscapeOptions(p) {
  return '<div class="setting-grid landscape-fields"><label>Thời gian trong làng<select data-pref="time">'+options([['local','Theo giờ địa phương'],...labeledOptions(phases)],p.time)+'</select></label>'+
    '<label>Thời tiết<select data-pref="weather">'+options(labeledOptions(skies),p.weather)+'</select></label>'+
    '<label>Hiệu ứng thời tiết<select data-pref="weatherFx">'+options([['full','Đầy đủ'],['light','Nhẹ'],['off','Tắt']],p.weatherFx)+'</select></label></div>';
}
export function home(s,prefs=normalizePrefs()) {
  const c=character(s),day=hudDay(s),p=dayProgress(s,day.plan);
  const tracked='<details class="hud-tracker panel" data-tracker open><summary class="hud-tracker-title"><span>'+icon('tasks')+' Hôm nay</span><span data-day-count>'+p.done+' / '+p.total+'</span></summary>'+
    '<div data-day-now>'+day.now+'</div>'+composer(s)+'<div data-day-list>'+day.list+'</div>'+lampGuide(s)+'</details>';
  const minimap='<div class="hud-map">'+button('<canvas width="144" height="144" data-world-minimap aria-hidden="true"></canvas>','nav','class="mini-map" data-target="map" aria-label="Mở bản đồ Thôn Khởi Nguyên" title="Mở bản đồ khu vực"')+
    '<h1>Thôn Khởi Nguyên</h1><span>Tây Lĩnh</span></div>';
  const controls='<div class="world-controls" aria-label="Điều khiển thế giới"><p class="world-help" id="world-help">WASD, phím mũi tên hoặc chạm để di chuyển · E để tương tác</p>'+
    '<div class="world-actions">'+button('Tương tác','world-interact','data-world-interact hidden')+
    tip('zoom-out','Thu nhỏ','world-zoom','data-i="-1" class="world-adjust"')+
    tip('zoom-in','Phóng to','world-zoom','data-i="1" class="world-adjust"')+
    tip('camera-close','Quan sát gần','world-close','class="world-adjust" aria-pressed="false"')+
    button(icon('scenic')+'<span data-scenic-text>Ngắm cảnh</span>','world-scenic','class="world-scenic" aria-pressed="false"')+'</div></div>';
  return '<section class="hero world world-home village-world" data-world><canvas class="village-canvas" tabindex="0" role="img" aria-label="Cảnh isometric Thôn Khởi Nguyên" aria-describedby="world-help"></canvas>'+
    '<div class="scene-art-alert" data-world-art-alert role="status" hidden><span>Một số ảnh cảnh làng chưa tải được.</span><button type="button" data-world-retry>Thử tải lại ảnh</button></div>'+
    '<div class="village-hud"><div class="hud-profile">'+profile(s,c,true)+'</div><div class="resources hud-resources">'+resources(c)+'<details class="landscape-picker"><summary class="world-time" title="Chỉnh thời gian và thời tiết" aria-label="Chỉnh thời gian và thời tiết trong làng"><span data-world-time></span></summary><div class="landscape-popover"><strong data-world-weather></strong>'+landscapeOptions(prefs)+'</div></details></div>'+
    minimap+tracked+controls+menu(s,'home',true)+'</div></section>';
}

export function bag(s,filters) {
  return headings('HÀNH TRANG','Túi đồ')+bagContents(s,filters);
}
export function map(s) {
  if (s.battle) {
    const b=s.battle;
    const e=enemies[b.i];
    return headings('GIAO CHIẾN',e.name)+ '<section class="panel arena"><div class="duel"><div class="duel-unit">'+heroArt(s.profile.avatar,outfitOf(s.profile),'duelist')+'<div class="vitals"><h2>'+esc(s.profile.name)+'</h2>'+bar(b.hp,character(s).hp,'Sinh mệnh nhân vật')+'<p>'+b.hp+' sinh mệnh</p></div></div><div class="duel-unit foe">'+beast(e,'duelist')+'<div class="vitals"><h2>'+e.name+'</h2>'+bar(b.enemyHp,e.hp,'Sinh mệnh đối thủ')+'<p>'+b.enemyHp+' / '+e.hp+' sinh mệnh</p></div></div><img class="slash" src="/assets/qi.svg" alt="" hidden></div>'+
      '<p aria-live="polite">'+esc(b.message)+'</p><div class="row-actions">'+button('Đánh thường','turn','class="primary" data-move="strike"')+button('Kiếm Khí · 2 linh lực','turn','data-move="skill" '+(character(s).spirit<2?'disabled':''))+button('Thủ thế','turn','data-move="guard"')+button('Rút lui','turn','data-move="retreat"')+'</div></section>';
  }
  const c=character(s);
  const atlas='<section class="atlas" aria-label="Bản đồ Thôn Khởi Nguyên"><svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path d="M18 76Q31 76 40 60T62 44 81 25"/></svg>'+locations.map((place,i)=>'<a class="map-pin" data-cleared="'+Boolean(s.grants['battle:'+i])+'" href="#encounter-'+i+'">'+icon(s.grants['battle:'+i]?'check':'pin')+'<span>'+place+'</span></a>').join('')+'</section>';
  return headings('TÂY LĨNH','Khám phá Thôn Khởi Nguyên','Tìm lối ra cổng làng hoặc theo đường lên đền cổ.')+groveEntrance(s)+explorationAtlas(s)+atlas+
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
export function log(s) {
  const grants=Object.values(s.grants).reverse();
  return headings('SỬ KÝ','Nhật ký')+explorationJournal(s)+
    '<section class="panel block"><h2>Hoạt động</h2><ul class="ledger">'+s.log.map(l=>'<li><span>'+esc(l.message)+'</span><time>'+esc(time(l.at))+'</time></li>').join('')+'</ul></section>'+
    '<section class="panel block"><h2>Phần thưởng hiện có</h2>'+(grants.length?'<ul class="ledger">'+grants.map(g=>'<li><span>'+grantType[g.type]+' · '+esc(g.day)+'</span><span>+'+g.xp+' EXP · +'+g.stone+' linh thạch · +'+g.spirit+' linh lực</span></li>').join('')+'</ul>':'<p>Chưa có phần thưởng.</p>')+'<p>Linh lực đã dùng trong chiến đấu · '+s.spent+'</p></section>';
}
export const versionBackups=[
  ['legacy-backup','Tải bản trước chuyển đổi v2'],
  ['grove-backup','Tải bản trước khi vào rừng'],
  ['plans-backup','Tải bản trước nâng cấp Sổ'],
  ['exploration-backup','Tải bản trước Thiên Địa Ký'],
  ['combat-backup','Tải bản trước chiến đấu 0.3.6'],
  ['destiny-backup','Tải bản trước cơ duyên 0.3.7'],
  ['equipment-backup','Tải bản trước trang bị 0.3.8'],
  ['dao-backup','Tải bản trước tu đạo 0.3.9'],
  ['paths-backup','Tải bản trước Vấn Đạo 0.4.0']
];
export function settings(s,p=normalizePrefs(),backups,safety) {
  const shown=backups===undefined?versionBackups:versionBackups.filter(([action])=>backups.includes(action));
  const archive=shown.length
    ?'<details class="backup-archive"><summary>Bản sao lưu các phiên bản cũ'+(backups===undefined?'':' ('+shown.length+')')+'</summary><div class="row-actions">'+shown.map(([action,label])=>button(label,action)).join('')+'</div></details>'
    :'<p class="detail backup-archive">Chưa có bản sao lưu phiên bản cũ nào trên trình duyệt này.</p>';
  const hoursCount=Object.values(s.grants).filter(g=>g.hour!==undefined).length;
  const hoursText=s.noHours
    ?'Giờ hoàn thành · Đang tạm dừng ghi. Đã ghi '+hoursCount+' lần.'
    :'Giờ hoàn thành · Trò chơi ghi lại giờ (không ghi phút) mỗi khi bạn xong một việc, chỉ lưu trên máy này, để sau này Thiên Cơ đọc được nhịp ngày của bạn. Đã ghi '+hoursCount+' lần.';
  const hoursBlock='<div class="backup-archive"><p class="detail">'+hoursText+'</p><div class="row-actions">'+
    button(s.noHours?'Ghi giờ trở lại':'Tạm dừng ghi giờ','hours-toggle')+
    (hoursCount>0?button('Xoá giờ đã ghi','hours-forget'):'')+'</div></div>';
  return headings('DỮ LIỆU CỤC BỘ','Cài đặt','Thiên Mệnh 0.4.1')+
    '<section class="panel block"><h2>Sao lưu tiến trình</h2><p>Tải tệp JSON để giữ một bản sao. Khi khôi phục, trò chơi giữ lại bản bạn đang dùng trước khi nhập, và thêm một bản cũ hơn khi còn chỗ.</p><div class="row-actions">'+button('Xuất bản sao','export','class="primary"')+button('Nhập bản sao','import')+button('Tải bản trước lần nhập','previous')+(safety&&!safety.day?'':button(safety?'Tải bản dự phòng '+dayText(safety.day):'Tải bản dự phòng','morning'))+'</div>'+backupState(safety)+(safety?.copies?.length?'<details class="backup-archive"><summary>Quay lại một bản cũ ('+safety.copies.length+')</summary>'+copyList(safety.copies,true)+'</details>':'')+(safety?.damaged?'<div class="backup-archive"><p class="detail">Còn giữ một bản lưu hỏng từ lần khôi phục trước.</p><div class="row-actions">'+button('Tải bản hỏng','damaged-save')+button('Bỏ bản hỏng','damaged-drop')+'</div></div>':'')+'<p class="detail">Mỗi ngày, trước lần ghi đầu tiên, trò chơi tự giữ một bản của hôm trước trên trình duyệt này. Bản ấy mất nếu bạn xóa dữ liệu trình duyệt, nên thỉnh thoảng hãy xuất một bản ra tệp.</p>'+
    archive+hoursBlock+'</section>'+
    '<section class="panel block"><h2>Âm thanh</h2><div class="setting-grid"><label>Âm lượng <input data-pref="volume" type="range" min="0" max="100" value="'+p.volume+'"></label><label>Nền âm thanh<select data-pref="ambience">'+options([['off','Tắt'],['forest','Gió, suối và rừng'],['music','Nhạc nền'],['both','Thiên nhiên và nhạc nền']],p.ambience)+'</select></label></div>'+button(s.muted?'Bật âm thanh':'Tắt âm thanh','sound','aria-pressed="'+!s.muted+'"')+'</section>'+
    '<section class="panel block"><h2>Thôn Khởi Nguyên</h2>'+landscapeOptions(p)+'</section>'+
    '<section class="panel block"><h2>Đồ họa</h2><div class="setting-grid"><label>Chuyển động<select data-pref="motion">'+options([['auto','Theo thiết bị'],['reduced','Giảm chuyển động']],p.motion)+'</select></label><label>Hiệu ứng đồ họa<select data-pref="detail">'+options([['auto','Tự động'],['light','Nhẹ'],['full','Đầy đủ']],p.detail)+'</select></label><label><input type="checkbox" data-pref="combatShake" '+(p.combatShake?'checked':'')+'> Rung camera chiến đấu</label></div></section>';
}
export const views={home,tasks,bag,map,grove,explore,martial,focus,log,settings};

export function renderView(screen,state,{prefs,journeyTab,focusUI,planning,bagFilters,pathTrial,backups,safety}){
  if(screen==='grove')return views.grove(state,pathTrial);
  if(screen==='tasks')return views.tasks(state,journeyTab,new Date(),planning);
  if(screen==='focus')return views.focus(state,prefs,focusUI);
  if(screen==='bag')return views.bag(state,bagFilters);
  if(screen==='settings')return views.settings(state,prefs,backups,safety);
  return views[screen](state,prefs);
}
