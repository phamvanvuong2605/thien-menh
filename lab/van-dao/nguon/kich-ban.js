{
const $=(s,g=document)=>g.querySelector(s), $$=(s,g=document)=>[...g.querySelectorAll(s)];
const an=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const net=s=>an(s).replace(/\*([^*]+)\*/g,'<em>$1</em>');
const doan=a=>a.map(x=>`<p>${net(x)}</p>`).join('');
const kho={doc(k){try{return JSON.parse(localStorage.getItem(k))}catch{return null}},ghi(k,v){try{localStorage.setItem(k,JSON.stringify(v));return true}catch{return false}},xoa(k){try{localStorage.removeItem(k)}catch{}}};
const ve='<a class="ve" href="#dau">← Mọi tác phẩm</a>';

/* trang đầu */
$('#ds').innerHTML=VD.ds.map(t=>`<li><a href="#${t.id}"><b>${an(t.ten)}</b><span>${an(t.moi)}</span><small>${an(t.loai)}</small></a></li>`).join('');

/* Tức Kinh */
const K='van-dao:tuc-kinh:le', THU=['den','son','than','cham'];
let kt=-1, lop=0, chep='';
const le=kho.doc(K)||{};
function veKinh(){
  const {BIA,TIET,TAY}=VD.kinh, bia=kt<0, t=bia?null:TIET[kt], co=bia?BIA.le:t.le;
  const tay=THU.filter(x=>co.some(l=>l[0]===x)), hien=tay.slice(0,lop);
  const sau=tay[lop];
  const chu=hien.map(h=>co.filter(l=>l[0]===h).map((l,i,a)=>`<blockquote class="${h}">${net(l[1])}${i===a.length-1?`<cite>${TAY[h].ten}${kt<1?', '+an(TAY[h].ai):''}</cite>`:''}</blockquote>`).join('')).join('');
  const cua=le[kt];
  $('#tuc-kinh').innerHTML=`${ve}<h1>${BIA.ten}<span lang="zh-Hant">${BIA.han}</span></h1>
  <nav class="muc-luc" aria-label="Các tiết"><button data-t="-1" aria-current="${bia}">Bìa</button>${TIET.map((x,i)=>`<button data-t="${i}" aria-current="${i===kt}">${x.so.replace('Tiết thứ ','')}</button>`).join('')}</nav>
  <div class="to"><section class="kinh">${bia?`<h2>Bìa sách</h2><p style="font-size:18px">${an(BIA.dan)}</p>`:`<h2>${t.so}</h2>${t.kinh.map(d=>`<p>${an(d)}</p>`).join('')}${t.chay?'<div class="chay" role="img" aria-label="Phần dưới trang bị cháy"></div>':''}`}</section>
  <section class="le" aria-live="polite">${chu}
  ${sau?`<div class="hang"><button class="nut" id="k-tiep">${lop?'Người sau viết thêm':'Xem chữ ngoài lề'}</button>${tay.length-lop>1?'<button class="phu" id="k-het">Mở hết</button>':''}</div>`
  :bia?'<button class="nut" id="k-mo">Mở trang đầu</button>'
  :`${cua!==undefined?`<blockquote class="ban" id="k-cua"></blockquote><div class="hang"><button class="phu" id="k-sua">Sửa</button><button class="phu" id="k-xoa">Xóa</button></div>`
   :`<label for="k-viet" class="nho">Lề còn chỗ. Muốn viết thì viết, để trống cũng được.</label><textarea id="k-viet" maxlength="2000"></textarea><button class="nut" id="k-luu">Viết vào lề</button>`}
   <div class="hang">${kt<TIET.length-1?'<button class="phu" id="k-sang">Sang tiết sau</button>':'<button class="phu" id="k-dong">Gấp kinh lại</button>'}${Object.keys(le).length?'<button class="phu" id="k-chep">Chép ra mọi lời tôi đã viết</button>':''}</div>
   <p class="nho" role="status">${chep||'Lời bạn viết chỉ nằm trong trình duyệt này. Không ai đọc, không ai chấm.'}</p>`}
  </section></div>`;
  chep='';
  if(cua!==undefined&&$('#k-cua'))$('#k-cua').textContent=cua;
}
$('#tuc-kinh').addEventListener('click',e=>{
  const b=e.target.closest('button'); if(!b)return;
  const di=n=>{kt=n;lop=0;veKinh();$('#tuc-kinh').scrollIntoView()};
  let dich;
  if(b.dataset.t!==undefined)return di(+b.dataset.t);
  if(b.id==='k-tiep'){lop++;dich='#k-tiep,#k-viet,#k-sua,#k-mo'}
  if(b.id==='k-het'){lop=9;dich='#k-viet,#k-sua'}
  if(b.id==='k-mo')return di(0);
  if(b.id==='k-sang')return di(kt+1);
  if(b.id==='k-dong'){location.hash='dau';kt=-1;lop=0;return}
  if(b.id==='k-luu'){const v=$('#k-viet').value.trim();if(!v)return;le[kt]=v;if(!kho.ghi(K,le))chep='Trình duyệt không cho lưu. Lời này sẽ mất khi đóng trang.';dich='#k-sua'}
  if(b.id==='k-sua'){const v=le[kt];delete le[kt];lop=9;veKinh();$('#k-viet').value=v;$('#k-viet').focus();return}
  if(b.id==='k-xoa'){delete le[kt];Object.keys(le).length?kho.ghi(K,le):kho.xoa(K);chep='Đã xóa.';dich='#k-viet'}
  if(b.id==='k-chep'){const v=Object.keys(le).sort((a,c)=>a-c).map(i=>VD.kinh.TIET[i].so+'\n'+le[i]).join('\n\n');
    const xong=m=>{chep=m;veKinh()};(navigator.clipboard?.writeText(v)||Promise.reject()).then(()=>xong('Đã chép vào bộ nhớ tạm.'),()=>xong('Trình duyệt không cho chép.'));return}
  veKinh();if(dich)$(dich)?.focus({preventScroll:true});
});

/* Độ */
const D=VD.do, VT={mui:[25,53],noc:[42,40],khoang:[43,58],bep:[62,56],lai:[77,50]};
let s;
const KD='van-dao:do';
const phien={doc(){try{return JSON.parse(sessionStorage.getItem(KD))}catch{return null}},ghi(){try{sessionStorage.setItem(KD,JSON.stringify(s))}catch{}}};
const moi=()=>({b:'mo',i:0,cho:null,biet:[],them:false,noi:null,set:null,n:0,ben:null});
s=phien.doc()||moi();
$('#do').innerHTML=`<div class="song">${VD.tranhDo}<div class="set"></div>${Object.keys(VT).map(k=>`<button class="cho" data-cho="${k}" style="left:${VT[k][0]}%;top:${VT[k][1]}%"><span>${D.CHO[k].ten}</span></button>`).join('')}</div><div class="loi"></div>`;
function canhVat(){
  const g=(id,a,v)=>$('#do #'+id).setAttribute(a,v), i=s.b==='chang'?s.i:s.b==='mo'?0:4, sang=s.b==='sau'||s.b==='ben'||s.b==='het';
  g('sg','opacity',sang?.35:[.12,.3,.95,.55,.45][i]); g('lo','opacity',!sang&&i>=2?1:0);
  g('d1','stop-color',sang?'#6f8f98':'#0a141a'); g('d2','stop-color',sang?'#e3c3a6':['#23424a','#1d3a42','#2c474d','#1a3138','#1f3340'][i]);
  g('sao','opacity',sang?0:1); g('day','opacity',s.b==='set'?1:0); g('chay','opacity',sang?1:0);
  g('thung','transform',s.b==='set'?'translate(130 34)':'');
}
function veDo(cuon){
  canhVat();
  const L=$('#do .loi'), ch=D.CHANG[s.i];
  const chon=s.b==='chang'&&!s.cho;
  $$('#do .cho').forEach(b=>{b.disabled=!chon;b.setAttribute('aria-pressed',s.b==='chang'&&s.cho===b.dataset.cho)});
  const nut=(id,t)=>`<button class="nut" data-v="${id}">${t}</button>`;
  const ds=o=>`<div class="chon">${o.map(([v,t])=>`<button data-v="${v}">${net(t)}</button>`).join('')}</div>`;
  let h='';
  if(s.b==='mo')h=`${ve}<h1>Độ</h1>${doan(D.MO_DAU)}${nut('len','Lên đò')}`;
  if(s.b==='chang'){
    h=`<h2>${ch.ten}<small>${ch.gio}</small></h2>`;
    if(!s.cho)h+=`${ch.dan?doan([ch.dan]):''}<p>Bạn ngồi đâu?</p>${ds(Object.keys(D.CHO).map(k=>['cho:'+k,D.CHO[k].ten]))}`;
    else{const c=ch.canh[s.cho];h+=doan(c.chu)+(c.them?s.them?doan(c.them.chu):ds([['them',c.them.nhan]]):'')+
      (ch.vong?`<p class="vong">${net(ch.vong.filter(v=>v[0]!==s.cho).slice(0,2).map(v=>v[1]).join(' '))}</p>`:'')+nut('tiep',s.i<3?'Đò đi tiếp':'Có tiếng động')}
  }
  if(s.b==='vole'){const V=D.VO_LE,co=V.noi.map((n,i)=>[n,i]).filter(([n])=>n.can.every(c=>s.biet.includes(c)));
    h=`<h2>${V.ten}<small>${V.gio}</small></h2>${doan(V.mo)}`+(s.noi===null?ds(co.map(([n,i])=>['noi:'+i,n.nhan])):doan(V.noi[s.noi].chu)+doan(V.sau)+nut('thung','Dây được thả ra'))}
  if(s.b==='set'){const S=D.NOI_DUNG_SET;h=s.set?`<h2>${S.cho[s.set].chu[s.n][0]}</h2>${doan([].concat(S.cho[s.set].chu[s.n][1]))}${nut('set',s.n<2?'…':'Rồi im')}`:`<p>${an(S.hoi)}</p>${ds(Object.entries(S.cho).map(([k,v])=>['set:'+k,v.nhan]))}`}
  if(s.b==='sau')h=doan(D.SAU_SET)+`<p>${an(D.BEN.hoi)}</p>`+ds(Object.entries(D.BEN.cho).map(([k,v])=>['ben:'+k,v.nhan]));
  if(s.b==='het')h=`<h2>${net(D.BEN.cho[s.ben].nhan)}</h2>${doan(D.BEN.cho[s.ben].chu)}<p class="vong">${an(D.HET)}</p><div class="hang">${nut('lai','Lên chuyến tối mai')}${ve}</div>`;
  L.innerHTML=h; phien.ghi();
  if(cuon){L.tabIndex=-1;L.focus({preventScroll:true});$('#do').scrollIntoView()}
}
const set=()=>{const f=$('#do .set');f.classList.remove('danh');void f.offsetWidth;f.classList.add('danh')};
function lam(v){
  const [a,b]=v.split(':'); let cuon=true;
  if(a==='len')s.b='chang';
  if(a==='cho'){s.cho=b;s.them=false;s.biet.push(...[].concat(D.CHANG[s.i].canh[b].biet||[]))}
  if(a==='them'){s.them=true;const c=D.CHANG[s.i].canh[s.cho].them;if(c.biet)s.biet.push(c.biet);cuon=false}
  if(a==='tiep'){s.cho=null;if(s.i<3)s.i++;else s.b='vole'}
  if(a==='noi'){s.noi=+b;cuon=false}
  if(a==='thung')s.b='set';
  if(a==='set'){if(b){s.set=b;s.n=0;set()}else if(s.n<2){s.n++;set()}else s.b='sau'}
  if(a==='ben'){s.ben=b;s.b='het'}
  if(a==='lai')s=moi();
  veDo(cuon);
}
$('#do').addEventListener('click',e=>{const b=e.target.closest('button');if(!b||b.disabled)return;lam(b.dataset.cho?'cho:'+b.dataset.cho:b.dataset.v)});

/* đường đi */
function mo(){
  const id=location.hash.slice(1)||'dau', co=$$('main').some(m=>m.id===id)?id:'dau';
  $$('main').forEach(m=>m.hidden=m.id!==co);
  if(co==='tuc-kinh')veKinh(); if(co==='do')veDo(false);
  document.title=co==='dau'?'Văn Đạo':VD.ds.find(t=>t.id===co).ten+' · Văn Đạo';
  scrollTo(0,0);
}
addEventListener('hashchange',mo); mo();
}
