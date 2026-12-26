import {stallScene} from '../game/van-dao-world.js';
import {button} from './markup.js';

const grounded=()=>new URLSearchParams(globalThis.location?.search||'').has('vdGroundConversationResearch');
const cmd=(action,text,extra='')=>button(text,'vd-stall-'+action,extra);
export function stallLink(s,id,witness=null){
  if(!['map','market','elder'].includes(id)||!s?.profile||s.battle||s.groveBattle)return '';
  const c=stallScene(s.vdStall);
  const actualLabel=witness?.nativeReceiptResearch&&(c.ready||c.away||witness.autonomousOriginal)?
    (witness.receipt?.custody?.redBasket===0?'Thúng giống đã rỗng':witness.joinedTag?'Thẻ trúc trên thúng':witness.outdoorDeposit?'Thúng giống ngoài sân':'Việc trông thúng giống'):null;
  const label=actualLabel??(id==='map'?'Ai giữ sạp?':c.home?'Hai mảnh thẻ cũ':c.away?'Gánh hàng của Lâm':
    c.ready?'Thẻ trúc đã ghép':id==='elder'?'Hỏi về thẻ trúc của Lâm':c.hung?'Nửa thẻ treo ở sạp':'Chiếc thẻ dưới đòn gánh');
  return cmd('open',label,'data-from="'+id+'"');
}
export function stallPanel(s,view='',travel=false,witness=undefined){
  const c=stallScene(s.vdStall);
  return body(c,view,travel,witness);
}
export async function handleStall(el,{state,modal,dispatch,getState,travel,witness}){
  const show=html=>{
    modal(html);
    const root=document.querySelector('#dialog .vd-stall');
    if(root){root.closest('dialog').scrollTop=0;root.querySelector('h2')?.focus({preventScroll:true});}
  };
  const {action,pick,from,rev}=el.dataset;
  if(action==='vd-stall-go'&&travel&&['market','elder'].includes(from))return travel(from);
  if(action==='vd-stall-open'||action==='vd-stall-view'){
    const current=witness?.();
    if(grounded()&&travel&&current?.nativeReceiptResearch){
      const target=from==='map'?'market':from;
      if((target==='market'&&!current.atLam)||(target==='elder'&&!current.atAn))return travel(target);
      if(from==='map')return show(stallPanel(state,'market',!!travel,current));
    }
    return show(stallPanel(state,from,!!travel,current));
  }
  if(action!=='vd-stall-change'||el.disabled)return;
  const current=witness?.();
  if(current?.receiptElsewhere||current?.receiptLegacyLocked&&!(pick==='lift'&&current.departureCanLift)||current?.autonomousOriginal)return show(stallPanel(getState(),'',!!travel,current));
  const movingGrain=current?.nativeReceiptResearch&&['verified','receiving','bag-full-open','departing'].includes(current.receipt?.custody?.phase)&&!current.receipt?.done;
  const batchReceived=current?.nativeReceiptResearch&&(current.joinedTag||current.receipt?.custody?.directCustody)&&current.receipt?.custody?.bagClosed;
  const enRoute=batchReceived&&!['outside-village','outside-rest'].includes(current.receipt.custody.phase);
  if((current?.pickupStage&&current.pickupStage!=='none'&&pick==='switch')||(current?.cargoArt?.custody?.owner==='lam'&&['switch','lift','home','next'].includes(pick))||((movingGrain||enRoute)&&['switch','home','next'].includes(pick))||(batchReceived&&pick==='switch'))return show(stallPanel(getState(),'',!!travel,current));
  if(pick==='home'&&batchReceived&&current?.nativeReceiptResearch)return show(stallPanel(getState(),'homePreview',!!travel,current));
  el.disabled=true;
  if(!await dispatch({type:'vdStall',pick,rev})){el.disabled=false;return;}
  if(el.isConnected)show(stallPanel(getState(),'',!!travel,witness?witness():undefined));
}

// One continuous stage. The awning, porch, people and distant road all use
// the existing painted village assets; the scale is for the close-up only.
const art=(src,x,y,w,h,mirror=false)=>'<image href="/assets/'+src+'.webp" x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'"'+(mirror?' transform="translate('+(x*2+w)+' 0) scale(-1 1)"':'')+'/>';
const weave=Array.from({length:17},(_,i)=>'<path d="M'+(-24+i*3)+' -29l'+((8-i)*.36)+' 25" stroke="#593f28" stroke-opacity=".65" stroke-width=".8"/>').join('');
const kernels=Array.from({length:53},(_,i)=>'<ellipse cx="'+(Math.cos(i*2.4)*Math.sqrt(i)*2.8).toFixed(1)+'" cy="'+(-33+Math.sin(i*2.4)*Math.sqrt(i)*.89).toFixed(1)+'" rx="2.2" ry="1.2" transform="rotate('+((i%7-3)*5)+' 0 -33)" fill="'+['#d09742','#efc36c','#ffdf93','#be843c'][i%4]+'"/>').join('');
const shadow=(x,y,w)=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+w+'" ry="6" fill="#171b15" opacity=".59"/>';
function thung(x,y,empty){
  return '<g transform="translate('+x+' '+y+')">'+shadow(3,-1,29)+
    '<path d="M-25-30L-21-5Q0 6 21-5L25-30Z" fill="url(#vds-rattan)" stroke="#482a17" stroke-width="2"/>'+weave+
    '<path d="M-25-25Q0-13 25-25M-24-19Q0-7 24-19M-23-13Q0-2 23-13M-22-7Q0 3 22-7" stroke="#f5d88e" opacity=".68" stroke-width="1.3" fill="none"/>'+
    '<ellipse cy="-30" rx="25" ry="6.7" stroke="#f9d590" stroke-width="2" fill="#422d1f"/>'+(empty?'':kernels)+
    '<path d="M-24-20Q0-9 24-20M7-16Q17-23 16-18Q15-14 6-15Q-4-21-3-17Q-2-14 5-15L3-2M7-15L12-1" stroke="#b1281c" stroke-width="3.7" fill="none"/><path d="M-24-21Q0-10 24-21" stroke="#ff8261" fill="none"/></g>';
}
function ganh(x,y,empty){
  const panier=d=>'<g transform="translate('+d+' 0)"><path d="M-17 -15L-3 -49L17 -15" stroke="#d7b982" stroke-width="2" fill="none"/>'+
    (empty?'':'<path d="M-16-16l-1-10 31-3 2 12z" fill="#49736a" stroke="#c3cab8"/><path d="M-13-27l-1-8 26 1 1 5z" fill="#ba6f49" stroke="#f5c59a"/>')+
    '<path d="M-19-17L-16-3Q0 2 16-3L19-17Q0-14-19-17Z" stroke="#493d21" stroke-width="2" fill="url(#vds-rattan)"/><path d="M-16-10h32M-15-6h30" stroke="#e2b674"/></g>';
  return '<g transform="translate('+x+' '+y+')">'+shadow(0,0,65)+panier(-43)+panier(43)+
    '<path d="M-54-50Q0-46 54-50" stroke="#4d2b1b" stroke-width="6" fill="none"/><path d="M-54-51Q0-47 54-51" stroke="#d8a854" stroke-width="2.8" fill="none"/></g>';
}
function anBook(flat){
  return '<g transform="translate(462 145)">'+shadow(4,25,42)+
    '<path d="M-34 0h68l-2 26h-5V7h-54v19h-5Z" fill="#5a341d" stroke="#321d15"/><path d="M-36 1l7-11h55L36 1Z" fill="#ab7342" stroke="#ebc084"/>'+
    '<path d="M-24-1l3-9 16-3 9 3 19-2 2 10-21 4-8-3z" fill="#f6dfad" stroke="#865d40"/>'+
    '<path d="M-18-7h12m-12 3h14m11-2h11" stroke="#533923"/>'+
    (flat?'<path d="M7-3L4-9L8-15L16-13L20-6L15-3Z" fill="#5f6d66" stroke="#adba98"/>':'<path d="M-6-3L4-29" stroke="#3a2616" stroke-width="3"/>')+'</g>';
}
function wide(c,view){
  const visiting=view==='elder'&&!c.active&&!c.home;
  const anHere=c.active&&c.shop;
  const travelling=c.away;
  const lam=travelling?316:194;
  const cloth=c.active&&c.hall;
  const joined=c.paired;
  return '<div class="vds-pano"><svg viewBox="0 0 560 218" aria-hidden="true">'+
    '<defs><linearGradient id="vds-rattan"><stop stop-color="#76502a"/><stop offset=".27" stop-color="#edb65e"/><stop offset=".65" stop-color="#b68446"/><stop offset="1" stop-color="#673720"/></linearGradient></defs>'+
    art('world/hall',371,-8,190,142)+art('tan-sinh/architecture/market',-7,-3,223,185)+
    (cloth?'<path d="M38 62Q92 77 140 65L142 145Q89 154 37 141Z" fill="#845a3a" fill-opacity=".92" stroke="#d6a45a" stroke-width="3"/><path d="M41 66L41 139L136 142L136 69" fill="none" stroke="#ecc890" stroke-dasharray="1 4"/>':'')+
    (anHere?shadow(99,186,32)+art('cinematic/elder',65,49,66,140):
      shadow(408,159,29)+art('cinematic/elder',377,42,56,120,true))+
    anBook(anHere)+shadow(lam+28,189,31)+art('cinematic/merchant',lam,48,54,145)+
    thung(cloth?502:145,cloth?183:201,c.home||c.receiptEmpty)+
    (c.away?'<g class="vds-depart">'+ganh(lam+30,135,false)+'</g>':ganh(268,c.home?207:204,c.home))+
    (c.hung?'<g transform="translate(29 86)"><path d="M0-39V-12" stroke="#782f23" stroke-width="3"/><path d="M-11-13h24V14H-11Z" fill="#f6d695" stroke="#835f39" stroke-width="2"/><path d="M10 11Q-7 8-8-7Q5-4 10 11Z" fill="#c56142"/></g>':'')+
    (!joined&&!visiting?'':'<path d="M421 147l16-7 10 6-18 7Z" fill="#ffdaa0" stroke="#5b3418"/>')+
    '</svg></div>';
}
function tally(c,view){
  const together=c.paired,back=['flip','askSign'].includes(view)&&together;
  const left='M5 8L14 4H132L126 19L134 29L128 41L132 61L10 62L4 54Z',right='M132 4H246L255 11V57L246 62L132 61L128 41L134 29L126 19Z';
  const piece=(first,d,dx)=>'<g transform="translate('+dx+' 0)"><path d="'+d+'" fill="url(#vds-wood)" stroke="#49311b" stroke-width="2.4"/><path d="'+d+'" fill="none" transform="translate(0 -2)" stroke="#d2a35f" stroke-width="1.3"/>'+
    '<circle cx="'+(first?20:240)+'" cy="32" r="5" stroke="#ffe5ad" fill="#463322"/><path d="M'+(first?38:146)+' 12h72m-61 41h65m-46-38h29" stroke="#e9c17c" opacity=".46" stroke-width="1.2"/>'+
    (back?'<text x="'+(first?78:180)+'" y="42" font-family="Georgia,serif" font-weight="bold" font-size="21" text-anchor="middle" fill="#37281d">'+(first?'BÁN CẢ':'THÚNG')+'</text>':
    '<path d="M129 51Q111 32 129 14Q149 32 129 51ZM129 51Q106 50 99 22Q122 27 129 51ZM129 51Q152 50 161 22Q138 27 129 51ZM129 51Q101 56 82 37Q104 35 129 51ZM129 51Q157 56 176 37Q153 35 129 51Z" clip-path="url(#vds-'+(first?'l':'r')+')" stroke="#6f3022" stroke-width="1.7" fill="#f5c784"/>')+'</g>';
  const description=back?'Mặt sau: BÁN CẢ THÚNG.':together?'Hai nửa ghép thành đóa sen.':view==='elder'?'Hai nửa thẻ chưa ghép.':'Một nửa hoa sen. Lỗ đinh cũ ở đầu thẻ.';
  return '<svg class="vds-tally" role="img" aria-label="'+description+'" viewBox="-17 -2 294 69"><defs>'+
    '<linearGradient id="vds-wood" x2="0" y2="1"><stop stop-color="#ffe5aa"/><stop offset=".53" stop-color="#d5a469"/><stop offset="1" stop-color="#b87943"/></linearGradient>'+
    '<clipPath id="vds-l"><path d="'+left+'"/></clipPath><clipPath id="vds-r"><path d="'+right+'"/></clipPath></defs>'+
    piece(true,left,together?0:view==='elder'?-18:62)+(together||view==='elder'?piece(false,right,together?0:18):'')+'</svg>';
}

function body(c,view,travel,witness){
  // If the local resident scene is mounted, a choice is only a plan until
  // the actual basket and An reach the chosen station. A map illustration
  // stays the preserved older story; it is not presented as live evidence.
  const actualReady=witness&&witness.step===c.step&&!witness.seedMoving&&!witness.anGoal&&
    (c.hall?witness.seedAtHall===true:witness.seedAtHall===false&&(!witness.pickupStage||witness.pickupStage==='none'||!!witness.outdoorDeposit));
  const pending=witness!==undefined&&c.ready&&!actualReady;
  const pendingGate=witness!==undefined&&c.away&&!(witness&&witness.step===c.step&&!witness.seedMoving&&!witness.lamGoal&&!witness.anGoal);
  const liveReceipt=witness?.nativeReceiptResearch, actualTag=!!witness?.joinedTag;
  const receiptState=witness?.receipt?.custody;
  const outdoor=!!witness?.outdoorDeposit;
  const receiptEmpty=liveReceipt&&(actualTag||receiptState?.directCustody)&&receiptState?.redBasket===0&&receiptState?.scoopParked===true;
  const batchReceived=receiptEmpty&&receiptState?.bagClosed===true;
  const delivered=batchReceived&&['outside-village','outside-rest'].includes(receiptState?.phase);
  const enRoute=batchReceived&&!delivered;

  const movingGrain=liveReceipt&&['verified','receiving','bag-full-open','departing'].includes(witness.receipt?.custody?.phase)&&!witness.receipt?.done;
  const close=button('Khép lại','close','class="quiet"');
  const change=(pick,name,cls='')=>witness?.receiptElsewhere||witness?.receiptLegacyLocked&&!(pick==='lift'&&witness.departureCanLift)||witness?.pickupStage&&witness.pickupStage!=='none'&&pick==='switch'||witness?.cargoArt?.custody?.owner==='lam'&&['switch','lift','home','next'].includes(pick)?'':((movingGrain||enRoute)&&['switch','home','next'].includes(pick)||batchReceived&&pick==='switch')?'':cmd('change',name,'data-pick="'+pick+'" data-rev="'+c.rev+'" class="'+cls+'"');
  const see=(id,name)=>cmd('view',name,'data-from="'+id+'"');
  const go=(id,name)=>travel?cmd('go',name,'data-from="'+id+'" class="vds-path"'):'';
  const say=(who,line)=>'<p class="vds-voice"><b>'+who+'</b> “'+line+'”</p>';
  const note=line=>'<p class="vds-fact">'+line+'</p>';
  let text,acts,extra='',turn='',title='Dưới mái sen';
  if(view==='homePreview'&&delivered&&liveReceipt){
    // The original chapter remains readable, but this is a literary account
    // of a future/other scene. Do not move the still-existing empty basket,
    // pretend Lâm has returned, or create another batch from this reading.
    return '<article class="vd-stall"><header><div><small>Lời kể · Chuyến về</small><h2 tabindex="-1">Ai giữ sạp?</h2></div>'+close+'</header>'+
      note(c.shop?'Người xóm dưới đã lấy giống. Lâm trở về, cuốn sổ vẫn mở ở trang có hòn đá chặn. Trong thúng không còn hạt nào.':'Người xóm dưới đã lấy giống. Sổ đã khép. Lâm xách thúng không từ đình về, vén mành sạp lên.')+
      say('Lâm','Cái đinh ấy à? Để đấy. Từ ngày ông cụ chẻ đôi tấm biển, ta treo thẻ vào đấy.')+
      '<footer>'+see('map','Về cảnh hiện tại')+'</footer></article>';
  }
  if(witness?.autonomousOriginal){
    const title='Thúng giống ngoài sân';
    let fact=!outdoor?'Lâm đang bưng thúng giống ra sân.':receiptEmpty?'Thúng đã rỗng. Chiếc vá nằm trên vành. '+(delivered?'Người xóm dưới đã qua cổng.':batchReceived?'Túi giống đã buộc.':'Túi giống chưa buộc.'):movingGrain?'Người xóm dưới đang đong giống.':'Thúng giống buộc lạt đỏ đã đặt ngoài sân.';
    return '<article class="vd-stall"><header><div><small>Sạp hàng</small><h2 tabindex="-1">'+title+'</h2></div>'+close+'</header><div class="vds-story">'+note(fact)+'</div></article>';
  }
  if(view==='reset'){
    return '<article class="vd-stall"><h2 tabindex="-1">Xem lại từ đầu?</h2>'+note('Chỉ đặt lại cảnh ở sạp. Lâm chưa đi, hai nửa thẻ chưa ghép. Hàng hóa, công việc và tiến trình khác vẫn giữ nguyên.'+(liveReceipt?' Cảnh người đến nhận giống cũng bắt đầu lại.':''))+
      '<div class="vds-actions">'+see('map','Giữ nguyên')+change('reset','Đặt lại cảnh ở sạp')+'</div></article>';
  }
  if(!c.paired){
    if(view==='elder'){
      title='Trên hiên đình';
      text=c.hung?
        note('Nhìn thấy mảnh trúc treo bên sạp, An nhấc nửa còn lại khỏi trang sổ.')+
        say('An','Lâm sắp gánh vải đi rồi à? Ta còn ba nhà chưa ghi tên. Thúng giống của xóm dưới, để ta sang trông. Hay mang lên đây?'):
        note('An lấy nửa thẻ trúc đánh dấu dòng đang chép. Bên sạp, Lâm đã buộc xong hai quang vải.')+
        say('An','Lâm phải ra cổng. Thúng giống xóm dưới chưa ai trông. Ta còn ba nhà chưa ghi tên… Thôi, để ta sang sạp.');
      acts=change('watch','Nhờ An sang sạp')+change('carry','Đưa thúng lên đình');
      extra=grounded()&&travel&&witness?.nativeReceiptResearch?go('market','Đi bộ về sạp hàng'):see('market','Nhìn lại sạp hàng');
    }else{
      if(view==='check'){
        text=note('Đòn vừa chạm vai, Lâm lại đặt xuống. An vẫn ở bên hiên đình, cuốn sổ chưa khép.')+
          say('Lâm','Khoan. Cái thúng ấy ai trông?');
      }else if(c.hung){
        title='Dưới mái sen';
        text=note('Nửa thẻ đu đưa bên cột. Tít bên đình, cuốn sổ của An vẫn mở.');
      }else{
        text=say('Lâm','Hai quang đầy vải rồi. Xóm dưới lát nữa đến lấy thúng giống buộc lạt đỏ. Hôm nay ai trông hộ đây?')+
          note('Dưới đòn gánh có mảnh trúc khắc nửa đóa sen. Đầu thẻ còn một lỗ đinh.');
      }
      acts=(c.hung?(view==='check'?change('take','Gỡ thẻ xuống'):see('check','Đỡ đòn gánh')):change('hang','Treo thẻ ngoài sạp'))+
        (grounded()&&travel&&witness?.nativeReceiptResearch?go('elder','Đi bộ tới An hỏi về thẻ'):see('elder','Hỏi An về chiếc thẻ'));
      extra=(grounded()&&travel&&witness?.nativeReceiptResearch?'':go('elder','Đi bộ đến chỗ An'))+(c.hung&&view!=='check'?change('take','Gỡ thẻ xuống','quiet'):'');
    }
  }else{
    if(pending){
      title='Lời hẹn';
      if(liveReceipt&&witness?.pickupStage&&witness.pickupStage!=='none'){
        title='Việc đang diễn ra';
        text=note(witness.outdoorDeposit?'Thúng giống đã đặt ngoài sân. '+(witness.anGoal?'An đang đi tới thúng.':'') :
          witness.seedMoving?'Lâm đang bưng thúng giống.':witness.lamGoal?'Lâm đang đi về phía kệ hàng.':'Thúng vẫn ở kệ hàng.');
      }else text=c.shop?say('An','Ta chặn trang sổ rồi sang sạp.'):
        say('Lâm','Ta mang thúng lên đình. An còn ba nhà chưa ghi tên.');
      acts=go('elder',c.shop?'Đến sạp gặp An':'Đến đình gặp An')+
        change('switch',c.shop?'Đổi ý, mang lên đình':'Đổi ý, nhờ An sang sạp','quiet');
      extra='';
    }else if(c.ready){
      title=c.second?'Chuyến sau':c.shop?(outdoor?'Ngoài sân':'Dưới mái sen'):'Trên hiên đình';
      text=c.second?note(c.shop?'Lâm vừa buộc xong quang vải. Lần này, gậy của An đã gõ bên cột sạp. Trên thúng mới có đủ hai mảnh trúc.':
        'Khi Lâm buộc xong quang vải, thúng giống đã nằm dưới bàn An. Hai mảnh trúc đã khớp vào nhau.'):
        c.shop?note('An lấy hòn đá chặn lên trang sổ rồi chống gậy sang sạp. Hai mảnh trúc khớp nhau trên thúng giống.'):
        note('Lâm đi vòng lên đình. An kê thúng vào chân bàn, ghép thẻ rồi chấm bút trở lại. Mành sạp buông xuống.');
      // Mounted native evidence establishes position, not a witnessed hand
      // writing/three new names. Preserve the old narrated line outside it.
      if(liveReceipt&&actualReady&&!actualTag)text=note(c.shop?(outdoor?'Thúng giống đã đặt ngoài sân. An đã tới bên thúng.':'An đã sang sạp. Cuốn sổ ở đình vẫn mở dưới hòn đá.'):'Thúng giống nằm ở chân bàn An. Mành sạp đã buông.');
      else if(witness!==undefined&&actualReady)text=note(c.shop?
        (outdoor?'An đã tới bên thúng ngoài sân. Hai nửa sen khớp nhau trên thẻ. Cuốn sổ ở đình vẫn mở dưới hòn đá.':'An đã sang sạp. Hai nửa sen khớp nhau trên thẻ. Cuốn sổ ở đình vẫn mở dưới hòn đá.'):
        'Thúng giống nằm ở chân bàn An. Hai nửa sen khớp nhau trên thẻ. Mành sạp đã buông.');
      acts=change('lift','Đỡ đòn gánh')+change('switch',c.shop?'Đổi ý, mang lên đình':'Đổi ý, nhờ An sang sạp','quiet');
      extra=go('elder',c.shop?'Đến sạp gặp An':'Đến đình gặp An');
    }else if(pendingGate){
      title='Lời dặn';
      text=say('Lâm','Ta gánh vải ra cổng. Thúng giống gửi An trông.');
      acts=go('market','Ra cổng gặp Lâm');
      extra=go('elder',c.shop?'Ghé sạp gặp An':'Ghé hiên đình');
    }else if(c.away){
      title='Lối ra cổng';
      text=c.shop?note('Gánh vải đã ra cổng. An đứng bên thúng giống, một tay vịn vào gậy. Gió tốc mấy tờ sổ ở đình.'):
        note('Vòng từ đình xuống, gánh vải của Lâm vừa ra tới cổng. Trên hiên, ba cái tên mới ráo mực. Mành sạp vẫn buông.');
      if(witness!==undefined)text=note(c.shop?
        (outdoor?'Gánh vải của Lâm đã tới cổng. An vẫn bên thúng ngoài sân. Cuốn sổ trên hiên chưa khép.':'Gánh vải của Lâm đã tới cổng. An vẫn ở sạp, bên thúng giống. Cuốn sổ trên hiên chưa khép.'):
        'Gánh vải của Lâm đã tới cổng. Thúng giống vẫn ở chân bàn An; mành sạp vẫn buông.');
      acts=change('home','Xem lúc Lâm về');
      extra=go('market','Ra cổng gặp Lâm')+go('elder',c.shop?'Ghé sạp gặp An':'Ghé hiên đình');
    }else{
      title=witness!==undefined?'Lời kể · Chuyến về':'Chuyến về';
      text=note(c.shop?'Người xóm dưới đã lấy giống. Lâm trở về, cuốn sổ vẫn mở ở trang có hòn đá chặn. Trong thúng không còn hạt nào.':
        'Người xóm dưới đã lấy giống. Sổ đã khép. Lâm xách thúng không từ đình về, vén mành sạp lên.')+
        (c.second?'':say('Lâm','Cái đinh ấy à? Để đấy. Từ ngày ông cụ chẻ đôi tấm biển, ta treo thẻ vào đấy.'));
      acts=c.second?'':change('next','Ghé lại vào chuyến sau');
      extra=go('market','Ghé sạp của Lâm');
    }
    const back=['flip','askSign'].includes(view);
    turn=pending||liveReceipt&&!actualTag&&!c.home?'':see(back?'map':'flip',back?'Lật về mặt sen':'Lật mặt thẻ');
    if(view==='flip'&&c.home)extra+=see('askSign','Hỏi Lâm về tấm biển cũ');
    if(view==='flip'&&liveReceipt&&actualTag&&!c.home&&!receiptEmpty)extra+=witness.atLam?see('askSign','Hỏi Lâm về tấm biển cũ'):go('market','Ghé sạp hỏi Lâm');
    if(view==='askSign'&&liveReceipt&&actualTag&&!c.home&&!receiptEmpty&&witness.atLam)text+=say('Lâm','Có năm ta bán cả thúng giống lấy vốn qua đèo. Đến mùa gieo thì chẳng còn hạt nào. Tấm biển ấy, ta không nỡ vứt.');
    if(view==='askSign'&&c.home)text+=say('Lâm','Có năm ta bán cả thúng giống lấy vốn qua đèo. Đến mùa gieo thì chẳng còn hạt nào. Tấm biển ấy, ta không nỡ vứt.');

  }
  // The old narrative is left intact when no actual world receipt exists.
  // Once a witnessed native route has reached the gate, say only that:
  // neither a return of Lâm nor arrival in the lower hamlet was observed.
  if(receiptEmpty&&(c.hall||c.shop)&&!c.home){
    title=c.shop?'Thúng giống ngoài sân':'Thúng giống dưới hiên';
    text=note('Thúng đã rỗng. Chiếc vá nằm trên vành. '+(delivered?'Người xóm dưới đã qua cổng.':batchReceived?(witness.receipt.done?'Người xóm dưới đã mang túi đi.':'Túi giống đã buộc.'):'Túi giống chưa buộc.'));
    if(c.shop&&witness.anReturn)text+=note(witness.anReturn.arrived?'An đã về hiên đình.':'An đang đi về hiên đình.');
    if(c.ready)acts=change('lift','Đỡ đòn gánh');
    else if(c.away)acts=witness?.receiptDepartureMode?(witness.departureStatus==='arrived'?see('homePreview','Nghe lời kể chuyến về'):''):change('home','Nghe lời kể chuyến về');
    extra=witness?.atAn?'':go('elder',c.shop&&!witness.anReturn?.arrived?'Ghé sạp gặp An':'Ghé hiên đình gặp An');
    if(c.away&&witness?.receiptDepartureMode&&witness.departureStatus==='arrived'&&!witness.atLam)extra+=go('market','Ra cổng gặp Lâm');
    if(delivered&&view==='flip'){
      extra+=witness?.atLam?see('askSign','Hỏi Lâm về tấm biển cũ'):!c.away?go('market','Ghé sạp hỏi Lâm'):'';
    }
    if(delivered&&view==='askSign'&&witness?.atLam)text+=say('Lâm','Có năm ta bán cả thúng giống lấy vốn qua đèo. Đến mùa gieo thì chẳng còn hạt nào. Tấm biển ấy, ta không nỡ vứt.');
  }
  if(witness?.receiptLegacyLocked&&delivered){
    if(witness.departureStatus==='arrived')text+=note('Lâm đã gánh hàng tới cổng.');
    else if(witness.departureStatus==='walking')text+=note('Lâm đang gánh hàng ra cổng.');
    else if(witness.departureStatus==='frozen')text+=note('Chưa thể nối lại đường đi của Lâm. Không xác nhận ông đã tới cổng.');
    else if(!witness.departureCanLift)text+=note('Giữ nguyên dấu nhận giống. Chuyến gánh hàng của Lâm chưa được ghi nhận.');
  }
  if(witness?.receiptElsewhere)text=note('Cảnh nhận giống đang được quan sát ở cửa sổ khác. Tải lại sau khi cảnh kết thúc để xem dấu đã ghi.');
  if(movingGrain&&!receiptEmpty)text+=note('Người xóm dưới đang nhận giống. Để họ làm xong, rồi ta tính chuyện khác.');
  const noCurrentTag=witness?.receiptElsewhere||liveReceipt&&c.ready&&!actualTag;
  return '<article class="vd-stall" data-stall-rev="'+c.rev+'"><header><div><small>'+title+'</small><h2 tabindex="-1">Ai giữ sạp?</h2></div>'+close+'</header>'+
    (outdoor||pending||pendingGate||noCurrentTag||movingGrain?'':wide({...c,receiptEmpty},view))+'<div class="vds-inset">'+(pending||noCurrentTag?tally({...c,paired:false},'elder'):tally(c,view))+turn+'</div>'+
    '<div class="vds-story">'+text+'</div>'+(acts?'<div class="vds-actions">'+acts+'</div>':'')+
    '<footer>'+extra+(c.step!=='rest'&&!witness?.receiptLegacyLocked?see('reset','Xem lại từ đầu'):'')+'</footer></article>';
}
