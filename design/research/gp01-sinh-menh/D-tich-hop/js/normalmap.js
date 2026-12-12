// GP01 · D — Tạo normal map cho lớp tranh 2D. Thuần (mảng RGBA), chạy được trong node và trình duyệt.
// Ba cách, từ rẻ tới tốt; chỉ dùng cho bộ phận THỰC SỰ cần (bàn tay, búa…), không bắt buộc cho mọi tài sản:
//   1) normalFromAlpha: "thổi phồng" bóng dáng (kênh alpha làm mờ → độ cao). Không cần thêm ảnh. Đúng khối lớn, không có chi tiết trong.
//   2) addDetail: cộng chi tiết từ độ sáng của tranh màu gốc (nếp vải, khớp ngón) với trọng số nhỏ. Sai nếu màu đổi mạnh (vân, hoa văn).
//   3) normalFromLights: từ 4 ảnh CÙNG bộ phận chiếu sáng trái/phải/trên/dưới (có thể nhờ ChatGPT Image vẽ lại cùng tranh với 4 hướng sáng).
//      Tốt nhất về chi tiết, nhưng 4 ảnh phải trùng khít từng điểm ảnh, nên chỉ đáng làm cho 2–3 bộ phận.
const clamp=(v,a=0,b=1)=>v<a?a:v>b?b:v;
function boxBlur(src,w,h,r){const tmp=new Float32Array(w*h),out=new Float32Array(w*h);
  for(let y=0;y<h;y++){let s=0;for(let x=-r;x<=r;x++)s+=src[y*w+clamp(x,0,w-1)];for(let x=0;x<w;x++){tmp[y*w+x]=s/(2*r+1);s+=src[y*w+clamp(x+r+1,0,w-1)]-src[y*w+clamp(x-r,0,w-1)];}}
  for(let x=0;x<w;x++){let s=0;for(let y=-r;y<=r;y++)s+=tmp[clamp(y,0,h-1)*w+x];for(let y=0;y<h;y++){out[y*w+x]=s/(2*r+1);s+=tmp[clamp(y+r+1,0,h-1)*w+x]-tmp[clamp(y-r,0,h-1)*w+x];}}
  return out;}
function encode(nx,ny,nz,a){const l=Math.hypot(nx,ny,nz)||1;return [Math.round((nx/l*.5+.5)*255),Math.round((ny/l*.5+.5)*255),Math.round((nz/l*.5+.5)*255),a];}
// img: {data,width,height} (RGBA). radius: bề rộng vùng cong ở mép (điểm ảnh). Trả {data,width,height} mã hoá n*0,5+0,5 (y xuống).
export function normalFromAlpha(img,{radius=8,strength=2}={}){const {width:w,height:h,data:d}=img,a=new Float32Array(w*h);
  for(let i=0;i<w*h;i++)a[i]=d[i*4+3]/255;let hgt=boxBlur(boxBlur(a,w,h,Math.max(1,radius>>1)),w,h,Math.max(1,radius>>1));
  for(let i=0;i<w*h;i++){const t=hgt[i];hgt[i]=Math.sqrt(Math.max(0,1-(1-t)*(1-t)));} // mép tròn như nửa trụ
  const out=new Uint8ClampedArray(w*h*4),k=strength*radius*.5,H=(x,y)=>hgt[clamp(y,0,h-1)*w+clamp(x,0,w-1)];
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){const i=y*w+x,dx=(H(x+1,y)-H(x-1,y))*k,dy=(H(x,y+1)-H(x,y-1))*k;out.set(encode(-dx,-dy,1,d[i*4+3]),i*4);}
  return {data:out,width:w,height:h};}
// Thêm chi tiết từ độ sáng của tranh (k nhỏ, 0,1–0,3).
export function addDetail(nrm,albedo,{k=.2}={}){const {width:w,height:h}=nrm,L=new Float32Array(w*h),o=new Uint8ClampedArray(nrm.data);
  for(let i=0;i<w*h;i++){const j=i*4;L[i]=(.2126*albedo.data[j]+.7152*albedo.data[j+1]+.0722*albedo.data[j+2])/255;}
  const G=(x,y)=>L[clamp(y,0,h-1)*w+clamp(x,0,w-1)];
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){const i=y*w+x,j=i*4;if(!nrm.data[j+3])continue;const nx=nrm.data[j]/127.5-1,ny=nrm.data[j+1]/127.5-1,nz=nrm.data[j+2]/127.5-1;
    o.set(encode(nx-(G(x+1,y)-G(x-1,y))*k*4,ny-(G(x,y+1)-G(x,y-1))*k*4,nz,nrm.data[j+3]),j);}
  return {data:o,width:w,height:h};}
// Bốn ảnh cùng kích thước, chiếu từ trái, phải, trên, dưới. nx ∝ phải − trái, ny ∝ dưới − trên.
export function normalFromLights({left,right,top,bottom},{alphaFrom=left}={}){const w=left.width,h=left.height,out=new Uint8ClampedArray(w*h*4);
  const lum=(im,j)=>(.2126*im.data[j]+.7152*im.data[j+1]+.0722*im.data[j+2])/255;
  for(let i=0;i<w*h;i++){const j=i*4,nx=lum(right,j)-lum(left,j),ny=lum(bottom,j)-lum(top,j),s=(lum(right,j)+lum(left,j)+lum(top,j)+lum(bottom,j))/2;
    const nz=Math.sqrt(Math.max(.05,s*s-nx*nx-ny*ny));out.set(encode(nx,ny,nz,alphaFrom.data[j+3]),j);}
  return {data:out,width:w,height:h};}
// Giải mã một điểm (để kiểm thử và đo).
export const decode=(m,x,y)=>{const j=(y*m.width+x)*4;return {x:m.data[j]/127.5-1,y:m.data[j+1]/127.5-1,z:m.data[j+2]/127.5-1};};
