// Va chạm với khối đất và gờ đá. Hàm thuần: nhận địa hình, trả về mặt đứng, vách hoặc trần.
import {KHOI,KE,CAO,RONG} from './the-gioi.js';
export function matTren(k,x){
  const t=k.top;if(x<t[0][0]||x>t[t.length-1][0])return null;
  let a=0,b=t.length-1;while(b-a>1){const m=a+b>>1;if(t[m][0]<=x)a=m;else b=m;}
  const [x0,y0]=t[a],[x1,y1]=t[b];return x1===x0?y1:y0+(y1-y0)*(x-x0)/(x1-x0);
}
export const DOC=1.35; // dốc hơn mức này thì là vách, không đi lên được
export function taoDiaHinh(khoi=KHOI,ke=KE){
  const mep=k=>({x0:k.top[0][0],x1:k.top[k.top.length-1][0]});
  const K=khoi.map(k=>({...k,...mep(k)}));
  // Mặt đỡ chân cao nhất nằm trong khoảng [y-xuong, y+len]
  function san(x,y,len,xuong,boKe){
    let r=null;
    for(const k of K){if(x<k.x0||x>k.x1)continue;const h=matTren(k,x);if(h<=y+len&&h>=y-xuong&&(!r||h>r.y))r={y:h,khoi:k,ke:null};}
    if(!boKe)for(const k of ke){if(x<k.x0||x>k.x1)continue;if(k.y<=y+Math.min(len,8)&&k.y>=y-xuong&&(!r||k.y>r.y))r={y:k.y,khoi:null,ke:k};}
    return r;
  }
  // Thân người tại (x,y) có nằm trong khối đặc không; bước lên được tới "len"
  function vuong(x,y,len=14,cao=CAO){
    for(const k of K){
      const cx=x<k.x0?k.x0:x>k.x1?k.x1:x;if(Math.abs(cx-x)>RONG)continue;
      const h=matTren(k,cx);if(h>y+len&&k.day<y+cao)return {khoi:k,h,trong:cx===x};
    }
    return null;
  }
  // Mép đá có thể bám: đỉnh khối hoặc gờ nằm trong tầm tay phía trước mặt
  // "dinh" là độ cao mà cú nhảy hiện tại còn tự lên được: tự lên nổi thì khỏi bám
  function mepBam(x,y,huong,dinh=y){
    const thu=(mx,h,sau=16)=>{const d=(x+huong*RONG-mx)*huong;return d>-16&&d<sau&&h-y>18&&h-y<112&&dinh<h+4;};
    for(const k of K){const mx=huong>0?k.x0:k.x1,h=matTren(k,mx);if(thu(mx,h)&&!vuong(mx+huong*24,h+2))return {x:mx+huong*22,y:matTren(k,mx+huong*22)??h};}
    for(const k of ke){const mx=huong>0?k.x0:k.x1;if(thu(mx,k.y,70)&&!vuong(mx+huong*24,k.y+2))return {x:mx+huong*22,y:k.y};}
    return null;
  }
  const doc=(k,x)=>{const a=matTren(k,x-6),b=matTren(k,x+6);return a===null||b===null?0:(b-a)/12;};
  return {san,vuong,mepBam,doc,K,ke};
}
