import {swordExercises} from '../../game/sword-lesson.js';
import {groveRoster,groveSetup} from './setup.js';
import {swordLightStyles} from './gr3-sword-light.js';
import {kiemTheStyles} from './gr3b-kiem-the.js';
import {kiemThucStyles} from './gr3c-kiem-thuc.js';
import {idleStyles} from './gr3d-idle.js';
import {characterStyles} from './gr3e-character.js';
import {canChallengeGrove} from '../../game/grove-ledger.js';
import {realmRank} from '../../game/realms.js';
import {autoModes} from '../../game/grove-auto.js';
import {defaultGroveAuto} from '../../game/martial.js';
import {skillDescriptions} from './martial.js';
import {activeWeapon,character} from '../../game/character.js';
import {cultivationTracks,groveEncounters,groveEnemies,groveSkills,groveStatuses} from '../../game/content.js';
import {outfitOf} from '../../game/identity.js';
import {heroSrc,icon} from '../art.js';
import {button,esc} from '../markup.js';

export function groveEntrance(s){
  const equipped=activeWeapon(s);
  const {currentHp,hp}=character(s);
  const ready=equipped&&currentHp>0;
  const challenge=kind=>button(groveEncounters[kind].name,'grove-challenge',
    'data-id="'+kind+'" '+(ready&&canChallengeGrove(s,kind)?'':'disabled'));
  return '<article class="grove-entrance panel"><div><span class="eyebrow">LỐI RA TỪ CỔNG LÀNG</span><h2>Thanh Trúc Lâm</h2>'+
    '<p>Qua lối mòn, theo suối và tìm dấu tích trong rừng. Lối dạo an toàn mở cả khi chưa có kiếm.</p>'+
    button('Dạo Thanh Trúc Lâm','nav','class="primary" data-target="explore"')+
    '<div class="grove-danger"><strong>Khu giao chiến</strong><p>Thanh Lang và Trúc Lâm Yêu tuần tra bãi đất riêng.'+
    (equipped?'':' Cần trang bị Mộc Kiếm để vào.')+'</p><p>Sinh mệnh '+currentHp+' / '+hp+'</p><div class="row-actions">'+
    button('Vào bãi giao chiến','grove-enter',ready?'':'disabled')+
    (currentHp<hp?button('Dưỡng thương tại làng','grove-rest'):'')+
    button('Võ học','nav','data-target="martial"')+button('Luyện tập','grove-practice','title="Dùng kiếm và 10 linh lực mượn. Lượt thắng có thể ghi dấu luyện võ."')+
    '</div><details class="grove-challenges"><summary>Thử thách ở bãi trúc</summary>'+
    '<p>Hạ Thanh Lang và Trúc Lâm Yêu để mở Tinh Anh. Hạ Tinh Anh để gặp Thanh Lang Vương.</p><div class="row-actions">'+
    challenge('elite')+challenge('king')+'</div></details>'+
    '<p><a href="/combat-sandbox.html">Mở bãi thử chiến đấu</a></p></div></div></article>';
}

const effectTag=id=>{
  const {label,icon:symbol}=groveStatuses[id];
  return '<span class="grove-condition" title="'+label+'" data-grove-effect="'+id+'" hidden>'+icon(symbol)+'<span data-grove-effect-name>'+label+'</span><small></small></span>';
};
export function grove(s,trial){
  const {stats:c,martial,practice,kind,remedies,graphics}=groveSetup(s,trial);
  const path=cultivationTracks[c.path],origin=s.groveBattle?.origin;
  const returnText=trial?'Về Vấn Đạo':practice?'Rời lượt tập':origin==='sluice'?'Về phiến đá':origin==='trail'?'Về lối dạo':'Về làng';
  const lesson=trial&&c.path==='sword'?'<details class="arena-help arena-sword-lesson"><summary aria-label="Bài luyện kiếm">'+
    '<b data-grove-lesson-count>0 / '+swordExercises.length+'</b></summary><ul>'+
    swordExercises.map(({id,text})=>'<li data-sword-exercise="'+id+'">'+text+'</li>').join('')+'</ul></details>':'';
  const roster=groveRoster(kind,graphics).map(key=>{
    const v=groveEnemies[key];
    return '<button type="button" data-grove-target="'+key+'" aria-pressed="false"><span>'+v.name+'</span>'+
      '<progress aria-label="Sinh mệnh '+v.name+'" value="'+v.hp+'" max="'+v.hp+'"></progress>'+
      '<span class="arena-enemy-meta"><span>'+v.grade+'</span><span data-grove-foe-health>'+v.hp+' / '+v.hp+' HP</span></span>'+
      '<small data-grove-tell></small><span class="arena-enemy-effects">'+effectTag('stun')+effectTag('slow')+'</span></button>';
  }).join('');
  const actions=(c.path==='sword'?martial.slots.slice(0,5):martial.slots).map((id,index)=>{
    const binding=index===3?'4 / Space':String(index+1);
    const key=index===3?'Space':binding;
    if(!id&&graphics?.benchmark)return '';
    if(!id)return '<div class="arena-slot arena-empty" aria-label="Ô '+binding+' chưa gắn võ học" title="Ô '+binding+' chưa gắn võ học">'+
      icon('martial-lock')+'<kbd>'+key+'</kbd></div>';
    const {name,icon:symbol,cost=0}=groveSkills[id];
    const hint=name+' · '+binding+' · '+cost+' linh lực. '+skillDescriptions[id];
    return '<button type="button" class="arena-slot" data-grove-skill="'+id+'" title="'+hint+'" aria-label="'+hint+'">'+
      '<span class="arena-skill-art">'+icon(symbol)+'</span><span class="arena-cool" aria-hidden="true"></span>'+
      '<kbd>'+key+'</kbd>'+(cost?'<small class="arena-cost" aria-hidden="true">'+cost+'</small>':'')+
      '<span data-grove-cooldown aria-hidden="true"></span></button>';
  }).join('');
  const compare=graphics?'<div class="arena-gr" aria-label="Đối chiếu phiên bản"><div role="group" aria-label="Phiên bản bãi thử">'+
    '<button type="button" data-grove-graphics="legacy" aria-pressed="'+(graphics.mode==='legacy')+'">0.4.1</button>'+
    '<button type="button" data-grove-graphics="gr" aria-pressed="'+(graphics.mode==='gr')+'">GR</button>'+
    (graphics.benchmark?'<button type="button" data-grove-graphics="quality" aria-pressed="'+(graphics.mode==='quality')+'">GR2</button>':
      graphics.motion?'<button type="button" data-grove-graphics="gr2" aria-pressed="'+(graphics.mode==='gr2')+'">GR2</button>':'')+'</div>'+
    (graphics.benchmark?'<div role="group" aria-label="Kiếm quang Hoành Trảm" data-grove-light-group'+(graphics.mode==='quality'?'':' hidden')+'>'+
      '<span class="arena-gr-label" aria-hidden="true">Kiếm quang</span>'+swordLightStyles.map(style=>
        '<button type="button" data-grove-light="'+style.id+'" title="'+style.title+'" aria-pressed="'+(graphics.light===style.id)+'">'+style.label+'</button>').join('')+'</div>':'')+
    (graphics.benchmark?'<div role="group" aria-label="Kết xuất nhân vật" data-grove-light-group'+(graphics.mode==='quality'?'':' hidden')+'>'+
      '<span class="arena-gr-label" aria-hidden="true">Nhân vật</span>'+characterStyles.map(style=>
        '<button type="button" data-grove-character="'+style.id+'" title="'+style.title+'" aria-pressed="'+(graphics.character===style.id)+'">'+style.label+'</button>').join('')+'</div>':'')+
    (graphics.benchmark?'<div role="group" aria-label="Thế đứng" data-grove-light-group'+(graphics.mode==='quality'?'':' hidden')+'>'+
      '<span class="arena-gr-label" aria-hidden="true">Đứng yên</span>'+idleStyles.map(style=>
        '<button type="button" data-grove-idle="'+style.id+'" title="'+style.title+'" aria-pressed="'+(graphics.idle===style.id)+'">'+style.label+'</button>').join('')+'</div>':'')+
    (graphics.benchmark?'<div role="group" aria-label="Kiếm thức" data-grove-light-group'+(graphics.mode==='quality'?'':' hidden')+'>'+
      '<span class="arena-gr-label" aria-hidden="true">Kiếm thức</span>'+kiemThucStyles.map(style=>
        '<button type="button" data-grove-move="'+style.id+'" title="'+style.title+'" aria-pressed="'+(graphics.move===style.id)+'">'+style.label+'</button>').join('')+'</div>':'')+
    (graphics.benchmark?'<div role="group" aria-label="Kiếm thế Hoành Trảm" data-grove-light-group'+(graphics.mode==='quality'?'':' hidden')+'>'+
      '<span class="arena-gr-label" aria-hidden="true">Kiếm thế</span>'+kiemTheStyles.map(style=>
        '<button type="button" data-grove-pose="'+style.id+'" title="'+style.title+'" aria-pressed="'+(graphics.pose===style.id)+'">'+style.label+'</button>').join('')+'</div>':'')+
    '<button type="button" data-grove-zoom aria-pressed="'+(graphics.zoom==='duel')+'">'+
    (graphics.zoom==='duel'?'Góc giao chiến':'Góc rộng')+'</button></div>':'';
  return '<section class="grove-world grove-combat" '+(c.path==='sword'?'data-sword ':'')+(graphics?'data-gr-trial ':'')+'data-art="loading" aria-labelledby="grove-heading"><div class="grove-stage">'+
    '<canvas data-grove-canvas aria-busy="true" tabindex="0" aria-label="Bãi giao chiến Thanh Trúc Lâm"></canvas>'+
    '<header class="arena-player"><h1 id="grove-heading">'+(trial?'Thử '+path.name:practice?'Luyện tập':kind==='patrol'?'Thanh Trúc Lâm':groveEnemies[kind].name)+'</h1>'+
    '<div class="grove-vitals"><img src="'+heroSrc(graphics?'Thanh Vân':s.profile.avatar,'portrait',graphics?'swordrobe':outfitOf(s.profile))+'" width="52" height="52" alt="">'+
    '<div><strong>'+esc(graphics?'Thanh Vân':s.profile.name)+'</strong><small class="grove-rank">'+(trial?'Lượt thử · Đồ mượn':practice?'Linh lực mượn':realmRank(s))+'</small>'+
    '<div class="arena-meter"><progress data-grove-hp value="'+c.currentHp+'" max="'+c.hp+'" aria-label="Sinh mệnh"></progress>'+
    '<span data-grove-health>'+c.currentHp+' / '+c.hp+'</span></div>'+
    '<div class="arena-meter"><progress data-grove-spirit-bar value="'+c.spirit+'" max="'+Math.max(1,c.maxSpirit)+'" aria-label="Linh lực"></progress>'+
    '<span data-grove-spirit>'+c.spirit+'</span></div><div data-grove-hero-effects>'+effectTag('ward')+(path?'<small data-grove-path data-track="'+c.path+'" class="arena-path">'+path.name+'</small>':'')+
    (c.path==='sword'?'<small data-grove-chain class="arena-chain" title="Đòn kiếm trúng và đòn phản công tích Kiếm Thế"><span data-grove-chain-count>Kiếm Thế · 0 / 3</span><span aria-hidden="true"><i></i><i></i><i></i></span></small>':'')+'</div></div></div></header>'+
    '<div class="grove-roster arena-foes" aria-label="Chọn mục tiêu" data-arena-kind="'+kind+'">'+roster+'</div>'+compare+
    '<div class="grove-utility arena-utility"><button type="button" data-grove-auto title="'+autoModes[(martial.auto??defaultGroveAuto).mode]+
    '" aria-pressed="false"><i></i>Tự chiến<span> Tắt</span></button><button type="button" data-grove-back>'+returnText+'</button>'+
    '<details class="arena-help"><summary aria-label="Cách điều khiển">?</summary><p>WASD hoặc chạm đất để đi, Shift để chạy. Chạm đối thủ hoặc nhấn Q để đổi mục tiêu. '+
    'Bấm số để ra chiêu, Space để né. Rời dấu báo đòn rồi đánh khi đối thủ hở thế.'+(trial?'<br><br>'+path.tactic:'')+'</p></details>'+lesson+'</div>'+
    '<div class="grove-touch arena-touch" aria-label="Điều khiển di chuyển">'+
    [['up','lên','↑'],['left','trái','←'],['down','xuống','↓'],['right','phải','→']].map(([id,label,mark])=>
      '<button type="button" data-grove-dir="'+id+'" aria-label="Di chuyển '+label+'">'+mark+'</button>').join('')+'</div>'+
    '<div class="arena-dock"><p class="grove-status" data-grove-status role="status">'+(trial?path.identity:'')+'</p>'+
    (remedies>0?'<button type="button" data-grove-remedy '+(c.currentHp===c.hp?'disabled':'')+
      '>Thuốc dưỡng thương ×'+remedies+'</button>':'')+
    '<div class="grove-skills arena-skills" aria-label="Thanh võ học">'+actions+'</div></div>'+
    '<div class="arena-loading" data-grove-loading><section class="panel" aria-label="Chuẩn bị bãi trúc">'+
    '<h2>Chuẩn bị bãi trúc</h2><p data-grove-load-status role="status">Đang tải cảnh quan và hoạt ảnh…</p>'+
    '<progress data-grove-load-progress aria-label="Tài sản chiến đấu đã tải"></progress><div class="row-actions">'+
    '<button type="button" data-grove-retry hidden>Thử tải lại</button>'+
    '<button type="button" data-grove-back>'+returnText+'</button></div></section></div>'+
    '<div class="grove-result panel" data-grove-result hidden><h2 data-grove-outcome></h2><p data-grove-result-body></p>'+
    (graphics?'<div class="row-actions"><button type="button" class="primary" data-grove-repeat>Đấu lại</button>':'')+
    '<button type="button" '+(graphics?'':'class="primary" ')+'data-grove-back>'+returnText+'</button>'+(graphics?'</div>':'')+'</div>'+
    '</div></section>';
}
