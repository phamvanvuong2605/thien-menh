import {receivingElder} from '../game/van-dao-elder-duty.js';
import {stoneSpot} from './van-dao-stone.js';
import {waterBankProps} from '../game/van-dao-water.js';
import {cultivationTrace} from './tu-than-cultivation.js';
import {canLinkFocus} from '../game/focus.js';
import {taskFocus} from '../game/tu-than-time.js';
import {learnedPath} from '../game/cultivation-paths.js';
import {pathLessonPrompt} from './cultivation-paths.js';
import {groveAtlas} from './exploration-map.js';
import {trailEntry} from '../game/trail-layout.js';
import {canTrialFromSluice} from '../game/grove-ledger.js';
import {activeWeapon,character} from '../game/character.js';
import {realmRank} from '../game/realms.js';
import {outfitOf} from '../game/identity.js';
import {encounterClues,encounterResidents,encounters,explorationPlaces,inheritances} from '../game/content.js';
import {canChooseEncounter,canDiscover,chronicleOf,encounterReadyAt,eventNode,eventRecord,meetsCondition} from '../game/exploration.js';
import {canGatherDew} from '../game/destiny-stock.js';
import {art,heroSrc,icon} from './art.js';
import {bar,button,esc} from './markup.js';

const touch=[['up','lên','↑'],['left','trái','←'],['down','xuống','↓'],['right','phải','→']];
export function trailVitals(state){
  const stats=character(state),{profile}=state;
  const currency=(id,name,value)=>'<span data-reward="'+id+'" title="'+name+'">'+
    art(id,'trail-resource-icon','width="20" height="20"')+'<b aria-label="'+value+' '+name+'">'+value+'</b></span>';
  return '<img class="trail-portrait" src="'+heroSrc(profile.avatar,'portrait',outfitOf(profile))+'" width="52" height="52" alt="">'+
    '<div class="trail-summary"><strong>'+esc(profile.name)+'</strong><small>'+realmRank(state)+'</small>'+
    bar(stats.currentHp,stats.hp,'Sinh mệnh')+'<div class="trail-resources">'+currency('stone','Linh thạch',stats.stone)+
    currency('spirit','Linh lực',stats.spirit)+'</div></div>';
}
const trailButton=(glyph,label,target)=>button(icon(glyph)+'<span>'+label+'</span>','nav',
  'data-target="'+target+'" title="'+label+'"');
export const explore=state=>'<section class="grove-world exploration-world" aria-labelledby="explore-heading">'+
  '<div class="grove-stage"><canvas data-explore-canvas aria-label="Lối dạo Thanh Trúc Lâm" aria-describedby="trail-help"></canvas>'+
  '<div class="trail-profile" data-trail-vitals>'+trailVitals(state)+'</div>'+
  '<header class="trail-map-head">'+button('<span data-walk-atlas>'+groveAtlas(state,trailEntry)+'</span>','trail-atlas',
    'class="walk-atlas" aria-label="Mở bản đồ lối dạo" title="Mở bản đồ lối dạo"')+
  '<h1 id="explore-heading">Thanh Trúc Lâm</h1><span>Lối dạo an toàn</span></header>'+
  '<div class="grove-touch" aria-label="Điều khiển di chuyển">'+touch.map(([id,label,mark])=>
    '<button type="button" data-explore-dir="'+id+'" aria-label="Di chuyển '+label+'">'+mark+'</button>').join('')+'</div>'+
  '<div class="trail-interaction"><button type="button" class="hc-return" data-hc-focus data-action="retreat-focus" hidden></button><button type="button" class="primary" data-explore-interact hidden>'+
  icon('pin')+'<span></span><kbd aria-hidden="true">E</kbd></button></div>'+
  '<div class="scene-art-alert" data-trail-art-alert role="status" hidden><span>Chưa tải đủ ảnh lối dạo.</span><button type="button" data-trail-retry>Thử tải lại ảnh</button></div>'+
  '</div><div class="grove-controls exploration-controls"><p class="trail-location" data-explore-direction role="status">Theo lối đất về phía ngã rẽ.</p>'+
  '<nav class="grove-utility trail-dock" aria-label="Hành trang lối dạo">'+trailButton('tasks','Sổ hành trình','tasks')+
  button(icon('pin')+'<span>Hành công</span>','retreat-open')+trailButton('focus','Tập trung','focus')+trailButton('log','Nhật ký','log')+
  (activeWeapon(state)&&character(state).currentHp>0?button(icon('slot-weapon')+'<span>Bãi giao chiến</span>','grove-enter'):'')+
  trailButton('home','Về làng','home')+'</nav>'+
  '<p class="grove-hint" id="trail-help">Chạm đường mòn hoặc dùng WASD, phím mũi tên · Shift để chạy · E để tương tác</p></div></section>';

export function encounterDialog(state,id,site='forest',{found=false,resolved=false,fieldLesson=''}={}){
  const event=encounters[id],node=eventNode(state,id);
  const speaker=encounterResidents[node.speaker], choices=Object.entries(node.choices??{});
  const current=eventRecord(state,id);
  const portrait=node.itemArt?art(node.itemArt,'encounter-portrait object','width="134" height="134"'):
    speaker?'<img class="encounter-portrait" src="/assets/cinematic/'+speaker.portrait+'-portrait.webp" width="134" height="160" alt="">':
    node.art?'<img class="encounter-portrait object" src="/assets/cinematic/'+node.art+'.webp" width="134" height="160" alt="">':
    node.wildArt?'<div class="encounter-wolf" aria-hidden="true"></div>':'';
  const learningOnly=id==='inheritance'&&current.waterWitnessAt&&!node.inheritance;
  const date=new Date(),readyAt=encounterReadyAt(state,id);
  const options=(node.at??'forest')===site?choices.map(([key,choice])=>{
    const allowed=canChooseEncounter(state,id,choice,date);
    if(choice.hideWhenUnavailable&&!allowed)return '';
    return button(esc(choice.label),'encounter-choice','data-id="'+id+'" data-node="'+current.node+'" data-move="'+key+'" data-target="'+site+'"'+
      (allowed?'': ' disabled')+(choice.hint?' title="'+esc(choice.hint)+'"':''))+
      (choice.hint&&!allowed?'<small>'+esc(choice.hint)+'</small>':'');
  }).join(''):'';
  const words=node.variants?.find(variant=>meetsCondition(state,variant.when))?.text??node.text;
  const step=current.trail.at(-1);
  const outcome=step?event.nodes[step.node].choices[step.choice]:null;
  const clues=outcome?.clues??[];
  const learned=node.inheritance?inheritances[node.inheritance]:null;
  const trial=site==='forest'&&node.challenge&&(id!=='inheritance'||canTrialFromSluice(state))&&!state.grants['grove:'+node.challenge];
  const equipped=activeWeapon(state);
  const trialButton=trial?button('Đến bãi trúc thử sức với Tinh Anh','grove-inheritance',equipped?'':'disabled'):'';
  const trialHint=trial&&!equipped?'<small>Có thể đọc rãnh ngay. Hãy trang bị kiếm nếu muốn thử sức.</small>':'';
  const receipt=resolved&&outcome?.reward?.spirit?'<p class="encounter-receipt">'+icon('spirit')+'<b>+'+outcome.reward.spirit+' linh lực</b></p>':
    resolved&&outcome&&event.release?'<p class="encounter-receipt">'+esc(outcome.world)+'</p>':'';
  const controls=site==='forest'?[
    node.harvest?(canGatherDew(state,date)?button('Hái Lá Ngưng Lộ hôm nay','destinyGather','data-id="'+id+'"'):
      '<p class="detail">Vạt cây nghỉ đến ngày địa phương tiếp theo.</p>'):'',
    node.focus?button('Bắt đầu một phiên tập trung','explore-focus'):'',
    id==='stillbridge'&&node.focus?button('Xem Thanh Mộc Dưỡng Khí Quyết','dao-visit'):'',
    id==='bladecliff'?(learnedPath(state,'sword')?button('Đọc Thanh Phong Kiếm Truyền','sword-transmission'):pathLessonPrompt(state,'sword')):'',
    node.martial?button('Mở Võ học','realm-martial'):'',
    readyAt>+date?'<small>Có thể hái từ '+new Date(readyAt).toLocaleTimeString('vi-VN',{hour:'2-digit',minute:'2-digit',second:'2-digit'})+
      '.</small>'+button('Kiểm tra lại','destiny-refresh','data-id="'+id+'"'):''
  ].join(''):'';
  const inheritanceNote=learned?'<aside class="encounter-discovery inheritance-award">'+icon('crest')+
    '<div><b>Đã lĩnh ngộ '+learned.name+'</b><p>'+learned.effect+'</p></div></aside>':'';
  return '<article class="encounter-dialog" data-scene-event="'+id+'" data-scene-site="'+site+'" data-scene-node="'+current.node+
    '" aria-labelledby="encounter-heading">'+portrait+'<div><span class="eyebrow">'+(learningOnly?'Dấu vết chia nước':event.kind)+'</span>'+
    (found?'<p class="encounter-recorded">'+icon('pin')+'<span>Đã ghi vào Thiên Địa Ký</span></p>':'')+
    '<h2 id="encounter-heading" tabindex="-1">'+(learningOnly?'Lần theo lối nước':event.name)+'</h2>'+(speaker?'<p class="speaker">'+speaker.name+' <span>· '+speaker.role+'</span></p>':'')+
    '<p>'+esc((node.at??'forest')===site||!node.away?words:node.away)+'</p>'+(node.note?'<p class="detail">'+esc(node.note)+'</p>':'')+receipt+inheritanceNote+
    (clues.length?'<aside class="encounter-discovery">'+icon('pin')+'<div>'+clues.map(clue=>'<p><b>'+encounterClues[clue].title+'</b><br>'+encounterClues[clue].text+'</p>').join('')+'</div></aside>':'')+
    '<div class="encounter-choices">'+options+controls+trialButton+trialHint+
    (site==='forest'?cultivationTrace(state,id==='inheritance'?'sluice':id,fieldLesson):'')+button(options?'Rời đi, có thể quay lại':'Tiếp tục','close')+'</div></div></article>';
}

export function visibleSpots(state,atBank=false){
  const {places}=chronicleOf(state);
  const linked=state.retreat?.task&&state.tasks.find(t=>t.id===state.retreat.task);
  const imprint=Boolean(linked&&taskFocus(state,linked.id).seconds);
  const retreatLabel=state.timer?'Xem phiên hiện tại':canLinkFocus(state,linked,new Date())?'Bế quan với việc đã chọn':'Bế quan tự do';
  return [stoneSpot(state),...(atBank?[{...receivingElder,received:waterBankProps(state).plots>0}]:[]),...Object.entries(explorationPlaces).filter(([id])=>canDiscover(state,id))
    .map(([id,place])=>({...place,id,known:Object.hasOwn(places,id),node:eventRecord(state,place.event)?.node,
      ...(id==='vdWaterBank'?{waterWitness:waterBankProps(state)}:{}),
      ...(id==='sluice'?{watered:eventRecord(state,place.event)?.trail.some(s=>s.node==='channel'&&['water','release'].includes(s.choice))}:{}),
      ...(id===state.retreat?.place?{retreat:true,imprint,retreatLabel}:{})}))];
}


export function quietDialog(place){
  return '<article class="encounter-dialog"><div><span class="eyebrow">NƠI TĨNH TU</span><h2>'+place.name+
    '</h2><p>'+place.detail+'</p><div class="encounter-choices">'+
    button('Bắt đầu một phiên tập trung','explore-focus')+button('Tiếp tục đi dạo','close')+'</div></div></article>';
}
