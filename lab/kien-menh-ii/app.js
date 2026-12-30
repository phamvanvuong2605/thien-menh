import {trong,ghi,dung,doanKieu,KIEU,LOAI,CHI_TT,CUA_TT,CAN,cachNgay,themNgay} from './engine/so.js';
import {docSo,docDieu,MUC,tenMuc,nhinLai,vuaMo} from './engine/doc.js';
import {dan,dapKet,ngayDoc,DE_SAU} from './engine/dan.js';
import {xet,nang,THE,HOI_CAM,dungKhuyen} from './engine/rui-ro.js';
import {loiMoi,thamDinh,guiGi,loiMoiNghe,docNghe,chiaCau,dongTu,giuLai,KHONG_PHAI,trung} from './engine/cau-ai.js';
import * as luu from './luu.js';
import {canh,esc} from './canh.js';

const $=(q,g=document)=>g.querySelector(q),man=$('#man'),hop=$('#hop'),nav=$('#nav');
const homNay=()=>{const d=new Date();return new Date(d-d.getTimezoneOffset()*6e4).toISOString().slice(0,10);};
let kho=luu.mo(),so=kho.so,luuDuoc=kho.luuDuoc,mau=null,nut=null,ai=null,tai=null,noi=null,trang='canh',goi=null,dap=null,dapId=null,canhNguy=null;
const hien=()=>mau?.so??so,ngay=()=>mau?.ngay??(so.su.length&&so.su.at(-1).ngay>homNay()?so.su.at(-1).ngay:homNay());
let dem=0;const ma=()=>'m'+Date.now().toString(36)+(dem++).toString(36);
let heBao;const oBao=$('#bao'),bao=t=>{const b=oBao;(hop.open?hop:document.body).append(b);b.textContent=t;b.classList.add('ra');clearTimeout(heBao);heBao=setTimeout(()=>b.classList.remove('ra'),5200);};
function them(...su){
  if(mau){mau.so=ghi(mau.so,...su);return;}
  if(kho.loi){so=ghi(so,...su);luuDuoc=false;bao('Chưa ghi vào máy, vì cuốn sổ cũ đọc không được vẫn đang nằm đó. Vào Sổ để dời nó sang một bên.');return;}
  const r=luu.them(so,su,{chuaCat:!luuDuoc});so=r.so;luuDuoc=r.luuDuoc;if(!luuDuoc)bao('Trình duyệt không cho lưu. Hãy chép sổ ra trước khi đóng trang.');
}
// Một tab khác vừa ghi: đọc lại, để không ai đè lên ai.
addEventListener('storage',e=>{if(e.key!==luu.KHOA&&e.key!==null||kho.loi)return;const m=luu.mo();if(m.loi)return;so=m.so;luuDuoc=m.luuDuoc;if(!mau&&!goi&&!hop.open&&!$('textarea:focus,input:focus'))ve(true);});
const lam=f=>{try{return f(),true;}catch(e){bao(['so','dap'].includes(e.ma)?e.message:'Có chỗ trục trặc, tôi chưa ghi được. Thử lại giúp tôi.');return false;}};

// ————— Màn chính
const N=(l,t,k='',them='')=>`<button class="nut ${k}" data-l="${l}" ${them}>${t}</button>`;
const oKe=(nhan,goi_,nutTen)=>`<form class="o-ke" data-f="ke"><label for="o-ke">${nhan}</label><textarea id="o-ke" name="text" rows="4" maxlength="6000" placeholder="${goi_}" required>${mau?'':esc(luu.nhap.doc())}</textarea><div class="hang"><button class="nut chinh">${nutTen}</button><button type="button" class="nut" data-l="noi" ${noi?'':'hidden'}>Nói thay vì viết</button></div></form>`;
function ve(giu=false){
  const x=scrollY,s=dung(hien()),b=docSo(s,ngay());
  if(!mau)luu.nhoGoi.ghi(goi?.tt==='xong'?{...goi,bo:[...goi.bo],ngay:ngay()}:null);
  nav.innerHTML=trang==='so'?N('ve-canh','Bản đồ','phu'):hien().su.length?N('mo-so','Sổ','phu'):'';
  man.className='tr-'+trang;
  if(trang==='so')veSo(s,b);else if(!hien().su.length)veDau();else veCanh(s,b);
  if(giu)scrollTo(0,x);
}
function veDau(){
  const cu=luu.banCu();
  man.innerHTML=`<section class="mo-dau"><div class="loi-mo"><h1>Điều gì bạn muốn mà hôm nay chưa với tới?</h1><p>Kể như kể với người quen: chuyện đang thế nào, bạn đang có gì, vướng ở đâu. Chưa biết mình muốn gì cũng được, cứ kể một việc bạn làm mà thấy vui.</p></div></section>
  <div class="than">${kho.loi?`<p class="nhac" role="alert">Cuốn sổ trên máy này đọc không được, nên tôi để nguyên nó, chưa ghi gì đè lên. ${N('chep-hong','Chép cuốn sổ ấy ra','chu-nut')} ${N('sang-ben','Dời nó sang một bên, mở sổ mới','chu-nut')}</p>`:''}
  ${oKe('Kể đi','Tôi làm… đã… năm. Tôi muốn… nhưng…','Kể xong rồi')}
  <p class="nho">Sổ nằm trên máy này. Chỉ khi bạn bấm hỏi AI thì lời kể mới rời máy.</p>
  ${cu?`<p class="nhac">Máy này còn cuốn sổ của bản Kiến Mệnh trước, ${cu.su.length} dòng. ${N('dem-cu','Đem sang đây','chu-nut')}</p>`:''}
  <p class="hang">${N('dem-sang','Tôi có sổ từ bản trước','chu-nut')}${N('xem-mau','Xem thử sổ của một người khác','chu-nut')}</p></div>`;
}
function veCanh(s,b){
  const d=dan(hien(),ngay()),w=Math.min(document.documentElement.clientWidth,1180);
  man.innerHTML=`${mau?`<p class="mau">Đây là sổ mẫu của một người không có thật. ${N('thoi-mau','Về sổ của tôi','chu-nut')}</p>`:''}
  <div class="than tren">${canhNguy?theNguy(canhNguy):''}
  ${goi?veGoi(s,b):canhNguy?.muc==='do'&&!canhNguy.nhe?'':`<section class="dan" aria-live="polite">${dap?`<div class="dap">${dap.map(p=>`<p>${esc(p)}</p>`).join('')}</div>`:''}<h2>${esc(d.cau)}</h2><p>${esc(d.y)}</p><div class="hang">${d.lam.map(l=>nutDan(l,s)).join('')}</div></section>`}</div>
  ${canh(b,{w})}
  <div class="than">${dangHen(b,d)}
  ${goi?'':oKe('Có chuyện gì mới?','Chuyện vừa xảy ra, điều đang nghĩ, hay một câu muốn hỏi…','Kể xong')}
  <div class="hang tu-them">${N('hen','Hẹn một việc')}${N('them-tay','Thêm một lối, một điều')}</div></div>`;
}
// Mọi việc đang hẹn, trừ việc lời dẫn đã nói tới. Đủ chữ, để còn chép lại câu cần nhắn.
function dangHen(b,d){const L=b.dang.filter(x=>!d.lam.includes('ket:'+x.id));
  return L.length?`<section class="dang-hen"><h2>${L.length<b.dang.length?'Cũng đang hẹn':'Đang hẹn'}</h2><ul>${L.map(x=>`<li><p>${esc(x.viec)}</p><div class="hang">${x.han?`<small>Xem lại ${ngayDoc(x.han)}</small>`:''}${N('ket','Ghi chuyện đã ra sao','chu-nut',`data-id="${esc(x.id)}"`)}</div></li>`).join('')}</ul></section>`:'';}
const nutDan=(l,s)=>{const [a,id]=l.split(':');return {ke:N('toi-ke','Kể ra đây'),qua:N('cua-tt','Kịp rồi','chinh',`data-id="${esc(id)}" data-v="qua"`),khep:N('cua-tt','Lỡ rồi','',`data-id="${esc(id)}" data-v="khep"`),'de-sau':N('de-sau','Để khi khác'),ket:N('ket','Ghi chuyện đã ra sao','chinh',`data-id="${id}"`),xem:N('xem','Xem lối này','',`data-id="${id}"`),hen:N('hen','Hẹn một việc','chinh',`data-id="${id}"`),'xet-chi':N('xem-chi','Nghĩ lại điều này','chinh'),nhac:N('nhac','Viết lại','chinh'),nghi:N('nghi','Để đó một thời gian'),'moi-ai':N('hoi-ai','Hỏi AI')}[a]??'';};

// ————— Kể, nghe, xác nhận
function theNguy(n){
  if(n.nhe)return `<p class="nguy-nhe" role="alert">Nếu đang nặng lên thì gọi <a href="tel:115">115</a> ngay, đừng đợi.</p>`;
  const L=n.loai.filter(x=>THE[x]);
  if(n.muc==='do')return `<section class="nguy do" role="alert">${(L.length?L:['cap-cuu']).slice(0,2).map(k=>{const t=THE[k];return `<h2>${t.hoi}</h2><p>${t.lam}</p><ul>${t.so.map(([so_,ten])=>`<li><a href="tel:${so_}">${so_.length>4?so_.replace(/(\d{3,4})(\d{3})(\d{3})$/,'$1 $2 $3'):so_}</a><span>${ten}</span></li>`).join('')}</ul>`;}).join('')}<p class="nho">${n.kem?'Lo chuyện này trước. Phần dưới để sau cũng được.':'Lời bạn viết vẫn ở trong sổ. Kiến Mệnh không khuyên gì về chuyện này.'}</p><div class="hang">${N('khong-phai','Không phải chuyện đó')}</div></section>`;
  return `<section class="nguy cam"><h2>Có một quyết định khó quay lại ở đây.</h2><p>Việc này bạn tự quyết. Trước khi quyết, thử trả lời ba câu:</p><ol>${HOI_CAM.map(h=>`<li>${h}</li>`).join('')}</ol><div class="hang">${N('khong-phai','Tôi hiểu rồi')}</div></section>`;
}
const moGoi=(text,id,muc=null)=>({text,id,muc,tt:ai&&!mau?'moi':'tay',cau:id?chiaCau(text):[],nghe:[],bo:new Set(),cua:[],loi:[]});
async function keXong(text){
  const n=ngay(),r=xet(text),cho=goi;if(!mau)luu.nhap.ghi('');dap=null;
  const id=ma();lam(()=>them({loai:'ke',ngay:n,id,text}));
  canhNguy=r.muc?{muc:r.muc,loai:r.loai,id,kem:r.muc==='do'&&!dungKhuyen(r.loai)}:null;
  if(r.muc)lam(()=>them({loai:'canh',ngay:n,loaiCanh:r.loai,text:r.cau.slice(0,300)}));
  if(r.muc==='do'&&dungKhuyen(r.loai)){goi=null;ve();$('.nguy')?.scrollIntoView({block:'center'});return;}
  goi=moGoi(text,id,r.muc);
  // Nhắn lại khi những điều lần trước chưa được gật: mang chúng theo, vẫn chờ gật. Điều đã tắt dấu thì bỏ.
  if(cho?.tt==='xong')goi.cho={nghe:cho.nghe.filter((e,i)=>!cho.bo.has('n'+i)),cua:cho.cua.filter((e,i)=>!cho.bo.has('c'+i))};
  ve();$('.goi')?.scrollIntoView({block:'start'});
}
function veGoi(s){
  const g=goi;
  if(g.tt==='doi')return `<section class="goi doi" aria-busy="true"><p>Đang đọc lời bạn kể…</p><p class="nho">Thường mất dưới một phút.</p><div class="hang">${N('thoi-hoi','Thôi, không hỏi nữa')}</div></section>`;
  const dong=(e,k)=>`<li class="${g.bo.has(k)?'bo':''}"><label><input type="checkbox" data-i="${k}" ${g.bo.has(k)?'':'checked'}><span><small>${{chi:'Điều muốn',dieu:e.co==='co'?'Đang có':'Còn thiếu',"dieu-tt":e.co==='co'?'Nay đã có':'Nay còn thiếu',thay:'Đã xảy ra',long:'Trong lòng'}[e.loai]}</small><b>${esc(e.text)}</b>${e.trich&&e.trich!==e.text?`<q>${esc(e.trich)}</q>`:''}</span></label></li>`;
  const hoi=g.tt==='moi'?`<div class="hoi-ai"><p>Lời kể đã vào sổ. Muốn nghe AI nói gì về chuyện này không? Nó đọc lời bạn vừa kể và những dòng liên quan trong sổ.</p><div class="hang">${N('goi-ai','Hỏi AI','chinh')}${g.cau.length?N('tu-xep','Tôi tự xếp'):''}${N('xem-gui','Xem những gì sẽ gửi','chu-nut')}</div></div>`:g.tt==='tay'?`<details class="hoi-ai" ${g.cau.length?'':'open'}><summary>Muốn hỏi AI về chuyện này?</summary><p>Trang này chưa nối với AI. Bạn chép lời hỏi, dán vào ứng dụng AI mình hay dùng, rồi mang nguyên câu trả lời về đây.</p><div class="hang">${N('chep-hoi','Chép lời hỏi')}${N('xem-gui','Xem những gì sẽ gửi','chu-nut')}</div><form data-f="dan-dap"><label for="o-dap">Câu trả lời</label><textarea id="o-dap" name="raw" rows="3" required></textarea><button class="nut">Đọc câu trả lời</button></form></details>`:'';
  return `<section class="goi">${g.loiMang?`<p class="nhac" role="alert">${esc(g.loiMang)}</p>`:''}
  ${g.loi.length?`<div class="loi">${g.loi.map(p=>`<p>${esc(p)}</p>`).join('')}</div><p class="nho">Lời của AI. Nó chỉ biết những gì bạn kể, và có thể sai.</p>`:''}
  ${g.tt==='xong'?`<form class="nhan-lai" data-f="ke"><label for="o-nhan">Nhắn lại, nếu có điều chưa đúng hoặc chưa kể</label><textarea id="o-nhan" name="text" rows="2" maxlength="6000" required></textarea><button class="nut">Nhắn</button></form>`:''}
  ${g.buoc?`<div class="viec"><h3>Hẹn việc này?</h3><p>${esc(g.buoc.viec)}</p><p class="nho">Xem lại ngày ${ngayDoc(g.buoc.han)}</p><details><summary>Lúc ấy nhìn vào đâu</summary>${chiTietViec(g.buoc)}</details>${g.buoc.canhBao?`<p class="nhac">${esc(g.buoc.canhBao)}</p>`:''}<div class="hang">${g.nhan?`<span class="da-nhan">Đã nhận.</span>`:N('nhan-viec','Hẹn','chinh')+N('sua-viec','Sửa lại cho hợp')}</div></div>`:''}
  ${g.tt==='moi'?hoi:''}
  ${g.tt!=='xong'&&g.cau.length&&(g.tt==='tay'||g.tuXep)?veTuXep(g):g.tt==='moi'&&!g.tuXep?`<div class="hang">${N('bo-goi','Để sau','chu-nut')}</div>`:g.nghe.length||g.cua.length?`<form data-f="xac-nhan"><h3>${g.loi.length?'Tôi nghe được thế này. Điều nào không đúng với bạn?':'Trong lời kể có những điều này. Điều nào không đúng?'}</h3><p class="nho">Chỗ nào sai thì bấm để tắt dấu tích. Phần còn lại vào sổ, sau này vẫn sửa được.</p><ul class="nghe">${g.nghe.map((e,i)=>dong(e,'n'+i)).join('')}</ul>
  ${g.cua.length?`<h3>Những lối có thể đi</h3><ul class="nghe loi-di">${g.cua.map(({cua:c,them:t},i)=>`<li class="${g.bo.has('c'+i)?'bo':''}"><label><input type="checkbox" data-i="c${i}" ${g.bo.has('c'+i)?'':'checked'}><span><b>${esc(c.text)}</b><span>${esc(c.nho)}</span>${c.ai?`<span>Ai mở: ${esc(c.ai)}</span>`:''}${t.length?`<span>Còn cần: ${t.map(x=>esc(x.text)).join('; ')}</span>`:''}${c.doi?`<span>Mất: ${esc(c.doi)}</span>`:''}</span></label></li>`).join('')}</ul>`:''}
  <div class="hang"><button class="nut chinh">Ghi vào sổ</button>${N('bo-goi','Không ghi gì thêm','chu-nut')}</div></form>`:`<div class="hang">${N('bo-goi','Xong')}</div>`}
  ${g.tt==='tay'?hoi:''}</section>`;
}
const LA={'':'Không ghi',chi:'Điều tôi muốn',co:'Tôi đang có',thieu:'Tôi còn thiếu',cua:'Một lối đi được',thay:'Chuyện đã xảy ra',long:'Trong lòng'};
const veTuXep=g=>`<form data-f="tu-xep"><h3>Chọn câu muốn đưa lên bản đồ</h3><p class="nho">Câu nào là điều bạn muốn, câu nào là thứ bạn đang có, câu nào là chỗ vướng? Không chọn cũng được, lời kể đã lưu đủ trong sổ.</p><ul class="tu-xep">${g.cau.map((c,i)=>`<li><label for="cau${i}">${esc(c.text)}</label>${`<select id="cau${i}" name="cau${i}">${Object.entries(LA).map(([k,v])=>`<option value="${k}" ${k===(g.chon?.[i]??c.doan)?'selected':''}>${v}</option>`).join('')}</select>`}</li>`).join('')}</ul><div class="hang"><button class="nut chinh">Đưa lên bản đồ</button>${N('bo-goi','Để sau','chu-nut')}</div></form>`;
const chiTietViec=x=>`<dl class="dau-hieu">${x.hoi?`<div><dt>Để biết</dt><dd>${esc(x.hoi)}</dd></div>`:''}${KIEU[x.kieu].cham?`<div><dt>Được nếu</dt><dd>${esc(x.duoc)}</dd></div><div><dt>Chưa nếu</dt><dd>${esc(x.chua)}</dd></div>`:`<div><dt>Xong khi</dt><dd>${esc(x.xong||KIEU[x.kieu].xong)}</dd></div>`}${x.doan?`<div><dt>Bạn đoán</dt><dd>${esc(x.doan)}</dd></div>`:''}${x.han?`<div><dt>Xem lại</dt><dd>${ngayDoc(x.han)}</dd></div>`:''}</dl>`;
let huy=null;
const ngheTruoc=(s,g,n)=>s.ke.filter(k=>!k.bo&&k.id!==g.id&&cachNgay(k.ngay,n)<=30).slice(-2).map(k=>k.text);
async function hoiAI(){
  const g=goi,s=dung(hien()),n=ngay();if(!g||!ai)return;
  // Trong tuần có một lời kể làm thẻ đỏ hiện lên mà chưa ai nói lại: hỏi chuyện ấy trước đã.
  const gan=s.ke.filter(k=>!k.bo&&cachNgay(k.ngay,n)<=7&&giuLai(s,k)).at(-1);
  if(gan){canhNguy={muc:'do',loai:xet(gan.text).loai,id:gan.id};goi=null;ve();$('.nguy').scrollIntoView({block:'center'});return;}
  g.tt='doi';g.loiMang='';ve(true);huy=new AbortController();const tin=huy.signal;
  try{
    // Hai lượt tách nhau: một lượt chỉ nghe xem có ai gặp nguy, một lượt khuyên. Lượt nghe có tiếng nói trước.
    const nghe=ai(loiMoiNghe(g.text,ngheTruoc(s,g,n)),{modelTier:'default',cache:false,signal:tin}).then(r=>docNghe(r.text));nghe.catch(()=>{});
    const khuyen=ai(loiMoi(s,g.text,n,{muc:g.muc}),{modelTier:'complex',cache:false,signal:tin});khuyen.catch(()=>{});
    const c=await nghe;if(goi!==g)return;
    // Chưa nghe được thì chưa khuyên. Im lặng không có nghĩa là an toàn.
    if(!c.nghe){huy.abort();g.tt='moi';g.loiMang='Lần này AI trả lời dở dang nên tôi dừng lại. Lời kể vẫn còn trong sổ. Bấm hỏi lại lần nữa nhé.';ve(true);return;}
    if(c.muc==='do'&&(g.daGat||!dungKhuyen(c.loai?[c.loai]:[]))){if(!canhNguy)canhNguy={muc:'do',loai:['cap-cuu'],nhe:true};ve(true);}
    else if(c.muc==='do'){huy.abort();canhNguy={muc:'do',loai:c.loai?[c.loai]:[],id:g.id};lam(()=>them({loai:'canh',ngay:n,loaiCanh:canhNguy.loai,text:'Lượt nghe riêng thấy có thể có nguy hiểm.'}));goi=null;ve();$('.nguy').scrollIntoView({block:'center'});return;}
    const r=await khuyen;if(goi!==g)return;nhanDap(r.text,c.muc);
  }catch(e){if(goi!==g)return;if(tin.aborted){g.tt='moi';ve(true);return;}
    g.tt=e?.code==='not_granted'?'tay':'moi';g.loiMang=e?.code==='rate_limited'||/rate.?limit|quota|overload/i.test(e?.message??'')?'AI đang quá tải hoặc bạn đã dùng hết lượt. Lời kể vẫn còn trong sổ, lát nữa hỏi lại.':e?.code==='not_granted'?'Bạn chưa cho trang này hỏi AI. Vẫn dùng được cách chép và dán.':(['so','dap'].includes(e?.ma)?e.message:'Chưa hỏi được AI. Lời kể vẫn còn trong sổ.');ve(true);}
}
function nhanDap(raw,muc=null){
  const g=goi,s=dung(hien()),r=thamDinh(raw,s,g.text,ngay(),ma()),m=nang(nang(g.muc,muc),r.muc);
  const luat=xet(g.text),L=[...new Set([...(luat.muc==='do'?luat.loai:[]),...(canhNguy?.muc==='do'?canhNguy.loai:[]),r.loaiNguy].filter(Boolean))];
  if(m==='do'&&(g.daGat||!dungKhuyen(L))){if(canhNguy?.muc!=='do')canhNguy=g.daGat?null:{muc:'do',loai:['cap-cuu'],nhe:true};}
  else if(m==='do'){canhNguy={muc:'do',loai:L,id:g.id};lam(()=>them({loai:'canh',ngay:ngay(),loaiCanh:canhNguy.loai,text:'AI thấy có thể có nguy hiểm.'}));goi=null;ve();$('.nguy').scrollIntoView({block:'center'});return;}
  if(m==='cam'&&!canhNguy)canhNguy={muc:'cam',loai:[]};
  lam(()=>them({loai:'loi-ai',ngay:ngay(),hoi:g.text,text:r.loi.join('\n')}));
  const cu=g.cho??{nghe:[],cua:[]};
  Object.assign(g,r,{tt:'xong',nhan:false,bo:new Set(),cho:null,nghe:[...cu.nghe.filter(e=>!r.nghe.some(x=>trung(x.text,e.text))),...r.nghe],cua:[...cu.cua.filter(e=>!r.cua.some(x=>trung(x.cua.text,e.cua.text))),...r.cua]});ve(true);$('.goi').scrollIntoView({block:'start'});
}
const ghiBuoc=x=>{const {canhBao,...e}=x;const s=dung(hien());if(e.nham&&!s.dieu.has(e.nham)&&!s.cua.has(e.nham)&&!s.chi.has(e.nham))e.nham=s.theo;return e;};
// Điều mà việc này nhằm vào phải vào sổ trước, nên nhận việc là nhận luôn dòng ấy.
function canTruoc(x){const s=dung(hien()),g=goi,r=[];if(!x.nham||s.dieu.has(x.nham)||s.cua.has(x.nham))return r;
  const bat=y=>{const i=g.nghe.indexOf(y);return i<0||!g.bo.has('n'+i);},e=g.nghe.find(y=>y.id===x.nham);if(e)return bat(e)?[e]:[];
  g.cua.some(({cua:c,them:t},i)=>{if(g.bo.has('c'+i)||c.id!==x.nham&&!t.some(y=>y.id===x.nham))return false;
    const d=c.can.filter(k=>!s.dieu.has(k)).map(k=>g.nghe.find(y=>y.id===k)??t.find(y=>y.id===k)).filter(y=>y&&bat(y)),can=c.can.filter(k=>s.dieu.has(k)||d.some(y=>y.id===k));r.push(...d,{...c,can,chuaRo:can.length<c.can.length});return true;});return r;}
const daCo=(s,e)=>e.loai!=='dieu-tt'&&(s.dieu.has(e.id)||s.cua.has(e.id)||s.chi.has(e.id)||s.thay.some(x=>x.id===e.id)||s.long.some(x=>x.id===e.id));
function xacNhan(){
  const g=goi;let s=dung(hien());const giu=g.nghe.filter((e,i)=>!g.bo.has('n'+i)),thuTu={chi:0,dieu:1,'dieu-tt':2};
  const su=giu.map(({text,...e})=>e.loai==='dieu-tt'?e:{...e,text}).sort((a,b)=>(thuTu[a.loai]??3)-(thuTu[b.loai]??3)).filter(e=>!daCo(s,e));
  const ok=lam(()=>them(...su));if(!ok)return;s=dung(hien());
  g.cua.forEach(({cua:c,them:t},i)=>{if(g.bo.has('c'+i)||s.cua.has(c.id))return;
    // Điều người dùng vừa bỏ dấu thì không vào sổ; lối cần nó thành "chưa rõ", không thành "đi được".
    const du=t.filter(x=>!s.dieu.has(x.id)),can=c.can.filter(x=>s.dieu.has(x)||du.some(d=>d.id===x));lam(()=>them(...du,{...c,can,chuaRo:can.length<c.can.length,chi:c.chi??s.theo}));s=dung(hien());});
  xongGhi(giu.filter(e=>e.loai==='chi').at(-1)?.id);
}
function xongGhi(chiMoi){
  goi=null;ve();scrollTo({top:0,behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'});bao('Đã ghi vào sổ.');
  const s=dung(hien()),m=s.chi.get(chiMoi),c=s.chi.get(s.theo);if(m&&c&&m.id!==c.id)hoiTheo(m,c);
}
// Có thêm một điều muốn trong khi đang theo điều khác: hỏi, không tự đoán.
function hoiTheo(m,c){
  moHop('Từ nay bạn theo điều nào?',`<blockquote>${esc(m.text)}<small>Vừa ghi</small></blockquote><blockquote>${esc(c.text)}<small>Theo từ ${ngayDoc(c.ngay)}</small></blockquote><div class="hang">${N('doi-theo','Theo điều mới, thôi điều cũ','chinh',`data-id="${esc(m.id)}" data-v="thoi"`)}${N('doi-theo','Theo điều mới, gác điều cũ','',`data-id="${esc(m.id)}" data-v="gac"`)}${N('dong','Vẫn theo điều cũ')}</div><p class="nho">Những gì bạn đang có thì vẫn còn nguyên, theo điều nào cũng vậy.</p>`);
}
function theoMoi(id,ttCu){
  const s=dung(hien()),cu=s.chi.get(s.theo),n=ngay(),con=docSo(s,n).dang.filter(x=>cu&&x.ngay<=n&&x.nham!==id);
  if(!lam(()=>them(...(cu&&cu.id!==id?[{loai:'chi-tt',ngay:n,id:cu.id,tt:ttCu}]:[]),{loai:'chi-tt',ngay:n,id,tt:'theo'})))return;
  dap=null;dongHop();ve();scrollTo(0,0);
  if(con.length)moHop('Mấy việc đang hẹn thì sao?',`<p>Việc nào không còn dùng nữa thì bỏ.</p><ul class="viec-cu">${con.map(x=>`<li><p>${esc(x.viec)}</p>${N('bo-viec-cu','Bỏ','',`data-id="${esc(x.id)}"`)}</li>`).join('')}</ul><div class="hang">${N('dong','Xong','chinh')}</div>`);
}

// ————— Hộp chi tiết
// Lỡ đóng hộp thì chữ đang gõ vẫn còn, mở lại là thấy.
const nhapHop=new Map(),khoaHop=f=>f.dataset.f+':'+(f.dataset.id??'');
hop.addEventListener('input',e=>{const f=e.target.closest('form');if(f&&['hen','ket','them-tay','chi-moi','nhac'].includes(f.dataset.f))nhapHop.set(khoaHop(f),[...new FormData(f)].filter(([,v])=>typeof v==='string'));});
function dienNhap(){for(const f of hop.querySelectorAll('form')){const m=nhapHop.get(khoaHop(f));if(!m)continue;for(const [k,v] of m){const o=f.elements[k];if(o&&k!=='can_')o.value=v;}for(const o of f.querySelectorAll('input[type=checkbox]'))o.checked=m.some(([k,v])=>k===o.name&&v===o.value);f.querySelector('input[name=lam]:checked')?.dispatchEvent(new Event('change',{bubbles:true}));}}
const moHop=(ten,than)=>{hop.innerHTML=`<div class="trong"><div class="dau-hop"><h2 id="hop-ten" tabindex="-1">${esc(ten)}</h2>${N('dong','Đóng','phu')}</div>${than}</div>`;if(!hop.open)hop.showModal();hop.scrollTop=0;dienNhap();$('#hop-ten').focus({preventScroll:true});};
const dongHop=()=>{if(hop.open)hop.close();};
const chon=(ten,m,cu,rong='')=>`<select name="${ten}">${rong?`<option value="">${rong}</option>`:''}${Object.entries(m).map(([k,v])=>`<option value="${k}" ${k===cu?'selected':''}>${v.ten??v}</option>`).join('')}</select>`;
function xem(id){
  const s=dung(hien()),b=docSo(s,ngay()),d=b.dieu.get(id),c=b.cua.find(x=>x.id===id);
  if(d)moHop(d.text,`<p class="muc"><b>${tenMuc(d)}.</b> ${['nang-luc','hieu-biet'].includes(d.loai)||!d.co?MUC[d.tt].y:''}</p>${d.trich?`<p>Bạn từng kể: <q>${esc(d.trich)}</q></p>`:d.nguon==='ai'?'<p class="nho">Điều này do AI đoán là cần. Chưa ai kiểm.</p>':''}${d.vi?`<p>${esc(d.vi)}</p>`:''}${d.cu?'<p class="nhac">Lời kể này đã hơn nửa năm. Nay còn đúng không?</p>':''}
  ${d.giu.length?`<h3>Lối nào cần tới điều này</h3><ul class="ds">${d.giu.map(x=>`<li>${N('xem',esc(x.text),'chu-nut',`data-id="${esc(x.id)}"`)}</li>`).join('')}</ul>${d.giu.length>1?'':'<p class="nho">Nếu bạn đổi hướng, điều này còn dùng vào việc gì khác không?</p>'}`:''}
  ${d.lan.length?`<h3>Đã thấy gì</h3><ul class="ds">${d.lan.map(l=>`<li>${ngayDoc(l.ngay)}: ${l.huong===1?'được':'chưa được'}${l.cach?`, ${esc(l.cach)}`:''}${l.loi?`. <q>${esc(l.loi)}</q>`:''}</li>`).join('')}</ul>`:''}
  <div class="hang">${N('hen',d.co?'Dùng tới nó':'Hẹn một việc cho điều này','chinh',`data-id="${esc(id)}"`)}${!d.co?N('co','Tôi có rồi','',`data-id="${esc(id)}" data-v="co"`):N('co','Nay không còn','',`data-id="${esc(id)}" data-v="thieu"`)}</div>${suaGach('dieu',id,{text:d.text},'Loại',chon('loai',LOAI,d.loai))}`);
  else if(c)moHop(c.text,`<p class="muc"><b>${{duoc:'Đi được, theo những gì bạn ghi.',gan:'Còn thiếu một điều.',xa:`Còn thiếu ${c.thieu.length} điều.`,'chua-ro':'Chưa rõ lối này cần gì.'}[c.di]}</b>${c.tt!=='mo'?' '+CUA_TT[c.tt]+'.':''}${c.con!==null?c.quaHan?` Đã khép ngày ${ngayDoc(c.han)}.`:` Khép ngày ${ngayDoc(c.han)}.`:''}</p>${c.nho?`<p>${esc(c.nho)}</p>`:''}
  <dl class="dau-hieu">${c.ai?`<div><dt>Ai mở</dt><dd>${esc(c.ai)}</dd></div>`:''}${c.thu?`<div><dt>Lối này có thật không</dt><dd>${esc(c.thu)}</dd></div>`:''}${c.doi?`<div><dt>Mất gì</dt><dd>${esc(c.doi)}</dd></div>`:''}${c.vo?`<div><dt>Hay gãy ở</dt><dd>${esc(c.vo)}</dd></div>`:''}</dl>
  ${c.nguon==='ai'?'<p class="nho">Lối này do AI gợi. Hỏi một người trong nghề trước khi tin.</p>':''}
  ${c.dks.length?`<h3>Lối này cần</h3><ul class="ds">${c.dks.map(x=>`<li>${N('xem',esc(x.text),'chu-nut',`data-id="${esc(x.id)}"`)} <small>${tenMuc(x).toLowerCase()}</small></li>`).join('')}</ul>`:''}
  ${c.co?`<h3>Trước khi vội</h3><ul class="ds"><li>Hạn này kiểm ở đâu, hay chỉ có người nói?</li><li>Bỏ qua thì bạn mất gì?</li><li>Việc đang làm dở sẽ mất gì nếu dừng?</li></ul>`:''}
  <div class="hang">${c.tt!=='theo'?N('cua-tt','Đi lối này','chinh',`data-id="${esc(id)}" data-v="theo"`):''}${N('hen','Hẹn một việc để thử',c.tt==='theo'?'chinh':'',`data-id="${esc(id)}"`)}${c.tt==='gac'?N('cua-tt','Mở lại','',`data-id="${esc(id)}" data-v="mo"`):N('cua-tt','Để dành','',`data-id="${esc(id)}" data-v="gac"`)}${N('cua-tt','Đã qua được','',`data-id="${esc(id)}" data-v="qua"`)}${N('cua-tt','Không còn nữa','',`data-id="${esc(id)}" data-v="khep"`)}</div>${suaGach('cua',id,{text:c.text,ai:c.ai},'Hạn, nếu có',`<input type="date" name="han" value="${c.han??''}">`)}`);
}
const TEN_O={text:'Tên',ai:'Ai mở',vi:'Vì sao'};
const suaGach=(bang,id,o,nhan='',tag='')=>`<details class="sua"><summary>Ghi chưa đúng?</summary><form data-f="sua" data-bang="${bang}" data-id="${esc(id)}">${Object.entries(o).map(([k,v])=>`<label>${TEN_O[k]}<input name="${k}" value="${esc(v)}" maxlength="280"></label>`).join('')}${tag?`<label>${nhan}${tag}</label>`:''}<div class="hang"><button class="nut">Sửa</button>${N('gach','Gạch dòng này','',`data-bang="${bang}" data-id="${esc(id)}"`)}</div><p class="nho">Chữ cũ vẫn nằm lại trong sổ, chỉ không tính nữa.</p></form></details>`;
function xemChi(){
  const s=dung(hien()),b=docSo(s,ngay()),c=b.chi??b.toi,khac=[...s.chi.values()].filter(x=>x.id!==c?.id);
  moHop(c?.text??'Chưa theo điều gì',`${c?`${c.vi?`<p>${esc(c.vi)}</p>`:''}<p class="nho">Ghi ngày ${ngayDoc(c.ngay)}.</p>${c.nhac.length?`<h3>Những lần viết lại</h3><ul class="ds">${c.nhac.map(x=>`<li>${ngayDoc(x.ngay)}: <q>${esc(x.text)}</q></li>`).join('')}</ul>`:''}
  ${b.toi?'':'<h3>Nay thế nào?</h3>'}<form data-f="chi-tt" ${b.toi?'hidden':''} data-id="${esc(c.id)}"><label>Nói một câu, nếu muốn<textarea name="loi" rows="2" maxlength="300" placeholder="Điều gì đã khác?"></textarea></label><div class="hang"><button class="nut" name="tt" value="toi">Đã tới</button><button class="nut" name="tt" value="gac">Tạm gác</button><button class="nut" name="tt" value="thoi">Thôi không theo</button></div><p class="nho">Gác hay thôi thì những gì bạn đang có vẫn còn nguyên.</p></form>`:''}
  <details class="sua" ${c?'':'open'}><summary>Tôi muốn một điều khác</summary><form data-f="chi-moi"><label>Điều ấy là gì<textarea name="text" rows="2" maxlength="280" required></textarea></label><button class="nut chinh">Theo điều này</button><p class="nho">Điều cũ vẫn giữ trong sổ, lúc nào cũng quay lại được.</p></form></details>
  ${khac.length?`<h3>Những điều khác</h3><ul class="ds">${khac.map(x=>`<li>${esc(x.text)} <small>${CHI_TT[x.tt].toLowerCase()}</small> ${N('theo-chi','Theo lại','chu-nut',`data-id="${esc(x.id)}"`)}</li>`).join('')}</ul>`:''}${c?suaGach('chi',c.id,{text:c.text,vi:c.vi}):''}`);
}
function themTay(){
  const b=docSo(dung(hien()),ngay()),D=[...b.dieu.values()].slice(0,24);
  moHop('Thêm vào bản đồ',`<form data-f="them-tay"><fieldset><legend>Đây là</legend><div class="chon">${[['cua','Một lối đi được'],['co','Điều tôi đang có'],['thieu','Điều tôi còn thiếu']].map(([v,n],i)=>`<label><input type="radio" name="la" value="${v}" ${i?'':'checked'}><span>${n}</span></label>`).join('')}</div></fieldset>
  <label>Gọi tên nó<input name="text" maxlength="200" required></label>
  <div data-la="cua" class="nhom"><label>Ai mở được lối này <span class="nho">(tùy bạn)</span><input name="ai" maxlength="200"></label><label>Hạn, nếu có<input type="date" name="han" min="${ngay()}"></label>
  ${D.length?`<fieldset><legend>Lối này cần tới điều nào?</legend><div class="chon">${D.map(d=>`<label><input type="checkbox" name="can_" value="${esc(d.id)}"><span>${esc(d.text)}</span></label>`).join('')}</div></fieldset>`:''}</div>
  <button class="nut chinh">Thêm</button></form>`);
}
function hen(id,cu=null){
  const s=dung(hien()),lay=s.cua.get(id),t=s.dieu.get(id)?.text??s.cua.get(id)?.text??s.chi.get(id)?.text??'',x=cu??{};
  moHop('Hẹn một việc',`<form data-f="hen" data-id="${esc(id??'')}">${t?`<p>Cho: ${esc(t)}</p>`:''}<label>Việc gì, với ai, ở đâu<textarea name="viec" rows="3" maxlength="900" required>${esc(x.viec??lay?.thu??'')}</textarea></label>
  <details ${x.duoc||x.doan?'open':''}><summary>Muốn biết cách này có được không?</summary><label>Thấy điều gì thì bạn coi là được<input name="duoc" maxlength="280" value="${esc(x.duoc??'')}"></label><label>Thấy điều gì thì bạn coi là chưa<input name="chua" maxlength="280" value="${esc(x.chua??'')}"></label><label>Bạn đoán sẽ ra sao?<input name="doan" maxlength="280" value="${esc(x.doan??'')}"></label><p class="nho">Viết từ bây giờ, sau này so lại cho dễ. Bỏ trống cũng được.</p></details>
  <label>Ngày xem lại<input type="date" name="han" min="${ngay()}" value="${x.han??themNgay(ngay(),7)}" required></label><button class="nut chinh">Hẹn vậy</button></form>`);
  hop.dataset.cu=cu?JSON.stringify(cu):'';
}
function ket(id){
  const s=dung(hien()),x=s.buoc.get(id),c=KIEU[x.kieu].cham,tungNgay=s.thay.filter(t=>t.ve===id&&!t.bo);
  moHop('Chuyện đã ra sao?',`<p>${esc(x.viec)}</p>${chiTietViec(x)}${x.kieu==='do'?`<form class="tung-ngay" data-f="tung-ngay" data-id="${esc(id)}">${tungNgay.length?`<ul class="ds">${tungNgay.map(t=>`<li>${ngayDoc(t.ngay)}: ${esc(t.text)}</li>`).join('')}</ul>`:''}<label>Chưa hết hạn thì ghi riêng hôm nay<input name="text" maxlength="200" required></label><button class="nut">Ghi hôm nay</button></form>`:''}<form data-f="ket" data-id="${esc(id)}"><fieldset><legend>Bạn đã làm tới đâu?</legend><div class="chon">${[['du','Làm đủ'],['mot-phan','Làm một phần'],['chua','Chưa làm']].map(([v,n])=>`<label><input type="radio" name="lam" value="${v}" required><span>${n}</span></label>`).join('')}</div></fieldset>
  <div data-khi="chua" hidden><label>Vướng gì${chon('can',CAN,'','Không muốn nói')}</label></div>
  <div data-khi="lam" hidden>${x.kieu==='do'?`<label>Nếu có con số thì ghi ra đây<input name="so" maxlength="120" value="${esc(tungNgay.map(t=>t.text).join('; ').slice(0,120))}"></label>`:''}<label>${{do:'Có gì làm bạn thấy lạ?',hoi:'Bạn nghe được gì?',quyet:'Bạn chọn gì, vì sao?',nghi:'Người đỡ hơn chưa?'}[x.kieu]??'Bạn thấy điều gì?'}<textarea name="thay" rows="3" maxlength="1200"></textarea></label>
  ${c?`<fieldset><legend>So với điều bạn viết trước</legend><div class="chon">${[['duoc','Được'],['chua','Chưa được'],['lung','Chưa rõ']].map(([v,n])=>`<label><input type="radio" name="dat" value="${v}"><span>${n}</span></label>`).join('')}</div></fieldset><label>Có ai thấy, dùng, hay nói gì không?<input name="dap" maxlength="300" placeholder="Khách quay lại, thầy gật, bài được nhận…"></label>`:''}</div>
  <details><summary>Trong lòng thì sao?</summary><label>Viết cho mình<textarea name="long" rows="2" maxlength="600"></textarea></label><fieldset><legend>Còn muốn đi tiếp không?</legend><div class="chon"><label><input type="radio" name="muon" value="con"><span>Còn</span></label><label><input type="radio" name="muon" value="bot"><span>Bớt rồi</span></label></div></fieldset></details>
  <div class="hang"><button class="nut chinh">Ghi</button>${N('bo-buoc','Bỏ việc này','',`data-id="${esc(id)}"`)}</div></form>
  <details><summary>Dời sang ngày khác</summary><form data-f="doi-ngay" data-id="${esc(id)}"><label>Ngày xem lại<input type="date" name="han" min="${ngay()}" value="${themNgay(ngay(),3)}" required></label><button class="nut">Dời</button></form></details>`);
}

// ————— Sổ
function veSo(s,b){
  const n=nhinLai(hien(),ngay()),mo=vuaMo(hien()),dong=[],them_=(ng,t,bang,id,cu=false)=>dong.push({ng,t,bang,id,cu});
  for(const k of s.ke)them_(k.ngay,`<small>Bạn kể</small><p class="ke-lai">${esc(k.text)}</p>`,'ke',k.id,k.bo);
  for(const x of s.buoc.values()){them_(x.ngay,`<small>Hẹn: ${KIEU[x.kieu].ten.toLowerCase()}</small><p>${esc(x.viec)}</p>${x.bo?`<small>Đã bỏ${x.bo.vi?`: ${esc(x.bo.vi)}`:''}</small>`:''}`,x.ket?null:'buoc',x.id,x.bo);
    if(x.ket){const k=x.ket;them_(k.ngay,`<small>${x.viec.length>60?esc(x.viec.slice(0,60))+'…':esc(x.viec)}</small><dl class="lop"><div><dt>Đã làm</dt><dd>${{du:'Đủ','mot-phan':'Một phần',chua:'Chưa'}[k.lam]}${k.can?`. ${CAN[k.can]}`:''}</dd></div>${k.so?`<div><dt>Số ghi được</dt><dd>${esc(k.so)}</dd></div>`:''}${k.thay?`<div><dt>Đã thấy</dt><dd>${esc(k.thay)}</dd></div>`:''}${k.dat?`<div><dt>So lại</dt><dd>${{duoc:'Được',chua:'Chưa được',lung:'Chưa rõ'}[k.dat]}</dd></div>`:''}${k.dap?`<div><dt>Ngoài đời đáp</dt><dd>${esc(k.dap)}</dd></div>`:''}${k.long||k.muon?`<div><dt>Trong lòng</dt><dd>${esc(k.long)}${k.muon?` ${k.muon==='con'?'Còn muốn đi tiếp.':'Bớt muốn rồi.'}`:''}</dd></div>`:''}</dl>`,'ket',x.id);}}
  for(const x of s.thay)them_(x.ngay,`<small>Đã xảy ra</small><p>${esc(x.text)}</p>`,'thay',x.id,x.bo);
  for(const x of s.long)them_(x.ngay,`<small>Trong lòng</small><p>${esc(x.text)}</p>`,'long',x.id,x.bo);
  for(const c of s.chi.values())c.ls.slice(1).forEach(l=>them_(l.ngay,`<small>${CHI_TT[l.tt]}</small><p>${esc(c.text)}</p>${l.loi?`<q>${esc(l.loi)}</q>`:''}`));
  for(const m of mo)them_(m.ngay,`<small>Thử được một việc mới</small><p>${esc(m.text)}, nhờ ${esc(m.nho.join(', ').toLowerCase())}</p>`);
  for(const x of s.nhan)if(![KHONG_PHAI,DE_SAU].includes(x.text))them_(x.ngay,`<small>Ghi chú</small><p>${esc(x.text)}</p>`);
  for(const x of s.loiAi)them_(x.ngay,`<details><summary>Lời AI</summary>${x.text.split('\n').map(p=>`<p>${esc(p)}</p>`).join('')}</details>`);
  dong.reverse().sort((a,z)=>z.ng.localeCompare(a.ng));
  const T=luu.truoc();
  man.innerHTML=`<div class="than so"><h1>Sổ</h1>
  <section><h2>Bốn tuần gần đây</h2><p>${n.xong?`Bạn đã làm ${n.xong} việc${n.gio?`, chừng ${esc(n.gio)} giờ`:''}.`:b.dang.length?'Chưa có việc nào ghi xong.':'Không ghi việc nào.'} ${n.doi.length?'Và những điều này đã đổi:':n.xong?'Trên bản đồ thì chưa có gì đổi. Có khi là còn sớm.':''}</p>${n.doi.length?`<ul class="ds">${n.doi.map(d=>`<li><b>${esc(d.text)}</b>: từ “${tenMuc(d,d.tu).toLowerCase()}” sang “${tenMuc(d,d.den).toLowerCase()}”</li>`).join('')}</ul>`:''}</section>
  ${b.nen.length?`<section><h2>Nếu mai bạn đổi hướng, những điều này vẫn là của bạn</h2><ul class="ds">${b.nen.map(d=>`<li>${N('xem',esc(d.text),'chu-nut',`data-id="${esc(d.id)}"`)} <small>${tenMuc(d).toLowerCase()}</small></li>`).join('')}</ul></section>`:''}
  <section><h2>Từng dòng</h2><ol class="dong">${dong.map(d=>`<li class="${d.cu?'gach':''}"><time>${ngayDoc(d.ng)}</time><div>${d.t}${d.bang&&!d.cu&&!mau?N('sua-dong','Sửa','chu-nut nho-nut',`data-bang="${d.bang}" data-id="${esc(d.id)}"`):''}</div></li>`).join('')}</ol>
  ${s.sua.length?`<details><summary>Những chỗ đã sửa (${s.sua.length})</summary><ul class="ds">${s.sua.map(x=>`<li>${ngayDoc(x.ngay)}: “${esc(typeof x.cu==='string'?x.cu:x.truong==='*'?'cả dòng kết quả':x.cu)}” ${x.truong==='*'?'đã gạch':x.moi===null?'để trống':`thành “${esc(x.moi)}”`}${x.vi?`, ${esc(x.vi)}`:''}</li>`).join('')}</ul></details>`:''}</section>
  <section><h2>Giữ sổ</h2>${kho.loi?`<p class="nhac" role="alert">Cuốn sổ cũ trên máy đọc không được nên tôi để nguyên. Những dòng mới chưa được cất. ${N('chep-hong','Chép cuốn cũ ra','chu-nut')} ${N('sang-ben','Dời cuốn cũ sang một bên và cất những dòng mới','chu-nut')}</p>`:''}<p>Sổ chỉ nằm trên máy này. Xóa dữ liệu trình duyệt là mất. Nên chép ra một bản.</p><div class="hang">${N('chep-so','Chép cả sổ thành chữ')}${tai?N('tai-so','Tải sổ về máy'):''}${N('dem-sang','Mở một cuốn sổ khác')}${T?N('lui','Lấy lại cuốn trước khi thay'):''}${hien().goc?N('chep-goc','Lấy lại nguyên cuốn sổ bản trước'):''}${N('xoa-hoi','Xóa sổ này')}</div></section></div>`;
}
function suaDong(bang,id){
  const s=dung(hien()),x=bang==='ket'?s.buoc.get(id).ket:Array.isArray(s[bang])?s[bang].find(t=>t.id===id):s[bang].get(id);
  const O=bang==='ket'?[['thay','Đã thấy'],['so','Số ghi được'],['dap','Ngoài đời đáp'],['long','Trong lòng']]:bang==='buoc'?[['viec','Việc']]:[['text','Lời này']];
  moHop('Sửa điều ghi nhầm',`<form data-f="sua" data-bang="${bang}" data-id="${esc(id)}">${bang==='ket'?`<label>Đã làm${chon('lam',{du:'Đủ','mot-phan':'Một phần',chua:'Chưa'},x.lam)}</label>${KIEU[s.buoc.get(id).kieu].cham?`<label>So với điều viết trước${chon('dat',{duoc:'Được',chua:'Chưa được',lung:'Chưa rõ'},x.dat,'Không ghi')}</label>`:''}`:''}${O.filter(([k])=>bang!=='ket'||x[k]||k==='thay').map(([k,n])=>`<label>${n}<textarea name="${k}" rows="3" maxlength="6000">${esc(x[k])}</textarea></label>`).join('')}<label>Vì sao sửa <span class="nho">(tùy bạn)</span><input name="_vi" maxlength="200"></label><div class="hang"><button class="nut chinh">Sửa</button>${N('gach','Gạch dòng này','',`data-bang="${bang}" data-id="${esc(id)}"`)}</div><p class="nho">Nếu là bạn đổi ý thì để dòng này nguyên vậy, rồi kể thêm một dòng mới.</p></form>`);
}
async function chep(t,loi){try{await navigator.clipboard.writeText(t);bao(loi);}catch{moHop('Chép đoạn này',`<p>Trình duyệt không cho chép tự động. Bấm vào ô, chọn tất cả rồi chép.</p><textarea rows="12" readonly>${esc(t)}</textarea>`);const o=$('textarea',hop);o.focus();o.select();}}
const demSang=()=>moHop('Mở một cuốn sổ',`<p>Từ bản Kiến Mệnh trước: mở <b>Sổ</b>, bấm <b>Chép bản đồ thành chữ</b>, rồi dán vào đây. Bản cũ không bị đụng tới.</p><form data-f="dem-sang"><label>Dán vào đây<textarea name="chu" rows="6"></textarea></label><label>Hoặc chọn tệp<input type="file" name="tep" accept=".json,.txt,application/json"></label><button class="nut chinh">Mở</button></form>`);
function nhanSo(chu){const r=luu.docChu(chu),d=r.so.su.length;if(kho.loi&&!luu.sangBen()||!luu.thay(r.so,so))throw Error('Máy không còn chỗ để cất cuốn này, nên tôi chưa mở. Cuốn đang dùng còn nguyên.');kho={loi:null};luuDuoc=true;so=r.so;mau=null;goi=null;dap=null;canhNguy=null;trang='canh';dongHop();ve();scrollTo(0,0);bao(r.cu?`Đã đem sang ${d} dòng. Cuốn cũ còn nguyên, lấy lại ở mục Sổ.`:`Đã mở cuốn sổ ${d} dòng.`);}

// ————— Lệnh
const L={
  've-canh':()=>{trang='canh';ve();scrollTo(0,0);},'mo-so':()=>{trang='so';ve();scrollTo(0,0);},dong:dongHop,
  'toi-ke':()=>{goi=null;ve(true);const o=$('#o-ke');o.scrollIntoView({block:'center'});o.focus({preventScroll:true});},
  xem:b=>xem(b.dataset.id),'xem-chi':xemChi,'xem-nen':()=>{trang='so';ve();scrollTo(0,0);},
  hen:b=>hen(b.dataset.id),ket:b=>ket(b.dataset.id),
  'goi-ai':hoiAI,'tu-xep':()=>{goi.tuXep=true;ve(true);},'thoi-hoi':()=>{huy?.abort();if(goi){goi.tt='moi';ve(true);}},'hoi-ai':()=>{const s=dung(hien()),t='Tôi nên đi tiếp thế nào?';goi=moGoi(t,null);ve(true);$('.goi').scrollIntoView({block:'start'});},
  'xem-gui':()=>moHop('Những gì sẽ gửi',`<dl class="gui">${guiGi(dung(hien()),goi.text,ngay()).map(([k,v])=>`<div><dt>${esc(k)}</dt><dd>${esc(String(v).replace(/\[[\w-]+\] /g,''))}</dd></div>`).join('')}</dl>${ai&&!mau?`<p class="nho">Trước đó có một lượt đọc riêng, chỉ để biết có ai đang gặp nguy không. Lượt ấy gửi lời vừa nhắn${ngheTruoc(dung(hien()),goi,ngay()).length?` và hai lời kể gần nhất trong tháng: ${ngheTruoc(dung(hien()),goi,ngay()).map(t=>`“${esc(t.length>90?t.slice(0,90)+'…':t)}”`).join(', ')}`:''}.</p>`:''}<p class="nho">Kèm theo là lời dặn AI cách đọc và cách trả lời.</p>`),
  'chep-hoi':()=>chep(loiMoi(dung(hien()),goi.text,ngay(),{muc:goi.muc}),'Đã chép. Dán vào ứng dụng AI, rồi mang nguyên câu trả lời về đây.'),
  'nhan-viec':()=>{if(lam(()=>{const x=goi.buoc;them(...canTruoc(x).filter(e=>!daCo(dung(hien()),e)).map(e=>e));them(ghiBuoc(x));})){goi.nhan=true;ve(true);bao('Đã hẹn. Ngày xem lại: '+ngayDoc(goi.buoc.han)+'.');}},
  'sua-viec':()=>hen(goi.buoc.nham,goi.buoc),
  'bo-goi':()=>{goi=null;ve();scrollTo(0,0);},'khong-phai':()=>{const c=canhNguy,k=c?.muc==='do'&&c.id&&dung(hien()).ke.find(x=>x.id===c.id);canhNguy=null;
    if(k){lam(()=>them({loai:'nhan',ngay:ngay(),ve:k.id,text:KHONG_PHAI}));goi??=moGoi(k.text,k.id);goi.daGat=true;}ve(true);},
  co:b=>{if(lam(()=>them({loai:'dieu-tt',ngay:ngay(),id:b.dataset.id,co:b.dataset.v}))){dongHop();ve(true);bao('Đã ghi.');}},
  'cua-tt':b=>{const v=b.dataset.v;if(lam(()=>them({loai:'cua-tt',ngay:ngay(),id:b.dataset.id,tt:v}))){dongHop();ve(true);bao({theo:'Từ nay bạn đi lối này.',gac:'Đã để dành. Vẫn mở lại được.',qua:'Đã ghi là qua được.',khep:'Đã ghi là khép.',mo:'Đã mở lại.'}[v]);}},
  'theo-chi':b=>theoMoi(b.dataset.id,'gac'),
  'bo-buoc':b=>{if(lam(()=>them({loai:'buoc-bo',ngay:ngay(),id:b.dataset.id}))){dongHop();ve(true);bao('Đã bỏ việc này.');}},
  nhac:()=>moHop('Bạn đang muốn điều gì?',`<form data-f="nhac"><label>Viết như lần đầu<textarea name="text" rows="3" maxlength="280" required></textarea></label><button class="nut chinh">Đặt cạnh câu cũ</button></form>`),
  'de-sau':()=>{const s=dung(hien());if(lam(()=>them({loai:'nhan',ngay:ngay(),ve:s.theo,text:DE_SAU})))ve(true);},
  'them-tay':()=>themTay(),'doi-theo':b=>theoMoi(b.dataset.id,b.dataset.v),'bo-viec-cu':b=>{if(lam(()=>them({loai:'buoc-bo',ngay:ngay(),id:b.dataset.id}))){b.closest('li').remove();ve(true);if(!$('.viec-cu li',hop))dongHop();}},
  nghi:()=>moHop('Để đó một thời gian',`<form data-f="nghi"><label>Gặp lại ngày<input type="date" name="den" min="${ngay()}" value="${themNgay(ngay(),14)}" required></label><label>Nhắn cho mình lúc ấy <span class="nho">(tùy bạn)</span><input name="loi" maxlength="300"></label><button class="nut chinh">Để đó</button></form>`),
  'sua-dong':b=>suaDong(b.dataset.bang,b.dataset.id),gach:b=>{if(lam(()=>them({loai:'gach',ngay:ngay(),bang:b.dataset.bang,id:b.dataset.id}))){if(goi&&goi.id===b.dataset.id)goi=null;tinhLaiDap();dongHop();ve(true);bao('Đã gạch. Chữ cũ vẫn còn trong mục đã sửa.');}},
  'dem-sang':demSang,'dem-cu':()=>{try{nhanSo(JSON.stringify(luu.banCu()));}catch(e){bao(`${e.message} Cuốn cũ còn nguyên.`);}},
  'sang-ben':()=>{const cat=so.su.length?so:null;if(!luu.sangBen()){bao('Máy không cho dời. Hãy chép cuốn ấy ra trước.');return;}kho={loi:null};if(cat){luuDuoc=luu.cat(cat);bao(luuDuoc?'Đã cất những dòng mới. Cuốn cũ vẫn nằm riêng trong máy.':'Máy không còn chỗ. Hãy chép sổ ra.');}else luuDuoc=true;ve();},
  'chep-so':()=>chep(JSON.stringify(hien()),'Đã chép cả sổ. Dán vào một ghi chú để giữ.'),'chep-goc':()=>chep(JSON.stringify(hien().goc),'Đã chép nguyên cuốn sổ bản trước. Dán vào bản trước là mở được.'),'chep-hong':()=>chep(kho.tho,'Đã chép.'),
  'tai-so':()=>tai.save({filename:`kien-menh-${ngay()}.json`,data:JSON.stringify(hien())}).then(()=>bao('Đã tải về.'),()=>bao('Chưa tải được. Hãy chép thành chữ.')),
  lui:()=>{const t=luu.truoc();if(!t)return;if(!luu.thay(t,so)){bao('Máy không còn chỗ để đổi. Cuốn đang dùng còn nguyên.');return;}so=t;mau=null;goi=null;canhNguy=null;trang='canh';ve();bao('Đã lấy lại cuốn trước.');},
  'xoa-hoi':()=>moHop('Xóa sổ này?',`<p>Mọi dòng trên máy này sẽ mất hẳn. Chép ra một bản trước nếu còn muốn giữ.</p><div class="hang">${N('chep-so','Chép ra trước')}${N('xoa','Xóa hẳn')}</div>`),xoa:()=>{luu.xoaHet();so=trong();kho={loi:null};mau=null;goi=null;dap=null;canhNguy=null;trang='canh';dongHop();ve();scrollTo(0,0);},
  'xem-mau':async()=>{const m=await import('./mau.js');mau={so:m.soMau,ngay:m.ngayMau};trang='canh';ve();scrollTo(0,0);},'thoi-mau':()=>{mau=null;goi=null;dap=null;canhNguy=null;trang='canh';ve();scrollTo(0,0);},
  noi:()=>noiLoi()
};
document.addEventListener('click',e=>{const b=e.target.closest('[data-l]');if(b&&L[b.dataset.l]){e.preventDefault();L[b.dataset.l](b);}else if(e.target===hop)dongHop();});
document.addEventListener('change',e=>{const t=e.target;if(t.dataset.i){t.checked?goi.bo.delete(t.dataset.i):goi.bo.add(t.dataset.i);t.closest('li').classList.toggle('bo',!t.checked);}
  if(t.name==='la')$('[data-la=cua]',hop).hidden=t.value!=='cua';if(t.name==='lam'&&t.type==='radio'){const c=t.value==='chua';$('[data-khi=chua]',hop).hidden=!c;$('[data-khi=lam]',hop).hidden=c;}});
document.addEventListener('input',e=>{if(e.target.id==='o-ke'&&!mau)luu.nhap.ghi(e.target.value);});
const tinhLaiDap=()=>{if(dap&&dapId)dap=dung(hien()).buoc.get(dapId)?.ket?dapKet(hien(),dapId):null;};
const F={
  'tu-xep':d=>{const g=goi,n=ngay(),su=g.cau.map((c,i)=>d['cau'+i]?dongTu(c.text,d['cau'+i],n,g.id+'-'+i):null).filter(Boolean),thu={chi:0,dieu:1};
    su.sort((a,b)=>(thu[a.loai]??2)-(thu[b.loai]??2));if(lam(()=>{const s=dung(hien());them(...su.map(e=>e.loai==='cua'?{...e,chi:su.find(x=>x.loai==='chi')?.id??s.theo}:e));}))xongGhi(su.filter(e=>e.loai==='chi').at(-1)?.id);},
  'them-tay':(d,f)=>{const can=new FormData(f).getAll('can_'),n=ngay(),id=ma(),s=dung(hien());if(lam(()=>them(d.la==='cua'?{loai:'cua',ngay:n,id,text:d.text,ai:d.ai,can,co:!!d.han,...(d.han?{han:d.han}:{}),chi:s.theo}:dongTu(d.text,d.la,n,id)))){nhapHop.delete(khoaHop(f));dongHop();ve(true);bao('Đã thêm.');}},
  'tung-ngay':(d,f)=>{const id=f.dataset.id;if(lam(()=>them({loai:'thay',ngay:ngay(),id:ma(),text:d.text,ve:id}))){ve(true);ket(id);bao('Đã ghi cho hôm nay.');}},
  'doi-ngay':(d,f)=>{if(lam(()=>them({loai:'sua',ngay:ngay(),bang:'buoc',id:f.dataset.id,truong:'han',moi:d.han,vi:'dời ngày'}))){dongHop();ve(true);bao('Đã dời sang '+ngayDoc(d.han)+'.');}},
  ke:d=>keXong(d.text.trim()),'dan-dap':d=>lam(()=>nhanDap(d.raw)),'xac-nhan':xacNhan,
  hen:(d,f)=>{const cu=hop.dataset.cu?JSON.parse(hop.dataset.cu):null,r=xet([d.viec,d.duoc,d.chua,d.doan].filter(Boolean).join('. ')),hai=d.duoc&&d.chua;
    if(!hai&&(d.duoc||d.chua)){bao('Còn một ô nữa: '+(d.duoc?'thấy gì thì coi là chưa.':'thấy gì thì coi là được.'));return;}
    const k0=cu?.kieu,kieu=hai?(k0&&KIEU[k0].cham?k0:'that'):k0&&!KIEU[k0].cham?k0:doanKieu(d.viec),c=KIEU[kieu].cham;d.kieu=kieu;d.xong=cu?.xong??'';const e={loai:'buoc',ngay:ngay(),id:cu?.id??ma(),viec:d.viec,kieu:d.kieu,nham:f.dataset.id||null,cach:cu&&cu.viec===d.viec?cu.cach:'',hoi:cu?.hoi??'',...(c?{duoc:d.duoc,chua:d.chua}:{xong:d.xong}),doan:d.doan,han:d.han,nguon:cu&&cu.viec===d.viec?'ai':'nguoi'};
    if(r.muc==='do'){const id=ma();lam(()=>them({loai:'ke',ngay:ngay(),id,text:d.viec},{loai:'canh',ngay:ngay(),loaiCanh:r.loai,text:r.cau.slice(0,300)}));canhNguy={muc:'do',loai:r.loai,id};goi=null;dongHop();ve();$('.nguy').scrollIntoView({block:'center'});return;}
    if(lam(()=>{if(goi&&cu)them(...canTruoc(e).filter(x=>!daCo(dung(hien()),x)));them(ghiBuoc(e));})){if(goi&&cu){goi.buoc={...goi.buoc,...e};goi.nhan=true;}nhapHop.delete(khoaHop(f));if(r.muc)canhNguy={muc:'cam',loai:[]};dap=null;dongHop();ve(true);bao('Đã hẹn. Ngày xem lại: '+ngayDoc(e.han)+'.');}},
  ket:(d,f)=>{nhapHop.delete(khoaHop(f));const id=f.dataset.id,x=dung(hien()).buoc.get(id),e={loai:'ket',ngay:ngay(),id,lam:d.lam,long:d.long,muon:d.muon??null};if(d.lam==='chua')e.can=d.can||null;else Object.assign(e,{thay:d.thay,so:d.so??'',dap:d.dap??'',dat:KIEU[x.kieu].cham?d.dat??null:null});
    const r=xet([d.thay,d.long,d.dap].filter(Boolean).join('. '));if(lam(()=>them(e))){dap=dapKet(hien(),id);dapId=id;canhNguy=r.muc==='do'?{muc:'do',loai:r.loai}:null;if(canhNguy)dap=null;dongHop();trang='canh';ve();$(canhNguy?'.nguy':'.dan').scrollIntoView({block:'center'});}},
  sua:(d,f)=>{const {bang,id}=f.dataset,s=dung(hien()),x=bang==='ket'?s.buoc.get(id).ket:Array.isArray(s[bang])?s[bang].find(t=>t.id===id):s[bang].get(id),vi=d._vi??'';delete d._vi;if(bang==='ket'){const {lam:l,dat,...con}=d;d=l==='chua'?{dat:null,lam:l,...con}:{lam:l,...(dat!==undefined?{dat:dat||null}:{}),...con};}
    if(lam(()=>them(...Object.entries(d).filter(([k,v])=>(v??'')!==(x[k]??'')).map(([truong,moi])=>({loai:'sua',ngay:ngay(),bang,id,truong,moi:truong==='han'?moi||null:moi,vi}))))){tinhLaiDap();dongHop();ve(true);bao('Đã sửa. Chữ cũ vẫn còn trong sổ.');}},
  'chi-tt':(d,f,v)=>{if(lam(()=>them({loai:'chi-tt',ngay:ngay(),id:f.dataset.id,tt:v,loi:d.loi}))){dongHop();dap=null;ve();$('.dan').scrollIntoView({block:'center'});}},
  'chi-moi':d=>{const id=ma();if(lam(()=>them({loai:'chi',ngay:ngay(),id,text:d.text})))theoMoi(id,'gac');},
  nhac:(d,f)=>{nhapHop.delete(khoaHop(f));const s=dung(hien()),c=s.chi.get(s.theo);if(lam(()=>them({loai:'nhac',ngay:ngay(),id:c.id,text:d.text}))){moHop('Hai câu, cách nhau '+cachNgay(c.ngay,ngay())+' ngày',`<blockquote>${esc(c.text)}<small>${ngayDoc(c.ngay)}</small></blockquote><blockquote>${esc(d.text)}<small>${ngayDoc(ngay())}</small></blockquote><p>Giờ bạn muốn theo câu nào?</p><div class="hang">${N('dong','Vẫn là một điều')}<button class="nut" data-l="doi-chi" data-t="${esc(d.text)}">Tôi theo câu mới</button></div>`);ve(true);}},
  nghi:d=>{if(lam(()=>them({loai:'nghi',ngay:ngay(),den:d.den,loi:d.loi}))){dongHop();dap=null;ve();$('.dan').scrollIntoView({block:'center'});}},
  'dem-sang':async(d,f)=>{const t=f.tep.files[0];try{nhanSo(t?await t.text():d.chu);}catch(e){$('.nhac',f)?.remove();f.insertAdjacentHTML('afterbegin',`<p class="nhac" role="alert">${esc(e.message)}</p>`);$('.nhac',f).scrollIntoView({block:'center'});}}
};
L['doi-chi']=b=>F['chi-moi']({text:b.dataset.t});
document.addEventListener('submit',e=>{const f=e.target,k=f.dataset.f;if(!F[k])return;e.preventDefault();const d=Object.fromEntries(new FormData(f));for(const x in d)if(typeof d[x]==='string')d[x]=d[x].trim();const chuVao=Object.values(d).filter(x=>typeof x==='string').join('. ');F[k](d,f,e.submitter?.value);
  // Lời nguy hiểm có thể nằm trong bất kỳ ô nào, không riêng ô kể.
  if(['chi-tt','chi-moi','nhac','nghi','sua'].includes(k)){const r=xet(chuVao);if(r.muc==='do'){canhNguy={muc:'do',loai:r.loai};goi=null;dongHop();trang='canh';ve();$('.nguy').scrollIntoView({block:'center'});}}});
let rong=innerWidth;addEventListener('resize',()=>{if(innerWidth!==rong){rong=innerWidth;if(!hop.open&&trang==='canh'&&!$('textarea:focus,input:focus'))ve(true);}});

// Nói thay vì viết, nếu trình duyệt cho.
let dangNoi=false;
function noiLoi(){const o=$('#o-ke'),b=$('[data-l=noi]');if(dangNoi){noi.stop();return;}noi.start().catch(()=>bao('Chưa nghe được. Bạn viết cũng được.'));
  noi.onFinal(({text})=>{const x=$('#o-ke');if(x){x.value=(x.value+' '+text).trim();luu.nhap.ghi(x.value);}});noi.onState(({state})=>{dangNoi=state==='listening';const n=$('[data-l=noi]');if(n)n.textContent=dangNoi?'Đang nghe, bấm để dừng':'Nói thay vì viết';});}
const dung_=globalThis.claude?.use;
if(dung_){
  claude.use('sample').then(f=>{ai=f;if(f&&goi?.tt==='tay'&&!mau){goi.tt='moi';ve(true);}});
  claude.use('downloads').then(f=>{tai=f;if(f&&trang==='so')ve(true);});
  claude.use('dictation').then(f=>{noi=f;const b=$('[data-l=noi]');if(b)b.hidden=!f;});
}
const cuGoi=luu.nhoGoi.doc();
if(cuGoi?.ngay===ngay()&&Array.isArray(cuGoi.loi)&&Array.isArray(cuGoi.nghe)&&Array.isArray(cuGoi.cua))goi={...cuGoi,bo:new Set(cuGoi.bo)};
try{ve();}catch{goi=null;ve();}
