// Hình học thế giới dùng chung cho logic thuần và bộ vẽ.
// Tọa độ chuẩn hóa: x 0..1 trái sang phải, y 0..1 từ đỉnh xuống chân núi.
export const WORLD={width:1400,height:2400};

// Lối mòn uốn lượn từ Thôn Khởi Nguyên lên Cổng Huyền Độ (y giảm dần).
export const TRAIL=[
  [.46,.895],[.51,.825],[.54,.735],[.48,.655],[.42,.575],
  [.56,.495],[.70,.415],[.64,.340],[.58,.265],[.70,.195],[.82,.125]
];
const smooth=t=>t*t*(3-2*t);

export function trailXAtY(y) {
  const first=TRAIL[0],last=TRAIL.at(-1);
  if(y>=first[1])return first[0];
  if(y<=last[1])return last[0];
  for(let i=0;i<TRAIL.length-1;i++){
    const a=TRAIL[i],b=TRAIL[i+1];
    if(y<=a[1]&&y>=b[1]){
      const t=(a[1]-y)/(a[1]-b[1]);
      return a[0]+(b[0]-a[0])*smooth(t);
    }
  }
  return last[0];
}

// Bộ sinh số giả ngẫu nhiên xác định theo hạt giống, giữ vị trí cố định sau mỗi lần tải.
export function hash01(seed,index,salt=0) {
  let h=(seed^Math.imul(index+1,0x9e3779b1)^Math.imul(salt+1,0x85ebca6b))>>>0;
  h^=h>>>16;h=Math.imul(h,0x7feb352d)>>>0;
  h^=h>>>15;h=Math.imul(h,0x846ca68b)>>>0;
  h^=h>>>16;
  return (h>>>0)/4294967296;
}
