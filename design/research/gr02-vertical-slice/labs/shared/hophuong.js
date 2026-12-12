// Logic Hợp Hưởng — thuần, không DOM, không âm thanh. Kiểm thử bằng node (tests/hophuong.test.js).
// Đơn vị thời gian: giây trên đồng hồ âm thanh. 1 nhịp = NHIP giây.
//
// Bất biến (MUST):
//  1. tReturn = tSend + D[stone]. Không tham số nào khác được phép đổi tReturn (Luật Trễ).
//  2. Âm lượng (loud) không đổi tReturn; chỉ đổi loại tiếng về và có thể làm nứt (Luật Khẽ).
//  3. D_min của mọi phiến > tau + LOOKAHEAD, để một nhóm hợp đã chốt không thể có thêm thành viên đến muộn.
//  4. Độ trễ đầu ra của thiết bị (outputLatency) cộng đều vào mọi tiếng nên không đổi kết quả hợp.

export const NHIP=1.0;
export const TAU={chuan:.35,dauNhip:.9}; // ngưỡng hợp (giây). 0,35 ≈ 0,8 × thời gian nở (BLOOM=0,45)
export const NEAR=2.2;                    // trong (tau, NEAR*tau] là "gần hợp": có nhịp phách, chưa thành hiện tượng
export const LOOKAHEAD=.08;               // chốt nhóm trước tiếng đầu tiên chừng này giây để kịp lập lịch âm thanh

export function createField(stones,{tau=TAU.chuan,maxK=2}={}){
  const dMin=Math.min(...stones.map(s=>s.D));
  if(!(dMin>tau+LOOKAHEAD))throw Error('Bất biến 3 bị vi phạm: D_min phải > tau + LOOKAHEAD');
  return {stones:Object.fromEntries(stones.map(s=>[s.id,{...s}])),tau,maxK,sends:[],events:[],cracks:new Set(),nextId:1};
}

// Gửi một tiếng. tInput là thời điểm thao tác của người chơi trên đồng hồ âm thanh,
// đã trừ ước lượng độ trễ đầu vào nếu có. quantize: lượng tử hóa theo nửa nhịp (chế độ "Nhịp thở dẫn").
export function send(field,stoneId,tInput,{loud=false,quantize=0,knock=false}={}){
  const s=field.stones[stoneId];if(!s)throw Error('Không có phiến '+stoneId);
  const tSend=quantize?Math.round(tInput/quantize)*quantize:tInput;
  const rec={id:field.nextId++,stone:stoneId,cluster:s.cluster,tSend,tReturn:tSend+s.D,loud,knock,state:'held',group:null};
  field.sends.push(rec);
  if(loud&&!knock&&s.cluster!=='K')field.cracks.add(stoneId);
  return rec;
}

// Gọi đều đặn (mỗi khung hình) với thời điểm hiện tại. Trả về các sự kiện mới:
//  {type:'return', send}              — một tiếng về (đúng tReturn)
//  {type:'converge', cluster,k,t,spread,members,kind} — một nhóm hợp (chốt trước LOOKAHEAD)
//  {type:'near', cluster,k,t,spread,members}         — gần hợp (phách, không hiện tượng)
export function update(field,now){
  const out=[];
  // 1. chốt nhóm cho những tiếng sắp về
  const pending=field.sends.filter(r=>r.state==='held'&&r.group===null&&r.tReturn-now<=LOOKAHEAD);
  for(const first of pending.sort((a,b)=>a.tReturn-b.tReturn)){
    if(first.group!==null)continue;
    const near=field.tau*NEAR;
    const mates=field.sends.filter(r=>r.state==='held'&&r.group===null&&r.cluster&&r.cluster===first.cluster&&r.tReturn>=first.tReturn&&r.tReturn-first.tReturn<=near)
      .sort((a,b)=>a.tReturn-b.tReturn);
    if(mates.length<2){first.group=0;continue;}
    // nhóm khít nhất bắt đầu từ first: mọi phần tử trong [first, first+tau]
    const tight=mates.filter(r=>r.tReturn-first.tReturn<=field.tau);
    const gid=field.nextId++;
    if(tight.length>=2){
      // Trần tu vi (maxK) là của NGƯỜI CHƠI; nhịp gõ của thợ (knock) không bị giới hạn bởi nó.
      const npcOnly=tight.every(r=>r.knock);
      const k=npcOnly?tight.length:Math.min(tight.length,field.maxK),members=tight.slice(0,k);
      const spread=members[members.length-1].tReturn-members[0].tReturn;
      const t=members.reduce((a,r)=>a+r.tReturn,0)/members.length;
      const allLoud=members.every(r=>r.loud||r.knock),allSoft=members.every(r=>!r.loud&&!r.knock);
      const kind=allSoft?'thinh':allLoud?'khieu':'hon';
      members.forEach(r=>r.group=gid);
      const ev={type:'converge',cluster:first.cluster,k,t,spread,members:members.map(r=>r.id),kind,capped:tight.length>k};
      field.events.push(ev);out.push(ev);
    }else{
      const members=mates.slice(0,2);members.forEach(r=>r.group=gid);
      const spread=members[1].tReturn-members[0].tReturn;
      const ev={type:'near',cluster:first.cluster,k:members.length,t:(members[0].tReturn+members[1].tReturn)/2,spread,members:members.map(r=>r.id)};
      field.events.push(ev);out.push(ev);
    }
  }
  // 2. phát các tiếng đến hạn
  for(const r of field.sends){
    if(r.state==='held'&&now>=r.tReturn){
      r.state='returned';
      const ev={type:'return',send:r};
      // Khiếu vào cụm vân K: nếu là thành viên của một lần hợp khiếu thì đá tách theo vân (không tính nứt),
      // ngược lại phiến nứt như mọi phiến khác.
      if(r.loud&&!r.knock&&r.cluster==='K'){
        const g=field.events.find(e=>e.type==='converge'&&e.members.includes(r.id));
        if(!(g&&g.kind==='khieu'))field.cracks.add(r.stone);
      }
      field.events.push(ev);out.push(ev);
    }
  }
  return out;
}

// Thời gian còn lại (giây) của các tiếng đang nằm trong một phiến — dùng để vẽ "mống mắt" co lại.
export function held(field,stoneId,now){
  return field.sends.filter(r=>r.stone===stoneId&&r.state==='held').map(r=>({id:r.id,remain:r.tReturn-now,D:field.stones[stoneId].D,loud:r.loud}));
}

// Tu vi của lát cắt: số tiếng tối đa có thể hợp, tăng theo lần hợp thành công (không theo thời gian ngồi).
export function grow(field,ev){
  if(ev.type==='converge'&&ev.kind==='thinh'&&ev.k>=field.maxK&&field.maxK<4){field.maxK++;return true;}
  return false;
}

// Bộ phiến chuẩn của lát cắt (nhịp). Giữ đồng bộ với INTERACTION_AND_GAMEPLAY_SPEC.md.
export const VACH_THO_STONES=[
  {id:'TS', name:'Phiến dạy học',D:3,  cluster:null, f0:466},
  {id:'VT1',name:'Gốc sung',     D:8,  cluster:'V',  f0:330},
  {id:'VT2',name:'Đá mắt',       D:5,  cluster:'V',  f0:392},
  {id:'VT3',name:'Đá lưng',      D:3,  cluster:'V',  f0:440},
  {id:'VT4',name:'Sỏi trả lời',  D:2,  cluster:'L',  f0:587},
  {id:'VT5',name:'Đá tai mèo',   D:4,  cluster:'L',  f0:523},
  {id:'K1', name:'Vân một',      D:4,  cluster:'K',  f0:262},
  {id:'K2', name:'Vân hai',      D:3.5,cluster:'K',  f0:262},
  {id:'K3', name:'Vân ba',       D:3,  cluster:'K',  f0:262},
  {id:'K4', name:'Vân bốn',      D:1.5,cluster:'K',  f0:262}
];
// Nhịp truyền đời của họ Thạch: ba nhanh, một chậm. Hội tụ ở nhịp 4.
export const NHIP_HO_THACH=[{stone:'K1',t:0},{stone:'K2',t:.5},{stone:'K3',t:1},{stone:'K4',t:2.5}];
