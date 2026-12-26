// One trail, two actual traversal techniques. The source of truth is the
// forest encounter ledger; no "done" button can create an ability or XP.
import {cultivationTracks,explorationPlaces as sites} from '../game/content.js';
import {activeMethod,learnedMethod,methodMinutes,methodRequirement} from '../game/dao-state.js';
import {daoMethods} from '../game/dao-content.js';
import {realmProgress,realmThresholds} from '../game/realms.js';
import {canLinkFocus} from '../game/focus.js';
import {current,modeOf,progressOf} from '../game/tasks.js';
import {taskFocus,taskPeriodFocus} from '../game/tu-than-time.js';
import {canTravel,fieldChoice,fieldSkills,trailVoices,windRoutes} from '../game/tu-than-cultivation.js';
import {button,esc} from './markup.js';

const clues={
  rootblade:['Vệt sáng dưới rễ trúc','Một thoáng bạc dưới chân dốc.'],
  stream:['Tiếng nước ngắt quãng','Qua cầu đá, có tiếng người ho khẽ.'],
  bladecliff:['Tiếng ngân trên vách','Ba tiếng rít, tiếng cuối ngắn hơn.'],
  stele:['Vệt nước trên đá','Nước chưa tới mà đá đã mang vết sóng.'],
  oldpage:['Mùi mực trong gió','Có tiếng giấy sột soạt giữa khe đá.'],
  injured:['Lá động ở lối đông','Những vết chân không đều trên bùn.'],
  dewbank:['Một giọt sương nặng','Mép lá trĩu xuống sát đường vào rừng.'],
  herbs:['Sương không lay','Một cụm nụ im lìm giữa gió.'],
  stillbridge:['Lời chỉ của An','Từ ngã rẽ, nghe nước dội vào hai bờ.'],
  quiet:['Hõm khuất gió','Có một khoảng im sau vạt thảo mộc.'],
  sluice:['Chỗ ba dòng gặp nhau','Theo dấu An chỉ đến phiến đá thấp.']
};
// A concrete physical analogy, then the real rehearsal. Not a test that
// assigns a path from a person's choices; three trials remain freely available.
const breath={
  iron:{cue:'tiếng thép',path:'sword',trace:'Lưỡi thép đã dừng. Chiếc lá nối thêm một nhịp.'},
  wood:{cue:'tiếng lá',path:'body',trace:'Cành trúc đón gió, cong xuống rồi bật trở lại.'},
  water:{cue:'tiếng nước',path:'spell',trace:'Nước chậm lại trước ghềnh rồi đổ ập xuống.'}
};
const go=(place,mode,label,cl='')=>button(label,'retreat-travel','class="'+cl+'" data-site="'+place+'" data-mode="'+mode+'"');
const end=button('Khép lại','close','class="quiet"');
const linked=(s,id)=>id?s.tasks.find(t=>t.id===id):null;
const duration=n=>n<60?n+' giây':Math.floor(n/60)+' phút'+(n%60?' '+n%60+' giây':'');
const lead=()=>go('rootblade','wind','Theo lá vào rừng','primary');
const heading=(kicker,title)=>'<header class="hc-hill"><span class="eyebrow">'+kicker+'</span><h2 tabindex="-1" data-hc-title>'+title+'</h2></header>';
const windPath=(site)=>go(site,'wind','<b>'+clues[site][0]+'</b><small>'+clues[site][1]+'</small>','hc-clue');
function core(s){
  const known=fieldSkills(s),active=activeMethod(s),realm=realmProgress(s);
  const rank=realm.name+(realm.stage?' · '+realm.stage:'');
  const info=active?'<b>'+daoMethods[active].name+'</b> · '+methodMinutes(s,active)+' phút đã xác nhận. '+daoMethods[active].description:
    learnedMethod(s,'guide')?'Đã học Dẫn Khí Quyết. Chọn một công pháp để vận chuyển trước lúc Bế quan.':
    methodRequirement(s,'guide')||'Có thể lĩnh ngộ Dẫn Khí Quyết rồi vận chuyển trước lúc Bế quan.';
  const next=realm.record?(realm.next?'Khai Mạch · '+realm.next.name+' · '+(realm.next.checks.find(([,met])=>!met)?.[0]??'Sẵn sàng'):'Đã tới Viên mãn.'):
    realm.eligible?'Đủ căn cơ nhập Luyện Khí.':realm.foundation.tuvi+' / '+realmThresholds.tuvi+' tu vi. Ngoài mốc tu vi, cần đủ số việc hoặc thời gian theo một trong ba đường.';
  const sword=s.chronicle?.events?.bladecliff?.node;
  const book=s.chronicle?.events?.oldpage?.node;
  const trail=sword==='practice'?'Thử nhịp thu kiếm trên vách khi đã trang bị kiếm và có 10 phút tập trung đã xác nhận hoặc đã thắng Thanh Lang.':
    ['copied','carried'].includes(book)&&!s.chronicle.events.bridgeguide?'Tờ giấy trong khe đá nhắc đến nước xuống. Hỏi Trưởng làng An về điều tức.':
    !known.known.includes('herbs')&&s.seconds<900?'Vạt Linh Thảo có thể hiện ra sau 15 phút tập trung đã xác nhận, khi chạm một mốc mục tiêu hoặc nhập Luyện Khí.':'';
  return '<details class="hc-core"><summary>'+rank+' · Cảnh giới & công pháp</summary><p>'+next+'</p><p>'+info+'</p>'+
    (trail?'<p>'+trail+'</p>':'')+'<div class="row-actions">'+button('Xem công pháp','dao-visit')+
    button(realm.record&&realm.next?'Xem Khai Mạch':'Xem Ngộ Linh',realm.record&&realm.next?'realm-stage-visit':'realm-visit')+'</div></details>';
}
export function cultivationCard(s){
  const {wind,back}=fieldSkills(s);
  const description=s.retreat?'Hồi Bộ · '+sites[s.retreat.place].name:back?'Hồi Bộ · Chọn nơi để trở về':wind?'Tầm Phong · Chọn một dấu vết':'Có chiếc lá ngược gió trên lối dạo.';
  return '<div class="hc-invite"><span>'+description+'</span>'+button('Hành công','retreat-open')+'</div>';
}

// All copy here concerns material traces, not the player's feelings. The actual
// observation/choice lives in the existing encounter, not in a parallel quest.
export function cultivationUnlock(before,after,site){
  if(!fieldChoice(after,site)||fieldChoice(before,site))return '';
  const a=fieldSkills(before),b=fieldSkills(after);
  return !a.back&&b.back?'back':!a.wind&&b.wind?'wind':'';
}
const previewButton=(site,path)=>button('Xem thử '+cultivationTracks[path].name,'retreat-preview',
  'data-id="'+path+'" data-site="'+site+'"');
function practicedVoices(p){
  const once=new Map();
  for(const site of p.lessons){
    const path=breath[trailVoices[site]].path;
    if(!once.has(path))once.set(path,site);
  }
  const actions=[...once].map(([path,site])=>previewButton(site,path)).join('');
  return actions?'<details class="hc-core"><summary>Xem thử các lối đã gặp</summary><div class="row-actions">'+actions+'</div></details>':'';
}
export function cultivationTrace(s,site,lesson=''){
  if(!Object.hasOwn(trailVoices,site)||!fieldChoice(s,site))return '';
  const p=fieldSkills(s);
  const other=windRoutes(s).find(id=>!p.voices.includes(trailVoices[id]));
  const voice=breath[trailVoices[site]];
  const line=p.back?(s.retreat?.place===site?'Thẻ trúc vẫn ở đây.':'Đặt thẻ để lần sau tìm lại nơi này.'):
    'Theo một âm khác để học Hồi Bộ.';
  const primary=p.back?(s.retreat?.place===site?button('Xem thẻ trúc','retreat-open'):
    button('Đặt thẻ trúc ở đây','retreat-place','data-site="'+site+'"')):other?go(other,'wind','Theo '+breath[trailVoices[other]].cue):'';
  if(!lesson)return p.back?primary:'';
  if(lesson!==(p.back?'back':'wind'))return '';
  return '<aside class="hc-trace"><b>'+(p.back?'Hồi Bộ':'Tầm Phong')+'</b><span>'+voice.trace+' '+line+'</span>'+
    primary+previewButton(site,voice.path)+'</aside>';
}
function history(s,t,d){
  if(!t)return '';
  const data=taskFocus(s,t.id),note=taskPeriodFocus(s,t,d).next,done=current(s,t,d);
  const brief=modeOf(t)==='check'?'':progressOf(s,t,d)+' / '+t.target+' '+esc(t.unit??'');
  return '<p class="hc-linked"><b>'+esc(t.title)+'</b>'+ (brief?' · '+brief:'')+
    (done?' · Đã xong':!canLinkFocus(s,t,d)?' · Ngoài lịch hôm nay':'')+'</p>'+
    (data.visits?'<p class="hc-past">'+duration(data.seconds)+' đã xác nhận cho việc này, mọi kỳ · '+data.visits+' phiên</p>':'')+
    (note&&!done&&canLinkFocus(s,t,d)?'<p class="hc-thread">Chỗ dừng lần trước: '+esc(note)+'</p>':'');
}
function memory(s,d){
  const {place,task}=s.retreat;
  const t=linked(s,task);
  const currentLabel=task&&!t?'<p>Việc đã được gỡ. Bạn vẫn có thể trở lại nơi này.</p>':history(s,t,d);
  return '<section class="hc-memory"><h3>'+sites[place].name+'</h3>'+currentLabel+
    '<div class="row-actions">'+go(place,'back','Hồi Bộ · Trở về','primary')+
    button('Đổi nơi hoặc việc','retreat-place')+button('Tháo thẻ','retreat-reset','class="quiet"')+'</div></section>';
}
function placeForm(s,site,preselect,d){
  const known=fieldSkills(s).known;
  const place=known.includes(site)?site:(s.retreat?.place??known.at(-1));
  const active=preselect||s.retreat?.task;
  const tasks=s.tasks.filter(t=>canLinkFocus(s,t,d));
  const opt=(value,label,selected)=>'<option value="'+esc(value)+'"'+(selected?' selected':'')+'>'+esc(label)+'</option>';
  const name=tasks.find(t=>t.id===active);
  return '<article class="hc-panel">'+heading('Hồi Bộ','Đặt thẻ trúc')+
    '<p>Chọn một nơi đã ghé. Lần tới, Hồi Bộ đưa bạn theo đường cũ về đó. Không cần làm xong việc mới được trở lại.</p>'+
    '<label>Nơi tĩnh tu<select data-hc-place>'+known.map(id=>opt(id,sites[id].name,id===place)).join('')+'</select></label>'+
    '<label>Việc để tiếp tục <small>· tùy chọn</small><select data-hc-task>'+opt('','Tĩnh tu tự do',!name)+
    tasks.map(t=>opt(t.id,t.title,t.id===active)).join('')+'</select></label>'+
    (s.retreat?'<small>Thay thẻ hiện tại. Các phiên đã ghi vẫn còn.</small>':'')+
    '<div class="row-actions">'+button('Đặt thẻ và đi tới','retreat-set','class="primary"')+
    button('Chỉ lưu thẻ','retreat-set','data-only="yes"')+button('Quay lại','retreat-open','class="quiet"')+end+'</div></article>';
}
function trails(s,p){
  const leads=windRoutes(s);
  const leadRows=leads.map(windPath);
  const tracks=p.known.filter(id=>!leads.includes(id)&&canTravel(s,id,'wind')).map(id=>go(id,'wind',sites[id].name));
  return '<section class="hc-paths"><h3>Tầm Phong</h3>'+
    '<p>'+(p.back?'Chọn tiếng muốn theo.':'Lá chỉ lối tới một dấu vết. Theo một âm khác, rồi tự chọn cách xử sự ở đó để học Hồi Bộ.')+'</p>'+
    leadRows.slice(0,3).join('')+(leadRows.length>3?'<details><summary>Nghe xa hơn</summary>'+leadRows.slice(3).join('')+'</details>':'')+
    (!leads.length?'<p>Chưa nghe thấy tiếng mới trên lối dạo. Những chỗ cũ vẫn mở.</p>':'')+
    (tracks.length?'<details><summary>Những nơi đã ghé</summary><div class="row-actions">'+tracks.join('')+'</div></details>':'')+'</section>';
}
export function cultivationPanel(s,{task='',date=new Date()}={}){
  const p=fieldSkills(s),currentTask=linked(s,task);
  if(p.back&&currentTask&&task!==s.retreat?.task&&canLinkFocus(s,currentTask,date))return placeForm(s,undefined,task,date);
  const intro='<p>Gió từ rừng thổi về thôn. Một chiếc lá lại bay ngược lên dốc, chỗ rễ trúc vừa bật khỏi đất.</p>'+
    '<div class="row-actions">'+lead()+button('Tự đi dạo','retreat-free')+'</div>'+
    '<p class="hc-instruction">Lá dẫn đường, bạn chọn có dừng hay không. Chạm lối khác để dừng. Khi đến, chọn “Tương tác”.</p>'+
    '<p>Một lựa chọn trong rừng dạy bạn <b>Tầm Phong</b> để tìm dấu vết. Phân biệt hai âm để học <b>Hồi Bộ</b>, tìm về chỗ tĩnh tu.</p>';
  const headingText=!p.wind?'Chiếc lá ngược gió':p.back?'Lối đi, lối về':'Nghe qua tán trúc';
  const remembered=p.back?(s.retreat?memory(s,date):
    '<section class="hc-memory"><h3>Hồi Bộ</h3><p>Đặt một thẻ trúc để trở lại một nơi đã qua, cùng một việc bạn muốn tiếp tục hoặc chỉ để ngồi yên.</p>'+
    button('Chọn chỗ tĩnh tu','retreat-place','class="primary"')+'</section>'):'';
  return '<article class="hc-panel">'+heading('Hành công · Thanh Trúc Lâm',headingText)+
    (p.wind?remembered+trails(s,p)+practicedVoices(p):intro)+core(s)+'<div class="row-actions">'+end+'</div></article>';
}
export async function handleCultivation(el,{state:s,modal,dispatch,getState,travel,close,focus,notify,preview}){
  const {action,id,mode,site,only}=el.dataset;
  const show=html=>{
    modal(html);
    const heading=document.querySelector('[data-hc-title]');
    if(heading){heading.closest('dialog').scrollTop=0;heading.focus({preventScroll:true});}
  };
  const walk=(now,key,kind)=>{
    if(!canTravel(now,key,kind))return notify(now.battle||now.groveBattle?'Hãy rời trận trước khi vào lối dạo.':'Dấu vết này đã thay đổi. Hãy nghe gió lại.');
    close();
    if(!travel(key,kind))notify('Chưa thể theo lối này. Hãy thử lại từ lối dạo.');
  };
  if(action==='retreat-preview'){
    if(!fieldChoice(s,site)||breath[trailVoices[site]]?.path!==id)return;
    preview(id);
    document.querySelector('#village-panel[open] .path-picker')?.scrollIntoView({block:'start'});
    return;
  }
  if(action==='retreat-open')return show(cultivationPanel(s,{task:id}));
  if(action==='retreat-place'&&fieldSkills(s).back)return show(placeForm(s,site,id,new Date()));
  if(action==='retreat-travel')return walk(s,site,mode);
  if(action==='retreat-free'){
    if(s.battle||s.groveBattle)return notify('Hãy rời trận trước khi vào lối dạo.');
    close();travel(null,'free');return;
  }
  if(action==='retreat-set'){
    const form=el.closest('.hc-panel'),place=form.querySelector('[data-hc-place]').value,task=form.querySelector('[data-hc-task]').value;
    el.disabled=true;
    if(!await dispatch({type:'retreatSet',place,task})){el.disabled=false;return;}
    if(!el.isConnected)return;
    const next=getState();
    if(only)return show(cultivationPanel(next));
    return walk(next,place,'back');
  }
  if(action==='retreat-reset'){
    return show('<article class="hc-panel">'+heading('Hồi Bộ','Tháo thẻ trúc?')+
      '<p>Chỉ gỡ liên kết giữa nơi tĩnh tu và việc đã chọn. Giữ nguyên dấu chân, công việc và các phiên đã ghi.</p>'+
      '<div class="row-actions">'+button('Tháo thẻ','retreat-clear')+button('Giữ lại','retreat-open')+'</div></article>');
  }
  if(action==='retreat-clear'&&await dispatch({type:'retreatClear'}))return show(cultivationPanel(getState()));
  if(action==='retreat-focus'&&site===s.retreat?.place){
    const t=linked(s,s.retreat.task);
    close();focus(canLinkFocus(s,t,new Date())?t.id:'',site);
  }
}
