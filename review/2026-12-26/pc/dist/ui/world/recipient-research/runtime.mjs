// INTERNAL hall-only integration contract. No renderer, browser, save, NPC,
// private branch or player command. Native host must supply observed geometry,
// actual public speech, keeper's visible token, and real crossings.
import {createDelivery} from './delivery.mjs';
import {makeTransferController,poseCounts} from './controller.mjs';
import {nativeHallGeometry} from './geometry.mjs';
export function createHallRuntime(restore=null){
 let observation=null,current=null,controller=null,done=restore?.frame?.mode==='loaded-walk',blocked=null,closedPose=done;
 const delivery=createDelivery({quantity:12,observe:()=>observation,restore});
 const view=()=>({custody:delivery.player.view(),transfer:controller?.view()??null,done,blocked,closedPose});
 const act=(type,obs)=>{observation=obs;return delivery.world(type,delivery.player.view().rev).changed};
 const active=()=>!!(current?.live&&current.movingAllowed&&current.recipient?.settled&&current.recipient.at===(delivery.player.view().directCustody?'stall':delivery.player.view().place??'hall')&&current.recipient.bag===true);
 function geometry(event){
  // New scoops require the same actual keeper. Previously held grains
  // may fall into the carrier's own real bag if the keeper steps away.
  // No motion while the entire native scene is paused; never manufacture
  // a bag or release into an absent/moving basket position.
  return nativeHallGeometry({recipient:{...current.recipient,bagHeld:current.recipient.bag},keeper:current.keeper,
    basket:current.actualBasket,observer:current.observer,requireKeeper:event.type==='scoop',direct:delivery.player.view().directCustody,shop:delivery.player.view().place==='shop'});
 }
 const startController=()=>makeTransferController({
    active,start:restore?.frame??null,
    witness:(e,pose)=>{const g=geometry(e);blocked=g.ok?null:g.reason;return g.ok;},
    commit:(e)=>{const q=current;const obs={live:true,recipient:{present:q.recipient.present,bag:q.recipient.bag,at:q.recipient.at},keeper:q.keeper,sameStall:q.sameStall===true,
       amount:e.amount,contact:{scoop:'basket-to-scoop','release-grain':'scoop-release','land-grain':'grain-lands-in-bag'}[e.type]};
       return act(e.type,obs);
    }
   });

 if(restore&&!restore.lift)controller=startController();
 function tick(frame,dt){
  current=frame;
  if(!frame?.live||!frame.movingAllowed||!frame.recipient?.present||!frame.recipient.bag)return view();
  const p=delivery.player.view(),r=frame.recipient,k=frame.keeper;
  const base={live:true,recipient:{present:r.present,bag:r.bag,at:r.at},keeper:k,sameStall:frame.sameStall===true};
  if(p.phase==='outside'&&frame.crossing==='in'&&r.at==='gate')act('enter',{...base,crossing:'in'});
  else if(p.phase==='seeking-stall'&&r.at==='stall'&&r.settled)act('reach-stall',base);
  else if(p.phase==='ask'&&frame.originalMeet===true&&base.sameStall)act('meet-original',base);
  else if(p.phase==='met-original'&&frame.publicExchange&&base.sameStall)act('confirm-original',{...base,publicExchange:frame.publicExchange});
  else if(p.phase==='ask'&&frame.shopSpeech?.text==='Thúng đã đặt ngoài sân.'&&frame.shopSpeech.speaker==='an'&&frame.shopSpeech.witnessedByRecipient===true){
    act('learn',{...base,publicWitness:{mode:'spoken',speaker:'an',living:true,audible:true,perceived:true,at:'stall',destination:'shop'}});
  }else if(p.phase==='ask'&&frame.publicSpeech?.text==='Thúng ở hiên đình.'&&frame.publicSpeech.speaker==='lam'&&frame.publicSpeech.witnessedByRecipient===true){
   act('learn',{...base,publicWitness:{mode:'spoken',speaker:'lam',living:frame.publicSpeech.living===true,audible:frame.publicSpeech.audible===true,perceived:true,at:'stall',destination:'hall'}});
  }else if(p.phase==='seeking-keeper'&&r.at===p.place&&r.settled)act('meet',base);
  else if(p.phase==='met-unverified'&&frame.publicTag)act('verify',{...base,publicTag:frame.publicTag});
  else if(['verified','receiving'].includes(p.phase)){
   if(!controller&&frame.openPoseReady!==true)return view();
   if(!controller)controller=startController();
   controller.tick(dt);
  }else if(p.phase==='bag-full-open'&&controller){
   // The last grain may land just before the end of the pour. Finish its
   // physical pose first; only an independently supplied contact can park
   // the empty spoon or cinch the bag. A clock alone has no authority.
   if(!controller.view().done){controller.tick(dt);return view();}
   const g=geometry({type:'closure'});blocked=g.ok?null:g.reason;
   if(!g.ok)return view();
   if(!p.scoopParked&&frame.closureContact==='empty-scoop-on-rim')
     act('park-scoop',{...base,contact:frame.closureContact});
   else if(p.scoopParked&&frame.closureContact==='hands-close-bag')
     act('close-bag',{...base,contact:frame.closureContact});
  }else if(p.phase==='departing'&&!done&&controller){
   if(frame.loadedWalkPoseReady===true&&active()){
    closedPose=true;done=true;
   }
  }
  else if(p.phase==='departing'&&done&&frame.crossing==='out'&&r.at==='gate')act('leave',{...base,crossing:'out'});
  else if(p.phase==='outside-village'&&r.at==='outer-path'&&r.settled)act('settle-outside',{...base,actualArrived:true});
  return view();
 }
 return Object.freeze({tick,view});
}
