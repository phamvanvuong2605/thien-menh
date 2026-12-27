// Các lối chơi lười hoặc dồn phím, đo riêng để biết con sói có buộc người ta phải nhìn nó hay không.
// node tools/do-nhoi.mjs [số hạt giống] [trễ mắt] [run tay]   · bắt nguồn từ bản phản biện độc lập về chiều sâu lối chơi
import {NguoiMay} from './nguoi-may.mjs';import {datY,capNhatKhi} from '../game/loi.js';
const nh=(m,k,chu=.13)=>{m.i[k]=(m.w.t%chu)<chu*.5;},HAI=['huyet-am','huyet-suong'],BON=['thuy','phong','son','anh'];
const gan=(m,dx,xa,r)=>{if(xa>r)m.huong(dx);else m.mat(m.h.x+dx);};
export const LOI={
  'dồn chém':(m,dx,xa)=>{gan(m,dx,xa,90);nh(m,'nhe');},
  'dồn chém nặng':(m,dx,xa)=>{gan(m,dx,xa,110);nh(m,'trong');},
  'nhảy + chém nặng':(m,dx,xa)=>{if(xa>60)m.huong(dx);nh(m,'nhay',.9);if(!m.h.dat)nh(m,'trong');},
  'nhảy + chém':(m,dx,xa)=>{if(xa>60)m.huong(dx);nh(m,'nhay',.9);if(!m.h.dat)nh(m,'nhe');},
  'lao + chém':(m,dx)=>{m.huong(dx);nh(m,'bo',.5);nh(m,'nhe');},
  'đứng xa bắn':(m,dx,xa)=>{if(xa<230&&m.h.laoCho<=0){m.huong(-dx);m.i.bo=m.w.t%.1<.05;}else if(xa>330)m.huong(dx);else{m.mat(m.h.x+dx);nh(m,'nhe');}},
  'thả bóng rồi chạy':(m,dx,xa)=>{const co=m.w.vat.some(v=>v.loai==='moi');if(!co&&m.h.khi>=1&&xa<330){m.mat(m.h.x+dx);m.i.trong=m.w.t%.2<.1;}else if(xa<420)m.huong(m.h.x>3400?-1:m.h.x<2000?1:-dx);},
  'thủ rồi đánh lúc hở':(m,dx,xa)=>{const ho=['gay','hoi'].includes(m.thay.tt);if(ho&&xa<150){m.mat(m.h.x+dx);nh(m,'trong',.1);}else if(ho)m.huong(dx);else{m.mat(m.h.x+dx);m.i.thu=m.h.mat===Math.sign(dx)&&m.w.t%4<3.95;}}
};
// Đối thủ mù: lặp đúng một chuỗi phím theo chu kỳ, tay run ±run, chỉ biết sói ở bên nào. bam: [phím, lúc bấm, giữ bao lâu]
export const chuoi=(T,bam,{run=.05,dung=0}={})=>{const lech=new WeakMap();return (m,dx,xa)=>{let q=lech.get(m);const n=Math.floor(m.w.t/T);if(!q||q.n!==n){q={n,r:bam.map(()=>(m.rng()*2-1)*run)};lech.set(m,q);}
  const p=m.w.t-n*T;if(dung&&xa<dung)m.mat(m.h.x+dx);else m.huong(dx);bam.forEach(([k,t,d=.05],i)=>{const a=Math.max(0,Math.min(T-d,t+q.r[i]));if(p>=a&&p<a+d)m.i[k]=true;});};};
export const QUET=[0,141].flatMap(d=>[.5,.6,.75,.95].flatMap(T=>[['nhảy, nặng',T,[['nhay',0,.1],['trong',.17]]],['nhảy, chém, chém',T,[['nhay',0,.1],['nhe',.17],['nhe',.34]]],['né, chém',T,[['bo',0],['nhe',.18]]],['né, nặng',T,[['bo',0],['trong',.18]]],['nặng',T,[['trong',0]]],['chém ba, né',T*1.6,[['nhe',0],['nhe',.2],['nhe',.4],['bo',.6]]]].map(([ten,t,b])=>[`${ten} · mỗi ${t.toFixed(2)} s${d?' · đứng cách '+d:''}`,chuoi(t,b,{dung:d})])));
export function nhoiSoi(loi,{canh=0,the={},n=16,tre=.2,tay=.05,nhe=false,han=90}={}){
  let g=0,t=0,mat=0;for(let j=1;j<=n;j++){const m=new NguoiMay({seed:j*7+j%3,tre,tay}),w=m.w,s=w.thach.soi;for(const k of ['','-1','-2','-3'])w.lanDau['rong-mom'+k]=true;w.canh=canh;w.nheTay=nhe;if(canh){w.huyet=[...HAI];w.y=[...BON];for(const k in the)datY(w,k,the[k]);}capNhatKhi(w);
    const d=w.dh.san(2060+j%5*20,135,60,200,false);Object.assign(w.h,{x:2060+j%5*20,y:d.y,khi:w.h.khiMax,non:!canh});w.thach.rong.cho=1e9;m.cho(.2+m.rng()*1.4);const t0=w.t;m.nhin(()=>({x:s.x,tt:s.tt}));
    while(w.t-t0<han&&!m.nga&&!s.quen){m.tha();const dx=m.thay.x-m.h.x;if(s.tt==='an')m.huong(dx);else (typeof loi==='function'?loi:LOI[loi])(m,dx,Math.abs(dx));m.buoc();}
    if(s.quen&&!m.nga){g++;t+=w.t-t0;mat+=m.h.mauMax-m.h.mau;}}
  return {thang:g/n,giay:g?t/g:0,mat:g?mat/g:0};
}
if(import.meta.url==='file://'+process.argv[1]){
  const n=+(process.argv[2]||16),tre=+(process.argv[3]||.2),tay=+(process.argv[4]||.05),in_=(ten,l,o)=>{const r=nhoiSoi(l,{n,tre,tay,...o});console.log(ten.padEnd(44),`thắng ${Math.round(r.thang*100)}%`.padEnd(12),r.thang?`${r.giay.toFixed(1)} s, mất ${r.mat.toFixed(1)} máu`:'');};
  for(const l of ['dồn chém','dồn chém nặng','nhảy + chém nặng','nhảy + chém','lao + chém'])in_('Phàm nhân · '+l,l,{});
  for(const [l,the] of [['đứng xa bắn',{nhe:'thuy'}],['đứng xa bắn',{nhe:'phong'}],['thả bóng rồi chạy',{trong:'anh'}],['dồn chém',{nhe:'phong',thu:'thuy'}],['thủ rồi đánh lúc hở',{}],['thủ rồi đánh lúc hở',{trong:'son'}],['thủ rồi đánh lúc hở',{thu:'son',trong:'son'}]])in_('Luyện Khí '+JSON.stringify(the)+' · '+l,l,{canh:1,the});
  const q=QUET.map(([ten,f])=>[ten,nhoiSoi(f,{n,tre,tay})]).sort((a,b)=>b[1].thang-a[1].thang);console.log(`\nĐối thủ mù, quét ${q.length} chuỗi phím, Phàm nhân: trung bình ${Math.round(q.reduce((s,r)=>s+r[1].thang,0)/q.length*100)}%. Năm chuỗi mạnh nhất:`);for(const [ten,r] of q.slice(0,5))console.log('  '+ten.padEnd(44),`thắng ${Math.round(r.thang*100)}%, ${r.giay.toFixed(0)} s, mất ${r.mat.toFixed(1)} máu`);
}
