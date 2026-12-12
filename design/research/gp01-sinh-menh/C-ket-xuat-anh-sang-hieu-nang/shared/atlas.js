// GP01 · Luồng C — Xếp atlas (shelf packing, sắp theo chiều cao). Phần xếp KHÔNG phụ thuộc DOM.
// pad: khoảng đệm quanh mỗi ảnh để lọc tuyến tính không "ăn" sang ảnh bên cạnh (lỗi viền khi xoay/thu nhỏ).
export function packShelves(items,{maxW=2048,pad=2,pow2=true}={}){
  const order=items.map((it,i)=>({...it,i})).sort((a,b)=>b.h-a.h||b.w-a.w);
  let x=0,y=0,shelfH=0,usedW=0;const out=new Array(items.length);
  for(const it of order){const w=it.w+pad*2,h=it.h+pad*2;
    if(w>maxW)throw new Error('ảnh rộng hơn atlas: '+(it.id||it.i));
    if(x+w>maxW){y+=shelfH;x=0;shelfH=0;}
    out[it.i]={id:it.id,x:x+pad,y:y+pad,w:it.w,h:it.h};x+=w;shelfH=Math.max(shelfH,h);usedW=Math.max(usedW,x);}
  let W=usedW,H=y+shelfH;if(pow2){W=2**Math.ceil(Math.log2(W));H=2**Math.ceil(Math.log2(H));}
  const area=items.reduce((s,it)=>s+it.w*it.h,0);
  return {rects:out,W,H,fill:area/(W*H)};
}
// Dựng canvas atlas từ danh sách {id, canvas}. Trả về {canvas, rects(map id→rect), W, H, fill}.
export function buildAtlas(list,opts={},mk=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c;}){
  const P=packShelves(list.map(l=>({id:l.id,w:l.canvas.width,h:l.canvas.height})),opts);
  const c=mk(P.W,P.H),x=c.getContext('2d');const rects={};
  list.forEach((l,i)=>{const r=P.rects[i];x.drawImage(l.canvas,r.x,r.y);rects[l.id]=r;});
  return {canvas:c,rects,W:P.W,H:P.H,fill:P.fill};
}
