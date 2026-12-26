import {inheritanceOf} from '../game/inheritance.js';
import {encounterClues,encounters,explorationPlaces,encounterResidents,relationshipMoments} from '../game/content.js';
import {availableOffer,chronicleOf,encounterStatus,eventNode,knownClues,pendingWith} from '../game/exploration.js';
import {relationshipRank} from '../game/relationships.js';
import {groveSize} from '../game/grove-map.js';
import {trailEntry} from '../game/trail-layout.js';
import {icon} from './art.js';
import {button} from './markup.js';

const coord=(n,max)=>100*n/max+'%';
const position=({x,y})=>'left:'+coord(x,groveSize.width)+';top:'+coord(y,groveSize.height);
const hasPlace=(places,id)=>Object.hasOwn(places,id);
export function groveAtlas(state,player){
  const {places}=chronicleOf(state);
  const clues=knownClues(state);
  const marker=(name,className,point)=>'<span class="atlas-sign '+className+'" style="'+position(point)+'" title="'+name+'" aria-label="'+name+'"></span>';
  const markers=Object.entries(explorationPlaces).flatMap(([id,place])=>{
    if(hasPlace(places,id))return marker(place.name,'found',place);
    if(place.rumor&&clues.has(place.rumor))return marker(encounterClues[place.rumor].title,'rumor',{x:place.x+36,y:place.y-22});
    return [];
  }).join('');
  return '<span class="grove-atlas" role="img" aria-label="Sơ đồ lối dạo Thanh Trúc Lâm">'+
    '<i class="atlas-veil" aria-hidden="true"></i>'+marker('Cổng làng','gate',trailEntry)+markers+
    (player?'<span class="atlas-sign player" data-explore-position style="'+position(player)+'" title="Vị trí của bạn"></span>':'')+'</span>';
}
export function locateTraveler(map,player){
  map.style.left=coord(player.x,groveSize.width);
  map.style.top=coord(player.y,groveSize.height);
}
export function explorationAtlas(state,player){
  const {places}=chronicleOf(state);
  const clues=knownClues(state);
  const rows=Object.entries(explorationPlaces).flatMap(([id,place])=>{
    if(hasPlace(places,id))return '<li><i class="key-sign found"></i><span><b>'+place.name+'</b><br>'+place.detail+'</span></li>';
    if(place.rumor&&clues.has(place.rumor))return '<li><i class="key-sign rumor"></i><span><b>Manh mối</b><br>'+place.hint+'</span></li>';
    return [];
  }).join('');
  return '<section class="panel block trail-atlas"><header><span class="eyebrow">BẢN ĐỒ LỐI DẠO</span><h2>Thanh Trúc Lâm</h2></header>'+
    '<div class="trail-columns">'+groveAtlas(state,player)+'<div><ul class="map-key">'+
    '<li><i class="key-sign gate"></i><span>Cổng làng</span></li>'+rows+
    (Object.keys(places).length<Object.keys(explorationPlaces).length?'<li><i class="key-sign veil"></i><span>Vùng chưa biết</span></li>':'')+
    '</ul>'+(!rows?'<p>Theo tiếng nước qua lối đá phía tây.</p>':'')+
    button('Mở Thiên Địa Ký','nav','data-target="log"')+'</div></div></section>';
}

const time=at=>new Date(at).toLocaleDateString('vi-VN',{dateStyle:'medium'});
const labels={missed:'Đã bỏ lỡ',renewable:'Có thể quay lại',resolved:'Đã khép lại',pending:'Đang dang dở',
  waiting:'Chờ đủ điều kiện',discovered:'Đã phát hiện'};
export function destinyJournalSummary(state){
  const ids=Object.keys(chronicleOf(state).events).filter(id=>encounters[id].release);
  if(!ids.length)return '';
  return '<section class="panel block"><h2>Cơ duyên đã gặp</h2><ul class="ledger">'+ids.toReversed().map(id=>
    '<li><span>'+encounters[id].name+'</span><small>'+labels[encounterStatus(state,id)]+'</small></li>').join('')+
    '</ul>'+button('Xem lựa chọn và nhân duyên','nav','data-target="log"')+'</section>';
}
export function explorationJournal(state){
  const {places,events,npcs}=chronicleOf(state);
  const ordered=record=>Object.entries(record).reverse();
  const prose=(title,text)=>'<h3>'+title+'</h3><p>'+text+'</p>';
  const list=(title,rows)=>rows?'<section><h3>'+title+'</h3><ul>'+rows+'</ul></section>':'';
  const visited=ordered(places).map(([id,at])=>{
    const place=explorationPlaces[id];
    return '<li><b>'+place.name+'</b> <time datetime="'+at+'">'+time(at)+'</time><p>'+place.detail+'</p></li>';
  }).join('');
  const renderEvents=rows=>rows.map(([id,{trail}])=>{
    const event=encounters[id],node=eventNode(state,id),waiting=node.choices;
    const status=event.release?labels[encounterStatus(state,id)]:(waiting?'Đang dang dở':'Đã khép lại');
    const summary=node.harvest?'Có thể trở lại vạt cây vào ngày khác.':node.missed?'Khoảnh khắc đã qua.':
      waiting?(node.lead??node.away??'Cuộc gặp còn dang dở. Có thể quay lại địa điểm.'):'Đã ghi lại kết quả.';
    const choices=trail.map(step=>{
      const choice=event.nodes[step.node].choices[step.choice];
      return '<li><b>'+choice.label+'</b><p>'+choice.world+'</p></li>';
    }).join('');
    return '<li><b>'+event.name+'</b><small class="chronicle-status">'+status+'</small><p>'+summary+'</p>'+
      (choices?'<ol class="chronicle-choices">'+choices+'</ol>':'')+'</li>';
  }).join('');
  const rows=ordered(events);
  const canReturn=id=>{const node=eventNode(state,id);return node.choices||node.harvest;};
  const ongoing=renderEvents(rows.filter(([id])=>canReturn(id)));
  const completed=renderEvents(rows.filter(([id])=>!canReturn(id)));
  const discoveredClues=knownClues(state);
  const av=availableOffer(state,'inheritance');
  const canPrepare=!events.inheritance&&places.stream&&['water-oath','lost-keeper'].some(id=>discoveredClues.has(id));
  const invitation=av||canPrepare?'<li><b>Dấu vết người giữ nước</b><p>'+
    (av?'Đưa ghi chép ở bia và chuyện bên suối cho Trưởng làng An.':'Nếu từng nghe Tạ Vân chỉ đường, hãy mang bản sao bia đối chiếu với An. Con đường truyền thừa cũ còn có thể mở sau khi tu luyện hoặc hoàn thành một mục tiêu.')+
    '</p></li>':'';
  const gifts=inheritanceOf(state).map(gift=>'<li><b>'+gift.name+'</b><p>'+gift.effect+'</p></li>').join('');
  const traced={
    'water-path':'Theo dấu của Tạ Vân lên triền có bia. Hỏi Trưởng làng An nếu văn tự khó đọc.',
    'safe-crossing':'Qua cầu đá, tìm dấu vết cũ quanh dòng nước rồi đối chiếu với bia.',
    'water-oath':'Gặp Trưởng làng An sau khi đã ghé bờ suối. Ông còn giữ sổ chia lượt.',
    'lost-keeper':'Đưa lời kể và những gì đã thấy bên suối cho Trưởng làng An.',
    'water-measure':'Từ cầu đá, nhìn về bờ phía ngã rẽ. Chú ý phiến đá thấp bên lối đi.'
  };
  const resolvedWater=!!eventNode(state,'inheritance').inheritance;
  const notes=[...discoveredClues].map(id=>{
    const clue=encounterClues[id],lead=traced[id];
    if(!lead)return '<li><b>'+clue.title+'</b><p>'+clue.text+'</p></li>';
    return '<li><details class="clue-note"><summary>'+clue.title+'</summary><p>'+clue.text+
      '</p><p>'+ (resolvedWater?'Đã đối chiếu trong chuỗi Người giữ nước.':lead)+'</p></details></li>';
  }).join('');
  const people=ordered(npcs).map(([id,record])=>{
    const person=encounterResidents[id];
    const moments=ordered(record.moments).map(([key,at])=>
      '<li><time datetime="'+at+'">'+time(at)+'</time> · '+relationshipMoments[key].label+'</li>').join('');
    return '<li class="chronicle-person"><img src="/assets/cinematic/'+person.portrait+'-portrait.webp" width="56" height="68" alt="" loading="lazy">'+
      '<div><b>'+person.name+'</b><small class="chronicle-status">'+relationshipRank(record)+'</small><p>'+person.role+
      '<br>Gặp lần đầu <time datetime="'+record.first+'">'+time(record.first)+'</time></p>'+
      (pendingWith(state,id).length?'<small class="chronicle-status">Có chuyện để trao đổi</small>':'')+
      (moments?'<ul>'+moments+'</ul>':'')+'</div></li>';
  }).join('');
  return '<section class="panel block chronicle" aria-labelledby="chronicle-heading"><h2 id="chronicle-heading">Thiên Địa Ký</h2>'+
    (visited||people?'<div class="chronicle-pages">'+list('Đang theo dấu',invitation+ongoing)+list('Truyền thừa đã nhận',gifts)+
      list('Manh mối và hướng điều tra',notes)+list('Kỳ ngộ đã khép lại',completed)+list('Dấu chân',visited)+list('Nhân duyên',people)+'</div>':
      prose('Trang đầu','Ghé cổng làng và chọn Dạo Thanh Trúc Lâm để ghi lại những dấu chân đầu tiên.'))+'</section>';
}
