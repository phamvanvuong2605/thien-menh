// Hình học thế giới dùng chung cho logic thuần và bộ vẽ. Tọa độ chuẩn hóa: x 0..1 trái sang phải, y 0..1 từ đỉnh xuống chân núi.
export const WORLD={width:1200,height:2600};

// Lối mòn từ Thôn Khởi Nguyên lên đền cổ. y giảm dần theo thứ tự điểm.
export const TRAIL=[
  [.340,.945],[.430,.915],[.520,.870],[.585,.800],[.600,.745],[.540,.700],[.450,.640],[.385,.570],[.360,.500],
  [.420,.440],[.520,.395],[.600,.345],[.545,.300],[.610,.255],[.690,.190],[.740,.168],[.775,.150],[.840,.120],[.905,.090]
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

// Bộ sinh số giả ngẫu nhiên có hạt giống, cho cùng kết quả sau mỗi lần tải.
export function hash01(seed,index,salt=0) {
  let h=(seed^Math.imul(index+1,0x9e3779b1)^Math.imul(salt+1,0x85ebca6b))>>>0;
  h^=h>>>16;h=Math.imul(h,0x7feb352d)>>>0;
  h^=h>>>15;h=Math.imul(h,0x846ca68b)>>>0;
  h^=h>>>16;
  return (h>>>0)/4294967296;
}
