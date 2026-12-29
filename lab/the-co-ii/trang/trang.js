// Trang chạy thử. Mọi thao tác đi qua đúng bộ máy của game; phần Thế Cơ chỉ đọc kết quả rồi chen một câu vào chỗ sẵn có.
import {apply,fresh} from '../nen/game/engine.js';
import {decode} from '../nen/game/storage.js';
import {current,progressOf,shiftDay,today} from '../nen/game/tasks.js';
import {parseLines} from '../nen/game/doc-viec.js';
import {itemOf,leftToday,planDay,plannedDay} from '../nen/game/dong-ngay.js';
import {altIndexes,composer,dayBook,dayUI,draftMarkup} from '../nen/ui/dong-ngay.js';
import {esc} from '../nen/ui/markup.js';
import {duocNoi,quan} from '../engine/quan.js';
import {docSo,ghiKet,ghiNoi,moSo,theoDoi} from '../engine/so-rieng.js';
import {daHoi,loiMoiAI,nenHoi,soatAI,trichSo} from '../engine/tang-ai.js';
import {MAU} from './so-mau.js';

const KHOA='the-co-ii-thu',$=document.getElementById('khung');
let s=null,r=moSo(),d=new Date(),noi=null,loi='',tin='',ai=null,dangHoi=false,tuDoc=false;
let so=0;const id=()=>'t'+Date.now().toString(36)+(++so);
const ngay=()=>today(d),gioTu=(day,gio)=>{const [y,m,n]=day.split('-').map(Number),[h,p]=gio.split(':').map(Number);return new Date(y,m-1,n,h,p);};
const luu=()=>{try{localStorage.setItem(KHOA,JSON.stringify({s,r,d:d.getTime(),tuDoc}));}catch{/* chạy tiếp trong bộ nhớ */}};

function lam(a,go=[]){
  const truoc=s,x=apply(s,a,d,id);
  s=x.state;r=theoDoi(r,truoc,s,go);
  return x;
}
// Nói ra câu nào thì ghi vào sổ riêng ngay lúc hiện.
const hien=c=>{noi=c;if(c)r=ghiNoi(r,c,ngay());};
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
const khungCo=c=>c?'<div class="co" role="status"><p>'+esc(c.cau)+'</p><div class="row-actions">'+(c.nut??[]).map(nutCo).join('')+'<button type="button" class="thoi" data-co="thoi">Thôi</button></div></div>':'';
// Mục tiêu có số: trong trò chơi nằm ở trang khác, bản thử kèm một ngăn nhỏ để ghi buổi và sửa đích.
let mucMo=false;
const so2=(ten,nhan,gia,kieu,them='')=>'<label>'+nhan+'<input name="'+ten+'" type="'+kieu+'" value="'+esc(gia)+'" '+them+'></label>';
function nganDich(){
  const l=s.tasks.filter(t=>t.period==='long'&&t.target>1);
  return '<details class="day-shelf" data-muc'+(mucMo?' open':'')+'><summary>Mục tiêu dài <b>'+l.length+'</b></summary><ul class="dich">'+l.map(t=>'<li><strong>'+esc(t.title)+'</strong> <small>'+progressOf(s,t,d)+' trên '+t.target+' '+esc(t.unit??'')+'</small>'+
    '<form data-buoi="'+esc(t.id)+'">'+so2('n','Vừa làm thêm','','number','min="1" step="1" required')+'<button>Ghi buổi này</button></form>'+
    '<form data-dich="'+esc(t.id)+'">'+so2('due','Hạn',t.due??'','date')+'<button>Đổi hạn</button></form></li>').join('')+
    '<li><form data-them>'+so2('title','Mục tiêu mới','','text','class="dai" required maxlength="100" placeholder="Đọc xong cuốn sách"')+so2('target','Bao nhiêu','','number','min="2" step="1" required')+so2('unit','Đơn vị','','text','required maxlength="20" placeholder="trang"')+so2('due','Hạn','','date','required')+'<button>Thêm</button></form></li></ul></details>';
}
const dichMoi=o=>({title:o.title,field:'Kỷ luật',period:'long',priority:'Vừa',difficulty:1,mode:'count',target:Number(o.target),unit:o.unit,minutes:0,notes:'',description:'',start:'',due:o.due??'',horizon:'custom'});
function ve(){
  if(!s){
    $.innerHTML='<div class="dau"><h1>Dòng ngày biết lúc</h1><p>Cuốn sổ việc của Thiên Mệnh, chạy bằng bộ máy thật của trò chơi. Bạn chỉ ghi việc như thường. Phần lớn thời gian sổ im. Đôi khi nó nói một câu.</p><div class="chon">'+
      MAU.map((m,i)=>'<button type="button" data-trang="mau" data-i="'+i+'">'+esc(m.ten)+'</button>').join('')+'<button type="button" class="primary" data-trang="trong">Bắt đầu bằng sổ trống của bạn</button></div>'+
      '<label class="nut">Mở bản sao bản lưu<input class="sr-only" type="file" accept=".json,application/json" data-nap></label>'+(loi?'<p class="loi" role="alert">'+esc(loi)+'</p>':'')+
      '<p><small>Bốn cuốn sổ đầu là sổ mẫu. Mọi thứ nằm trong trình duyệt này, tách khỏi bản lưu trò chơi.</small></p></div>';
    return;
  }
  const gio=String(d.getHours()).padStart(2,'0')+':'+String(d.getMinutes()).padStart(2,'0');
  $.innerHTML='<div class="gio"><h1>Dòng ngày<small>'+esc(['Chủ nhật','Thứ Hai','Thứ Ba','Thứ Tư','Thứ Năm','Thứ Sáu','Thứ Bảy'][d.getDay()]+' '+d.getDate()+'/'+(d.getMonth()+1)+', '+gio)+'</small></h1>'+
    (d.getHours()<20?'<button type="button" data-trang="toi">Tới tối</button>':'')+'<button type="button" data-trang="mai">Sang sáng mai</button></div>'+
    composer(s,d,true)+(loi?'<p class="loi" role="alert">'+esc(loi)+'</p>':'')+dayBook(s,d)+nganDich()+
    '<details class="chan"'+(tin||dangHoi?' open':'')+'><summary>Về bản chạy thử</summary><p>Hai nút ở góc trên đẩy đồng hồ của bản thử. Đồng hồ tập trung bị tắt ở đây.</p>'+(tin?'<p role="status">'+esc(tin)+'</p>':'')+
    '<div class="row-actions">'+(ai?'<button type="button" data-trang="ai"'+(dangHoi?' disabled':'')+'>'+(dangHoi?'Đang đọc…':tuDoc?'Đọc lại ngay':'Nhờ Claude đọc sổ')+'</button>'+(tuDoc?'<button type="button" data-trang="thoiai">Thôi nhờ</button>':''):'')+
    '<button type="button" data-trang="lai">Chọn sổ khác</button></div>'+(ai?'<p><small>Nút này gửi các dòng việc, ngày và tiến độ tới Claude bằng tài khoản của bạn. Sau lần đầu, mỗi sáng sổ có đổi thì đọc lại một lần. Không bấm thì không gửi gì.</small></p>':'')+'</details>';
  // Đồng hồ tập trung cần giờ thật nên bản thử bỏ các nút ấy.
  for(const b of $.querySelectorAll('[data-action]'))if(['dayStart','dayStop','focusPause','focusResume','focusEnd','day-rest','edit','day-diary','day-tomorrow','day-open','day-steps','advance','nav'].includes(b.dataset.action))b.remove();
  // Câu nói đứng ngay dưới việc “Bây giờ”, chỗ mắt đang nhìn. Không có câu thì trang y hệt Dòng ngày.
  if(noi)$.querySelector('.day-now')?.insertAdjacentHTML('afterend',khungCo(noi));
  for(const c of $.querySelectorAll('.row-actions:empty'))c.remove();
  luu();
}
const doi=moves=>lam({type:'dayMove',moves});
const thu=f=>{loi='';try{f();}catch(e){loi=e.message;}ve();};
const HANH={
  'day-move':b=>doi([{id:b.dataset.id,to:b.dataset.to==='today'?ngay():b.dataset.to==='tomorrow'?shiftDay(ngay(),1):b.dataset.to}]),
  'day-rest-tomorrow':()=>doi(leftToday(s,planDay(s,d)).map(i=>({id:i,to:shiftDay(ngay(),1)}))),
  'day-relief':b=>doi(JSON.parse(b.dataset.moves)),
  'day-move-all':b=>doi(s.tasks.filter(t=>t.period==='once'&&!current(s,t,d)&&itemOf(s,t.id)?.at==null&&plannedDay(s,t,ngay())&&plannedDay(s,t,ngay())<ngay()).map(t=>({id:t.id,to:b.dataset.to===''?'':ngay()}))),
  'day-first-next':b=>lam({type:'dayFirst',id:b.dataset.id,day:b.dataset.day}),
  'day-no-rest':()=>lam({type:'dayRest',today:false}),dayLate:b=>lam({type:'dayLate',end:Number(b.dataset.end)}),dayPace:b=>lam({type:'dayPace',on:b.dataset.on==='1'}),
  delete:b=>lam({type:'delete',id:b.dataset.id}),
  'day-edit':b=>{const t=s.tasks.find(t=>t.id===b.dataset.id);dayUI.text=r.dong[t.id]??t.title;lam({type:'delete',id:t.id});setTimeout(()=>$.querySelector('[data-day-line]')?.focus());},
  'day-alt':b=>{const x=b.dataset.source;if(!dayUI.alts.delete(x))dayUI.alts.add(x);}
};
function chamCo(k){
  const c=noi,b=c?.nut?.[k];
  if(c)r=ghiKet(r,c.khoa,k==='thoi'?'thoi':'lam');
  noi=null;
  if(b?.lenh)lam(b.lenh);
  if(b?.sua){mucMo=true;setTimeout(()=>{const f=[...$.querySelectorAll('[data-dich]')].find(f=>f.dataset.dich===b.sua);f?.scrollIntoView({block:'center'});f?.elements.due.focus({preventScroll:true});});}
}
async function nhoAI(tuBam){
  const l=trichSo(s,r,d),n=ngay();
  if(!ai||!tuBam&&!nenHoi(r,l,n))return;
  dangHoi=tuBam;tin='';ve();
  try{
    const dap=await ai(loiMoiAI(l,n,String(d.getHours()).padStart(2,'0')+':'+String(d.getMinutes()).padStart(2,'0')),{cache:false}),c=soatAI(dap.text,l,n);
    tuDoc=true;
    if(n===ngay()&&s){
      r=daHoi(r,l,n);
      // Người chơi tự bấm thì trả lời ngay; tự đọc buổi sáng thì chịu luật mỗi ngày một câu.
      if(c&&(tuBam||duocNoi(r,c,n)))hien({...c,nut:[{nhan:'Được'}]});
      else if(tuBam)tin='Đã đọc cả sổ. Không có gì đáng cắt ngang.';
    }
  }catch{if(tuBam)tin='Lần này chưa đọc được. Sổ vẫn dùng như thường.';}
  dangHoi=false;ve();
}
$.addEventListener('click',e=>{
  const b=e.target.closest('button');if(!b)return;
  if(b.dataset.co!==undefined)return thu(()=>chamCo(b.dataset.co));
  const t=b.dataset.trang;
  if(t==='ai')return void nhoAI(true);
  if(t)return thu(()=>{
    tin='';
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
  if(f.dataset.buoi!==undefined){mucMo=true;return thu(()=>lam({type:'complete',id:f.dataset.buoi,amount:Number(x.n)}));}
  if(f.dataset.them!==undefined){mucMo=true;return thu(()=>lam({type:'add',data:dichMoi(x)}));}
  if(f.dataset.dich!==undefined){mucMo=true;return thu(()=>{const t=s.tasks.find(t=>t.id===f.dataset.dich);lam({type:'edit',id:t.id,data:{...t,due:x.due}});});}
  const o=$.querySelector('[data-day-line]'),text=o.value.trim();if(!text)return;
  dayUI.text=text;
  thu(()=>{
    const dong=parseLines(text,d).map(x=>x.source);
    lam({type:'dayAdd',text,alts:altIndexes(text,d)},dong);
    dayUI.text='';dayUI.alts.clear();
  });
});
$.addEventListener('input',e=>{if(e.target.matches('[data-day-line]')){dayUI.text=e.target.value;const p=$.querySelector('[data-day-preview]');try{p.innerHTML=draftMarkup(s,dayUI.text,d);}catch{p.innerHTML='';}}});
$.addEventListener('keydown',e=>{if(e.key==='Enter'&&!e.shiftKey&&!e.isComposing&&e.target.matches('[data-day-line]')){e.preventDefault();e.target.form.requestSubmit();}});
$.addEventListener('change',e=>{
  if(e.target.matches('[data-day-end]'))thu(()=>lam({type:'dayClose',end:Number(e.target.value)}));
  if(e.target.matches('[data-day-rest]'))thu(()=>lam({type:'dayRest',rest:e.target.value?e.target.value.split(',').map(Number):false}));
  if(e.target.matches('[data-nap]'))e.target.files[0]?.text().then(t=>{loi='';try{s=decode(t);r=moSo();d=new Date();nhin();tin='Bản sao này không giữ nguyên câu bạn đã gõ, chỉ giữ tên việc. Từ giờ sổ mới giữ.';}catch{loi='Tệp này không phải bản lưu hợp lệ của Thiên Mệnh.';}ve();});
});
try{const x=JSON.parse(localStorage.getItem(KHOA));if(x?.s){s=decode(JSON.stringify(x.s));r=docSo(x.r);d=new Date(x.d);tuDoc=x.tuDoc===true;}}catch{/* mở mới */}
ve();
// Tầng ba chỉ hiện khi nơi chạy có sẵn Claude. Không có thì mọi thứ khác vẫn đủ.
self.claude?.use?.('sample').then(f=>{if(f){ai=f;ve();}}).catch(()=>{});
