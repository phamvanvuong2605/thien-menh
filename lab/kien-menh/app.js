// Giao diện. Mọi luật nằm trong engine/; tệp này chỉ hỏi, vẽ và ghi sự kiện.
import {trong,ghi,dung,doc,khaiLo,lyDoPhep,themNgay,cachNgay,idMuon} from './engine/ban.js';
import {docBan,TT,thuoc} from './engine/trang-thai.js';
import {phanDinh,soi,SOI,TANG} from './engine/phan-dinh.js';
import {ungVien,goiDau,conChuaBiet} from './engine/buoc.js';
import {guiGi,loiMoiKhaiLo,loiMoiDoiCach,thamDinhLo,thamDinhCach,ghepLo,soViet,loiMoiSo,thamDinhSo} from './engine/cau-ai.js';
import {PHAN,PHEP,MUC,THU,CAN} from './engine/khung.js';
import {veDo} from './ve.js';
import {MAU,dungMau} from './mau.js';

const $=(q,r=document)=>r.querySelector(q),h=x=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const KHOA='kien-menh.lab.v1',man=$('#man'),hop=$('#hop'),hom=()=>{const d=new Date();return [d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-');};
const ngayViet=d=>d.split('-').reverse().map(Number).slice(0,2).join('/');
let dem=0;const ma=t=>t+Date.now().toString(36)+(dem++);
let ban=trong(),xemLo=null,soiKq=null,mau=null,ai=null,luuDuoc=true,buocBo=0,nhap={};

try{const x=localStorage.getItem(KHOA);if(x)ban=doc(x);}catch(e){luuDuoc=false;nhap.loiDoc=e.message;}
// Điều đang gõ dở ở màn đầu được giữ trên máy này, để tải lại trang không mất.
const NHAP=KHOA+'.nhap',boNhap=()=>{try{localStorage.removeItem(NHAP);}catch{}};
if(!ban.su.length)try{const x=JSON.parse(localStorage.getItem(NHAP)??'{}');for(const k of ['text','hoan'])if(typeof x[k]==='string')nhap[k]=x[k];}catch{}
const bao=t=>{const p=$('#bao');p.textContent=t;p.classList.add('hien');clearTimeout(bao.t);bao.t=setTimeout(()=>p.classList.remove('hien'),4200);};
// Không ghi đè bản cũ đọc không được: giữ nguyên, để người dùng xuất hoặc xóa.
function luu(moi){
  if(mau){mau.ban=moi;return;}
  ban=moi;if(nhap.loiDoc)return;
  try{localStorage.setItem(KHOA,JSON.stringify(ban));luuDuoc=true;}catch{luuDuoc=false;}
}
const hien=()=>mau?mau.ban:ban;
const ngayNay=()=>{const s=dung(hien()),n=mau?themNgay(mau.goc,mau.tuan*7):hom();return s.ngay&&s.ngay>n?s.ngay:n;};
function them(...su){try{luu(ghi(hien(),...su));buocBo=0;return true;}catch(e){if(e.ma!=='kien-menh')throw e;const p=$('.loi',hop)??$('.loi',man);if(p){p.textContent=e.message;p.scrollIntoView({block:'nearest'});}else bao(e.message);return false;}}

const chon=(ten,ds,co='',lop='')=>`<div class="chon ${lop}">${ds.map(([v,t,nho])=>`<label><input type="radio" name="${ten}" value="${h(v)}" ${v===co?'checked':''}><span>${h(t)}${nho?`<small>${h(nho)}</small>`:''}</span></label>`).join('')}</div>`;
const moHop=(ten,than)=>{hop.innerHTML=`<div class="trong"><div class="dau3"><h2 id="hop-ten">${h(ten)}</h2><button class="dong" data-l="dong" aria-label="Đóng">✕</button></div>${than}</div>`;if(!hop.open)hop.showModal();hop.scrollTop=0;};
const dongHop=()=>hop.open&&hop.close();
const thang=(tang,daXet={})=>{const T=['thuc-hanh','phuong-phap','dieu-kien','con-duong','khat-vong'],k=T.indexOf(tang);
  return k<0?'':`<ol class="thang" aria-label="Năm tầng, xét từ dưới lên">${T.map((t,i)=>`<li class="${i===k?'nghi':daXet[t]?'qua':''}"><span>${TANG[t].ten}</span><small>${i===k?'đang bị nghi':h(daXet[t]||'chưa xét tới')}</small></li>`).join('')}</ol>`;};

// ───────── Khởi đầu
const GIO=[['1','Khoảng 1'],['3','Khoảng 3'],['5','Khoảng 5'],['8','Khoảng 8'],['12','Khoảng 12'],['20','20 trở lên'],['','Chưa biết']];
function veKhoi(){
  const s=dung(ban),c=s.chi??{};
  $('#nav').innerHTML='';
  man.innerHTML=`<form class="khoi" data-f="lap-chi">
    ${nhap.loiDoc?`<p class="loi">Bản đồ cũ không đọc được (${h(nhap.loiDoc)}). Nó vẫn còn nguyên trên máy. <button type="button" class="chu gach" data-l="xuat-tho">Tải bản cũ về</button></p>`:''}
    ${soiKq?`<p class="mo">Lần soi vừa rồi chỉ vào tầng <b style="color:var(--vang)">${h(TANG[soiKq].ten.toLowerCase())}</b>. Các con đường dưới đây sẽ được mở theo đó.</p>`:''}
    <label class="doc" for="text"><h1>Bạn muốn kiến tạo điều gì trong đời mình?</h1><span class="mo">Viết như nói với một người bạn. Chưa cần rõ, chưa cần đo được.</span></label>
    <textarea id="text" name="text" maxlength="280" required rows="2">${h(nhap.text??c.text)}</textarea>
    <label class="o" for="hoan"><h3>Hoàn cảnh của bạn lúc này</h3><span class="mo">Bạn ở đâu, đang có gì, đã thử gì, ai ở quanh bạn, điều gì không chịu mất. Càng thật thì đường càng riêng.</span><textarea id="hoan" name="hoan" maxlength="1200" rows="4">${h(nhap.hoan??c.hoan)}</textarea></label>
    <fieldset><legend><h3>Khi bạn tới nơi, ai hay điều gì sẽ nói "đã tới"?</h3></legend>${chon('phan',Object.entries(PHAN).map(([k,p])=>[k,p.hoi,p.vd]),nhap.phan??c.phan??'','luoi')}</fieldset>
    <fieldset><legend><h3>Mỗi tuần, thật sự có mấy giờ cho nó?</h3></legend>${chon('gio',GIO,String(c.gio??''))}</fieldset>
    <details ${nhap.mo?'open':''}><summary>Nói thêm, nếu muốn</summary><div class="doc">
      <label class="o">Ngày ấy tới, người ngoài nhìn vào sẽ thấy gì?<input type="text" name="canh" maxlength="280" value="${h(c.canh)}"></label>
      <label class="o">Điều bạn không chịu đánh đổi để có nó<input type="text" name="giu" maxlength="280" value="${h(c.giu)}"></label>
      <label class="o">Điều cốt lõi bạn thật sự tìm ở đó<input type="text" name="vi" maxlength="280" value="${h(c.vi)}"></label>
      <label class="o">Việc người khác hay nhờ bạn, hoặc bạn đã làm lâu mà không ai bảo<input type="text" name="von" maxlength="280" value="${h(nhap.von)}"></label></div></details>
    <p class="loi" role="alert"></p>
    ${ai?'<p class="mo nho">Mở đường cùng AI thì những dòng trên được gửi tới Claude, chỉ một lần này. Đừng viết tên thật hay số giấy tờ.</p>':''}
    <div class="hang">${ai?'<button class="nut chinh" name="cach" value="ai">Mở đường cùng AI</button><button class="nut" name="cach" value="khong">Mở đường không cần AI</button>':'<button class="nut chinh">Mở đường</button>'}</div>
    <div class="loi-khac"><button type="button" class="chu gach" data-l="soi">Tôi đã gắng sức lâu mà ít tiến</button><button type="button" class="chu gach" data-l="chua-ro">Tôi chưa biết mình muốn làm nên điều gì</button><button type="button" class="chu gach" data-l="mau">Xem một hành trình mẫu</button><button type="button" class="chu gach" data-l="nhap">Mở bản đồ đã lưu ra tệp</button></div>
  </form>`;
}

// ───────── Bản đồ
function veDoMan(){
  const s=dung(hien()),b=docBan(s),n=ngayNay();
  const lo=b.lo.find(l=>l.id===xemLo&&!l.gac)??b.theo??b.mo[0];
  $('#nav').innerHTML=`<button class="chu" data-l="so">Sổ</button><button class="chu" data-l="khac">Khác</button>`;
  if(!lo){man.innerHTML=`<div class="khoi"><h1>${h(s.chi.text)}</h1><p>Mọi con đường đều đã gác. Khát vọng vẫn còn đây. Mở một đường mới, hay để nó yên một thời gian?</p><div class="hang"><button class="nut chinh" data-l="mo-loi">Mở đường mới</button><button class="nut" data-l="so">Xem lại sổ</button></div></div>`;return;}
  xemLo=lo.id;const du=lo.dks.length&&lo.dks.every(d=>['vung','thua'].includes(d.tt)),toi=s.xet.at(-1)?.kq==='toi';
  const uv=ungVien(s,{...b,theo:b.theo??null}),u=uv[buocBo%(uv.length||1)],dang=b.dang[0];
  const v=veDo({lo,mo:b.mo,chung:b.chung,ke:dang?.dk??u?.dk}),th=thuoc(s,n);
  man.innerHTML=`${mau?`<section class="tua" aria-label="Hành trình mẫu"><div class="hang" style="justify-content:space-between"><h2 style="font-size:1.1rem">${h(mau.m.ten)}</h2><button class="chu" data-l="thoat-mau">Về bản đồ của tôi</button></div>
      <p class="mo nho">Nhân vật do người viết công cụ đặt ra để thử, không phải chuyện thật. ${h(mau.m.nguoi)}</p>
      <label>Tuần <b id="tuan-so">${mau.tuan}</b><input type="range" id="tuan" min="0" max="${mau.m.b.at(-1).tuan}" value="${mau.tuan}"></label>${keMau()}</section><br>`:''}
  <div class="do"><section class="canh" aria-label="Bản đồ con đường">${v.svg}<div class="dinh"><h1>${h(s.chi.text)}</h1></div>
    ${v.nhan.map(({d,phai,x,y})=>`<button class="den ${phai?'phai':'trai'} ${d.tt} ${d.id===(dang?.dk??u?.dk)?'ke':''}" style="top:${y}%;${phai?`left:${Math.min(x+7,60)}%`:`right:${Math.min(100-x+7,60)}%`}" data-l="den" data-id="${h(d.id)}"><b>${h(d.text)}</b><i>${TT[d.tt].ten}</i></button>`).join('')}</section>
  <div class="bang" id="bang">
    ${toi?veToi(s,b):dang?veDang(dang,n,s.anToan):du?veHoiToi(s,lo):u?`<section class="buoc" aria-label="Bước kế"><p class="nhan">Bước kế: ${h(THU[u.kieu].ten.toLowerCase())}</p><h2${dai(u.viec)}>${h(u.viec)}</h2>${u.dat?`<dl class="dau2" style="margin:0"><div><dt>Được</dt><dd>${h(u.dat)}</dd></div><div><dt>Chưa được</dt><dd>${h(u.bac)}</dd></div></dl>`:''}${u.anToan?`<p class="antoan"><b>An toàn trước:</b> ${h(u.anToan)}</p>`:''}<p class="mo">${h(u.vi)}</p>
      <div class="hang"><button class="nut chinh" data-l="nhan" data-i="${buocBo%uv.length}">Nhận bước này</button>${uv.length>1?`<button class="chu" data-l="bo-qua">Chưa hợp, cho bước khác</button>`:''}</div></section>`:''}
    <section class="doc"><h2 style="font-size:1.1rem">${b.theo?'Đang đi, và những đường khác':'Các con đường tới đó'}</h2><div class="lo">${b.mo.map(l=>`<button data-l="xem-lo" data-id="${h(l.id)}" aria-pressed="${l.id===lo.id}"><span>${h(l.ten)}</span><small>${l.id===b.theo?.id?'đang đi · ':''}${l.vung}/${l.tong} đèn sáng</small>${l.id===lo.id?`<span class="y">${h(l.y)}<br>Cái giá: ${h(l.doi)}<br>Hay gãy ở: ${h(l.vo)}${l.phep&&lyDoPhep(l.phep,s.chi,s.von)?`<br>Được mở vì ${h(lyDoPhep(l.phep,s.chi,s.von))}.`:''}${l.nguon==='ai'?'<br>Do AI mách, chưa kiểm.':''}</span>`:''}</button>`).join('')}</div>
      <div class="hang">${lo.id!==b.theo?.id?`<button class="nut" data-l="chon-lo" data-id="${h(lo.id)}">${b.theo?'Đổi sang đường này':'Chọn đường này'}</button>`:''}<button class="chu gach" data-l="mo-loi">Mở thêm đường khác</button><button class="chu gach" data-l="them-dk">Thêm một điều phải đúng</button></div></section>
    ${s.thu.size||s.cong.length?`<p class="thuoc">Bốn tuần qua: ${h(th.loi)} <button class="chu gach" data-l="ghi-cong">Ghi giờ đã làm</button></p><button class="nut" data-l="hoi-so">Hỏi AI, kèm sổ của bạn</button>`:''}
    ${!luuDuoc&&!mau?`<p class="loi nho">Trình duyệt này không giữ được bản đồ sau khi đóng. Vào mục Khác để lưu ra tệp.</p>`:''}
  </div></div>${!toi&&!du&&(dang||u)?`<button class="nhay" data-l="nhay"><span>${dang?'Đang làm':'Bước kế'}</span> <b>${h(dang?.viec??u.viec)}</b></button>`:''}`;
  // Trên màn nhỏ bản đồ chiếm màn đầu; dải này đưa tới bước kế, tự ẩn khi bước đã hiện.
  const nh=$('.nhay'),bu=$('.buoc .nut');if(nh&&bu)new IntersectionObserver(([x])=>nh.classList.toggle('an',x.isIntersecting||x.boundingClientRect.top<0)).observe(bu);
}
const dai=x=>x.length>110?' class="dai"':'';
const veDang=(t,n,at)=>{const q=cachNgay(n,t.han);return `<section class="buoc" aria-label="Bước đang mở"><p class="nhan">Đang làm: ${h(THU[t.loai].ten.toLowerCase())}</p><h2${dai(t.viec)}>${h(t.viec)}</h2>
  <dl class="dau2" style="margin:0"><div><dt>Được</dt><dd>${h(t.dat)}</dd></div><div><dt>Chưa được</dt><dd>${h(t.bac)}</dd></div><div><dt>Xem lại</dt><dd>${ngayViet(t.han)}${q>0?`, còn ${q} ngày`:q===0?', hôm nay':', đã tới hạn. Chưa làm cũng cứ ghi.'}</dd></div></dl>${at?`<p class="antoan"><b>An toàn trước:</b> ${h(at)}</p>`:''}
  <div class="hang"><button class="nut chinh" data-l="dong-thu" data-id="${h(t.id)}">Ghi điều đã xảy ra</button><button class="chu gach" data-l="huy-thu" data-id="${h(t.id)}">Thôi bước này</button></div></section>`;};
const veHoiToi=(s,lo)=>`<section class="buoc" aria-label="Đã tới chưa"><p class="nhan">Mọi ngọn đèn trên đường này đã sáng</p><h2>Vậy bạn đã tới chưa?</h2><p>${s.chi.canh?`Bạn từng viết, ngày ấy người ngoài sẽ thấy: "${h(s.chi.canh)}".`:`Lúc đầu bạn nói: ${h(PHAN[s.chi.phan].hoi.toLowerCase())} thì là tới.`} Đèn sáng hết mà chưa tới nghĩa là bản đồ còn thiếu một điều.</p><div class="hang"><button class="nut chinh" data-l="da-toi">Đã tới</button><button class="nut" data-l="them-dk">Chưa, còn thiếu một điều</button></div></section>`;
const veToi=(s,b)=>{const v=[...b.dk.values()].filter(d=>d.tt==='vung');return `<section class="buoc" aria-label="Đã tới"><p class="nhan">Đã tới, ${ngayViet(s.xet.at(-1).ngay)}</p><h2>${h(s.xet.at(-1).loi||s.chi.text)}</h2><p>Những điều đã dựng được và còn đi theo bạn:</p><ul class="so">${v.map(d=>`<li class="tot">${h(d.text)}</li>`).join('')}</ul><div class="hang"><button class="nut" data-l="sua-chi">Có điều mới muốn kiến tạo</button><button class="chu gach" data-l="so">Xem lại cả chặng</button></div></section>`;};
const keMau=()=>{const x=[...mau.m.b].reverse().find(b=>b.tuan<=mau.tuan);const s=dung(mau.ban),p=phanDinh(s,docBan(s),x.b.dk);return `<p><b>${h(x.b.viec)}.</b> ${h(x.ke)}</p><p class="mo">${h(p.ten)}: ${h(p.vi)}</p>`;};
const ve=()=>{(hien().su.length?veDoMan:veKhoi)();};

// ───────── Nhận bước, ghi kết quả, phân định
const HAN={cham:7,hoi:7,do:7,thu:14,luyen:42,muon:14,trinh:14};
function hopNhan(u){
  nhap.u=u;const g=goiDau(u.kieu);const co=x=>/…/.test(x);
  const cu=['thu','luyen'].includes(u.kieu)?[...new Set([...dung(hien()).thu.values()].filter(t=>t.dk===u.dk&&['thu','luyen'].includes(t.loai)).map(t=>t.cach))]:[];
  moHop(THU[u.kieu].ten,`<form class="doc" data-f="nhan"><p class="mo">${h(u.vi)}</p>${u.anToan?`<p class="antoan"><b>An toàn trước:</b> ${h(u.anToan)}</p>`:''}
    <label class="o">Việc sẽ làm<textarea name="viec" maxlength="900" rows="${u.viec.length>160?6:3}" required>${h(u.viec)}</textarea></label>
    ${['thu','luyen'].includes(u.kieu)?`<label class="o">Gọi tên cách làm này<input type="text" name="cach" maxlength="80" value="${h(u.cach??'')}" placeholder="ví dụ: có người sửa ngay tại chỗ" required></label>${cu.length?`<div class="goi"><span class="mo nho">Nếu vẫn là cách cũ, chỉ đổi thầy hay đổi chỗ, hãy bấm lại tên cũ:</span>${cu.map(c=>`<button type="button" data-l="goi" data-o="cach">${h(c)}</button>`).join('')}</div>`:''}`:''}
    <label class="o">Thấy gì thì tính là được?<input type="text" name="dat" maxlength="280" required value="${h(u.dat??'')}"></label>
    ${u.dat?'':`<div class="goi"><button type="button" data-l="goi" data-o="dat">${h(g[0])}</button></div>`}
    <label class="o">Thấy gì thì tính là chưa?<input type="text" name="bac" maxlength="280" value="${h(u.bac??'Chưa tới mức trên, dù đã làm đủ')}" required></label>
    ${u.bac||co(g[1])?'':`<div class="goi"><button type="button" data-l="goi" data-o="bac">${h(g[1])}</button></div>`}
    <p class="mo nho">Viết bây giờ, khi chưa biết kết quả. Sau này không sửa được, để chính bạn khỏi dời vạch đích. ${h(conChuaBiet(u.kieu))}</p>
    <fieldset><legend>Xem lại sau</legend>${chon('han',[['7','1 tuần'],['14','2 tuần'],['28','4 tuần'],['42','6 tuần']],String(HAN[u.kieu]))}</fieldset>
    <p class="loi" role="alert"></p><div class="hang"><button class="nut chinh">Bắt đầu</button></div></form>`);
}
function hopDong(t){
  nhap.t=t;
  moHop('Điều đã xảy ra',`<form class="doc" data-f="dong"><p>${h(t.viec)}</p>
    <fieldset><legend>Bạn đã làm tới đâu?</legend>${chon('lam',[['du','Đủ như đã định'],['mot-phan','Được một phần'],['chua','Chưa làm']])}</fieldset>
    <div id="p-tro" hidden><fieldset><legend>Điều gì cản?</legend>${chon('canTro',Object.entries(CAN))}</fieldset></div>
    <div id="p-kq" class="doc" hidden><dl class="dau2" style="margin:0"><div><dt>Được</dt><dd>${h(t.dat)}</dd></div><div><dt>Chưa được</dt><dd>${h(t.bac)}</dd></div></dl>
    <fieldset><legend>So với hai dấu ấy</legend>${chon('kq',[['dat','Được'],['lung-chung','Lưng chừng'],['khong','Chưa được']])}</fieldset>
    <fieldset><legend>Dựa vào đâu mà biết?</legend>${chon('muc',MUC.map((m,i)=>[String(i),m.ten,m.y]),'','luoi')}</fieldset></div>
    <label class="o"><span id="nh-loi">Đã xảy ra chuyện gì? Nếu muốn ghi</span><textarea name="loi" maxlength="400" rows="2"></textarea></label>
    <label class="o">Số giờ đã bỏ ra, nếu nhớ<input type="number" name="gio" min="0" max="2000" step="0.5" inputmode="decimal"></label>
    <p class="loi" role="alert"></p><div class="hang"><button class="nut chinh">Ghi vào sổ</button></div></form>`);
}
function hopPhan(dk){
  const s=dung(hien()),b=docBan(s),p=phanDinh(s,b,dk);if(!p){dongHop();return;}const d=b.dk.get(dk),t=s.thu.get(p.thu);nhap.p={dk,...p};
  const nut=p.tim?[['tim',p.moc?'Tìm ở nhóm người khác':'Đổi nhóm người, tìm lại'],['doi-hinh','Đổi thứ định làm'],['de-do','Để sau']]:p.moc?[['cach','Chọn một cách để thử'],['ai-cach','Hỏi AI vài cách'],['de-do','Để sau']]:{
    'thuc-hanh':p.doi?[['de-do','Xem bước khác'],['lai','Viết lại cho thật nhỏ']]:[['lai','Thu nhỏ rồi hẹn lại'],['de-do','Để đó, xem bước khác']],'phuong-phap':[['cach','Thử một cách khác'],['ai-cach','Hỏi AI vài cách khác']],
    'dieu-kien':[['muon','Tìm nơi mượn được'],['ai-cach','Hỏi AI cách đi vòng']],'khat-vong':[['con-muon','Vẫn muốn, đi tiếp'],['doi-hinh','Viết lại điều mình tìm'],['gac-chi','Đặt xuống một thời gian']],
    'tiep-tuc':[['de-do','Xem bước kế']],'chua-do':[['de-do','Xem bước kế']],'con-duong':[...(p.khac??[]).slice(0,3).map(id=>['sang:'+id,'Sang: '+b.lo.find(l=>l.id===id).ten]),['cach','Thử thêm một nguyên lý'],['mo-loi','Mở đường mới']]}[p.tang];
  moHop(p.moc?'Đã có một mốc thật':p.tang==='tiep-tuc'||p.tang==='chua-do'?p.ten:'Tầng nào đang bị nghi?',`${p.moc?'':thang(p.tang,p.daXet)}<p>${h(p.vi)}</p>${t?.dong.kq==='dat'?`<p class="mo">Điều vẫn chưa biết: ${h(conChuaBiet(t.loai))}</p>`:''}
    <p class="mo nho">Về: ${h(d.text)}</p>
    <div class="hang">${nut.map(([k,v],i)=>`<button class="nut ${i?'':'chinh'}" data-l="chon-pd" data-k="${h(k)}">${h(v)}</button>`).join('')}${p.tang==='tiep-tuc'?'':'<button class="chu gach" data-l="hoi-so">Hỏi AI, kèm sổ</button>'}</div>
    ${p.tang==='tiep-tuc'||p.moc?'':`<details><summary>Tôi thấy không phải vậy</summary><form class="doc" data-f="khac-y"><label class="o">Bạn thấy chỗ kẹt nằm ở đâu? Sổ sẽ ghi lời bạn cạnh lời khung.<textarea name="vi" rows="2" maxlength="400" required></textarea></label><div class="hang"><button class="nut">Ghi lời tôi</button></div></form></details>`}`);
}
function hopDen(id){
  const s=dung(hien()),b=docBan(s),d=b.dk.get(id),ch=s.chung.filter(c=>c.dk===id),nguon={khung:'Từ khung chung của Kiến Mệnh, chưa phải tri thức riêng của lĩnh vực này.',ai:'AI mách, chưa kiểm.',nguoi:'Do bạn viết.'}[d.nguon];
  moHop(d.text,`<p class="mo">${TT[d.tt].ten}. ${h(TT[d.tt].y)}</p><dl class="ba">
    <div><dt>Có thật là cần?</dt><dd>${d.tt==='thua'?'Hai người đã nói bỏ được.':d.nghiThua?'Một người nói bỏ được. Cần hỏi thêm.':d.canBiet&&d.nguon!=='nguoi'?'Người đã đi qua nói là cần.':h(nguon)}${d.vi?' '+h(d.vi):''}</dd></div>
    <div><dt>Đã có tới đâu?</dt><dd>${d.muc>=3?'Theo điều bạn ghi, thực tại đã đáp lại.':d.muc?`Có dấu ở mức "${MUC[d.muc].ten}".`:'Chưa có bằng chứng.'} Cách đo rẻ nhất: ${h(d.do||'bạn chưa viết')}</dd></div>
    <div><dt>Xây được không?</dt><dd>${{duoc:`Có: cách "${h(d.cachDuoc)}" đã làm nó khá lên.`,kho:'Nhiều cách đã hỏng.',nghi:`Cách "${h(d.cachHong[0])}" không qua.`,'chua-biet':'Chưa thử cách nào.'}[d.xay]}</dd></div>
    <div><dt>Vai của nó</dt><dd>${b.chung.includes(id)?'Đi đường nào cũng cần, nên xây nó không uổng. ':''}${d.vai==='mui'?'Mũi nhọn: càng vượt trội càng hơn.':'Nền: đủ là dừng, đừng mài thêm.'}</dd></div></dl>
    ${ch.length?`<ul class="so">${ch.map(c=>`<li class="${c.huong===1?'tot':c.huong===-1?'xau':''}"><span>${h(c.loi||c.cach||'Một lần ghi')}</span><small class="mo">${ngayViet(c.ngay)}, ${MUC[c.muc].ten.toLowerCase()}</small></li>`).join('')}</ul>`:''}
    <div class="hang"><button class="nut chinh" data-l="den-buoc" data-id="${h(id)}">Làm một bước ở đây</button>${d.muc?'':`<button class="nut" data-l="tu-khai" data-id="${h(id)}" data-k="${d.tuKhai==='thieu'?'':'thieu'}">${d.tuKhai==='thieu'?'Bỏ dấu thiếu':'Tôi biết chắc là thiếu'}</button>`}<button class="chu gach" data-l="bo-dk" data-id="${h(id)}">Không đúng với tôi, bỏ đi</button></div>`);
}

// ───────── Mở thêm đường
function hopMoLoi(){
  const s=dung(hien()),co=new Set([...s.lo.values()].map(l=>l.phep)),gac=[...s.lo.values()].filter(l=>l.gac);
  moHop('Mở thêm đường',`<section class="doc"><h3>Nhờ AI mách đường riêng cho lĩnh vực này</h3><p class="mo">AI biết nhiều điều khung chung không biết, và cũng có thể sai. Mọi điều nó nói vào bản đồ trong sương, chờ bạn kiểm.</p>
      <div class="gui"><span class="mo">Những gì sẽ rời máy:</span>${guiGi(s).map(([k,v])=>`<span><span class="mo">${h(k)}:</span> ${h(v)}</span>`).join('')}</div>
      <div class="hang">${ai?`<button class="nut chinh" data-l="ai-lo">Gửi và nhờ mách</button>`:''}<button class="nut ${ai?'':'chinh'}" data-l="chep" data-k="lo">Chép lời mời</button></div>
      <details ${ai?'':'open'}><summary>Dán câu trả lời của AI vào đây</summary><form class="doc" data-f="dan-lo"><textarea name="t" rows="3" aria-label="Câu trả lời của AI" required></textarea><div class="hang"><button class="nut">Thẩm định và thêm</button></div></form></details><p class="loi" role="alert"></p></section>
    <section class="doc"><h3>Mở theo một lối nghĩ khác</h3><div class="lo">${Object.entries(PHEP).filter(([k])=>!co.has(k)).map(([k,p])=>`<button data-l="them-phep" data-k="${k}"><span>${h(p.ten)}</span><span class="y">${h(p.y)}</span></button>`).join('')||'<p class="mo">Cả tám lối nghĩ đều đang mở.</p>'}</div></section>
    ${gac.length?`<section class="doc"><h3>Đường đã gác</h3><div class="lo">${gac.map(l=>`<button data-l="chon-lo" data-id="${h(l.id)}"><span>${h(l.ten)}</span><small>mở lại</small><span class="y">${h(l.gac.vi)}</span></button>`).join('')}</div></section>`:''}
    <details><summary>Tự vẽ một con đường</summary><form class="doc" data-f="tu-ve"><label class="o">Tên con đường<input type="text" name="ten" maxlength="90" required></label><label class="o">Vì sao nó tới được?<input type="text" name="y" maxlength="280" required></label><label class="o">Điều phải đúng thì mới tới, mỗi dòng một điều<textarea name="can" rows="4" required></textarea></label><div class="hang"><button class="nut">Thêm đường</button></div></form></details>`);
}
function nhanLo(raw){
  const s=dung(hien()),n=ngayNay(),r=thamDinhLo(raw,n,ma('a'));
  const su=ghepLo(s,r,n);
  if(!them(...su))return;nhap.moi=r;
  xemLo=su.find(e=>e.loai==='them-lo').id;ve();
  const ds=su.filter(e=>e.loai==='them-lo');
  moHop('AI trả lời bạn',`${r.loi.length?`<div class="loi-ai">${docLoi(r.loi)}</div>`:''}${r.buocDau?`<section class="viec-ai doc"><p class="nhan">Việc của tuần này</p><h2 class="dai">${h(r.buocDau.buoc.viec)}</h2><dl class="dau2" style="margin:0"><div><dt>Được</dt><dd>${h(r.buocDau.buoc.dat)}</dd></div><div><dt>Chưa được</dt><dd>${h(r.buocDau.buoc.bac)}</dd></div></dl>${r.anToan?`<p class="antoan"><b>An toàn trước:</b> ${h(r.anToan)}</p>`:''}</section>`:''}<h3>${ds.length} con đường tới đó</h3><ul class="so">${ds.map(l=>`<li><b>${h(l.ten)}</b><span class="mo">${h(l.y)}</span>${l.la?'<small style="color:var(--vang)">Đường ít người biết là có</small>':''}</li>`).join('')}</ul>
    ${!r.buocDau&&r.anToan?`<p class="antoan"><b>An toàn trước:</b> ${h(r.anToan)}</p>`:''}
    ${r.bo.length?`<details><summary>${r.bo.length} điều bị loại khi thẩm định</summary><ul>${r.bo.map(([a,c])=>`<li>${h(a)}: ${h(c)}</li>`).join('')}</ul></details>`:''}
    <div class="hang">${r.buocDau?`<button class="nut chinh" data-l="xem-buoc">Xem việc của tuần này</button><button class="nut" data-l="dong">Xem trên bản đồ</button>`:`<button class="nut chinh" data-l="dong">Xem trên bản đồ</button>`}</div>`);
}
async function goiAi(nut,loi,xong){
  const cu=nut.textContent;nut.disabled=true;nut.textContent='Đang nghĩ, chừng nửa phút';
  try{xong((await ai(loi,{cache:false})).text);}
  catch(e){const p=$('.loi',hop);if(p)p.textContent=e.code==='not_granted'?'Bạn chưa cho phép gọi AI. Vẫn có thể chép lời mời và dán câu trả lời.':e.code==='rate_limited'?'AI đang quá tải. Bản đồ vẫn dùng được, thử lại sau ít phút.':e.message;}
  finally{if(nut.isConnected){nut.disabled=false;nut.textContent=cu;}}
}
const docLoi=x=>(Array.isArray(x)?x:x.split('\n')).map(p=>`<p>${h(p)}</p>`).join('');
// Người quay lại thường nhắn một câu theo cảm xúc hôm ấy. Sổ đi kèm để AI thấy cả điều đã xảy ra.
function hopHoiSo(nhan=''){
  const s=dung(hien()),so=soViet(s);nhap.nhan=nhan;nhap.loi=loiMoiSo(s,nhan,ngayNay());
  moHop('Hỏi AI, kèm sổ của bạn',`<form class="doc" data-f="hoi-so"><label class="o">Bạn đang nghĩ gì, hay đang kẹt ở đâu? Để trống cũng được.<textarea name="nhan" id="hoi-nhan" rows="3" maxlength="600">${h(nhan)}</textarea></label>
    <details><summary>Những gì sẽ rời máy</summary><div class="gui">${guiGi(s).map(([k,v])=>`<span><span class="mo">${h(k)}:</span> ${h(v)}</span>`).join('')}<span class="mo">Sổ:</span><pre>${h(so||'chưa có dòng nào')}</pre></div></details>
    <div class="hang">${ai?'<button class="nut chinh" name="cach" value="gui">Gửi cùng cuốn sổ</button>':''}<button class="nut ${ai?'':'chinh'}" name="cach" value="chep">Chép lời mời</button></div></form>
    <details ${ai?'':'open'}><summary>Dán câu trả lời của AI vào đây</summary><form class="doc" data-f="dan-so"><textarea name="t" rows="3" aria-label="Câu trả lời của AI" required></textarea><div class="hang"><button class="nut">Đọc câu trả lời</button></div></form></details><p class="loi" role="alert"></p>`);
}
function nhanSo(raw){
  const s=dung(hien()),r=thamDinhSo(raw,s),d=r.buoc&&docBan(s).dk.get(r.buoc.dk);
  if(!them({loai:'loi-ai',ngay:ngayNay(),text:r.loi.join('\n'),hoi:nhap.nhan??''}))return;ve();
  if(d)nhap.uAi={...r.buoc,kieu:d.tt==='mo'?'do':d.the==='muon'?'cham':'thu',anToan:s.anToan};
  moHop('Đọc sổ của bạn, AI nói',`<div class="loi-ai">${docLoi(r.loi)}</div>${r.hoiLai?`<p><b>${h(r.hoiLai)}</b></p><button class="chu gach" data-l="hoi-so">Trả lời câu này</button>`:''}
    ${d?`<section class="viec-ai doc"><p class="nhan">Việc kế tiếp nó đề nghị</p><h2 class="dai">${h(r.buoc.viec)}</h2><dl class="dau2" style="margin:0"><div><dt>Được</dt><dd>${h(r.buoc.dat)}</dd></div><div><dt>Chưa được</dt><dd>${h(r.buoc.bac)}</dd></div></dl></section>`:''}
    <p class="mo nho">Đây là lời khuyên, không phải bằng chứng. Không ngọn đèn nào đổi vì nó.</p>
    <div class="hang">${d?(s.thu.size&&[...s.thu.values()].some(t=>!t.dong)?'<span class="mo nho">Ghi kết quả bước đang mở trước, rồi nhận bước này.</span>':'<button class="nut chinh" data-l="nhan-ai">Nhận việc này</button>'):''}<button class="nut" data-l="dong">Về bản đồ</button></div>`);
}
function hopCach(){
  const s=dung(hien()),d=s.dk.get(nhap.p.dk);nhap.loi=loiMoiDoiCach(s,d);
  moHop('Tìm cách khác hẳn',`<p class="mo">Sẽ gửi: khát vọng, điều kiện đang kẹt, những cách đã thử và lời bạn ghi về chúng.</p><details><summary>Xem nguyên văn</summary><pre>${h(nhap.loi)}</pre></details>
    <div class="hang">${ai?`<button class="nut chinh" data-l="ai-cach-goi">Gửi và nhờ mách</button>`:''}<button class="nut" data-l="chep" data-k="cach">Chép lời mời</button></div>
    <details ${ai?'':'open'}><summary>Dán câu trả lời của AI vào đây</summary><form class="doc" data-f="dan-cach"><textarea name="t" rows="3" aria-label="Câu trả lời của AI" required></textarea><div class="hang"><button class="nut">Đọc các cách</button></div></form></details><p class="loi" role="alert"></p>`);
}
function nhanCach(raw){
  nhap.cach=thamDinhCach(raw);
  moHop('Những cách chưa thử',`<p class="mo">Lời mách, chưa kiểm. Chọn một, sửa theo ý bạn rồi mới bắt đầu.</p><div class="lo">${nhap.cach.map((c,i)=>`<button data-l="lay-cach" data-i="${i}"><span>${h(c.ten)}</span><small>${c.vong?'đi vòng':'xây'}</small><span class="y">${h(c.viec)}<br>${h(c.khac)}</span></button>`).join('')}</div>`);
}

// ───────── Soi chỗ kẹt
function hopSoi(tra={}){
  nhap.tra=tra;const r=soi(tra);
  if(r.hoi){const q=SOI.find(x=>x.id===r.hoi);
    moHop('Soi chỗ kẹt',`<div class="doc"><h3>${h(q.hoi)}</h3>${q.ghi?`<p class="mo nho">${h(q.ghi)}</p>`:''}<div class="lo">${q.chon.map(([k,t])=>`<button data-l="soi-tra" data-q="${q.id}" data-k="${k}"><span>${h(t)}</span></button>`).join('')}</div>${Object.keys(tra).length?`<button class="chu gach" data-l="soi-lui">Câu trước</button>`:''}</div>`);return;}
  soiKq=r.tang;
  moHop(TANG[r.tang].ten,`${thang(r.tang,{'thuc-hanh':tra.lam==='du'&&'bạn nói đã làm đủ','phuong-phap':tra.cach==='2'&&'bạn nói đã đổi cách','dieu-kien':tra.khoa==='khong'&&'bạn không thấy điều gì khóa','con-duong':false,'khat-vong':tra.gia==='muon'&&'bạn nói vẫn muốn'})}<p>${h(r.vi)}</p><p><b>${h(TANG[r.tang].hanh)}</b></p><p>${h(LAM_NGAY[r.tang])}</p><p class="mo nho">Kết luận này chỉ chắc bằng những gì bạn vừa trả lời. Nếu nó lệch với điều bạn biết, hãy tin điều bạn biết.</p>
    <div class="hang">${hien().su.length?`<button class="nut chinh" data-l="dong">Về bản đồ</button>`:`<button class="nut chinh" data-l="soi-dung">Dựng bản đồ từ đây</button>`}<button class="chu gach" data-l="soi">Soi lại</button></div>`);
}
const LAM_NGAY={'thuc-hanh':'Trong hai tuần tới, cắt bước xuống còn một phần ba và chỉ đếm số lần đã làm. Chưa đo kết quả.','phuong-phap':'Tuần này, hỏi một người đã qua đúng chỗ bạn đang kẹt: "Lúc kẹt ở đây, điều gì đã đổi?" Rồi thử cách của họ hai tuần, đo trước và sau.',
  'dieu-kien':'Tuần này, viết tên ba người, nơi hoặc thứ đã có sẵn điều bạn thiếu, và hỏi một nơi: "Tôi đỡ được việc gì để đi cùng?"','con-duong':'Tuần này, tìm một người đã tới cùng nơi mà không đi đường này. Hỏi họ bước đầu tiên là gì.',
  'khat-vong':'Hai tuần tới, dừng dồn sức. Viết một câu: "Điều tôi thật sự tìm ở đây là…". Rồi hỏi còn hình nào khác chứa được nó.','tiep-tuc':'Giữ nguyên cách làm. Chỉ ghi một ngày xem lại và một con số để so, rồi thôi tự xét mỗi ngày.','chua-do':'Hôm nay, làm lại đúng một việc bạn từng làm khi mới bắt đầu và so hai lần. Đó là mốc đầu tiên.'};
const PHEP_SOI={'phuong-phap':['nhap-mon','nguoc-dong','ban-nho','muon-luc'],'dieu-kien':['muon-luc','dung-khi','nguoc-dong','nhap-mon'],'con-duong':['doi-hinh','bac-cau','nguoc-dong','ban-nho'],'khat-vong':['doi-hinh','ban-nho','bac-cau','nhap-mon']};

function hopSo(){
  const s=dung(hien()),n=ngayNay(),th=thuoc(s,n),muc=[];
  for(const t of s.thu.values())muc.push({ngay:t.dong?.ngay??t.mo,l:t.dong?.kq==='dat'?'tot':t.dong?.kq==='khong'?'xau':'',a:t.viec,c:t.dong?`${{du:'Làm đủ',"mot-phan":'Làm một phần',chua:'Chưa làm'}[t.dong.lam]}${t.dong.kq?`, ${{dat:'được','lung-chung':'lưng chừng',khong:'chưa được'}[t.dong.kq]}`:''}. ${t.dong.loi}`:'Đang mở'});
  for(const l of s.lo.values())if(l.gac&&l.gac.vi!=='Nhường chỗ cho đường riêng của lĩnh vực này')muc.push({ngay:l.gac.ngay,l:'',a:'Gác đường: '+l.ten,c:l.gac.vi});
  for(const d of s.dk.values())if(d.bo)muc.push({ngay:d.bo.ngay,l:'',a:'Bỏ một điều kiện: '+d.text,c:d.bo.vi,lai:d.id});
  for(const t of s.huy)muc.push({ngay:t.huy,l:'',a:'Thôi một bước: '+t.viec,c:''});
  for(const q of s.quyet)if(q.vi)muc.push({ngay:q.ngay,l:'',a:'Lời của bạn',c:q.vi});
  for(const x of s.xet)muc.push({ngay:x.ngay,l:'',a:{con:'Vẫn muốn',het:'Đặt khát vọng xuống',toi:'Đã tới',doi:'Đổi sang điều khác'}[x.kq]??'Xét lại khát vọng',c:x.loi});
  for(const x of s.loiAi)muc.push({ngay:x.ngay,l:'',a:x.hoi?`Đã hỏi AI: ${x.hoi}`:'Lời AI',c:'',dai:x.text});
  muc.sort((a,b)=>b.ngay.localeCompare(a.ngay));
  moHop('Sổ',`<p>${h(th.loi)}</p>${muc.length?`<ul class="so">${muc.map(m=>`<li class="${m.l}"><span>${h(m.a)}</span><small class="mo">${ngayViet(m.ngay)}. ${h(m.c)}</small>${m.dai?`<details><summary>Đọc lại</summary>${docLoi(m.dai)}</details>`:''}${m.lai?`<button class="chu gach" data-l="lai-dk" data-id="${h(m.lai)}">Khôi phục</button>`:''}</li>`).join('')}</ul>`:'<p class="mo">Chưa có bước nào được ghi.</p>'}`);
}
const hopKhac=()=>moHop('Khác',`<div class="loi-khac" style="border:0;padding:0"><button class="chu gach" data-l="soi">Soi chỗ kẹt</button><button class="chu gach" data-l="sua-chi">Viết lại khát vọng</button><button class="chu gach" data-l="mau">Xem một hành trình mẫu</button>${mau?'':`<button class="chu gach" data-l="xuat">Lưu bản đồ ra tệp</button><button class="chu gach" data-l="chep-ban">Chép bản đồ thành chữ</button><button class="chu gach" data-l="nhap">Mở bản đồ từ tệp</button><button class="chu gach" data-l="dan-ban">Dán bản đồ đã chép</button><button class="chu gach loi" data-l="hoi-xoa">Xóa bản đồ và bắt đầu lại</button>`}</div><p class="mo nho">Bản đồ nằm trong trình duyệt này. Không gì được gửi đi trừ khi bạn bấm nhờ AI, và lúc đó bạn thấy trước những gì sẽ gửi.</p>`);
const hopSua=()=>{const s0=dung(hien()),c=s0.chi,toi=s0.xet.at(-1)?.kq==='toi';moHop('Viết lại khát vọng',`<form class="doc" data-f="sua-chi"><p class="mo">Sửa lời hay sửa hoàn cảnh thì bản đồ giữ nguyên. Nếu đây là một điều khác hẳn, bản đồ cũ được gác lại trong sổ và mở bản đồ mới.</p>${[['text','Điều muốn kiến tạo'],['canh','Ngày ấy tới, người ngoài thấy gì?'],['vi','Điều cốt lõi mình thật sự tìm'],['giu','Điều không chịu đánh đổi']].map(([k,t])=>`<label class="o">${t}<input type="text" name="${k}" maxlength="280" value="${h(c[k])}"  ${k==='text'?'required':''}></label>`).join('')}<label class="o">Hoàn cảnh lúc này<textarea name="hoan" maxlength="1200" rows="4">${h(c.hoan)}</textarea></label><fieldset><legend>Giờ mỗi tuần</legend>${chon('gio',GIO,String(c.gio??''))}</fieldset>
    <fieldset><legend>Lần sửa này là</legend>${chon('kieu',[['loi','Vẫn điều ấy, nói lại cho đúng'],['khac','Một điều khác hẳn']],toi?'khac':'loi')}</fieldset><fieldset id="p-phan" ${toi?'':'hidden'}><legend>Ai hay điều gì sẽ nói "đã tới"?</legend>${chon('phan',Object.entries(PHAN).map(([k,p])=>[k,p.hoi,p.vd]),c.phan,'luoi')}</fieldset><p class="loi" role="alert"></p><div class="hang"><button class="nut chinh">Ghi lại</button></div></form>`);};
const tai=(ten,t)=>{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([t],{type:'application/json'}));a.download=ten;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1e3);};
async function chep(t,loi='Đã chép. Dán vào AI bạn tin dùng, rồi mang câu trả lời về đây.'){try{await navigator.clipboard.writeText(t);bao(loi);}catch{const p=document.createElement('pre');p.textContent=t;p.tabIndex=0;$('.trong',hop).append(p);getSelection().selectAllChildren(p);bao('Trình duyệt không cho chép. Nội dung hiện ở cuối, đã được bôi chọn.');}}
const buocCua=(id,kieu)=>{const s=dung(hien()),b=docBan(s),u=ungVien(s,{...b,theo:null}).find(x=>x.dk===id),d=b.dk.get(id);return u&&(!kieu||u.kieu===kieu)?{...u,cach:u.kieu==='luyen'?d.cachDuoc:''}:{dk:id,kieu:kieu??(d.tt==='mo'?'do':'trinh'),viec:kieu?'':d.do||d.text,vi:!kieu&&d.tt==='mo'?'Đo một mốc trước đã.':kieu==='muon'?'Ai, nơi nào hoặc thứ gì đã có sẵn điều này?':kieu==='thu'?'Khác về nguyên lý, không chỉ đổi thầy hay đổi sách.':'Đem ra một hoàn cảnh khác.'};};

// ───────── Lệnh
const moBan=x=>{const b=doc(x);mau=null;nhap.loiDoc=null;luu(b);xemLo=null;dongHop();ve();bao('Đã mở bản đồ.');};
const L={
  nhay:()=>{$('.buoc').scrollIntoView({behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth',block:'center'});$('.buoc .nut').focus({preventScroll:true});},
  'hoi-so':()=>hopHoiSo(),'nhan-ai':()=>hopNhan(nhap.uAi),
  dong:dongHop,'xem-buoc':()=>{dongHop();$('#bang').scrollIntoView();},'ve-dau':()=>{dongHop();ve();scrollTo(0,0);},so:hopSo,khac:hopKhac,'mo-loi':hopMoLoi,'sua-chi':hopSua,
  'xem-lo':e=>{xemLo=e.dataset.id;const id=e.dataset.id;ve();[...man.querySelectorAll('[data-l="xem-lo"]')].find(x=>x.dataset.id===id)?.focus();},
  'chon-lo':e=>{const s=dung(hien()),n=ngayNay();if(them({loai:'chon-lo',ngay:n,id:e.dataset.id})){xemLo=e.dataset.id;dongHop();ve();bao(s.theo?'Đã đổi đường. Những đèn đường nào cũng cần vẫn giữ nguyên ánh sáng.':'Đã chọn. Vẫn đổi được bất cứ lúc nào.');}},
  'bo-qua':()=>{buocBo++;ve();$('[data-l="bo-qua"]')?.focus();},
  nhan:e=>{const s=dung(hien()),b=docBan(s),u=ungVien(s,b)[+e.dataset.i];hopNhan({...u,cach:u.kieu==='luyen'?b.dk.get(u.dk).cachDuoc:''});},
  'den-buoc':e=>{if(docBan(dung(hien())).dang.length){dongHop();bao('Đang có một bước mở. Ghi kết quả của nó trước đã.');return;}hopNhan(buocCua(e.dataset.id));},
  goi:e=>{const o=$(`[name="${e.dataset.o}"]`,hop);o.value=e.textContent;o.focus();const i=o.value.indexOf('…');if(i>=0)o.setSelectionRange(i,i+1);},
  den:e=>hopDen(e.dataset.id),'dong-thu':e=>hopDong(dung(hien()).thu.get(e.dataset.id)),
  'tu-khai':e=>{if(them({loai:'sua-dk',ngay:ngayNay(),id:e.dataset.id,tuKhai:e.dataset.k||null})){dongHop();ve();}},
  'bo-dk':e=>{if(them({loai:'bo-dk',ngay:ngayNay(),id:e.dataset.id,vi:'Không đúng với tôi'})){dongHop();ve();bao('Đã bỏ khỏi mọi con đường.');}},
  'huy-thu':e=>{if(them({loai:'huy-thu',ngay:ngayNay(),id:e.dataset.id})){ve();bao('Đã thôi bước này. Không tính là hỏng.');}},
  'lai-dk':e=>{if(them({loai:'lai-dk',ngay:ngayNay(),id:e.dataset.id})){dongHop();ve();}},
  'them-dk':()=>moHop('Một điều phải đúng thì mới tới',`<form class="doc" data-f="them-dk"><label class="o">Điều ấy là gì?<input type="text" name="text" maxlength="160" required placeholder="ví dụ: có người trông con vào tối thứ bảy"></label><label class="o">Cách rẻ nhất để biết đang có tới đâu<input type="text" name="do" maxlength="280"></label><p class="loi" role="alert"></p><div class="hang"><button class="nut chinh">Thắp thêm một ngọn đèn chờ</button></div></form>`),
  'da-toi':()=>moHop('Đã tới',`<form class="doc" data-f="da-toi"><label class="o">Kể một câu về lúc bạn biết mình đã tới. Câu này là của bạn, không ai chấm.<textarea name="loi" rows="3" maxlength="400" required></textarea></label><p class="loi" role="alert"></p><div class="hang"><button class="nut chinh">Khép lại chặng này</button></div></form>`),
  'chon-pd':e=>{const {dk,tang}=nhap.p,k=e.dataset.k,n=ngayNay(),s=dung(hien()),t=s.thu.get(nhap.p.thu);
    if(tang!=='tiep-tuc')them({loai:'phan-dinh',ngay:n,dk,tang,chon:k});
    if(k==='lai')hopNhan({dk,kieu:t.loai,viec:t.viec,cach:t.cach,vi:'Viết lại việc này cho nhỏ tới mức một ngày tệ vẫn làm được. Giữ nguyên hai dấu nếu được.',dat:t.dat,bac:t.bac});
    else if(k==='tim')hopNhan(buocCua(dk));else if(k==='cach')hopNhan(buocCua(dk,'thu'));else if(k==='muon')hopNhan(buocCua(dk,'muon'));
    else if(k==='ai-cach')hopCach();else if(k==='mo-loi')hopMoLoi();else if(k==='doi-hinh')hopSua();
    else if(k==='con-muon'){them({loai:'xet-chi',ngay:n,kq:'con'});dongHop();ve();}
    else if(k==='gac-chi'){const b=docBan(s);them({loai:'xet-chi',ngay:n,kq:'het'},...b.mo.map(l=>({loai:'gac-lo',ngay:n,id:l.id,vi:'Đặt khát vọng xuống một thời gian'})));dongHop();ve();}
    else if(k.startsWith('sang:')){const id=k.slice(5);if(them(...(s.theo?[{loai:'gac-lo',ngay:n,id:s.theo,vi:nhap.p.vi}]:[]),{loai:'chon-lo',ngay:n,id})){xemLo=id;dongHop();ve();}}
    else{dongHop();ve();}},
  'them-phep':e=>{const s=dung(hien()),n=ngayNay(),id='l-'+e.dataset.k;const su=s.lo.has(id)?[{loai:'chon-lo',ngay:n,id}]:khaiLo(s.chi,n,[e.dataset.k],s.von).filter(x=>x.loai==='them-lo'||!s.dk.has(x.id));if(them(...su)){xemLo=id;dongHop();ve();}},
  chep:e=>chep(e.dataset.k==='lo'?loiMoiKhaiLo(dung(hien())):nhap.loi),
  'ai-lo':e=>goiAi(e,loiMoiKhaiLo(dung(hien())),nhanLo),'ai-cach-goi':e=>goiAi(e,nhap.loi,nhanCach),
  'lay-cach':e=>{const c=nhap.cach[+e.dataset.i];hopNhan({dk:nhap.p.dk,kieu:c.vong?'muon':'thu',viec:c.viec,cach:c.ten,vi:c.khac||'Một cách chưa thử.',dat:c.dat,bac:c.bac});},
  soi:()=>hopSoi(),'soi-tra':e=>hopSoi({...nhap.tra,[e.dataset.q]:e.dataset.k}),'soi-lui':()=>{const k=Object.keys(nhap.tra);hopSoi(Object.fromEntries(k.slice(0,-1).map(x=>[x,nhap.tra[x]])));},
  'soi-dung':()=>{dongHop();veKhoi();$('#text').focus();},
  'chua-ro':()=>moHop('Bắt đầu từ dấu vết',`<form class="doc" data-f="dau-vet"><p class="mo">Khát vọng ít khi nằm sẵn đâu đó chờ tìm. Nó lớn lên từ việc đã làm. Trả lời một câu là đủ.</p>
    ${[['a','Việc gì bạn từng làm lâu mà không ai bảo?'],['b','Người ta hay nhờ bạn chuyện gì?'],['c','Thấy người khác làm dở điều gì thì bạn khó chịu, muốn làm lại?']].map(([k,t])=>`<label class="o">${t}<input type="text" name="${k}" maxlength="200"></label>`).join('')}<p class="loi" role="alert"></p><div class="hang"><button class="nut chinh">Dùng dấu vết này</button></div></form>`),
  mau:()=>moHop('Hành trình mẫu',`<p class="mo">Sáu nhân vật do người viết công cụ đặt ra để thử khung. Kéo theo tuần để thấy bản đồ đổi.</p><div class="lo">${MAU.map(m=>`<button data-l="xem-mau" data-id="${m.id}"><span>${h(m.ten)}</span><span class="y">${h(m.nguoi)}</span></button>`).join('')}</div>`),
  'xem-mau':e=>{const m=MAU.find(x=>x.id===e.dataset.id);mau={m,goc:'2027-01-04',tuan:0};mau.ban=dungMau(m,mau.goc,0);xemLo=null;dongHop();ve();scrollTo(0,0);},
  'thoat-mau':()=>{mau=null;xemLo=null;dongHop();ve();scrollTo(0,0);},
  xuat:()=>tai('kien-menh.json',JSON.stringify(ban)),'xuat-tho':()=>tai('kien-menh-cu.txt',localStorage.getItem(KHOA)??''),
  'chep-ban':()=>chep(JSON.stringify(ban),'Đã chép bản đồ. Dán vào nơi bạn giữ ghi chú.'),
  'dan-ban':()=>moHop('Dán bản đồ đã chép',`<form class="doc" data-f="dan-ban"><p class="mo">Bản đồ đang mở sẽ được thay bằng bản này.</p><textarea name="t" rows="4" aria-label="Bản đồ đã chép" required></textarea><p class="loi" role="alert"></p><div class="hang"><button class="nut chinh">Mở bản này</button></div></form>`),
  nhap:()=>{const i=document.createElement('input');i.type='file';i.accept='.json,application/json';i.onchange=async()=>{try{moBan(await i.files[0].text());}catch(e){bao(e.message);}};i.click();},
  'hoi-xoa':()=>moHop('Xóa bản đồ này?',`<p>Khát vọng, các bước và mọi điều đã ghi sẽ mất khỏi trình duyệt này. Không lấy lại được trừ khi bạn đã lưu ra tệp.</p><div class="hang"><button class="nut" data-l="xuat">Lưu ra tệp trước</button><button class="nut" data-l="xoa">Xóa hẳn</button></div>`),
  xoa:()=>{ban=trong();try{localStorage.removeItem(KHOA);}catch{}boNhap();nhap={};soiKq=null;xemLo=null;dongHop();ve();},
  'ghi-cong':()=>moHop('Ghi giờ đã làm',`<form class="doc" data-f="cong"><p class="mo">Giờ không thắp đèn. Ghi để đối chiếu công đã đổ với điều đã thật sự đổi.</p><label class="o">Số giờ<input type="number" name="gio" min="0.5" max="200" step="0.5" required inputmode="decimal"></label><p class="loi" role="alert"></p><div class="hang"><button class="nut chinh">Ghi</button></div></form>`)
};
const F={
  'dan-ban':d=>{try{moBan(d.t);}catch(e){$('.loi',hop).textContent=e.message;}},
  'lap-chi':d=>{const n=hom();if(!d.phan){const p=$('.loi[role=alert]',man);p.textContent='Hãy chọn ai hay điều gì sẽ nói "đã tới". Chọn gần đúng cũng được, sau này sửa.';p.scrollIntoView({block:'center'});return;}
    const cu=nhap.loiDoc?trong():ban;const von=d.von?[{loai:'them-von',ngay:n,id:ma('v'),text:d.von}]:[];
    let m;try{m=ghi(cu,{loai:'lap-chi',ngay:n,...d},...von);const s=dung(m),phep=PHEP_SOI[soiKq]??nhap.phep??null;m=ghi(m,...khaiLo(s.chi,n,phep,s.von),...(soiKq?[{loai:'phan-dinh',ngay:n,tang:soiKq,chon:'soi'}]:[]));}catch(e){$('.loi[role=alert]',man).textContent=e.message;return;}
    luu(m);boNhap();nhap={loiDoc:nhap.loiDoc};soiKq=null;ve();scrollTo(0,0);man.focus({preventScroll:true});if(d.cach==='ai'){hopMoLoi();$('[data-l="ai-lo"]',hop).click();}},
  nhan:d=>{const n=ngayNay();if(/…/.test(d.dat+d.bac)){$('.loi',hop).textContent='Còn chỗ "…" chưa điền con số.';return;}if(them({loai:'mo-thu',ngay:n,id:ma('t'),dk:nhap.u.dk,kieu:nhap.u.kieu,viec:d.viec,cach:d.cach,dat:d.dat,bac:d.bac,gio:nhap.u.gio,han:themNgay(n,+d.han)})){dongHop();ve();scrollTo({top:0});bao('Đã bắt đầu. Làm xong hãy quay lại, kể cả khi hỏng.');}},
  dong:d=>{if(!d.lam)return $('.loi',hop).textContent='Hãy cho biết đã làm tới đâu.';if(d.lam!=='chua'&&(!d.kq||!d.muc))return $('.loi',hop).textContent='Hãy chọn kết quả và chỗ dựa để biết.';if(+d.muc>=3&&d.kq==='dat'&&d.lam==='du'&&!d.loi.trim()){$('[name=loi]',hop).focus();return $('.loi',hop).textContent='Kể một câu: ai hay điều gì đã trả lời, và họ đã làm gì?';}
    if(them({loai:'dong-thu',ngay:ngayNay(),id:nhap.t.id,...d,muc:d.muc??0})){ve();hopPhan(nhap.t.dk);}},
  'khac-y':d=>{if(them({loai:'phan-dinh',ngay:ngayNay(),dk:nhap.p.dk,tang:nhap.p.tang,chon:'khac',vi:d.vi})){dongHop();ve();bao('Đã ghi lời bạn vào sổ.');}},
  'hoi-so':d=>{nhap.nhan=d.nhan.trim();nhap.loi=loiMoiSo(dung(hien()),nhap.nhan,ngayNay());if(d.cach==='chep')chep(nhap.loi);else goiAi($('[value="gui"]',hop),nhap.loi,nhanSo);},
  'dan-so':d=>{try{nhanSo(d.t);}catch(e){$('.loi',hop).textContent=e.message;}},
  'dan-lo':d=>{try{nhanLo(d.t);}catch(e){$('.loi',hop).textContent=e.message;}},'dan-cach':d=>{try{nhanCach(d.t);}catch(e){$('.loi',hop).textContent=e.message;}},
  'tu-ve':d=>{const n=ngayNay(),ds=d.can.split('\n').map(x=>x.trim()).filter(Boolean).slice(0,8).map(text=>({loai:'them-dk',ngay:n,id:ma('u'),text,nguon:'nguoi'})),id=ma('l');if(them(...ds,{loai:'them-lo',ngay:n,id,ten:d.ten,y:d.y,doi:'bạn chưa viết',vo:'bạn chưa viết',can:[...[idMuon(dung(hien()))].filter(Boolean),...ds.map(x=>x.id)]})){xemLo=id;dongHop();ve();}},
  'sua-chi':d=>{const n=ngayNay(),s=dung(hien());if(d.kieu!=='khac'){delete d.phan;if(them({loai:'lap-chi',ngay:n,...d})){dongHop();ve();}return;}
    // Điều khác hẳn: gác mọi đường cũ, thôi bước đang mở, dựng bản đồ mới với những ngọn đèn mới.
    const moi={...s.chi,...d,gio:d.gio===''?null:+d.gio};const dau='b'+n.replaceAll('-','')+(dem++)+'-';
    if(them({loai:'xet-chi',ngay:n,kq:'doi',loi:'Từ: '+s.chi.text},...[...s.thu.values()].filter(t=>!t.dong).map(t=>({loai:'huy-thu',ngay:n,id:t.id})),...[...s.lo.values()].filter(l=>!l.gac).map(l=>({loai:'gac-lo',ngay:n,id:l.id,vi:'Thuộc về: '+s.chi.text})),
      {loai:'lap-chi',ngay:n,...d},...khaiLo(moi,n,null,s.von,dau))){xemLo=null;dongHop();ve();scrollTo(0,0);if(ai)hopMoLoi();}},
  'them-dk':d=>{const id=ma('u');if(them({loai:'them-dk',ngay:ngayNay(),id,text:d.text,do:d.do,nguon:'nguoi'},{loai:'sua-dk',ngay:ngayNay(),id,lo:[xemLo]})){dongHop();ve();}},
  'da-toi':d=>{if(them({loai:'xet-chi',ngay:ngayNay(),kq:'toi',loi:d.loi})){dongHop();ve();scrollTo({top:0});}},
  cong:d=>{if(them({loai:'ghi-cong',ngay:ngayNay(),gio:+d.gio})){dongHop();ve();}},
  'dau-vet':d=>{const v=(d.a||d.b||d.c||'').trim();if(!v){$('.loi',hop).textContent='Một câu là đủ, câu nào cũng được.';return;}
    nhap={...nhap,text:`Xem chuyện "${v}" có thể lớn thành điều gì`,von:v,mo:false,phep:['bac-cau','ban-nho','nhap-mon','doi-hinh']};dongHop();veKhoi();$('#text').focus();bao('Sửa câu này theo ý bạn, rồi chọn ai sẽ nói "đã tới".');}
};
document.addEventListener('click',e=>{const b=e.target.closest('[data-l]');if(b)L[b.dataset.l]?.(b);else if(e.target===hop)dongHop();});
document.addEventListener('submit',e=>{e.preventDefault();const f=e.target.dataset.f;if(f)F[f](Object.fromEntries(new FormData(e.target,e.submitter)));});
document.addEventListener('change',e=>{if(e.target.name==='lam'&&hop.open){$('#p-tro').hidden=e.target.value==='du';$('#p-kq').hidden=e.target.value==='chua';}
  if(e.target.name==='muc'&&hop.open)$('#nh-loi').textContent=+e.target.value>=3?'Ai hay điều gì đã trả lời, và họ đã làm gì?':'Đã xảy ra chuyện gì? Nếu muốn ghi';
  if(e.target.name==='kieu'&&$('#p-phan'))$('#p-phan').hidden=e.target.value!=='khac';});
document.addEventListener('input',e=>{if(['text','hoan'].includes(e.target.id)){nhap[e.target.id]=e.target.value;try{localStorage.setItem(NHAP,JSON.stringify({text:nhap.text,hoan:nhap.hoan}));}catch{}}if(e.target.id==='tuan'){mau.tuan=+e.target.value;mau.ban=dungMau(mau.m,mau.goc,mau.tuan);const x=scrollY;ve();scrollTo(0,x);$('#tuan').focus();}});

ve();
// AI chỉ có khi trang chạy ở nơi cho phép; không có thì vẫn dùng được trọn vẹn bằng cách chép và dán.
globalThis.claude?.use?.('sample').then(f=>{ai=f;if(ai&&!hien().su.length&&!hop.open){const g=$('[data-f="lap-chi"]');if(g){const d=Object.fromEntries(new FormData(g)),a=document.activeElement?.id;Object.assign(nhap,{text:d.text,hoan:d.hoan,phan:d.phan});veKhoi();if(a)$('#'+a)?.focus();}}}).catch(()=>{});
