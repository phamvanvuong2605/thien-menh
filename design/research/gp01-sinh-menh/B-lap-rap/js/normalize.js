// Chuẩn hóa một bộ phận cắt từ nguồn (model sheet hoặc ảnh bộ phận rời) về lớp dùng được cho rig.
// Thuần hình học (không DOM) — phần vẽ dùng ma trận trả về. Chỉ tỷ lệ ĐỀU: không bao giờ kéo méo tranh.
// conv 'axis': xoay để pivot → khớp con nằm ngang, đặt vào khung chuẩn (spec.w × spec.h) tại pivot chuẩn.
// conv 'rest': giữ hướng như trong tranh; khung = hộp bao của vùng cắt + lề; trục ảnh tự suy từ pivot → khớp con.
// sheetPxPerUnit: dùng cho bộ phận không có khớp con (đầu, bàn tay, bàn chân) — lấy trung vị từ các chi đã cắt.
export function normalizePlan({pivot,child,poly,srcW,srcH,spec,ppu=4,conv='rest',sheetPxPerUnit=null,margin=4}){
  const specD=spec.child?Math.hypot(spec.child[0]-spec.pivot[0],spec.child[1]-spec.pivot[1])/ppu:null; // đơn vị thế giới
  let s,ang=0;
  if(child&&specD){const d=Math.hypot(child[0]-pivot[0],child[1]-pivot[1]);s=specD*ppu/d;ang=Math.atan2(child[1]-pivot[1],child[0]-pivot[0]);}
  else if(sheetPxPerUnit)s=ppu/sheetPxPerUnit;else s=1;
  const pts=poly&&poly.length>=3?poly:[[0,0],[srcW,0],[srcW,srcH],[0,srcH]];
  let M,W,H,outPivot;
  if(conv==='axis'){const c=Math.cos(-ang),n=Math.sin(-ang);W=spec.w;H=spec.h;outPivot=[...spec.pivot];
    // M: nguồn → đích = T(pivot chuẩn) · S(s) · R(−ang) · T(−pivot)
    const a=s*c,b=s*n,cc=-s*n,d=s*c;M=[a,b,cc,d,outPivot[0]-(a*pivot[0]+cc*pivot[1]),outPivot[1]-(b*pivot[0]+d*pivot[1])];}
  else{let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;for(const [x,y] of pts){x0=Math.min(x0,x);y0=Math.min(y0,y);x1=Math.max(x1,x);y1=Math.max(y1,y);}
    W=Math.ceil((x1-x0)*s+2*margin);H=Math.ceil((y1-y0)*s+2*margin);M=[s,0,0,s,margin-x0*s,margin-y0*s];}
  const ap=([x,y])=>[+(M[0]*x+M[2]*y+M[4]).toFixed(2),+(M[1]*x+M[3]*y+M[5]).toFixed(2)];
  // phần vùng cắt rơi ra ngoài khung đích (chỉ xảy ra ở 'axis' khi tranh to hơn khung chuẩn)
  const tp=pts.map(ap),out=tp.filter(([x,y])=>x<0||y<0||x>W||y>H).length/tp.length;
  return {M,width:W,height:H,pivot:ap(pivot),child:child?ap(child):null,scale:s,axisDeg:+(ang*180/Math.PI).toFixed(1),outsideFrac:out,specDist:specD};
}
// Tỷ lệ cơ thể: mỗi chi cắt từ cùng một model sheet cho ra "px trên sheet mỗi đơn vị rig". Nếu tranh đúng tỷ lệ rig,
// mọi chi cho cùng một số. Lệch so với trung vị = chi đó dài/ngắn hơn rig (hoặc pivot đặt sai).
export function proportionReport(cuts,{tol=.08}={}){
  const rows=cuts.filter(c=>c.sheetDist&&c.specDist).map(c=>({part:c.part,pxPerUnit:c.sheetDist/c.specDist}));
  if(rows.length<2)return {median:rows[0]?.pxPerUnit??null,rows:rows.map(r=>({...r,dev:0,bad:false}))};
  const sorted=rows.map(r=>r.pxPerUnit).sort((a,b)=>a-b),med=sorted[sorted.length>>1];
  return {median:med,rows:rows.map(r=>({...r,dev:r.pxPerUnit/med-1,bad:Math.abs(r.pxPerUnit/med-1)>tol}))};
}
