import {waterNative} from './van-dao-voice.js';
import {vdWaterScene,visible} from '../game/van-dao-water.js';
const frame="<header><div><small>Thanh Trúc Lâm · Khúc máng dưới cầu</small><h1>Bát dưới chân cầu</h1></div><button data-do=\"close\">Rời bờ suối</button></header>\n<section id=\"frame\"><div class=\"water-picture\"><svg viewBox=\"0 0 740 370\" aria-labelledby=\"view-name\" role=\"img\"><title id=\"view-name\">Hai đường nước, một chiếc bát và nền ruộng ở hạ lưu.</title>\n<defs>\n<linearGradient id=\"shade\" x1=\"0\" y1=\"0\" x2=\".56\" y2=\"1\"><stop stop-color=\"#06191b\" stop-opacity=\".08\"/><stop offset=\".73\" stop-color=\"#061c1c\" stop-opacity=\".18\"/><stop offset=\"1\" stop-color=\"#061819\" stop-opacity=\".51\"/></linearGradient>\n<linearGradient id=\"clay\" x2=\".14\" y2=\"1\"><stop stop-color=\"#eca574\"/><stop offset=\".42\" stop-color=\"#bd7b50\"/><stop offset=\"1\" stop-color=\"#503421\"/></linearGradient>\n<linearGradient id=\"flowing\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop stop-color=\"#739991\"/><stop offset=\".29\" stop-color=\"#597d75\"/><stop offset=\".56\" stop-color=\"#3d6560\"/><stop offset=\".83\" stop-color=\"#76968a\"/><stop offset=\"1\" stop-color=\"#557976\"/></linearGradient><linearGradient id=\"waterShade\" x2=\"0\" y2=\"1\"><stop stop-color=\"#5d8277\" stop-opacity=\".68\"/><stop offset=\".45\" stop-color=\"#405e56\" stop-opacity=\".58\"/><stop offset=\"1\" stop-color=\"#2a4847\" stop-opacity=\".62\"/></linearGradient>\n<radialGradient id=\"soil\"><stop stop-color=\"#363e2c\" stop-opacity=\".88\"/><stop offset=\".74\" stop-color=\"#323c2b\" stop-opacity=\".61\"/><stop offset=\"1\" stop-color=\"#4d4834\" stop-opacity=\"0\"/></radialGradient>\n</defs>\n<image href=\"/assets/van-dao/bat-chan-cau-v1.webp\" width=\"740\" height=\"370\" preserveAspectRatio=\"none\"/>\n<rect width=\"740\" height=\"370\" fill=\"url(#shade)\"/>\n<rect id=\"cloud\" width=\"740\" height=\"370\" fill=\"#213c46\" opacity=\"0\"/>\n<g id=\"headpool\"><path d=\"M141 139Q159 129 172 128Q188 127 208 132L220 140 218 147Q204 153 184 151L151 146Z\" fill=\"url(#waterShade)\" opacity=\".86\"/><path d=\"M144 139Q164 130 184 132m13 2 10 3m-35 8q14 1 23-1m11-4 8 3\" fill=\"none\" stroke=\"#b5c2a8\" opacity=\".49\" stroke-width=\"1.3\" stroke-linecap=\"round\"/></g>\n<g id=\"upstream\"><path d=\"M202 139Q222 143 227 151T261 160Q303 159 329 162Q347 165 363 173\" fill=\"none\" stroke=\"#1e3430\" stroke-opacity=\".48\" stroke-width=\"8\" stroke-linecap=\"round\"/><path d=\"M202 139Q222 143 227 151T261 160Q303 159 329 162Q347 165 363 173\" fill=\"none\" stroke=\"url(#flowing)\" stroke-width=\"4\" stroke-opacity=\".91\" stroke-linecap=\"round\"/><path d=\"M202 139Q222 143 227 151T261 160Q303 159 329 162Q347 165 363 173\" fill=\"none\" stroke=\"#b5c7ad\" stroke-opacity=\".68\" stroke-width=\"1.55\" stroke-dasharray=\"9 4 2 13 3 10\" stroke-dashoffset=\"2\" stroke-linecap=\"round\"/></g>\n<g id=\"farflow\">\n<g><path d=\"M362 172Q391 169 421 174T470 183Q508 192 523 207T547 223\" fill=\"none\" stroke=\"#1e3430\" stroke-opacity=\".48\" stroke-width=\"8.6\" stroke-linecap=\"round\"/><path d=\"M362 172Q391 169 421 174T470 183Q508 192 523 207T547 223\" fill=\"none\" stroke=\"url(#flowing)\" stroke-width=\"4.6\" stroke-opacity=\".91\" stroke-linecap=\"round\"/><path d=\"M362 172Q391 169 421 174T470 183Q508 192 523 207T547 223\" fill=\"none\" stroke=\"#b5c7ad\" stroke-opacity=\".68\" stroke-width=\"1.55\" stroke-dasharray=\"9 4 2 13 3 10\" stroke-dashoffset=\"2\" stroke-linecap=\"round\"/></g>\n<path d=\"M532 215q6 4 14 8m-9-2 8 3\" stroke=\"#a8be9d\" opacity=\".53\" stroke-width=\"1.4\" fill=\"none\" stroke-linecap=\"round\"/>\n</g>\n<g id=\"leak\">\n<g><path d=\"M359 172Q359 184 368 195Q381 208 396 218Q413 235 395 260Q393 266 393 270\" fill=\"none\" stroke=\"#1e3430\" stroke-opacity=\".48\" stroke-width=\"8\" stroke-linecap=\"round\"/><path d=\"M359 172Q359 184 368 195Q381 208 396 218Q413 235 395 260Q393 266 393 270\" fill=\"none\" stroke=\"url(#flowing)\" stroke-width=\"4\" stroke-opacity=\".91\" stroke-linecap=\"round\"/><path d=\"M359 172Q359 184 368 195Q381 208 396 218Q413 235 395 260Q393 266 393 270\" fill=\"none\" stroke=\"#b5c7ad\" stroke-opacity=\".68\" stroke-width=\"1.55\" stroke-dasharray=\"9 4 2 13 3 10\" stroke-dashoffset=\"2\" stroke-linecap=\"round\"/></g>\n<path d=\"M385 251q3 3 4 6m1 1 3 8\" stroke=\"#bfc3b0\" opacity=\".41\" stroke-width=\"1.28\" fill=\"none\" stroke-linecap=\"round\"/>\n<ellipse id=\"leakwarm\" cx=\"393\" cy=\"270\" rx=\"9.5\" ry=\"4\" fill=\"#60847d\" opacity=\".57\"/>\n</g>\n<g id=\"wetwarm\">\n<g id=\"field-a\"><path d=\"M541 224 Q556 218 578 217 Q613 210 642 208L681 201Q702 208 706 225Q687 235 650 239L604 249Q568 250 541 229Z\" fill=\"#293331\" opacity=\".58\" style=\"mix-blend-mode:multiply\"/>\n<path d=\"M547 224q13 3 26 2t32-4m-38 13q17 5 38 0l36-8m-31 12q14 1 33-3l35-9m-33 12 29-5 18-6\" fill=\"none\" stroke=\"#a5ab86\" stroke-opacity=\".50\" stroke-width=\"2.1\" stroke-linecap=\"round\"/>\n<path d=\"M551 226q6 3 14 3l17-2 14 1m-27 9q11 2 24 0m31-6 18-4 17-2m17 4 12-3\" fill=\"none\" stroke=\"#425148\" stroke-opacity=\".64\" stroke-width=\"2\" stroke-linecap=\"round\"/></g>\n<g id=\"field-b\"><path d=\"M560 191L576 175Q606 168 633 166L663 163Q680 165 688 173L690 184Q673 192 645 192L597 202Q575 203 560 195Z\" fill=\"#293331\" opacity=\".58\" style=\"mix-blend-mode:multiply\"/>\n<path d=\"M564 189q22 2 43-4l40-8m-70 17q19 3 36-1l34-7m-13 5q17-2 29-5l18-5\" fill=\"none\" stroke=\"#a5ab86\" stroke-opacity=\".50\" stroke-width=\"2.1\" stroke-linecap=\"round\"/>\n<path d=\"M570 191q21 1 34-4m17 3 22-5 15-3m-45 10 16-3m31-4 15-4\" fill=\"none\" stroke=\"#425148\" stroke-opacity=\".64\" stroke-width=\"2\" stroke-linecap=\"round\"/></g>\n</g>\n<g id=\"pot\" transform=\"translate(393,277)\">\n <ellipse cy=\"10\" rx=\"25\" ry=\"7.2\" fill=\"#25241b\" opacity=\".53\"/><ellipse cy=\"9\" rx=\"19\" ry=\"4.4\" fill=\"#28231b\" opacity=\".45\"/>\n <path d=\"M-24-8Q-20 9 0 12Q20 9 24-8Z\" fill=\"url(#clay)\" stroke=\"#835e40\" stroke-width=\".9\"/>\n <ellipse cy=\"-8\" rx=\"24\" ry=\"6\" fill=\"#392d26\" stroke=\"#bf9e76\" stroke-width=\"1.7\"/>\n <g id=\"potwet\"><path d=\"M-21-7Q-13-11 0-11Q13-12 21-7Q7-2 0-2Q-10-2-21-7Z\" fill=\"#8bafa0\"/><path d=\"M-17-8q9-2 15-1m3 3q9 0 15-2\" fill=\"none\" stroke=\"#d9d9bd\" stroke-opacity=\".72\" stroke-width=\"1.35\" stroke-linecap=\"round\"/><path d=\"M-15-5q12 4 24 2\" fill=\"none\" stroke=\"#628279\" stroke-opacity=\".75\" stroke-width=\"1.15\"/></g>\n <path d=\"M11-13l4 10m1-9l4 9\" stroke=\"#6c4d32\" stroke-width=\"1.9\"/>\n</g>\n<rect id=\"afternoon-wash\" width=\"740\" height=\"370\" fill=\"#b47d4c\" opacity=\"0\"/><g id=\"wedge\" transform=\"translate(365,182)\"><path d=\"M-9-4l9-7 12 5-1 13-7 6-11-5z\" fill=\"#ac784b\" stroke=\"#c8a777\" stroke-width=\"1.2\"/><path d=\"M-4-1l9 5\" stroke=\"#6d4c32\" stroke-width=\"2\"/></g>\n<g id=\"slat\" transform=\"translate(412,195) rotate(-13)\"><path d=\"M-6-16h12v32H-6z\" fill=\"#d7ab69\" stroke=\"#60492c\"/><path id=\"slat-near\" d=\"M-4-10h7m-5 4h4\" stroke=\"#564120\" stroke-width=\"1.3\"/><path id=\"slat-far\" d=\"M-4 9h7m-5-4h4\" stroke=\"#564120\" stroke-width=\"1.3\"/></g>\n<g id=\"carry-trace\" transform=\"translate(557 287)\">\n  <ellipse cy=\"4\" rx=\"38\" ry=\"7\" fill=\"#152017\" opacity=\".47\"/>\n  <g fill=\"#9b784b\" stroke=\"#58452c\" stroke-width=\"1.4\"><path d=\"M-34-3Q-31 14-21 14Q-10 12-9-3Z\"/><path d=\"M9-4Q11 13 23 12Q34 11 35-4Z\"/></g>\n  <g fill=\"#335b50\" stroke=\"#c6a675\" stroke-width=\"1.2\"><ellipse cx=\"-21\" cy=\"-3\" rx=\"13\" ry=\"3.5\"/><ellipse cx=\"22\" cy=\"-4\" rx=\"13\" ry=\"3.5\"/></g>\n  <path d=\"M-27-5L-21-20L-15-5M15-5L22-20L29-5M-36-20Q0-15 36-20\" stroke=\"#a58a58\" stroke-width=\"2.6\" fill=\"none\" stroke-linecap=\"round\"/>\n  <path d=\"M-19 16q2 3 1 6m42-4q1 2 0 5\" stroke=\"#9acbb9\" fill=\"none\" stroke-width=\"1.5\"/>\n</g>\n<path id=\"pulse\" fill=\"none\" stroke=\"#cddbc6\" stroke-width=\"2.17\" stroke-linecap=\"round\" pathLength=\"100\" vector-effect=\"non-scaling-stroke\" aria-hidden=\"true\"/></svg><button class=\"bowl-spot\" data-do=\"bowl\" type=\"button\" aria-label=\"Kê bát dưới máng\" title=\"Kê bát dưới máng\"></button></div><div id=\"what\" role=\"status\" aria-live=\"polite\"></div></section>\n<p id=\"voice\" aria-live=\"polite\"></p>\n<div id=\"tools\"></div>\n";

export function openWater({modal, dispatch,getState,now=()=>new Date(),onClose}){
 const get=()=>vdWaterScene(getState(),now());
 let s=get();
 if(!s||getState().battle||getState().groveBattle)return;
 modal('<article class="vd-water">'+frame+'</article>');
 const root=document.querySelector('#dialog .vd-water');
 if(!root)return;
 root.querySelector('h1').id='vd-water-title';
 root.querySelector('h1').tabIndex=-1;
 root.setAttribute('aria-labelledby','vd-water-title');
 const q=sel=>root.querySelector(sel);
 const close=()=>{if(onClose)onClose();else root.closest('dialog')?.close()};
const word=(x,y)=>x?y:'';
const button=(id,text,opts='')=>'<button type="button" data-do="'+id+'" '+opts+'>'+text+'</button>';
const band=s=>'<p class="band">'+s+'</p>';
const turnDate=day=>Number.isInteger(day)?new Date(day*86400000).toISOString().slice(0,10).split('-').reverse().join('/'):'';
const head=()=>{q('header small').textContent='Thanh Trúc Lâm · '+(s.prior?(['return','quiet'].includes(s.phase)?'Dấu lượt làng đã lo':'Lượt nước thử tiếp theo'):'Máng dưới cầu');};
function painter(v){

 const reveal=(sel,cond)=>q(sel).classList.toggle('vhide',!cond);
 const cuploc=s.cup?'translate(393,277)':'translate(343,292)';
 q('#pot').setAttribute('transform',cuploc);
 reveal('#potwet',v.bowl==='wet'); reveal('#leak',v.surfaces.leak);reveal('#leakwarm',v.surfaces.leak);
 const frozen=s.phase==='return'||s.phase==='quiet';
 reveal('#farflow',v.surfaces.far);
 const residue=s.prior&&s.phase==='watch'?s.prior.next.field:0;
 // The channel meets the lower bed first. Keep the terrace edges and
 // plants in the painting, rather than using detached glowing ellipses.
 const filled=v.surfaces.wet?v.surfaces.plots:residue;
 reveal('#wetwarm',filled>0);
 reveal('#field-a',filled>=1);
 reveal('#field-b',filled>=2);
 q('#wetwarm').dataset.plots=String(filled);
 q('#wetwarm').style.opacity=!v.surfaces.wet&&residue>0?'.52':'1';
 reveal('#pot',s.phase==='watch'||s.phase==='done'||s.tool==='keepCup'&&!s.prior?.spate);
 reveal('#slat',s.tool==='keepMark'&&(!!s.prior||s.phase==='rest'));
 const note=s.prior?s.prior.note:(s.seen.includes('paired')?'paired':s.seen.includes('cup')?'cup':s.seen.includes('bank')?'bank':null);
 reveal('#slat-near',note==='paired'||note==='cup');
 reveal('#slat-far',note==='paired'||note==='bank');
 reveal('#carry-trace',s.answer==='carry'||frozen&&s.prior?.plan==='carry');

 q('#cloud').style.opacity='0'; // local case is not the map's weather
 const seated=s.answer==='seat'||(frozen&&s.prior?.plan==='seat');
 reveal('#wedge',s.phase==='watch'||seated);
 q('#wedge').setAttribute('transform',seated?'translate(365,182) rotate(-13)':'translate(341,194) rotate(28)');
 q('#wedge').dataset.position=seated?'in-channel':'on-bank';
 q('#afternoon-wash').setAttribute('opacity',s.phase==='done'?.105:0);
 q('#frame').dataset.stage=s.phase==='done'?'village-afternoon':s.phase;
 const touch=q('.bowl-spot');
 const label=s.cup?'Nhấc bát khỏi máng':'Kê bát dưới máng';
 touch.setAttribute('aria-label',label);touch.title=label;
 touch.style.left=s.cup?'53.11%':'46.35%';touch.style.top=s.cup?'74.86%':'78.92%';
 touch.hidden=s.phase!=='watch'||s.tick>=2||!!s.clockBack;
 const beat=s.tick+1;q('#frame').dataset.beat=['I','II','III','IV'][beat-1];
 q('#upstream').style.opacity=s.tick===0?'1':s.tick===1?'.76':'.49';
}
function runPulse(was){
 const pulse=q('#pulse');
 if(!('animate' in pulse)||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
 const v=visible(s),seg=v.bowl==='wet'?'Q359 184 368 195Q381 208 396 218Q413 235 395 257L393 269':
   v.far?'Q391 169 421 174T470 183Q508 192 523 207T547 223':'Q372 174 381 176';
 pulse.setAttribute('d','M218 142Q226 149 231 154T264 160Q312 159 334 163L360 172'+seg);
 pulse.getAnimations().forEach(a=>a.cancel());
 pulse.animate([
  {strokeDashoffset:100,opacity:0,offset:0},
  {strokeDashoffset:85,opacity:.8,offset:.18},
  {strokeDashoffset:7,opacity:.62,offset:.86},
  {strokeDashoffset:0,opacity:0}
 ],{duration:was<2?910:1120,easing:'cubic-bezier(.37,.22,.62,.82)'});
}
function paint(){
 const v=visible(s), real=s.prior?.next, p=s.phase;
 head();if(s.phase==='done')q('header small').textContent='Thanh Trúc Lâm · Lượt nước chiều';painter(v);
 let actions='',voices='',obs=waterNative(s,v).status;
 if(p==='watch'){
  voices=s.tick===0?(s.prior?('Luống còn dấu lượt làng vừa lo. '+(s.prior.plan==='seat'?'Miếng chèn đã được nhấc ra để thử lại.':'Nước thử mới vừa vào miệng máng.')):'Miếng chèn của Đào nằm bên chỗ máng rẽ. Đây mới là gáo thử; nước chia vào buổi chiều.'):
    v.far?'Bờ đất sẫm dần quanh mấy mầm nhỏ.':v.bowl==='wet'?'Một vệt xanh nằm lại trong đáy men.':'';
  actions=band('Nhìn khúc máng')+button('bowl',s.cup?'Nhấc bát khỏi máng':'Kê bát dưới máng',s.tick>=2?'disabled':'')+
    button('wait','Đợi một tiếng mõ',s.tick>=3?'disabled':'')+
    (v.canRetry?button('retry','Thử thêm một lượt nước'):'')+
    band('Lượt chia nước buổi chiều')+button('early','Mở máng sớm một tiếng mõ','data-soft')+
    button('seat','Đặt miếng chèn ở khúc rẽ','data-soft')+
    button('carry','Nhờ Lâm gánh nước · chậm chuyến cau','data-soft')+button('leave','Để người làng lo lượt này','data-soft');
 }else if(p==='done'){
  voices=s.answer==='carry'?'Đến lượt chiều, bên lối bờ đã có hai gàu nước.':s.answer==='seat'?'Đến lượt chiều, miếng chèn đã mắc vào khúc rẽ.':'Đã sang lượt nước chiều.';
  actions=s.prior?button('skip','Về phía bờ trúc'):band('Trước khi đi')+
    button('keepCup','Để bát ở chân máng','data-soft')+
    button('keepMark','Để thẻ dấu bên máng',s.seen.length?'data-soft':'data-soft disabled')+
    button('keepDry','Không để lại gì','data-soft');
 }else if(p==='rest'){
  voices=s.tool==='keepMark'&&s.seen.includes('paired')?'Hai đầu thẻ có vết mực riêng.':'';
  const turn=turnDate(s.nextDay);
  if(turn)voices+=(voices?' ':'')+'Lượt nước kế: buổi sớm '+turn+'.';
  actions=button('close','Rời bờ suối');
 }else if(p==='return'||p==='quiet'){
  voices=''; // Khi quay lại, caption waterNative đã ghi chiếc bát vắng; không lặp lại ở vùng lời kể.
  if(p==='return')actions=
    button('join','Xem máng trong lượt mới','data-soft')+button('skip','Đi tiếp');
  else actions=button('close','Rời bờ suối');
 }
 if(s.clockBack){voices='';obs='Ngày trên máy đã lùi. Chỉ xem được dấu cũ.';actions=button('close','Rời bờ suối');}
 q('#voice').textContent=voices;
 q('#voice').hidden=!voices;
 q('#what').textContent=obs;
 q('#tools').innerHTML=actions;
}

 let pending=false;
 root.addEventListener('click',async e=>{
  const control=e.target.closest('[data-do]');if(!control)return;
  const pick=control.dataset.do;
  if(pick==='skip'&&s.phase==='return'){close();return}
  if(pick==='close'){close();return}
  if(s.clockBack||pending||!control.isConnected)return;
  const beforeBeat=s.tick;
  pending=true;control.disabled=true;
  const handled=await dispatch({type:'vdWater',pick,rev:s.rev});
  pending=false;
  if(!root.isConnected)return;
  if(!handled){control.disabled=false;return}
  if(pick==='skip'){close();return}
  s=get();
  if(!s){close();return}
  paint();
  if(pick==='wait')runPulse(beforeBeat);
  (q('#tools [data-do="'+pick+'"]:not(:disabled)')??q('#tools button:not(:disabled)'))?.focus({preventScroll:true});
 });
 root.closest('dialog').scrollTop=0;
 paint();
 q('h1').focus({preventScroll:true});
}
