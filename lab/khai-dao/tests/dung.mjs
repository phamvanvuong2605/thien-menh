// Đồ nghề chung cho các bài kiểm: dựng một chỗ đứng rồi chỉ dùng phím và các hàm công khai của lõi.
// tu: tìm mặt đất từ độ cao này xuống (mặc định: thung lũng). cao: đặt lơ lửng đúng độ cao này.
import {taoCoi,buoc,trong,laySu,datY,capNhatKhi,DT} from '../game/loi.js';
export {DT,datY};
export function dung({seed=7,canh=0,x=0,tu=900,cao=null,huyet=[],ngo=[],the={},rong=1e9,mat=1,khi=null}={}){
  const w=taoCoi({seed});w.canh=canh;w.huyet=[...huyet];w.y=[...ngo];for(const k in the)datY(w,k,the[k]);capNhatKhi(w);for(const k of ['','-1','-2','-3'])w.lanDau['rong-mom'+k]=true;w.thach.rong.cho=rong;
  const s=w.dh.san(x,tu,60,4000,false);Object.assign(w.h,{x,y:cao??s.y,mat,khi:khi??w.h.khiMax,non:canh<1,dat:cao===null});if(!w.h.dat)w.h.tt='roi';else buoc(w,trong());laySu(w);return w;
}
// Giữ các phím trong `giay`, trả về mọi sự kiện xảy ra
export function giu(w,phim,giay,moi){const i=trong(),su=[];for(const k of [].concat(phim||[]))i[k]=true;for(let n=Math.max(1,Math.round(giay/DT));n--;){buoc(w,i);su.push(...laySu(w));if(moi?.(w)===true)break;}return su;}
export const bam=(w,phim,cho=0)=>[...giu(w,phim,2*DT),...giu(w,[],Math.max(DT,cho))];
export const co=(su,k,f=()=>true)=>su.some(e=>e.k===k&&f(e));
// Đưa một đòn tới người, từ bên phải hoặc trái
export const donToi=(w,them={})=>w.danh({x0:w.h.x-60,x1:w.h.x+60,y0:w.h.y,y1:w.h.y+90,x:w.h.x+50,dmg:1,nguon:'thu',...them});
