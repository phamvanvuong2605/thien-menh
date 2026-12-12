// Đóng gói atlas: MaxRects (đặt theo cạnh ngắn vừa nhất). Thuần, không DOM.
// pad: khoảng trống giữa các ô; extrude: số điểm ảnh lặp mép (chống rỉ màu khi lấy mẫu song tuyến ở tỷ lệ lẻ).
export function pack(items,{maxSize=4096,pad=2,extrude=1,pow2=true}={}){
  const sorted=[...items].sort((a,b)=>Math.max(b.w,b.h)-Math.max(a.w,a.h)||b.w*b.h-a.w*a.h);
  const need=sorted.reduce((s,r)=>s+(r.w+2*extrude+pad)*(r.h+2*extrude+pad),0);
  let size=pow2?2**Math.ceil(Math.log2(Math.sqrt(need))):Math.ceil(Math.sqrt(need));
  for(;size<=maxSize;size=pow2?size*2:Math.ceil(size*1.1)){
    for(const [W,H] of pow2?[[size,size/2],[size,size]]:[[size,size]]){const r=tryPack(sorted,W,H,pad,extrude);if(r)return finalize(r,W,H);}
  }
  throw new Error('Atlas vượt '+maxSize+' px');
}
function tryPack(items,W,H,pad,ex){
  let free=[{x:0,y:0,w:W,h:H}];const out=[];
  for(const it of items){const w=it.w+2*ex+pad,h=it.h+2*ex+pad;let best=null,bs=1e9,bl=1e9;
    for(const f of free){if(w<=f.w&&h<=f.h){const s=Math.min(f.w-w,f.h-h),l=Math.max(f.w-w,f.h-h);if(s<bs||(s===bs&&l<bl)){best={x:f.x,y:f.y};bs=s;bl=l;}}}
    if(!best)return null;const r={x:best.x,y:best.y,w,h};out.push({...it,x:best.x+ex,y:best.y+ex});
    const nf=[];for(const f of free){if(r.x>=f.x+f.w||r.x+r.w<=f.x||r.y>=f.y+f.h||r.y+r.h<=f.y){nf.push(f);continue;}
      if(r.x>f.x)nf.push({x:f.x,y:f.y,w:r.x-f.x,h:f.h});if(r.x+r.w<f.x+f.w)nf.push({x:r.x+r.w,y:f.y,w:f.x+f.w-r.x-r.w,h:f.h});
      if(r.y>f.y)nf.push({x:f.x,y:f.y,w:f.w,h:r.y-f.y});if(r.y+r.h<f.y+f.h)nf.push({x:f.x,y:r.y+r.h,w:f.w,h:f.y+f.h-r.y-r.h});}
    free=nf.filter((a,i)=>!nf.some((b,j)=>j!==i&&a.x>=b.x&&a.y>=b.y&&a.x+a.w<=b.x+b.w&&a.y+a.h<=b.y+b.h&&(j<i||a.x!==b.x||a.y!==b.y||a.w!==b.w||a.h!==b.h)));}
  return out;
}
function finalize(rects,W,H){
  let usedH=0;for(const r of rects)usedH=Math.max(usedH,r.y+r.h);
  const area=rects.reduce((s,r)=>s+r.w*r.h,0);
  return {width:W,height:H,fill:+(area/(W*H)).toFixed(3),frames:Object.fromEntries(rects.map(r=>[r.name,{x:r.x,y:r.y,w:r.w,h:r.h}]))};
}
// Vẽ atlas trên Canvas (trình duyệt): mỗi khung kèm viền lặp mép `extrude` px.
export function renderAtlas(layout,getSrc,{extrude=1}={}){
  const c=document.createElement('canvas');c.width=layout.width;c.height=layout.height;const x=c.getContext('2d');x.imageSmoothingEnabled=false;
  for(const [name,f] of Object.entries(layout.frames)){const s=getSrc(name);if(!s)continue;
    for(let e=extrude;e>=1;e--){x.drawImage(s,0,0,1,f.h,f.x-e,f.y,1,f.h);x.drawImage(s,f.w-1,0,1,f.h,f.x+f.w-1+e,f.y,1,f.h);x.drawImage(s,0,0,f.w,1,f.x,f.y-e,f.w,1);x.drawImage(s,0,f.h-1,f.w,1,f.x,f.y+f.h-1+e,f.w,1);}
    x.drawImage(s,f.x,f.y);}
  return c;
}
