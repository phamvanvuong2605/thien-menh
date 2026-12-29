// Trang chạy thử. Mọi thao tác đi qua đúng bộ máy của game; phần Thế Cơ chỉ đọc kết quả rồi chen một câu vào chỗ sẵn có.
import {apply,fresh} from '../nen/game/engine.js';
import {decode} from '../nen/game/storage.js';
import {current,modeOf,progressOf,shiftDay,today} from '../nen/game/tasks.js';
import {parseLines} from '../nen/game/doc-viec.js';
import {itemOf,leftToday,planDay,plannedDay,shelves} from '../nen/game/dong-ngay.js';
import {altIndexes,composer,dayBook,dayUI,draftMarkup,editForm,editPreview} from '../nen/ui/dong-ngay.js';
import {esc} from '../nen/ui/markup.js';
import {conDung,duocNoi,quan,satHan} from '../engine/quan.js';
import {docSo,ghiKet,ghiNoi,moSo,theoDoi} from '../engine/so-rieng.js';
import {daHoi,loiMoiAI,nenHoi,soatAI,trichSo} from '../engine/tang-ai.js';
import {MAU} from './so-mau.js';

const KHOA='the-co-ii-thu',$=document.getElementById('khung');
let s=null,r=moSo(),d=new Date(),noi=null,mo='',sua='',phien=0,loi='',tin='',ai=null,dangHoi=false,tuDoc=false;
let so=0;const id=()=>'t'+Date.now().toString(36)+(++so);
const ngay=()=>today(d),gioTu=(day,gio)=>{const [y,m,n]=day.split('-').map(Number),[h,p]=gio.split(':').map(Number);return new Date(y,m-1,n,h,p);};
const luu=()=>{try{localStorage.setItem(KHOA,JSON.stringify({s,r,noi,d:d.getTime(),tuDoc}));}catch{/* chạy tiếp trong bộ nhớ */}};

function lam(a,go=[]){
  const truoc=s,x=apply(s,a,d,id);
  s=x.state;r=theoDoi(r,truoc,s,go);noi=conDung(s,d,noi,truoc);
  return x;
}
// Nói ra câu nào thì ghi vào sổ riêng ngay lúc hiện.
const hien=c=>{noi=c;mo='';if(c)r=ghiNoi(r,c,ngay());};
const nhin=()=>hien(quan(s,d,r));

function dungMau(m){
  s=apply(fresh(),{type:'create',name:'Thử',avatar:'Thanh Vân'},gioTu(m.so.map(x=>x[1]).sort()[0],'07:00'),id).state;r=moSo();noi=null;
  const viec=[],vid={},mid={};
  m.mucTieu.forEach((x,i)=>{viec.push([m.so.map(y=>y[1]).sort()[0],-1,i]);x[4].forEach(g=>viec.push([g[0],2,i,g[1]]));});
  m.so.forEach((x,i)=>{viec.push([x[1],0,i]);x[2].forEach(l=>viec.push([l[0],1,i,l[1]??'']));if(x[3])viec.push([x[3],3,i]);});
  viec.sort((a,b)=>a[0]<b[0]?-1:a[0]>b[0]?1:a[1]-b[1]);
  for(const [day,loai,i,x] of viec){
    d=gioTu(day,'12:00');
    try{
      if(loai===-1){const g=m.mucTieu[i];lam({type:'add',data:dichMoi({title:g[0],target:g[2],unit:g[1],due:g[3]})});mid[i]=s.tasks.at(-1).id;}
      if(loai===0){const n=s.tasks.length;lam({type:'dayAdd',text:m.so[i][0]},[m.so[i][0]]);vid[i]=s.tasks.slice(n).map(t=>t.id);}
      if(loai===1)for(const v of vid[i]??[])if(s.tasks.find(t=>t.id===v)?.period==='once')lam({type:'dayMove',moves:[{id:v,to:x}]});
      if(loai===2)lam({type:'complete',id:mid[i],amount:x});
      if(loai===3)for(const v of vid[i]??[])lam({type:'complete',id:v,amount:1});
    }catch{/* một dòng lỗi thì bỏ dòng ấy */}
  }
  d=gioTu(m.toi,m.gio);nhin();
}

const nutCo=(b,i)=>'<button type="button" data-co="'+i+'">'+esc(b.nhan)+'</button>';
// Ghi buổi hay đổi hạn thì mở đúng một ô ngay dưới câu, không bắt đi tìm chỗ khác.
const oGhi=t=>'<form data-buoi="'+esc(t.id)+'">'+so2('n','Vừa làm thêm bao nhiêu '+esc(t.unit||'phần')+'?','','number','min="1" step="1" required')+'<button>Ghi</button></form>';
const oHan=t=>'<form data-dich="'+esc(t.id)+'">'+so2('due','Hạn mới','','date','required')+'<button>Đổi hạn</button></form>';
const khungCo=c=>'<div class="co" role="status"><p>'+esc(c.cau)+'</p>'+(mo?(mo==='ghi'?oGhi:oHan)(s.tasks.find(t=>t.id===c.id)):'<div class="row-actions">'+(c.nut??[]).map(nutCo).join('')+'<button type="button" class="thoi" data-co="thoi">Thôi</button></div>')+'</div>';
// Mục tiêu có số: trong trò chơi nằm ở trang khác, bản thử kèm một ngăn nhỏ. Mỗi mục tiêu một dòng một ô; mục tiêu mới gõ bằng một câu.
let mucMo=false;
const so2=(ten,nhan,gia,kieu,them='')=>'<label>'+nhan+'<input name="'+ten+'" type="'+kieu+'" value="'+esc(gia)+'" '+them+'></label>',dm=x=>x?Number(x.slice(8))+'/'+Number(x.slice(5,7)):'';
function nganDich(){
  const l=s.tasks.filter(t=>t.period==='long'&&t.target>1);
  return '<details class="day-shelf" data-muc'+(mucMo?' open':'')+'><summary>Mục tiêu có số <b>'+l.length+'</b></summary><ul class="dich">'+l.map(t=>{
    const xong=current(s,t,d);
    return '<li><p><strong>'+esc(t.title)+'</strong> <small>'+progressOf(s,t,d)+' trên '+t.target+' '+esc(t.unit??'')+(t.due?', hạn '+dm(t.due):'')+(xong?', đã xong':'')+'</small></p>'+
      (xong?'':'<form data-buoi="'+esc(t.id)+'"><input name="n" type="number" min="1" step="1" required aria-label="Vừa làm thêm bao nhiêu '+esc(t.unit??'')+'" placeholder="Thêm '+esc(t.unit??'')+'"><button>Ghi</button></form>')+'</li>';}).join('')+
    '<li><form data-them><input name="cau" class="dai" required maxlength="120" aria-label="Mục tiêu mới" placeholder="Đọc 300 trang trước '+dm(shiftDay(ngay(),14))+'"><button>Thêm</button></form></li></ul></details>';
}
// "Đọc 300 trang trước 12/1": số đầu tiên là đích, chữ theo sau là đơn vị, hạn do bộ đọc của Dòng ngày tìm.
function docDich(cau){
  const x=parseLines(cau,d)[0],m=/(\d+)\s+(\p{L}+)/u.exec(cau);
  if(!m||Number(m[1])<2||!x?.due)throw Error('Hãy viết đủ bao nhiêu và hạn, như “Đọc 300 trang trước '+dm(shiftDay(ngay(),14))+'”.');
  return dichMoi({title:x.title.slice(0,100),target:m[1],unit:m[2],due:x.due});
}
const dichMoi=o=>({title:o.title,field:'Kỷ luật',period:'long',priority:'Vừa',difficulty:1,mode:'count',target:Number(o.target),unit:o.unit,minutes:0,notes:'',description:'',start:'',due:o.due??'',horizon:'custom'});
function ve(){
  // Vẽ lại không được giật con trỏ khỏi ô đang gõ.
  const o=document.activeElement,cho=o?.matches?.('.day-add [data-day-line]')?[o.selectionStart,o.selectionEnd]:null;
  veLai();
  if(cho){const m=$.querySelector('.day-add [data-day-line]');m?.focus({preventScroll:true});m?.setSelectionRange(...cho);}
}
function veLai(){
  if(!s){
    $.innerHTML='<div class="dau"><h1>Dòng ngày biết lúc</h1><p>Ghi việc của bạn. Khi có chuyện đáng nói, sổ sẽ nói.</p><div class="chon"><button type="button" class="primary" data-trang="trong">Mở sổ của tôi</button></div>'+
      '<h2>Xem thử sổ người khác</h2><div class="chon">'+MAU.map((m,i)=>'<button type="button" data-trang="mau" data-i="'+i+'">'+esc(m.ten)+'</button>').join('')+'</div>'+
      '<label class="nut">Mở tệp lưu từ Thiên Mệnh<input class="sr-only" type="file" accept=".json,application/json" data-nap></label>'+(loi?'<p class="loi" role="alert">'+esc(loi)+'</p>':'')+
      '<p><small>Những gì bạn ghi chỉ nằm trong trình duyệt này, tách khỏi trò chơi.</small></p></div>';
    return;
  }
  const gio=String(d.getHours()).padStart(2,'0')+':'+String(d.getMinutes()).padStart(2,'0');
  $.innerHTML='<div class="gio"><h1>Dòng ngày<small>'+esc(['Chủ nhật','Thứ Hai','Thứ Ba','Thứ Tư','Thứ Năm','Thứ Sáu','Thứ Bảy'][d.getDay()]+' '+d.getDate()+'/'+(d.getMonth()+1)+', '+gio)+'</small></h1><button type="button" data-trang="lai">Sổ khác</button>'+
    (d.getHours()<20?'<button type="button" data-trang="toi">Tối nay</button>':'')+'<button type="button" data-trang="mai">Sáng mai</button></div>'+
    composer(s,d,true)+(loi?'<p class="loi" role="alert">'+esc(loi)+'</p>':'')+dayBook(s,d)+nganDich()+
    (tin?'<p role="status" class="tin">'+esc(tin)+'</p>':'')+
    (ai?'<div class="chan"><button type="button" data-trang="ai"'+(dangHoi?' disabled':'')+'>'+(dangHoi?'Đang đọc…':tuDoc?'Đọc lại ngay':'Nhờ Claude đọc sổ')+'</button>'+(tuDoc?' <button type="button" data-trang="thoiai">Thôi nhờ</button>':'')+
      '<p><small>Gửi các dòng việc, ngày và tiến độ tới Claude bằng tài khoản của bạn. '+(tuDoc?'Mỗi sáng, sổ có đổi thì đọc lại một lần.':'Không bấm thì không gửi gì.')+'</small></p></div>':'');
  // Đồng hồ tập trung cần giờ thật nên bản thử bỏ các nút ấy.
  for(const b of $.querySelectorAll('[data-action]'))if(['dayStart','dayStop','focusPause','focusResume','focusEnd','day-rest','edit','day-diary','day-tomorrow','day-open','day-steps','advance','nav'].includes(b.dataset.action))b.remove();
  // Câu nói đứng ngay dưới việc “Bây giờ”, chỗ mắt đang nhìn. Không có câu thì trang y hệt Dòng ngày.
  if(noi)$.querySelector('.day-now')?.insertAdjacentHTML('afterend',khungCo(noi));
  // Việc sót lại mà sát hạn: Dòng ngày đã bày hàng ấy kèm các nút, chỉ thiếu cái hạn. Thêm đúng mấy chữ ấy và đưa lên đầu.
  const sat=satHan(s,d),hang=id=>[...$.querySelectorAll('.day-row,.day-shelf-row')].find(x=>[...x.querySelectorAll('[data-id]')].some(b=>b.dataset.id===id));
  for(const [id,luc] of Object.entries(sat).sort((a,b)=>a[1]===b[1]?0:a[1]==='nay'?1:-1)){const h=hang(id);h?.querySelector('small')?.insertAdjacentHTML('afterbegin','<b class="han">'+(luc==='nay'?'Hôm nay là hạn':'Mai là hạn')+'</b> · ');h?.parentElement.prepend(h);}
  // Sửa câu ghi: mở ngay tại hàng, bằng đúng biểu mẫu của Dòng ngày. Việc cũ chỉ đổi khi đã bấm Lưu.
  if(sua){const t=s.tasks.find(t=>t.id===sua),h=t&&hang(sua);if(h){h.innerHTML='<div class="sua">'+editForm(s,t,d)+'</div>';h.querySelector('[data-action=edit]')?.remove();}else sua='';}
  for(const c of $.querySelectorAll('.row-actions:empty'))c.remove();
  luu();
}
const doi=moves=>lam({type:'dayMove',moves});
const thu=f=>{loi='';tin='';try{f();}catch(e){loi=e.message;}ve();};
const HANH={
  'day-move':b=>doi([{id:b.dataset.id,to:b.dataset.to==='today'?ngay():b.dataset.to==='tomorrow'?shiftDay(ngay(),1):b.dataset.to}]),
  'day-rest-tomorrow':()=>doi(leftToday(s,planDay(s,d)).map(i=>({id:i,to:shiftDay(ngay(),1)}))),
  'day-relief':b=>doi(JSON.parse(b.dataset.moves)),
  'day-move-all':b=>doi(s.tasks.filter(t=>t.period==='once'&&!current(s,t,d)&&itemOf(s,t.id)?.at==null&&plannedDay(s,t,ngay())&&plannedDay(s,t,ngay())<ngay()).map(t=>({id:t.id,to:b.dataset.to===''?'':ngay()}))),
  'day-first-next':b=>lam({type:'dayFirst',id:b.dataset.id,day:b.dataset.day}),
  'day-no-rest':()=>lam({type:'dayRest',today:false}),dayLate:b=>lam({type:'dayLate',end:Number(b.dataset.end)}),dayPace:b=>lam({type:'dayPace',on:b.dataset.on==='1'}),
  delete:b=>lam({type:'delete',id:b.dataset.id}),
  'day-edit':b=>{sua=b.dataset.id;setTimeout(()=>$.querySelector('.sua textarea')?.focus());},close:()=>{sua='';},
  'day-held-done':()=>{for(const t of shelves(s,d).left.filter(t=>itemOf(s,t.id)?.at!=null&&modeOf(t)==='check'))lam({type:'dayDone',id:t.id});},
  'day-alt':b=>{const x=b.dataset.source;if(!dayUI.alts.delete(x))dayUI.alts.add(x);}
};
function chamCo(k){
  const c=noi,b=c?.nut?.[k];
  if(!c)return;
  r=ghiKet(r,c.khoa,k==='thoi'?'thoi':'lam');
  if(b?.ghi||b?.sua){mo=b.ghi?'ghi':'han';setTimeout(()=>$.querySelector('.co input')?.focus());return;}
  noi=null;
  if(b?.lenh)lam(b.lenh);
}
const doiSo=()=>{phien++;tuDoc=false;dangHoi=false;sua='';mucMo=false;};
async function nhoAI(tuBam){
  const l=trichSo(s,r,d),n=ngay();
  if(!ai||!tuBam&&!nenHoi(r,l,n))return;
  const p=phien,truoc=s;dangHoi=tuBam;tin='';if(tuBam)ve();
  try{
    const dap=await ai(loiMoiAI(l,n,String(d.getHours()).padStart(2,'0')+':'+String(d.getMinutes()).padStart(2,'0')),{cache:false}),c=soatAI(dap.text,l,n);
    if(p!==phien||!s)return;
    tuDoc=true;
    // Trong lúc chờ, sổ có thể đã khác: câu nói về việc đã xong, đã dời thì bỏ.
    if(n===ngay()){
      r=daHoi(r,l,n);
      // Người chơi tự bấm thì trả lời ngay; tự đọc buổi sáng thì chịu luật mỗi ngày một câu.
      if(c&&conDung(s,d,c,truoc)&&(tuBam||duocNoi(r,c,n)))hien({...c,nut:[{nhan:'Được'}]});
      else if(tuBam)tin='Đã đọc cả sổ. Không có gì đáng cắt ngang.';
    }
  }catch{if(p!==phien)return;if(tuBam)tin='Lần này chưa đọc được. Sổ vẫn dùng như thường.';}
  dangHoi=false;ve();
}
$.addEventListener('click',e=>{
  const b=e.target.closest('button');if(!b)return;
  if(b.dataset.co!==undefined)return thu(()=>chamCo(b.dataset.co));
  const t=b.dataset.trang;
  if(t==='ai')return void nhoAI(true);
  if(t)return thu(()=>{
    tin='';
    // Đổi sổ là hết lời đồng ý: đã cho đọc sổ mẫu không có nghĩa là cho đọc sổ thật.
    if(['mau','trong','lai'].includes(t))doiSo();
    if(t==='thoiai')tuDoc=false;
    if(t==='mau')dungMau(MAU[Number(b.dataset.i)]);
    if(t==='trong'){d=new Date();s=apply(fresh(),{type:'create',name:'Thử',avatar:'Thanh Vân'},d,id).state;r=moSo();noi=null;}
    if(t==='toi'){d=gioTu(ngay(),'20:30');nhin();}
    if(t==='mai'){d=gioTu(shiftDay(ngay(),1),'07:30');dayUI.undo=null;nhin();if(tuDoc&&!noi)setTimeout(()=>nhoAI(false));}
    if(t==='lai'){s=null;noi=null;dayUI.text='';try{localStorage.removeItem(KHOA);}catch{}}
    if(t!=='thoiai')scrollTo(0,0);
  });
  const a=b.dataset.action;
  if(a)thu(()=>{
    // Bộ máy của game cần dấu bảo vệ cho thao tác hoàn tác; thao tác thường chỉ cần id.
    if(HANH[a])HANH[a](b);else lam({type:a,id:b.dataset.id,...(a==='complete'?{amount:1}:{})});
  });
});
$.addEventListener('submit',e=>{
  e.preventDefault();
  const f=e.target,x=Object.fromEntries(new FormData(f));
  // Ghi hỏng thì câu và ô vẫn còn đó để sửa; ghi được thì câu đã xong việc.
  const trongCo=Boolean(f.closest('.co')),ghi=a=>{if(!trongCo)mucMo=true;thu(()=>{lam(a());if(trongCo)noi=null;});};
  if(f.dataset.buoi!==undefined)return ghi(()=>({type:'complete',id:f.dataset.buoi,amount:Number(x.n)}));
  if(f.dataset.them!==undefined)return ghi(()=>({type:'add',data:docDich(x.cau)}));
  if(f.dataset.dich!==undefined)return ghi(()=>{if(x.due<=ngay())throw Error('Hạn mới phải sau hôm nay.');const t=s.tasks.find(t=>t.id===f.dataset.dich);return {type:'edit',id:t.id,data:{...t,due:x.due}};});
  if(f.dataset.form==='day-edit'){
    const id=f.dataset.id,text=String(x.text).trim();
    return thu(()=>{lam({type:'dayEdit',id,text,alt:dayUI.alts.has(text),...(f.dataset.open==='true'?{keepDay:''}:{})});r.dong[id]=text.slice(0,300);sua='';});
  }
  const o=f.querySelector('[data-day-line]'),text=o?.value.trim();if(!text)return;
  dayUI.text=text;
  thu(()=>{
    const dong=parseLines(text,d).map(x=>x.source);
    lam({type:'dayAdd',text,alts:altIndexes(text,d)},dong);
    dayUI.text='';dayUI.alts.clear();
  });
});
$.addEventListener('input',e=>{if(e.target.closest('.sua')){e.target.form.querySelector('[data-day-preview]').innerHTML=editPreview(e.target.value,d);return;}if(e.target.matches('[data-day-line]')){dayUI.text=e.target.value;const p=$.querySelector('[data-day-preview]');try{p.innerHTML=draftMarkup(s,dayUI.text,d);}catch{p.innerHTML='';}}});
$.addEventListener('keydown',e=>{if(e.key==='Enter'&&!e.shiftKey&&!e.isComposing&&e.target.matches('[data-day-line]')){e.preventDefault();e.target.form.requestSubmit();}});
$.addEventListener('change',e=>{
  if(e.target.matches('[data-day-end]'))thu(()=>lam({type:'dayClose',end:Number(e.target.value)}));
  if(e.target.matches('[data-day-rest]'))thu(()=>lam({type:'dayRest',rest:e.target.value?e.target.value.split(',').map(Number):false}));
  if(e.target.matches('[data-nap]'))e.target.files[0]?.text().then(t=>{loi='';try{const moi=decode(t);doiSo();s=moi;r=moSo();d=new Date();nhin();tin='Bản sao này không giữ nguyên câu bạn đã gõ, chỉ giữ tên việc. Từ giờ sổ mới giữ.';}catch{loi='Tệp này không phải bản lưu hợp lệ của Thiên Mệnh.';}ve();});
});
try{const x=JSON.parse(localStorage.getItem(KHOA));if(x?.s){s=decode(JSON.stringify(x.s));r=docSo(x.r);d=new Date(x.d);tuDoc=x.tuDoc===true;if(x.noi&&r.noi.at(-1)?.khoa===x.noi.khoa&&!r.noi.at(-1).ket)noi=conDung(s,d,x.noi,s);}}catch{/* mở mới */}
ve();
// Tầng ba chỉ hiện khi nơi chạy có sẵn Claude. Không có thì mọi thứ khác vẫn đủ.
self.claude?.use?.('sample').then(f=>{if(f){ai=f;ve();}}).catch(()=>{});
