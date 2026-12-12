// Chế độ đối chứng: Hợp Hưởng GR02 nguyên trạng (labs/shared/hophuong.js, không sửa), đặt lên cùng gờ đá
// và cùng lớp hình của GP02, để so sánh gameplay chứ không so sánh mỹ thuật.
// Giữ đúng Lab 05: C1 giữ để nói, khiếu khi giữ ≥ 1,2 s, maxK = 3 tăng theo grow(), cụm V/L/K, NPC dùng chung trường.
import * as G from '../../gr02-vertical-slice/labs/shared/hophuong.js';

const SLOT={VT4:0,VT5:1,VT1:3,VT2:5,VT3:7,TS:9,K1:12,K2:13,K3:14,K4:15};
export function createDoiChung(){
  const field=G.createField(G.VACH_THO_STONES,{tau:G.TAU.chuan,maxK:3});
  const stones={},slotOf=Array(16).fill(null);
  for(const s of G.VACH_THO_STONES){stones[s.id]={...s,slot:SLOT[s.id],loose:false,van:s.cluster==='K',cracked:false};slotOf[SLOT[s.id]]=s.id;}
  const W={key:'doichung',t:0,stones,slotOf,nSlots:16,mist:new Set(),mistClear:{},denTai:-1,drips:[],sends:field.sends,field,
    cfg:{ten:'Đối chứng · Hợp Hưởng GR02',moTa:'Nguyên trạng Lab 05: giữ để nói, canh giờ, cụm cố định',voice:true,hoa:false,move:false,khieu:true,npc:true,relay:false},
    npc:{ln:{cyc:-1,sends:[]},tt:{start:2,cyc:0,fired:new Set()}},events:[]};
  return W;
}
const fidOf=r=>r.loud||r.knock?'coc':'tron';
export const dc={
  speak(W,id,t,{loud=false,by='player'}={}){const r=G.send(W.field,id,t,{loud,knock:by==='ThachTam'});r.by=by;r.pp=by==='player';r.stone=id;r.fid=fidOf(r);
    if(W.field.cracks.has(id))W.stones[id].cracked=true;W.events.push({type:by==='ThachTam'?'go':'noi',stone:id,t,loud,by});return [r];},
  move(){return false;},
  hoa(W,t){return t;},
  tick(W,now){
    const N=W.npc,acts=[];
    const c=Math.floor((now-1)/11);if(c>N.ln.cyc&&now>=1){N.ln.cyc=c;const t0=1+c*11;N.ln.sends=[['VT4',t0],['VT5',t0+1]].map(([id,t])=>({id,t,done:false}));}
    for(const s of N.ln.sends)if(!s.done&&now>=s.t){s.done=true;dc.speak(W,s.id,s.t,{by:'LacNhi'});}
    const T=N.tt,len=4.6+[3.2,.8,5.5,2.1,4.4,1.3][T.cyc%6];if(now>=T.start+len){T.start+=len;T.cyc++;}
    if(T.start<=now)for(const b of G.NHIP_HO_THACH){const k=T.cyc+':'+b.stone,tb=T.start+b.t;if(now>=tb&&!T.fired.has(k)){T.fired.add(k);dc.speak(W,b.stone,tb,{by:'ThachTam'});}}
    const evs=[];
    for(const e of G.update(W.field,now)){
      if(e.type==='return'){const r=e.send;evs.push({type:'return',send:r,t:r.tReturn,stone:r.stone});}
      else{const mem=e.members.map(id=>W.field.sends.find(s=>s.id===id));
        const ev={...e,stones:mem.map(r=>r.stone),by:mem.map(r=>r.by),pp:mem.some(r=>r.pp)};evs.push(ev);
        if(e.type==='converge'){G.grow(W.field,e);if(e.cluster==='K')evs.push({type:'tach',stone:'K1',piece:null,t:e.t,block:true});
          if(ev.pp&&mem.some(r=>r.stone==='VT4'||r.stone==='VT5'))acts.push({who:'LacNhi',act:'quayNhin',t:e.t});}}
    }
    for(const id of W.field.cracks)if(!W.stones[id].cracked){W.stones[id].cracked=true;evs.push({type:'nut',stone:id,t:now});}
    W.t=now;W.events.push(...evs);const from=W._seen??0;W._seen=W.events.length;return {evs:W.events.slice(from),acts};
  },
  held(W,id,now){return W.field.sends.filter(r=>r.stone===id&&r.state==='held').map(r=>({id:r.id,remain:r.tReturn-now,D:W.stones[id].D,fid:fidOf(r),src:r.by}));}
};
