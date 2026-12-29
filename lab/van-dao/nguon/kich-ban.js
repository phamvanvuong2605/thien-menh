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
// b: cảnh đang ở; noi: điều đã nói; ban: chuyện cái thúng; tho: bà có được dặn không; kq: chuyến đò ra sao
const moi=()=>({v:2,b:'mo',i:0,cho:null,biet:[],them:false,noi:[],vua:null,ban:null,cau:null,tho:null,set:null,n:0,ben:null});
const cu=phien.doc(); s=cu&&cu.v===2?cu:moi();
const kq=()=>s.ban==='dao'?'dao':s.tho?'song':'chet';
$('#do').innerHTML=`<div class="song"><div class="san">${VD.tranhDo}${Object.keys(VT).map(k=>`<button class="cho" data-cho="${k}" style="left:${VT[k][0]}%;top:${VT[k][1]}%"><span>${D.CHO[k].ten}</span></button>`).join('')}</div><div class="set"></div></div><div class="loi"></div>`;
function canhVat(){
  const g=(id,a,v)=>$('#do #'+id).setAttribute(a,v), i=s.b==='chang'?s.i:s.b==='mo'?0:4, sang=s.b==='sau'||s.b==='ben'||s.b==='het';
  g('sg','opacity',sang?.35:[.12,.3,.95,.55,.45][i]); g('lo','opacity',!sang&&i>=2?1:0);
  g('d1','stop-color',sang?'#6f8f98':'#0a141a'); g('d2','stop-color',sang?'#e3c3a6':['#23424a','#1d3a42','#2c474d','#1a3138','#1f3340'][i]);
  g('sao','opacity',sang?0:1); g('day','opacity',s.b==='set'?1:0); g('chay','opacity',sang?1:0);
  g('thung','transform',s.b==='set'&&s.ban!=='dao'?'translate(100 34)':'');
  const xa=s.b==='set'&&s.ban!=='dao'; $('#do .san').classList.toggle('xa',xa); g('n-thung','display',xa?'inline':'none'); g('n-tam','display',xa||(sang&&kq()==='chet')?'none':'inline');
  g('tia','display',xa?'inline':'none'); g('tia2','display',s.b==='set'&&!xa?'inline':'none');
  const chim=sang&&kq()==='dao'; g('do-noi','display',chim?'none':'inline'); g('do-chim','display',chim?'inline':'none'); g('bong','display',chim?'none':'inline');
  if(s.b==='set'&&s.ban==='dao')g('day','opacity',0);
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
  const duoc=o=>!o.can||o.can.every(c=>s.biet.includes(c));
  if(s.b==='vole'){const V=D.VO_LE,het=s.noi.includes('im')||s.noi.length>1,
      con=V.noi.filter(n=>duoc(n)&&!s.noi.includes(n.id)&&!(n.id==='im'&&s.noi.length));
    const xong=het||(s.noi.length&&!con.length);
    h=(s.noi.length?'':`<h2>${V.ten}<small>${V.gio}</small></h2>${doan(V.mo)}`)+(s.vua?doan(V.noi.find(n=>n.id===s.vua).chu):'')
      +(xong?doan(V.sau)+nut('ban','Mơ có điều muốn nói'):ds([...con.map(n=>['noi:'+n.id,n.nhan]),...(s.noi.length?[['noi:im',V.thoi]]:[])]))}
  if(s.b==='ban'){const B=D.BAN;h=s.ban?doan(B.cho[s.ban].chu)+(s.ban==='dao'?nut('set','Trời mở ra'):nut('cau','Thả dây'))
      :doan(B.mo)+ds(Object.entries(B.cho).filter(([,v])=>duoc(v)).map(([k,v])=>['ban:'+k,v.nhan]))}
  if(s.b==='cau'){const C=D.CAU;h=s.cau?doan(C.cho[s.cau].chu)+`<p>${an(D.NOI_DUNG_SET.hoi)}</p>`+ds(Object.entries(D.NOI_DUNG_SET.cho).map(([k,v])=>['set:'+k,v.nhan]))
      :doan(C.mo)+ds(Object.entries(C.cho).filter(([,v])=>duoc(v)).map(([k,v])=>['cau:'+k,v.nhan]))}
  if(s.b==='set'){const S=D.NOI_DUNG_SET;let c=s.ban==='dao'?S.dao[s.n]:S.cho[s.set].chu[s.n];
    if(typeof c!=='string')c=s.n===2?c[kq()]:c[s.set==='phong'&&s.cau==='im'?'chet':s.tho||'chet'];
    const mach=s.set==='thung'&&!s.n&&!s.tho&&s.biet.includes('lai');
    h=`<h2>${S.ten[s.n]}</h2>${doan([c])}${mach?ds([['mach','“Đừng nín, bà! Thằng ăn cắp trâu hồi trước nó chửi nên nó sống đấy!”'],['set','Bám chặt lấy vành thúng']]):nut('set',s.n<2?'…':'Rồi im')}`}
  if(s.b==='sau'){const k=kq(),x=k!=='dao'&&s.noi[0]&&D.NHAC[s.noi[0]][k];
    const thay=s.biet.some(c=>['rang','la','lo','ca','dinh'].includes(c));
    h=doan(k==='chet'&&s.set==='thung'?D.SAU.chetThung:D.SAU[k])+(x&&(s.noi[0]!=='im'||thay)?doan([x]):'')+(D.NHAC_BAN[s.ban]?doan([D.NHAC_BAN[s.ban][k]]):'')+`<p>${an(D.BEN.hoi)}</p>`
      +ds(Object.entries(D.BEN.cho).map(([m,v])=>['ben:'+m,k==='chet'&&v.nhanChet||v.nhan]))}
  if(s.b==='het'){const k=kq(),v=D.BEN.cho[s.ben];h=`<h2>${net(k==='chet'&&v.nhanChet||v.nhan)}</h2>${doan(k==='chet'&&v.chetBiet&&s.biet.includes('phong')?v.chetBiet:v[k])}<p class="vong">${an(D.HET[k])}</p><div class="hang">${nut('lai','Đi lại chuyến ấy')}${ve}</div>`}
  L.innerHTML=h; phien.ghi();
  if(cuon){L.tabIndex=-1;L.focus({preventScroll:true});$('#do').scrollIntoView()}
}
const set=()=>{const f=$('#do .set');f.classList.remove('danh');void f.offsetWidth;f.classList.add('danh')};
function lam(v){
  const [a,b]=v.split(':'); let cuon=true;
  if(a==='len')s.b='chang';
  if(a==='cho'){s.cho=b;s.them=false;const k=D.CHANG[s.i].canh[b].biet;if(k)s.biet.push(k)}
  if(a==='them'){s.them=true;const c=D.CHANG[s.i].canh[s.cho].them;if(c.biet)s.biet.push(c.biet);cuon=false}
  if(a==='tiep'){s.cho=null;if(s.i<3)s.i++;else s.b='vole'}
  if(a==='noi'){s.vua=b==='im'&&s.noi.length?null:b;s.noi.push(b)}
  if(a==='ban'){if(b)s.ban=b;else s.b='ban'}
  if(a==='cau'){if(b){s.cau=b;s.tho=b==='im'?null:b==='phong'?'phong':'chui'}else s.b='cau'}
  if(a==='set'){if(b||s.b!=='set'){s.set=b||null;s.b='set';s.n=0;if(b==='phong')s.tho=s.tho||'phong';set()}else if(s.n<2){s.n++;set()}else s.b='sau'}
  if(a==='mach'){s.tho='chui';s.n=1;set()}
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
