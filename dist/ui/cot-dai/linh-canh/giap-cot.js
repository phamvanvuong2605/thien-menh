// MD3a.2 · Họa sư Giáp Cốt: ghép Nguyên Cốt (bảy biến thể) với các lớp Cốt Văn đọc từ dữ liệu ngày.
// Mỗi dấu được khắc thật: rãnh sâu theo bản đồ độ sâu, viền sáng phía trên trái, lòng rãnh khảm màu theo ý nghĩa.
// Chuông nhỏ chỉ khắc dấu chính cho dễ đọc; xem cận khắc đủ lớp. Hồn quang (ánh quanh chuông) do cảnh vẽ mỗi khung.
import {KINDS} from '../../../game/cot-van.js';

const BASE='/assets/cot-dai/';
const W=256,H=512,PIVOT=[128,42],SAFE=[65,160,190,290];
const KIND_FILE={'menh-an':'menh-an','hanh-van':'hanh-van','chan-van':'chan-van','linh-van':'linh-van','van-nghi':'van-nghi'};
const load=src=>new Promise(res=>{const i=new Image();i.decoding='async';i.onload=()=>res(i);i.onerror=()=>res(null);i.src=src;});
const mk=(w,h)=>Object.assign(document.createElement('canvas'),{width:w,height:h});

export function createGiapCot(){
  const art={bones:[],mask:{},depth:{},ready:false};
  const ready=Promise.all([
    ...Array.from({length:7},(_,i)=>load(BASE+'giap-cot-luc/giap-cot-0'+(i+1)+'.webp').then(im=>{art.bones[i]=im;})),
    ...Object.entries(KIND_FILE).flatMap(([k,f])=>[
      load(BASE+'cot-van/'+f+'-mask.png').then(im=>{art.mask[k]=im;}),
      load(BASE+'cot-van/'+f+'-depth.png').then(im=>{art.depth[k]=im;}),
    ]),
  ]).then(()=>{art.ready=art.bones.every(Boolean);});
  const cache=new Map();

  // Một dấu khắc vào ngữ cảnh x tại (cx,cy), cạnh s.
  function carve(x,kind,cx,cy,s,strength,faint){
    const m=art.mask[kind],d=art.depth[kind];if(!m)return;
    const color=KINDS[kind].color;
    const t=mk(Math.ceil(s)+8,Math.ceil(s)+8),c=t.getContext('2d'),o=4;
    // lòng rãnh: độ sâu (trắng = sâu) → tối dần, khảm màu
    c.drawImage(d??m,o,o,s,s);
    c.globalCompositeOperation='multiply';c.fillStyle=color;c.fillRect(0,0,t.width,t.height);
    c.globalCompositeOperation='destination-in';c.drawImage(m,o,o,s,s);
    const alpha=faint?0.45:0.6+0.4*strength;
    // bóng mép rãnh (dưới phải) và viền sáng (trên trái) cho cảm giác khắc lõm
    x.save();
    x.globalAlpha=alpha*0.75;x.filter='brightness(0)';x.drawImage(m,cx-s/2+s*0.012,cy-s/2+s*0.016,s,s);
    x.filter='none';x.globalAlpha=alpha*0.5;x.globalCompositeOperation='lighter';
    x.drawImage(tintOf(m,'#fff6dc',s),cx-s/2-s*0.01,cy-s/2-s*0.012,s,s);
    x.globalCompositeOperation='source-over';x.globalAlpha=alpha;
    x.drawImage(t,cx-s/2-o,cy-s/2-o);
    x.restore();
  }
  const tints=new Map();
  function tintOf(m,color,s){
    const key=m.src+color+Math.round(s);
    if(tints.has(key))return tints.get(key);
    const t=mk(Math.ceil(s),Math.ceil(s)),c=t.getContext('2d');
    c.drawImage(m,0,0,s,s);c.globalCompositeOperation='source-in';c.fillStyle=color;c.fillRect(0,0,s,s);
    c.globalCompositeOperation='destination-out';c.drawImage(m,s*0.02,s*0.024,s,s);
    tints.set(key,t);return t;
  }

  // cv: kết quả cotVanOf. full=true khắc đủ lớp (xem cận); false chỉ dấu chính (chuông).
  function compose(cv,{full=false,scale=1}={}){
    if(!art.ready)return null;
    const key=cv.day+':'+cv.variant+':'+cv.marks.map(m=>m.kind+m.count+(m.faint?'f':'')+Math.round(m.strength*10)).join(',')+':'+full+':'+scale;
    if(cache.has(key))return cache.get(key);
    const w=Math.round(W*scale),h=Math.round(H*scale);
    const c=mk(w,h),x=c.getContext('2d');
    x.scale(scale,scale);
    x.drawImage(art.bones[(cv.variant-1)%7],0,0,W,H);
    const [x0,y0,x1,y1]=SAFE,cx=(x0+x1)/2,cy=(y0+y1)/2;
    const marks=cv.marks;
    if(marks.length){
      if(!full||marks.length===1){
        // dấu chính to, đọc được ở 34–42 px
        carve(x,marks[0].kind,cx,cy+6,150,marks[0].strength,marks[0].faint);
        // dấu phụ: hạt màu nhỏ xếp dọc dưới dấu chính, đủ để thấy ngày này còn gì nữa
        marks.slice(1).forEach((m,i)=>{
          x.save();x.fillStyle=KINDS[m.kind].color;x.globalAlpha=m.faint?0.5:0.95;
          x.shadowColor='rgba(60,40,20,.5)';x.shadowBlur=3;
          x.beginPath();x.arc(cx+(i-(marks.length-2)/2)*22,y1+44,8,0,Math.PI*2);x.fill();x.restore();
        });
      }else{
        // xem cận: dấu chính giữa, các lớp khác bao quanh theo nhịp từ trên xuống
        const spots=[[cx,cy+10,138],[cx,112,84],[cx-44,330,74],[cx+44,330,74],[cx,392,70]];
        marks.forEach((m,i)=>{const [px,py,s]=spots[i]??spots.at(-1);carve(x,m.kind,px,py,s,m.strength,m.faint);});
      }
    }
    cache.set(key,c);
    if(cache.size>64)cache.delete(cache.keys().next().value);
    return c;
  }
  return {ready,compose,art,PIVOT,W,H};
}
export const CHIME_ASPECT=512/256;
