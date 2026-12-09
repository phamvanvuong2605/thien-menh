// Máy quay mở đầu: lùi từ ngọn đèn của thôn ra cả ngọn núi. Thuần toán học, không dính DOM.
export const INTRO_SECONDS=24;
export const LAMP={x:.46,y:.895};
export const CAPTIONS=[
  {from:0,to:5,text:'Dưới chân núi Tây Lĩnh, một ngọn đèn vẫn sáng.'},
  {from:5,to:13,text:'Thôn nhỏ dần giữa thung lũng. Lối mòn men theo nước, đi lên rặng trúc.'},
  {from:13,to:21,text:'Qua biển mây, những bậc đá cũ còn nằm đó, và sương vẫn chảy qua chúng.'},
  {from:21,to:24,text:'Tây Lĩnh',sub:'Đền cổ trên đỉnh, trong Hắc Vụ',title:true}
];
// [giây, y chuẩn hóa của tâm máy quay, thu phóng]
// Giây 3: cận cảnh thôn và ngọn đèn (~0.89, zoom 1.85).
// Giây 10: lùi mạnh ra sườn giữa thấy thôn nhỏ lại + suối + đường lên (~0.66, zoom 1.24).
// Giây 20: đỉnh Tây Lĩnh rộng lớn, thấy biển mây, Thạch Vệ và đền cổ (~0.23, zoom 1.0).
// Kết thúc: dừng ở y=0.20 (thấy trọn đỉnh đền, Thạch Vệ, thác nước và cả đốm sáng trên sườn cao!).
const KEYS=[[0,.905,2.05],[4,.885,1.80],[10,.660,1.24],[16,.400,1.06],[21,.220,1.0],[24,.195,1.0]];

function tangents(xs,ys) {
  const n=xs.length,d=[],m=Array(n).fill(0);
  for(let i=0;i<n-1;i++)d.push((ys[i+1]-ys[i])/(xs[i+1]-xs[i]));
  m[0]=d[0];m[n-1]=d[n-2];
  for(let i=1;i<n-1;i++)m[i]=d[i-1]*d[i]<=0?0:(d[i-1]+d[i])/2;
  for(let i=0;i<n-1;i++){
    if(d[i]===0){m[i]=m[i+1]=0;continue;}
    const a=m[i]/d[i],b=m[i+1]/d[i],s=a*a+b*b;
    if(s>9){const k=3/Math.sqrt(s);m[i]=k*a*d[i];m[i+1]=k*b*d[i];}
  }
  return m;
}
function curve(column) {
  const xs=KEYS.map(k=>k[0]),ys=KEYS.map(k=>k[column]),m=tangents(xs,ys);
  return t=>{
    if(t<=xs[0])return ys[0];
    if(t>=xs.at(-1))return ys.at(-1);
    let i=0;
    while(t>xs[i+1])i++;
    const h=xs[i+1]-xs[i],s=(t-xs[i])/h,s2=s*s,s3=s2*s;
    return (2*s3-3*s2+1)*ys[i]+(s3-2*s2+s)*h*m[i]+(-2*s3+3*s2)*ys[i+1]+(s3-s2)*h*m[i+1];
  };
}
const yAt=curve(1),zoomAt=curve(2);

export function introCamera(seconds) {
  const t=Math.min(INTRO_SECONDS,Math.max(0,Number.isFinite(seconds)?seconds:0));
  const caption=CAPTIONS.findIndex(c=>t>=c.from&&t<c.to);
  const index=caption<0?CAPTIONS.length-1:caption;
  const c=CAPTIONS[index];
  const edge=Math.min(t-c.from,c.to-t);
  return {t,y:yAt(t),zoom:zoomAt(t),captionIndex:index,captionAlpha:Math.min(1,Math.max(0,edge/.9)),done:t>=INTRO_SECONDS};
}
export const introEnd=()=>introCamera(INTRO_SECONDS);
