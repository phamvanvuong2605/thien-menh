import {ledgerRevision,ledgerStory,canCopyStone,ledgerClockBack} from '../game/van-dao-ledger.js';
import {vdForgeScene} from '../game/vd-forge-native.js';
import {publicTagCopies} from './van-dao-voice.js';
import {button,esc} from './markup.js';

const action=(s,label,pick,site,extra='')=>button(label,'vd-ledger-'+pick,'data-site="'+site+'" data-rev="'+esc(ledgerRevision(s))+'" '+extra);
function records(s,d){
 const q=ledgerStory(s,d);
 const stone=q.stage==='filed'?{v:1,sign:q.sign==='round'?'':q.sign,plan:q.plan}:null;
 return {q,ink:publicTagCopies(stone)};
}
export function ledgerLink(s,d=new Date()){
 const {q,ink}=records(s,d);
 if(q.stage==='carried'&&q.inconsistent)return '<p class="detail">Ngày trên tờ dập cũ không khớp dấu ở gờ. Có thể dập lại tại chỗ.</p>';
 if(q.stage==='carried')return ledgerClockBack(s,d)?'<p class="detail">Tờ dập còn trong tay áo. Ngày trên máy đã lùi; chưa thể trao.</p>':action(s,'Đặt bản dập cạnh sổ','file','elder');
 return ink.length?action(s,'Xem bản dập trên sổ','open','elder'):'';
}
export function stoneCopyLink(s,d=new Date()){
 const q=ledgerStory(s,d);
 if(q.stage==='carried'){
  if(q.inconsistent&&!ledgerClockBack(s,d)&&canCopyStone(s))return '<p class="detail">Ngày của tờ dập cũ không khớp dấu nguồn. Chỉ khi tự chọn dập lại mới thay tờ cũ.</p>'+action(s,'Dập lại tờ giấy','copy','trail','class="quiet"');
  return '<p class="detail">Tờ dập đang nằm trong tay áo.</p>';
 }
 if(q.stage==='filed')return '';
 return !ledgerClockBack(s,d)&&canCopyStone(s)?action(s,'Dập tờ giấy','copy','trail','class="quiet"'):'';
}
export function ledgerProps(s,d=new Date()){
 const {q,ink}=records(s,d);
 return {papers:ink.length,filed:q.stage==='filed',mature:q.mature===true,arrangement:q.arrangement};
}
const tinyInk=(x,y,side,present)=>present?
 '<path d="M'+x+' '+y+'l13-3m-9 10l11-2" fill="none" stroke="#765938" stroke-width="2" stroke-linecap="round"/>':
 '<path d="M'+x+' '+y+'h15" stroke="#a28b63" stroke-width="1" stroke-dasharray="2 4" opacity=".55"/>';
function card(t,x,y,angle){
 const water=t.source==='máng nước';
 return '<g transform="translate('+x+' '+y+') rotate('+angle+')">'+
 '<rect x="2" y="5" width="166" height="112" rx="3" fill="#292719" opacity=".24"/>'+
 '<path d="M0 3L153 0 165 13 166 109 1 112Z" fill="url(#paper)" stroke="#9b845b" stroke-width="1.6" filter="url(#vdPaperGrain)"/>'+
 '<path d="M5 12q53 1 140 -4m-132 91 128 -4" stroke="#bfa77b" opacity=".44" fill="none"/>'+
 (water?'<path d="M28 44Q62 30 73 55T126 76" fill="none" stroke="#526964" stroke-width="2.4"/><path d="M73 55q-3 18 13 28" stroke="#526964" fill="none" stroke-width="1.5"/>':
 '<ellipse cx="55" cy="57" rx="23" ry="14" fill="none" stroke="#71674d" stroke-width="2"/><path d="M103 43q-22 11-6 30t30-12l-10-6 10-7Z" fill="none" stroke="#71674d" stroke-width="2"/>')+
 tinyInk(32,25,0,Boolean(t.round))+tinyInk(116,83,1,Boolean(t.notch||t.load))+
 (t.load?'<path d="M42 51l35-12" stroke="#7e422f" stroke-width="3.5"/>':'')+
 (t.by?'<path d="M100 91q19-7 27-3" stroke="#964f38" stroke-width="2" fill="none"/>':'')+'</g>';
}
function plate(ink){
 return '<svg viewBox="0 0 440 176" role="img" aria-label="Sổ mở và thẻ hai tai, '+ink.length+' tờ bản dập.">'+
 '<defs><filter id="vdPaperGrain" x="-2%" y="-2%" width="104%" height="104%"><feTurbulence type="fractalNoise" baseFrequency=".55" numOctaves="3" seed="11" result="grain"/><feColorMatrix in="grain" type="matrix" values="0 0 0 0 .28 0 0 0 0 .23 0 0 0 0 .15 0 0 0 .14 0" result="papergrain"/><feBlend in="SourceGraphic" in2="papergrain" mode="multiply" result="textured"/><feComposite in="textured" in2="SourceAlpha" operator="in"/></filter><linearGradient id="paper" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#ecdbb2"/><stop offset=".43" stop-color="#dac39a"/><stop offset="1" stop-color="#b89360"/></linearGradient>'+
 '<linearGradient id="book" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#96794c"/><stop offset="1" stop-color="#674a30"/></linearGradient></defs>'+
 '<rect x="6" y="6" width="428" height="164" rx="7" fill="#1f322e" stroke="#64786a"/>'+
 '<ellipse cx="225" cy="149" rx="177" ry="16" fill="#11221f" opacity=".7"/>'+
 '<path d="M35 30Q124 13 218 27Q315 10 404 30L407 145Q315 130 220 150Q123 130 33 145Z" fill="url(#book)" stroke="#d6b77e"/>'+
 '<path d="M45 24Q124 13 218 28V139Q123 121 45 139ZM220 28Q312 14 395 25V138Q310 120 220 139Z" fill="url(#paper)" stroke="#ad9060"/>'+
 '<path d="M217 29Q207 79 217 139M220 29Q229 87 220 139" stroke="#94744c" stroke-width="1.8" fill="none"/><path d="M42 137l168-5m21 0l166 5" stroke="#7f6341" stroke-width=".7" opacity=".6"/>'+
 '<path d="M193 14h55v15l-9 7H203l-10-7Z" fill="#7b5838" stroke="#c9a778" stroke-width="2"/><circle cx="207" cy="24" r="4" fill="none" stroke="#e4cba0"/><path d="M228 20h8l-4 4 4 4h-8Z" fill="none" stroke="#e4cba0"/>'+
 ink.map((t,i)=>card(t,ink.length===1?130:i?232:55,39,i?4:-5)).join('')+'</svg>';
}
// An only has the filed copy before him. Its content does not decide the
// smith's work. Review is an explicit visit; the question cannot create an
// objective, award, inferred proof or new note.
export function ledgerForgeQuestion(s,d=new Date()){
 const q=ledgerStory(s,d),scene=vdForgeScene(s,d);
 const civil=Math.floor(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/86400000);
 if(q.inconsistent||ledgerClockBack(s,d)||q.stage!=='filed'||q.reviewed===null||q.reviewed>civil||scene?.clockBack||scene?.principal?.stage!=='done')return '';
 if(q.sign==='tested')return 'Tờ này ghi chỗ hụt gờ. Bên lò, đã ai nhấc thùng lúc đầy nước chưa?';
 if(q.sign==='bare')return 'Tờ này chỉ có dấu chân. Bên lò, khi nhấc thùng có nước không?';
 return '';
}
export function ledgerPanel(s,d=new Date(),justFiled=false,quietDesk=false){
 const {q,ink}=records(s,d);
 const question=quietDesk?'':ledgerForgeQuestion(s,d);
 const rows=ink.map(t=>'<li><strong>'+esc(t.kind+' · '+t.source)+'</strong><small>'+esc([t.round,t.notch,t.load,t.by].filter(Boolean).join(' · ')||'Không có dấu đã ghi')+'</small></li>').join('');
 return '<article class="vd-ledger"><header><div><small>HIÊN ĐÌNH KHỞI NGUYÊN</small><h2>Sổ của An</h2></div>'+button('Rời hiên','close')+'</header>'+
 plate(ink)+'<ul class="vd-ledger-copies">'+rows+'</ul>'+
 (ledgerClockBack(s,d)?'<p class="detail">Ngày trên máy đã lùi. Đây là bản cũ, chưa ghi thêm lượt xem.</p>':'')+(justFiled?'<p class="vd-ledger-voice">“Ta kẹp riêng tờ này.”</p>':'')+
 (q.inconsistent?'<p class="detail">Ngày của tờ dập cũ không khớp dấu nguồn. Giữ lại để xem, hoặc tự gỡ rồi dập lại; không ghi lượt xem mới.</p>':'')+
 (q.stage==='filed'&&q.stale?'<p class="detail">Tờ dập cũ. Mép đá ngoài kia có thể đã đổi.</p>':'')+
 (question?'<p class="vd-ledger-voice">“'+esc(question)+'”</p>':'')+
 (!quietDesk&&q.stage==='filed'?action(s,'Lấy bản Gờ khỏi sổ','ask','elder','class="quiet"'):'')+'</article>';
}
export function ledgerConfirm(s){
 return '<article class="vd-ledger"><h2>Gỡ tờ dập ở gờ đá?</h2><p>Chỉ gỡ bản dập ở sổ, giữ nguyên dấu ngoài khe và những việc đã xảy ra.</p><div class="row-actions">'+action(s,'Gỡ tờ dập','discard','elder')+action(s,'Giữ nguyên','open','elder')+'</div></article>';
}
