import {character} from '../game/character.js';
import {activePath,learnedPath,pathProof} from '../game/cultivation-paths.js';
import {daoMethods} from '../game/dao-content.js';
import {activeMethod} from '../game/dao-state.js';
import {cultivationTracks,groveEncounters,groveSkills} from '../game/content.js';
import {activeMartial} from '../game/martial.js';
import {realmRank} from '../game/realms.js';
import {icon} from './art.js';
import {button} from './markup.js';
import {graphicsTrialEnabled,graphicsTrialVersion} from './grove/setup.js';

export function pathLessonPrompt(state,id){
  if(!pathProof(state,id)||learnedPath(state,id))return '';
  const path=cultivationTracks[id];
  return button('Lắng nghe · '+path.name,'path-lesson','data-id="'+id+'" data-target="'+path.site+'"');
}
export function pathLesson(id){
  const path=cultivationTracks[id];
  return '<article class="realm-dialog path-lesson" data-path-lesson="'+id+'">'+
    '<span class="eyebrow">'+path.teacher+'</span><h2>'+icon(path.icon)+path.name+'</h2><p>'+path.lesson+'</p>'+
    '<p class="detail">'+path.tactic+'</p><div class="row-actions">'+
    (id==='sword'?button('Thử kiếm trước khi lĩnh ngộ','path-lesson-trial','data-id="sword"'):'')+
    button('Lĩnh ngộ '+path.name,'pathLearn','class="primary" data-id="'+id+'" data-target="'+path.site+'"')+
    button('Để lần sau','close')+'</div></article>';
}
export function cultivationPathPanel(state,preview,arena='patrol'){
  const active=activePath(state),id=Object.hasOwn(cultivationTracks,preview)?preview:active||'sword';
  const current=cultivationTracks[active],path=cultivationTracks[id],learned=learnedPath(state,id);
  const c=character(state),busy=Boolean(state.battle||state.groveBattle);
  const choice=Object.entries(cultivationTracks).map(([key,track])=>button(icon(track.icon)+'<strong>'+track.name+'</strong>'+
    '<small>'+(key===active?'Chủ tu':learnedPath(state,key)?'Đã lĩnh ngộ':'Chưa lĩnh ngộ')+'</small>','path-preview',
    'data-id="'+key+'" aria-pressed="'+(id===key)+'"')).join('');
  const comparison=[['Sinh mệnh',c.hp],['Công kích',c.attack],['Phòng ngự',c.defense],['Tốc độ',c.speed],['Linh lực tối đa',c.maxSpirit]]
    .map(([name,value])=>'<div><dt>'+name+'</dt><dd>'+value+' → '+value+'</dd></div>').join('');
  const options=Object.entries(groveEncounters).map(([key,encounter])=>'<option value="'+key+'"'+
    (key===arena?' selected':'')+'>'+encounter.name+'</option>').join('');
  const assigned=activeMartial(state).slots.filter(id=>path.skills.includes(id));
  const compatible=path.skills.map(key=>groveSkills[key].name).join(' · ');
  const change=learned?button(active===id?'Trở về lối tu tự do':'Chủ tu '+path.name,'pathSet',
    'class="primary" data-id="'+(active===id?'':id)+'"'+(busy?' disabled':'')):
    '<p class="detail"><b>Cơ duyên · '+path.teacher+'</b><br>'+(pathProof(state,id)?'Đã đủ điều kiện. Trở lại địa điểm để lĩnh ngộ.':path.requirement)+'</p>';
  return '<section class="profile-sheet paths-sheet"><h3>Vấn Đạo</h3>'+
    '<p class="detail">'+realmRank(state)+' · '+(current?current.name:'Lối tu tự do')+'<br>Công pháp · '+(daoMethods[activeMethod(state)]?.name??'Chưa vận chuyển')+'</p>'+
    '<div class="path-picker" aria-label="Xem trước đường tu">'+choice+'</div><article class="path-detail" data-path="'+id+'">'+
    '<h4>'+icon(path.icon)+path.cue+'</h4><p>'+path.identity+'</p><p>'+path.tactic+'</p>'+
    '<p class="detail">'+path.tradeoff+'</p><p class="detail">'+path.equipment+'</p>'+
    (id==='sword'?button('Xem Thanh Phong Kiếm Bào','sword-robe-preview'):'')+
    '<div class="path-loadout"><b>Võ học phối hợp</b><p>'+compatible+'</p>'+
    '<small>'+(assigned.length?'Đang gắn '+assigned.map(id=>groveSkills[id].name).join(' · '):'Chưa gắn võ học phối hợp.')+'</small></div>'+
    '<details class="path-comparison"><summary>So sánh với chủ tu hiện tại</summary><dl>'+comparison+'</dl>'+
    '<p>'+(id===active?'Đang vận dụng '+path.cue+'.':(current?'Ngừng '+current.cue+'. ':'')+'Kích hoạt '+path.cue+'.')+'</p></details>'+
    change+'<div class="path-trial-actions"><label>Đối thủ thử đạo<select data-path-arena'+(busy?' disabled':'')+'>'+options+'</select></label>'+button('Thử '+path.name,'path-trial','data-id="'+id+'"'+(busy?' disabled':''))+'</div>'+
    (id==='sword'&&graphicsTrialEnabled()?button(graphicsTrialVersion()==='3'?'Thử Hoành Trảm GR2':graphicsTrialVersion()==='2'?'So sánh Kiếm đạo GR2':'So sánh đồ họa GR','path-trial-gr',busy?'disabled':''):'')+
    '<p class="detail">'+(busy?'Hãy kết thúc trận đang lưu để đổi hoặc thử đạo.':'Thử với trang bị và linh lực mượn. Lượt thử chỉ dùng để thực hành.')+'</p></article></section>';
}
