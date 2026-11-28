import {canChallengeGrove,groveKind} from '../../game/grove-ledger.js';
import {realmRank} from '../../game/realms.js';
import {autoModes} from '../../game/grove-auto.js';
import {defaultGroveAuto,martialOf} from '../../game/martial.js';
import {skillDescriptions} from './martial.js';
import {character,inventory} from '../../game/character.js';
import {groveEncounters,groveEnemies,groveSkills,groveStatuses} from '../../game/content.js';
import {outfitOf} from '../../game/identity.js';
import {heroSrc,icon} from '../art.js';
import {button,esc} from '../markup.js';

export function groveEntrance(s){
  const equipped=inventory(s).includes(s.equipped.weapon);
  const challenge=kind=>button(groveEncounters[kind].name,'grove-challenge',
    'data-id="'+kind+'" '+(equipped&&canChallengeGrove(s,kind)?'':'disabled'));
  return '<article class="grove-entrance panel"><div><span class="eyebrow">LỐI RA TỪ CỔNG LÀNG</span><h2>Thanh Trúc Lâm</h2>'+
    '<p>Qua lối mòn, theo suối và tìm dấu tích trong rừng. Lối dạo an toàn mở cả khi chưa có kiếm.</p>'+
    button('Dạo Thanh Trúc Lâm','nav','class="primary" data-target="explore"')+
    '<div class="grove-danger"><strong>Khu giao chiến</strong><p>Thanh Lang và Trúc Lâm Yêu tuần tra bãi đất riêng.'+
    (equipped?'':' Cần trang bị Mộc Kiếm để vào.')+'</p><div class="row-actions">'+
    button('Vào bãi giao chiến','grove-enter',equipped?'':'disabled')+button('Võ học','nav','data-target="martial"')+
    '</div><details class="grove-challenges"><summary>Thử thách ở bãi trúc</summary>'+
    '<p>Hạ Thanh Lang và Trúc Lâm Yêu để mở Tinh Anh. Hạ Tinh Anh để gặp Thanh Lang Vương.</p><div class="row-actions">'+
    challenge('elite')+challenge('king')+'</div></details></div></div></article>';
}

const effectTag=id=>{
  const {label,icon:symbol}=groveStatuses[id];
  return '<span class="grove-condition" title="'+label+'" data-grove-effect="'+id+'" hidden>'+icon(symbol)+'<span>'+label+'</span><small></small></span>';
};
export function grove(s){
  const c=character(s),martial=martialOf(s);
  const kind=groveKind(s);
  const returnText=s.groveBattle?.origin==='sluice'?'Về phiến đá':'Về làng';
  const roster=groveEncounters[kind].foes.map(key=>{
    const v=groveEnemies[key];
    return '<button type="button" data-grove-target="'+key+'" aria-pressed="false"><span>'+v.name+'</span><progress aria-label="Sinh mệnh '+v.name+'" value="'+v.hp+'" max="'+v.hp+'"></progress>'+effectTag('stun')+effectTag('slow')+'<small data-grove-tell></small></button>';
  }).join('');
  const actions=martial.slots.map((id,index)=>{
    const binding=index===3?'4 / Space':index+1;
    if(!id)return '<div class="grove-empty-slot" aria-hidden="true"><kbd>'+binding+'</kbd></div>';
    const {name,icon:symbol,cost=0}=groveSkills[id];
    const desc=skillDescriptions[id];
    return '<button type="button" data-grove-skill="'+id+'" title="'+desc+'" aria-label="'+name+' · '+desc+' · '+binding+'">'+
      icon(symbol)+'<span><b>'+name+'</b><small><kbd>'+binding+'</kbd>'+(cost?'<span>'+cost+' LL</span>':'')+
      '<span data-grove-cooldown></span></small></span></button>';
  }).join('');
  return '<section class="grove-world" aria-labelledby="grove-heading"><div class="grove-stage">'+
    '<canvas data-grove-canvas aria-label="Bãi đất chiến đấu giữa rừng trúc, cạnh một dòng suối"></canvas>'+
    '<header class="grove-title"><span class="eyebrow">THANH TRÚC LÂM · KHU NGUY HIỂM</span><h1 id="grove-heading">'+(kind==='patrol'?'Thanh Trúc Lâm':groveEnemies[kind].name)+'</h1></header>'+
    '<div class="grove-top"><div class="grove-vitals"><img src="'+heroSrc(s.profile.avatar,'portrait',outfitOf(s.profile))+'" width="52" height="52" alt="">'+
    '<div><strong>'+esc(s.profile.name)+'</strong><div class="grove-hp"><progress data-grove-hp value="'+c.hp+'" max="'+c.hp+'" aria-label="Sinh mệnh"></progress><span data-grove-health>'+c.hp+' / '+c.hp+'</span></div>'+
    '<small>Linh lực <b data-grove-spirit>'+c.spirit+'</b><span> · Cấp '+c.level+'</span></small><small class="grove-rank">'+realmRank(s)+'</small><div data-grove-hero-effects>'+effectTag('ward')+'</div></div></div>'+
    '<div class="grove-roster" aria-label="Chọn mục tiêu">'+roster+'</div></div>'+
    '<div class="grove-utility"><button type="button" data-grove-auto title="'+autoModes[(martial.auto??defaultGroveAuto).mode]+'" aria-pressed="false" >Tự chiến<span> Tắt</span></button><button type="button" data-grove-back>'+returnText+'</button></div>'+
    '<div class="grove-touch" aria-label="Điều khiển di chuyển">'+
    [['up','lên','↑'],['left','trái','←'],['down','xuống','↓'],['right','phải','→']].map(([id,label,mark])=>
      '<button type="button" data-grove-dir="'+id+'" aria-label="Di chuyển '+label+'">'+mark+'</button>').join('')+'</div>'+
    '<div class="grove-result panel" data-grove-result hidden><h2 data-grove-outcome></h2><p data-grove-result-body></p><button type="button" class="primary" data-grove-back>'+returnText+'</button></div>'+
    '</div><div class="grove-controls"><div class="grove-skills" aria-label="Kỹ năng chiến đấu">'+actions+'</div>'+
    '<p class="grove-hint">WASD hoặc phím mũi tên để di chuyển. Bấm liên tiếp Kiếm kích để nối ba đòn. Chọn đối thủ hoặc chọn điểm đất để nhắm pháp thuật. Rời vùng đỏ hoặc dùng Thanh Vân Bộ để né. Di chuyển hoặc ra chiêu để giành lại điều khiển từ tự chiến.</p>'+
    '<p class="grove-status" data-grove-status role="status"></p></div></section>';
}
