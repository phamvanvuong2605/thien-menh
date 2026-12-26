import {vdForgeScene} from '../game/vd-forge-native.js';
import {vetCanMarkup,renderVetCan,playVetCanAct,renderForgeProof} from './vet-can-view.js';

// One affordance on the actual vessel. Enter only from the living forge panel;
// opening it is not a game event and grants no permission. The caller records
// observe through a separate revision-guarded command on this actual visit.
export function openVetCan({modal,getState,dispatch,onClose,initialProof=false,now=()=>new Date()}){
 let view=vdForgeScene(getState(),now());if(!view?.principal)return;
 modal(vetCanMarkup());
 const root=document.querySelector('#dialog .vc');
 if(!root)return;
 let pending=false;
 const close=()=>onClose?onClose():root.closest('dialog')?.close();
 const displayProof=async button=>{
  if(pending||!view?.props?.fullSlip||view.clockBack||!button?.isConnected)return;
  if(!root.querySelector('.vc-proof-sheet').hidden){renderForgeProof(root,view);return;}
  pending=true;button.disabled=true;
  try{
   const ok=await dispatch({type:'vdForge',site:'forge',pick:'proof',rev:view.rev,slot:view.slot});
   if(root.isConnected&&ok){view=vdForgeScene(getState(),now());renderForgeProof(root,view);
    if(initialProof)root.querySelector('.vc-proof-sheet')?.scrollIntoView({block:'nearest'});}
  }finally{pending=false;button.disabled=false;}
 };
 root.addEventListener('click',async e=>{
  const button=e.target.closest('[data-vc]');if(!button)return;
  if(button.dataset.vc==='close'){close();return;}
  const pick=button.dataset.vc;
  if(pick==='proof')return displayProof(button);
  if(!['hold','watch'].includes(pick)||pending||view.option!=='hold'||!button.isConnected)return;
  pending=true;button.disabled=true;
  try{
   const ok=await dispatch({type:'vdForge',site:'forge',pick,rev:view.rev,slot:view.slot});
   if(!root.isConnected)return;
   if(!ok)return;
   const before=view;view=vdForgeScene(getState(),now());
   if(!view?.principal){close();return;}
   await playVetCanAct(root,before,view,{mode:pick});
   root.querySelector('#vc-title')?.focus({preventScroll:true});
  }finally{pending=false;button.disabled=false;}
 });
 root.closest('dialog').scrollTop=0;
 renderVetCan(root,view);
 root.querySelector('#vc-title').focus({preventScroll:true});
 if(initialProof&&view.props?.fullSlip)void displayProof(root.querySelector('[data-vc=proof]'));
}

export const vetCanLink=state=>{
 const view=vdForgeScene(state);
 if(!view?.principal||state.battle||state.groveBattle)return '';
 const label=['step','bench'].includes(view.props.barrel)?'Nhìn chiếc thùng ở bậc':'Xem dấu ở bậc lò';
 return '<button type="button" data-action="vd-forge-open">'+label+'</button>';
};


export function forgeGreeting(state,d=new Date()){
 const q=vdForgeScene(state,d),p=q?.principal;
 if(!p||q.clockBack)return '';
 if(q.repair?.fullTestDay)return 'Thùng cũ đã thử đầy. Ta còn để tờ in cạnh bệ.';
 if(q.repair?.repairDay)return 'Vừa chèn lại quai. Còn phải nhấc thử với nước.';
 if(p.stage==='about')return q.need==='full'?'Quai này còn gợn. Lâm nhắn để thùng đầy bên bậc.':'Dây đã gài vào xe. Chuyến này để thùng không.';
 if(p.process==='borrow')return 'Ta hạ thùng cũ ở bệ. Chuyến ấy mượn cái bên đình.';
 if(q.props.emptyHook)return 'Xe đi rồi. Còn đoạn lạt ở dưới bậc.';
 return '';
}
