// Kiểm tra tài sản bộ phận trước khi dùng. Thuần: nhận {width, height, data: RGBA} (ImageData hoặc tương đương),
// chạy được trong trình duyệt và node. Không có ngưỡng "đẹp": chỉ đo những lỗi kỹ thuật làm hỏng lắp ráp.
const A=(im,x,y)=>im.data[(y*im.width+x)*4+3];
const lum=(r,g,b)=>.299*r+.587*g+.114*b;

export function alphaStats(im){
  const {width:w,height:h,data:d}=im;let op=0,semi=0,x0=w,y0=h,x1=-1,y1=-1,border=0,borderClear=0,anyAlpha=false;
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){const a=d[(y*w+x)*4+3];if(a<255)anyAlpha=true;
    if(a>=250)op++;else if(a>8)semi++;
    if(a>8){if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;if(y>y1)y1=y;}
    if(x===0||y===0||x===w-1||y===h-1){border++;if(a<=8)borderClear++;}}
  return {opaque:op,semi,hasAlpha:anyAlpha,borderClear:border?borderClear/border:1,
    bbox:x1<0?null:{x:x0,y:y0,w:x1-x0+1,h:y1-y0+1},touches:x1>=0&&(x0===0||y0===0||x1===w-1||y1===h-1)};
}

// Quầng sáng/viền nền: điểm bán trong suốt ở mép có độ sáng chênh nhiều so với lõi đục gần nhất.
export function haloScore(im,{diff=45}={}){
  const {width:w,height:h,data:d}=im;let semi=0,bad=0;
  for(let y=1;y<h-1;y++)for(let x=1;x<w-1;x++){const i=(y*w+x)*4,a=d[i+3];if(a<=8||a>=240)continue;
    let s=0,n=0;for(let dy=-2;dy<=2;dy++)for(let dx=-2;dx<=2;dx++){const X=x+dx,Y=y+dy;if(X<0||Y<0||X>=w||Y>=h)continue;const j=(Y*w+X)*4;if(d[j+3]>=250){s+=lum(d[j],d[j+1],d[j+2]);n++;}}
    if(!n)continue;semi++;if(Math.abs(lum(d[i],d[i+1],d[i+2])-s/n)>diff)bad++;}
  return {semi,bad,frac:semi?bad/semi:0};
}

// Trục chính của hình (mô-men bậc hai trên điểm đục).
export function principalAxis(im){
  const {width:w,height:h}=im;let n=0,sx=0,sy=0;
  for(let y=0;y<h;y++)for(let x=0;x<w;x++)if(A(im,x,y)>128){n++;sx+=x;sy+=y;}
  if(!n)return null;const cx=sx/n,cy=sy/n;let xx=0,yy=0,xy=0;
  for(let y=0;y<h;y++)for(let x=0;x<w;x++)if(A(im,x,y)>128){const dx=x-cx,dy=y-cy;xx+=dx*dx;yy+=dy*dy;xy+=dx*dy;}
  const ang=.5*Math.atan2(2*xy,xx-yy),l1=(xx+yy)/2/n+Math.sqrt(((xx-yy)/2/n)**2+(xy/n)**2),l2=(xx+yy)/2/n-Math.sqrt(((xx-yy)/2/n)**2+(xy/n)**2);
  return {cx,cy,ang,elong:l2>0?Math.sqrt(l1/l2):99,n};
}

// Gợi ý pivot và khớp con: hai đầu theo trục chính, lùi vào một bán kính đầu khớp (khớp vẽ tròn).
// hint: {pivot:[x,y]} — chọn đầu gần pivot cũ; không có thì đầu có x + y nhỏ hơn (trái hoặc trên).
export function suggestJoints(im,{hint=null}={}){
  const ax=principalAxis(im);if(!ax)return null;const {width:w,height:h}=im;
  const ux=Math.cos(ax.ang),uy=Math.sin(ax.ang);let t0=1e9,t1=-1e9;const pts=[];
  for(let y=0;y<h;y++)for(let x=0;x<w;x++)if(A(im,x,y)>128){const t=(x-ax.cx)*ux+(y-ax.cy)*uy,s=-(x-ax.cx)*uy+(y-ax.cy)*ux;pts.push([t,s]);if(t<t0)t0=t;if(t>t1)t1=t;}
  const end=(from,dir)=>{ // bán kính đầu khớp = nửa bề dày ở lát cách đầu 12 % chiều dài
    const L=t1-t0,at=from+dir*L*.12;let smin=1e9,smax=-1e9;for(const [t,s] of pts)if(Math.abs(t-at)<1.5){if(s<smin)smin=s;if(s>smax)smax=s;}
    const r=Math.max(1,(smax-smin)/2),tc=from+dir*r,sc=(smax+smin)/2;return {x:ax.cx+ux*tc-uy*sc,y:ax.cy+uy*tc+ux*sc,r};};
  let a=end(t0,1),b=end(t1,-1);
  const pick=hint&&hint.pivot?Math.hypot(a.x-hint.pivot[0],a.y-hint.pivot[1])>Math.hypot(b.x-hint.pivot[0],b.y-hint.pivot[1]):(a.x+a.y)>(b.x+b.y);
  if(pick)[a,b]=[b,a];
  return {pivot:[+a.x.toFixed(1),+a.y.toFixed(1)],child:[+b.x.toFixed(1),+b.y.toFixed(1)],axisDeg:+(Math.atan2(b.y-a.y,b.x-a.x)*180/Math.PI).toFixed(1),capR:[+a.r.toFixed(1),+b.r.toFixed(1)],elong:+ax.elong.toFixed(2)};
}

// Tỷ lệ phủ đục trong một đĩa (đầu khớp có đủ tròn và đủ dày để chồng lấp khi xoay không).
export function diskCoverage(im,[cx,cy],r){
  let n=0,c=0;for(let y=Math.floor(cy-r);y<=cy+r;y++)for(let x=Math.floor(cx-r);x<=cx+r;x++){if((x-cx)**2+(y-cy)**2>r*r)continue;n++;
    if(x>=0&&y>=0&&x<im.width&&y<im.height&&A(im,x,y)>200)c++;}
  return n?c/n:0;
}

// Hướng sáng vẽ sẵn: hồi quy tuyến tính độ sáng theo (x, y) trên điểm đục, bỏ viền 2 px.
// Trả về góc (độ, toạ độ ảnh, y xuống) của hướng TĂNG độ sáng — tức là hướng về phía nguồn sáng.
export function lightDirection(im){
  const {width:w,height:h,data:d}=im;let n=0,sx=0,sy=0,sl=0,sxx=0,syy=0,sxy=0,sxl=0,syl=0;
  for(let y=2;y<h-2;y+=1)for(let x=2;x<w-2;x+=1){const i=(y*w+x)*4;if(d[i+3]<250||A(im,x-2,y)<250||A(im,x+2,y)<250||A(im,x,y-2)<250||A(im,x,y+2)<250)continue;
    const l=lum(d[i],d[i+1],d[i+2]);n++;sx+=x;sy+=y;sl+=l;sxx+=x*x;syy+=y*y;sxy+=x*y;sxl+=x*l;syl+=y*l;}
  if(n<20)return null;
  const mx=sx/n,my=sy/n,ml=sl/n,cxx=sxx/n-mx*mx,cyy=syy/n-my*my,cxy=sxy/n-mx*my,cxl=sxl/n-mx*ml,cyl=syl/n-my*ml,det=cxx*cyy-cxy*cxy;
  if(Math.abs(det)<1e-9)return null;const bx=(cxl*cyy-cyl*cxy)/det,by=(cyl*cxx-cxl*cxy)/det;
  return {deg:+(Math.atan2(by,bx)*180/Math.PI).toFixed(1),strength:+Math.hypot(bx,by).toFixed(3)};
}

export function medianColor(im){
  const r=[],g=[],b=[],d=im.data;for(let i=0;i<d.length;i+=4)if(d[i+3]>=250){r.push(d[i]);g.push(d[i+1]);b.push(d[i+2]);}
  if(!r.length)return null;const med=a=>a.sort((x,y)=>x-y)[a.length>>1];return hex([med(r),med(g),med(b)]);
}
export const hex=c=>'#'+c.map(v=>Math.round(v).toString(16).padStart(2,'0')).join('');
const rgb=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));
function lab(h){const [R,G,B]=rgb(h).map(v=>{v/=255;return v>.04045?((v+.055)/1.055)**2.4:v/12.92;});
  const X=(R*.4124+G*.3576+B*.1805)/.95047,Y=R*.2126+G*.7152+B*.0722,Z=(R*.0193+G*.1192+B*.9505)/1.08883,f=t=>t>.008856?Math.cbrt(t):7.787*t+16/116;
  return [116*f(Y)-16,500*(f(X)-f(Y)),200*(f(Y)-f(Z))];}
export function deltaE(a,b){const p=lab(a),q=lab(b);return Math.hypot(p[0]-q[0],p[1]-q[1],p[2]-q[2]);}

// Tách nền phẳng (khi công cụ tạo ảnh không xuất được nền trong suốt): loang từ mép theo màu nền,
// rồi với dải 2 px giáp nền: ước lượng màu tiền cảnh từ lõi gần nhất và tách alpha theo phép chiếu
// (c − nền) lên (tiền cảnh − nền), khử màu nền dính vào viền. Không dùng ngưỡng mềm cố định (gây quầng).
export function keyBackground(im,{tol=38,ring=2}={}){
  const {width:w,height:h,data:src}=im,d=new Uint8ClampedArray(src);
  const bord=[];for(let x=0;x<w;x++){bord.push(x,(h-1)*w+x);}for(let y=0;y<h;y++){bord.push(y*w,y*w+w-1);}
  const med=k=>{const a=bord.map(p=>src[p*4+k]).sort((x,y)=>x-y);return a[a.length>>1];};const bg=[med(0),med(1),med(2)];
  const dist=p=>Math.hypot(src[p*4]-bg[0],src[p*4+1]-bg[1],src[p*4+2]-bg[2]);
  const isBg=new Uint8Array(w*h),q=[];for(const p of bord)if(!isBg[p]&&dist(p)<tol){isBg[p]=1;q.push(p);}
  while(q.length){const p=q.pop(),x=p%w,y=(p/w)|0;for(const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1]]){const X=x+dx,Y=y+dy;if(X<0||Y<0||X>=w||Y>=h)continue;const n=Y*w+X;if(!isBg[n]&&dist(n)<tol){isBg[n]=1;q.push(n);}}}
  // khoảng cách (Chebyshev) tới nền, tối đa ring+3
  const near=new Uint8Array(w*h).fill(255);for(let p=0;p<w*h;p++)if(isBg[p])near[p]=0;
  for(let k=1;k<=ring+3;k++)for(let y=0;y<h;y++)for(let x=0;x<w;x++){const p=y*w+x;if(near[p]!==255)continue;
    let hit=false;for(let dy=-1;dy<=1&&!hit;dy++)for(let dx=-1;dx<=1;dx++){const X=x+dx,Y=y+dy;if(X>=0&&Y>=0&&X<w&&Y<h&&near[Y*w+X]===k-1){hit=true;break;}}if(hit)near[p]=k;}
  for(let p=0;p<w*h;p++){
    if(isBg[p]){d[p*4+3]=0;continue;}if(near[p]>ring)continue;
    const x=p%w,y=(p/w)|0;let f=[0,0,0],n=0;
    for(let dy=-4;dy<=4;dy++)for(let dx=-4;dx<=4;dx++){const X=x+dx,Y=y+dy;if(X<0||Y<0||X>=w||Y>=h)continue;const j=Y*w+X;if(near[j]>ring&&!isBg[j]){f[0]+=src[j*4];f[1]+=src[j*4+1];f[2]+=src[j*4+2];n++;}}
    if(!n)continue;f=f.map(v=>v/n);const fb=f.map((v,k)=>v-bg[k]),cb=[0,1,2].map(k=>src[p*4+k]-bg[k]),L2=fb[0]**2+fb[1]**2+fb[2]**2;
    if(L2<1)continue;const a=Math.max(0,Math.min(1,(cb[0]*fb[0]+cb[1]*fb[1]+cb[2]*fb[2])/L2));
    d[p*4+3]=Math.round(a*src[p*4+3]);if(a>.02)for(let k=0;k<3;k++)d[p*4+k]=Math.max(0,Math.min(255,(src[p*4+k]-(1-a)*bg[k])/a));}
  return {width:w,height:h,data:d,bg:hex(bg)};
}

// Kiểm tra tổng hợp một ảnh so với bộ phận đích. Mỗi mục: {k, level: ok|warn|fail, msg}.
// conv: quy ước ánh sáng ('axis' = vẽ duỗi theo trục x, sáng trên trái; 'rest' = vẽ theo tư thế nghỉ, sáng thế giới).
export function checkPart(im,part,{palette=null,conv='axis',restDeg=0,lightWorldDeg=-125,pivotCap=true,childCap=true,ppu=4,capR=null}={}){
  const out=[],add=(k,level,msg)=>out.push({k,level,msg});const st=alphaStats(im),sp=part.spec||{};
  if(!st.hasAlpha)add('alpha','fail','Ảnh không có kênh trong suốt (nền đặc). Dùng "Tách nền" hoặc xuất lại PNG/WebP có alpha.');
  else if(st.borderClear<.97)add('nen','fail',`Mép ảnh chỉ ${(st.borderClear*100).toFixed(0)} % trong suốt: còn nền hoặc hình bị cắt sát mép.`);
  else add('nen','ok','Nền trong suốt.');
  if(st.touches&&st.hasAlpha)add('le','warn','Hình chạm mép ảnh: có thể đã bị cắt mất phần đầu khớp.');
  const halo=haloScore(im);if(halo.frac>.25&&halo.semi>30)add('quang','fail',`Viền quầng: ${(halo.frac*100).toFixed(0)} % điểm mép lệch sáng so với lõi (nền cũ dính vào). Dùng "Tách nền" (khử màu nền).`);
  else if(halo.frac>.1&&halo.semi>30)add('quang','warn',`Viền hơi lệch sáng (${(halo.frac*100).toFixed(0)} % điểm mép).`);else add('quang','ok','Không có quầng viền đáng kể.');
  // kích thước: quy ước 'axis' phải đúng khung chuẩn; 'rest' khung tự do, chỉ xét độ phân giải theo khoảng cách khớp
  if(sp.w&&conv==='axis'){const rs=im.width/sp.w,rh=im.height/sp.h,asp=(im.width/im.height)/(sp.w/sp.h);
    if(Math.abs(asp-1)>.1)add('kichthuoc','warn',`Tỷ lệ khung ${im.width}×${im.height} khác chuẩn ${sp.w}×${sp.h} (${((asp-1)*100).toFixed(0)} %). Chuẩn hóa theo pivot, không kéo méo.`);
    else if(Math.abs(rs-1)>.02||Math.abs(rh-1)>.02)add('kichthuoc','warn',`Kích thước ${im.width}×${im.height}, chuẩn ${sp.w}×${sp.h} (×${rs.toFixed(2)}). Tỷ lệ đều sẽ tự bù nếu khớp con đúng.`);
    else add('kichthuoc','ok',`Kích thước đúng chuẩn ${sp.w}×${sp.h}.`);}
  const specD=sp.child&&sp.pivot?Math.hypot(sp.child[0]-sp.pivot[0],sp.child[1]-sp.pivot[1])/ppu:sp.len; // khoảng cách khớp chuẩn (đơn vị thế giới)
  if(part.child&&specD){const k=Math.hypot(part.child[0]-part.pivot[0],part.child[1]-part.pivot[1])/specD;
    if(k<ppu*.8)add('phangiai','warn',`Độ phân giải ${k.toFixed(1)} px/đơn vị, chuẩn ${ppu}: sẽ bị phóng to, mờ.`);
    else add('phangiai','ok',`Độ phân giải ${k.toFixed(1)} px/đơn vị (chuẩn ${ppu}).`);}
  if(part.pivot){ // bán kính kiểm = 55 % nửa bề rộng chi, quy ra điểm ảnh của CHÍNH ảnh này
    const k=part.child&&specD?Math.hypot(part.child[0]-part.pivot[0],part.child[1]-part.pivot[1])/specD:im.width/((sp.len||10)+2*(sp.halfW||0)||1);
    const r0=Math.max(2,(capR?.[0]??(sp.halfW||4)*.55)*k),r1=Math.max(2,(capR?.[1]??(sp.halfW||4)*.55)*k);
    if(pivotCap){const cp=diskCoverage(im,part.pivot,r0);add('pivot',cp<.85?'fail':'ok',cp<.85?`Đầu khớp tại pivot chỉ phủ ${(cp*100).toFixed(0)} % (cần đầu tròn, đặc để chồng lấp khi xoay).`:`Đầu khớp tại pivot đặc (${(cp*100).toFixed(0)} %).`);}
    if(part.child&&childCap){const cc=diskCoverage(im,part.child,r1);add('khopcon',cc<.85?'fail':'ok',cc<.85?`Đầu khớp con chỉ phủ ${(cc*100).toFixed(0)} %.`:`Đầu khớp con đặc (${(cc*100).toFixed(0)} %).`);}}
  const L=sp.material==='mixed'||alphaStats(im).opaque<3000?null:lightDirection(im); // nhiều chất liệu hoặc quá nhỏ: ước lượng không tin được
  if(L&&L.strength>.15){const imgAxis=part.child?Math.atan2(part.child[1]-part.pivot[1],part.child[0]-part.pivot[0])*180/Math.PI:(part.axisDeg||0);
    // hướng sáng mong đợi trong ảnh: 'axis' → sáng thế giới khi xương nằm ngang (góc 0); 'rest' → khi xương ở góc nghỉ
    const boneDeg=conv==='rest'?restDeg:0,expect=lightWorldDeg-boneDeg+imgAxis;let dev=((L.deg-expect)%360+540)%360-180;
    add('anhsang',Math.abs(dev)>60?'warn':'ok',`Hướng sáng vẽ trong ảnh ${L.deg}°, mong đợi ${expect.toFixed(0)}° theo quy ước "${conv}" (lệch ${dev.toFixed(0)}°).`);}
  if(palette&&sp.material&&palette[sp.material]){const m=medianColor(im);if(m){const de=Math.min(...palette[sp.material].map(c=>deltaE(m,c)));
    add('mau',de>22?'warn':'ok',`Màu trung vị ${m}, gần bảng "${sp.material}" nhất ΔE ${de.toFixed(1)}${de>22?' — lệch bảng màu nhân vật':''}.`);}}
  return out;
}
