// Lab01 · Ba mươi ngày (?khac=5). Nguyên mẫu độc lập của giả thuyết v3 (LAB01_BAO_CAO.md), dựng trên cảnh MD3a.2
// (scene-hoa-hinh.js, chỉ nhập). Lớp phủ riêng vẽ mảnh chiêm bằng cùng chất liệu xương, đặt đúng chỗ xương của cảnh.
// Hai cửa:
//  - Cửa Hạ: ba mươi ngày của Hạ (hư cấu), chạy trong bộ nhớ. Người chơi làm từng nhịp; lời và lựa chọn của Hạ điền sẵn,
//    sửa được. Trạng thái dựng lại bằng replay(lựa chọn), nên thế giới chỉ đáp theo điều người chơi thật sự làm.
//  - Cửa riêng: lời thật của người chơi, giờ thật, lưu ở một khóa riêng (thien-menh.lab01), xuất được, xóa trọn được.
// Không đọc hay ghi bản lưu chính, nghi thức v2 hay thiết lập MD3a.3.
import * as L from '../../../game/lab01/lich.js';
import * as M from '../../../game/lab01/manh.js';
import * as Q from '../../../game/lab01/quy-lao.js';
import * as H from '../../../game/lab01/ha.js';
import {createKho,exportText,importText,KHO_KEY} from '../../../game/lab01/kho.js';
import {LOI_MO,CHU_MO,KINH,kinhOf,AN,TRUYEN} from '../../../game/lab01/noi-dung.js';
import {KINDS,PRIORITY} from '../../../game/cot-van.js';
import {dialAngle,hourAt} from '../../../game/cot-dai-sky.js';
import {hash,TIERS} from '../../../game/cot-dai.js';
import {MAP_W,MAP_H,UNIT} from '../linh-canh/maps.js';
import {createManhVe,FONT} from './manh-ve.js';
import {QUY_SVG,KINH_SVG,maiSvg,chiSvg,VET_SVG} from './the-gioi.js';

const params=new URLSearchParams(location.search);
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c]);
const TAU=Math.PI*2;
const TABS=[['manh','Mảnh','片','mảnh đang xem'],['moc','Móc','鉤','lời hôm nay'],['tuan','Tuần','旬','mai · Bốc Tuần'],['kinh','Kinh','經','Cốt Kinh'],['chi','Chí','志','bả cốt']];
const BLANK={day:'lab01',holes:[],cracks:[],scorches:[],rest:false,chanThoi:false,chanChuong:false,minutes:0,seed:null};
const TIER_NAMES=TIERS.map(t=>t.name);
const ease=k=>k<0.5?2*k*k:1-Math.pow(-2*k+2,2)/2;
const hm=h=>L.clock(h);
const localMs=w=>{const [y,mo,d,h,mi]=w.match(/\d+/g).map(Number);return new Date(y,mo-1,d,h??0,mi??0).getTime();};
const toHour=v=>{const m=/^(\d{1,2}):(\d{2})$/.exec(v??'');return m?Number(m[1])+Number(m[2])/60:null;};

function mount(){
  document.title='Cốt Đài · Lab01 Ba mươi ngày — Thiên Mệnh';
  for(const link of document.querySelectorAll('link[rel=stylesheet]'))link.remove();
  for(const href of ['/ui/cot-dai/linh-canh/linh-canh.css','/ui/cot-dai/lab01/lab01.css']){
    const css=document.createElement('link');css.rel='stylesheet';css.href=href;document.head.append(css);
  }
  document.body.innerHTML=`<div class="lc-app lb-app">
  <canvas class="lc-scene" role="img" aria-label="Cốt Đài: Thiên Bàn mười hai canh giờ quanh mảnh xương trên đài đá, giữa hồ"></canvas>
  <canvas class="lb-over" aria-hidden="true"></canvas>
  <header class="lc-top">
    <div class="lc-brand"><b>Cốt Đài</b><span>Lab01 · Ba mươi ngày</span><small class="lb-thoi"></small></div>
    <nav aria-label="Cửa, lời Quy Lão và lối đi">
      <button class="lc-chip" data-cua="ha">Cửa Hạ</button>
      <button class="lc-chip real" data-cua="rieng">Cửa riêng</button>
      <button class="lc-chip" data-act="quy-che" aria-pressed="false">Quy Lão: lời đầy đủ</button>
      <a class="lc-chip" href="/?khac=3">MD3a.2</a>
      <a class="lc-chip" href="/?khac=4">MD3a.3</a>
      <a class="lc-chip" href="/">Về làng</a>
    </nav>
  </header>
  <div class="lc-chimes" aria-label="Bảy móc gần nhất"></div>
  <div class="lc-faces" role="group" aria-label="Mặt xương">
    <button data-face="0">Mặt sau · chiêm</button><button data-face="1">Mặt trước · khắc</button>
  </div>
  <button class="lb-quy" data-act="quy" aria-label="Quy Lão">${QUY_SVG}</button>
  <div class="lb-loi" role="status" aria-live="polite" hidden></div>
  <button class="lb-kinh" data-tab="kinh" aria-label="Bó Cốt Kinh">${KINH_SVG}</button>
  <button class="lb-mai" data-tab="tuan" aria-label="Mai tuần"></button>
  <button class="lb-bc" data-tab="chi" aria-label="Bả cốt chí"></button>
  <div class="lb-vet" hidden>${VET_SVG}</div>
  <div class="lb-dau" role="tooltip" hidden></div>
  <div class="lc-hud" aria-live="off"></div>
  <aside class="lc-scroll" aria-label="Linh Quyển Lab01">
    <div class="lb-nhip" hidden></div>
    <nav class="lc-tabs lb-tabs" role="tablist">${TABS.map(([id,ten,han,sub])=>`<button role="tab" data-tab="${id}" id="tab-${id}" aria-controls="sheet"><i aria-hidden="true">${han}</i><b>${ten}</b><small>${sub}</small></button>`).join('')}</nav>
    <div class="lc-sheet" id="sheet" role="tabpanel"></div>
    <div class="lc-note" data-note></div>
  </aside>
  <p class="lc-status" role="status" aria-live="polite"></p>
  <dialog class="lc-dialog lb-dialog"></dialog>
  <div class="lb-cua" hidden></div>
</div>`;
  const q=s=>document.querySelector(s);
  document.body.classList.add('hoa-hinh','lab01');
  return {canvas:q('.lc-scene'),over:q('.lb-over'),thoi:q('.lb-thoi'),chimes:q('.lc-chimes'),faces:q('.lc-faces'),quy:q('.lb-quy'),loi:q('.lb-loi'),
    kinh:q('.lb-kinh'),mai:q('.lb-mai'),bc:q('.lb-bc'),vet:q('.lb-vet'),dau:q('.lb-dau'),hud:q('.lc-hud'),scroll:q('.lc-scroll'),nhip:q('.lb-nhip'),
    sheet:q('#sheet'),note:q('[data-note]'),status:q('.lc-status'),dialog:q('dialog'),cua:q('.lb-cua')};
}

export async function startLab01(){
  const ui=mount();
  const {createScene}=await import('../linh-canh/scene-hoa-hinh.js');
  const scene=createScene(ui.canvas,{reduced});
  document.body.classList.toggle('no-gl',!scene.gl);
  const ve=createManhVe();
  const albedo=new Image();albedo.decoding='async';albedo.src='/assets/cot-dai/xuong-albedo.webp';
  albedo.decode().then(()=>ve.setAlbedo(albedo)).catch(()=>{});
  // Chữ khắc vẽ vào bản đồ độ cao: đợi phông (có giới hạn) để nét đầu tiên không bị phông dự phòng.
  await Promise.race([Promise.all(['600 30px','400 17px'].map(f=>document.fonts?.load(f+' '+FONT.split(',')[0],'Ta khắc ạ ố')??null)),new Promise(r=>setTimeout(r,1500))]).catch(()=>{});
  scene.loading?.then(()=>ve.reset()).catch(()=>{});

  // --- Trạng thái trang (không phải dữ liệu người chơi) ---
  let cua=null,S=M.fresh(),sel=null,viewDay=null,tab='moc',face=1,faceTarget=1;
  let spoken=null,vua=null,vuaAt=0,ke=false,bocView=null,maiSel=null,kinhSel=null,kinhMat='than',leOpen=null,dauOpen=null;
  let fire=null,sky={from:null,to:null,t0:0,dur:0},flash=0,drag=null,hoverChime=null,hold=null,kinhMoi=new Set();
  const f={};                                  // nháp ô nhập theo khóa data-f
  const rieng={kho:createKho(localStorage),hong:null,ly:'',dangMs:null,tam:false};
  const ha={chon:{},idx:0,cache:null,draft:null,lam:false,err:null};

  // --- Cửa Hạ: dựng lại trạng thái từ lựa chọn ---
  const NH=H.NHIP;
  const beat=()=>NH[Math.min(ha.idx,NH.length-1)];
  const haAt=()=>ha.idx<NH.length?NH[ha.idx].at:NH.at(-1).at;
  function haRun(){
    if(!ha.cache||ha.cache.idx!==ha.idx){const r=H.replay(ha.chon,ha.idx);ha.cache={idx:ha.idx,...r};}
    return ha.cache;
  }
  const nowW=()=>cua==='ha'?haAt():L.nowWall();
  const today=()=>L.dayOf(nowW());
  const realHour=()=>{const d=new Date();return d.getHours()+d.getMinutes()/60+d.getSeconds()/3600;};

  // --- Thao tác: một lối duy nhất cho cả hai cửa ---
  const ID_KEYS=['id','ref','start','field','k'];
  function fit(exp,a){
    if(!exp||exp.type==='nhieu'||exp.type!==a.type)return null;
    if(a.type==='khac'){if(a.lai&&a.lai!==exp.lai)return null;return {...exp,loi:a.loi||exp.loi,...(a.kind?{kind:a.kind}:{})};}
    for(const k of ID_KEYS)if(exp[k]!==undefined&&a[k]!==undefined&&exp[k]!==a[k])return null;
    if(a.type==='giu'){const le=M.leOf(S,exp.id).map(x=>x.id);return JSON.stringify(a.ids)===JSON.stringify(le)?exp:{...exp,ids:a.ids};}
    return {...exp,...a};
  }
  function perform(a,{quiet=false}={}){
    if(cua==='rieng'){
      if(rieng.hong){say('Dữ liệu cũ chưa đọc được. Tải bản gốc hoặc trả xương về đất trước.');return null;}
      const r=H.step(S,a,L.nowWall());
      if(r.err){say(r.err);return null;}
      S=r.state;
      if(!rieng.kho.write(S)){rieng.tam=true;say('Không ghi được vào bộ nhớ trình duyệt. Hãy xuất dữ liệu để giữ.');}
      react(r,a);render();return r;
    }
    const b=NH[ha.idx];
    const exp=b&&b.kind==='lam'?fit(b.act,a):null;
    if(exp)return doBeat(exp);
    const at=haAt(),r=H.step(haRun().state,a,at);
    if(r.err){say(r.err);return null;}
    ((ha.chon['_'+ha.idx]??={them:[]}).them).push({act:a,at});
    ha.cache=null;S=haRun().state;ha.lam=true;
    if(!quiet)react(r,a);
    render();return r;
  }
  function doBeat(a){
    const b=NH[ha.idx];
    if(JSON.stringify(a)===JSON.stringify(b.act))delete ha.chon[b.id];else ha.chon[b.id]={act:a};
    return advance();
  }
  function skipBeat(){
    const b=NH[ha.idx];
    if(b?.id&&(b.kind==='lam'))ha.chon[b.id]={bo:true};
    return advance();
  }
  function advance(){
    if(ha.idx>=NH.length)return null;
    const prevAt=haAt(),done=ha.idx;
    ha.idx++;ha.cache=null;ha.draft=null;ha.lam=false;ha.err=null;
    const run=haRun();S=run.state;
    const mine=run.log.filter(e=>e.b.i===done&&!e.them);
    lapse(prevAt,haAt());
    viewDay=today();
    for(const e of mine){if(e.err)ha.err=e.err;react(e,e.act);}
    focusBeat();
    render();
    return mine[0]??null;
  }
  function jump(i){
    ha.idx=Math.max(0,Math.min(NH.length,i));ha.cache=null;ha.draft=null;ha.lam=false;ha.err=null;
    S=haRun().state;spoken=null;bocView=null;leOpen=null;fire=null;
    const b=NH[ha.idx];
    sel=pickSel();viewDay=today();
    sky={from:null,to:null,t0:0,dur:0};
    faceTarget=1;focusBeat();
    render();
  }
  // Khi vào một nhịp: đưa người chơi tới đúng chỗ (mảnh, tab, mặt xương), không làm thay.
  function focusBeat(){
    const b=NH[ha.idx],a=b?.act;
    if(!a||b.kind!=='lam')return;
    const ref=a.ref??a.acts?.[0]?.ref??null,start=a.start??a.acts?.[0]?.start??(ref?.startsWith('mai-')?ref.slice(4,14):null);
    const id=a.id??(ref&&!ref.includes('#')&&!ref.startsWith('mai-')?ref:null);
    if(['sau','khoan','nung','doc','lam','be','chuong','giu','thu','dung','docLai'].includes(a.type)&&id&&M.byId(S,id)){sel=id;tab='manh';}
    if(a.type==='khac'||a.type==='loiMo'||a.type==='mo')tab='moc';
    if(a.type==='sau')faceTarget=0;
    if(a.type==='be')faceTarget=0;
    if(a.type==='doc'||a.type==='khac')faceTarget=1;
    if(a.type==='giu')leOpen=a.id;
    if(['boc','maiKhac','maiSau','maiDoc','maiChuong','maiKhoan'].includes(a.type)||a.type==='nhieu'&&a.acts[0].type==='maiKhoan'||a.type==='dung'&&start){tab='tuan';if(start)maiSel=start;}
    if(a.type==='boc')maiSel=null;
    if(a.type?.startsWith('kinh')){tab='kinh';kinhSel=a.id;kinhMat=a.type==='kinhThu'?'van':a.type==='kinhNghiem'?'nghiem':'than';}
    if(a.type==='chi'||a.type==='chiCoDe'||a.type==='nhieu'&&a.acts[0].type==='noi')tab='chi';
  }
  // Tua trời: giờ trên Thiên Bàn chạy từ nhịp trước tới nhịp sau (tối đa một vòng và phần dư).
  function lapse(a,b){
    const dh=L.minutesBetween(a,b)/60;
    if(reduced||dh<=0.05){sky={from:null,to:null,t0:0,dur:0};return;}
    const span=dh>24?24+dh%24:dh;
    const h0=L.hourOf(a);
    sky={from:h0,to:h0+span,t0:performance.now(),dur:Math.min(2.4,0.7+span/20)*1000};
  }
  function skyHour(t){
    if(cua!=='ha')return params.has('gio')?Number(params.get('gio')):realHour();
    if(sky.from!=null){
      const k=Math.min(1,(t-sky.t0)/sky.dur);
      if(k<1)return (sky.from+(sky.to-sky.from)*ease(k))%24;
    }
    return L.hourOf(haAt());
  }

  // Phản hồi của thế giới: chỉ từ sự kiện của mô hình (không từ kịch bản).
  function react(r,a){
    for(const e of r.events??[]){
      if(e.e==='khac'){sel=e.id;viewDay=today();faceTarget=1;setVua('khac');tab='manh';}
      if(e.e==='nung'){fire={ref:e.ref,t0:performance.now(),phut:e.phut};scene.burst('ignite');setTimeout(()=>scene.burst('crack',0,true),reduced?0:1500);}
      if(e.e==='doc'){flash=1;setVua(e.qua==='qua'?'qua':null);faceTarget=1;}
      if(e.e==='le'){leOpen=e.id;}
      if(e.e==='boc'){bocView=e.start;tab='tuan';maiSel=null;}
      if(e.e==='kinh'){kinhMoi.add(e.id);say('Dây bó Cốt Kinh lỏng ra một chút.');}
      if(e.e==='be'){flash=0.6;faceTarget=0;}
      if(e.e==='dung')scene.burst('jade',0,true);
      if(e.e==='cham')setVua('cham');
      if(e.e==='vet')sel=e.manh;
      if(e.e==='tro')say('Ngươi trở lại sau '+e.gap+' ngày.');
      if(e.e==='giap'){sel=e.id;faceTarget=1;}
    }
    if(a?.type==='khoan'||a?.type==='maiKhoan')scene.burst('drill',0,false);
    if(r.loi)speak(r.loi);
  }
  const setVua=v=>{vua=v;vuaAt=performance.now();};
  function speak(loi){
    spoken={...loi,until:performance.now()+11000};
    ui.loi.innerHTML=`<p>${esc(loi.text)}</p>`;ui.loi.title='Thì: '+loi.thi;ui.loi.hidden=false;
    ui.quy.classList.remove('noi');void ui.quy.offsetWidth;ui.quy.classList.add('noi');
  }
  const say=text=>{ui.status.textContent=text;ui.status.classList.remove('on');void ui.status.offsetWidth;ui.status.classList.add('on');};

  function pickSel(){
    const d=today();
    if(S.vet?.day===d&&M.byId(S,S.vet.manh))return S.vet.manh;
    const hom=S.manh.filter(m=>m.ngay===d);
    const open=hom.filter(M.isOpen).at(-1)??hom.at(-1)??S.manh.filter(M.isOpen).at(-1)??S.manh.at(-1);
    return open?.id??null;
  }

  // --- Mở cửa ---
  function openCua(c){
    cua=c;
    const u=new URL(location.href);u.searchParams.set('khac','5');u.searchParams.set('cua',c);history.replaceState(null,'',u);
    ui.cua.hidden=true;
    spoken=null;ui.loi.hidden=true;bocView=null;leOpen=null;kinhSel=null;fire=null;kinhMoi.clear();
    for(const b of document.querySelectorAll('[data-cua]'))b.setAttribute('aria-pressed',String(b.dataset.cua===c));
    document.body.classList.toggle('cua-ha',c==='ha');document.body.classList.toggle('cua-rieng',c==='rieng');
    if(c==='ha'){
      ha.chon={};ha.idx=0;ha.cache=null;S=haRun().state;tab='moc';
    }else{
      const r=rieng.kho.read();
      rieng.hong=r.hong??null;rieng.ly=r.ly??'';rieng.tam=Boolean(r.tam);
      S=r.state??M.fresh();
      if(!rieng.hong&&(S.manh.length||S.loiMo||S.mai.length)){
        const x=H.step(S,{type:'mo'},L.nowWall());
        if(!x.err){S=x.state;rieng.kho.write(S);react(x,{type:'mo'});}
      }
      tab='moc';
      if(rieng.hong)showHong();
    }
    sel=pickSel();viewDay=today();faceTarget=1;
    render();
  }
  function showCuaPick(){
    ui.cua.hidden=false;
    ui.cua.innerHTML=`<div class="lb-cua-in" role="dialog" aria-labelledby="cua-h">
      <h2 id="cua-h">Lab01 · Ba mươi ngày</h2>
      <p>Nguyên mẫu thử giả thuyết v3: mỗi lời một mảnh, mỗi ngày một móc. Sàn cố định, trần để ngỏ.</p>
      <div class="lb-cua-2">
        <button data-cua="ha"><b>Cửa Hạ</b><span>Sống ba mươi ngày của Hạ, kế toán, ba mươi mốt tuổi. Lời và lựa chọn của Hạ điền sẵn; ngươi làm, sửa hoặc bỏ qua từng nhịp. Không lưu gì.</span></button>
        <button data-cua="rieng"><b>Cửa riêng</b><span>Khắc lời thật của ngươi, theo giờ thật. Lưu ở khóa riêng <code>${KHO_KEY}</code>, xuất được, xóa trọn được. Không chạm bản lưu chính.</span></button>
      </div></div>`;
  }
  function showHong(){
    ui.dialog.innerHTML=`<h3>Dữ liệu Lab01 không đọc được</h3><p>${esc(rieng.ly)} Bản gốc vẫn nằm nguyên ở khóa <code>${KHO_KEY}</code>, chưa bị ghi đè.</p>
      <div class="lc-actions"><button class="lc-ghost" data-act="tai-goc">Tải bản gốc</button><button class="lc-ghost danger" data-act="ve-dat">Trả xương về đất</button><button class="lc-ghost" data-cua="ha">Sang Cửa Hạ</button></div>`;
    if(!ui.dialog.open)ui.dialog.showModal();
  }

  // --- Vẽ Linh Quyển ---
  function render(){
    if(!cua)return;
    if(!M.byId(S,sel))sel=pickSel();
    viewDay??=today();
    for(const b of document.querySelectorAll('.lb-tabs [data-tab]')){b.setAttribute('aria-selected',String(b.dataset.tab===tab));}
    ui.sheet.setAttribute('aria-labelledby','tab-'+tab);
    for(const b of document.querySelectorAll('[data-face]'))b.setAttribute('aria-pressed',String(Number(b.dataset.face)===faceTarget));
    const qc=document.querySelector('[data-act=quy-che]');
    qc.setAttribute('aria-pressed',String(S.chon.quy==='im'));qc.textContent=S.chon.quy==='im'?'Quy Lão: im lặng':'Quy Lão: lời đầy đủ';
    renderThoi();renderNhip();renderChimes();renderProps();renderNote();
    ui.sheet.innerHTML={manh:sheetManh,moc:sheetMoc,tuan:sheetTuan,kinh:sheetKinh,chi:sheetChi}[tab]();
    paintThumbs();
  }
  function renderThoi(){
    const w=nowW(),d=L.dayOf(w),cc=L.canChi(d),t=L.tietOf(d,cua==='rieng'?L.tzOf():7);
    ui.thoi.innerHTML=`${L.dayLabel(d)} · ${cc.ten} · ${L.clockOf(w)} giờ ${L.thoiOf(L.hourOf(w)).ten}${t?' · <em>'+t.ten+'</em>':''}`;
  }
  function renderNote(){
    if(cua==='ha'){
      ui.note.innerHTML='<b>Cửa Hạ</b> chạy trong bộ nhớ: không đọc, không ghi bộ nhớ trình duyệt. Hạ là nhân vật hư cấu. <button class="lc-link" data-act="lai-tu-dau">Làm lại từ đầu</button>';
      return;
    }
    const n=S.manh.length,m=S.mai.length;
    ui.note.innerHTML=`<b>Cửa riêng</b> · khóa <code>${KHO_KEY}</code> · ${n} mảnh${m?', '+m+' mai tuần':''}${rieng.tam?' · <span class="warn">chưa lưu được</span>':''}
      <span class="lb-kho"><button class="lc-link" data-act="xuat">Xuất</button><button class="lc-link" data-act="nap">Nạp bản xuất</button><button class="lc-link danger" data-act="ve-dat">Trả xương về đất</button></span>`;
  }

  // Thẻ nhịp của Cửa Hạ: đời của Hạ, việc người chơi làm, và dải can chi để nhảy ngày.
  function renderNhip(){
    if(cua!=='ha'){ui.nhip.hidden=true;return;}
    ui.nhip.hidden=false;
    const b=NH[ha.idx],canh=b?H.CANH.find(c=>c.n===b.canh):H.CANH.at(-1);
    const edited=Object.entries(ha.chon).some(([k,v])=>!k.startsWith('_')&&v.act)||Object.keys(ha.chon).some(k=>k.startsWith('_'));
    const day=L.dayOf(haAt()),n=H.nOf(day);
    const days=[...new Set(NH.map(x=>L.dayOf(x.at)))];
    const strip=days.map(d=>{
      const cc=L.canChi(d),nn=H.nOf(d),c=NH.find(x=>L.dayOf(x.at)===d).canh,mb=H.CANH.find(x=>x.n===c).mocB;
      return `<button data-ngay="${d}" class="${d===day?'on':''}${L.isQuy(d)?' quy':''}${mb?' mocb':''}" title="Ngày ${nn} · ${L.dayLabel(d)} · ${cc.ten}" aria-label="Ngày ${nn}, ${cc.ten}"><i>${cc.han[0]}</i><small>${nn}</small></button>`;
    }).join('');
    let body='';
    if(!b){
      body=`<p class="lb-doi">Hết hành trình. Ngươi có thể lật lại bất kỳ ngày nào trên dải can chi, hoặc sang Cửa riêng.</p>`;
    }else if(b.kind==='doi'){
      body=`<p class="lb-doi">${esc(b.text)}</p><div class="lc-actions"><button class="lc-go" data-act="tiep">Tiếp ›</button></div>`;
    }else if(b.kind==='tu'){
      body=`<p class="lb-doi"><b>Hạ</b> · ${esc(b.text)}</p><p class="lc-mute">Việc Hạ làm lúc ngươi không xem. Thế giới ghi như dữ liệu.</p>
        <div class="lc-actions"><button class="lc-go" data-act="tiep">Tiếp ›</button><button class="lc-ghost" data-act="bo-tu">Hạ không làm việc này</button></div>`;
    }else{
      ha.draft??=b.act?structuredClone(b.act):null;
      body=`<p class="lb-hoi">${esc(b.hoi)}</p>${editor(b)}
        ${ha.err?`<p class="lb-err">${esc(ha.err)}</p>`:''}
        <div class="lc-actions">${b.act?`<button class="lc-go" data-act="lam">${esc(lamLabel(b))}</button>`:`<button class="lc-go" data-act="tiep">Tiếp ›</button>`}
          ${b.tuy||ha.err?`<button class="lc-ghost" data-act="bo-qua">${ha.lam?'Xong ›':'Bỏ qua'}</button>`:''}
          ${ha.draft&&b.act&&JSON.stringify(ha.draft)!==JSON.stringify(b.act)?'<button class="lc-link" data-act="nhu-ha">Trả lời của Hạ</button>':''}</div>`;
    }
    ui.nhip.innerHTML=`<header><b>Cảnh ${canh.n} · ${esc(canh.ten)}</b><span>Ngày ${n>60?n:Math.min(n,30)}${n>30?' · hậu ký':'/30'}${canh.mocB?' · Mốc B':''}</span></header>
      <div class="lb-strip" role="group" aria-label="Dải can chi: nhảy tới ngày">${strip}</div>
      ${body}
      ${edited?'<p class="lb-sua">Ngươi đã đổi lời hoặc làm thêm. Đời của Hạ giữ nguyên; xương, Quy Lão và Cốt Kinh đáp theo điều ngươi làm.</p>':''}`;
    const sx=ui.nhip.querySelector('.lb-strip'),on=sx.querySelector('.on');if(on)sx.scrollLeft=on.offsetLeft-sx.clientWidth/2+on.clientWidth/2;
  }
  function lamLabel(b){
    const t=b.act.type;
    return {loiMo:'Khắc lời mở đầu',khac:b.act.lai?'Khắc lại':'Khắc',sau:'Khắc vào mặt sau',khoan:'Khoan hốc',nung:'Để lửa chạm xương',doc:'Đọc',lam:'Viết mực lam',
      chuong:'Ghi vết Chướng',giu:'Giữ cùng mạch',boc:'Mở Bốc Tuần',kinhDoc:'Đọc thẻ',kinhThu:'Thử',kinhNghiem:'Ghi Nghiệm',maiKhac:'Khắc mai tuần',maiSau:'Khắc mặt sau mai',
      nhieu:b.act.acts?.[0]?.type==='noi'?'Nối như Hạ':'Khoan như Hạ',be:'Bẻ Thế',cham:'Chạm Quy Lão',mo:'Mở Cốt Đài',maiChuong:'Ghi vết Chướng',maiDoc:'Đọc mai tuần',thu:'Trát son',dung:'Đóng ấn Dụng',chi:'Khắc chí',chiCoDe:'Ghi',noi:'Nối'}[t]??'Làm';
  }
  // Ô sửa theo trường được phép sửa của nhịp.
  function editor(b){
    const d=ha.draft;if(!d||!b.sua)return actSummary(b,d);
    if(b.sua==='loi'||b.sua==='text'){
      const k=b.sua,long=(d[k]??'').length>60;
      return `<label class="lb-ed"><span>${b.sua==='loi'?'Lời khắc':'Dòng chữ'}</span><textarea data-d="${k}" rows="${long?3:2}" maxlength="${k==='loi'?M.MAX_LOI:M.MAX_DONG}">${esc(d[k]??'')}</textarea></label>${actSummary(b,d,true)}`;
    }
    if(b.sua==='phut')return `<label class="lb-ed inline"><span>Số phút lửa</span><input type="number" data-d="phut" min="1" max="${M.MAX_PHUT}" value="${d.phut}"></label>${actSummary(b,d,true)}`;
    if(b.sua==='doc'){
      const m=d.id?M.byId(S,d.id):null;
      return `<div class="lc-chips" role="group" aria-label="Đọc">${['qua','khac'].map(v=>`<button class="lc-pill" data-dset="qua" data-v="${v}" aria-pressed="${d.qua===v}">${v==='qua'?'Quả · chu sa':'Khác · mực'}</button>`).join('')}</div>
        ${m?.hoc?`<div class="lc-chips lb-hoc3" role="group" aria-label="Hốc">${[['da','Hốc đã làm'],['chua','Hốc chưa làm'],['','Không rõ']].map(([v,t])=>`<button class="lc-pill" data-dset="hoc" data-v="${v}" aria-pressed="${(d.hoc??'')===v}">${t}</button>`).join('')}</div>`:''}
        <label class="lb-ed"><span>Mực lam (tùy chọn)</span><input data-d="loi" value="${esc(d.loi??'')}" maxlength="${M.MAX_DONG}" placeholder="${esc(m?.hoc?CHU_MO.m4:'Một dòng của ngươi')}"></label>`;
    }
    if(b.sua==='chuong')return `<div class="lc-chips" role="group" aria-label="Vết Chướng">${[['qua','Đến, đã qua'],['lang','Lặng']].map(([v,t])=>`<button class="lc-pill" data-dset="cach" data-v="${v}" aria-pressed="${d.cach===v}">${t}</button>`).join('')}</div>`;
    return actSummary(b,d);
  }
  function actSummary(b,d,small=false){
    if(!d)return '';
    const t=d.type;let s='';
    if(t==='khoan')s='Hạ khoan hốc '+hm(d.from)+'–'+hm(d.to)+' '+L.dayLabel(d.ngay)+'. Kéo trên vành Thiên Bàn để khoan giờ của ngươi.';
    else if(t==='nung')s=(d.cach==='tay'?'Ghi tay':'Đo bằng giờ')+': lửa từ '+L.clockOf(d.from)+' '+L.dayLabel(d.from)+', '+d.phut+' phút.';
    else if(t==='nhieu'&&d.acts[0].type==='noi')s='Hạ nối '+d.acts.map(x=>x.ref.includes('#')?'ô '+L.CAN[x.ref.split('#')[1]]:'mai '+L.tuanOf(x.ref.slice(4)).ten).join(' và ')+' lên bả cốt. Hoặc tự nối ở tab Chí.';
    else if(t==='nhieu')s='Hạ khoan '+d.acts.length+' ô: '+d.acts.map(x=>L.CAN[x.k]).join(', ')+' · '+hm(d.acts[0].from)+'–'+hm(d.acts[0].to)+'. Hoặc tự khoan từng ô ở tab Tuần.';
    else if(t==='giu'){const le=M.leOf(S,d.id);s=le.length?'Game đoán '+le.length+' mảnh cũ cùng mạch theo chữ chung. Xem và hất mảnh sai ở tab Mảnh.':'Chưa mảnh cũ nào chung chữ với lời này.';}
    else if(t==='be')s='Ấn giữ vệt tro trên mặt sau xương, hoặc nút bên dưới.';
    else if(t==='cham')s='Chạm Quy Lão bên hồ.';
    else if(t==='boc')s='Mười ngày '+L.tuanOf(d.start).ten+' hạ xuống quanh đài.';
    else if(t==='kinhDoc')s='Thẻ '+(kinhOf(d.id)?.so??'')+' · '+(kinhOf(d.id)?.ten??'');
    else if(t==='noi'||t==='mo'||t==='lam')s='';
    return s?`<p class="lc-mute${small?' sm':''}">${esc(s)}</p>`:'';
  }

  // --- Chuông móc: bảy ngày gần nhất có mảnh ---
  let chimeDays=[],chimeCv=[];
  function cotVanDay(day,manh){
    const marks=[],y=manh.filter(m=>m.kind==='manh'),qua=y.filter(m=>m.doc?.qua==='qua').length;
    if(y.length)marks.push({kind:'menh-an',strength:0.55+0.45*qua/y.length,count:y.length});
    const lua=y.flatMap(m=>m.lua),phut=lua.reduce((a,x)=>a+x.phut,0);
    if(lua.length)marks.push({kind:'hanh-van',strength:Math.min(1,0.45+phut/150),count:lua.length});
    const lam=y.reduce((a,m)=>a+m.lam.length,0);
    if(lam)marks.push({kind:'chan-van',strength:Math.min(1,0.5+lam*0.2),count:Math.min(2,lam)});
    if(y.some(m=>m.dung))marks.push({kind:'linh-van',strength:0.8,count:1});
    if(manh.some(m=>m.kind==='nghi'))marks.push({kind:'van-nghi',strength:0.75,count:1});
    marks.sort((a,b)=>PRIORITY.indexOf(a.kind)-PRIORITY.indexOf(b.kind));
    const hon=marks.length?Math.min(1,(marks.length+Math.min(1.5,phut/90))/4)*0.8:0;
    return {day,variant:1+hash('lab01:'+day)%7,marks,primary:marks[0]?.kind??null,hon};
  }
  function renderChimes(){
    const moc=M.mocOf(S,today());
    chimeDays=moc.map(x=>x.day);chimeCv=moc.map(x=>cotVanDay(x.day,x.manh));
    ui.chimes.innerHTML=moc.map((x,i)=>`<button data-ngay-moc="${x.day}" data-chime="${i}" aria-pressed="${x.day===viewDay}" aria-label="${L.dayLabel(x.day)}: ${x.manh.length} mảnh"><span>${x.day===today()?'Hôm nay':L.dayLabel(x.day)}</span></button>`).join('');
    placeOverlay();
  }

  // --- Đạo cụ quanh đài: Quy Lão, bó Cốt Kinh, mai tuần, bả cốt, vệt nước ---
  function renderProps(){
    const hour=skyHour(performance.now());
    ui.quy.querySelector('svg').dataset.tu=Q.tuThe(hour,{ke,vua:performance.now()-vuaAt<6000?vua:null});
    ui.quy.dataset.gan=String(Q.gan(S));
    const cho=KINH.filter(k=>S.kinh[k.id]&&!S.kinh[k.id].doc).length;
    ui.kinh.querySelector('svg').dataset.long=String(Math.min(3,cho));
    const t=L.tuanOf(today()),mai=M.maiOf(S,t.start)??M.maiOf(S,L.tuanOf(L.shiftDay(t.end,1)).start);
    ui.mai.innerHTML=mai?maiSvg(L.tuanOf(mai.start).ten,mai.o,Object.fromEntries(mai.lua.map(x=>[x.k,1]))):'';
    ui.mai.hidden=!mai;
    ui.bc.innerHTML=chiSvg(S.chi);
    ui.vet.hidden=!(S.vet&&S.vet.day===today());
    placeOverlay();
  }
  function placeOverlay(){
    const Lx=scene.layout;if(!Lx)return;
    ui.chimes.querySelectorAll('button').forEach((b,i)=>{
      const c=Lx.chimes[i];if(!c)return;
      Object.assign(b.style,{left:(c.x-c.w/2)+'px',top:(c.top??Lx.beam.y+6+c.len)+'px',width:c.w+'px',height:c.h+'px'});
    });
    ui.faces.style.top=(Lx.narrow?Lx.cy+Lx.R*0.2:Lx.stage.h-54)+'px';ui.faces.style.left=(Lx.narrow?4:18)+'px';
    ui.hud.style.left=Lx.cx+'px';ui.hud.style.top=Lx.hudY+'px';
    const gan=Q.gan(S),qw=Lx.narrow?Math.min(118,Lx.R*0.95):Math.max(110,Math.min(190,Lx.R*0.62)),qh=qw*0.6;
    const qx=Lx.narrow?Lx.stage.w-qw*0.55:Math.max(qw*0.55,Lx.dai.x*0.55+gan*Lx.R*0.06);
    const qy=Lx.narrow?Lx.water+(Lx.stage.h-Lx.water)*0.25:Math.min(Lx.stage.h-qh*0.7,Lx.water-qh*0.1);
    Object.assign(ui.quy.style,{left:(qx-qw/2)+'px',top:(qy-qh/2)+'px',width:qw+'px',height:qh+'px'});
    const bx=Math.max(8,Math.min(Lx.stage.w-250,qx-qw*0.2));
    Object.assign(ui.loi.style,{left:bx+'px',bottom:(Lx.h-(qy-qh*0.45))+'px'});
    const kw=Math.max(48,Lx.R*0.34);
    Object.assign(ui.kinh.style,{left:(Lx.cx+Lx.R*(Lx.narrow?0.95:1.22)-kw/2)+'px',top:(Lx.cy+Lx.R*(Lx.narrow?0.62:0.72))+'px',width:kw+'px',height:kw*0.8+'px'});
    const mw=Math.max(70,Lx.R*0.62);
    Object.assign(ui.mai.style,{left:(Lx.cx-Lx.R*(Lx.narrow?1.02:1.42)-mw/2)+'px',top:(Lx.cy-Lx.R*(Lx.narrow?0.95:0.62))+'px',width:mw+'px',height:mw*0.64+'px'});
    const bh=Lx.R*(Lx.narrow?0.62:0.9),cbx=Math.min(Lx.stage.w-bh*0.3,Lx.cx+Lx.R*(Lx.narrow?1.18:1.62));
    Object.assign(ui.bc.style,{left:(cbx-bh*0.18)+'px',top:(Lx.cy-Lx.R*(Lx.narrow?1.02:0.7))+'px',width:bh*0.36+'px',height:bh+'px'});
    // Vệt nước: từ mép hồ chỗ Quy Lão lên tới chân xương.
    const vx=Lx.narrow?Lx.bone.x+Lx.S*0.12:qx+qw*0.25,vw=Math.abs((Lx.narrow?qx-qw*0.3:Lx.bone.x-Lx.S*0.12)-vx);
    Object.assign(ui.vet.style,{left:(Lx.narrow?vx:vx)+'px',top:(Lx.bone.y+Lx.S*0.36)+'px',width:Math.max(40,vw)+'px',height:Math.max(30,qy-(Lx.bone.y+Lx.S*0.36))+'px',transform:Lx.narrow?'scaleX(-1)':''});
  }

  // --- Tab Mảnh ---
  function sheetManh(){
    const m=M.byId(S,sel);
    if(!m)return '<h3>Chưa có mảnh</h3><p class="lc-mute">Khắc một lời ở tab Móc: điều ngươi định làm. Mỗi lời một mảnh, mỗi ngày một móc.</p>';
    const now=nowW(),cm=M.chuMo(S,m),open=M.isOpen(m),cc=L.canChi(m.ngay);
    const trang=m.kind==='nghi'?'Mảnh nghỉ':m.thu?'Đã trát son':!m.doc?'Đang mở'+(m.ngay<today()?' từ '+L.dayLabel(m.ngay):''):m.doc.qua==='qua'?'Quả':'Khác';
    const out=[`<h3 class="lb-tit">${esc(m.loi)} <small>${trang}</small></h3><p class="lc-mute sm">${cc.ten} · ${L.dayLabel(m.ngay)} · khắc ${L.clockOf(m.at)} giờ ${L.thoiOf(L.hourOf(m.at)).ten}</p>`];
    if(m.kind==='nghi'){out.push(dauList(m,now));out.push(xoaBtn(m));return out.join('');}
    // Mặt sau: chữ mờ và lời người chơi viết tiếp.
    const fields=[];
    if(cm.sau)fields.push([cm.sau.field,cm.sau.text]);
    for(const k of ['chuong','the'])if(m.sau[k]&&!fields.some(x=>x[0]===k))fields.push([k,k==='the'?CHU_MO.m2.replace('{buoi}',M.buoiOf(m.loi)):CHU_MO.m1]);
    if(cm.khi||m.sau.khi)fields.push(['khi',CHU_MO.m3]);
    out.push(`<section><h3>Mặt sau <small>chiêm · chỉ ngươi viết</small></h3>${fields.map(([k,ph])=>{
      const key='sau:'+m.id+':'+k,v=f[key]??m.sau[k]??'';
      return `<form class="lb-row" data-form="sau" data-field="${k}"><textarea data-f="${key}" rows="1" placeholder="${esc(ph)}" maxlength="${M.MAX_DONG}">${esc(v)}</textarea><button class="lc-ghost">Khắc</button></form>`;
    }).join('')}
      ${m.sau.the&&!m.be?`<p class="lc-mute sm">Vệt tro nguyên: game không tự bẻ. <button class="lb-hold" data-hold="be" type="button"><i></i>Ấn giữ để bẻ Thế</button></p>`:''}
      ${m.be?`<p class="lc-mute sm">Thế đã bẻ lúc ${L.clockOf(m.be.at)} ${L.dayLabel(m.be.at)}.</p>`:''}
      ${m.sau.chuong?`<div class="lc-chips" role="group" aria-label="Vết Chướng">${[['qua','Đến, đã qua'],['lang','Lặng']].map(([v,t])=>`<button class="lc-pill" data-a="chuong" data-v="${v}" aria-pressed="${m.chuongQua?.cach===v}">${t}</button>`).join('')}</div>`:''}
    </section>`);
    // Hốc
    out.push(`<section><h3>Hốc <small>lúc nào làm</small></h3>${m.hoc?`<p>${hm(m.hoc.from)}–${hm(m.hoc.to)} · ${L.dayLabel(m.hoc.ngay)} · giờ ${L.thoiOf(m.hoc.from).ten}
        ${!m.doc?'<button class="lc-link" data-a="khoan-xoa">Bỏ hốc</button>':''}</p>`:''}
      ${!m.doc?`<p class="lc-mute sm">Kéo trên vành Thiên Bàn để khoan${m.hoc?' lại':''}, hoặc nhập giờ:</p>
      <form class="lb-row" data-form="khoan"><select data-f="khoan-ngay:${m.id}">${[today(),L.shiftDay(today(),1)].map((d,i)=>`<option value="${d}" ${(f['khoan-ngay:'+m.id]??today())===d?'selected':''}>${i?'Ngày mai':'Hôm nay'}</option>`).join('')}</select>
        <input type="time" data-f="khoan-tu:${m.id}" value="${f['khoan-tu:'+m.id]??''}" step="900" aria-label="Từ"><input type="time" data-f="khoan-den:${m.id}" value="${f['khoan-den:'+m.id]??''}" step="900" aria-label="Đến"><button class="lc-ghost">Khoan</button></form>`:''}</section>`);
    // Lửa
    const dang=S.dang?.ref===m.id;
    out.push(`<section><h3>Lửa <small>${M.phutOf(m)} phút</small></h3>${m.lua.length?`<ul class="lb-lua">${m.lua.map(x=>`<li>${L.clockOf(x.from)}–${L.clockOf(M.fireEnd(x))} ${L.dayLabel(x.from)} · ${x.phut} phút · ${x.cach==='gio'?'đo giờ':'ghi tay'}</li>`).join('')}</ul>`:''}
      ${open?(cua==='rieng'?(dang?`<div class="lc-actions"><button class="lc-go" data-a="tat-lua">Tắt lửa</button><button class="lc-ghost" data-a="huy-lua">Hủy, không ghi</button></div>`:
        S.dang?'<p class="lc-mute sm">Lửa đang cháy ở mảnh khác.</p>':`<div class="lc-actions"><button class="lc-go" data-a="bat-lua">Nhóm lửa · bấm giờ</button></div>`):'')+
      `<form class="lb-row" data-form="nung-tay"><span class="lc-mute sm">Ghi tay:</span><input type="time" data-f="tay-tu:${m.id}" value="${f['tay-tu:'+m.id]??''}" aria-label="Bắt đầu"><input type="number" data-f="tay-phut:${m.id}" value="${f['tay-phut:'+m.id]??''}" min="1" max="${M.MAX_PHUT}" placeholder="phút" aria-label="Số phút"><button class="lc-ghost">Ghi</button></form>`:''}</section>`);
    // Đọc
    if(open){
      const dk='doc:'+m.id;f[dk+':qua']??=null;
      out.push(`<section><h3>Đọc <small>Quả hay Khác</small></h3><div class="lc-chips">${['qua','khac'].map(v=>`<button class="lc-pill" data-fset="${dk}:qua" data-v="${v}" aria-pressed="${f[dk+':qua']===v}">${v==='qua'?'Quả · chu sa':'Khác · mực'}</button>`).join('')}</div>
        ${m.hoc?`<div class="lc-chips lb-hoc3">${[['da','Hốc đã làm'],['chua','Hốc chưa làm'],['','Không rõ']].map(([v,t])=>`<button class="lc-pill" data-fset="${dk}:hoc" data-v="${v}" aria-pressed="${(f[dk+':hoc']??'')===v}">${t}</button>`).join('')}</div>`:''}
        <form class="lb-row" data-form="doc"><input data-f="${dk}:loi" value="${esc(f[dk+':loi']??'')}" placeholder="${esc(cm.mep?CHU_MO.m4:'Mực lam, nếu muốn')}" maxlength="${M.MAX_DONG}"><button class="lc-go" ${f[dk+':qua']?'':'disabled'}>Đọc</button></form></section>`);
    }else if(m.doc){
      out.push(`<section><h3>Đã đọc <small>${L.clockOf(m.doc.at)} ${L.dayLabel(m.doc.at)}</small></h3>${m.hoc?`<div class="lc-chips lb-hoc3" aria-label="Hốc">${[['da','Hốc đã làm'],['chua','Hốc chưa làm'],['','Không rõ']].map(([v,t])=>`<button class="lc-pill" data-a="doc-lai" data-v="${v}" aria-pressed="${(m.doc.hoc??'')===v}">${t}</button>`).join('')}</div>`:''}
        ${!m.dung?`<form class="lb-row" data-form="dung"><input data-f="dung:${m.id}" value="${esc(f['dung:'+m.id]??'')}" placeholder="Việc luyện đã dùng vào việc thật ở đâu?" maxlength="${M.MAX_DONG}"><button class="lc-ghost">Đóng ấn 用</button></form>`:''}
        ${!m.thu?`<p><button class="lc-ghost" data-a="khac-lai">Khắc lại cho hôm nay</button></p>`:''}</section>`);
    }
    // Mực lam
    out.push(`<section><h3>Mực lam <small>Giải: chỉ ngươi viết</small></h3><form class="lb-row" data-form="lam"><select data-f="lam-cho:${m.id}">${[['mep','Mép xương'],['doc','Lời đọc'],...(m.sau.the?[['the','Cạnh vệt Thế']]:[])].map(([v,t])=>`<option value="${v}" ${(f['lam-cho:'+m.id]??'mep')===v?'selected':''}>${t}</option>`).join('')}</select>
      <input data-f="lam:${m.id}" value="${esc(f['lam:'+m.id]??'')}" maxlength="${M.MAX_DONG}" placeholder="Một dòng"><button class="lc-ghost">Viết</button></form></section>`);
    out.push(leBlock(m));
    out.push(dauList(m,now));
    if(!m.thu)out.push(`<section><h3>Thu Mệnh <small>rút lời, không mài nó đi</small></h3><form class="lb-row" data-form="thu" onsubmit="return false"><input data-f="thu:${m.id}" value="${esc(f['thu:'+m.id]??'')}" placeholder="Lời rút (tùy chọn)" maxlength="${M.MAX_DONG}">
      <button class="lb-hold" data-hold="thu" type="button"><i></i>Ấn giữ để trát son${m.mach?' cả mạch':''}</button></form></section>`);
    out.push(xoaBtn(m));
    return out.join('');
  }
  const xoaBtn=m=>cua==='rieng'?`<p class="lb-xoa"><button class="lc-link danger" data-a="xoa">Xóa mảnh này</button></p>`:'';
  function leBlock(m){
    const le=M.leOf(S,m.id);
    if(!le.length)return '';
    const goi=le.filter(x=>x.goiY);
    return `<section class="lb-le${leOpen===m.id?' moi':''}"><h3>Lệ <small>${le.length} mảnh cũ ${goi.length?'được đoán':'cùng mạch'}</small></h3>
      <ul class="lb-thumbs">${le.slice(-6).map(x=>`<li><canvas data-thumb="${x.id}" width="48" height="60"></canvas><span><b>${esc(x.loi)}</b><small>${L.dayLabel(x.at)} · ${x.lua?x.phut+' phút lửa':'chưa có lửa'} · ${x.doc==='qua'?'Quả':x.doc==='khac'?'Khác':'mở'}${x.goiY?' · đoán theo chữ chung':''}</small></span>
        ${x.goiY?`<button class="lc-link" data-a="hat" data-v="${x.id}">Hất</button>`:''}</li>`).join('')}</ul>
      ${goi.length?`<div class="lc-actions"><button class="lc-ghost" data-a="giu">Giữ cùng mạch</button></div>`:''}</section>`;
  }
  function dauList(m,now){
    const d=M.dauOf(S,m,now),mat=faceTarget>=0.5?'truoc':'sau';
    const sorted=[...d.filter(x=>x.mat===mat),...d.filter(x=>x.mat!==mat)];
    return `<section><h3>Dấu trên xương <small>chạm xương để xem tại chỗ</small></h3><ul class="lb-dau-list">${sorted.map(x=>`<li class="${x.mat}${dauOpen&&dauOpen.loai===x.loai&&(dauOpen.i??-1)===(x.i??-1)?' on':''}">${esc(x.text)}</li>`).join('')}</ul></section>`;
  }

  // --- Tab Móc ---
  function sheetMoc(){
    const d=today(),cc=L.canChi(viewDay),t=L.tietOf(viewDay,cua==='rieng'?L.tzOf():7);
    const out=[];
    if(cua==='rieng'&&!S.loiMo&&!S.manh.length&&!f.boLoiMo){
      out.push(`<section class="lb-mo"><h3>Lời mở đầu <small>một lần trong đời</small></h3><div class="lb-loimo">${LOI_MO.map(k=>`<button class="lc-pill" data-fset="loiMo" data-v="${esc(k.text)}" aria-pressed="${f.loiMo===k.text}" title="${esc(k.khi)}">${esc(k.text)}</button>`).join('')}</div>
        <form class="lb-row" data-form="loiMo"><input data-f="loiMo" value="${esc(f.loiMo??'')}" maxlength="120" placeholder="Hoặc tự viết"><button class="lc-go">Khắc</button><button class="lc-link" type="button" data-a="bo-loi-mo">Để sau</button></form></section>`);
    }
    const day=viewDay,hom=S.manh.filter(m=>m.ngay===day);
    out.push(`<h3>${day===d?'Móc hôm nay':'Móc '+L.dayLabel(day)} <small>${cc.ten}${t?' · '+t.ten:''} · ${hom.length}/${M.MAX_MOC} mảnh</small></h3>`);
    if(S.loiMo)out.push(`<p class="lb-loimo-on">“${esc(S.loiMo)}”</p>`);
    if(day===d){
      const kind=f.kind??'manh';
      out.push(`<form class="lb-khac" data-form="khac"><textarea data-f="khac" rows="2" maxlength="${M.MAX_LOI}" placeholder="${kind==='nghi'?'Hôm nay ta nghỉ…':'Ta khắc điều ta định làm…'}">${esc(f.khac??'')}</textarea>
        <div class="lc-actions"><div class="lc-chips">${[['manh','Lời'],['nghi','Mảnh nghỉ']].map(([v,t])=>`<button type="button" class="lc-pill" data-fset="kind" data-v="${v}" aria-pressed="${kind===v}">${t}</button>`).join('')}</div>
        <button class="lc-go" ${hom.length>=M.MAX_MOC?'disabled':''}>Khắc</button></div>
        ${hom.length>=M.MAX_MOC?'<p class="lc-mute sm">Móc hôm nay đã treo ba mảnh (giới hạn thử nghiệm). Lời lớn hơn hợp với mai tuần.</p>':''}
        ${S.thuCho?`<p class="lc-mute sm">Phép thử đang chờ thành dòng “Khi…, ta…” của lời kế tiếp: “${esc(S.thuCho.text)}”</p>`:''}</form>`);
    }
    if(S.vet&&S.vet.day===d&&M.byId(S,S.vet.manh))out.push(`<p class="lb-vet-note">Có vệt nước từ hồ lên đài. Mảnh “${esc(M.byId(S,S.vet.manh).loi)}” nằm ở mép trước.</p>`);
    out.push(cards(hom,'Trên móc'));
    if(day===d){
      const n=M.ngayOf(S,d);
      out.push(cards(n.ngo.slice(0,6),'Còn để ngỏ'));
      if(n.o)out.push(`<section><h3>Ô ${L.CAN[n.o.k]} của mai ${L.tuanOf(n.o.mai.start).ten}</h3><p>${esc(n.o.mai.loi??'')} · hốc ${hm(n.o.o.from)}–${hm(n.o.o.to)}${n.o.lua.length?' · '+n.o.lua.reduce((a,x)=>a+x.phut,0)+' phút lửa':''}</p>
        ${!n.o.mai.doc?(cua==='rieng'?(S.dang?.ref===n.o.ref?'<button class="lc-go" data-a="tat-lua">Tắt lửa</button>':S.dang?'':`<button class="lc-ghost" data-a="bat-lua-o" data-v="${n.o.ref}">Nhóm lửa ở ô này</button>`):''):''}</section>`);
      const giap=M.hoiGiap(S,d);
      if(giap.length)out.push(`<section class="lb-giap"><h3>Hồi Giáp <small>sáu mươi ngày, cùng tên ngày</small></h3>${cards(giap,'')}</section>`);
    }
    return out.join('');
  }
  function cards(list,title){
    if(!list.length)return '';
    return `<section>${title?`<h3>${title}</h3>`:''}<ul class="lb-cards">${list.map(m=>{
      const c=M.chamHoc(m);
      const tags=[m.kind==='nghi'?'nghỉ':null,m.hoc?'hốc '+hm(m.hoc.from):null,m.lua.length?M.phutOf(m)+' phút':null,c?.cham?'lửa chạm hốc':null,m.doc?(m.doc.qua==='qua'?'Quả':'Khác'):m.kind==='manh'&&!m.thu?'mở':null,m.thu?'đất son':null,m.dung?'用':null].filter(Boolean);
      return `<li><button data-sel="${m.id}" aria-pressed="${m.id===sel}" class="${m.doc?.qua??''}"><canvas data-thumb="${m.id}" width="40" height="50"></canvas><span><b>${esc(m.loi)}</b><small>${tags.map(esc).join(' · ')}</small></span></button></li>`;
    }).join('')}</ul></section>`;
  }

  // --- Tab Tuần: Bốc Tuần và mai tuần ---
  function sheetTuan(){
    const d=today(),t=L.tuanOf(d),next=L.tuanOf(L.shiftDay(t.end,1)),out=[];
    const b=M.bocOf(S,d);
    out.push(`<h3>Tuần ${t.ten} <small>${L.dayLabel(t.start)} – ${L.dayLabel(t.end)} · mười ngày</small></h3>
      <ol class="lb-tuan">${t.days.map((x,k)=>`<li class="${x===d?'on':''}${x<d?' qua':''}" title="${L.dayLabel(x)}"><i>${L.CAN_HAN[k]}</i><small>${L.canChi(x).ten}</small></li>`).join('')}</ol>`);
    if(b)out.push(`<section class="lb-boc-moi"><h3>Bốc Tuần ${b.ten} <small>${b.tre?'trễ: tuần đã qua':'ngày Quý'}</small></h3><p>${b.manh.length} mảnh${b.mai?' và một mai tuần':''} chờ nhìn lại. Không chấm điểm, chỉ xem.</p>
      <button class="lc-go" data-a="boc" data-v="${b.start}">Mở Bốc Tuần</button></section>`);
    else if(!Object.keys(S.boc).length)out.push('<p class="lc-mute sm">Bốc Tuần mở vào ngày Quý, ngày cuối của tuần mười ngày, khi tuần có từ hai thứ để xem. Lỡ ngày Quý thì mở trong tuần kế.</p>');
    const da=Object.keys(S.boc).sort();
    if(da.length)out.push(`<p class="lb-boc-da">Đã mở: ${da.map(s=>`<button class="lc-link" data-a="xem-boc" data-v="${s}" aria-pressed="${bocView===s}">${L.tuanOf(s).ten}</button>`).join(' ')}</p>`);
    if(bocView)out.push(bocBlock(bocView));
    const choices=[t.start,next.start],cur=maiSel??(M.maiOf(S,t.start)?t.start:next.start);
    out.push(`<section><h3>Mai tuần <small>mệnh lớn hơn một ngày</small></h3><div class="lc-chips">${choices.map(s=>`<button class="lc-pill" data-a="mai-sel" data-v="${s}" aria-pressed="${s===cur}">${L.tuanOf(s).ten}${s===t.start?' · tuần này':' · tuần tới'}</button>`).join('')}</div>${maiBlock(cur)}</section>`);
    return out.join('');
  }
  function bocBlock(start){
    const it=M.tuanItems(S,start),tt=L.tuanOf(start);
    const mep=it.manh.filter(m=>m.lam.some(l=>l.cho==='mep')).slice(0,2);
    return `<section class="lb-boc"><h3>Bốc Tuần ${tt.ten} <small>mở lúc ${L.clockOf(S.boc[start])} ${L.dayLabel(S.boc[start])}</small></h3>
      <ol class="lb-vong">${tt.days.map((x,k)=>{const ms=it.manh.filter(m=>m.ngay===x),o=it.mai?.o[k];
        return `<li><i>${L.CAN_HAN[k]}</i>${ms.map(m=>`<button data-sel="${m.id}" title="${esc(m.loi)}"><canvas data-thumb="${m.id}" width="28" height="35"></canvas></button>`).join('')}${o?`<span class="o${it.mai.lua.some(f=>f.k===k)?' nut':''}" title="Ô mai ${hm(o.from)}–${hm(o.to)}"></span>`:''}</li>`;}).join('')}</ol>
      ${mep.length>=2?`<div class="lb-mep"><h4>Hai mép cạnh nhau</h4>${mep.map(m=>`<blockquote><b>${esc(m.loi)}</b>${m.lam.filter(l=>l.cho==='mep').map(l=>`<p>${esc(l.text)}</p>`).join('')}</blockquote>`).join('')}</div>`:
        mep.length?`<p class="lc-mute sm">Một mép có mực lam.</p>`:''}
      ${it.mai?`<p class="lc-mute sm">Mai ${tt.ten}: ${esc(it.mai.loi??'(trơn)')}${it.mai.doc?' · đã đọc '+(it.mai.doc.qua==='qua'?'Quả':'Khác'):''}</p>`:''}</section>`;
  }
  function maiBlock(start){
    const mai=M.maiOf(S,start),tt=L.tuanOf(start);
    if(!mai)return `<form class="lb-khac" data-form="mai-khac" data-start="${start}"><textarea data-f="mai:${start}" rows="2" maxlength="${M.MAX_LOI}" placeholder="Tuần ${tt.ten}, ta…">${esc(f['mai:'+start]??'')}</textarea><button class="lc-go">Khắc mai ${tt.ten}</button></form>`;
    const lua=k=>mai.lua.filter(x=>x.k===k);
    return `<div class="lb-mai-in">${maiSvg(tt.ten,mai.o,Object.fromEntries(mai.lua.map(x=>[x.k,1])))}<p><b>${esc(mai.loi??'(chưa khắc mệnh tuần)')}</b>${mai.doc?` · đọc ${mai.doc.qua==='qua'?'Quả':'Khác'}`:''}</p></div>
      ${!mai.doc?`<form class="lb-row" data-form="mai-khac" data-start="${start}"><input data-f="mai:${start}" value="${esc(f['mai:'+start]??mai.loi??'')}" maxlength="${M.MAX_LOI}"><button class="lc-ghost">Sửa</button></form>`:''}
      ${['chuong','khi'].map(k=>`<form class="lb-row" data-form="mai-sau" data-start="${start}" data-field="${k}"><textarea data-f="mai-sau:${start}:${k}" rows="1" maxlength="${M.MAX_DONG}" placeholder="${esc(k==='chuong'?CHU_MO.m5:CHU_MO.m3)}">${esc(f['mai-sau:'+start+':'+k]??mai.sau[k]??'')}</textarea><button class="lc-ghost">Khắc</button></form>`).join('')}
      ${mai.sau.chuong?`<div class="lc-chips">${[['qua','Chướng: đến, đã qua'],['lang','Chướng: lặng']].map(([v,t])=>`<button class="lc-pill" data-a="mai-chuong" data-v="${v}" data-start="${start}" aria-pressed="${mai.chuongQua?.cach===v}">${t}</button>`).join('')}</div>`:''}
      <ol class="lb-o">${tt.days.map((x,k)=>{const o=mai.o[k],l=lua(k);return `<li class="${x===today()?'on':''}"><i>${L.CAN_HAN[k]}</i><span>${L.dayLabel(x)}</span>
        ${o?`<b>${hm(o.from)}–${hm(o.to)}</b>${l.length?`<em>${l.reduce((a,y)=>a+y.phut,0)} phút</em>`:''}${o.dung?'<em class="dung">用</em>':''}
          ${!mai.doc?`<button class="lc-link" data-a="mai-xoa" data-start="${start}" data-v="${k}" aria-label="Bỏ hốc ô ${L.CAN[k]}">×</button>`:''}
          ${l.length&&!o.dung?`<button class="lc-link" data-a="mai-dung" data-start="${start}" data-v="${k}">用</button>`:''}
          ${!mai.doc&&x<=today()?`<button class="lc-link" data-a="mai-nung" data-start="${start}" data-v="${k}">Ghi lửa</button>`:''}`:
          !mai.doc?`<button class="lc-link" data-a="mai-khoan" data-start="${start}" data-v="${k}">Khoan</button>`:''}</li>`;}).join('')}</ol>
      ${!mai.doc?`<p class="lc-mute sm">Giờ hốc cho ô mới: <input type="time" data-f="mai-tu" value="${f['mai-tu']??'17:10'}" step="300" aria-label="Từ"> – <input type="time" data-f="mai-den" value="${f['mai-den']??'17:40'}" step="300" aria-label="Đến"> · lửa ghi tay: <input type="number" data-f="mai-phut" value="${f['mai-phut']??''}" min="1" max="${M.MAX_PHUT}" placeholder="phút" aria-label="Số phút"></p>
        <form class="lb-row" data-form="mai-doc" data-start="${start}"><div class="lc-chips">${['qua','khac'].map(v=>`<button type="button" class="lc-pill" data-fset="mai-doc:${start}" data-v="${v}" aria-pressed="${f['mai-doc:'+start]===v}">${v==='qua'?'Quả':'Khác'}</button>`).join('')}</div>
          <input data-f="mai-doc-loi:${start}" value="${esc(f['mai-doc-loi:'+start]??'')}" placeholder="Mực lam, nếu muốn" maxlength="${M.MAX_DONG}"><button class="lc-ghost" ${f['mai-doc:'+start]?'':'disabled'}>Đọc mai</button></form>`:''}`;
  }

  // --- Tab Kinh ---
  function sheetKinh(){
    const hien=KINH.filter(k=>S.kinh[k.id]);
    if(!hien.length)return `<h3>Cốt Kinh</h3><p class="lc-mute">Bó thẻ xương xâu dây gai. Thẻ hiện khi ngươi vừa trải qua điều thẻ nói; dây lỏng ra, không có thông báo.</p>
      <ul class="lb-bo">${KINH.filter(k=>!k.an_).map(k=>`<li class="an"><i>${k.so}</i></li>`).join('')}</ul>`;
    kinhSel=kinhSel&&S.kinh[kinhSel]?kinhSel:(hien.find(k=>!S.kinh[k.id].doc)??hien[0]).id;
    const k=kinhOf(kinhSel),st=S.kinh[k.id];
    const seal=(an,hollow)=>`<i class="an${hollow?' rong':''}" style="--c:${AN[an].mau}" title="${AN[an].ten}${hollow?' · chưa đối chiếu nguyên văn':''}">${AN[an].han}</i>`;
    const item=x=>`<li>${seal(x.an,x.an==='su'&&x.doiChieu===false)}<p>${esc(x.text)}${x.nguon?`<small>${esc(x.nguon)}${x.doiChieu===false?' · chưa đối chiếu nguyên văn':''}</small>`:''}</p></li>`;
    const faces={
      than:`<ul class="lb-kv">${k.than.map(item).join('')}</ul>`,
      van:`<ul class="lb-kv">${item(k.van)}<li>${seal('giai')}<p>${esc(k.giai)}</p></li></ul>
        <form class="lb-thu" data-form="kinh-thu"><label><span>Thử</span><textarea data-f="kinh-thu:${k.id}" rows="2" maxlength="${M.MAX_DONG}">${esc(f['kinh-thu:'+k.id]??st.thu?.text??k.thu)}</textarea></label>
          <button class="lc-ghost">${st.thu?'Thử lại':'Thử'}</button>${st.thu?`<small class="lc-mute">Đã thử lúc ${L.clockOf(st.thu.at)} ${L.dayLabel(st.thu.at)}.</small>`:''}</form>
        <p class="lc-mute sm">Phép thử thành dòng “Khi…, ta…” ở mặt sau của lời kế tiếp ngươi khắc.</p>`,
      nghiem:`<ul class="lb-kv">${st.nghiem?`<li>${seal('nghiem')}<p>${esc(st.nghiem.text)}<small>ngươi ghi lúc ${L.clockOf(st.nghiem.at)} ${L.dayLabel(st.nghiem.at)}</small></p></li>`:''}</ul>
        <form class="lb-thu" data-form="kinh-nghiem"><label><span>Nghiệm của ngươi</span><textarea data-f="kinh-nghiem:${k.id}" rows="2" maxlength="${M.MAX_DONG}" placeholder="Điều ngươi đã thấy khi thử">${esc(f['kinh-nghiem:'+k.id]??st.nghiem?.text??'')}</textarea></label><button class="lc-ghost">Ghi Nghiệm</button></form>`,
    };
    return `<ul class="lb-bo" role="tablist" aria-label="Thẻ Cốt Kinh">${KINH.filter(x=>!x.an_||S.kinh[x.id]).map(x=>S.kinh[x.id]?
        `<li><button data-kinh="${x.id}" aria-pressed="${x.id===k.id}" class="${S.kinh[x.id].doc?'':'moi'}"><i>${x.han}</i><small>${x.so}</small></button></li>`:`<li class="an"><i>${x.so}</i></li>`).join('')}</ul>
      <article class="lb-the"><header><i>${k.han}</i><div><b>${k.so} · ${k.ten}</b><small>Hiện khi: ${esc(k.khi)}</small></div></header>
        <nav class="lc-chips" role="tablist">${[['than','Thần'],['van','Văn'],['nghiem','Nghiệm']].map(([v,t])=>`<button class="lc-pill" data-kmat="${v}" aria-pressed="${kinhMat===v}">${t}</button>`).join('')}</nav>
        ${faces[kinhMat]}</article>`;
  }

  // --- Tab Chí ---
  function sheetChi(){
    const c=S.chi;
    if(!c)return `<div class="lb-chi-in">${chiSvg(null)}<div><h3>Bả cốt chí <small>đứng sau đài từ ngày đầu</small></h3><p class="lc-mute">Một mảnh xương cao, còn trơn. Không ai bảo ngươi khắc. Khi có một điều lớn hơn một tuần, khắc ở đây.</p></div></div>
      <form class="lb-khac" data-form="chi"><textarea data-f="chi" rows="2" maxlength="${M.MAX_LOI}" placeholder="Ngày này năm sau, ta…">${esc(f.chi??'')}</textarea><button class="lc-go">Khắc chí</button></form>`;
    const noi=new Set(c.noi.map(x=>x.ref));
    const cands=[...S.mai.map(m=>({ref:m.id,ten:'Mai '+L.tuanOf(m.start).ten+': '+(m.loi??'')})),
      ...S.mai.flatMap(m=>Object.entries(m.o).filter(([,o])=>o.dung).map(([k,o])=>({ref:m.id+'#'+k,ten:'Ô '+L.CAN[k]+' · 用 '+(o.dung.text??'')}))),
      ...S.manh.filter(m=>m.kind==='manh'&&(m.dung||m.doc)).slice(-12).map(m=>({ref:m.id,ten:(m.dung?'用 ':'')+m.loi}))];
    return `<div class="lb-chi-in">${chiSvg(c)}<div><h3>Bả cốt chí</h3><p class="lb-chi">“${esc(c.loi)}”</p><p class="lc-mute sm">khắc lúc ${L.clockOf(c.at)} ${L.dayLabel(c.at)}</p></div></div>
      <form class="lb-row" data-form="chi-code"><input data-f="chi-code" value="${esc(f['chi-code']??c.coDe??'')}" maxlength="${M.MAX_DONG}" placeholder="Cốt để…"><button class="lc-ghost">Ghi</button></form>
      <section><h3>Nối <small>chỉ đỏ từ bả cốt về việc đã làm</small></h3><ul class="lb-noi">${cands.map(x=>`<li><button class="lc-pill" data-a="noi" data-v="${esc(x.ref)}" aria-pressed="${noi.has(x.ref)}" ${noi.has(x.ref)?'disabled':''}>${esc(x.ten)}</button></li>`).join('')||'<li class="lc-mute">Chưa có gì để nối.</li>'}</ul></section>
      <form class="lb-row" data-form="chi"><input data-f="chi" value="${esc(f.chi??c.loi)}" maxlength="${M.MAX_LOI}"><button class="lc-ghost">Khắc lại chí</button></form>`;
  }

  // Ảnh nhỏ của mảnh trong danh sách (dựng theo dữ liệu, không theo giờ).
  function paintThumbs(){
    for(const c of document.querySelectorAll('canvas[data-thumb]')){
      const m=M.byId(S,c.dataset.thumb);if(!m)continue;
      try{const t=ve.thumb(S,m,{now:nowW(),w:c.width*2});const x=c.getContext('2d');x.clearRect(0,0,c.width,c.height);x.drawImage(t,0,0,c.width,c.height);}catch{}
    }
  }

  // --- Lớp phủ: vết trên Thiên Bàn và mảnh chiêm ở chỗ xương của cảnh ---
  const ox=ui.over.getContext('2d');
  function arc(Lx,h0,h1,r,style,width,dash,glow){
    const a0=dialAngle(h0),span=Math.min(TAU,Math.max(0,h1-h0)/24*TAU);
    ox.save();ox.strokeStyle=style;ox.lineWidth=width;ox.lineCap='round';if(dash)ox.setLineDash(dash);if(glow){ox.shadowColor=glow;ox.shadowBlur=width*1.6;}
    ox.beginPath();ox.arc(Lx.cx,Lx.cy,r,a0,a0+Math.max(span,0.004));ox.stroke();ox.restore();
  }
  const ptAt=(Lx,h,r)=>{const a=dialAngle(h);return [Lx.cx+Math.cos(a)*r,Lx.cy+Math.sin(a)*r];};
  function drawOver(t,hour,heat){
    const Lx=scene.layout;if(!Lx)return;
    const dpr=Math.min(2,devicePixelRatio||1),w=ui.over.clientWidth,h=ui.over.clientHeight;
    if(ui.over.width!==Math.round(w*dpr)||ui.over.height!==Math.round(h*dpr)){ui.over.width=Math.round(w*dpr);ui.over.height=Math.round(h*dpr);}
    ox.setTransform(dpr,0,0,dpr,0,0);ox.clearRect(0,0,w,h);
    const R=Lx.R,ORB=R*1.035,m=M.byId(S,sel),now=nowW(),d=L.dayOf(now);
    // Đông chí: một nét dương ở giờ Tý.
    const tiet=L.tietOf(d,cua==='rieng'?L.tzOf():7);
    if(tiet?.ten==='Đông chí'){
      const [x0,y0]=ptAt(Lx,0,R*0.86),[x1,y1]=ptAt(Lx,0,R*1.2);
      ox.save();ox.strokeStyle='rgba(255,236,190,.9)';ox.shadowColor='#ffe6a8';ox.shadowBlur=12;ox.lineWidth=3;ox.beginPath();ox.moveTo(x0,y0);ox.lineTo(x1,y1);ox.stroke();ox.restore();
    }
    // Ô mai tuần hôm nay: rãnh ngọc mờ.
    const n=M.ngayOf(S,d);
    if(n.o){arc(Lx,n.o.o.from,n.o.o.to,ORB,'rgba(12,30,24,.8)',R*0.05);arc(Lx,n.o.o.from,n.o.o.to,ORB,'rgba(124,240,196,.75)',R*0.012,null,'#7cf0c4');
      for(const x of n.o.lua){const h0=L.hourOf(x.from);arc(Lx,h0,h0+x.phut/60,ORB,'rgba(255,170,70,.95)',R*0.022,null,'#ff9a3a');}}
    if(m&&m.kind==='manh'){
      if(m.hoc){
        const sameDay=m.hoc.ngay===d;
        arc(Lx,m.hoc.from,m.hoc.to,ORB,'rgba(18,10,4,.85)',R*0.055);
        arc(Lx,m.hoc.from,m.hoc.to,ORB,sameDay?'rgba(255,226,170,.9)':'rgba(255,226,170,.5)',R*0.012,sameDay?null:[4,5],sameDay?'#ffd27a':null);
        // sợi chỉ từ hốc về xương
        const [hx,hy]=ptAt(Lx,(m.hoc.from+m.hoc.to)/2,ORB*0.96);
        ox.save();ox.strokeStyle='rgba(255,226,170,.28)';ox.lineWidth=1;ox.setLineDash([2,4]);ox.beginPath();ox.moveTo(hx,hy);ox.quadraticCurveTo(Lx.cx,Lx.cy,Lx.bone.x+(hx<Lx.cx?-1:1)*Lx.S*0.12,Lx.bone.y+Lx.S*0.1);ox.stroke();ox.restore();
        if(!sameDay){ox.save();ox.font=`12px ${FONT}`;ox.fillStyle='rgba(255,236,200,.75)';ox.textAlign='center';const [lx,ly]=ptAt(Lx,(m.hoc.from+m.hoc.to)/2,R*1.16);ox.fillText(L.dayLabel(m.hoc.ngay),lx,ly);ox.restore();}
      }
      for(const x of m.lua){
        const h0=L.hourOf(x.from),h1=h0+x.phut/60;
        const live=fire&&fire.ref===m.id&&x===m.lua.at(-1)?Math.min(1,(performance.now()-fire.t0)/1600):1;
        arc(Lx,h0,h0+(h1-h0)*live,ORB,x.cach==='gio'?'rgba(255,170,70,.95)':'rgba(255,200,120,.75)',R*(x.cach==='gio'?0.024:0.03),x.cach==='gio'?null:[2,7],'#ff9a3a');
      }
      const dt=M.theDots(m);
      if(dt){
        for(const [hh,col] of [[dt.dich,'#b8321f'],[dt.tro,'#9a948d']])if(hh!=null){const [x,y]=ptAt(Lx,hh,R*1.12);ox.fillStyle=col;ox.beginPath();ox.arc(x,y,R*0.022,0,TAU);ox.fill();ox.strokeStyle='rgba(255,240,220,.7)';ox.lineWidth=1;ox.stroke();}
      }
    }
    if(S.dang&&cua==='rieng'){
      const r=M.refOf(S,S.dang.ref);
      if(r){const h0=L.hourOf(S.dang.from),mins=Math.max(0,(Date.now()-(rieng.dangMs??localMs(S.dang.from)))/60000);arc(Lx,h0,h0+mins/60+0.01,ORB,'rgba(255,150,50,.95)',R*0.026,null,'#ff9a3a');}
    }
    if(drag){
      arc(Lx,Math.min(drag.a,drag.b),Math.max(drag.a,drag.b)+(drag.a===drag.b?0.5:0),ORB,'rgba(124,240,196,.85)',R*0.03);
      const [x,y]=ptAt(Lx,drag.b,R*1.3);ox.save();ox.font=`600 14px ${FONT}`;ox.fillStyle='#d6fff0';ox.textAlign='center';ox.shadowColor='#000';ox.shadowBlur=6;
      ox.fillText(hm(Math.min(drag.a,drag.b))+'–'+hm(Math.max(drag.a,drag.b)+(drag.a===drag.b?0.5:0)),x,y);ox.restore();
    }
    // Mảnh chiêm, cùng khung và cùng nhịp lắc với xương của cảnh.
    if(m){
      const r=ve.ve(S,m,{face,hour,now,flash,heat,t});
      const bob=reduced?0:Math.sin(t*1.1)*Lx.S*0.006;
      const dw=Lx.S/UNIT*MAP_W,dh=Lx.S/UNIT*MAP_H;
      boneRect={x:Lx.bone.x-dw/2,y:Lx.bone.y-dh/2+bob,w:dw,h:dh};
      ox.drawImage(r.canvas,boneRect.x,boneRect.y,dw,dh);
    }else boneRect=null;
    // Bốc Tuần: mười ngày nằm quanh đài.
    if(bocView&&tab==='tuan'){
      const it=M.tuanItems(S,bocView),tt=L.tuanOf(bocView);
      tt.days.forEach((x,k)=>{
        const a=Math.PI*(0.08+k/9*0.84),px=Lx.cx-Math.cos(a)*R*1.5,py=Lx.cy+R*0.62+Math.sin(a)*R*0.38;
        ox.save();ox.font=`600 ${Math.round(R*0.09)}px "Noto Serif TC",serif`;ox.fillStyle='rgba(255,236,200,.85)';ox.textAlign='center';ox.shadowColor='#000';ox.shadowBlur=6;ox.fillText(L.CAN_HAN[k],px,py+R*0.2);ox.restore();
        it.manh.filter(o=>o.ngay===x).slice(0,3).forEach((o,j)=>{
          const th=ve.thumb(S,o,{now,w:64}),tw=R*0.16,thh=tw*MAP_H/MAP_W;
          ox.drawImage(th,px-tw/2+(j-0.5*(Math.min(3,it.manh.filter(q=>q.ngay===x).length)-1))*tw*0.55,py-thh*0.7,tw,thh);
        });
      });
    }
  }
  let boneRect=null;

  // --- Sự kiện ---
  ui.cua.addEventListener('click',e=>{const b=e.target.closest('[data-cua]');if(b)openCua(b.dataset.cua);});
  document.addEventListener('input',e=>{
    const el=e.target;
    if(el.dataset.f!==undefined)f[el.dataset.f]=el.value;
    if(el.dataset.d!==undefined&&ha.draft){ha.draft[el.dataset.d]=el.type==='number'?Number(el.value):el.value;}
  });
  document.addEventListener('change',e=>{if(e.target.dataset.f!==undefined)f[e.target.dataset.f]=e.target.value;});
  document.addEventListener('submit',e=>{
    const form=e.target.closest('form[data-form]');if(!form)return;
    e.preventDefault();submit(form);
  });
  function submit(form){
    const k=form.dataset.form,m=M.byId(S,sel),start=form.dataset.start;
    const done=(...keys)=>{for(const x of keys)delete f[x];};
    if(k==='khac'){
      const r=perform({type:'khac',loi:f.khac??'',kind:f.kind==='nghi'?'nghi':undefined});
      if(r)done('khac');
    }else if(k==='loiMo'){if(perform({type:'loiMo',text:f.loiMo??''}))done('loiMo');}
    else if(k==='sau'&&m){const field=form.dataset.field,key='sau:'+m.id+':'+field;if(perform({type:'sau',id:m.id,field,text:f[key]??m.sau[field]??''}))done(key);}
    else if(k==='khoan'&&m){
      const from=toHour(f['khoan-tu:'+m.id]),to=toHour(f['khoan-den:'+m.id]);
      if(from==null||to==null){say('Nhập giờ bắt đầu và giờ kết thúc.');return;}
      perform({type:'khoan',id:m.id,ngay:f['khoan-ngay:'+m.id]??today(),from,to});
    }else if(k==='nung-tay'&&m){
      const from=toHour(f['tay-tu:'+m.id]),phut=Number(f['tay-phut:'+m.id]);
      if(from==null||!(phut>=1)){say('Nhập giờ bắt đầu và số phút.');return;}
      let at=L.wallAt(today(),from);if(L.ms(at)>L.ms(nowW()))at=L.wallAt(L.shiftDay(today(),-1),from);
      if(perform({type:'nung',ref:m.id,from:at,phut:Math.round(phut),cach:'tay'}))done('tay-tu:'+m.id,'tay-phut:'+m.id);
    }else if(k==='doc'&&m){
      const dk='doc:'+m.id,qua=f[dk+':qua'];if(!qua)return;
      if(perform({type:'doc',id:m.id,qua,hoc:f[dk+':hoc']||undefined,loi:f[dk+':loi']??''}))done(dk+':qua',dk+':hoc',dk+':loi');
    }else if(k==='dung'&&m){if(perform({type:'dung',ref:m.id,text:f['dung:'+m.id]??''}))done('dung:'+m.id);}
    else if(k==='lam'&&m){if(perform({type:'lam',id:m.id,cho:f['lam-cho:'+m.id]??'mep',text:f['lam:'+m.id]??''}))done('lam:'+m.id);}
    else if(k==='mai-khac'){if(perform({type:'maiKhac',start,loi:f['mai:'+start]??''}))done('mai:'+start);}
    else if(k==='mai-sau'){const field=form.dataset.field,key='mai-sau:'+start+':'+field;if(perform({type:'maiSau',start,field,text:f[key]??''}))done(key);}
    else if(k==='mai-doc'){const q=f['mai-doc:'+start];if(q&&perform({type:'maiDoc',start,qua:q,loi:f['mai-doc-loi:'+start]??''}))done('mai-doc:'+start,'mai-doc-loi:'+start);}
    else if(k==='kinh-thu'){const id=kinhSel;perform({type:'kinhThu',id,text:f['kinh-thu:'+id]??S.kinh[id]?.thu?.text??kinhOf(id).thu});}
    else if(k==='kinh-nghiem'){const id=kinhSel;perform({type:'kinhNghiem',id,text:f['kinh-nghiem:'+id]??''});}
    else if(k==='chi'){if(perform({type:'chi',loi:f.chi??''}))done('chi');}
    else if(k==='chi-code'){perform({type:'chiCoDe',text:f['chi-code']??''});}
  }
  document.addEventListener('click',async e=>{
    const el=e.target.closest('button,[data-ngay]');
    if(!el||el.closest('.lb-cua'))return;
    const dset=el.dataset;
    if(dset.cua){if(ui.dialog.open)ui.dialog.close();openCua(dset.cua);return;}
    if(dset.tab){tab=dset.tab;render();return;}
    if(dset.face!==undefined){faceTarget=Number(dset.face);if(cua==='ha'&&faceTarget===0&&NH[ha.idx]?.cu==='lat')advance();else render();return;}
    if(dset.ngay&&el.closest('.lb-strip')){const i=NH.findIndex(b=>L.dayOf(b.at)===dset.ngay);if(i>=0)jump(i);return;}
    if(dset.ngayMoc){viewDay=dset.ngayMoc;const hom=S.manh.filter(m=>m.ngay===viewDay);sel=hom.at(-1)?.id??sel;tab='moc';scene.kickChime(Number(dset.chime));render();return;}
    if(dset.sel){sel=dset.sel;tab='manh';faceTarget=1;dauOpen=null;render();return;}
    if(dset.kinh){kinhSel=dset.kinh;kinhMoi.delete(dset.kinh);if(!S.kinh[dset.kinh].doc)perform({type:'kinhDoc',id:dset.kinh});else render();return;}
    if(dset.kmat){kinhMat=dset.kmat;render();return;}
    if(dset.fset){f[dset.fset]=f[dset.fset]===dset.v&&dset.fset!=='kind'?null:dset.v;render();return;}
    if(dset.dset&&ha.draft){ha.draft[dset.dset]=dset.v===''?undefined:dset.v;if(ha.draft[dset.dset]===undefined)delete ha.draft[dset.dset];render();return;}
    if(dset.a)return doA(dset.a,el);
    if(dset.act)return doAct(dset.act,el);
  });
  function doA(a,el){
    const m=M.byId(S,sel),v=el.dataset.v,start=el.dataset.start;
    switch(a){
      case 'chuong':return m&&perform({type:'chuong',id:m.id,cach:v});
      case 'khoan-xoa':return m&&perform({type:'khoan',id:m.id,xoa:true});
      case 'bat-lua':if(m&&perform({type:'batLua',ref:m.id})){rieng.dangMs=Date.now();scene.burst('ignite');}return;
      case 'bat-lua-o':if(perform({type:'batLua',ref:v})){rieng.dangMs=Date.now();scene.burst('ignite');}return;
      case 'tat-lua':{const r=perform({type:'tatLua'});if(r&&!r.events.length)say('Lửa chưa đủ một phút, không ghi.');rieng.dangMs=null;return;}
      case 'huy-lua':perform({type:'tatLua',huy:true});rieng.dangMs=null;return;
      case 'doc-lai':return m&&perform({type:'docLai',id:m.id,hoc:v||null});
      case 'khac-lai':return m&&perform({type:'khac',lai:m.id,loi:''});
      case 'giu':{const ids=M.leOf(S,m.id).map(x=>x.id);leOpen=null;return perform({type:'giu',id:m.id,ids});}
      case 'hat':return perform({type:'hat',id:m.id,other:v});
      case 'xoa':return confirmDo('Xóa mảnh “'+m.loi+'”?','Mảnh, lửa, lời đọc và mực lam của nó bị xóa khỏi kho. Không hoàn tác.','Xóa mảnh',()=>{perform({type:'xoa',id:m.id});sel=pickSel();render();});
      case 'bo-loi-mo':f.boLoiMo=true;render();return;
      case 'boc':return perform({type:'boc',start:v});
      case 'xem-boc':bocView=bocView===v?null:v;render();return;
      case 'mai-sel':maiSel=v;render();return;
      case 'mai-chuong':return perform({type:'maiChuong',start,cach:v});
      case 'mai-xoa':return perform({type:'maiKhoan',start,k:Number(v),from:null});
      case 'mai-khoan':{const from=toHour(f['mai-tu']??'17:10'),to=toHour(f['mai-den']??'17:40');if(from==null||to==null){say('Nhập giờ hốc.');return;}return perform({type:'maiKhoan',start,k:Number(v),from,to});}
      case 'mai-dung':return perform({type:'dung',ref:'mai-'+start+'#'+v,text:''});
      case 'mai-nung':{
        const mai=M.maiOf(S,start),o=mai?.o[v],phut=Number(f['mai-phut']);
        if(!o){return;}if(!(phut>=1)){say('Nhập số phút lửa ở ô “phút” phía trên.');return;}
        let at=L.wallAt(L.shiftDay(start,Number(v)),o.from);if(L.ms(at)>L.ms(nowW()))at=L.addMinutes(nowW(),-Math.round(phut));
        return perform({type:'nung',ref:'mai-'+start+'#'+v,from:at,phut:Math.round(phut),cach:'tay'});
      }
      case 'noi':return perform({type:'noi',ref:v});
    }
  }
  async function doAct(act,el){
    if(act==='tiep'){if(NH[ha.idx]?.kind==='lam'&&NH[ha.idx].act)return;advance();return;}
    if(act==='bo-tu'){const b=NH[ha.idx];ha.chon[b.id]={bo:true};advance();return;}
    if(act==='lam'){
      const b=NH[ha.idx];if(!b?.act)return advance();
      let a=ha.draft??b.act;
      if(a.type==='doc'&&!a.qua)return say('Chọn Quả hoặc Khác.');
      const r=H.step(S,a,haAt());
      if(r.err){ha.err=r.err;render();return;}
      doBeat(a);return;
    }
    if(act==='bo-qua'){skipBeat();return;}
    if(act==='nhu-ha'){ha.draft=structuredClone(NH[ha.idx].act);render();return;}
    if(act==='lai-tu-dau'){return confirmDo('Làm lại Cửa Hạ từ đầu?','Mọi lựa chọn và lời ngươi sửa trong Cửa Hạ sẽ mất (chúng chỉ ở trong bộ nhớ).','Làm lại',()=>{ha.chon={};jump(0);});}
    if(act==='quy-che'){
      const mode=S.chon.quy==='im'?'day':'im';
      perform({type:'quyChe',mode},{quiet:true});
      say(mode==='im'?'Quy Lão im lặng. Ông vẫn sống theo giờ; chạm vẫn đáp được truyện.':'Quy Lão nói lại, tối đa một câu mỗi ngày.');return;
    }
    if(act==='quy')return chamQuy();
    if(act==='xuat')return xuat();
    if(act==='nap')return nap();
    if(act==='ve-dat')return confirmDo('Trả xương về đất?','Xóa trọn khóa '+KHO_KEY+': mọi mảnh, mai tuần, bả cốt, Cốt Kinh và lời Quy Lão của Cửa riêng. Nên xuất trước. Không hoàn tác.','Trả về đất',()=>{
      rieng.kho.clear();rieng.hong=null;rieng.tam=false;S=M.fresh();sel=null;f.boLoiMo=false;if(ui.dialog.open)ui.dialog.close();say('Xương đã về đất. Khóa '+KHO_KEY+' trống.');render();});
    if(act==='tai-goc'){download('lab01-ban-goc.txt',localStorage.getItem(KHO_KEY)??'');return;}
    if(act==='ke')return keChuyen();
    if(act==='dong-dlg'){ui.dialog.close();return;}
  }
  function confirmDo(title,text,label,fn){
    ui.dialog.innerHTML=`<h3>${esc(title)}</h3><p>${esc(text)}</p><div class="lc-actions"><button class="lc-ghost danger" data-ok>${esc(label)}</button><button class="lc-ghost" data-act="dong-dlg">Thôi</button></div>`;
    ui.dialog.querySelector('[data-ok]').onclick=()=>{ui.dialog.close();fn();};
    if(!ui.dialog.open)ui.dialog.showModal();
  }
  function download(name,text){
    const url=URL.createObjectURL(new Blob([text],{type:'application/json'}));
    const a=Object.assign(document.createElement('a'),{href:url,download:name});document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);
  }
  function xuat(){if(rieng.hong){download('lab01-ban-goc.txt',rieng.hong);say('Dữ liệu chưa đọc được: đã tải bản gốc nguyên văn.');return;}download('lab01-'+L.nowWall().slice(0,10)+'.json',exportText(S,{at:L.nowWall()}));say('Đã xuất toàn bộ dữ liệu Cửa riêng.');}
  function nap(){
    const inp=Object.assign(document.createElement('input'),{type:'file',accept:'.json,application/json'});
    inp.onchange=async()=>{
      const text=await inp.files[0]?.text();const st=text?importText(text):null;
      if(!st){say('Tệp không phải bản xuất Lab01 đọc được.');return;}
      confirmDo('Nạp bản xuất?','Dữ liệu Cửa riêng hiện tại ('+S.manh.length+' mảnh) bị thay bằng bản xuất ('+st.manh.length+' mảnh).','Nạp',()=>{S=st;rieng.hong=null;rieng.kho.write(S);sel=pickSel();say('Đã nạp.');render();});
    };
    inp.click();
  }
  // Quy Lão: chạm thì đáp bằng dữ liệu (nếu có câu chưa nói), và khi đã qua hai Bốc Tuần thì có thể kể chuyện.
  function chamQuy(){
    const hour=skyHour(performance.now());
    if(Q.ngu(hour)){say('Quy Lão ngủ dưới nước giờ Tý, Sửu, Dần. Không có nút đánh thức.');return;}
    const r=perform({type:'cham'});
    if(!r?.loi&&!(spoken&&spoken.until>performance.now()))ui.loi.hidden=true;
    if(M.bocCount(S)>=2){
      ui.loi.hidden=false;
      ui.loi.innerHTML=(r?.loi?`<p>${esc(r.loi.text)}</p>`:'')+`<button class="lc-link" data-act="ke">Kể chuyện</button>`;
      spoken={until:performance.now()+12000};
    }
  }
  function keChuyen(){
    ke=true;renderProps();
    let i=0;
    const show=()=>{ui.dialog.innerHTML=`<h3>${esc(TRUYEN.ten)}</h3>${TRUYEN.dong.slice(0,i+1).map(x=>`<p class="lb-truyen">${esc(x)}</p>`).join('')}
      <div class="lc-actions">${i<TRUYEN.dong.length-1?'<button class="lc-ghost" data-next>Tiếp</button>':''}<button class="lc-ghost" data-act="dong-dlg">Thôi</button></div>`;
      ui.dialog.querySelector('[data-next]')?.addEventListener('click',()=>{i++;show();});};
    show();ui.dialog.showModal();
    ui.dialog.addEventListener('close',()=>{ke=false;renderProps();},{once:true});
  }

  // Ấn giữ: bẻ Thế, trát son. Một giây, có vòng tiến độ; thả sớm thì thôi.
  document.addEventListener('pointerdown',e=>{
    const b=e.target.closest('[data-hold]');if(!b)return;
    e.preventDefault();
    hold={kind:b.dataset.hold,t0:performance.now(),el:b};b.classList.add('giu');
  });
  const endHold=()=>{if(hold){hold.el.classList.remove('giu');hold.el.style.removeProperty('--k');hold=null;}};
  document.addEventListener('pointerup',endHold);document.addEventListener('pointercancel',endHold);
  function holdTick(){
    if(!hold)return;
    const k=Math.min(1,(performance.now()-hold.t0)/(reduced?400:1100));
    hold.el.style.setProperty('--k',k);
    if(k>=1){
      const kind=hold.kind,m=M.byId(S,sel);endHold();
      if(!m)return;
      if(kind==='be')perform({type:'be',id:m.id});
      if(kind==='thu'){perform({type:'thu',id:m.id,text:f['thu:'+m.id]??''});delete f['thu:'+m.id];}
    }
  }

  // Thiên Bàn: kéo để khoan hốc cho mảnh đang mở. Xương: chạm để đọc dấu tại chỗ; giữ vệt Thế để bẻ.
  function khoanTarget(){
    if(cua==='ha'){const b=NH[ha.idx];if(b?.kind==='lam'&&b.act?.type==='khoan')return {id:b.act.id,ngay:b.act.ngay};}
    const m=M.byId(S,sel);
    if(!m||m.kind!=='manh'||m.doc||m.thu)return null;
    return {id:m.id,ngay:null};
  }
  const hourOfPt=e=>{const r=ui.canvas.getBoundingClientRect(),a=scene.dialHit(e.clientX-r.left,e.clientY-r.top);return a==null?null:hourAt(a);};
  let boneHold=null;
  ui.canvas.addEventListener('pointerdown',e=>{
    const r=ui.canvas.getBoundingClientRect(),px=e.clientX-r.left,py=e.clientY-r.top;
    const inBone=boneRect&&px>=boneRect.x&&px<=boneRect.x+boneRect.w&&py>=boneRect.y&&py<=boneRect.y+boneRect.h;
    const m=M.byId(S,sel),hit=inBone&&m?ve.hitAt((px-boneRect.x)/boneRect.w*MAP_W,(py-boneRect.y)/boneRect.h*MAP_H):null;
    if(hit){
      const all=M.dauOf(S,m,nowW());
      const d=all.find(x=>x.loai===hit.loai&&(hit.i==null||x.i===hit.i))??all.find(x=>x.loai===hit.loai);
      if(!d){ui.dau.hidden=true;return;}
      dauOpen=d;ui.dau.textContent=d.text;ui.dau.hidden=false;
      Object.assign(ui.dau.style,{left:Math.max(8,Math.min(px+12,r.width-290))+'px',top:Math.max(60,py-20)+'px'});
      if(d.loai==='the'&&!m.be)boneHold={t0:performance.now(),id:m.id};
      if(tab==='manh')render();
      return;
    }
    const h=hourOfPt(e);
    if(h!=null&&!inBone){
      const t=khoanTarget();
      if(!t){say('Chọn một mảnh còn mở để khoan hốc.');return;}
      drag={a:h,b:h,t};ui.canvas.setPointerCapture(e.pointerId);ui.dau.hidden=true;return;
    }
    ui.dau.hidden=true;dauOpen=null;
    if(inBone&&cua==='ha'&&NH[ha.idx]?.cu==='lat'){faceTarget=0;advance();}
  });
  ui.canvas.addEventListener('pointermove',e=>{
    if(drag){const h=hourOfPt(e);if(h!=null)drag.b=h;return;}
    ui.canvas.style.cursor=hourOfPt(e)!=null&&khoanTarget()?'crosshair':'';
  });
  const endDrag=()=>{
    boneHold=null;
    if(!drag)return;
    const {a,b,t}=drag;drag=null;
    let from=Math.min(a,b),to=Math.max(a,b);if(to-from<0.25)to=from+0.5;
    if(to>24)to=24;
    let ngay=t.ngay;
    if(!ngay){const d=today();ngay=L.wallAt(d,to)<=nowW()?L.shiftDay(d,1):d;}
    perform({type:'khoan',id:t.id,ngay,from,to});
  };
  ui.canvas.addEventListener('pointerup',endDrag);ui.canvas.addEventListener('pointercancel',()=>{drag=null;boneHold=null;});
  ui.chimes.addEventListener('pointerover',e=>{const b=e.target.closest('[data-chime]');if(b){const i=Number(b.dataset.chime);if(hoverChime!==i){hoverChime=i;scene.kickChime(i);}}});
  ui.chimes.addEventListener('pointerout',e=>{if(!e.relatedTarget?.closest?.('[data-chime]'))hoverChime=null;});
  addEventListener('resize',()=>requestAnimationFrame(placeOverlay));
  // Hai tab cùng mở Cửa riêng: tab kia ghi thì đọc lại.
  addEventListener('storage',e=>{
    if(cua!=='rieng'||e.key!==KHO_KEY&&e.key!==null)return;
    const r=rieng.kho.read();rieng.hong=r.hong??null;S=r.state??M.fresh();render();
  });

  // --- Vòng vẽ ---
  let last=performance.now(),lastKey='',hudKey='';
  function panelBox(){
    const r=ui.scroll.getBoundingClientRect();
    return innerWidth<760?{w:0,h:Math.max(0,innerHeight-r.top)}:{w:Math.max(0,innerWidth-r.left),h:0};
  }
  function loop(now){
    const dt=Math.min(0.05,(now-last)/1000);last=now;
    face+=Math.sign(faceTarget-face)*Math.min(Math.abs(faceTarget-face),reduced?1:dt*2.2);
    flash=Math.max(0,flash-dt*0.9);
    holdTick();
    if(boneHold&&now-boneHold.t0>(reduced?400:1100)){const id=boneHold.id;boneHold=null;ui.dau.hidden=true;perform({type:'be',id});}
    const hour=skyHour(now);
    let heat=0;
    if(fire){const k=(now-fire.t0)/1000;heat=k<1.6?Math.min(1,k/0.8):Math.max(0,1-(k-1.6)/1.2);if(k>3)fire=null;}
    if(cua==='rieng'&&S.dang){const mins=(Date.now()-(rieng.dangMs??localMs(S.dang.from)))/60000;heat=Math.max(heat,Math.min(1,0.3+mins/25));}
    const panel=cua?panelBox():{w:0,h:0};
    scene.frame(now/1000,dt,{panel,hour,habit:null,omen:null,arcs:[],dragging:Boolean(drag),hoverHour:null,cotVan:chimeCv,
      viewIndex:chimeDays.indexOf(viewDay),hoverChime,focusSky:0,canCot:0,honVan:0,tierNames:TIER_NAMES,heat,tier:0,flash,breath:0,immerse:0,
      face,bone:BLANK,heating:-1,drill:{},reveal:{},glyph:{},cotDu:0});
    if(cua)drawOver(now/1000,hour,heat);
    const key=JSON.stringify(panel)+innerWidth+'x'+innerHeight;
    if(key!==lastKey){lastKey=key;placeOverlay();}
    if(spoken&&spoken.until<now){spoken=null;ui.loi.hidden=true;}
    const pose=Q.tuThe(hour,{ke,vua:now-vuaAt<6000?vua:null});
    if(pose!==lastPose){lastPose=pose;ui.quy.querySelector('svg').dataset.tu=pose;ui.quy.setAttribute('aria-label','Quy Lão · '+Q.TU_THE[pose]);}
    // HUD: lửa đang cháy (Cửa riêng) hoặc lửa vừa chạm (Cửa Hạ).
    let hud='';
    if(cua==='rieng'&&S.dang){const s=Math.max(0,Math.floor((Date.now()-(rieng.dangMs??localMs(S.dang.from)))/1000));hud=`<b>${String(Math.floor(s/60)).padStart(2,'0')}:${String(s%60).padStart(2,'0')}</b><span>lửa đang cháy · ${esc(M.refOf(S,S.dang.ref)?.manh?.loi??'ô mai tuần')}</span>`;}
    else if(fire)hud=`<b>${fire.phut} phút</b><span>lửa chạm xương</span>`;
    if(hud!==hudKey){hudKey=hud;ui.hud.className='lc-hud'+(hud?' live':'');ui.hud.innerHTML=hud;}
    if(Math.round(now/1000)%20===0&&cua==='rieng'&&now-renderedAt>20000){renderedAt=now;renderThoi();renderProps();}
    requestAnimationFrame(loop);
  }
  let renderedAt=0,lastPose='';
  requestAnimationFrame(loop);

  const c=params.get('cua');
  if(c==='ha'||c==='rieng')openCua(c);else showCuaPick();
  window.__lab01={get state(){return S;},get cua(){return cua;},get idx(){return ha.idx;},get chon(){return ha.chon;},get sel(){return sel;},get tab(){return tab;},
    get spoken(){return spoken;},perform,advance,jump,openCua,NHIP:NH,scene,version:'lab01'};
}
