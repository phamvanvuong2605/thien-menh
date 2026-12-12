// Runtime lắp ráp: đặt ảnh từng bộ phận lên xương. Dùng chung cho Lab lắp ráp và các phòng thử khác (Luồng A/C).
// Phép đặt (mọi điểm ảnh u của bộ phận → thế giới):
//   W = gốc xương + R(a)·offset + R(a + offset.rot − trục ảnh) · S · (u − pivot)
// S là tỷ lệ ĐỀU hai chiều (không méo), trừ khi fit = 'stretch' (chỉ để so sánh).
// Trục ảnh = hướng pivot → child trong ảnh (nếu có child), nếu không thì axisDeg. Nhờ vậy ảnh vẽ nghiêng
// hay vẽ theo tư thế nghỉ (đứng thẳng) đều gắn đúng mà không phải xoay tay.
const DEG=Math.PI/180;

export function resolveVariant(part,pose){
  const vs=part.variants||[];if(!vs.length)return null;
  let name=part.variant||null;const r=part.variantRule;
  if(!part.variantLock&&r&&pose){
    if(r.by==='state')name=(r.map||{})[pose.state]??r.else;
    else if(r.by==='param'){const v=pose[r.key];name=(r.gt!=null?v>r.gt:r.lt!=null?v<r.lt:false)?r.then:r.else;}
  }
  return vs.find(v=>v.name===name)||null;
}
// Trường hiệu lực của bộ phận (khung thay thế có ảnh thì dùng ảnh, pivot, child riêng).
export function effective(part,pose){
  const v=resolveVariant(part,pose);
  if(v&&v.image)return {image:v.image,pivot:v.pivot||part.pivot,child:v.child!==undefined?v.child:part.child,axisDeg:v.axisDeg??part.axisDeg,variant:v.name};
  return {image:part.image,pivot:part.pivot,child:part.child,axisDeg:part.axisDeg,variant:v?v.name+' (chưa có ảnh)':null};
}
export function isShown(part,pose){
  if(part.visible===false)return false;const s=part.showIf;if(!s||!pose)return true;const v=pose[s.param];
  return s.gt!=null?v>s.gt:s.lt!=null?v<s.lt:true;
}
// Ma trận 2D [a,b,c,d,e,f] (như Canvas setTransform) từ toạ độ ảnh → thế giới.
export function partMatrix(part,bone,cfg,pose){
  const e=effective(part,pose),ppu=cfg.pxPerUnit;
  const [px,py]=e.pivot;let axis=e.axisDeg*DEG,lenPx=null;
  if(e.child){axis=Math.atan2(e.child[1]-py,e.child[0]-px);lenPx=Math.hypot(e.child[0]-px,e.child[1]-py);}
  let sx=part.scale/ppu,sy=sx;
  if(lenPx&&part.fit==='length'){sx=sy=part.scale*bone.len/lenPx;}
  else if(lenPx&&part.fit==='stretch'){sx=bone.len/lenPx;sy=part.scale/ppu;}
  const o=part.offset||{x:0,y:0,rot:0},ca=Math.cos(bone.a),sa=Math.sin(bone.a);
  const ox=bone.x+ca*o.x-sa*o.y,oy=bone.y+sa*o.x+ca*o.y;
  const r=bone.a+(o.rot||0)*DEG-axis,c=Math.cos(r),s=Math.sin(r),ax=Math.cos(axis),ay=Math.sin(axis);
  // tỷ lệ theo trục ảnh (sx) và vuông góc trục (sy): M = R(r) · R(axis) · diag(sx,sy) · R(−axis) · T(−pivot)
  const m00=ax*ax*sx+ay*ay*sy,m01=ax*ay*(sx-sy),m11=ay*ay*sx+ax*ax*sy;
  const a=c*m00-s*m01,b=s*m00+c*m01,cc=c*m01-s*m11,d=s*m01+c*m11;
  return [a,b,cc,d,ox-(a*px+cc*py),oy-(b*px+d*py)];
}
export const apply=(m,x,y)=>({x:m[0]*x+m[2]*y+m[4],y:m[1]*x+m[3]*y+m[5]});

// Bản tối (lớp xa) được tạo một lần rồi giữ lại, không dùng ctx.filter mỗi khung.
const shadeCache=new WeakMap();
function shaded(src,k){
  if(!k||typeof document==='undefined')return src;let m=shadeCache.get(src);if(!m){m=new Map();shadeCache.set(src,m);}
  const key=Math.round(k*100);if(m.has(key))return m.get(key);
  const c=document.createElement('canvas');c.width=src.width;c.height=src.height;const x=c.getContext('2d');
  x.drawImage(src,0,0);x.globalCompositeOperation='source-atop';x.fillStyle=`rgba(0,0,0,${k})`;x.fillRect(0,0,c.width,c.height);m.set(key,c);return c;
}
// getImage(name) → {src, sx, sy, sw, sh} | null (ảnh lẻ hoặc khung trong atlas)
// opts: only (Set id), alpha, noShade, onDraw(part, matrix, im)
export function drawAssembly(ctx,cfg,bones,pose,getImage,opts={}){
  const base=ctx.getTransform(),parts=[...cfg.parts].sort((a,b)=>a.z-b.z);let drawn=0;
  for(const p of parts){
    if(opts.only&&!opts.only.has(p.id))continue;if(!isShown(p,pose))continue;
    const bone=bones[p.bone];if(!bone)continue;const e=effective(p,pose),im=getImage(e.image);if(!im)continue;
    const m=partMatrix(p,bone,cfg,pose);
    ctx.setTransform(base.multiply(new DOMMatrix(m)));
    ctx.globalAlpha=(p.opacity??1)*(opts.alpha??1);
    const src=opts.noShade?im.src:shaded(im.src,p.shade);
    ctx.drawImage(src,im.sx,im.sy,im.sw,im.sh,0,0,im.sw,im.sh);
    opts.onDraw&&opts.onDraw(p,m,im);drawn++;
  }
  ctx.setTransform(base);ctx.globalAlpha=1;return drawn;
}
