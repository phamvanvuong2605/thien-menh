// Canonical source-route resolver for knowledge access, NOT a cultivation
// grant. The clues arise from distinct native encounters; helping and asking
// are valid alternatives where the existing council already knows them.
const stamp=v=>typeof v==='string'&&v.length===24&&Number.isFinite(Date.parse(v));
const streamRoutes=Object.freeze({ask:'heard',help:'helped',guide:'guided'});
export function waterEvidenceSources(events){
 const stream=events?.stream,stele=events?.stele;
 const a=stream?.trail,b=stele?.trail;
 if(!Array.isArray(a)||a.length!==1||!Array.isArray(b))return null;
 const s=a[0];
 if(s?.node!=='bank'||!Object.hasOwn(streamRoutes,s.choice)||stream.node!==streamRoutes[s.choice]||!stamp(s.at))return null;
 let kind,at;
 if(b.length===1&&b[0]?.node==='inscription'&&b[0].choice==='study'&&stele.node==='read'&&stamp(b[0].at)){
  kind='study';at=b[0].at;
 }else if(b.length===2&&b[0]?.node==='inscription'&&stamp(b[0].at)&&stamp(b[1]?.at)&&Date.parse(b[1].at)>=Date.parse(b[0].at)){
  if(b[0].choice==='copy'&&b[1].node==='rubbing'&&b[1].choice==='compare'&&stele.node==='read'){kind='compare';at=b[1].at;}
  else if(b[0].choice==='ask'&&b[1].node==='question'&&b[1].choice==='listen'&&stele.node==='history'){kind='listen';at=b[1].at;}
 }
 if(!kind)return null;
 return Object.freeze({streamKind:s.choice,streamAt:s.at,steleKind:kind,steleAt:at});
}
