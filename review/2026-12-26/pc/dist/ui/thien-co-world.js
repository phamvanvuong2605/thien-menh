import {transfers,currentWorld,offerWorld,worldEvidence} from '../game/thien-co-world.js';
import {button,esc} from './markup.js';

const key=(name,label,more='')=>button(label,'tc-world-'+name,more);
const close=()=>button('Khép lại','close','class="quiet tcw-close"');
const act=(c,p,label,cls='')=>key('choose',label,'data-pick="'+p+'" data-rev="'+c.rev+'" class="'+cls+'"');
const path=p=>[...p].map(t=>t==='R'?'Ruộng':'Bến').join(' → ');
const num=['chưa gõ','một','hai','ba'];
const opening=c=>c.carry?'Mõ chưa gõ, một lượt nước đã về đến ruộng.':'Mõ chưa gõ. Máng chưa đưa nước về ruộng.';
const soilCount=c=>Math.min(c.spec.field,c.sown);
// Two engraved banks. The number of channels is not the number of arrivals:
// excess water can arrive, and a wet furrow need not have been wet in time.
function etching(c){
  const far=c.paths.at(-2)==='R'||(!c.beat&&c.carry),near=c.paths.endsWith('B');
  const branch=(d,on)=>'<path d="'+d+'" stroke="#0b1716" stroke-width="11"/>'+
    '<path d="'+d+'" stroke="'+(on?'#80d1bc':'#9c9f83')+'" stroke-opacity="'+(on?'.95':'.62')+'" stroke-width="4"/>'+
    (on?'<path class="tcw-current" d="'+d+'" stroke="#e7ffe6" stroke-width="2.3" stroke-dasharray="1.5 11" stroke-linecap="round"/>':'');
  const lines=Array.from({length:3},(_,i)=>'<path d="M'+(221+19*i)+' 11 l-3 15" stroke="'+(c.beat>i?'#ffdf94':'#9ba38b')+'" stroke-linecap="round" stroke-width="4"/>').join('');
  const fields=Array.from({length:2},(_,i)=>{
    // Only draw the exceptional, already rained-on furrow after news arrives.
    const rain=c.fieldKnown&&c.page===2,wet=i<c.field+Number(rain),sown=c.fieldKnown&&i<soilCount(c)+Number(rain);
    return '<g transform="translate('+(32-i*10)+' '+(72+i*16)+')">'+
      '<path d="M0 0q31 7 78 0l-9 12q-43 7-78 0Z" fill="'+(wet?'#86c5b3':'#152c26')+'" stroke="#f5d19b"/>'+
      (sown?'<path d="M15 7q0-8-7-11m7 11q0-11 8-13M45 7q0-8-7-11m7 11q0-11 8-13" stroke="#ffda89" stroke-width="2.6" stroke-linecap="round"/>':'')+
      '</g>';
  }).join('');
  const boats=Array.from({length:c.capacity},(_,i)=>{
    const passed=i<c.boat;
    return '<g transform="translate('+(375+40*i-(passed?13:0))+','+(passed?73:94)+')" fill="'+(passed?'#d7af69':'#132a23')+'" stroke="#ffdfa3" stroke-linejoin="round" stroke-width="1.45">'+
      '<path d="M0 0Q15 4 33 0L27 8H6Z"/><path d="M15 0V-23Q22-12 30-4H15" />'+
      (i<c.market?'<path d="M15-26l-11 3 11 3Z" fill="#ffe0a0"/>':'')+'</g>';
  }).join('');
  const flag=c.boatKnown?(c.beat>=c.spec.before?'<path d="M456 58V18m0 27-6-1-1 11 7-1" stroke="#e8dbad" fill="#984635"/>':'<path d="M456 58V18l-24-1 7 6-8 6 25 1" stroke="#f1d2a0" fill="#a5432c"/>'):'';
  const porter=c.hand?'<path d="M302 94l10-9 11 7-11 10Z" stroke="#efd497" fill="#c88b3d"/><path d="M295 101l38-22" stroke="#e4bd84" stroke-width="2"/>':'';
  return '<svg class="tcw-map" aria-hidden="true" viewBox="0 0 480 116" fill="none">'+
    '<g stroke="#e9d6a8" opacity=".45"><path d="M6 23h124l6 6h27M474 23H350l-6 6h-27M120 104h92m56 0h92"/><path d="M223 104l17-5 17 5-17 5Z"/><path d="M13 57L48 26l13 12 18-16 27 25 18-8 14 9M337 44l25-13 10 5 19-16 34 24 11-8 21 15" fill="#14231e"/></g>'+
    lines+branch('M240 38V58',c.beat>0)+
    branch('M238 59C224 74 214 67 202 60S167 41 147 59',c.waiting)+
    branch('M147 59C126 82 101 46 64 72',far)+
    branch('M242 59C274 81 303 34 329 61S373 70 394 73',near)+
    '<circle cx="240" cy="55" r="16" stroke="#e9c382" stroke-width="3" fill="#142f2b"/><circle cx="240" cy="55" r="10" stroke="#e6d1a0"/>'+
    '<path d="M235 55L240 50 245 55 240 60Z" fill="#efca83"/><circle cx="147" cy="59" r="7" fill="'+(c.waiting?'#d1fff3':'#172b22')+'" stroke="#efd39a"/>'+
    (c.waiting?'<circle class="tcw-ripple" cx="147" cy="59" r="11" stroke="#a2efe0"/>':'')+
    fields+boats+flag+porter+'<path d="M354 106q23 5 49 0t62 0" stroke="#99d7cb"/></svg>';
}
function board(c){
  const a=c.fieldKnown?'Cần '+c.spec.field+' lượt · hạn nhịp '+c.spec.by:'Chưa có tin ruộng';
  const b=c.boatKnown?'Cần '+c.spec.boats+' thuyền · hạn nhịp '+c.spec.before:'Chưa có tin bến';
  return '<div class="tcw-stone">'+etching(c)+
    '<div class="tcw-banks"><span><b>Ruộng · '+c.field+' lượt nước</b><small>'+a+'</small>'+
    (c.fieldKnown&&c.beat>=c.spec.by?'<small>'+soilCount(c)+'/'+c.spec.field+' luống kịp thấm</small>':'')+
    '</span><span><b>Bến · '+c.boat+' thuyền qua</b><small>'+b+'</small>'+
    (c.boatKnown&&c.beat>=c.spec.before?'<small>'+c.market+' thuyền kịp chợ</small>':'')+
    '</span></div></div>';
}
function figure(id,text){
  const name=id==='elder'?'An':'Lâm';
  return '<div class="tcw-face"><img alt="" src="/assets/cinematic/'+id+'-portrait.webp"><p><b>'+name+'</b> · “'+text+'”</p></div>';
}
function scout(c){
  return '<p class="tcw-line">'+opening(c)+'</p>'+
  figure('elder',c.comparison?'Ta để tờ vừa dập sang bên. Vẫn phiên ấy, ngươi hỏi ai trước?':c.last?'Sang tờ khác rồi. Vẫn ba tiếng mõ, mỗi tiếng mở một cửa.':'Phiên nước năm ấy, ta còn giữ bản dập đây. Ba tiếng mõ, mỗi tiếng mở một cửa.')+
  '<p>Đưa nước vào máng, nhịp kế mới tới ruộng. Mở về bến, một thuyền qua ngay. Có hai thuyền, mỗi thuyền chở một kiện.</p>'+
  '<div class="tcw-pair">'+act(c,'r','Hỏi An về ruộng')+act(c,'b','Hỏi Lâm về bến')+'</div>'+
  '<small>Tin bờ kia đến sau nhịp đầu. Mõ chỉ gõ khi bạn mở cửa. Khép lại vẫn giữ chỗ.</small>';
}
function play(c){
  const news=!c.beat?c.scout==='r':c.scout==='b';
  const tell=c.beat===2?'<p class="tcw-line">'+c.spec.weather+'</p>':
    (c.beat===1?'<small>Tin từ bờ bên kia</small>':'')+
    (news?figure('elder',c.spec.far):figure('merchant',c.spec.near));
  const arr=c.paths.at(-2)==='R'?'Một lượt nước vừa về ruộng. ':'';
  const status=arr+(c.waiting?'Trên máng, nước đang đi.':c.sailed?'Một thuyền vừa sang bờ.':c.beat?'Nước chảy qua bến trống.':'Tin từ '+(c.scout==='r'?'bến':'ruộng')+' còn đang trên đường.');
  const choice=act(c,'R','<b>Mở về ruộng</b><small>'+(c.beat===2?'Nước còn trên máng':'Nước tới nhịp '+(c.beat+2))+'</small>')+
    act(c,'B','<b>Mở về bến</b><small>'+(c.boat>=c.capacity?'Không còn thuyền':'Thuyền qua nhịp '+(c.beat+1))+'</small>');
  const offer=c.hand?'<p class="tcw-side">Sạp đã khép. Lâm đi đường bộ, tan chợ mới tới.</p>':c.beat===1?
    '<details class="tcw-offer"><summary>Hỏi Lâm về đường bộ</summary>'+figure('merchant',(c.boat?'Còn một kiện, ta gánh được.':'Một kiện đi thuyền. Kiện còn lại, ta gánh được.')+' Đến nơi thì tan chợ rồi. Sạp này… đành đóng cửa.')+act(c,'g','Nhờ Lâm gánh một kiện · đóng sạp')+'</details>':'';
  return tell+'<p>'+status+'</p><div class="tcw-pair">'+choice+'</div>'+offer;
}
function result(c){
  const soil=c.seedOk?(c.spec.field===2?'Hai luống đều kịp thấm.':c.page===1?'Nắng chạm luống trên. Đất vẫn ướt.':'Luống trên đẫm mưa. Luống dưới kịp đón nước.'):
    c.sown?'Một luống kịp thấm. Bao hạt thứ hai vẫn buộc dây.':'Đến giờ gieo, hạt vẫn ở trong tay áo An.';
  const late=c.field>c.sown&&!c.seedOk?' Mãi sau nước mới về.':'';
  const boats=['Cờ chợ hạ, chưa thuyền nào qua.','Một thuyền kịp chợ.','Hai thuyền kịp chợ.'][c.market];
  const load=['Cả hai kiện còn ở bến.','Một kiện đã sang, một kiện nằm lại.','Cả hai kiện đã sang.'][c.delivered];
  return '<p>'+soil+late+' '+boats+'</p><p>'+load+(c.hand?' Lâm hạ gánh. Sạp hàng bên kia sông vẫn khép.':'')+'</p>';
}
function imprint(c,label){
  return '<div><b>'+label+' · '+path(c.paths)+'</b><small>Hỏi '+(c.scout==='r'?'An':'Lâm')+' trước · '+(c.hand?'Lâm gánh':'Lâm giữ sạp')+'</small><small>'+soilCount(c)+'/'+c.spec.field+' luống kịp thấm · '+c.market+' thuyền kịp chợ · '+c.delivered+'/2 kiện sang bờ</small></div>';
}
// Two matching grooves line up only when the player varies the third gate.
// The rubbing is derived on demand, never stored as an unlock or achievement.
function fold(c){
  const sameEdge=c.comparison&&c.comparison.trace.slice(0,-1)===c.trace.slice(0,-1);
  if(!sameEdge||c.comparison.waiting===c.waiting)return '';
  // Two dry rubbings share a start; the overlaid third stroke forks in
  // different directions. No image here predicts conditions on the next leaf.
  const line=trace=>'M24 55 L99 '+(trace[0]==='R'?37:73)+' L188 '+(trace[1]==='R'?37:73)+' L269 '+(trace[2]==='R'?22:89)+' H361';
  const tracks=[c.comparison,c].map((x,i)=>{
    const y=x.waiting?22:89,color=i?'#99ebd1':'#f2cb82';
    return '<path d="'+line(x.paths)+'" stroke="'+color+'" stroke-width="'+(i?3:6)+'" '+(i?'stroke-dasharray="6 4"':'')+' stroke-linecap="round"/>'+
      '<text x="274" y="'+(y===22?43:79)+'" fill="'+color+'" font-size="15">'+(i?'Mới':'Cũ')+' · '+(x.waiting?'Ruộng':'Bến')+'</text>';
  }).join('');
  return '<details class="tcw-fold"><summary>Hai nét đầu khít nhau · chồng bản dập</summary>'+
    '<svg viewBox="0 0 389 112" aria-hidden="true" fill="none">'+
    '<path d="M20 55H365M99 16V96M188 16V96M269 16V96" stroke="#b9a86c" opacity=".34"/>'+
    '<path d="M350 17l12 0 7 5-7 5-12 0M343 92q16 3 30 0l-6 6h-17Z" stroke="#ebd1a2"/>'+tracks+'</svg>'+
    '<p>Đến tiếng mõ cuối, hai nét mới rẽ. Vết cũ dừng ở '+(c.comparison.waiting?'cửa ruộng':'cửa bến')+'. Vết mới dừng ở '+(c.waiting?'cửa ruộng':'cửa bến')+'.</p>'+
    '<p>Sát mép đá, dưới nét về ruộng còn một đường khắc nhỏ, vừa bằng sợi tóc.</p></details>';
}
function finish(c){
  const compare=c.comparison?'<section class="tcw-imprints">'+imprint(c.comparison,'Vết cũ')+imprint(c,'Vết mới')+'</section>':'';
  return '<p class="tcw-line">'+(c.waiting?'Mõ đã im. Một vệt sáng vẫn trôi trong máng.':'Mõ đã im. Dưới đáy máng chỉ còn một lá trúc.')+'</p>'+
    result(c)+'<div class="tcw-pair">'+act(c,'replay','Thử lại cùng phiên')+act(c,'next','Lật sang phiên sau','primary')+'</div>'+
    (compare?compare+fold(c):'<small>Thử lại để đặt hai bản dập cạnh nhau.</small>');
}
function stone(c){
  const back=c.last?'Phiên trước · '+path(c.last.replace(/[^RB]/g,''))+'. ':'';
  const clue=!c.last?'Ở mép sau có một vạch khắc. Nét khắc không dừng ở mép.':c.carry?
    'Vệt cuối chạy qua cạnh đá, nối khít với vệt ướt bên này. Mặt sau không có tiếng mõ thứ tư.':
    'Dấu cuối dừng sát bến. Lần này vết khắc phía mép chỉ đọng bụi.';
  return '<details><summary>Sờ cạnh đá</summary><p>'+back+opening(c)+' '+clue+'</p></details>';
}
function share(s,c){
  const offers=offerWorld(s);
  if(!offers.length)return '';
  const labels=['Mép máng','Tin hai bờ','Sạp của Lâm'];
  return '<details class="tcw-offer"><summary>Giữ một câu hỏi cho mình</summary>'+
    offers.map((e,i)=>'<details><summary>'+labels[i]+' · '+esc(e.question)+'</summary><p>'+esc(e.observed)+'</p>'+
      '<small>Chỉ khi chọn bên dưới, Thiên Cơ mới lưu câu hỏi cùng dấu ván này trên máy'+(worldEvidence(s)?', thay dấu cũ':'')+'. Có thể rút lại. Không tạo việc.</small>'+
      act(c,e.pick,'Đưa sang Thiên Cơ · '+labels[i])+'</details>').join('')+'</details>';
}
function foot(s,c){
  return '<div class="tcw-foot">'+(worldEvidence(s)?key('withdraw','Rút dấu khỏi Thiên Cơ','data-rev="'+c.rev+'"'):'')+
    (s.thienCoWorld?key('clear','Xóa ván đá','class="quiet"'):'')+'</div>';
}
export function worldPanel(s){
  const c=currentWorld(s);
  const heading=c.ready?'Chập tối':!c.scout?'Trước phiên':'Chờ mõ thứ '+num[c.beat+1];
  const scene=!c.scout&&!c.last&&!c.comparison?'<p class="tcw-line">Ruộng chờ nước để gieo; dưới bến, thuyền chờ sang cho kịp chợ.</p>':'';
  return '<article class="tcw" data-world-rev="'+c.rev+'"><header><div><span>'+c.spec.name+' · '+heading+'</span><h2 tabindex="-1">Phiến đá hai bờ</h2></div>'+close()+'</header>'+
  scene+board(c)+'<section class="tcw-story" aria-live="polite">'+(!c.scout?scout(c):c.ready?finish(c):play(c))+'</section>'+
  (c.beat&&!(c.ready&&c.comparison)?'<small>Đã mở: '+path(c.paths)+(c.hand?' · có người gánh':'')+'</small>':'')+
  '<div class="tcw-extras">'+stone(c)+share(s,c)+'</div>'+foot(s,c)+'</article>';
}
export async function handleWorld(el,{state,modal,dispatch,getState,openHub}){
  const show=html=>{
    modal(html);
    const root=document.querySelector('#dialog .tcw');
    if(root){root.closest('dialog').scrollTop=0;root.querySelector('h2')?.focus({preventScroll:true});}
  };
  const {action,pick,rev}=el.dataset,inside=!!el.closest('.tcw');
  if(action==='tc-world-open')return show(worldPanel(state));
  if(action==='tc-world-clear'){
    const c=currentWorld(state);
    return show('<section class="tcw"><h2 tabindex="-1">Xóa ván đá?</h2><p>Xóa ván đang chơi, vết cũ và dấu đã chuyển sang Thiên Cơ. Không xóa việc ngoài đời, kỳ ngộ hay nhân vật.</p><div class="tcw-pair">'+
      key('open','Giữ ván')+act(c,'forget','Xóa ván đá')+'</div></section>');
  }
  if(action!=='tc-world-choose'&&action!=='tc-world-withdraw')return;
  if(el.disabled)return;
  el.disabled=true;
  const ok=await dispatch({type:'tcWorld',pick:action==='tc-world-withdraw'?'withdraw':pick,rev:rev===undefined?currentWorld(state).rev:rev});
  if(!ok){el.disabled=false;return;}
  if(!el.isConnected)return;
  if(transfers.includes(pick))return openHub({fromWorld:true});
  if(!inside&&action==='tc-world-withdraw')return openHub();
  show(worldPanel(getState()));
}
