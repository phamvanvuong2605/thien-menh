// Bộ chuyển rig → xương. Một "xương" là {x, y, a, len}: gốc (khớp cha) trong toạ độ thế giới, góc (radian) và chiều dài.
// Thuần, không DOM. Rig khác chỉ cần viết một hàm tương tự để dùng lại cùng cấu hình lắp ráp.
const seg=(a,b)=>({x:a.x,y:a.y,a:Math.atan2(b.y-a.y,b.x-a.x),len:Math.hypot(b.x-a.x,b.y-a.y)});
const at=(o,a,len)=>({x:o.x,y:o.y,a,len});

// S: kết quả solve() của Thạch Tam V3 (gr02 labs/shared/tt3.js). Không sửa S.
export function bonesFromV3(S){
  const B=S.B,J=o=>({x:o.jx,y:o.jy});
  const hipN={x:S.hip.x+B.hipW*.35,y:S.hip.y},hipF={x:S.hip.x-B.hipW*.35,y:S.hip.y}; // gốc IK của hai chân (khớp với solve)
  return {
    spine1:seg(S.hip,S.s1), spine2:seg(S.s1,S.chest), neck:seg(S.chest,S.neck),
    head:at(S.neck,S.headA*.55+.1,B.head*2.3), // đầu vẽ đứng, mặt hướng +x; góc như drawHead của V3
    upperArm_n:seg(S.shN,J(S.armN)), foreArm_n:seg(J(S.armN),S.nh), hand_n:at(S.nh,Math.atan2(S.hh.y-S.nh.y,S.hh.x-S.nh.x),B.hand*2),
    hammer:at(S.nh,S.ha,24),
    upperArm_f:seg(S.shF,J(S.armF)), foreArm_f:seg(J(S.armF),S.fh),
    hand_f:at(S.fh,S.chiselHeld?Math.atan2(S.tip.y-S.fh.y,S.tip.x-S.fh.x):0,B.hand*2),
    chisel:seg(S.butt,S.tip),
    thigh_n:seg(hipN,J(S.legF)), shin_n:seg(J(S.legF),S.fFo.ankle), foot_n:seg(S.fFo.ankle,S.fFo.toe),
    thigh_f:seg(hipF,J(S.legB)), shin_f:seg(J(S.legB),S.bFo.ankle), foot_f:seg(S.bFo.ankle,S.bFo.toe)
  };
}
// Cặp khớp để đo khe hở / chồng lấp: [tên, bộ phận cha, bộ phận con, xương con (gốc = vị trí khớp)]
export const JOINTS=[
  ['eo','belly','chest','spine2'],['cổ dưới','chest','neck','neck'],['cổ trên','neck','head','head'],
  ['vai gần','chest','upperarm_n','upperArm_n'],['khuỷu gần','upperarm_n','forearm_n','foreArm_n'],['cổ tay gần','forearm_n','hand_n_grip','hand_n'],
  ['vai xa','chest','upperarm_f','upperArm_f'],['khuỷu xa','upperarm_f','forearm_f','foreArm_f'],['cổ tay xa','forearm_f','hand_f_chisel','hand_f'],
  ['hông gần','belly','thigh_n','thigh_n'],['gối gần','thigh_n','shin_n','shin_n'],['cổ chân gần','shin_n','foot_n','foot_n'],
  ['hông xa','belly','thigh_f','thigh_f'],['gối xa','thigh_f','shin_f','shin_f'],['cổ chân xa','shin_f','foot_f','foot_f']];
