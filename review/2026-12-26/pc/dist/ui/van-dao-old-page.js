import {elderMemory} from '../game/encounter-data.js';
import {button,esc} from './markup.js';

// This is An's *old* page, not the recent Gờ record, an inferred duty,
// a real diary, new quest, or learning check. All pose/camera state is DOM-only.
// The raster is only the blank, weathered register; all readable words
// are authored in Vietnamese here. Unknown historical names stay unreadable.
const pageArt=()=>'<svg class="vd-page-art" viewBox="0 0 620 310" role="img" aria-labelledby="vp-name"><title id="vp-name">Sổ chia nước cũ có hàng lượt nước và người trực</title>'+
 '<defs><linearGradient id="vp-ray" x1="0" y1=".5" x2="1" y2=".5"><stop stop-color="#f6d295" stop-opacity="0"/><stop offset=".51" stop-color="#ffecca" stop-opacity=".45"/><stop offset="1" stop-color="#f7e8cb" stop-opacity="0"/></linearGradient><filter id="vp-ink-edge" x="-5%" y="-20%" width="110%" height="140%"><feTurbulence type="fractalNoise" baseFrequency=".36" numOctaves="2" seed="23" result="rough"/><feDisplacementMap in="SourceGraphic" in2="rough" scale=".54" xChannelSelector="R" yChannelSelector="G"/></filter></defs>'+
 '<g class="vp-book" aria-hidden="true"><image href="/assets/van-dao/so-chia-nuoc-v1.webp" width="620" height="310"/>'+
 '<g class="vp-ink" fill="#59412c" font-family="Georgia, serif" font-style="italic" font-size="12" filter="url(#vp-ink-edge)">'+
 '<g opacity=".83"><text x="102" y="31" font-size="15">Sổ chia nước</text><text x="371" y="31" font-size="14">Sổ phiên nước</text><text x="64" y="51">Lượt</text><text x="106" y="50">Người trực</text><text x="217" y="50">Bờ</text><text x="255" y="51">Dấu</text><text x="324" y="51">Lượt</text><text x="365" y="51">Người trực</text><text x="489" y="51">Bờ</text><text x="534" y="51">Dấu</text></g>'+
 '<g opacity=".67"><text x="64" y="68" transform="rotate(-2 64 68)">sớm</text><text x="65" y="86">sau</text><text x="62" y="103" opacity=".42">sau</text><text x="60" y="121">sớm</text><text x="60" y="142">sớm</text><text x="59" y="160" opacity=".38">sau</text><text x="57" y="179">sớm</text><text x="56" y="197">sau</text><text x="54" y="216">sớm</text><text x="52" y="234">sau</text></g>'+
 '<g opacity=".58" font-size="10.5"><text x="214" y="67">trên</text><text x="214" y="86">dưới</text><text x="214" y="103">trên</text><text x="214" y="121">dưới</text><text x="215" y="141">trên</text><text x="214" y="160">dưới</text><text x="215" y="179">trên</text><text x="215" y="198">dưới</text><text x="215" y="216">trên</text></g>'+
 '<g opacity=".74"><text x="328" y="69">sớm</text><text x="328" y="86">sau</text><text x="328" y="104">sau</text><text x="328" y="122" opacity=".42">sớm</text><text x="329" y="140">sớm</text><text x="329" y="157">sau</text><text x="328" y="176">sớm</text><text x="330" y="194">sau</text><text x="330" y="213">sớm</text><text x="330" y="231">sau</text></g>'+
 '<g opacity=".68" font-size="10.5"><text x="490" y="68">dưới</text><text x="490" y="86">trên</text><text x="491" y="104">dưới</text><text x="491" y="122">trên</text><text x="492" y="140">dưới</text><text x="492" y="158">trên</text><text x="493" y="194">trên</text><text x="493" y="212">dưới</text><text x="494" y="230">trên</text></g></g>'+
 '<g class="vp-aged-marks" fill="none" stroke="#654a34" stroke-linecap="round" opacity=".51" stroke-width="1.55">'+
 // Weathered, non-identifying strokes rather than fabricated names.
 // Deliberate variation in length, ink and pen pressure across old entries.
 ['M0 1q5 -5 8 -2l4 4 10 -2m10 2l4 -6 11 7 5 -2',
  'M1 2l3 -6 9 5 9 -3m7 0q9 -5 16 0l18 -2',
  'M0 1q9 -8 15 -2l7 2m10 1l9 -5 4 6 17 -5',
  'M0 0l6 -2 4 5 13 -7m12 4l6 -3 2 4 10 -2',
  'M2 -3q3 5 14 2l5 -4 2 6m8 -1l16 -4 4 4 18 -2',
  'M0 2q5 -6 9 -3m8 5l9 -7 6 6 15 -5m13 3l8 -1',
  'M3 0l9 -4 7 3m9 -1l9 4 4 -6 12 1',
  'M0 3q12 -9 20 -3l6 2m11 -4l12 1 8 3 11 -6',
  'M2 -2l10 -3 5 7m6 -2l14 -2 8 -3',
  'M0 1q7 -4 13 -1l15 -4m11 4l6 -6 7 7'].map((trace,i,all)=>{
 const y=68+i*18.2,dx=[0,9,2,13,6,0,7,3,11,4][i],op=[.68,.38,.20,.58,.76,.48,.64,.28,.72,.54][i],w=[1.6,1.1,1.0,1.8,1.5,1.0,1.4,.9,1.8,1.3][i];
 return '<g transform="translate('+(106+dx)+' '+(y-2)+')" opacity="'+op+'" stroke-width="'+w+'"><path d="'+trace+'"/></g>'+
 (i%4===2?'':'<path d="M267 '+(y-2)+'l'+(i%3+5)+' -4 3 6m4 -1 6 -2" opacity="'+op+'"/>')+
 (i===6?'':'<g transform="translate('+(366+dx)+' '+(y-1)+')" opacity="'+[.51,.58,.32,.22,.69,.6,.2,.49,.27,.7][i]+'" stroke-width="'+w+'"><path d="'+all[(i+3)%all.length]+'"/></g>')+
 (i===6||i===3?'':'<path d="M541 '+(y-1)+'l'+(i%4+4)+' -4 5 5m3 -1 5 -4" opacity="'+op+'"/>');
 }).join('')+
 '</g><g class="vp-erased" font-family="Georgia, serif" font-style="italic" font-size="22" transform="rotate(-2 408 173)"><text x="394" y="175" fill="#f0d6a2" dx="-1" dy="1.1">An</text><text x="394" y="175" fill="#634831">An</text></g>'+
 '<path class="vp-light" d="M355 135Q400 122 470 127L482 188Q408 199 365 190Z" fill="url(#vp-ray)"/></g></svg>';
export function oldPageMarkup(){
 return '<article class="vd-oldpage" data-gear-site="elder" data-tilted="false"><header><div><small>HIÊN ĐÌNH KHỞI NGUYÊN</small><h2 tabindex="-1">Trang sổ mỏng</h2></div>'+button('Rời hiên','close')+'</header>'+
 '<button type="button" class="vp-touch" data-action="vd-elder-tilt" aria-pressed="false"><span class="vp-art-wrap">'+pageArt()+'</span><span class="vp-command">Nghiêng trang sổ về phía sáng</span></button>'+
 '<p class="vp-observation" role="status">Cột người trực có một khoảng giấy sờn, mỏng hơn phần còn lại.</p>'+
 '<div class="vp-memory" hidden><img src="/assets/cinematic/elder-portrait.webp" alt="" width="52" height="65"><div><b>Trưởng làng An</b><p>'+esc(elderMemory)+'</p><small class="vp-place">An nhìn về lối rừng: “Máng cũ ở dưới chân cầu phía tây Thanh Trúc Lâm.”</small></div></div>'+
 '<div class="vp-actions">'+button('Nghe An kể','vd-elder-ask-memory','class="quiet"')+'</div></article>';
}
export function tiltOldPage(root){
 if(!root?.classList.contains('vd-oldpage'))return;
 const yes=root.dataset.tilted!=='true';root.dataset.tilted=String(yes);
 root.querySelector('.vp-touch').setAttribute('aria-pressed',String(yes));
 root.querySelector('.vp-command').textContent=yes?'Đặt trang lại':'Nghiêng trang sổ về phía sáng';
 root.querySelector('.vp-observation').textContent=yes?'Qua nét giấy mòn, còn đọc được tên An.':'Cột người trực có một khoảng giấy sờn, mỏng hơn phần còn lại.';
}
export function revealOldMemory(root){
 if(!root?.classList.contains('vd-oldpage'))return;
 root.querySelector('.vp-memory').hidden=false;
 root.querySelector('[data-action="vd-elder-ask-memory"]').hidden=true;
}
