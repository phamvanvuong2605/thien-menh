import {realmRank} from '../game/realms.js';
import {realmSheet} from './realms.js';
import {avatars,groveSkills,items} from '../game/content.js';
import {activeWeapon,character} from '../game/character.js';
import {appearance,canWear,identityProgress,milestones,outfitFits,outfitOf,outfits} from '../game/identity.js';
import {art,heroSrc,icon} from './art.js';
import {bar,button,esc} from './markup.js';
import {equipmentSlots,qualityLegend} from './equipment.js';
import {activeMartial} from '../game/martial.js';
import {cultivationPathPanel} from './cultivation-paths.js';
import {daoPanel} from './dao.js';

const journeys=new Intl.NumberFormat('vi-VN');
const tabs={overview:'Hồ sơ',looks:'Ngoại hình',gear:'Trang bị',milestones:'Dấu mốc',realm:'Cảnh giới',dao:'Công pháp',paths:'Vấn Đạo'};
const poses={idle:'Đứng',back:'Quay lưng',meditate:'Thiền'};
const attributeInfo={
  'Thể chất':'Mục tiêu Sức khỏe tăng sinh mệnh tối đa và phòng ngự.',
  'Trí tuệ':'Ghi nhận mục tiêu Học tập. Từ mức 2, có thể tự đọc Bia đá vô danh ở Thanh Trúc Lâm.',
  'Năng lực':'Mục tiêu Công việc hoặc Tùy chỉnh góp điểm công kích.',
  'Ý chí':'Mục tiêu Kỷ luật góp công kích. Chỉ số tốc độ hiển thị trong hồ sơ; lượt đánh dùng thứ tự cố định.',
  'Tâm cảnh':'Điểm từ mục tiêu Tinh thần và Quan hệ xã hội góp tu vi. Chỉ số này thuộc về nhân vật trong game.',
  'Tài phú':'Ghi nhận mục tiêu Tài chính. Đây là thuộc tính hành trình, tách khỏi linh thạch và chưa có hiệu ứng gameplay.'
};
const tracking=new Set(['Tài phú']);
export const profileSelection=profile=>({tab:'overview',avatar:profile.avatar,outfit:outfitOf(profile),pose:'idle',arena:'patrol'});

function attributes(state,c){
  const rows=[
    ['Sinh mệnh',(state.battle?.hp??c.currentHp)+' / '+c.hp,'Sinh mệnh hiện tại và tối đa. Cấp độ và Thể chất tăng mức tối đa.'],
    ['Linh lực',c.spirit+' / '+c.maxSpirit,'Kiếm từ mục tiêu và tĩnh tu. Dùng để vào trận và thi triển Kiếm Khí.'],
    ['Công kích',c.attack,'Tính từ cấp độ, Năng lực, Ý chí và vũ khí đang dùng.'],
    ['Phòng ngự',c.defense,'Tính từ cấp độ, Thể chất và trang bị phòng ngự.'],
    ['Tốc độ',c.speed,'Tính từ cấp độ và Ý chí. Tác động đến bước đi và thời gian thu kiếm ở Thanh Trúc Lâm.'],
    ...Object.entries(c.attributes).map(([label,value])=>[label,value,attributeInfo[label]])
  ];
  return '<section class="profile-sheet"><h3>Thuộc tính</h3><div class="profile-stats">'+rows.map(([label,value,help])=>
    '<details class="profile-stat"><summary title="'+esc(help)+'"><span>'+label+(tracking.has(label)?'<small>Ghi nhận</small>':'')+
    '</span><b>'+value+'</b><span class="stat-info" aria-label="Giải thích">?</span></summary><p>'+help+'</p></details>'
  ).join('')+'</div></section>';
}
function wardrobe(state,p){
  const dirty=p.avatar!==state.profile.avatar||p.outfit!==outfitOf(state.profile);
  const unlock=id=>id==='swordrobe'?'Lĩnh ngộ Kiếm đạo':'Tập trung '+outfits[id].focusMinutes+' phút';
  const confirm=dirty&&canWear(state,p.outfit,p.avatar);
  return '<section class="profile-sheet"><h3>Dáng lữ khách</h3><div class="wardrobe-faces">'+avatars.map(avatar=>
    button('<img src="'+heroSrc(avatar,'portrait',p.outfit)+'" width="66" height="76" alt=""><span>'+avatar+'</span>',
      'profile-avatar','data-id="'+avatar+'" aria-pressed="'+(avatar===p.avatar)+'" title="'+appearance[avatar].style+'"')).join('')+
    '</div><p class="detail">'+appearance[p.avatar].style+'</p><h3>Trang phục</h3><div class="wardrobe-outfits">'+
    Object.entries(outfits).filter(([id])=>outfitFits(id,p.avatar)).map(([id,outfit])=>button('<strong>'+outfit.name+'</strong><small>'+
      (canWear(state,id,p.avatar)?(id===outfitOf(state.profile)?'Đang mặc':'Đã mở khóa'):unlock(id))+
      '</small>','profile-outfit','data-id="'+id+'" aria-pressed="'+(p.outfit===id)+'"')).join('')+'</div>'+
    '<p>'+outfits[p.outfit].description+' Trang phục chỉ đổi diện mạo.</p>'+
    button('Áp dụng ngoại hình','profile-apply','class="primary" '+(confirm?'':'disabled'))+
    (!canWear(state,p.outfit,p.avatar)?'<p class="detail">Đang xem thử · '+unlock(p.outfit)+'</p>':'')+'</section>';
}
function achievements(state){
  const progress=identityProgress(state);
  return '<section class="profile-sheet"><h3>Dấu mốc hành trình</h3><ul class="profile-milestones">'+
    Object.entries(milestones).map(([key,detail])=>{
      const done=progress.achieved.includes(key);
      return '<li>'+icon(done?'check':'crest')+'<div><strong>'+detail.name+'</strong><p>'+detail.detail+'</p><small>'+
        (done?'Đã đạt':'Đang hướng tới')+'</small></div></li>';
    }).join('')+'</ul></section>';
}
export function characterPanel(state,p=profileSelection(state.profile)){
  const c=character(state),journey=identityProgress(state);
  const currentWeapon=activeWeapon(state);
  const pending=p.avatar!==state.profile.avatar||p.outfit!==outfitOf(state.profile);
  const skills=activeMartial(state).slots.filter(Boolean).map(id=>groveSkills[id].name);
  const view=p.tab==='looks'?wardrobe(state,p):p.tab==='gear'?
    '<section class="profile-sheet"><h3>Ô trang bị</h3><dl class="gear-summary"><div><dt>Công kích</dt><dd>'+c.attack+'</dd></div><div><dt>Phòng ngự</dt><dd>'+c.defense+'</dd></div><div><dt>Sinh mệnh</dt><dd>'+c.currentHp+' / '+c.hp+'</dd></div></dl>'+equipmentSlots(state)+
    '<p class="detail">Võ học đang gắn · '+skills.join(' · ')+'</p>'+qualityLegend()+'</section>':
    p.tab==='milestones'?achievements(state):p.tab==='realm'?realmSheet(state):p.tab==='dao'?daoPanel(state):p.tab==='paths'?cultivationPathPanel(state,p.path,p.arena):attributes(state,c);
  return '<section class="character-room" data-room-tab="'+p.tab+'" aria-label="Hồ sơ nhân vật">'+
    '<header class="character-header"><div>'+icon('portrait')+'<h2 id="character-title">Hồ sơ nhân vật</h2></div>'+
    button('Đóng','close-world','class="character-close" autofocus')+'</header>'+
    '<nav class="character-tabs" aria-label="Các mục hồ sơ">'+Object.entries(tabs).map(([id,label])=>
      button(label,'profile-tab','data-id="'+id+'" aria-pressed="'+(p.tab===id)+'"')).join('')+'</nav>'+
    '<div class="character-body"><section class="character-identity"><span class="eyebrow">'+journey.title+'</span><h3>'+esc(state.profile.name)+'</h3>'+
    '<p class="character-rank">'+realmRank(state)+' · Cấp '+c.level+'</p><dl><div><dt>Ngoại hình</dt><dd>'+state.profile.avatar+'</dd></div>'+
    '<div><dt>Trang phục đang mặc</dt><dd>'+outfits[outfitOf(state.profile)].name+'</dd></div></dl>'+
    '<p class="character-story">'+appearance[state.profile.avatar].story+'</p>'+
    (!state.battle&&c.currentHp<c.hp?button('Dưỡng thương tại làng','grove-rest'):'')+
    '<p class="character-weapon">'+(currentWeapon?art(currentWeapon,'character-weapon-art'):'')+
      '<span>Vũ khí đang trang bị<strong>'+ (currentWeapon?items[currentWeapon].name:'Tay không')+'</strong></span></p></section>'+
    '<figure class="character-stage" data-pose="'+p.pose+'" data-outfit="'+p.outfit+'"><div class="character-platform"></div>'+
    '<img class="character-figure" src="'+heroSrc(p.avatar,p.pose,p.outfit)+'" alt="'+p.avatar+' · '+outfits[p.outfit].name+' · '+poses[p.pose]+'">'+
    '<figcaption>'+(pending?'Xem trước · ':'')+p.avatar+' · '+outfits[p.outfit].name+'</figcaption>'+
    '<div class="character-poses" aria-label="Tư thế quan sát">'+Object.entries(poses).map(([id,label])=>
      button(label,'profile-pose','data-id="'+id+'" aria-pressed="'+(p.pose===id)+'"')).join('')+'</div></figure>'+
    '<div class="character-content" data-character-tab="'+p.tab+'">'+view+'</div></div>'+
    '<footer class="character-progress"><div><span>Kinh nghiệm <b>'+journeys.format(c.xp)+' EXP</b></span>'+bar(c.xpInLevel,75,'Kinh nghiệm cấp hiện tại')+
      '<small>'+(c.level===100?'Đã đạt cấp tối đa':c.xpInLevel+' / 75 tới cấp '+(c.level+1))+'</small></div>'+
    '<div><span>Tu luyện <b>'+journey.minutes+' phút</b></span>'+bar(Math.min(30,journey.minutes),30,'Mốc 30 phút tập trung')+
      '<small>'+(canWear(state,'cultivator')?'Đã mở Lam Ngọc Pháp Y':'Mốc đầu tiên · 30 phút tập trung')+'</small></div></footer></section>';
}
