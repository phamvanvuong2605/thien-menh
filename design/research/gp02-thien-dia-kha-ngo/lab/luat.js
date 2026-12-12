// GP02 · Lõi luật thuần của Vách Thợ (không DOM, không âm thanh). Kiểm thử: tests/luat.test.js.
// Đơn vị thời gian: giây; 1 nhịp = NHIP giây. Một dãy hốc (slot) nằm dọc gờ đá; khoảng cách = |i − j|.
//
// Chỉ dùng các luật đã có ở CR01/WORLD_CREATION_HANDOVER, cộng một hệ quả suy ra (L-Lan, đánh dấu [SUY RA]):
//  L1 Trễ    tReturn = tSend + D. Không gì đổi được D: âm lượng, sương, ai gửi, phiến bị dời hay bị tách.
//  L2 Khẽ    Độ lớn r chỉ đổi ĐỘ TRỌN của tiếng về: r=1 trọn, r=2 mờ, r≥3 "cộc" và phiến nứt (phiến vân thì tách).
//  L3 Một Lần Mỗi tiếng về một lần, ở chính phiến đã giữ nó.
//  L5 Sương  Tiếng phát ra trong sương không vào được đá. Tiếng về trong sương vẫn về đúng giờ.
//  L7 Hợp    Những tiếng về từ các phiến gần nhau, lệch nhau ≤ τ, chồng thành một tiếng lớn k (k = số tiếng).
//  L-Lan [SUY RA từ "đá giữ mọi âm thanh" + Toái Chung Dạ "tiếng sập lọt vào mọi phiến"]:
//            một tiếng độ lớn s lọt vào những phiến cách nó d hốc với độ lớn s − d (nếu > 0).
//            Lời khẽ (s=1) chỉ vào phiến được nói vào. Một tiếng về lẻ (s=1) chỉ để nghe, không lọt vào phiến nào.
//            Một lần hợp k ≥ 2 đủ lớn để lọt sang phiến bên cạnh: tiếng được CHUYỀN.
//  L-Đầy [SUY RA từ L2 "tiếng to thì đá giữ được càng ít"]: một phiến đang giữ một tiếng mà nhận thêm tiếng khác
//            thì mọi tiếng trong nó đều về mờ. Lời trọn đòi hỏi mỗi phiến chỉ giữ một điều một lúc.
//  Gộp      Hai tiếng vào cùng một phiến ở cùng một khoảnh khắc là một tiếng (độ lớn cộng lại). Nhờ vậy số tiếng bị chặn trên.
//
// Bất biến: D nhỏ nhất > τ + LOOKAHEAD, nên một nhóm đã chốt không thể có thêm thành viên đến muộn.

export const NHIP=1.0, TAU=.35, NEAR=2.2, LOOKAHEAD=.08, LINK=2, KHIEU_HOLD=1.2, DEN_TAI=8;
const EPS=1e-6;
export const fidelityOf=(r,cracked,hard)=>hard||cracked||r>=3?'coc':r===2?'mo':'tron';

export function createWorld(cfg){
  const W={t:0,tau:cfg.tau??TAU,link:cfg.link??LINK,relay:cfg.relay!==false,day:cfg.day!==false,nSlots:cfg.slots,
    stones:{},slotOf:Array(cfg.slots).fill(null),sends:[],events:[],nextId:1,
    drips:(cfg.drips||[]).map(d=>({...d,next:d.phase})),
    mist:new Set(cfg.mist||[]),mistClear:{},denTai:-1,hooks:{}};
  for(const s of cfg.stones)addStone(W,s);
  const dMin=Math.min(...Object.values(W.stones).map(s=>s.D));
  if(!(dMin>W.tau+LOOKAHEAD))throw Error('Bất biến: D nhỏ nhất phải > τ + LOOKAHEAD');
  return W;
}
export function addStone(W,s){
  if(W.slotOf[s.slot]!=null)throw Error('Hốc '+s.slot+' đã có đá');
  W.stones[s.id]={loose:false,van:false,cracked:false,name:s.id,...s};W.slotOf[s.slot]=s.id;return W.stones[s.id];
}
export const inMist=(W,slot,t)=>W.mist.has(slot)&&!((W.mistClear[slot]??-1)>t);

// Một tiếng (độ lớn r) đi vào một phiến ở thời điểm t.
function enter(W,id,r,t,src,away=0,hard=false,pp=false){
  const s=W.stones[id];
  if(inMist(W,s.slot,t)){const ev={type:'nuot',stone:id,t,src};W.events.push(ev);return null;}
  // Gộp: cùng phiến, cùng khoảnh khắc
  const same=W.sends.find(x=>x.stone===id&&x.state==='held'&&Math.abs(x.tSend-t)<EPS);
  if(same){same.r+=r;same.src=same.src+'+'+src;same.hard=same.hard||hard;same.pp=same.pp||pp;}
  const rec=same||{id:W.nextId++,stone:id,tSend:t,tReturn:t+s.D,r,src,hard,pp,state:'held',group:null};
  if(!same)W.sends.push(rec);
  if(rec.r>=3&&!s.cracked&&!rec.strained){rec.strained=true;strain(W,id,t,away);}
  rec.fid=fidelityOf(rec.r,s.cracked,rec.hard);
  if(W.day){const others=W.sends.filter(x=>x!==rec&&x.stone===id&&x.state==='held'&&x.group===null);
    if(others.length){for(const x of [rec,...others])if(x.fid==='tron'){x.fid='mo';x.day=true;}}}
  return rec;
}
// Phiến chịu tiếng quá lớn: phiến vân tách theo vân thành hai mảnh cùng D (L1); phiến thường nứt vĩnh viễn.
function strain(W,id,t,away=0){
  const s=W.stones[id];
  if(s.block){W.events.push({type:'tach',stone:id,piece:null,t});return;} // khối của thợ: một phiến mỏng rơi khỏi gờ
  if(s.van){
    const order=away>0?[s.slot+1,s.slot-1]:[s.slot-1,s.slot+1];
    const free=order.find(i=>i>=0&&i<W.nSlots&&W.slotOf[i]==null);
    if(free!=null){
      s.van=false;const pid=id+'·';
      addStone(W,{id:pid,name:s.name+' (mảnh)',D:s.D,slot:free,loose:true,van:false,piece:true});
      W.events.push({type:'tach',stone:id,piece:pid,slot:free,t});return;
    }
  }
  s.cracked=true;W.events.push({type:'nut',stone:id,t});
}
// Một tiếng phát ra ở hốc `slot` với độ lớn s lan theo L-Lan. exclude: những phiến không nhận (đang phát).
export function emit(W,slot,s,t,src,{exclude=[],pp=false}={}){
  const got=[];
  for(const [id,st] of Object.entries(W.stones)){
    if(exclude.includes(id))continue;
    const d=Math.abs(st.slot-slot),r=s-d;if(r<1)continue;
    const rec=enter(W,id,r,t,src,Math.sign(st.slot-slot),false,pp);if(rec)got.push({id,r});
  }
  return got;
}
// Người chơi (hoặc NPC) nói vào một phiến. loud = khiếu (độ lớn 3). Lời phát ra trong sương không tới đá.
// knock = nhát đục của thợ: độ lớn 1, nhưng là tiếng gõ đá nên về thành "cộc" (không phải lời).
export function speak(W,id,t,{loud=false,knock=false,by='player'}={}){
  const s=W.stones[id];if(!s)throw Error('Không có phiến '+id);
  const ev={type:knock?'go':'noi',stone:id,t,loud,by};W.events.push(ev);
  if(inMist(W,s.slot,t)){W.events.push({type:'nuot',stone:id,t,src:by});return [];}
  const pp=by==='player';
  if(!loud)return [enter(W,id,1,t,by,0,knock,pp)].filter(Boolean);
  return emit(W,s.slot,3,t,by,{pp});
}
// Dời một phiến rời sang hốc trống. Tiếng đang nằm trong đá đi theo đá (vẫn về đúng t + D, ở chỗ mới).
export function move(W,id,slot,t){
  const s=W.stones[id];
  if(!s||!s.loose||slot<0||slot>=W.nSlots||W.slotOf[slot]!=null)return false;
  W.slotOf[s.slot]=null;s.slot=slot;W.slotOf[slot]=id;s.touched=true;W.events.push({type:'doi',stone:id,slot,t});return true;
}
// Hòa tiếng (phương án A): nếu người chơi cất lời trong lúc một tiếng đang ngân gần đó, lời được neo vào đúng
// khoảnh khắc của tiếng ấy. Trả về thời điểm gửi đã neo, hoặc tInput nếu không có tiếng nào để hòa.
export function hoaTieng(W,tInput,{before=.12,after=.55}={}){
  let best=null;
  for(const e of W.events){const tt=e.type==='return'?e.t:e.type==='giot'?e.t:null;if(tt==null)continue;
    if(tInput>=tt-before&&tInput<=tt+after&&(!best||Math.abs(tInput-tt)<Math.abs(tInput-best)))best=tt;}
  return best??tInput;
}

// Gọi đều đặn với thời điểm hiện tại. Trả về các sự kiện mới:
//  giot · return{send} · converge{k,t,spread,members,stones,kind} · near · lan{got} · tach · nut · nuot · denTai · sangSuong
export function step(W,now){
  const from=W._seen??0; // trả cả những sự kiện sinh ra giữa hai lần step (lời nói, dời đá, nứt do khiếu)
  // 0. giọt nước rơi đúng chu kỳ
  for(const d of W.drips){while(d.next<=now+EPS){const t=d.next;d.next+=d.period;
    const id=W.slotOf[d.slot];W.events.push({type:'giot',drip:d.id,slot:d.slot,t,stone:id});
    if(id)enter(W,id,1,t,'giot',0,false,!!W.stones[id].touched);}}
  // 1. chốt nhóm cho những tiếng sắp về
  const pend=()=>W.sends.filter(r=>r.state==='held'&&r.group===null);
  for(const first of pend().filter(r=>r.tReturn-now<=LOOKAHEAD).sort((a,b)=>a.tReturn-b.tReturn||a.id-b.id)){
    if(first.group!==null)continue;
    const cand=pend().filter(r=>r!==first&&r.tReturn>=first.tReturn-EPS&&r.tReturn-first.tReturn<=W.tau*NEAR+EPS);
    const tight=connected(W,first,cand.filter(r=>r.tReturn-first.tReturn<=W.tau+EPS));
    const gid=W.nextId++;
    if(tight.length>=2){
      tight.forEach(r=>r.group=gid);
      const k=tight.length,t=tight.reduce((a,r)=>a+r.tReturn,0)/k,spread=tight[k-1].tReturn-tight[0].tReturn;
      const fids=tight.map(r=>r.fid),kind=fids.every(f=>f==='tron')?'thinh':fids.some(f=>f==='coc')?'khieu':'hon';
      const stones=[...new Set(tight.map(r=>r.stone))];
      const pp=tight.some(r=>r.pp);
      const ev={type:'converge',gid,k,t,spread,members:tight.map(r=>r.id),stones,kind,by:tight.map(r=>r.src),pp};
      W.events.push(ev);
      // hiện tượng theo k và kiểu
      if(kind==='thinh'&&k>=3){W.denTai=Math.max(W.denTai,t+DEN_TAI*NHIP);W.events.push({type:'denTai',t,until:W.denTai,stones});}
      if(k>=3){const c=stones.map(id=>W.stones[id].slot),lo=Math.min(...c)-(k-2),hi=Math.max(...c)+(k-2);let any=false;
        for(let i=lo;i<=hi;i++)if(W.mist.has(i)){W.mistClear[i]=Math.max(W.mistClear[i]??-1,t+(k>=4?6:3)*NHIP);any=true;}
        if(any)W.events.push({type:'sangSuong',t,lo,hi,until:t+(k>=4?6:3)*NHIP});}
      // chuyền: tiếng hợp lọt sang phiến lân cận (L-Lan). Mỗi phiến lân cận nhận từ thành viên gần nó nhất.
      if(W.relay){const got=[];
        for(const [id,st] of Object.entries(W.stones)){if(stones.includes(id))continue;
          const d=Math.min(...stones.map(m=>Math.abs(W.stones[m].slot-st.slot))),r=k-d;if(r<1)continue;
          const away=Math.sign(st.slot-W.stones[stones[0]].slot); // mảnh tách văng ra xa tâm hợp
          const rec=enter(W,id,r,t,'hop'+gid,away,false,pp);if(rec)got.push({id,r,fid:rec.fid});}
        if(got.length)W.events.push({type:'lan',gid,t,got});}
    }else{
      // gần hợp: chỉ là thông tin (chập chờn). Không giữ tiếng thứ hai lại, để nó còn hợp được với nhóm của nó.
      const near=connected(W,first,cand);first.group=0;
      if(near.length>=2){const m=near.slice(0,2);
        W.events.push({type:'near',gid,k:2,pp:m.some(r=>r.pp),t:(m[0].tReturn+m[1].tReturn)/2,spread:m[1].tReturn-m[0].tReturn,members:m.map(r=>r.id),stones:m.map(r=>r.stone)});}
    }
  }
  // 2. phát những tiếng đến hạn
  for(const r of W.sends)if(r.state==='held'&&now+EPS>=r.tReturn){r.state='returned';
    W.events.push({type:'return',send:r,t:r.tReturn,stone:r.stone,muted:inMist(W,W.stones[r.stone].slot,r.tReturn)});}
  W.t=now;W._seen=W.events.length;
  return W.events.slice(from);
}
// Nhóm liên thông theo khoảng cách hốc ≤ LINK, xuất phát từ `first`.
function connected(W,first,cand){
  const out=[first],q=[first],rest=new Set(cand),used=new Set([first.stone]);
  while(q.length){const a=q.shift();for(const b of [...rest]){
    if(used.has(b.stone)){rest.delete(b);continue;}
    if(Math.abs(W.stones[a.stone].slot-W.stones[b.stone].slot)<=W.link){rest.delete(b);used.add(b.stone);out.push(b);q.push(b);}}}
  return out.sort((a,b)=>a.tReturn-b.tReturn||a.id-b.id);
}
// Tiếng đang nằm trong một phiến (để vẽ mống mắt, hoặc để Đèn tai đọc nội dung).
export const held=(W,id,now)=>W.sends.filter(r=>r.stone===id&&r.state==='held').map(r=>({id:r.id,remain:r.tReturn-now,D:W.stones[id].D,fid:r.fid,src:r.src}));
// Dự liệu thuần: chạy bản sao thế giới tới `until` mà không đụng bản thật (dùng cho bộ giải và kiểm thử).
export function clone(W){const C=structuredClone({...W,hooks:null,mist:[...W.mist]});C.mist=new Set(C.mist);C.hooks={};return C;}
export function run(W,until,dt=1/60){const evs=[];for(let t=W.t;t<=until+EPS;t+=dt)evs.push(...step(W,Math.min(t,until)));return evs;}
