// GP01 · Luồng C — Ánh xạ kết quả solve() của rig V3 (gr02 tt3.js, chỉ import) sang biến đổi từng lớp ảnh.
// KHÔNG phụ thuộc DOM. Đây là "bộ nạp lớp tối thiểu" dùng làm vật thử cho đo kết xuất/ánh sáng;
// công cụ lắp ráp và định dạng cấu hình nhân vật chính thức thuộc Luồng B.
const J=o=>({x:o.jx??o.x,y:o.jy??o.y});
const ang=(a,b)=>Math.atan2(b.y-a.y,b.x-a.x);

// Thứ tự vẽ khớp draw3 (PRODUCTION_PACK mục 2). far: lớp xa (tối hơn một bậc).
export const ORDER=['thigh_f','shin_f','foot_f','upperArm_f','foreArm_f','chisel','hand_f','spine1','spine2','sash','thigh_n','shin_n','foot_n','neck','head','upperArm_n','foreArm_n','hammer','hand_n'];

// Trả về {id: {x,y,a}} — gốc (pivot) của lớp tại khớp cha và góc xương (rad, toạ độ màn hình y xuống).
export function boneXforms(S){
  const o={};const put=(id,p,a)=>{o[id]={x:p.x,y:p.y,a};};
  const kB=J(S.legB),kF=J(S.legF),eF=J(S.armF),eN=J(S.armN);
  // hông của IK chân lệch ±0,35·hipW so với S.hip (solve gọi ik2 từ đó) — gắn đùi vào S.hip sẽ lệch khớp gối
  const hw=S.B.hipW*.35,hF={x:S.hip.x+hw,y:S.hip.y},hB={x:S.hip.x-hw,y:S.hip.y};
  put('thigh_f',hB,ang(hB,kB));put('shin_f',kB,ang(kB,S.bFo.ankle));put('foot_f',S.bFo.ankle,ang(S.bFo.heel,S.bFo.toe));
  put('thigh_n',hF,ang(hF,kF));put('shin_n',kF,ang(kF,S.fFo.ankle));put('foot_n',S.fFo.ankle,ang(S.fFo.heel,S.fFo.toe));
  put('upperArm_f',S.shF,ang(S.shF,eF));put('foreArm_f',eF,ang(eF,S.fh));
  put('hand_f',S.fh,S.chiselHeld?ang(S.fh,S.tip):0);
  put('upperArm_n',S.shN,ang(S.shN,eN));put('foreArm_n',eN,ang(eN,S.nh));put('hand_n',S.nh,ang(S.nh,S.hh));
  put('spine1',S.hip,ang(S.hip,S.s1));put('spine2',S.s1,ang(S.s1,S.chest));put('sash',S.hip,ang(S.hip,S.s1));
  put('neck',S.chest,ang(S.chest,S.neck));put('head',S.head,S.headA*.55+.1);
  put('hammer',S.nh,S.ha);put('chisel',S.butt,ang(S.butt,S.tip));
  o.chisel.hidden=!(S.p.chisel>.5);
  return o;
}

// Góc chênh nhỏ nhất giữa hai góc (rad), trong [0, π].
export const angDiff=(a,b)=>Math.abs(((a-b+3*Math.PI)%(2*Math.PI))-Math.PI);
