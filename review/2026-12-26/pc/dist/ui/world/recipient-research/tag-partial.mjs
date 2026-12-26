import {validWalk} from './direct-partial.mjs';
import {validCapture} from './snapshot.mjs';
const near=(p,x,y,r)=>Number.isFinite(p?.x)&&Number.isFinite(p?.y)&&Math.hypot(p.x-x,p.y-y)<=r;
export function materialFields(d){return {carrier:d.carrier,from:d.from,settledAt:d.settledAt,basket:d.basket,walked:d.walked};}
export function validTagPartial(s,a){
 if(!s||!s.anchor||!a?.stall||s.anchor.profile!==a.profile||s.anchor.epoch!==a.epoch||
    JSON.stringify(s.anchor.stall)!==JSON.stringify(a.stall)||s.v!==1||!['shop','hall'].includes(s.kind))return false;
 const hall=s.kind==='hall', f=s.frame,d=s.deposit,loaded=f?.mode==='loaded-walk';
 const sx=hall?11.124666:10.806547,sy=hall?9.454899:13.889105;
 if(!(a.stall.step===(hall?'atHall':'atShop')&&f?.session===a.stall.session&&validCapture(f)&&f.deposit===s.kind&&
  ['transfer','close','loaded-walk'].includes(f.mode)&&(loaded?!!s.walk:near(f.pos,sx,sy,.025)&&s.direction?.[0]<0&&s.direction?.[1]>0)&&
  s.direction?.length===2&&Math.abs(Math.hypot(...s.direction)-1)<.01&&
  d?.carrier==='market'&&near(d.from,7.4,15.71,.09)&&Number.isFinite(d.walked)&&d.walked>3.45&&d.walked<16&&
  near(d.basket,hall?10.6681193124:10.35,hall?9.665793731:14.1,.04)&&
  (hall?near(d.settledAt,d.basket.x,d.basket.y,.83):near(d.settledAt,10.62,14.78,.09))&&
  near(s.actors?.an,hall?11.51:9.95,hall?8.70:13.80,.31)&&
  near(s.actors?.lam,hall?8.86:9.00,hall?14.3:14.91,.65)&&
  s.tag?.kind==='current-attached-prop'&&s.tag.which===(hall?'basket-at-porch':'basket-at-outdoor')&&s.tag.latches===1&&
  near(s.tag.anAt,s.actors.an.x,s.actors.an.y,.05)&&near(s.tag.basket,d.basket.x,d.basket.y,.04)&&
  s.cargo?.ready&&s.cargo.state==='complete'&&s.cargo.custody?.identity==='red-tied-seed-basket'&&s.cargo.custody?.phase==='destination-supported'&&s.cargo.custody?.owner==='ground'&&
  Array.isArray(s.records)&&s.records.length<=30&&s.records.every(q=>q&&Number.isFinite(q.at)&&q.at>=0)))return false;
 const i=s.records.findIndex(q=>q.type==='crossed-gate'&&q.direction==='in'&&near(q.p,12.05,18.73,.35));
 const j=s.records.findIndex((q,k)=>k>i&&q.type===(hall?'witnessed-public-line':'witnessed-outdoor-location'));
 const k=s.records.findIndex((q,k)=>k>j&&q.type==='reached-stance-no-transfer'&&near(q.p,sx,sy,.05)&&(!loaded?near(q.p,f.pos.x,f.pos.y,.05):true));
 if(i<0||j<=i||k<=j||(loaded?!validWalk(s,k):s.records.some(q=>q.type==='crossed-gate'&&q.direction==='out')))return false;
 if(hall)return !!s.cue&&s.cue.speaker==='market'&&s.cue.text==='Thúng ở hiên đình.'&&
  s.invite?.speaker==='elder'&&s.invite?.text==='Lại đây xem thẻ.'&&!!s.publicRequest&&
  s.records.slice(j,k).some(q=>q.type==='witnessed-hall-invite');
 return s.outdoorCue?.speaker==='elder'&&s.outdoorCue?.text==='Thúng đã đặt ngoài sân.'&&s.call?.text===s.outdoorCue.text&&
  near(s.call.from,s.actors.an.x,s.actors.an.y,.16)&&near(s.call.to,s.records[j].p.x,s.records[j].p.y,.06);
}
