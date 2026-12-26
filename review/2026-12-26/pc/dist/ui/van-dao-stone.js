import {stoneNative,stoneNativeAlt} from './van-dao-voice.js';
import {stoneCopyLink} from './van-dao-ledger.js';
import {stoneModel,stoneChoices,stonePosition,stoneAttempt,stoneClockBack,applyStone,stoneRev} from '../game/van-dao-stone.js';
import {button} from './markup.js';
export const STONE_RADIUS=84;
const schematic=()=>new URLSearchParams(globalThis.location?.search||'').has('vdStoneSketchResearch');
// A diagram is a distinct local exercise, not a recorded world encounter.
let exerciseOwner=null,exercise=null;
function diagramSession(s,d){
 const owner=JSON.stringify([s.restoreEpoch??'',s.profile?.name??'',s.profile?.originAvatar??s.profile?.avatar??'']);
 if(!exercise||exerciseOwner!==owner||stoneClockBack(exercise,d)){
  exerciseOwner=owner;exercise={profile:{}};
  applyStone(exercise,{type:'vdStone',site:'trail',pick:'arrive',rev:'0'},d);
 }
 return exercise;
}
const art=(src,x,y,w,h)=>'<image href="/assets/cinematic/'+src+'.webp" x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'"/>';
const act=(p,label,rev)=>button(label,'vd-stone-choose','data-pick="'+p+'" data-rev="'+rev+'"');
export function stoneSpot(s){
 const q=stoneModel(s);
 return {...stonePosition,stone:true,known:true,drawing:{
   title:q.phase==='quiet'?'Gờ đá cũ':'Máng đá thở',
   sign:q.sign,plan:schematic()?'':q.plan,phase:schematic()?(q.phase==='active'?'active':'near'):q.phase,pressure:q.pressure,witness:schematic()?'':q.witness
 }};
}
const sideName=['Đá tròn','Đá khuyết'];
const crossed=q=>['sent','away','tail','quiet'].includes(q.phase);
const after=q=>q.phase==='tail'||q.phase==='quiet';
const topBoard=(q,x,y)=>'<g transform="translate('+x+' '+y+') scale(.62)">'+
 '<ellipse cy="8" rx="9" ry="3.3" fill="#233025" opacity=".68"/>'+
 '<path d="M-3 9V-42H3V9Z" fill="#745038"/><path d="M-36-30L30-42 37-10-30 2Z" fill="#594532" stroke="#d1ad79" stroke-width="1.5"/>'+
 '<circle cx="-22" cy="-16" r="3" stroke="#efc77f" fill="none"/><path d="M21-28h6l-3 5 3 5h-6" fill="none" stroke="#efc77f"/>'+
 (q.sign==='bare'?'<path d="m-16 -13 7-10 6 4-6 7z" fill="#b09c65"/>':
 q.sign==='tested'?'<circle cx="-10" cy="-16" r="2.5" fill="#ffdf90"/><path d="M-10-15h8" stroke="#e4b86c"/>':'')+
 (after(q)&&q.plan==='two'?'<path d="m4-20 2 7m4-9 2 7" stroke="#f0ce88" stroke-width="2"/>':'')+'</g>';
function pole(x,y,tilt){
 return '<g transform="translate('+x+' '+y+') rotate('+tilt+')">'+
  '<ellipse cy="2" rx="41" ry="4" fill="#141a18" opacity=".42"/><path d="M-40 -18Q0 -15 40 -18" fill="none" stroke="#4d3825" stroke-width="3.7"/><path d="M-40 -19Q0 -16 40 -19" fill="none" stroke="#bc9260" stroke-width="1.2"/>'+
  '<path d="M-38-17l-6 14m6-14 7 14m67-14-6 14m6-14 7 14" fill="none" stroke="#c2a27a" stroke-width="1.3"/>'+
  '<path d="M-46-5h17l-2 8h-13l-2-8m75 0h17l-2 8H31l-2-8" fill="#a18157" stroke="#513a28" stroke-width="1.2"/></g>';
}
const lift=(k,n)=>(k===0?222:197)+6-n*12;
function lam(q,prior){
 const pressing=q.phase==='active'&&q.gesture==='yoke';
 if(!pressing)return art('merchant',168,120,39,94)+pole(206,217,0);
 const y=lift(0,q.pressure[0]),targetY=y-1;
 // The pole reaches the first stone; Lâm's boots stay on earth. He reads
 // the second gờ from here. No duplicate resident, or projected fall.
 return '<g transform="translate(244 206)"><g class="'+(prior?'vdr-lam':'')+'">'+
   '<g transform="rotate(5 0 0)">'+art('merchant',-38,-94,39,94)+'</g></g></g>'+
   '<g transform="translate(246 176)"><g class="'+(prior?'vdr-pole':'')+'">'+
   '<path d="M-24 3Q8 7 46 '+(targetY-176)+'" fill="none" stroke="#5a3a20" stroke-width="4.5" stroke-linecap="round"/>'+
   '<path d="M-24 2Q8 6 46 '+(targetY-177)+'" fill="none" stroke="#e0b16c" stroke-width="1.5" stroke-linecap="round"/>'+
   '<path d="M-7 7l-7 32m7-32 8 32m11-25-7 28m7-28 8 28" fill="none" stroke="#ecd199" stroke-width="1.15"/>'+
   '<path d="M-16 38l2 6h13l2-6zM3 41l2 6h13l2-6z" fill="#a8794e" stroke="#473321"/>'+
   '<ellipse cx="46" cy="'+(targetY-176)+'" rx="4" ry="2" fill="#ffdaa3" stroke="#563f29" stroke-width="1.2"/></g></g>';
}
function modelPole(q){
 if(q.phase!=='active'||q.gesture!=='yoke')return pole(203,217,0);
 const tip=lift(0,q.pressure[0])-1;
 // Tấm hình: tải được biểu diễn bằng đòn thử tựa trên gờ, không phải người gánh.
 return '<g data-model-contact="first-stone"><path d="M187 179Q240 182 292 '+tip+'" fill="none" stroke="#5a3a20" stroke-width="4.5"/><path d="M187 178Q240 181 292 '+(tip-1)+'" fill="none" stroke="#d2ab79" stroke-width="1.6"/><path d="M209 180l-7 29h14zM239 186l-7 29h14z" fill="#a8794e" stroke="#513321"/><ellipse cx="292" cy="'+tip+'" rx="4" ry="2" fill="#ffdaa3" stroke="#563f29"/></g>';
}
function bundle(x,y){
 return '<g transform="translate('+x+' '+y+')">'+
  '<ellipse cy="1" rx="10" ry="2.6" fill="#293024" opacity=".59"/>'+
  '<path d="M-9-1l3-12-2-4 12-1-3 5 6 11z" fill="#c9a070" stroke="#6b4225"/>'+
  '<path d="M-6-12q4 1 9-1" fill="none" stroke="#9e4e3b" stroke-width="1.2"/></g>';
}
function props(q,x,y,prior){
 const wide=q.plan==='wood',footed=q.plan!=='wood',sign=after(q)||q.phase==='sent';
 return '<ellipse cx="'+x+'" cy="'+y+'" rx="24" ry="5" fill="#171d18" opacity=".55"/>'+
 (sign&&!wide?
   q.phase==='sent'?bundle(x,y)+bundle(200,219):
   bundle(x-9,y)+bundle(x+9,y-2)+(q.plan==='two'?'<path d="M207 219q1 6 8 2" fill="none" stroke="#d87856" stroke-width="1.7"/>':'')
   :'')+
 (sign&&wide?'<path d="M'+(x-20)+' '+(y-1)+'q20 -16 47 -17" fill="none" stroke="#ba8856" stroke-width="3" stroke-dasharray="3 5"/>':'')+
 (q.phase==='active'||q.phase==='near'?lam(q,prior):'')+
 (sign&&footed&&!after(q)?art('merchant',595,74,39,94)+pole(617,171,0):'');
}
const stoneName=['đá tròn','đá khuyết'];
const canal=[
 'M316 218C331 222 343 216 354 210S393 197 418 193',
 'M418 205C395 208 367 215 354 223S333 233 316 228'
];
const wind={delay:{valve:80,foot:165,yoke:335},leg:380,gap:78};
const revisions=r=>typeof r==='string'&&r.match(/^([a-f0-9]{32}):([0-9]+)$/);
export function stoneRenderTrace(prior,q){
 if(!prior||prior.phase!=='active'||q.phase!=='active')return null;
 const a=revisions(prior.rev),b=revisions(q.rev);
 if(!a||!b||a[1]!==b[1]||Number(b[2])-Number(a[2])!==1)return null;
 const x=stoneAttempt(prior.pressure,q.gesture);
 if(!x||q.pressure.some((n,i)=>n!==x.pressure[i])||
    x.probe!==null&&q.probe!==x.probe)return null;
 return x;
}
function wisps(legs,delay){
 return legs.map(({from,to},i)=>{
  const path=canal[from],at=delay+i*(wind.leg+wind.gap);
  const end=to===0?[316,228]:[418,193],begin=from===0?[316,218]:[418,205];
  // A wavering condensation line, not an arrow or quest light. For motion
  // off, opposed traces remain distinguishable by lane and thicker end.
  const direction=to===0?-1:1;
  return '<g class="vdf-leg" data-from="'+from+'" data-to="'+to+'" data-wait="'+at+'" aria-hidden="true" style="--at:'+at+'ms;--leg:'+wind.leg+'ms">'+
    '<g class="vdf-motion"><path d="'+path+'" pathLength="100" class="vdf-glaze"/><path d="'+path+'" pathLength="100" class="vdf-mantle"/><path d="'+path+'" pathLength="100" class="vdf-line"/></g>'+
    '<g class="vdf-still"><path d="'+path+'" fill="none" stroke="#cbd3c9" stroke-opacity=".48" stroke-width="2"/>'+
    '<ellipse cx="'+begin[0]+'" cy="'+begin[1]+'" rx="2.6" ry="1.4" fill="#b9c9b9" opacity=".43"/>'+
    '<path d="M'+(end[0]-direction*13)+' '+(end[1]+3)+'Q'+(end[0]-direction*6)+' '+(end[1]+4)+' '+end.join(' ')+'" fill="none" stroke="#bbcbbc" stroke-opacity=".65" stroke-width="2.9"/>'+
    '<ellipse cx="'+end[0]+'" cy="'+end[1]+'" rx="7" ry="2.8" fill="#cbd6ca" opacity=".6"/></g></g>';
 }).join('');
}
function table(q,prior,trace,modelOnly=false){
 const width=760,height=346;
 const legs=trace?.legs??[],started=legs.length?legs[0].before:q.pressure;
 const middle=legs.length===2?legs[0].after:null;
 const delay=wind.delay[q.gesture]??0,elapsed=legs.length<=1?wind.leg:2*wind.leg+wind.gap;
 const leaves=q.pressure.map((n,k)=>{
  const x=k===0?300:431,base=k===0?222:197,y=lift(k,n),notch=k===1;
  const dy=lift(k,started[k])-y;
  const mid=middle?lift(k,middle[k])-y:0;
  const motion=legs.length!==0&&(dy!==0||mid!==0);
  const d=notch?'M-31 2Q-33-8-22-12L-3-16 24-13 34-5 25 1 32 7 23 12 5 16-23 12Z':'M-35 2L-32-7-22-13 5-15 28-11 35-4 36 4 27 11 7 16-21 13-35 7Z';
  return '<ellipse cx="'+x+'" cy="'+(base+2)+'" rx="32" ry="9" fill="#151d16" opacity=".55"/>'+
   '<path d="M'+(x-19)+' '+(base+3)+'q20 11 38 0l2 '+(y-base-2)+'q-18 9-41 0Z" fill="url(#vds-pier)" stroke="#494e3e"/>'+
   '<ellipse cx="'+x+'" cy="'+(base+4)+'" rx="37" ry="9" fill="url(#vds-ill)" opacity=".62"/>'+
   (motion?'<path class="vdr-last-water" d="M'+(x-28)+' '+(y+(dy||mid)+4)+'q25 9 56 -2" fill="none" stroke="#b9c8b8" opacity=".31" stroke-dasharray="2 5"/>':'')+
   '<g transform="translate('+x+' '+y+')"><g '+(motion?'class="vdr-leaf'+(middle?' two':'')+'" style="--before:'+dy+'px;--mid:'+mid+'px;--start:'+delay+'ms;--elapsed:'+elapsed+'ms"':'')+'><path d="'+d+'" transform="translate(0 7)" fill="#314038"/>'+
   '<path d="'+d+'" fill="url(#vds-textured)" stroke="#b2bea3"/><path d="M-28 2q9 2 16-2l9 4 6-7 19 3" fill="none" stroke="#a3b099" opacity=".65"/></g></g>';
 }).join('');
 const pegs=(k,x,y)=>'<g transform="translate('+x+' '+y+')"><path d="M-3 8v-47h6V8" fill="#72543a"/>'+
  Array.from({length:3},(_,n)=>'<path d="M3 '+(-n*11)+'h11" stroke="'+(n<q.pressure[k]?'#efc788':'#7c8270')+'" stroke-width="'+(n===2?2.8:1.6)+'"/>').join('')+'</g>';
 return '<svg class="vdr-terrace" role="img" aria-label="'+(modelOnly?'Hình thử tải trên hai gờ: '+q.pressure.join(' / '):stoneNativeAlt(q))+(legs.length?' '+legs.map(l=>'Sương từ '+stoneName[l.from]+' sang '+stoneName[l.to]+'.').join(' '):'')+'" viewBox="'+(modelOnly?'135 73 490 245':'0 0 '+width+' '+height)+'">'+(modelOnly?'<image href="/assets/van-dao/go-da-v1.webp" x="0" y="0" width="760" height="346" preserveAspectRatio="none"/>':'')+
  '<defs><pattern id="vds-textured" width="69" height="36" patternUnits="userSpaceOnUse"><image href="/assets/van-dao/go-da-rock.webp" width="69" height="36"/></pattern><linearGradient id="vds-rock" x2="0" y2="1"><stop stop-color="#b1b39b"/><stop offset="1" stop-color="#67796b"/></linearGradient><linearGradient id="vds-pier"><stop stop-color="#3f4a37"/><stop offset=".43" stop-color="#71806b"/><stop offset="1" stop-color="#3a4435"/></linearGradient><radialGradient id="vds-ill"><stop stop-color="#a9b8ad" stop-opacity=".39"/><stop offset="1" stop-color="#a1cbb5" stop-opacity="0"/></radialGradient></defs>'+
  '<ellipse cx="379" cy="224" rx="152" ry="55" fill="url(#vds-ill)"/>'+
  '<path d="M312 223C335 229 373 217 418 199" fill="none" stroke="#304e43" stroke-width="6.5" stroke-opacity=".74"/>'+
  '<path d="M310 225C336 229 378 215 417 202" fill="none" stroke="#b8b9a4" stroke-width="1.1" stroke-opacity=".54"/>'+
  wisps(legs,delay)+
  leaves+pegs(0,262,221)+pegs(1,471,193)+
  '<g fill="#735d42" opacity=".77"><ellipse cx="235" cy="215" rx="2.7" ry="4.7" transform="rotate(18 235 215)"/><ellipse cx="245" cy="211" rx="2.7" ry="4.7" transform="rotate(22 245 211)"/><ellipse cx="479" cy="172" rx="2.3" ry="4.3" transform="rotate(24 479 172)"/><ellipse cx="488" cy="168" rx="2.3" ry="4.3" transform="rotate(24 488 168)"/></g>'+
  (modelOnly?modelPole(q)+topBoard({...q,plan:'',phase:'active'},232,236):
  art('teal-idle',91,133,44,94)+(['near','active'].includes(q.phase)?art('hermit',601,64,34,105):'')+props(q,crossed(q)?578:203,crossed(q)?169:214,prior)+topBoard(q,crossed(q)?519:232,crossed(q)?176:236))+
  '</svg>';
}
const speak=(q,prior)=>{
 if(q.phase==='near')return ['Tạ Vân','Dấu chân ta đấy. Hôm ấy chỉ mang cây gậy.'];
 if(prior&&q.phase==='active'&&q.gesture==='yoke'){
  const v=stoneNative(q,{action:'yoke',cues:[q.probe],actors:['Lâm'],gestures:['yoke-pulled-back']}).voice;
  if(v)return [v.who,v.text];
 }
 return null;
};
const fact=(q,trace)=>{
 if(q.phase==='near')return 'Trên thẻ có hình một bàn chân. Lâm đặt đòn gánh bên tảng tròn.';
 if(q.phase==='active'){
  if(q.gesture==='valve')return trace?.legs.length?'Tảng tròn dâng lên, tảng khuyết hạ xuống. Sương lùa qua mép đá.':'Hai phiến đá nằm ở hai gờ khác nhau.';
  if(q.gesture==='peg')return 'Đầu đinh mới đứng giữa dấu dép cũ và gờ chiếc đòn từng không tới.';
  if(q.gesture==='leaveCleared')return 'Bạn rút đinh mới, chừa một khoảng dưới dấu chân. Vết trên đá vẫn còn.';
  if(q.gesture==='yoke'&&q.probe==='dippedNear')return trace?.legs.length?'Tảng đầu tụt qua gờ dưới, sương từ chân đá dồn sang phía kia.':'Tảng đầu nằm dưới gờ. Dấu đầu đòn còn ở mép thấp.';
  if(q.gesture==='yoke'&&q.probe==='dippedFar')return 'Lá đầu còn ngang gờ cao. Lá thứ hai hụt một nấc. Lâm lùi đòn khỏi mép.';
  if(q.gesture==='foot'&&q.probe==='footed')return 'Bước qua được cả hai gờ khi tay không.';
  return stoneNative(q).status;
 }
 if(q.phase==='sent')return q.plan==='two'?'Lâm tháo dây giữa đòn. Ông cột lại từng bó, giắt thẻ rồi đi trước một chuyến.':'Lâm nhấc thẻ lên, gánh vòng theo sườn trúc. Bên máng không có dấu gánh qua.';
 if(after(q)&&q.plan==='old')return stoneNative(q).status;
 if(q.phase==='tail'||q.phase==='quiet')return q.plan==='wood'?
    'Bờ trên có một vệt đất đỏ từ lối vòng. Đinh trên cọc vẫn ở gờ cũ.':
    'Đầu tròn còn sợi lạt. Đầu khuyết có hai vạch thấp.';
 return 'Mé ngoài khe còn một tấm thẻ. Có thể xem khi trở lại.';
};
// Tạ Vân is drawn at the stones during the active beat. He knows his own
// crossing, not how Lâm's full load will fare; asking never applies a move.
function askFooting(q){
 if(q.phase!=='active')return '';
 const step=q.pressure[0]<2
   ?'Mở lá van cạnh ngươi một lần. Tảng tròn lên gờ giữa rồi hãy bước.'
   :'Tay không thì bước từ tảng tròn sang tảng khuyết.';
 return '<details class="vdr-ask"><summary>Hỏi Tạ Vân chỗ đặt chân</summary>'+
  '<p><b>Tạ Vân</b> “'+step+' Đòn gánh, ta chưa thử.”</p></details>';
}
function schematicFact(q,trace){
 if(q.phase==='near')return 'Trên thẻ có hình một bàn chân.';
 if(q.phase!=='active')return 'Bản kể cũ đã có một lựa chọn ở máng. Hình thử này không xác nhận ai đã sang bờ.';
 if(q.gesture==='valve')return trace?.legs.length?'Tảng tròn dâng lên, tảng khuyết hạ xuống. Sương lùa qua mép đá.':'Hai phiến đá nằm ở hai gờ khác nhau.';
 if(q.gesture==='peg')return 'Dấu thử đặt ở gờ đã hụt khi chịu tải trong hình.';
 if(q.gesture==='leaveCleared')return 'Dấu thử được gỡ; chỗ chưa thử không bị ghi thay.';
 if(q.gesture==='yoke'&&q.probe==='dippedNear')return 'Tảng đầu tụt qua gờ dưới, sương dồn sang phía kia.';
 if(q.gesture==='yoke'&&q.probe==='dippedFar')return 'Lá đầu còn ngang gờ cao. Lá thứ hai hụt một nấc.';
 if(q.gesture==='foot'&&q.probe==='footed')return 'Người đi tay không có thể bước qua cả hai gờ trong hình thử.';
 if(q.probe==='footed')return 'Hai gờ đạt ngưỡng của tải vừa thử trong hình.';
 return 'Thử tải khác để xem từng gờ có còn chịu được không.';
}
function schematicPanel(s,{confirm=false,prior=null,hypothesis=null,d=new Date()}={}){
 const trial=diagramSession(s,d),q=stoneModel(trial),back=stoneClockBack(trial,d),trace=back?null:stoneRenderTrace(prior,q);
 if(confirm&&!back)return '<section class="vd-stone"><h2 tabindex="-1">Đặt lại hình thử?</h2><p>Chỉ đặt lại hình thử đang xem; không thay bản lưu.</p>'+button('Giữ dấu','vd-stone-open')+act('restart','Đặt lại hình thử',q.rev)+'</section>';
 const old='<details class="vdr-ask"><summary>Lời kể cũ về Gờ đá</summary><p><b>Tạ Vân</b> “Dấu chân ta đấy. Hôm ấy chỉ mang cây gậy.”</p><p>Khi đầu đòn hụt một gờ trong lời kể ấy, <b>Lâm</b> nói: “Lạt chưa ướt.”</p><p class="detail">Đây là lời trong cảnh kể cũ, không phải hai người đang có mặt tại đây.</p></details>';
 const options=stoneChoices(trial);
 const label={inspect:'Mở hình thử',foot:'Thử bước tay không',valve:'Mở lá van trong hình',yoke:'Thử tải đòn gánh',peg:'Ghi dấu gờ hụt',leaveCleared:'Giữ chỗ chưa thử trống',separate:'Nếu chia tải ra?',detour:'Nếu chọn lối vòng?'};
 return '<article class="vd-stone" data-stone-schematic data-stone-rev="'+q.rev+'"><header><div><small>THANH TRÚC LÂM · TẤM THẺ TẠI CHỖ</small><h2 tabindex="-1">Hình thử hai gờ</h2></div>'+button('Khép lại','close')+'</header>'+
 table(q,trace?prior:null,trace,true)+'<div class="vdr-bands">'+q.pressure.map((n,k)=>'<span><b>'+sideName[k]+'</b> · '+n+' vạch</span>').join('')+'</div>'+
 '<p role="status">'+schematicFact(q,trace)+'</p><p class="detail">Đặt thử tải để biết giới hạn mỗi gờ. Đây không phải một chuyến gánh đã diễn ra; hình thử không ghi vào bản lưu.</p>'+
 (hypothesis?'<p role="status">'+(hypothesis==='separate'?'Chia tải có thể hạ yêu cầu của mỗi lượt; chưa thử được từng bó trong hình này.':'Lối vòng không đặt tải lên hai gờ; muốn biết đi được hay không cần thấy lối đất thật.')+'</p>':'')+
 (back?'<p class="detail">Ngày trên máy đã lùi. Chỉ xem dấu cũ.</p>':'<div class="vdr-acts">'+options.map(([p,n])=>act(p,label[p]??n,q.rev)).join('')+'</div>')+
 old+(s.vdStone?'<details><summary>Bản ghi từ cảnh cũ</summary><p class="detail">Bản lưu trước đây có một lời kể ở Gờ. Dấu cũ được giữ riêng với hình thử này.</p>'+button('Mở tiếp bản kể đã lưu','vd-stone-legacy-open')+(stoneModel(s).phase==='quiet'?stoneCopyLink(s,d):'')+'</details>':'')+(q.attached?button('Đặt lại hình thử','vd-stone-ask','class="quiet"'):'')+'</article>';
}
export function stonePanel(s,{confirm=false,prior=null,d=new Date(),hypothesis=null,legacy=false}={}){
 if(schematic()&&!legacy)return schematicPanel(s,{confirm,prior,d,hypothesis});
 const q=stoneModel(s),back=stoneClockBack(s,d);
 if(legacy&&!s.vdStone)return schematicPanel(s,{d});
 if(confirm&&!back&&!legacy)return '<section class="vd-stone"><h2 tabindex="-1">Xem lại từ đầu?</h2><p>Chỉ đặt lại chuyện bên máng. Không đổi hành trang hay công việc.</p>'+
 button('Giữ dấu','vd-stone-open')+act('restart','Đặt lại cảnh',q.rev)+'</section>';
 const trace=back?null:stoneRenderTrace(prior,q);
 const v=back?null:speak(q,trace?prior:null);
 return '<article class="vd-stone" '+(legacy?'data-stone-legacy ':'')+'data-stone-rev="'+q.rev+'"><header><div><small>'+(legacy?'BẢN KỂ CŨ · MINH HỌA, KHÔNG PHẢI CẢNH HIỆN TẠI':'THANH TRÚC LÂM · MÁNG CẠN')+'</small><h2 tabindex="-1">Gờ đá không còn ngang</h2></div>'+button('Khép lại','close')+'</header>'+
 table(q,trace?prior:null,trace)+'<div class="vdr-bands">'+q.pressure.map((n,k)=>'<span><b>'+sideName[k]+'</b> · '+n+' vạch</span>').join('')+'</div>'+
 '<p role="status">'+fact(q,trace)+'</p>'+(v?'<p><b>'+v[0]+'</b> “'+v[1]+'”</p>':'')+
 (back?'<p class="detail">Ngày trên máy đã lùi. Chỉ xem dấu cũ; chưa thể thử, dập hay đặt lại.</p>':askFooting(q)+
 '<div class="vdr-acts">'+stoneChoices(s).map(([p,n])=>act(p,n,q.rev)).join('')+'</div>'+
 (q.phase==='quiet'?stoneCopyLink(s,d):'')+(legacy&&['sent','away'].includes(q.phase)?act(q.phase==='sent'?'depart':'arrive','Đọc đoạn tiếp của bản kể',q.rev):'')+(q.attached&&!legacy?button('Xem lại từ đầu','vd-stone-ask','class="quiet"'):'')+(legacy?button('Về hình thử','vd-stone-open','class="quiet"'):''))+'</article>';
}
export async function handleStone(el,{state,modal,dispatch,getState}){
 const {action,pick,rev}=el.dataset;
 const show=opt=>{
  modal(stonePanel(getState(),opt));
  document.querySelector('#dialog .vd-stone h2')?.focus({preventScroll:true});
 };
 const legacy=!!document.querySelector('#dialog .vd-stone[data-stone-legacy]');
 if(action==='vd-stone-open')return show();
 if(action==='vd-stone-legacy-open'&&schematic()&&getState().vdStone)return show({legacy:true});
 if(action==='vd-stone-ask')return legacy?show({legacy:true}):show({confirm:true});
 if(action!=='vd-stone-choose'||el.disabled)return;
 if(legacy&&schematic()){
  const live=getState(),q=stoneModel(live);
  if(!live.vdStone||pick==='restart'||(['depart','arrive'].includes(pick)&&pick!==(q.phase==='sent'?'depart':q.phase==='away'?'arrive':'')))return show({legacy:true});
  el.disabled=true;
  if(await dispatch({type:'vdStone',site:'trail',pick,rev})){if(el.isConnected)show({legacy:true,prior:['valve','foot','yoke'].includes(pick)?stoneModel(state):null});}
  else el.disabled=false;
  return;
 }
 if(schematic()){
  const d=new Date(),trial=diagramSession(getState(),d);
  if(rev!==stoneRev(trial))return show();
  if(['separate','detour'].includes(pick))return show({hypothesis:pick});
  if(pick==='observe')return show();
  const prior=stoneModel(trial);
  try{applyStone(trial,{type:'vdStone',site:'trail',pick,rev},d);}
  catch{return show();}
  return show({prior:['valve','foot','yoke'].includes(pick)?prior:null,d});
 }
 el.disabled=true;
 if(await dispatch({type:'vdStone',site:'trail',pick,rev})){
  if(el.isConnected)show({prior:['valve','foot','yoke'].includes(pick)?stoneModel(state):null});
 }else el.disabled=false;
}
