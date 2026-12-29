// Trang chạy thử. Mọi thao tác đi qua đúng bộ máy của game; phần Thế Cơ chỉ đọc kết quả rồi chen một câu vào chỗ sẵn có.
import {apply,fresh,validSave} from '../nen/game/engine.js';
import {current,shiftDay,today} from '../nen/game/tasks.js';
import {parseLines,dayName} from '../nen/game/doc-viec.js';
import {itemOf,leftToday,planDay,plannedDay,readDrafts} from '../nen/game/dong-ngay.js';
import {altIndexes,composer,dayBook,dayUI,draftMarkup} from '../nen/ui/dong-ngay.js';
import {esc} from '../nen/ui/markup.js';
import {buong,quan,vuaDoi} from '../engine/quan.js';
import {cham,docSo,ghiNoi,moSo,theoDoi} from '../engine/so-rieng.js';
import {loiMoiAI,soatAI} from '../engine/tang-ai.js';
import {MAU} from './so-mau.js';

const KHOA='the-co-ii-thu',$=document.getElementById('khung');
let s=null,r=moSo(),d=new Date(),noi=null,cho='nhin',loi='',ai=null,dangHoi=false;
let so=0;const id=()=>'t'+Date.now().toString(36)+(++so);
const ngay=()=>today(d),gioTu=(day,gio)=>{const [y,m,n]=day.split('-').map(Number),[h,p]=gio.split(':').map(Number);return new Date(y,m-1,n,h,p);};
const luu=()=>{try{localStorage.setItem(KHOA,JSON.stringify({s,r,d:d.getTime()}));}catch{/* chạy tiếp trong bộ nhớ */}};

function lam(a,go=[]){
  const truoc=s,x=apply(s,a,d,id);
  s=x.state;r=theoDoi(r,truoc,s,ngay(),go,plannedDay);
  return x;
}
// Nói ra câu nào thì ghi vào sổ riêng ngay lúc hiện.
const hien=(c,o)=>{noi=c;cho=o;if(c?.khoa)r=ghiNoi(r,c,ngay());};
const nhin=()=>hien(quan(s,d,r),'nhin');

function dungMau(m){
  s=apply(fresh(),{type:'create',name:'Thử',avatar:'Thanh Vân'},gioTu(m.so.map(x=>x[1]).sort()[0],'07:00'),id).state;r=moSo();noi=null;
  const viec=[],vid={},mid={};
  m.mucTieu.forEach((x,i)=>{viec.push([m.so.map(y=>y[1]).sort()[0],-1,i]);x[4].forEach(g=>viec.push([g[0],2,i,g[1]]));});
  m.so.forEach((x,i)=>{viec.push([x[1],0,i]);x[2].forEach(l=>viec.push([l[0],1,i,l[1]??'']));if(x[3])viec.push([x[3],3,i]);});
  viec.sort((a,b)=>a[0]<b[0]?-1:a[0]>b[0]?1:a[1]-b[1]);
  for(const [day,loai,i,x] of viec){
    d=gioTu(day,'12:00');
    try{
      if(loai===-1){const g=m.mucTieu[i];lam({type:'add',data:{title:g[0],field:'Kỷ luật',period:'long',priority:'Vừa',difficulty:1,mode:'count',target:g[2],unit:g[1],minutes:0,notes:'',description:'',start:'',due:g[3]??'',horizon:'custom'}});mid[i]=s.tasks.at(-1).id;}
      if(loai===0){const n=s.tasks.length;lam({type:'dayAdd',text:m.so[i][0]},[m.so[i][0]]);vid[i]=s.tasks.slice(n).map(t=>t.id);}
      if(loai===1)for(const v of vid[i]??[])if(s.tasks.find(t=>t.id===v)?.period==='once')lam({type:'dayMove',moves:[{id:v,to:x}]});
      if(loai===2)lam({type:'complete',id:mid[i],amount:x});
      if(loai===3)for(const v of vid[i]??[])lam({type:'complete',id:v,amount:1});
    }catch{/* một dòng lỗi thì bỏ dòng ấy */}
  }
  d=gioTu(m.toi,m.gio);if(d.getHours()<19)nhin();
}

const nutCo=(b,i)=>'<button type="button" data-co="'+i+'">'+esc(b.nhan)+'</button>';
const khungCo=c=>c?'<div class="co" role="status"><p>'+esc(c.cau)+'</p><div class="row-actions">'+(c.nut??[]).map(nutCo).join('')+'<button type="button" class="thoi" data-co="thoi">Thôi</button></div></div>':'';
function ve(){
  if(!s){
    $.innerHTML='<div class="dau"><h1>Dòng ngày biết lúc</h1><p>Cuốn sổ việc của Thiên Mệnh, chạy bằng bộ máy thật của trò chơi. Bạn chỉ ghi việc như thường. Phần lớn thời gian sổ im. Đôi khi nó nói một câu.</p><div class="chon">'+
      MAU.map((m,i)=>'<button type="button" data-trang="mau" data-i="'+i+'">'+esc(m.ten)+'</button>').join('')+'<button type="button" class="primary" data-trang="trong">Bắt đầu bằng sổ trống của bạn</button></div>'+
      '<label class="nut">Mở bản sao bản lưu<input class="sr-only" type="file" accept=".json,application/json" data-nap></label>'+(loi?'<p class="loi" role="alert">'+esc(loi)+'</p>':'')+
      '<p><small>Ba cuốn sổ đầu là sổ mẫu. Mọi thứ nằm trong trình duyệt này, tách khỏi bản lưu trò chơi.</small></p></div>';
    return;
  }
  const plan=planDay(s,d),x=buong(s,d,r,plan),gio=String(d.getHours()).padStart(2,'0')+':'+String(d.getMinutes()).padStart(2,'0');
  $.innerHTML='<div class="gio"><h1>Dòng ngày<small>'+esc(['Chủ nhật','Thứ Hai','Thứ Ba','Thứ Tư','Thứ Năm','Thứ Sáu','Thứ Bảy'][d.getDay()]+' '+d.getDate()+'/'+(d.getMonth()+1)+', '+gio)+'</small></h1>'+
    (d.getHours()<20?'<button type="button" data-trang="toi">Tới tối</button>':'')+'<button type="button" data-trang="mai">Sang sáng mai</button></div>'+
    composer(s,d,true)+(cho==='ghi'?khungCo(noi):'')+(loi?'<p class="loi" role="alert">'+esc(loi)+'</p>':'')+(cho==='doi'?khungCo(noi):'')+dayBook(s,d)+
    '<details class="chan"><summary>Về bản chạy thử</summary><p>Hai nút ở góc trên đẩy đồng hồ của bản thử. Đồng hồ tập trung bị tắt ở đây.</p><div class="row-actions">'+(ai?'<button type="button" data-trang="ai"'+(dangHoi?' disabled':'')+'>'+(dangHoi?'Đang đọc…':'Nhờ Claude đọc cả sổ một lần')+'</button>':'')+
    '<button type="button" data-trang="lai">Chọn sổ khác</button></div>'+(ai?'<p><small>Nút này gửi các dòng trong sổ tới Claude bằng tài khoản của bạn. Không bấm thì không gửi gì.</small></p>':'')+'</details>';
  // Đồng hồ tập trung cần giờ thật nên bản thử bỏ các nút ấy.
  for(const b of $.querySelectorAll('[data-action]'))if(['dayStart','dayStop','focusPause','focusResume','focusEnd','day-rest','edit','day-diary','day-tomorrow','day-open','day-steps','advance','nav'].includes(b.dataset.action))b.remove();
  if(cho==='nhin'&&noi)$.querySelector('.day-now')?.insertAdjacentHTML('afterend',khungCo(noi));
  // Lúc buông: câu đứng ngay cạnh nút để việc sang mai, trước khi bấm.
  const nut=$.querySelector('[data-action="day-rest-tomorrow"]');
  if(nut&&x){
    if(x.tru&&x.ids.length>1){nut.textContent='Để '+(x.ids.length-1)+' việc còn lại, giữ việc này';nut.dataset.tru=x.tru;}
    nut.closest('.row-actions').insertAdjacentHTML('beforebegin','<div class="co"><p>'+esc(x.cau)+'</p></div>');
    if(x.mat==='chay')nut.dataset.chay=x.khoa;
  }
  if(!$.querySelector('.day-now + .day-closing')&&!nut)for(const c of $.querySelectorAll('.day-closing .row-actions:empty'))c.remove();
  luu();
}
function doi(moves){
  lam({type:'dayMove',moves});
  hien(vuaDoi(s,r,moves.map(m=>m.id),d),'doi');
}
const thu=f=>{loi='';try{f();}catch(e){loi=e.message;}ve();};
const HANH={
  'day-move':b=>doi([{id:b.dataset.id,to:b.dataset.to==='today'?ngay():b.dataset.to==='tomorrow'?shiftDay(ngay(),1):b.dataset.to}]),
  'day-rest-tomorrow':b=>{if(b.dataset.chay)r=ghiNoi(r,{khoa:b.dataset.chay,mat:'chay'},ngay());const ids=leftToday(s,planDay(s,d)).filter(i=>i!==b.dataset.tru);if(ids.length)doi(ids.map(i=>({id:i,to:shiftDay(ngay(),1)})));},
  'day-relief':b=>{lam({type:'dayMove',moves:JSON.parse(b.dataset.moves)});hien(null,'nhin');},
  'day-move-all':b=>doi(s.tasks.filter(t=>t.period==='once'&&!current(s,t,d)&&itemOf(s,t.id)?.at==null&&plannedDay(s,t,ngay())&&plannedDay(s,t,ngay())<ngay()).map(t=>({id:t.id,to:b.dataset.to===''?'':ngay()}))),
  'day-first-next':b=>lam({type:'dayFirst',id:b.dataset.id,day:b.dataset.day}),
  'day-no-rest':()=>lam({type:'dayRest',today:false}),dayLate:b=>lam({type:'dayLate',end:Number(b.dataset.end)}),dayPace:b=>lam({type:'dayPace',on:b.dataset.on==='1'}),
  delete:b=>lam({type:'delete',id:b.dataset.id}),
  'day-edit':b=>{const t=s.tasks.find(t=>t.id===b.dataset.id);dayUI.text=r.dong[t.id]??t.title;lam({type:'delete',id:t.id});setTimeout(()=>$.querySelector('[data-day-line]')?.focus());},
  'day-alt':b=>{const x=b.dataset.source;if(!dayUI.alts.delete(x))dayUI.alts.add(x);}
};
function chamCo(k){
  const c=noi,b=c?.nut?.[k];
  if(c?.khoa)r=cham(r,{loai:'ket',khoa:c.khoa,la:k==='thoi'?'thoi':'lam'},ngay());
  noi=null;
  if(!b)return;
  if(b.lenh)lam(b.lenh);
  if(b.cham)r=cham(r,b.cham,ngay());
  if(b.ghi!==undefined||b.sua){dayUI.text=b.ghi??'';if(b.sua){const t=s.tasks.find(t=>t.id===b.sua);if(t?.period==='once')HANH['day-edit']({dataset:{id:t.id}});}setTimeout(()=>$.querySelector('[data-day-line]')?.focus());}
}
async function nhoAI(){
  const viec=s.tasks.filter(t=>t.period==='once').map(t=>{const k=r.gui[t.id];return {id:t.id,dong:r.dong[t.id]??t.title,ghi:t.created,lam:plannedDay(s,t,ngay()),xong:current(s,t,d)?k?.day??ngay():'',mo:!current(s,t,d)};}).filter(x=>x.mo||x.xong>=shiftDay(ngay(),-14));
  dangHoi=true;loi='';ve();
  try{
    const dap=await ai(loiMoiAI(viec,ngay(),String(d.getHours()).padStart(2,'0')+':'+String(d.getMinutes()).padStart(2,'0')),{cache:false}),c=soatAI(dap.text,viec,ngay());
    if(c)hien(c,'nhin');else loi='Claude đọc xong và không thấy điều gì đáng cắt ngang.';
  }catch{loi='Lần này chưa đọc được. Sổ vẫn dùng bình thường.';}
  dangHoi=false;ve();
}
$.addEventListener('click',e=>{
  const b=e.target.closest('button');if(!b)return;
  if(b.dataset.co!==undefined)return thu(()=>chamCo(b.dataset.co));
  const t=b.dataset.trang;
  if(t==='ai')return void nhoAI();
  if(t)return thu(()=>{
    if(t==='mau')dungMau(MAU[Number(b.dataset.i)]);
    if(t==='trong'){d=new Date();s=apply(fresh(),{type:'create',name:'Thử',avatar:'Thanh Vân'},d,id).state;r=moSo();noi=null;}
    if(t==='toi'){d=gioTu(ngay(),'20:30');hien(null,'nhin');}
    if(t==='mai'){d=gioTu(shiftDay(ngay(),1),'07:30');dayUI.undo=null;nhin();}
    if(t==='lai'){s=null;noi=null;dayUI.text='';try{localStorage.removeItem(KHOA);}catch{}}
    scrollTo(0,0);
  });
  const a=b.dataset.action;
  if(a)thu(()=>{
    // Bộ máy của game cần dấu bảo vệ cho thao tác hoàn tác; thao tác thường chỉ cần id.
    if(HANH[a])HANH[a](b);else lam({type:a,id:b.dataset.id,...(a==='complete'?{amount:1}:{})});
  });
});
$.addEventListener('submit',e=>{
  e.preventDefault();const o=$.querySelector('[data-day-line]'),text=o.value.trim();if(!text)return;
  dayUI.text=text;
  thu(()=>{
    const dong=parseLines(text,d).map(x=>x.source),n=new Set(s.tasks.map(t=>t.id));
    lam({type:'dayAdd',text,alts:altIndexes(text,d)},dong);
    dayUI.text='';dayUI.alts.clear();
    hien(quan(s,d,r,{luc:'ghi',ids:s.tasks.filter(t=>!n.has(t.id)).map(t=>t.id)}),'ghi');
  });
});
$.addEventListener('input',e=>{if(e.target.matches('[data-day-line]')){dayUI.text=e.target.value;const p=$.querySelector('[data-day-preview]');try{p.innerHTML=draftMarkup(s,dayUI.text,d);}catch{p.innerHTML='';}}});
$.addEventListener('keydown',e=>{if(e.key==='Enter'&&!e.shiftKey&&!e.isComposing&&e.target.matches('[data-day-line]')){e.preventDefault();e.target.form.requestSubmit();}});
$.addEventListener('change',e=>{
  if(e.target.matches('[data-day-end]'))thu(()=>lam({type:'dayClose',end:Number(e.target.value)}));
  if(e.target.matches('[data-day-rest]'))thu(()=>lam({type:'dayRest',rest:e.target.value?e.target.value.split(',').map(Number):false}));
  if(e.target.matches('[data-nap]'))e.target.files[0]?.text().then(t=>{loi='';try{const x=JSON.parse(t),b=x.state??x;if(!validSave(b))throw 0;s=structuredClone(b);r=moSo();d=new Date();nhin();}catch{loi='Tệp này không phải bản lưu hợp lệ của Thiên Mệnh.';}ve();});
});
try{const x=JSON.parse(localStorage.getItem(KHOA));if(x&&validSave(x.s)){s=x.s;r=docSo(x.r);d=new Date(x.d);}}catch{/* mở mới */}
ve();
// Tầng ba chỉ hiện khi nơi chạy có sẵn Claude. Không có thì mọi thứ khác vẫn đủ.
self.claude?.use?.('sample').then(f=>{if(f){ai=f;ve();}}).catch(()=>{});
