// Isolated renderer for the native at-forge incident. No learner scores.
// Outside the lab this module mounts only after a player touches the object
// or takes a look from the forge conversation. A world layer is available
// separately, so staying outside the panel still shows the same facts.
const metal=`<defs>
 <linearGradient id="vc-wood" x2=".75" y2="1"><stop stop-color="#bd8c59"/><stop offset=".32" stop-color="#967046"/><stop offset=".74" stop-color="#64472d"/><stop offset="1" stop-color="#3c2b20"/></linearGradient>
 <linearGradient id="vc-metal" x2=".5" y2=".78"><stop stop-color="#514944"/><stop offset=".34" stop-color="#b6a190"/><stop offset=".57" stop-color="#5a524a"/><stop offset="1" stop-color="#2c2b27"/></linearGradient>
 <linearGradient id="vc-wet" x2="1" y2="1"><stop stop-color="#a9b0a1" stop-opacity=".64"/><stop offset=".47" stop-color="#658780" stop-opacity=".7"/><stop offset="1" stop-color="#314749" stop-opacity=".78"/></linearGradient>
 <linearGradient id="vc-dark" x1=".15" y1="0" x2="1" y2="1"><stop stop-color="#142525" stop-opacity=".49"/><stop offset=".63" stop-color="#151e1b" stop-opacity=".17"/><stop offset="1" stop-color="#211812" stop-opacity=".25"/></linearGradient>
</defs>`;
function vessel(id,borrow=false){
 return `<g id="${id}">
  <ellipse cy="50" rx="47" ry="11" fill="#191c17" opacity=".46"/>
  <image href="/assets/van-dao/thung-go-than-v2.webp" x="-40" y="-15" width="80" height="64" preserveAspectRatio="none" opacity=".98"/>
  <ellipse class="liquid" cx="0" cy="1" rx="32" ry="9" fill="url(#vc-wet)"/>
  <path class="liquid" d="M-23 1q14-4 24-1m13 0q11-1 15 1" fill="none" opacity=".53" stroke="#e9ddbd" stroke-linecap="round"/>
  <path class="loop" d="M-37 4Q-54-38-17-51Q8-62 34-33Q44-17 37 4" fill="none" stroke="url(#vc-metal)" stroke-linecap="round" stroke-width="5.5"/>
  <path class="seam" d="M-7-54l3 4 3-4" fill="none" stroke="#544235" stroke-width="2.8"/>
  <path class="lining" d="M-13-52Q0-58 13-49" fill="none" stroke="#d3af7a" stroke-width="6.3" stroke-linecap="round"/>
  ${borrow?'':'<path class="chalk" d="M-14-48Q-7-53 3-52M-9-51l-2 4" fill="none" stroke="#eee5be" stroke-width="1.84" stroke-linecap="round"/>'}
 </g>`
}
export function vetCanMarkup(){return `<section class="vc" aria-labelledby="vc-title">
 <header><div><small>Lò rèn</small><h2 id="vc-title" tabindex="-1">Bậc lò</h2></div><button type="button" data-vc="close">Rời bậc lò</button></header>
 <div class="vc-world">
 <svg viewBox="0 0 760 422" role="img" aria-label="Bậc lò và chiếc thùng có quai" preserveAspectRatio="xMidYMid meet">${metal}
   <rect width="760" height="422" fill="#26352e"/>
   <image href="/assets/art/khoi-nguyen-small.webp" width="760" height="515" x="0" y="-34" opacity=".67" preserveAspectRatio="xMidYMid slice"/>
   <image href="/assets/forge/scene/forge-building.webp" x="-130" y="-338" width="870" height="777"/>
   <rect width="760" height="422" fill="url(#vc-dark)"/>
   <g id="vc-ledge"><ellipse cx="361" cy="353" rx="109" ry="18" fill="#302a1c" opacity=".13"/></g>
   <g id="vc-boot" transform="translate(690 331)"><path d="M-68 0h89v13h-89Z" fill="#593d28" stroke="#9e6e3b"/><circle r="31" cx="-19" cy="25" fill="#211e19" stroke="#9e7950" stroke-width="3"/>
    <path d="M-19-1v52m-25-26H6m-43-17l36 36m0-36l-36 36" stroke="#a68867" stroke-width="3"/>
    <path id="vc-hook" d="M-57-8v31q5 7 13 0" fill="none" stroke="#aaa18a" stroke-width="4"/>
   </g>
   <g id="vc-dao"><ellipse cx="438" cy="352" rx="24" ry="6" fill="#281e17" opacity=".56"/><image href="/assets/cinematic/smith.webp" width="85" height="186" x="400" y="164" transform="translate(885 0) scale(-1 1)"/></g>
   <ellipse id="vc-work-shadow" cx="411" cy="367" rx="29" ry="6" fill="#281e17" opacity=".58"/><g id="vc-pole" transform="translate(526 355)"><path d="M-68 6Q-2-9 86 3" fill="none" stroke="#442d19" stroke-width="7" stroke-linecap="round"/><path d="M-68 4Q-2-11 86 1" fill="none" stroke="#c49558" stroke-width="3.6" stroke-linecap="round"/></g>
   <g id="vc-stain" fill="#557670"><path d="M341 359q24-8 49 4l-12 6-29 1-16-3Zm52 7 14 2 2 3-12 1zm-71 4 8 1-3 4-9-1Z" opacity=".65"/><path d="M348 361q22-4 30 1" fill="none" stroke="#e3dcc5" stroke-opacity=".57"/></g>
   <g id="vc-rag" transform="translate(276 320)"><path d="M-22-6q14 5 23-1l21 10-14 9-28-4z" fill="#decbbb" stroke="#9d7953"/><path d="M-9 0q14-3 20 4" stroke="#76423b" stroke-width="3" fill="none"/></g>
   <g id="vc-empty-hook" transform="translate(317 335) rotate(-12)"><path d="M-17-2q11 6 25-1q17-5 12 6q-4 7-9-1" fill="none" stroke="#8c7a5f" stroke-width="3"/></g>
   <g id="vc-rim-note" transform="translate(397 334) rotate(-10)"><path d="M-25-9h50V9h-50Z" fill="#d2bba0" opacity=".87"/><path d="M-17 5q18-19 34 0" fill="none" stroke="#8d6752" stroke-width="2"/><ellipse cx="14" cy="5" rx="4" ry="2" fill="#94a99d"/></g>
   ${vessel('vc-bucket')}${vessel('vc-loan',true)}
   <image id="vc-dao-work" href="/assets/van-dao/dao-nhac-quai-v1.webp" x="357" y="180" width="86" height="186" preserveAspectRatio="none"/>
   <g id="vc-attempt-spill"><path d="M385 298q12 8 15 22 M391 305l21 10 M386 309l4 12" stroke="#b9d3bd" stroke-width="2.9" opacity=".88" fill="none" stroke-linecap="round"/></g>
   
 </svg>
 <button type="button" class="vc-hot" data-vc="hold" aria-label="Đỡ một bên quai" title="Đỡ một bên quai"></button>
 </div>
 <p class="vc-status" role="status" aria-live="polite"></p>
 <p class="vc-voice"></p>
 <footer><button type="button" data-vc="watch">Để Đào nhấc</button><button type="button" data-vc="hold">Đỡ một bên quai</button></footer>
 <section class="vc-proof" hidden>
 <button type="button" data-vc="proof" aria-expanded="false">Nhìn tờ cạnh bệ</button>
 <div class="vc-proof-sheet" hidden></div></section>
 </section>`;}

export function forgeWitnessText(s){
 if(!s?.principal)return {status:'Bậc lò trống.',words:''};
 const {principal:p,props:r,need,nativeTime,repair}=s;
 if(s.clockBack)return {status:'Ngày trên máy lùi. Chỉ xem dấu đã thấy.',words:''};
 if(p.stage==='about')return {status:need==='full'?'Đòn gánh ở chân bậc. Nước chạm vành thùng.':'Dây móc đã gài vào xe. Lòng thùng khô, trên quai còn một vệt phấn.',
   words:need==='full'?(s.purpose==='forge-tank'?'Đào đặt tay lên quai. “Bể cạnh lò còn thiếu nước. Chuyến này gánh đầy.”':s.purpose==='new-bed'?'“Luống mới gieo cần nước. Thùng này gánh đầy.”':'“Lâm còn mang nước xuống luống cải.”'):'“Lâm dặn để thùng không. Chốc nữa có xe tới kho.”'};
 if(p.process==='borrow'){
  return {
   status:repair?.fullTestDay?'Chiếc thùng hạ bên bệ. Vòng nước in tới miệng thùng.':
    s.age>s.slot-s.from?'Chiếc thùng cũ nằm cạnh bệ. Thùng đã hẹn mượn không còn ở đình.':
    r.towel?'Trên khăn còn vết hằn. Chiếc thùng cũ nằm cạnh bệ.':
    'Nước sánh trên bậc. Đào đặt thùng lại. Cái bên đình đã dành cho chuyến này.',
   words:''
  };
 }
 return {status:p.process==='hang'?(s.props.emptyHook?'Xe đi rồi. Một đoạn lạt còn trên bậc.':'Chiếc thùng ấy đã móc lên xe. Lòng thùng vẫn khô.'):
  p.part==='mended'?(s.age===s.slot-s.from?'Thùng nước đã sẵn cạnh đòn. Bên bệ còn vệt in của chiếc quai đã sửa.':'Đòn gánh rời bậc lò. Bên bệ còn vệt in từ chiếc quai đã sửa.'):(s.age===s.slot-s.from?'Thùng nước chờ bên đòn gánh.':'Đòn gánh đã ra khỏi sân.'),words:''};
}

// The handle is hinged at the rim. Tilted toward Đào it projects a
// shallower arc, so his actual fist meets it rather than the rim.
function handlePose(root,working,bends=false){
 const q=sel=>root.querySelector('#vc-bucket '+sel);
 q('.loop').setAttribute('d',working?(bends?'M-37 4Q-42-12-17-18Q0-21 19-17Q42-10 37 4':'M-37 4Q-43-16-17-23Q0-27 19-22Q43-14 37 4'):'M-37 4Q-54-38-17-51Q8-62 34-33Q44-17 37 4');
 q('.seam').setAttribute('d',working?(bends?'M-7-20l3 3 3-3':'M-7-26l3 3 3-3'):'M-7-54l3 4 3-4');
 q('.lining').setAttribute('d',working?(bends?'M-13-19Q0-23 13-18':'M-13-24Q0-28 13-22'):'M-13-52Q0-58 13-49');
 q('.chalk')?.setAttribute('d',working?'M-14-21Q-7-25 3-24M-9-24l-2 3':'M-14-48Q-7-53 3-52M-9-51l-2 4');
}
export function renderVetCan(root,scene,{quiet=false,witness=null}={}){
 const q=sel=>root.querySelector(sel), show=(id,on)=>q(id)?.classList.toggle('vc-gone',!on);
 const p=scene?.principal,r=scene?.props;
 const options=Boolean(scene?.option);
 const copy=forgeWitnessText(scene);
 q('#vc-title').textContent=r&&['step','bench','wagon'].includes(r.barrel)?'Chiếc thùng ở bậc':'Dấu ở bậc lò';
 const status=q('.vc-status'),voice=q('.vc-voice');
 status.textContent=copy.status;voice.textContent=copy.words;
 voice.hidden=quiet||!voice.textContent;
 q('footer').hidden=!options;q('.vc-hot').hidden=!options;
 q('.vc-proof').hidden=!r?.fullSlip||scene.clockBack;
 show('#vc-bucket',Boolean(p&&['step','bench','wagon'].includes(r.barrel)));
 show('#vc-loan',false);
 show('#vc-boot',r?.cart);show('#vc-empty-hook',r?.emptyHook);
 show('#vc-attempt-spill',false);
 const reaching=p?.stage==='about';
 handlePose(root,reaching);
 show('#vc-dao',!reaching&&(witness==='hold'||witness==='watch'));
 show('#vc-dao-work',reaching);show('#vc-work-shadow',reaching);
 show('#vc-pole',scene?.need==='full'&&p?.stage==='about');
 show('#vc-stain',r?.waterOnStep);
 show('#vc-rag',r?.towel);
 show('#vc-rim-note',r?.fullSlip);
 show('#vc-bucket .liquid',r?.full);
 show('#vc-bucket .lining',r?.rim==='mended');
 show('#vc-bucket .seam',r?.notch);
 q('#vc-loan').setAttribute('transform','translate(595 305) scale(.72)');
 q('#vc-bucket').setAttribute('transform',r.barrel==='bench'?'translate(266 273) scale(.74)':r.barrel==='wagon'?
    'translate(631 297) scale(.69)':r.barrel==='path'?'translate(676 274) scale(.58)':'translate(365 303) scale(.99)');
 root.classList.toggle('vc-acted',witness==='hold');

}


export function playVetCanAct(root,before,after,{mode='watch',quiet=false}={}){
 // Committed result already came from the native reducer. These frames
 // show it, not decide the lane or add an observation flag.
 const check=()=>root.isConnected;
 if(!check())return Promise.resolve();
 const q=sel=>root.querySelector(sel), reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
 const holds=mode==='hold',catches=after.principal?.process==='borrow',empty=before.need==='empty';
 const animOK=!reduced&&typeof q('#vc-bucket')?.animate==='function';
 renderVetCan(root,before,{quiet});
 q('.vc-hot').hidden=true;q('footer').hidden=true;
 const liquid=q('#vc-attempt-spill'),bucket=q('#vc-bucket'),smith=q('#vc-dao-work');
 // One full-body reaching pose replaces the standing actor, not a third
 // hand pasted over his apron. Fist is aligned with the top of the handle.
 // Small movement is sufficient before the actual after-state appears.
 if(catches){
  handlePose(root,true,true);
  if(!holds)liquid.classList.remove('vc-gone');
 }
 q('.vc-status').textContent=catches?'Quai tì vào tay Đào.':empty?'Chiếc quai chạm dây móc.':'Đào nhấc quai khỏi bậc.';
 if(animOK){
   const duration=940;
   const pos=catches?[0,-4,0]:empty?[0,-5,-3]:[0,-6,-3];
   const lift=k=>'0 '+pos[k]+'px';
   bucket.animate([{translate:lift(0),offset:0},{translate:lift(1),offset:.55,rotate:catches?'-2deg':'0deg'},{translate:lift(2),rotate:'0deg'}],{duration,fill:'both',easing:'ease-in-out'});
   smith.animate([{rotate:'0deg'},{rotate:catches?'-1deg':'1.7deg',offset:.55},{rotate:'0deg'}],{duration,fill:'both'});
   if(catches&&!holds)liquid.animate([{opacity:0},{opacity:0,offset:.30},{opacity:.81,offset:.59},{opacity:.53}],{duration,fill:'both'});
 }

 return new Promise(resolve=>setTimeout(()=>{
   if(check()){
     for(const el of [bucket,smith,liquid])for(const a of el.getAnimations?.()??[])a.cancel();
     renderVetCan(root,after,{quiet,witness:mode});
     if(!animOK&&catches&&after.age===after.slot-after.from){
        // Reduced-motion users may study the before/contact details afterward
        // rather than rely on a split-second transient.
        const status=q('.vc-status');status.textContent='Lúc nhấc, quai đã tì vào tay Đào. '+status.textContent;
     }
   }
   resolve();
 },animOK?980:690));
}

export function renderForgeProof(root,scene){
 const sheet=root.querySelector('.vc-proof-sheet'),toggle=root.querySelector('[data-vc=proof]');
 if(!sheet||!toggle||!scene?.props?.fullSlip||scene.clockBack)return;
 if(!sheet.hidden){sheet.hidden=true;toggle.setAttribute('aria-expanded','false');return;}
 // The field sketch records one rehearsal, not an unlimited load.
 sheet.innerHTML="<svg viewBox=\"0 0 340 138\" role=\"img\" aria-label=\"Bản in chiếc quai sửa và vạch nước tới miệng thùng, cùng một lần thử đầy.\"><defs><linearGradient id=\"vf-sheet\" x2=\".5\" y2=\"1\"><stop stop-color=\"#e5d3a7\"/><stop offset=\"1\" stop-color=\"#b79b6e\"/></linearGradient></defs><path d=\"M3 5L337 2 339 127 9 136Z\" fill=\"url(#vf-sheet)\" stroke=\"#95784d\" stroke-width=\"2\"/><path d=\"M22 38h296M23 112h295\" stroke=\"#9a7c4c\" opacity=\".58\"/><path d=\"M38 92Q38 18 80 17Q123 17 123 92\" stroke=\"#4f493f\" stroke-width=\"7\" fill=\"none\"/><path d=\"M67 19l4 1 6-2 5 1 9 2\" stroke=\"#987246\" stroke-width=\"8\" fill=\"none\" stroke-linecap=\"round\"/><path d=\"M181 72l7 40h81l9-40\" fill=\"#9c784e\" stroke=\"#634f35\" stroke-width=\"3\"/><ellipse cx=\"229\" cy=\"72\" rx=\"48\" ry=\"12\" fill=\"#354b44\" stroke=\"#705334\" stroke-width=\"3\"/><path d=\"M185 71q44-12 88 0\" stroke=\"#638d7f\" stroke-width=\"3\" fill=\"none\"/><path d=\"M288 72h25m-6-4 6 4-6 4\" stroke=\"#6a4833\" stroke-width=\"2\" fill=\"none\"/></svg><div><strong>Quai cũ, đã chèn lại</strong><strong>Một lần nhấc đầy nước</strong></div><p>Cùng một chiếc thùng. Vệt mực mới không ghi tải của những chuyến khác.</p>";
 sheet.hidden=false;toggle.setAttribute('aria-expanded','true');
}
