import {worldEvidence} from '../game/thien-co-world.js';
import {isPlan} from './journey-plans.js';
import {button,esc} from './markup.js';

const modes=Object.freeze({
 arrival:{entry:'Chọn việc trước trong Sổ',heading:'Việc nào cần có trước?',label:'Đặt thứ tự cho việc này',action:'vd-flow-open'},
 signal:{entry:'So ngày và hạn trong Sổ',heading:'So ngày làm với hạn đã đặt',label:'Xem ngày và hạn',action:'tc-tool-date'},
 cost:{entry:'Mở kế hoạch trong Sổ',heading:'Xem kế hoạch của việc bạn chọn',label:'Mở kế hoạch việc này',action:'task-plan'}
});
const order=['arrival','signal','cost'];
// Holds a navigation context in memory; never invoke a suggestion engine or
// persist a new source. Any unsent, withdrawn or unavailable receipt is inert.
export function transferRoute(s){
 const sent=s.thienCoWorld?.sent;
 if(!sent||!worldEvidence(s))return null;
 const id=order[Number(sent[0])];
 return id?{id,stamp:sent,epoch:s.restoreEpoch??''}:null;
}
export function transferEntry(s){
 const route=transferRoute(s);
 return route?modes[route.id].entry: 'Mở Sổ';
}
export function currentTransferRoute(s,route){
 if(!route)return null;
 const actual=transferRoute(s);
 if(!actual||actual.id!==route.id||actual.stamp!==route.stamp||actual.epoch!==route.epoch)return null;
 return actual;
}
export function transferStrip(s,route){
 const live=currentTransferRoute(s,route);
 if(!live)return '';
 const heading=!s.tasks.length?'Chưa có việc nào để chọn.':live.id==='arrival'&&s.tasks.filter(t=>t.period==='once').length<2?'Cần ít nhất hai việc một lần để đặt thứ tự.':live.id==='cost'&&!s.tasks.some(isPlan)?'Chưa có kế hoạch nhiều bước hoặc đích dài hạn để mở.':modes[live.id].heading;
 return '<aside class="tt-purpose tc-transfer-tray" aria-label="Lối từ phiến đá"><strong>'+esc(heading)+'</strong> '+button('Không dùng','tc-tool-clear','class="quiet"')+'</aside>';
}
// In a valid acyclic single-parent forest, only the sole root of a fully
// connected tree has no other possible predecessor. Avoid N graph walks
// on a long search page; the actual picker still validates all candidates.
const arrivalMemo=new WeakMap();
function arrivalEligible(s,t){
 if(t.period!=='once')return false;
 let index=arrivalMemo.get(s);
 if(!index||index.tasks!==s.tasks||index.links!==s.vdFlow){
  const parents=new Set((s.vdFlow??[]).map(x=>x.after));
  const roots=s.tasks.filter(x=>x.period==='once'&&!parents.has(x.id));
  index={tasks:s.tasks,links:s.vdFlow,roots:roots.length,sole:roots[0]?.id};arrivalMemo.set(s,index);
 }
 return index.roots>1||index.roots===1&&index.sole!==t.id;
}
export function transferRow(s,t,live){
 if(!live)return '';
 const spec=modes[live.id];
 if(live.id==='arrival'&&(!arrivalEligible(s,t)))return '';
 if(live.id==='cost'&&!isPlan(t))return '';
 return button(spec.label,spec.action,'data-id="'+esc(t.id)+'" class="tt-soft tc-transfer-target"');
}
const asDate=x=>x?x.split('-').reverse().join('/'):'Chưa đặt';
export function transferDatesPanel(s,id,route){
 const live=currentTransferRoute(s,route);
 if(live?.id!=='signal')return '';
 const t=s.tasks.find(x=>x.id===id);
 if(!t)return '';
 return '<article class="tc-section"><h2>'+esc(t.title)+'</h2><dl class="tc-plan-facts"><div><dt>'+(t.period==='once'?'Ngày làm':'Ngày bắt đầu')+'</dt><dd>'+esc(asDate(t.start))+'</dd></div><div><dt>Hạn chót</dt><dd>'+esc(asDate(t.due))+'</dd></div></dl><div class="row-actions">'+button('Về Sổ','close')+'</div></article>';
}
