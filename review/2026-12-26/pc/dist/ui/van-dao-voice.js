// Current native snapshots, not the earlier standalone labs. Read-only.
// Persistent status renders what the objects establish. No NPC speaks on
// load, on calculated clock advances, or on save replay.
const result=(status,voice=null)=>Object.freeze({status,voice});
const line=(who,text,key)=>Object.freeze({who,text,key});
const has=(list,value)=>Array.isArray(list)&&list.includes(value);
function witnessed(ctx,{action,cue,actor,gesture,voice}){
 if(!ctx||ctx.entered===true||ctx.clockBack===true||ctx.action!==action||
    !has(ctx.cues,cue)||!has(ctx.actors,actor)||!has(ctx.gestures,gesture)||
    has(ctx.already,voice.key))return null;
 return voice;
}

/** q from stoneModel. Shape unchanged. Never import/write player save here. */
export function stoneNative(q,ctx={}){
 if(!q)return result('');
 const p=q.phase,g=q.gesture;
 if(p==='near')return result('Dấu chân cũ ở đầu tròn. Đầu khuyết vẫn trống.');
 if(p==='active'){
  if(g==='inspect')return result('Gờ thấp đỡ được một người tay không. Đòn gánh cần ngang gờ cao.');
  if(g==='peg')return result('Tấm thẻ có dấu đòn hụt gờ. Đầu bên kia vẫn trống.');
  if(g==='leaveCleared')return result('Chỗ chiếc đinh vừa tháo vẫn còn một lỗ nhỏ.');
  if(g==='valve')return result('Đá tròn cao hơn. Đá khuyết thấp xuống.');
  if(g==='foot'&&q.probe==='footed')return result('Hai lá đủ đỡ một người tay không ở lượt vừa thử.');
  if(g==='yoke'&&(q.probe==='dippedNear'||q.probe==='dippedFar')){
   const status=q.probe==='dippedNear'?'Lá đầu hụt gờ đòn.':'Lá đầu đỡ được đầu đòn. Sang lá thứ hai thì hụt gờ.';
   return result(status,witnessed(ctx,{
    action:'yoke',cue:q.probe,actor:'Lâm',gesture:'yoke-pulled-back',voice:line('Lâm','Lạt chưa ướt.','yoke-pulled-back')
   }));
  }
  if(q.probe==='dippedNear'||q.probe==='dippedFar')return result('Dấu hụt gờ vẫn còn trên cọc.');
  return result('Một sợi lạt buộc vào lá van ở bờ này.');
 }
 if(p==='sent'){
  if(q.plan==='two')return result('Gánh được chia làm hai lượt.');
  if(q.plan==='wood')return result('Gánh theo lối vòng qua sườn trúc.');
 }
 if(p==='tail'||p==='quiet'){
  if(q.plan==='wood')return result('Bờ trên có đất đỏ từ lối vòng. Gờ đá không có dấu vừa đặt gánh.');
  if(q.plan==='old')return result('Hai bó đã tới bờ trên. Thẻ không ghi lối chuyển.');
  if(q.plan==='two')return result('Hai bó đã tới bờ trên. Đầu khuyết có hai vạch thấp.');
 }
 return result('Tấm thẻ còn ở cọc.');
}
export function stoneNativeAlt(q){
 const base='Đá tròn '+q.pressure[0]+' vạch. Đá khuyết '+q.pressure[1]+' vạch.';
 if(q.phase==='sent'||q.phase==='away'){
  if(q.plan==='two')return base+' Gánh chia làm hai lượt.';
  if(q.plan==='old')return base+' Mép bờ vắng.';
  if(q.plan==='wood')return base+' Dấu chân rẽ về sườn trúc.';
 }
 if(q.phase==='tail'||q.phase==='quiet'){
  return base+(q.plan==='wood'?' Có vệt đất đỏ ở bờ trên.':' Có hai bó ở bờ trên.');
 }
 return base+' Có tấm thẻ ở cọc.';
}

const twoPlaces=seen=>Array.isArray(seen)&&seen.includes('paired');
const outcomes=f=>{
 if(!f)return '';
 return (f.field===2?'Hai luống đã thấm.':'Một luống chưa kịp thấm.')+
 (f.stall?' Gói cau đã sang đình.':' Gói cau còn ở sạp.');
};
/** c=vdWaterScene, v=visible(c). Native adapter projections only. */
export function waterNative(c,v,ctx={}){
 if(!c||!v)return result('');
 const p=c.phase;
 if(c.clockBack||ctx.clockBack)return result('Ngày trên máy đã lùi. Chỉ xem được dấu cũ.');
 if(p==='watch'){
  if(v.far)return result('Cuối máng vừa có nước.');
  if(v.bowl==='wet')return result('Nước đọng trong chiếc bát mẻ. Cuối máng vẫn khô.');
  if(c.tick>=2)return result('Cuối máng vẫn khô.'+(c.cup?' Bát vẫn cạn.':''));
  if(c.tick===1)return result('Nước đã qua miệng máng. Cuối máng vẫn khô.');
  return result('Một gáo nước thử đã vào miệng máng.');
 }
 if(p==='done')return result(outcomes(v.water));
 if(p==='rest'){
  if(c.tool==='keepCup')return result('Bát vẫn ở chân máng.');
  if(c.tool==='keepMark')return result(twoPlaces(c.seen)?
    'Thẻ còn dấu ở chân máng và cuối luống.':'Thẻ còn dấu đã thấy. Một đầu vẫn trống.');
  return result('Lượt nước đã qua.');
 }
 if(p==='return'){
  const prior=c.prior??{};
  const before=prior.source==='mark'?'Thẻ cũ ghi chân máng và cuối luống. ':
   prior.spate&&prior.tool==='keepCup'?'Chân máng không còn chiếc bát. ':
   prior.source==='cup'?'Bát vẫn còn dưới chân máng. ':
   prior.note?'Thẻ chỉ có dấu ở một đầu. ':'';
  return result(before+'Lượt nước sau: '+outcomes(prior.next));
 }
 if(p==='quiet')return result('Máng cũ ở lại sau lưng.');
 return result('');
}

/** Future public ledger hook, not reachable from either current adapter. */
export function dutyNative(ctx={}){
 if(ctx.phase==='vacant')return witnessed(ctx,{
  action:'openPublicLedger',cue:'opposite-duty-vacant',actor:'An',gesture:'holds-ledger-open-at-blank',
  voice:line('An','Đầu bên kia chưa có người.','duty-vacant')
 });
 if(ctx.phase==='standing')return witnessed(ctx,{
  action:'anCommitsAndArrives',cue:'an-listed-and-at-lower-bank',actor:'An',gesture:'hangs-two-ended-tag',
  voice:line('An','Ta đứng đầu này. Có nước thì gọi sang.','duty-stands')
 });
 if(ctx.phase==='differentRecord')return witnessed(ctx,{
  action:'compareVisibleTags',cue:'both-tags-visible',actor:'An',gesture:'keeps-tags-separate',
  voice:line('An','Tờ này ở đầu máng. Tờ kia ngoài ruộng. Kẹp riêng đã.','two-places-different')
 });
 return null;
}

const stoneMarks=['','bare','tested'];
const stonePlans=['two','wood','old'];
/** A material copy ready to carry; not a delivery and not a ledger entry. */
export function draftStoneRubbing(q){
 if(!q||q.phase!=='quiet'||q.seen!==true||!stoneMarks.includes(q.sign)||!stonePlans.includes(q.plan))return null;
 return Object.freeze({v:1,sign:q.sign,plan:q.plan});
}
const validRubbing=r=>r?.v===1&&stoneMarks.includes(r.sign)&&stonePlans.includes(r.plan)&&Object.keys(r).length===3;
/** Explicit book view only. Root supplies the saved/received copy, never q
 * or the carried copy. Neither game route nor seeing a tag is a delivery. */
export function publicTagCopies(receivedStoneRubbing){
 // A mark left at Bát belongs at the water bank, even after a calendar
 // change. No separate water copy or delivery has yet been witnessed.
 const ink=[];
 if(validRubbing(receivedStoneRubbing)){
  const {sign,plan}=receivedStoneRubbing;
  ink.push(Object.freeze({source:'gờ đá',kind:'Bản dập',round:sign==='bare'?'Dấu chân':null,
   notch:null,load:sign==='tested'?'Đòn hụt gờ':null,
   by:plan==='two'?'Chia gánh':plan==='wood'?'Đi lối vòng':null}));
 }
 return Object.freeze(ink);
}
