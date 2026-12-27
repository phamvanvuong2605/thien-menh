// Ghép lõi, cảnh, tiếng, phím và chữ thành một trò chơi. Mọi luật ở game/; tệp này chỉ điều phối.
import {taoCoi,buoc,laySu,datY,noiQuanh,choPhep,DT,CANH,O_Y,soY} from '../game/loi.js';
import {xuat,nhap,hopLe,duCot,nangCap} from '../game/luu.js';
import {Y,THE,BANG} from '../game/y-the.js';
import {NOI} from '../game/the-gioi.js';
import {VONG,vongThay,vongXong,chan,viecToi,viecXong,chuyenHomNay,khepNgay} from '../game/hanh-trinh.js';
import {GIAI_DOAN,dungGiaiDoan} from '../game/phong-thu.js';
import {muot,kep} from '../game/toan.js';
import {taiTranh,taoCanh} from './canh.js';
import {taoMayQuay} from './may-quay.js';
import {taoDieuKhien} from './dieu-khien.js';
import {taoHieuUng} from './hieu-ung.js';
import {taoAmThanh} from './am-thanh.js';
import {manhRong} from '../game/thu-thach/rong.js';
import {veVetKiem} from './nguoi-ve.js';
import {luuTru,KHOA} from './luu-tru.js';
import {taoDoNet,coAnh} from './do-net.js';
import {TEN_VUNG,PHU_VUNG,CANH_CHU,NGO_CHU,NGO_HOI,DAY,KE,MAT_RONG,NANG,yen} from './loi-van.js';
const $=s=>document.querySelector(s),tao=(the,o={},...con)=>{const e=document.createElement(the);for(const [k,v] of Object.entries(o))if(k==='chu')e.textContent=v;else if(k.startsWith('on'))e.addEventListener(k.slice(2),v);else if(k.startsWith('aria'))e.setAttribute(k,String(v));else if(v===true)e.setAttribute(k,'');else if(v!==false&&v!=null)e.setAttribute(k,v);e.append(...con.filter(c=>c!=null));return e;};
const css=m=>`rgb(${m.map(v=>Math.round(Math.min(1,v)*255)).join(' ')})`;
const canvas=$('#canh'),trang=$('#trang'),tam=$('#tam'),hop=$('#tam>section'),dat=luuTru.docDat();
let S=null,w=null,may,phim,hieu,am=taoAmThanh(),kieu='trang',thu=false,cuoi=0,du=0,luuLuc=0,lucKe=0,ke=[],vongId=null,man=1,tk={},nangChu=0,truocTam=null;
const datTk=()=>{tk={di:0,chem:0,gan:null,quaLua:0,lap:0,gat:0,truot:0,hat:0,tinh:0,runChan:0,chai:0,hut:0};};

// ── Lưu
let mocDaLuu=0,mauMat=false,hongLuu=null; // lý do lần ghi gần nhất không thành; còn khác null thì hành trình chỉ đang nằm trong bộ nhớ của thẻ này
const luu=()=>{if(!w||kieu==='trang')return 'duoc';const k=luuTru.ghi(xuat(w),thu);luuLuc=0;mocDaLuu=w.moc.length; // có ký sự mới thì vòng lặp chính gọi lưu ngay
 
  if(k==='duoc'){if(hongLuu)noi('Đã lưu lại được.');hongLuu=null;if(mauMat)setTimeout(()=>location.reload(),900);}else if(k==='the-khac'){hongLuu=k;theKhac();}else if(hongLuu!==k){hongLuu=k;noi(k==='loi'?'Trình duyệt không cho lưu. Vào Thân, Thiết đặt, bấm Lấy mã để giữ hành trình.':'Trên máy đã có bản lưu của phiên bản mới hơn nên bản này không ghi được. Vào Thân, Thiết đặt, bấm Lấy mã để giữ.',9,true);}
  return k;};
function theKhac(){ // cùng một hành trình đang mở ở hai thẻ: dừng lại hỏi, không đè lên nhau
  if(document.body.classList.contains('o-trang'))return;dongVongNeuMo();const kia=luuTru.xem(false,true),giu=tao('button',{class:kia.o?'nhe':'chinh',chu:'Giữ hành trình ở thẻ này',onclick:()=>{luuTru.giuBan();hongLuu=null;dongTam();luu();}});
  if(kia.tt==='moi-hon'){khongLuuDuoc('Thẻ kia đang chạy một phiên bản mới hơn và vừa lưu. Thẻ này không đè lên bản ấy.');return;}
  tam.hidden=true;truocTam=null;if(kieu==='tam')kieu='choi';
  if(kia.o)moTam([tao('h2',{chu:'Hành trình này đang mở ở một thẻ khác'}),tao('p',{chu:`Thẻ kia vừa lưu: ${taBan(kia.o)}. Thẻ này: ${taBan(xuat(w))}. Chọn một bên để không bên nào đè lên bên nào.`}),tao('div',{class:'hang'},tao('button',{class:'chinh',chu:'Lấy bản vừa lưu ở thẻ kia',onclick:()=>{const o=luuTru.doc();if(!o){theKhac();return;}hongLuu=null;tam.hidden=true;truocTam=null;batDau(nhap(o),false);if(mauMat)luu();}}),giu)]);
  else moTam([tao('h2',{chu:'Hành trình vừa bị xóa ở một thẻ khác'}),tao('p',{chu:'Ở thẻ này nó vẫn còn. Giữ lại, hay để nó đi?'}),tao('div',{class:'hang'},giu,tao('button',{class:'nhe',chu:'Để nó đi',onclick:()=>{hongLuu=null;veTrang();}}))]);
}
const taBan=o=>`${CANH[Math.min(3,o.canh|0)]}, ${o.huyet?.length||0} linh huyệt`;
addEventListener('storage',e=>{if(e.key!==KHOA&&e.key!==null)return;if(document.body.classList.contains('o-trang')){if(S&&tam.hidden)chuanTrang();}else if(!thu&&S)hongLuu='the-khac',theKhac();});
addEventListener('visibilitychange',()=>{if(document.hidden){luu();am.ngung();if(kieu==='choi')moMenu();}else am.tiep();});addEventListener('pagehide',luu);
// Chỉ hỏi lại khi rời trang mà hành trình thật sự chưa nằm yên trong máy
addEventListener('beforeunload',e=>{if(kieu!=='trang'&&!thu&&luu()!=='duoc'){e.preventDefault();e.returnValue='';}});

// ── Chữ trên màn hình
const noi=(chu,lau=4.6,ngay=false)=>{if(!chu)return;if(ngay){ke.unshift([chu,lau,1]);lucKe=0;}else ke.push([chu,lau]);};
const NGAY=new Set(['mat-non','dung-vung']); // câu nói về đúng khoảnh khắc đang xảy ra thì không đợi
const phatKe=dt=>{lucKe-=dt;const e=$('#ke');if(lucKe<.45)e.classList.remove('hien');if(lucKe<=0&&ke.length&&(ke[0][2]||!(manhRong(w.thach.rong)>.25&&w.h.y>1380&&w.noi==='nui'))){ // không đặt chữ đè lên lúc rồng đang qua
    const [c,l]=ke.shift();if(ke.length>2)ke.splice(0,ke.length-2);e.textContent=c;e.classList.add('hien');lucKe=l;}};
let henVung=0,henLon=0;
const hienVung=(b,s)=>{const e=$('#vung');e.children[0].textContent=b;e.children[1].textContent=s||'';e.classList.add('hien');clearTimeout(henVung);henVung=setTimeout(()=>e.classList.remove('hien'),3600);};
const hienLon=(b,s,i,lau=6.5)=>{const e=$('#lon');e.children[0].textContent=b;e.children[1].textContent=s||'';e.children[2].textContent=i||'';e.classList.add('hien');$('#vung').classList.remove('hien');clearTimeout(henLon);henLon=setTimeout(()=>e.classList.remove('hien'),lau*1000);};
let dayNay=null,dayTu=0,dayNghi={},dayDem={}; // chỉ dẫn hiện 13 giây rồi lui; mỗi lần bị bỏ qua thì đợi lâu hơn mới nhắc lại
function chiDan(){
  const e=$('#day');if(dayNay&&(dayNay.xong(w,tk)||!dayNay.khi(w,tk)&&(w.t-dayTu>4||!choPhep(w)))){if(dayNay.xong(w,tk))w.lanDau['day-'+dayNay.id]=true;dayNay=null;e.classList.remove('hien');}
  if(dayNay&&!dayNay.giu&&w.t-dayTu>13){const l=dayDem[dayNay.id]=(dayDem[dayNay.id]||0)+1;dayNghi[dayNay.id]=w.t+60*l*l;dayNay=null;e.classList.remove('hien');}
  if(!dayNay&&choPhep(w)){dayNay=DAY.find(d=>!w.lanDau['day-'+d.id]&&!(dayNghi[d.id]>w.t)&&d.khi(w,tk)&&!d.xong(w,tk))||null;if(dayNay){dayTu=w.t;e.textContent=dayNay.chu[phim.kieu];e.classList.add('hien');}}
  const n=choPhep(w)&&w.h.tt!=='toa'?tk.gan:null,b=$('#nhac');
  const chu=!n?null:n.loai==='khac'?'Đọc vết khắc':n.loai==='am'&&chuyenHomNay(w).length?'Khép lại hôm nay':null;
  if(b.dataset.chu!==(chu||'')){b.dataset.chu=chu||'';b.hidden=!chu;if(chu)b.replaceChildren(...(phim.kieu==='cham'?[]:[tao('kbd',{chu:phim.kieu==='tay'?'RB':'E'})]),chu);}
  if(!dayNay&&n&&yen(w)&&(n.loai==='thac'&&w.canh===0||n.loai==='huyet'&&!w.huyet.includes(n.id)&&w.huyet.length)&&w.h.tt!=='toa'){if(e.dataset.ngoi!=='1'){e.dataset.ngoi='1';e.textContent={phim:'Giữ ↓ để ngồi xuống',cham:'Kéo cần xuống để ngồi',tay:'Giữ xuống để ngồi'}[phim.kieu];e.classList.add('hien');}}
  else if(e.dataset.ngoi==='1'){e.dataset.ngoi='';if(!dayNay)e.classList.remove('hien');}
}
$('#nhac').addEventListener('click',()=>{const n=tk.gan;if(n)cham_(n);canvas.focus?.();});
function cham_(n){if(n.loai==='khac'){noi(n.loi,7);if(w.dauTien('doc-'+n.id))w.kySu('doc',{id:n.id});}else if(n.loai==='am'){if(chuyenHomNay(w).length)moKhep();else noi('Trà còn ấm. Chưa có gì để kể.');}}

// ── Sinh lực, khí, thế
function hud(){
  const h=w.h,m=$('#hud .mau'),k=$('#hud .khi'),t=$('#hud .the');
  if(m.children.length!==h.mauMax)m.replaceChildren(...Array.from({length:h.mauMax},()=>tao('i')));[...m.children].forEach((e,i)=>e.style.setProperty('--mat',1-kep(h.mau-i,0,1)));
  if(k.children.length!==h.khiMax)k.replaceChildren(...Array.from({length:h.khiMax},()=>tao('i')));[...k.children].forEach((e,i)=>e.style.setProperty('--day',kep(h.khi-i,0,1)));
  const ma=w.canh+JSON.stringify(w.the)+w.y.length;if(t.dataset.ma!==ma){t.dataset.ma=ma;t.replaceChildren(...(w.y.length?Object.entries(THE).map(([id,q])=>{const y=w.the[id],e=tao('span',{chu:q.phim});if(y)e.style.setProperty('--y',css(Y[y].mau));return e;}):[]));
    for(const [id] of Object.entries(THE)){const b=$(`#cham [data-p=${id}]`),y=w.the[id];b.style.setProperty('--y',y?css(Y[y].mau):'');}$('#cham .bay').hidden=w.canh<3;}
}

// ── Sự kiện của lõi
const hen=[]; // câu hẹn giờ theo đồng hồ của trò chơi: [lúc nói, câu, bao lâu]
function nghe(e){
  // đuôi rồng ra khỏi trời rồi mới có chữ
  if(e.k==='rong-tan'&&e.kieu==='mom'&&e.canh===0&&!tk.runChan){tk.runChan=1;hen.push([w.t+5.6,'Chân còn run.',3],[w.t+9.2,'Nghe nói trong núi có những chỗ đất biết thở. Ngồi ở đó thì khác đi.',6]);}
  hieu(w,e);am.su(w,e);if(KE[e.k])noi(KE[e.k](e,tk),4.6,NGAY.has(e.k));
  switch(e.k){
    case 'chem':tk.chem++;break;case 'lua':tk.quaLua++;break;
    case 'vung':if(e.moi)hienVung(TEN_VUNG[e.id],PHU_VUNG[e.id]);break;
    case 'cham':{const n=NOI.find(q=>q.id===e.id);if(n&&(n.loai==='khac'||n.loai==='am'))cham_(n);break;}
    case 'dot-pha':{const c=CANH_CHU[e.canh];setTimeout(()=>hienLon(c.ten,c.cau,c.day[phim.kieu],8),e.canh===3?6200:700);luu();break;}
    case 'ngo':setTimeout(()=>hienLon(NGO_CHU[e.y],Y[e.y].cau,moTaDat(e.y),6.5),500);luu();break;
    case 'len-lung':case 'roi':S.chop=.9;may.dat();S.hat.ds.length=0;break;
    case 'ngu-kiem':may.dat();S.hat.ds.length=0;if(e.dau){nangChu=.01;}luu();break;
    case 'tinh-lai':may.dat();man=1;S.hat.ds.length=0;break;
    case 'hoan-vi':case 'quy-anh':break;
  }
}
const moTaDat=y=>{const t=Object.keys(THE).find(k=>w.the[k]===y);return t?`${THE[t].ten} · ${BANG[t+'.'+y].ten}: ${BANG[t+'.'+y].ta}`:'';};

// ── Vọng: nhìn xa và chọn một khát vọng
function moVong(){
  if(kieu!=='choi'||!choPhep(w)||w.noi!=='nui')return;kieu='vong';phim.bat=false;document.body.classList.add('dang-vong');const ds=vongThay(w);vongId=ds.some(v=>v.id===w.vong)?w.vong:ds.find(v=>!v.xong(w))?.id||ds[0]?.id||null;veVong();
}
function dongVong(){kieu='choi';document.body.classList.remove('dang-vong');$('#vong').hidden=true;phim.bat=true;phim.xoa();}
function veVong(){
  const g=$('#vong'),ds=vongThay(w),v=VONG.find(q=>q.id===vongId);g.hidden=false;
  g.firstElementChild.replaceChildren(...ds.map(q=>tao('button',{chu:q.ten,'data-id':q.id,'aria-current':q.id===vongId,onclick:()=>{vongId=q.id;veVong();}})));
  const l=g.lastElementChild;
  if(!v){l.replaceChildren(tao('h2',{chu:'Chưa nhìn thấy gì'}),tao('p',{chu:'Từ chỗ này chỉ thấy sương. Lên cao hơn thì nhìn được xa hơn.'}),tao('div',{class:'hang'},tao('button',{class:'nhe',chu:'Đi tiếp',onclick:dongVong})));l.querySelector('button').focus({preventScroll:true});return;}
  const x=v.xong(w),c=x?null:chan(w,v.id);
  l.replaceChildren(tao('h2',{chu:v.ten}),tao('p',{chu:x?v.sau:v.cau}),c?tao('p',{class:'chan',chu:c.chu}):null,
    tao('div',{class:'hang'},x?null:tao('button',{class:'chinh',chu:w.vong===v.id?'Vẫn giữ điều này':'Giữ lấy khát vọng này',onclick:()=>{const moi=w.vong!==v.id;w.vong=v.id;if(moi)w.kySu('vong',{id:v.id});dongVong();if(moi)noi('Đứng yên một lúc thì đom đóm sẽ chỉ hướng.',5);luu();}}),
      ds.length>1?tao('button',{class:'nhe',chu:'Nhìn chỗ khác',onclick:()=>doiVong(1)}):null,tao('button',{class:'nhe',chu:'Đi tiếp',onclick:dongVong})));
  l.querySelector('button').focus({preventScroll:true});
}
const doiVong=d=>{const ds=vongThay(w);if(!ds.length)return;const i=ds.findIndex(v=>v.id===vongId);vongId=ds[(i+d+ds.length)%ds.length].id;veVong();};
// Nhìn ra xa: kẻ nhỏ thì nhìn gần lại. [cỡ, máy quay lệch bao nhiêu, nhãn lệch bao nhiêu] so với mốc của khát vọng
const NHIN={soi:[.92,-190,20],'ong-cau':[.92,-165,40],'co-anh':[.66,-197,165]};
function datMoc(){
  const tran=$('#vong .loi').getBoundingClientRect().top||innerHeight*.6,duoi=Math.max(70,tran-46),k=innerHeight/canvas.height,cho=[],nut=[...document.querySelectorAll('#vong .moc button')].sort((a,b)=>(b.dataset.id===S.vong)-(a.dataset.id===S.vong));
  for(const b of nut){
    const v=VONG.find(q=>q.id===b.dataset.id),o=v.id!==S.vong?v:v.id==='rong'&&S.vongDau?{x:S.vongDau.x,y:S.vongDau.y+250}:{x:v.x,y:v.y+(NHIN[v.id]?.[2]||0)},r=b.offsetWidth/2,x=kep(S.cam.X(o.x)*k,r+14,innerWidth-r-14);let y=kep(S.cam.Y(o.y)*k,64,duoi);
    for(let i=0;i<6;i++){const c=cho.find(c=>Math.abs(c.x-x)<c.r+r+8&&Math.abs(c.y-y)<50);if(!c)break;y=c.y+52<=duoi?c.y+52:c.y-52;} // nhãn nào chạm nhau thì xếp chồng xuống
    cho.push({x,y,r});b.style.left=x+'px';b.style.top=y+'px';
  }
}

// ── Tấm giấy: thân, khép ngày, phòng thử, thiết đặt
function moTam(dung,{dong=dongTam}={}){if(kieu==='vong')dongVong();truocTam={kieu,focus:document.activeElement,dong};if(kieu==='choi')kieu='tam';phim.bat=false;hop.className='tam';hop.replaceChildren(...dung.filter(Boolean));tam.hidden=false;hop.scrollTop=0;hop.focus({preventScroll:true});}
function dongTam(){if(tam.hidden)return;tam.hidden=true;const t=truocTam;truocTam=null;if(document.body.classList.contains('o-trang')){kieu='trang';t?.focus?.focus?.();}else{kieu='choi';phim.bat=true;phim.xoa();document.activeElement?.blur?.();}}
let muc='y';
function moMenu(m){
  if(kieu==='trang'||w?.canhPhim||w?.cho)return;if(m)muc=m;w.lanDau['mo-bang']=w.lanDau['mo-bang']||muc==='y'&&w.y.length>0;if(!w.lanDau['mo-bang'])delete w.lanDau['mo-bang'];
  const MUC={y:['Ý và thế',tamY],ngay:['Những ngày đã khép',tamNgay],khac:['Vết khắc của bạn',tamKhac],dat:['Thiết đặt',()=>tamDat(true)]};
  const the=tao('div',{class:'the-muc',role:'tablist'},...Object.entries(MUC).map(([k,[t]])=>tao('button',{role:'tab','aria-selected':k===muc,chu:t,onclick:()=>{tam.hidden=true;kieu='choi';moMenu(k);}})));
  moTam([the,...MUC[muc][1](),tao('div',{class:'hang'},tao('button',{class:'chinh',chu:'Đi tiếp',onclick:dongTam}),tao('button',{class:'nhe',chu:'Lưu và về trang mở',onclick:()=>luuRoiVe()}))]);
}
const luuRoiVe=()=>{const k=luu();if(k==='duoc')veTrang();else if(k!=='the-khac')khongLuuDuoc();}; // không bao giờ rời trang chơi khi hành trình chưa nằm yên trong máy
const dongVongNeuMo=()=>{if(kieu==='vong')dongVong();};
function khongLuuDuoc(vi){dongVongNeuMo();const o=tao('textarea',{rows:4,readonly:true,'aria-label':'Mã bản lưu'});o.value=JSON.stringify(xuat(w));tam.hidden=true;kieu='choi';
  moTam([tao('h2',{chu:'Chưa lưu được'}),tao('p',{chu:(vi||'Trình duyệt không cho ghi: bộ nhớ đầy, hoặc đang ở chế độ ẩn danh.')+' Hành trình vẫn còn trong trang này. Hãy chép đoạn mã dưới đây ra một chỗ rồi hãy đóng trang; lần sau dán vào Thiết đặt, Nạp mã.'}),o,tao('div',{class:'hang'},tao('button',{class:'chinh',chu:'Đi tiếp',onclick:dongTam}),tao('button',{class:'nhe',chu:'Đã chép, về trang mở',onclick:veTrang}))]);o.focus();o.select();}
function tamY(){
  const co=O_Y[w.canh],ds=[tao('h2',{chu:CANH[w.canh]})];
  if(w.canh<1)return [...ds,tao('p',{chu:'Trong người chưa giữ được hơi thở nào. Chém, thủ, chạy, trèo đều bằng sức của tay chân.'}),tao('p',{class:'phu',chu:'Mỗi ý ngộ ra sau này có thể đặt vào một thế: chém, chém nặng, thủ hoặc né. Cùng một ý ở thế khác là một chiêu khác.'})];
  const ta=tao('div',{id:'ta-chieu'}),chi=(t,y)=>{const c=BANG[t+'.'+y];ta.replaceChildren(tao('b',{chu:c.ten}),`${c.ta} `,tao('span',{class:'phu',chu:c.phi?`(${THE[t].ten.toLowerCase()} · tốn ${String(c.phi).replace('.',',')} khí)`:`(${THE[t].ten.toLowerCase()} · không tốn khí)`}));};
  const than=tao('tbody'),ve=()=>than.replaceChildren(...Object.entries(Y).map(([y,q])=>{const th=tao('th',{scope:'row'},tao('i'),q.ten);
    const tr=tao('tr',{class:w.y.includes(y)?'':'chua'},th);tr.style.setProperty('--y',css(q.mau));
    if(!w.y.includes(y)){tr.append(tao('td',{colspan:4,chu:NGO_HOI[y]}));return tr;}
    for(const t of Object.keys(THE)){const b=tao('button',{'aria-pressed':w.the[t]===y,chu:BANG[t+'.'+y].ten,onclick:()=>{if(w.the[t]===y)datY(w,t,null);else if(!datY(w,t,y)){const cu=Object.keys(THE).find(k=>w.the[k]===y)||Object.keys(THE).find(k=>w.the[k]);datY(w,cu,null);datY(w,t,y);}ve();chi(t,y);than.querySelector(`[data-o="${t}.${y}"]`)?.focus();luu();},onfocus:()=>chi(t,y),onpointerenter:()=>chi(t,y)});b.dataset.o=t+'.'+y;tr.append(tao('td',{},b));}
    return tr;}));ve();
  ta.append(w.y.length?'Chạm vào một ô để đặt ý vào thế ấy.':'Chưa ngộ ra ý nào.');
  return [...ds,tao('p',{class:'phu',chu:co>=4?'Mang được một ý ở mỗi thế.':`Ở cảnh giới này mang được ${co} ý cùng lúc. Đổi lúc nào cũng được.`}),
    tao('table',{class:'bang'},tao('thead',{},tao('tr',{},tao('th'),...Object.values(THE).map(t=>tao('th',{scope:'col'},t.ten,tao('small',{chu:phim.kieu==='phim'?t.phim:''}))))),than),ta];
}
function tamNgay(){ // sổ ngày: chỉ chép lại chuyện đã xảy ra, mới nhất ở trên; không đếm, không tính ngày trống
  const ds=[...(w.ngay||[])].filter(n=>n.viec.length).reverse();
  return [tao('h2',{chu:'Những ngày đã khép'}),...(ds.length?ds.flatMap(n=>[tao('h3',{chu:n.luc?new Date(n.luc).toLocaleDateString('vi-VN',{weekday:'long',day:'numeric',month:'long'}).replace(/^./,c=>c.toUpperCase()):'Một ngày'}),tao('ul',{class:'chuyen'},...n.viec.map(c=>tao('li',{chu:c})))]):[tao('p',{class:'phu',chu:'Chưa khép ngày nào. Về am, ngồi xuống, là khép được.'})])];
}
const MAX_LOI=60,dayLoi=()=>(w.loi?.length||0)>=MAX_LOI; // không bao giờ tự xóa dòng người chơi đã viết
function tamKhac(){
  const het=tao('p',{class:'phu',role:'status'});
  const n=w.ngoaiKia,cau=n&&(n.khi?`Khi ${n.khi}, tôi sẽ `:'Tôi sẽ ')+n.chu.replace(/\.$/,'')+'.',lai=()=>{luu();tam.hidden=true;kieu='choi';moMenu('khac');};
  const nk=n?[tao('h3',{chu:'Câu bạn để lại trong am'}),tao('p',{class:'chuyen',chu:cau}),tao('div',{class:'hang'},tao('button',{class:'nhe',chu:'Khắc thành một dòng',disabled:dayLoi(),onclick:()=>{w.loi=[...(w.loi||[]),{chu:cau,luc:Date.now()}];w.ngoaiKia=null;lai();}}),tao('button',{class:'nhe',chu:'Cất đi',onclick:()=>{w.ngoaiKia=null;lai();}}))]:[];
  const o=tao('input',{type:'text',maxlength:200,placeholder:'Một dòng, cho chính mình','aria-label':'Dòng muốn khắc'}),ds=tao('ul',{class:'ds'});
  const ve=()=>ds.replaceChildren(...[...(w.loi||[])].map((l,i)=>[l,i]).reverse().map(([l,i])=>tao('li',{},tao('span',{chu:l.chu}),tao('button',{class:'nhe',chu:'Xóa','aria-label':'Xóa dòng: '+l.chu,onclick:()=>{w.loi.splice(i,1);ve();luu();}}))));ve();
  const them=()=>{const c=o.value.trim();if(!c)return;if(dayLoi()){het.textContent=`Đã đủ ${MAX_LOI} dòng. Xóa bớt một dòng thì khắc thêm được.`;return;}w.loi=[...(w.loi||[]),{chu:c.slice(0,200),luc:Date.now()}];o.value='';het.textContent='';ve();luu();};
  return [tao('h2',{chu:'Vết khắc của bạn'}),tao('p',{class:'phu',chu:'Chỉ nằm trên máy này. Không ai đọc, không ai chấm, xóa lúc nào cũng được.'}),tao('form',{class:'hang',onsubmit:e=>{e.preventDefault();them();}},o,tao('button',{class:'nhe',type:'submit',chu:'Khắc'})),het,...nk,tao('h3',{chu:w.loi?.length?'Đã khắc':''}),ds];
}
function apDat(){document.body.classList.toggle('chu-lon',dat.chuLon);am.datTo(dat.am);if(w)w.nheTay=dat.nheTay;$('#mo-am').textContent='Âm thanh: '+(dat.am>0?'bật':'tắt');luuTru.ghiDat(dat);}
function tamDat(trong=false){
  const o=(k,ten,ta,f)=>tao('label',{},tao('input',{type:'checkbox',checked:!!dat[k],onchange:e=>{dat[k]=e.target.checked;apDat();f?.();}}),tao('span',{},ten,tao('small',{chu:ta})));
  const ban=tao('textarea',{rows:3,'aria-label':'Mã bản lưu',placeholder:'Dán mã bản lưu vào đây'}),bao=tao('p',{class:'phu'});
  return [tao('h2',{chu:'Thiết đặt'}),tao('div',{class:'o-dat'},tao('label',{},tao('span',{},'Âm thanh',tao('small',{chu:'Tiếng gió, nước, kiếm. Không có nhạc.'})),tao('input',{type:'range',min:0,max:100,value:Math.round(dat.am*100),'aria-label':'Âm lượng',oninput:e=>{dat.am=e.target.value/100;apDat();}})),
      o('rung','Rung màn hình','Tắt nếu thấy chóng mặt.'),o('chuLon','Chữ lớn','Cho mọi bảng và chỉ dẫn.'),o('nheTay','Nhẹ tay','Đòn trúng người mất một nửa sinh lực, nhịp thở dễ giữ hơn. Mọi thứ khác giữ nguyên.')),
    tao('h3',{chu:'Phím'}),tao('p',{chu:'← → đi · ↑ nhảy · ↓ ngồi, xuống gờ · J chém · K chém nặng · L thủ · Shift né · E chạm vào · V nhìn xa · Tab ý và thế · F lên kiếm · Esc dừng'}),tao('p',{class:'phu',chu:'Dùng được cả WASD, chuột (trái chém, phải thủ), tay cầm và màn hình chạm.'}),
    trong?tao('h3',{chu:'Bản lưu'}):null,trong?tao('p',{class:'phu',chu:'Hành trình nằm trong trình duyệt này. Chép mã để mang sang máy khác.'}):null,trong?ban:null,trong?tao('div',{class:'hang'},tao('button',{class:'nhe',chu:'Lấy mã',onclick:()=>{ban.value=JSON.stringify(xuat(w));ban.select();navigator.clipboard?.writeText(ban.value).then(()=>{bao.textContent='Đã chép.';},()=>{bao.textContent='Đã bôi đen, bấm Ctrl+C để chép.';});}}),
      tao('button',{class:'nhe',chu:'Nạp mã',onclick:()=>{let q=null;try{q=nangCap(JSON.parse(ban.value));}catch{}if(!duCot(q)){bao.textContent='Mã này không đúng hoặc thiếu. Hành trình hiện tại vẫn nguyên.';return;}
        if(ban.dataset.chac!==ban.value){ban.dataset.chac=ban.value;bao.textContent=`Trong mã: ${CANH[nhap(q).canh]}, ${q.huyet.length} linh huyệt. Bấm Nạp mã lần nữa để thay hành trình đang có (${CANH[w.canh]}, ${w.huyet.length} linh huyệt).`;return;}
        if(!thu&&!luuTru.catTruocKhiNap(ban.value,nhap(q).choi)){bao.textContent='Không cất được bản cũ nên chưa nạp.';return;}w=nhap(q);datTk();may.dat();apDat();dongTam();if(luu()==='duoc')noi('Đã nạp bản lưu. Muốn quay lại bản cũ: Thiết đặt, Bản trước khi nạp.',7);}}),!thu&&luuTru.docTruocKhiNap()?tao('button',{class:'nhe',chu:'Bản trước khi nạp',onclick:()=>{ban.value=luuTru.docTruocKhiNap()||'';delete ban.dataset.chac;bao.textContent='Đây là hành trình gần nhất bạn đã đi trước khi nạp mã. Bấm Nạp mã để lấy lại.';}}):null,!thu&&luuTru.docXaNhat()?tao('button',{class:'nhe',chu:'Bản cũ đi xa nhất',onclick:()=>{ban.value=luuTru.docXaNhat()||'';delete ban.dataset.chac;bao.textContent='Đây là hành trình đi xa nhất trong những bản từng bị thay. Bấm Nạp mã để lấy lại.';}}):null):null,trong?bao:null];
}
function moKhep(){
  const chuyen=chuyenHomNay(w),viec=viecToi(w),tuViet=tao('input',{type:'text',maxlength:120,placeholder:'hoặc tự viết','aria-label':'Việc đầu tiên của lần tới, tự viết'}),khi=tao('input',{type:'text',id:'nk-khi',maxlength:80,value:w.ngoaiKia?.khi||''}),lam=tao('input',{type:'text',id:'nk-lam',maxlength:120,value:w.ngoaiKia?.chu||''});
  const chon=tao('div',{class:'chon',role:'radiogroup','aria-label':'Việc đầu tiên của lần tới'},...viec.map((v,i)=>tao('label',{},tao('input',{type:'radio',name:'viec',value:i,checked:i===0}),tao('span',{chu:v.chu}))),tao('label',{},tao('input',{type:'radio',name:'viec',value:'tu'}),tuViet));
  tuViet.addEventListener('input',()=>{chon.querySelector('[value=tu]').checked=true;});
  const khep=nghi=>{const r=chon.querySelector(':checked')?.value,v=r==='tu'?{chu:tuViet.value.trim()}:viec[+r];khepNgay(w,{viec:v,ngoaiKia:lam.value.trim()?{khi:khi.value.trim(),chu:lam.value.trim()}:null,luc:Date.now()});w.h.mau=w.h.mauMax;w.h.khi=w.h.khiMax;if(nghi)luuRoiVe();else{const k=luu();if(k!=='the-khac'){dongTam();if(k==='duoc')noi('Trà còn ấm.');}}};
  moTam([tao('h2',{chu:'Khép lại hôm nay'}),chuyen.length?tao('ul',{class:'chuyen'},...chuyen.map(c=>tao('li',{chu:c}))):tao('p',{chu:'Hôm nay chưa có gì để kể. Ngồi một lúc cũng được.'}),
    tao('h3',{chu:'Lần tới, việc đầu tiên'}),chon,
    tao('h3',{chu:'Ngoài kia (bỏ trống cũng được)'}),tao('div',{class:'khi-thi'},tao('label',{for:'nk-khi',chu:'Khi'}),khi,tao('label',{for:'nk-lam',chu:'tôi sẽ'}),lam),tao('p',{class:'phu',chu:'Câu này nằm lại trong am, muốn đọc thì mở ra. Trò chơi không nhắc, không kiểm tra, không thưởng.'}),
    tao('div',{class:'hang'},tao('button',{class:'chinh',chu:'Khép ngày, nghỉ',onclick:()=>khep(true)}),tao('button',{class:'nhe',chu:'Khép ngày, đi tiếp',onclick:()=>khep(false)}),tao('button',{class:'nhe',chu:'Chưa',onclick:dongTam}))]);
}
function moThu(){moTam([tao('h2',{chu:'Phòng thử'}),tao('p',{chu:'Vào thẳng một chặng để xem. Hành trình thật của bạn nằm riêng và không đổi.'}),tao('div',{class:'gd'},...GIAI_DOAN.map(g=>tao('button',{'data-gd':g.id,onclick:()=>{tam.hidden=true;batDau(dungGiaiDoan(g.id),true);}},g.ten,tao('small',{chu:g.ta})))),tao('div',{class:'hang'},tao('button',{class:'nhe',chu:'Quay lại',onclick:dongTam}))]);}

// ── Vào, ra
function batDau(coi,laThu){
  w=coi;thu=laThu;datTk();ke=[];hen.length=0;lucKe=0;dayNay=null;dayNghi={};dayDem={};$('#day').classList.remove('hien');apDat();document.body.classList.remove('o-trang');document.body.classList.add('dang-choi');for(const i of ['#hud','#tren'])$(i).hidden=false;$('#nhan-thu').hidden=!thu;tam.hidden=true;truocTam=null;kieu='choi';phim.bat=true;phim.xoa();may.dat();S.hat.ds.length=0;man=.001;document.activeElement?.blur?.();if(dat.am>0)am.mo();
  if(!thu&&w.viec)noi('Để dành từ lần trước: '+w.viec.chu,6);
}
function veTrang(){
  if(mauMat){kieu='trang';location.reload();return;}
  tam.hidden=true;truocTam=null;$('#vong').hidden=true;document.body.classList.add('o-trang');document.body.classList.remove('dang-choi','phim-canh','dang-vong');for(const i of ['#hud','#tren'])$(i).hidden=true;for(const i of ['#ke','#day','#vung','#lon'])$(i).classList.remove('hien');$('#nhac').hidden=true;$('#nhac').dataset.chu='';kieu='trang';thu=false;phim.bat=false;chuanTrang();may.dat();$('#vao').focus({preventScroll:true});
}
function chuanTrang(){
  const xem=luuTru.xem(),o=xem.o||null;hongLuu=null;w=nhap(o||{});w.h.x=-60;w.h.y=70;w.noi='nui';w.vung='am';apDat();const b=$('#vao');b.disabled=xem.tt==='moi-hon';b.textContent=xem.tt==='moi-hon'?'Cần bản mới hơn':o?'Đi tiếp':'Bước vào núi';
  const loiLuu={'moi-hon':'Hành trình trên máy này do một phiên bản mới hơn lưu lại. Mở bằng bản mới; bản này sẽ không chạm vào nó.',hong:xem.daCat?'Bản lưu trên máy không đọc được. Nó đã được cất nguyên sang một bên, bắt đầu lại không làm mất nó.':'Bản lưu trên máy không đọc được, và trình duyệt không cho cất nó sang một bên.',cuu:'Bản lưu gần nhất bị hỏng nên đây là bản ngay trước đó.'}[xem.tt];if(loiLuu){$('#de-danh').textContent=loiLuu;return;}
  $('#de-danh').textContent=o?(o.viec?.chu?'Lần trước bạn để dành: '+o.viec.chu:CANH[w.canh]+(w.vong&&!vongXong(w)?'. Vọng: '+VONG.find(v=>v.id===w.vong).ten:'')+'.'):'Trên kia có gì mà trời cứ tối đi?';
}
$('#vao').addEventListener('click',()=>{const o=luuTru.doc();batDau(o?nhap(o):taoCoi({seed:(Date.now()%9973)+1}),false);});
$('#mo-am').addEventListener('click',()=>{dat.am=dat.am>0?0:.7;apDat();});$('#mo-thu').addEventListener('click',moThu);
$('#mo-dat').addEventListener('click',()=>{const co=!!luuTru.doc(),x=tao('button',{class:'nhe',chu:'Xóa hành trình',onclick:()=>{if(x.dataset.chac){luuTru.xoa();dongTam();chuanTrang();}else{x.dataset.chac='1';x.textContent='Bấm lần nữa để xóa hẳn, không lấy lại được';}}});moTam([...tamDat(),tao('div',{class:'hang'},tao('button',{class:'chinh',chu:'Xong',onclick:dongTam}),co?x:null)]);});
$('#nut-vong').addEventListener('click',()=>kieu==='vong'?dongVong():moVong());$('#nut-than').addEventListener('click',()=>moMenu());
tam.addEventListener('pointerdown',e=>{if(e.target===tam)dongTam();});
addEventListener('keydown',e=>{if(kieu==='vong'&&['ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].includes(e.code)){e.preventDefault();doiVong(e.code==='ArrowLeft'||e.code==='ArrowUp'?-1:1);}
  if(!tam.hidden&&e.code==='Tab'){const f=[...hop.querySelectorAll('button,input,textarea')].filter(q=>q.offsetParent),d=f[0],c=f[f.length-1];if(!f.length)return;if(e.shiftKey&&(document.activeElement===d||document.activeElement===hop)){e.preventDefault();c.focus();}else if(!e.shiftKey&&document.activeElement===c){e.preventDefault();d.focus();}}});
function lenh(k){
  if(k==='kieu-nhap'){if(dayNay)$('#day').textContent=dayNay.chu[phim.kieu];$('#nhac').dataset.chu='';return;}
  if(k==='menu')return !tam.hidden?dongTam():kieu==='vong'?dongVong():moMenu();if(k==='bang')return tam.hidden?moMenu('y'):undefined;if(k==='vong')return kieu==='vong'?dongVong():moVong();
  const vung=!tam.hidden?hop:kieu==='vong'?$('#vong .loi'):kieu==='trang'?trang:null;if(!vung)return;const f=[...vung.querySelectorAll('button,input')].filter(q=>q.offsetParent&&!q.disabled),i=f.indexOf(document.activeElement);
  if(k==='xuong')f[(i+1)%f.length]?.focus();if(k==='len')f[(i-1+f.length)%f.length]?.focus();if(k==='chon')document.activeElement?.click?.();if(k==='trai'||k==='phai'){const o=document.activeElement,d=k==='phai'?1:-1;if(o?.type==='range'){o.value=+o.value+d*10;o.dispatchEvent(new Event('input'));}else if(kieu==='vong')doiVong(d);else f[(i+d+f.length)%f.length]?.focus();}if(k==='lui')!tam.hidden?dongTam():kieu==='vong'&&dongVong();
}

// ── Vòng lặp
const net=taoDoNet();
function coLai(){const [W,H]=coAnh(innerWidth,innerHeight,devicePixelRatio,net.tyLe);if(canvas.width!==W||canvas.height!==H){canvas.width=W;canvas.height=H;}}
let nghiYen=0,lacLau=0;
function dan(dt){ // đom đóm chỉ hướng khi đứng yên: về việc đã để dành, nếu không thì về điều còn chắn trước khát vọng
  if(viecXong(w)){w.viec=null;noi('Việc để dành hôm trước, xong rồi.');}
  if(w.h.x<-3140&&w.noi==='nui'&&w.dauTien('vach-tay'))noi('Vách đá dựng đứng. Bên này đầm không có đường.');
  if(w.nhip&&!w.nhip.hop){lacLau+=dt;if(lacLau>3.4){lacLau=-5;noi(w.nhip.nin>2.4?(w.nhip.giu?'Nín lâu quá. Thở ra đi.':'Quên hít vào rồi.'):'Hơi thở lạc nhịp. Cứ nhìn theo vòng sáng.',3.2,true);}}else if(lacLau>0||!w.nhip)lacLau=0;
  const h=w.h;nghiYen=h.dat&&Math.abs(h.vx)<5&&!h.don&&h.tt!=='toa'?nghiYen+dt:0;const viec=w.viec?.x!=null?w.viec:null;if(!viec&&!w.vong||nghiYen<3.2||w.noi!=='nui'||S.hat.r()>dt*7)return;const c=viec||chan(w);if(!c)return;const a=Math.atan2(c.y+50-(h.y+60),c.x-h.x),r=S.hat.r;S.hat.them({loai:'cham',x:h.x+(r()-.5)*70,y:h.y+40+r()*60,co:7+r()*5,song:2.6,vx:Math.cos(a)*(90+r()*70),vy:Math.sin(a)*(90+r()*70),theoGio:.05,pha:r()*9,mau:[1,.95,.62],mo:.95,cong:1,vao:.5});
}
function khungHinh(luc){
  requestAnimationFrame(khungHinh);const that=Math.min(.1,(luc-cuoi)/1000||0);cuoi=luc;if(!S||S.gl.isContextLost())return;coLai();if(!document.hidden)net.them(that);tien(that);
}
function tien(that){
  const choi=kieu==='choi',dt=Math.min(.05,that);S.khung=Math.max(0,(S.khung||0)-that);
  const phimNay=phim.doc(); // đọc cả khi đang mở bảng, để tay cầm chọn và đóng được
  if(choi||kieu==='trang'){
    if(!(S.khung>0))du+=Math.min(.05,that);const o=phimNay;let n=0;
    while(du>=DT&&n<8){du-=DT;n++;const x0=w.h.x;buoc(w,kieu==='trang'?RONG:bang?bang():o);phim.haChot();if(w.h.dat)tk.di+=Math.abs(w.h.x-x0)<20?Math.abs(w.h.x-x0):0;for(const e of laySu(w))if(kieu!=='trang')nghe(e);else if(e.k==='rong-bao'||e.k==='bong-dong')hieu(w,e);if(kieu!=='choi'&&kieu!=='trang')break;}
    if(du>.1)du=0;
  }
  if(kieu!=='trang'){tk.gan=noiQuanh(w);if(choi){chiDan();dan(that);while(hen.length&&w.t>=hen[0][0]){const [,c,l]=hen.shift();noi(c,l);}luuLuc+=that;if(luuLuc>8&&w.h.dat||w.moc.length!==mocDaLuu)luu();}hud();phatKe(that);
    const cp=w.canhPhim;document.body.classList.toggle('phim-canh',!!cp);if(cp?.ten==='mat-rong')for(const [t,c] of MAT_RONG)if(cp.t>=t&&cp.t-that<t)noi(c,2.8);
    if(nangChu>0&&choi){const t0=nangChu;nangChu+=that;if(t0<1&&nangChu>=1)noi(NANG[0],3.4);if(t0<4&&nangChu>=4){noi(NANG[1],4);}if(nangChu>5)nangChu=0;}}
  const den=w.cho?muot(1.3,2.4,w.cho.t):0;man=Math.max(0,man-that*.9);S.den=Math.max(den,man);S.dt=kieu==='tam'?0:S.khung>0?dt*.15:dt;S.doLuc??=-9;
  const v=kieu==='vong'?VONG.find(q=>q.id===vongId):null;
  S.dangVong=kieu==='vong';S.vong=S.dangVong?vongId:null;may.buoc(S,w,kieu==='tam'?0:dt,{trang:kieu==='trang',vong:kieu==='vong'?(v?{x:v.x,y:v.y+(NHIN[v.id]?.[1]??-110),z:NHIN[v.id]?.[0]}:{x:w.h.x+220,y:w.h.y+150,z:.86}):null,toLe:innerWidth/innerHeight});
  S.ve(w,kieu==='tam'?0:(S.khung>0?dt*.15:dt),{itRung:!dat.rung,them:()=>veVetKiem(S,dt)});document.body.classList.toggle('troi-sang',kieu!=='trang'&&w.canhPhim?.ten!=='mat-rong'&&(S.sac?.tr>.55||w.noi!=='nui'));if(kieu==='vong')datMoc();am.khung(w,S.cam,kieu==='tam');
}
const RONG={};let bang=null; // băng phím để phát lại một hành trình khi kiểm thử
const tua=n=>{for(let k=0;k<n;k++){buoc(w,bang?bang():RONG);for(const e of laySu(w))if(e.k==='vung'&&e.moi||e.k==='len-lung'||e.k==='roi'||e.k==='ngu-kiem')may.dat();}tk.gan=noiQuanh(w);};
async function mo(){
  apDat();const b=$('#vao');
  try{
    const nhung=window.__KHAI_DAO_TRANH__,anh=await taiTranh(nhung?k=>nhung[k]:undefined,p=>{b.textContent=`Đang mở tranh… ${Math.round(p*100)}%`;});
    phim=taoDieuKhien(canvas,$('#cham'),lenh);S=taoCanh(canvas,anh);if(!S)throw Object.assign(Error('Trình duyệt này không mở được đồ họa cần thiết (WebGL2). Hãy thử Edge, Chrome hoặc Firefox bản mới.'),{viet:true});
    may=taoMayQuay();hieu=taoHieuUng(S);datTk();chuanTrang();b.focus({preventScroll:true});$('#man').classList.add('di');coLai();
    canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();mauMat=true; // phải mở lại trang mới vẽ được, nhưng chỉ mở lại khi hành trình đã nằm yên trong máy
      const k=luu();if(kieu==='trang')setTimeout(()=>location.reload(),900);else if(k!=='duoc'&&k!=='the-khac')khongLuuDuoc('Card đồ họa vừa khởi động lại nên phải mở lại trang, mà '+(k==='moi-hon'?'trên máy đã có bản lưu của phiên bản mới hơn nên bản này không ghi được.':'trình duyệt lại không cho ghi.'));});
    window.khaiDao={get w(){return w;},get S(){return S;},get kieu(){return kieu;},am,tien,batDau,nhap,dungGiaiDoan,phim,may,tua,set bang(f){bang=f;}};
    if(!new URLSearchParams(location.search).has('tay'))requestAnimationFrame(t=>{cuoi=t;khungHinh(t);});window.ok=1;
  }catch(e){b.textContent='Chưa mở được';$('#de-danh').textContent=e.viet?e.message:'Có gì đó không mở được. Thử tải lại trang, hoặc dùng Edge, Chrome bản mới.';$('#man').classList.add('di');window.loiMo=String(e.stack||e);window.ok=1;}
}
mo();
