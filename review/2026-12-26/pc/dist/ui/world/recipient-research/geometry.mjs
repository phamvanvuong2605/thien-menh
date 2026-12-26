// Host-only geometry contract for the hall pose. Visibility is a QA concern,
// not a condition of world existence. A player not looking cannot stop time.
// This is still pure math: actual native actor/keeper proofs must be supplied.
import {project,unproject} from '../layout.js';
import {basketFloor,basketMouth,open} from './handoff-render.mjs';
const px=(p)=>project(p.x,p.y);
const valid=p=>p&&Number.isFinite(p.x)&&Number.isFinite(p.y);
const d=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
export const hallFoot=()=>{const p=px({x:10.93,y:9.23});return {x:p.x-30,y:p.y+4}};
export function hallStand(){
 const f=hallFoot();return unproject(f.x-basketFloor[0],f.y-basketFloor[1]);
}
export const outdoorFoot=()=>project(10.35,14.10);
export function nativeHallGeometry({recipient,keeper,basket,observer,requireKeeper=true,direct=false,shop=false}) {
 if(!recipient?.settled||!valid(recipient.pos)||!recipient.bagHeld||(requireKeeper&&(keeper?.role!==(direct?'lam':'an')||!keeper.present||!valid(keeper.pos)))||
    basket?.state!==((direct||shop)?'at-outdoor':'at-hall')||!valid(basket.foot)||!basket.actualDeposited)return {ok:false,reason:'host-custody'};
 // Require the actual DRAWN basket foot, not bookAt, intended state, or
 // a plausible projected overlap while actor occupies a different tile.
 if(d(basket.foot,(direct||shop)?outdoorFoot():hallFoot())>1.1)return {ok:false,reason:'basket-not-at-rendered-foot'};
 const actor=px(recipient.pos),expected={x:actor.x+basketFloor[0],y:actor.y+basketFloor[1]};
 if(d(expected,basket.foot)>1.1)return {ok:false,reason:'recipient-not-in-contact-stance'};
 if(observer&&valid(observer.pos)&&Math.hypot(observer.pos.x-recipient.pos.x,observer.pos.y-recipient.pos.y)<.48)return {ok:false,reason:'physical-occupancy'};
 return {ok:true,basketMouth:{x:basket.foot.x,y:basket.foot.y-16},bagMouth:{x:actor.x+open[0],y:actor.y+open[1]},rigBasketMouth:{x:actor.x+basketMouth[0],y:actor.y+basketMouth[1]}};
}
