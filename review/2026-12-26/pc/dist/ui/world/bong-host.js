import {createNativeJob} from './bong-model/native.mjs';
import {createDesk} from './bong-desk.mjs';
const oneBeat=1.45,unattendedAt=22;
const actions={
 joinJoint:'Giữ lụa giúp ông',declineJoint:'Giữ nguyên hai bóng',tryJoint:'Để Lâm thử hạt',
 shareJoint:'Cho Lâm thử hạt khác',preserveShadow:'Giữ lại bóng',
 standAside:'Để ông lo phần còn lại',allowErase:'Trao mép lụa ấy'
};
// Describes only presently visible folds/droplets. Never infer seed truth.
function followUp(v){
 if(v.cloth.some(f=>!f.grain&&f.kind==='F'))return 'fresh';
 if(v.dew===0)return 'none';
 if(v.cloth.some(f=>!f.grain&&f.kind==='D'))return 'dry';
 if(v.cloth.some((f,i)=>i!==v.cursor&&!f.grain&&f.kind==='E'))return 'erase';
 return 'none';
}
const invitations={
 fresh:'Nếp còn sương. Ta thử hạt vỏ tím ở đó nhé?',
 dry:'Nếp bên kia khô, không còn bóng. Còn giọt sương; ta hứng vào đấy nhé?',
 erase:'Bóng bên kia còn nguyên. Giũ đi là mất. Ngươi có muốn giữ lại không?',
 none:'Chỗ lụa này chưa thử được hạt sau. Ta để riêng.'
};
function textOf(v){
 if(v.scene==='prelude')return '';
 if(v.sheltered&&v.cloth.some(f=>f.kind==='E'))return 'Để thêm chút nữa.';
 if(v.phase==='ask')return 'Hạt nhà ta, định gieo riêng. Hai hạt qua cùng một bóng; hạt sau ta chưa rõ.';
 if(v.phase==='protect-choice')return invitations[followUp(v)];
 if(v.scene==='joint'){
  if(v.observedMethods?.includes('renew'))return invitations[followUp(v)];
  if(v.phase==='prepare')return 'Ta giữ hạt đây.';
  if(v.phase==='joint-result'){
   if(v.find==='unconfirmed')return v.cloth[v.cursor].kind==='D'?'Lụa khô. Chưa đọc được hạt này.':'Hai lá trước vẫn còn. Ta chưa biết hạt này.';
   if(v.find==='no-mark-on-fresh')return 'Sương còn đọng, mà lụa vẫn trơn.';
   if(v.find==='new-mark')return 'Bóng mới rồi.';
  }
 }
 if(v.phase==='kept')return v.find==='new-mark'?'Hạt tím, ta ghi lại.':v.find==='no-mark-on-fresh'?'Hạt tím ta để chín thêm.':'';
 if(v.phase==='held')return v.placeOf.b==='apart'&&v.placeOf.c==='apart'?'Hai hạt này để riêng, chưa thử được.':'Hạt sau chưa thử được, ta để riêng.';
 if(v.last?.actor==='lam'&&v.last.type==='shake-dry')return 'Giũ dấu cũ đi.';
 if(v.last?.actor==='lam'&&v.last.type==='catch-dew')return v.dew===0?'Giọt cuối cùng.':'Còn sương.';
 return '';
}
function focusActions(v){
 const observed=v.observedMethods??[],follow=followUp(v);
 if(v.phase==='ask')return ['joinJoint','declineJoint'];
 if(v.phase==='protect-choice')return follow==='erase'?['preserveShadow','allowErase']:['preserveShadow'];
 if(!['prepare','joint-result'].includes(v.phase))return [];
 if(observed.includes('renew'))return follow==='none'?['preserveShadow']:['shareJoint','preserveShadow'];
 return [v.holding==='b'?'tryJoint':null,v.phase==='joint-result'?'preserveShadow':null].filter(Boolean);
}
function labelFor(action,v){
 const follow=followUp(v);
 if(action==='shareJoint')return follow==='dry'?'Chỉ Lâm cách hứng sương':'Cho Lâm thử hạt khác';
 if(action==='preserveShadow'){
  if(v.phase==='protect-choice'&&follow==='dry')return 'Hứng sương vào nếp khô';
  if(v.phase==='protect-choice'&&follow==='fresh')return 'Thử trên nếp còn sương';
  if(v.phase==='protect-choice'&&follow==='erase')return 'Giữ lại bóng';
  return 'Để ông lo phần còn lại';
 }
 if(action==='allowErase')return 'Cho giũ bóng để thử';
 return actions[action];
}

export function createBongHost({root,duty,reachable,artifactAvailable,artifactReachable,validateArtifact,stopPlayer,restoreFocus,signal}){
 const {player,world}=createNativeJob({available:duty}); // world capability stays host-private.
 const open=document.createElement('button');
 open.className='bong-open';open.type='button';open.textContent='Nhìn mặt bàn';open.hidden=true;open.dataset.bongReach='';
 const panel=document.createElement('section');
 panel.className='bong-focus bong-visual';panel.hidden=true;panel.dataset.bongFocus='';
 panel.setAttribute('aria-labelledby','bong-title');
 panel.innerHTML='<header><h2 id="bong-title">Bóng của mùa sau</h2><button type="button" data-bong-act="leave">Rời bàn</button></header><div class="bong-stage"></div><p class="bong-hint" hidden></p><p class="bong-voice" aria-live="polite" hidden></p><div class="bong-controls"></div>';
 const stage=panel.querySelector('.bong-stage'),hint=panel.querySelector('.bong-hint'),voice=panel.querySelector('.bong-voice'),controls=panel.querySelector('.bong-controls');
 const note=document.createElement('p');note.className='bong-note';note.hidden=true;note.setAttribute('role','status');
 root.append(open,panel,note);
 // Keep the optional near-table action clear of the wrapping mobile HUD.
 const controlsAnchor=root.querySelector('.world-controls');
 const placeOpen=()=>{
   if(!controlsAnchor)return;
   const box=root.getBoundingClientRect(),hud=controlsAnchor.getBoundingClientRect();
   if(box.width<=600&&hud.height>0){open.style.setProperty('--bong-open-bottom',Math.max(8,Math.ceil(box.bottom-hud.top+8))+'px');}
   else open.style.removeProperty('--bong-open-bottom');
 };
 const anchorObserver=typeof ResizeObserver==='function'?new ResizeObserver(placeOpen):null;
 anchorObserver?.observe(root);if(controlsAnchor)anchorObserver?.observe(controlsAnchor);
 placeOpen();

 let admitted=false,focus=false,age=0,beat=0,shown=-1,desk=null,dead=false,noteTimer=0,visualBeat=1,readOnly=false;
 const model=()=>player.view();
 const terminal=(s=model())=>s.phase==='held'||s.phase==='kept';
 function residue(){
  const s=model(),valid=new Set(['seen-tray','tested-bare','apart']);
  if(!terminal(s)||!s.cloth||s.cloth.some(f=>f.grain)||s.holding!==null||
    !['a','b','c'].every(id=>valid.has(s.placeOf?.[id])))return null;
  // Read-only projection, not a model transition or a claim of a visit.
  const candidate={...s,visitor:false,active:false,last:null};
  return validateArtifact(candidate)?candidate:null;
 }
 const canRead=()=>artifactAvailable()&&artifactReachable()&&Boolean(residue());
 const canInteract=()=>!terminal()&&admitted&&reachable()&&duty();
 const inspectable=()=>Boolean(desk&&(canRead()||canInteract()));
 function suspend(){if(admitted)world.suspend(model().rev);admitted=false;age=beat=0;visualBeat=1;}
 function playerAction(action){
  if(dead||!focus||readOnly||!admitted||!duty()||!reachable())return false;
  const s=model();
  const r=player.act({...action,rev:s.rev});
  if(!r.changed)return false;
  visualBeat=1; // A player action cannot replay a Lâm beat.
  draw();return true;
 }
 createDesk(stage,{base:'/assets/bong-close/',onAction:a=>playerAction(a)}).then(d=>{
  if(dead){d.destroy();return;}
  desk=d;shown=-1;draw();
 }).catch(()=>{desk=null;});
 function draw(){
  const s=readOnly?residue():model();
  if(!focus||!desk||!s||shown===s.rev)return;
  shown=s.rev;stage.dataset.bongDeskRev=String(s.rev);desk.render(s,{stillFrame:readOnly});
  panel.querySelector('h2').textContent=readOnly?'Mặt bàn':'Bóng của mùa sau';
  const previous=controls.contains(document.activeElement)?document.activeElement.dataset.bongAct:null;
  const line=readOnly?'':textOf(s);voice.textContent=line?'Lâm: '+line:'';voice.hidden=!line;
  hint.hidden=readOnly||!(s.scene==='prelude'||s.scene==='joint'&&['prepare','joint-result'].includes(s.phase)&&!s.observedMethods?.length);
  hint.textContent=s.scene==='prelude'?'Lâm đang thử hạt.':'Chạm nếp bên để đưa vào giữa; rũ sương ở mép. Lâm đang giữ hạt.';
  controls.replaceChildren(...(readOnly?[]:focusActions(s)).map(type=>{
    const b=document.createElement('button');b.type='button';b.dataset.bongAct=type;b.textContent=labelFor(type,s);return b;
  }));
  for(const b of controls.querySelectorAll('[data-bong-act]'))b.dataset.rev=String(s.rev);
  if(previous)(controls.querySelector('[data-bong-act="'+previous+'"]')??panel.querySelector('[data-bong-act="leave"]')).focus({preventScroll:true});
 }
 function close({abort=false,restore=true}={}){
  const hadFocus=focus,wasReadOnly=readOnly;
  if(abort)suspend();
  else if(focus&&!wasReadOnly&&duty())player.act({type:'leave',rev:model().rev});
  focus=false;readOnly=false;panel.hidden=true;shown=-1;
  if(abort&&hadFocus&&!wasReadOnly&&restore){clearTimeout(noteTimer);note.textContent='Lâm tạm ngừng việc ở bàn.';note.hidden=false;noteTimer=setTimeout(()=>note.hidden=true,4000);}
  open.hidden=!inspectable();
  if(restore&&hadFocus)(open.hidden?restoreFocus:()=>open.focus({preventScroll:true}))();
 }
 function announceWaiting(){
  if(!artifactAvailable()||!artifactReachable()||duty()||terminal())return;
  clearTimeout(noteTimer);note.textContent='Lâm chưa làm ở bàn.';note.hidden=false;
  noteTimer=setTimeout(()=>note.hidden=true,3600);
 }
 function inspect(){
  if(focus||!inspectable())return false;
  const observe=canRead();
  if(!observe&&!player.act({type:'returnToStall',rev:model().rev}).changed)return false;
  clearTimeout(noteTimer);note.hidden=true;
  focus=true;readOnly=observe;open.hidden=true;stopPlayer();panel.hidden=false;shown=-1;draw();
  panel.querySelector('[data-bong-act="leave"]').focus({preventScroll:true});return true;
 }
 function tick(dt){
  if(!duty()){
    if(admitted&&focus&&!readOnly)close({abort:true,restore:true});else if(admitted)suspend();
    if(focus&&readOnly&&!canRead())close({restore:true});
    open.hidden=focus||!inspectable();draw();return;
  }
  if(!admitted){if(!world.admit(model().rev).changed)return;admitted=true;age=beat=0;visualBeat=1;}
  if(focus&&!(readOnly?canRead():reachable()))close({restore:true});
  age+=dt;beat+=dt;visualBeat+=dt;
  if(beat>=oneBeat){beat-=oneBeat;const s=model();if(!s.visitor&&s.phase==='ask'&&age>=unattendedAt)world.unattended(s.rev);else if(world.step(s.rev).changed)visualBeat=0;}
  open.hidden=focus||!inspectable();draw();
 }
 open.addEventListener('click',inspect,{signal});
 panel.addEventListener('click',event=>{
  const b=event.target.closest('[data-bong-act]');if(!b||!focus)return;
  if(readOnly){if(!canRead()||b.dataset.bongAct==='leave')close();return;}
  if(!duty()){close({abort:true});return;}if(!reachable()){close();return;}
  const type=b.dataset.bongAct;if(type==='leave'){close();return;}
  if(Number(b.dataset.rev)!==model().rev)return;
  playerAction({type,...(type==='shareJoint'?{method:'renew'}:{})});
 },{signal});
 panel.addEventListener('keydown',event=>{if(event.key==='Escape'){event.preventDefault();close();}},{signal});
 return Object.freeze({tick,inspect,focus:()=>focus,inspectable,terminal,residue,announceWaiting,close,
    artView:()=>{const s=model();return {v:s.cloth?s:null,progress:Math.min(1,visualBeat/.64)};},

    dispose(){anchorObserver?.disconnect();dead=true;clearTimeout(noteTimer);close({abort:true,restore:false});desk?.destroy();panel.remove();open.remove();note.remove();},
    diagnostics(){const s=model();return {rev:s.rev,jobStage:s.phase??null,jobAge:age,jobDew:s.dew??null,jobShadowPermission:s.shadowPermission??null,jobVisualProgress:Math.min(1,visualBeat/.64),jobFocus:focus,jobReadOnly:readOnly,jobVisitor:s.visitor||false,jobActive:s.active,jobReachable:!open.hidden||focus,jobKnowledge:s.knowledge??[],jobLast:s.last??null,jobHeld:s.holding??null,jobFolds:s.cloth??[],jobPlace:s.placeOf??null};}
 });
}
