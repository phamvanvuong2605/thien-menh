import {groveAtlas} from './exploration-map.js';
import {groveStart} from '../game/grove-map.js';
import {encounterClues,encounterResidents,encounters,explorationPlaces} from '../game/content.js';
import {canDiscover,chronicleOf,eventNode,eventRecord,meetsCondition} from '../game/exploration.js';
import {icon} from './art.js';
import {button,esc} from './markup.js';

const touch=[['up','lên','↑'],['left','trái','←'],['down','xuống','↓'],['right','phải','→']];
export const explore=state=>'<section class="grove-world exploration-world" aria-labelledby="explore-heading"><div class="grove-stage">'+
  '<canvas data-explore-canvas aria-label="Lối dạo Thanh Trúc Lâm"></canvas>'+
  '<header class="grove-title"><span class="eyebrow">TÂY LĨNH · LỐI DẠO</span><h1 id="explore-heading">Thanh Trúc Lâm</h1></header>'+
  '<aside class="walk-atlas" data-walk-atlas>'+groveAtlas(state,groveStart)+'</aside>'+
  '<div class="grove-utility">'+button(icon('log')+'<span>Nhật ký</span>','nav','data-target="log"')+
  button('Về làng','nav','data-target="home"')+'</div>'+
  '<div class="grove-touch" aria-label="Điều khiển di chuyển">'+touch.map(([id,label,mark])=>
    '<button type="button" data-explore-dir="'+id+'" aria-label="Di chuyển '+label+'">'+mark+'</button>').join('')+'</div>'+
  '</div><div class="grove-controls exploration-controls"><p data-explore-direction role="status">Theo lối đất đến bờ suối phía tây.</p>'+
  '<button type="button" class="primary" data-explore-interact hidden>'+icon('pin')+'<span></span><kbd>E</kbd></button>'+
  '<p class="grove-hint">Bấm xuống đất, dùng WASD hoặc phím mũi tên để đi. Nhấn E hoặc chạm nút tương tác khi đến gần.</p></div></section>';

export function encounterDialog(state,id,site='forest',{found=false,resolved=false}={}){
  const event=encounters[id],node=eventNode(state,id);
  const speaker=encounterResidents[node.speaker], choices=Object.entries(node.choices??{});
  const current=eventRecord(state,id);
  const portrait=speaker?'<img class="encounter-portrait" src="/assets/cinematic/'+speaker.portrait+'-portrait.webp" width="134" height="160" alt="">':node.art?'<img class="encounter-portrait object" src="/assets/cinematic/'+node.art+'.webp" width="134" height="160" alt="">':'';
  const options=(node.at??'forest')===site?choices.map(([key,choice])=>{
    const allowed=meetsCondition(state,choice.when);
    return button(esc(choice.label),'encounter-choice','data-id="'+id+'" data-node="'+current.node+'" data-move="'+key+'" data-target="'+site+'"'+
      (allowed?'': ' disabled')+(choice.hint?' title="'+esc(choice.hint)+'"':''))+
      (choice.hint&&!allowed?'<small>'+esc(choice.hint)+'</small>':'');
  }).join(''):'';
  const step=current.trail.at(-1);
  const outcome=step?event.nodes[step.node].choices[step.choice]:null;
  const clues=outcome?.clues??[];
  const receipt=resolved&&outcome?.reward?.spirit?'<p class="encounter-receipt">'+icon('spirit')+'<b>+'+outcome.reward.spirit+' linh lực</b></p>':'';
  return '<article class="encounter-dialog" data-scene-event="'+id+'" data-scene-site="'+site+'" data-scene-node="'+current.node+
    '" aria-labelledby="encounter-heading">'+portrait+'<div><span class="eyebrow">'+event.kind+'</span>'+
    (found?'<p class="encounter-recorded">'+icon('pin')+'<span>Đã ghi vào Thiên Địa Ký</span></p>':'')+
    '<h2 id="encounter-heading" tabindex="-1">'+event.name+'</h2>'+(speaker?'<p class="speaker">'+speaker.name+' <span>· '+speaker.role+'</span></p>':'')+
    '<p>'+esc((node.at??'forest')===site||!node.away?node.text:node.away)+'</p>'+receipt+
    (clues.length?'<aside class="encounter-discovery">'+icon('pin')+'<div>'+clues.map(clue=>'<p><b>'+encounterClues[clue].title+'</b><br>'+encounterClues[clue].text+'</p>').join('')+'</div></aside>':'')+
    '<div class="encounter-choices">'+options+button(options?'Rời đi, có thể quay lại':'Tiếp tục','close')+'</div></div></article>';
}

export function visibleSpots(state){
  const {places}=chronicleOf(state);
  return Object.entries(explorationPlaces).filter(([id])=>canDiscover(state,id))
    .map(([id,place])=>({...place,id,known:Object.hasOwn(places,id),node:eventRecord(state,place.event)?.node}));
}


export function quietDialog(place){
  return '<article class="encounter-dialog"><div><span class="eyebrow">NƠI TĨNH TU</span><h2>'+place.name+
    '</h2><p>'+place.detail+'</p><div class="encounter-choices">'+
    button('Bắt đầu một phiên tập trung','explore-focus')+button('Tiếp tục đi dạo','close')+'</div></div></article>';
}
