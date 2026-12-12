// GP02 · Bố trí gờ đá Vách Thợ cho từng phương án + hai NPC dùng chung luật. Thuần, không DOM.
// Không mở rộng Vãn Thanh Cốc: mọi thứ nằm trên một gờ của Vách Thợ, cùng Lạc Nhi và Thạch Tam của GR02.
import {createWorld,speak,step} from './luat.js';

// Hốc 0–1: hai phiến của Lạc Nhi. Hốc 2–10: gờ có hốc trống. Hốc 11: khối đá của thợ. Hốc 12–15: bốn dải vân Thạch Tam đục.
export const SLOTS=16;
const LN=[{id:'SOI',name:'Sỏi trả lời',D:2,slot:0,f0:587},{id:'TAIMEO',name:'Đá tai mèo',D:4,slot:1,f0:523}];
const TT=[{id:'KHOI',name:'Khối đá của thợ',D:9.5,slot:11,van:true,f0:220,block:true},
  {id:'K1',name:'Vân một',D:4,slot:12,f0:262},{id:'K2',name:'Vân hai',D:3.5,slot:13,f0:262},
  {id:'K3',name:'Vân ba',D:3,slot:14,f0:262},{id:'K4',name:'Vân bốn',D:1.5,slot:15,f0:262}];
// Đá mau rời: loại đá thợ bỏ lại. Số đường vân trên mặt đá = D (L1: "độ trễ do mật độ vân đá quyết định").
const LOOSE=[
  {id:'LUNG',name:'Đá lưng',D:3,slot:4,f0:440},
  {id:'MAT',name:'Đá mắt',D:5,slot:7,f0:392},
  {id:'GOC',name:'Gốc sung',D:8,slot:2,f0:330},
  {id:'BAC',name:'Đá bạc',D:6,slot:8,f0:349},
  {id:'VAN',name:'Đá vân',D:3,slot:9,van:true,f0:415}];
const DRIPS=[{id:'G1',slot:4,period:4,phase:1},{id:'G2',slot:6,period:6,phase:3}];

export const PHUONG_AN={
  master:{ten:'Master Lab',moTa:'Nói, xếp đá, giọt nước, tiếng chuyền, Khiếu và Thính',
    stones:[...LN,...LOOSE.map(s=>({...s,loose:true})),...TT],drips:DRIPS,relay:true,voice:true,hoa:true,move:true,khieu:true,npc:true,mistZone:[5,6,7,8]},
  A:{ten:'A · Hòa Tiếng',moTa:'Thực nghiệm trực tiếp theo thời gian. Đá cố định; giọt nhịp mỗi nhịp; lời neo vào tiếng đang ngân',
    stones:[...LN,{id:'GOC',name:'Gốc sung',D:8,slot:3,f0:330},{id:'MAT',name:'Đá mắt',D:5,slot:5,f0:392},{id:'LUNG',name:'Đá lưng',D:3,slot:7,f0:440},...TT],
    drips:[{id:'GN',slot:9,period:1,phase:.5}],relay:false,voice:true,hoa:true,move:false,khieu:true,npc:true},
  B:{ten:'B · Xếp Đá',moTa:'Sắp đặt và dự liệu. Không nói; chỉ dời đá dưới giọt nước và cạnh nhau',
    stones:[...LN,...LOOSE.map(s=>({...s,loose:true})),...TT],drips:DRIPS,relay:true,voice:false,hoa:false,move:true,khieu:false,npc:true},
  C:{ten:'C · Trường Sống',moTa:'Hợp Hưởng GR02 (giữ để nói, canh giờ) trong môi trường nhiều biến số: dải sương trôi, Chuông Vọng, NPC',
    stones:[...LN,{id:'GOC',name:'Gốc sung',D:8,slot:3,f0:330},{id:'MAT',name:'Đá mắt',D:5,slot:5,f0:392},{id:'LUNG',name:'Đá lưng',D:3,slot:7,f0:440},
      {id:'CHUONG',name:'Phiến Chuông Vọng',D:7,slot:9,f0:180},...TT],
    drips:DRIPS,relay:false,voice:true,hoa:false,move:false,khieu:true,npc:true,driftMist:true,chuongVong:true}
};

export function buildWorld(key,{mist=false}={}){
  const P=PHUONG_AN[key];
  const W=createWorld({slots:SLOTS,stones:P.stones,drips:P.drips,relay:P.relay,mist:mist&&P.mistZone?P.mistZone:[]});
  W.cfg=P;W.key=key;W.npc=newNpc();return W;
}

// ---- NPC: dùng đúng các hàm của người chơi (speak), không có ngoại lệ luật ----
// Lạc Nhi chơi trò "hai câu về cùng lúc" và gửi phiến ngắn trước nên thua. Cô bé có đôi tai tốt nhất thung lũng:
// nếu nghe một lần hợp ở gần (hốc ≤ 6) mà không phải của mình, lượt sau cô bé đổi thứ tự (phiến dài trước).
// Không ai nói gì. Thay đổi chỉ thấy được qua hành vi.
export const LN_CYCLE=11, LN_LINES=['…gió qua khe, khe giữ gió…','…nếu hát thật khẽ, đá có giữ không…','…sáng mai, lúc sương còn dày…','…một câu, hai câu, về cùng nhau đi…'];
// Thạch Tam: nhịp truyền đời "ba nhanh, một chậm" vào bốn dải vân; hội tụ ở nhịp 4, khối đá bên cạnh tách theo vân.
export const TT_BEATS=[{stone:'K1',t:0},{stone:'K2',t:.5},{stone:'K3',t:1},{stone:'K4',t:2.5,heavy:true}];
const TT_REST=[3.2,.8,5.5,2.1,4.4,1.3], TT_LEN=4.6;
export function newNpc(){return {ln:{cyc:-1,learned:false,heardAt:-1,laughs:0,line:0,sends:[]},tt:{start:2,cyc:0,fired:new Set(),pauseUntil:-1,look:-1,renewAt:-1}};}

export function npcStep(W,now,{onLine}={}){
  if(!W.cfg.npc)return;
  const N=W.npc;
  // Lạc Nhi
  const c=Math.floor((now-1)/LN_CYCLE);
  if(c>N.ln.cyc&&now>=1){N.ln.cyc=c;const t0=1+c*LN_CYCLE;
    const order=N.ln.learned?[['TAIMEO',0],['SOI',2]]:[['SOI',0],['TAIMEO',1]];
    N.ln.sends=order.map(([id,dt])=>({id,t:t0+dt,done:false,line:LN_LINES[(N.ln.line++)%LN_LINES.length]}));}
  for(const s of N.ln.sends)if(!s.done&&now>=s.t){s.done=true;const rec=speak(W,s.id,s.t,{by:'LacNhi'});
    if(rec[0])rec[0].line=s.line;onLine&&onLine(s);}
  // Thạch Tam
  const T=N.tt;
  if(now<T.pauseUntil){if(T.start<T.pauseUntil){T.start=T.pauseUntil;T.cyc++;}} // dừng tay nhìn; lượt kế bắt đầu sau đó
  else{
    const len=TT_LEN+TT_REST[T.cyc%TT_REST.length];
    if(now>=T.start+len){T.start+=len;T.cyc++;}
    if(T.start<=now)for(const b of TT_BEATS){const k=T.cyc+':'+b.stone,tb=T.start+b.t;
      if(now>=tb&&!T.fired.has(k)){T.fired.add(k);speak(W,b.stone,tb,{knock:true,by:'ThachTam'});}}
  }
}
// Phản ứng tự nhiên với các sự kiện đã xảy ra (gọi sau step). Trả về danh sách "cử chỉ" để lớp hình diễn.
export function npcReact(W,evs,now){
  const N=W.npc,out=[];if(!W.cfg.npc)return out;
  for(const e of evs){
    if(e.type==='converge'){
      const players=e.pp,near=e.stones.some(id=>W.stones[id]&&W.stones[id].slot<=6);
      const mine=e.stones.every(id=>id==='SOI'||id==='TAIMEO');
      if(mine){N.ln.laughs++;out.push({who:'LacNhi',act:'cuoi',t:e.t});}
      else if(players&&near&&e.kind!=='thinh')out.push({who:'LacNhi',act:'nhanMat',t:e.t}); // tiếng đục: cô bé nhăn mặt
      else if(players&&near&&!N.ln.learned){N.ln.learned=true;out.push({who:'LacNhi',act:'quayNhin',t:e.t});}
      else if(players&&e.k>=2&&W.stones[e.stones[0]]?.slot<=8)out.push({who:'LacNhi',act:'nghieng',t:e.t});
      if(players&&e.kind!=='thinh'&&e.k>=4){N.tt.pauseUntil=Math.max(N.tt.pauseUntil,e.t+4);out.push({who:'ThachTam',act:'dungTay',t:e.t});}
    }
    if(e.type==='tach'&&e.stone!=='KHOI'){N.tt.pauseUntil=Math.max(N.tt.pauseUntil,e.t+4);out.push({who:'ThachTam',act:'dungTay',t:e.t});}
    if(e.type==='noi'&&e.loud&&e.by==='player')out.push({who:'ThachTam',act:'liec',t:e.t},{who:'LacNhi',act:'giatMinh',t:e.t});
    if(e.type==='nut')out.push({who:'ThachTam',act:'liec',t:e.t});
  }
  return out;
}
// Môi trường của phương án C: dải sương trôi qua lại và Chuông Vọng (tiếng cộc của ba trăm năm trước về từ một phiến).
export function envStep(W,now){
  const P=W.cfg;
  if(P.driftMist){const c=5.5+3.5*Math.sin(now*2*Math.PI/37);W.mist=new Set([Math.round(c-1),Math.round(c),Math.round(c+1)]);}
  if(P.chuongVong){W._cv=W._cv??[6.3,19.7,31.1,44.9,52.4,67.8,79.2,93.5];
    while(W._cv.length&&W._cv[0]-.5<=now){const t=W._cv.shift();W.sends.push({id:W.nextId++,stone:'CHUONG',tSend:t-W.stones.CHUONG.D,tReturn:t,r:3,src:'chuong',hard:true,fid:'coc',state:'held',group:null,old:true});}}
}
export function tick(W,now,opts){envStep(W,now);npcStep(W,now,opts);const evs=step(W,now);return {evs,acts:npcReact(W,evs,now)};}
