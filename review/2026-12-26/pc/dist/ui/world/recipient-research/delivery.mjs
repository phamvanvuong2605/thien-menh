// Research protocol only. A spoken destination does NOT disclose the
// internal tag ID. The recipient must subsequently witness the actual
// joined lotus tag on the red-tied basket at the keeper.
const places=new Set(['hall','shop']);
const roles=new Set(['an','lam']);
const publicTag=(tag,at)=>tag?.kind==='joined-red-tag'&&tag.at===at&&tag.visible===true&&tag.perceived===true&&typeof tag.token==='string'&&tag.token.length>0;
export function createDelivery({observe,quantity=1,restore=null}={}){
 if(typeof observe!=='function'||!Number.isSafeInteger(quantity)||quantity<1)throw TypeError('host oracle and positive quantity required');
 let rev=0,phase='outside',place=null,knownTag=null,verified=null,keeper=null,direct=false,basket=quantity,scoop=0,air=0,bag=0,scoopParked=false,bagClosed=false,slips=[];
 if(restore?.lift){rev=2;phase='ask';}
 else if(restore){
 const f=restore.frame;rev=f.rev;phase=f.phase;place=f.deposit;direct=!restore.kind||restore.kind==='direct';keeper=direct?'lam':'an';verified=direct?null:'joined-porch-1';
 [basket,scoop,air,bag]=f.counts;scoopParked=f.scoopParked;bagClosed=f.bagClosed;
 }
 const view=()=>({rev,phase,place,redBasket:basket,woodenScoop:scoop,inAir:air,clothBag:bag,scoopParked,bagClosed,publicSlips:[...slips],directCustody:direct});
 const ready=w=>w&&w.live===true&&w.recipient?.present===true&&w.recipient.bag===true;
 const keeperHere=(k,where)=>roles.has(k?.role)&&k.present===true&&k.at===where&&k.hasRedBasket===true;
 const clear=()=>{keeper=null;place=null;knownTag=null;verified=null;direct=false;phase='seeking-stall'};
 const world=(type,version)=>{
   const fail=()=>({changed:false,state:view()});
   if(version!==rev)return fail();
   const w=observe(type);
   if(!w?.live||type!=='write'&&!ready(w))return fail();
   const r=w.recipient,k=w.keeper;
   switch(type){
    case 'enter':
     if(phase!=='outside'||r.at!=='gate'||w.crossing!=='in')return fail();
     phase='seeking-stall';break;
    case 'reach-stall':
     if(phase!=='seeking-stall'||r.at!=='stall')return fail();
     phase='ask';break;
    case 'meet-original':
     // Unassisted canon path: the actual original holder Lâm waits at his
     // own stall. This is not identity inference or a secret shared word.
     if(phase!=='ask'||r.at!=='stall'||!keeperHere(k,'shop')||k.role!=='lam'||k.originalCustodian!==true||
        w.sameStall!==true)return fail();
     place='shop';keeper='lam';phase='met-original';break;
    case 'confirm-original':{
     const q=w.publicExchange;
     if(phase!=='met-original'||r.at!=='stall'||!keeperHere(k,'shop')||k.role!=='lam'||k.originalCustodian!==true||w.sameStall!==true||
        q?.request!=='lower-hamlet-seed'||q?.keeperConsent!==true||q?.audible!==true||q?.redTieVisible!==true)return fail();
     direct=true;phase='verified';break;
    }
    case 'learn':{
     const q=w.publicWitness;
     if(phase!=='ask'||r.at!=='stall'||!q||!places.has(q.destination)||q.at!=='stall'||q.perceived!==true)return fail();
     if(q.mode==='spoken'){
       if(!roles.has(q.speaker)||q.living!==true||q.audible!==true)return fail();
       knownTag=null; // a location utterance is not a tag witness.
     }else if(q.mode==='visible-tag'){
       if(q.destination!=='shop'||!publicTag(q.tag,'stall'))return fail();
       knownTag=q.tag.token;
     }else return fail();
     place=q.destination;phase='seeking-keeper';break;
    }
    case 'meet':
     if(phase!=='seeking-keeper'||r.at!==place||!keeperHere(k,place))return fail();
     keeper=k.role;phase='met-unverified';break;
    case 'verify':{
     const tag=w.publicTag;
     if(phase!=='met-unverified'||r.at!==place||!keeperHere(k,place)||k.role!==keeper||!publicTag(tag,place)||
        k.joinToken!==tag.token||knownTag&&knownTag!==tag.token)return fail();
     verified=tag.token;phase='verified';break;
    }
    case 'recheck':
     if(direct||!['verified','receiving'].includes(phase)||scoop!==0||air!==0||r.at!==place||!keeperHere(k,place)||k.role!==keeper||k.joinToken===verified)return fail();
     verified=null;phase='met-unverified';break;
    case 'miss':
     if(bag!==0||scoop!==0||air!==0||!['seeking-keeper','met-unverified','met-original','verified'].includes(phase)||
        ((direct||phase==='met-original')?r.at!=='stall':r.at!==place)||keeperHere(k,place))return fail();
     clear();break;
    case 'scoop':{
     if(!['verified','receiving'].includes(phase)||(direct?r.at!=='stall'||w.sameStall!==true:r.at!==place)||!keeperHere(k,place)||k.role!==keeper||
        (direct?k.role!=='lam'||k.originalCustodian!==true:k.joinToken!==verified)||
        w.contact!=='basket-to-scoop'||scoop!==0||air!==0||!Number.isInteger(w.amount)||w.amount<1||w.amount>Math.min(4,basket))return fail();
     basket-=w.amount;scoop=w.amount;phase='receiving';break;
    }
    case 'release-grain':
     // Separate visible falling material from the bag. Pose controller must
     // reach the spoon lip above this actor's real bag mouth before release.
     if(phase!=='receiving'||(direct?r.at!=='stall'||w.sameStall!==true:r.at!==place)||w.contact!=='scoop-release'||scoop<1||air>=4)return fail();
     --scoop;++air;break;
    case 'land-grain':
     // A grain only joins the bag after actual mouth contact, not before the
     // animation or on a timeout. Pausing preserves all four locations.
     if(phase!=='receiving'||(direct?r.at!=='stall'||w.sameStall!==true:r.at!==place)||w.contact!=='grain-lands-in-bag'||air<1)return fail();
     --air;++bag;
     if(!basket&&!scoop&&!air&&bag===quantity)phase='bag-full-open';
     break;
    case 'park-scoop':
     if(phase!=='bag-full-open'||(direct?r.at!=='stall'||w.sameStall!==true:r.at!==place)||scoopParked||scoop!==0||air!==0||bag!==quantity||w.contact!=='empty-scoop-on-rim')return fail();
     scoopParked=true;break;
    case 'close-bag':
     // A full open bag is not carried away yet; the authored pose must really
     // put the empty scoop down then tie/close the cloth mouth.
     if(phase!=='bag-full-open'||(direct?r.at!=='stall'||w.sameStall!==true:r.at!==place)||!scoopParked||bagClosed||bag!==quantity||w.contact!=='hands-close-bag')return fail();
     bagClosed=true;phase='departing';break;
    case 'write':
     if(!['departing','outside-village','outside-rest'].includes(phase)||!bag||slips.length||w.an?.present!==true||
        w.an.at!=='hall'||w.an.deskContact!==true||w.an.observedAcceptance!==true)return fail();
     slips=['basket-to-bag-observed'];break;
    case 'leave':
     // Crossing the visible village gate is not leaving the game map or
     // reaching the lower hamlet. Continue rendering the actual carrier.
     if(phase!=='departing'||!bagClosed||r.at!=='gate'||w.crossing!=='out'||!bag)return fail();
     phase='outside-village';break;
    case 'settle-outside':
     if(phase!=='outside-village'||r.at!=='outer-path'||w.actualArrived!==true)return fail();
     phase='outside-rest';break;
    default:return fail();
   }
   if(basket+scoop+air+bag!==quantity)throw Error('custody mismatch');
   rev++;return {changed:true,state:view()};
 };
 return {player:Object.freeze({view}),world};
}
