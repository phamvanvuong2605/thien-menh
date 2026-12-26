import {createJointContinuous,act,view} from './core/model.mjs';
export function createNativeJob({available,fixture='bothWays'}={}){
 if(typeof available!=='function')throw new TypeError('host duty guard required');
 let s=null,rev=0,active=false;
 const duty=()=>available()===true;
 const project=()=>s?{...view(s),rev,active:active&&duty()}:{rev,active:false,scene:'unadmitted',visitor:false};
 const reply=(changed,reason='')=>({changed,reason,state:project()});
 const emit=()=>{rev++;return reply(true)};
 const call=(action,n=s)=>act(n,{...action,rev:n.rev});
 function detach(){
   if(!s)return false;
   // Close interrupted joint work safely; an on-cloth grain stays there until
   // the resident can physically lift it. Prelude is only paused.
   if(s.visitor){
     if(s.phase==='protect-choice')s={...s,knowledge:[],preps:{}};
     s=call({type:'leave'}).state;
   }
   s={...s,preps:{}};
 }
 const checked=(version,fn)=>{
   if(version!==rev)return reply(false,'stale');
   if(!active||!duty())return reply(false,'duty-unavailable');
   return fn();
 };
 const apply=r=>{if(!r.changed)return reply(false,r.reason);s=r.state;return emit()};
 const player=Object.freeze({
   view:project,
   act(a){
     if(!a||Object.getPrototypeOf(a)!==Object.prototype||!['joinJoint','declineJoint','tryJoint','allowErase','preserveShadow','next','prev','shake','dew','standAside','leave','returnToStall','shareJoint'].includes(a.type))
       return reply(false,'not-a-player-action');
     const {rev:version,...action}=a;
     return checked(version,()=>{
       if(!s.visitor&&a.type!=='returnToStall')return reply(false,'not-visiting');
       if(a.type==='leave'){detach();return emit();}
       return apply(call(action));
     });
   }
 });
 const world=Object.freeze({
   admit(version){
     if(version!==rev)return reply(false,'stale');
     if(!duty())return reply(false,'duty-unavailable');
     if(active)return reply(false,'already-active');
     s??={...createJointContinuous(fixture),visitor:false};
     active=true;return emit();
   },
   suspend(version){
     if(version!==rev)return reply(false,'stale');
     if(!active)return reply(false,'not-active');
     detach();active=false;return emit();
   },
   step(version){return checked(version,()=>{
     // Core visitor bit is locally enabled to invoke a resident beat; only the
     // capability owner can do this; never publish synthetic visitor presence.
     const was=s.visitor,r=call({type:'lamStep'},{...s,visitor:true});
     if(r.changed)r.state.visitor=was;
     return apply(r);
   })},
   shelter(version){return checked(version,()=>{
     const was=s.visitor,r=call({type:'shelterCloth'},{...s,visitor:true});
     if(r.changed)r.state.visitor=was;
     return apply(r);
   })},
   unattended(version){return checked(version,()=>{
     if(s.visitor||s.phase!=='ask')return reply(false,'not-unattended');
     const r=call({type:'declineJoint'},{...s,visitor:true});
     if(r.changed){r.state.visitor=false;r.state.last={type:'continued-unattended',actor:'lam'};}
     return apply(r);
   })}
 });
 return Object.freeze({player,world});
}
