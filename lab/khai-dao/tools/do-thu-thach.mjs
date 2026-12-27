// Đo từng thử thách bằng các tác tử tách bạch. Mỗi lượt dựng sẵn chỗ đứng rồi chỉ bấm phím.
// node tools/do-thu-thach.mjs [số hạt giống=16] [--thu=soi,co-anh…] [--tre=.2] [--tay=.05] [--json]
import {NguoiMay,manhRong} from './nguoi-may.mjs';
import {dauSoi,dauCoAnh,moiCau,dauCau,cuoiRong} from './tac-tu.mjs';
import {datY,capNhatKhi} from '../game/loi.js';
function dung(seed,{canh=0,x,y,huyet=[],ngo=[],the={},rong=1e9,tre,tay}){
  const m=new NguoiMay({seed,tre,tay}),w=m.w;for(const k of ['','-1','-2','-3'])w.lanDau['rong-mom'+k]=true;w.canh=canh;w.huyet=huyet;w.y=ngo;for(const k in the)datY(w,k,the[k]);capNhatKhi(w);
  const s=w.dh.san(x,y+40,60,200,false);Object.assign(w.h,{x,y:s?s.y:y,khi:w.h.khiMax,non:canh<1});w.thach.rong.cho=rong;m.cho(.2+m.rng()*1.4);return m;
}
const HAI=['huyet-am','huyet-suong'],BO=[m=>datY(m.w,'nhe','phong'),m=>datY(m.w,'trong','thuy'),m=>datY(m.w,'nhe','thuy')];
// Thở: hợp nhịp như người có độ trễ, hoặc làm bừa
function tho(m,kieu,han=60){
  const w=m.w,t0=w.t,c0=w.canh,h0=w.ky['hong-thac']|0,r0=w.ky['hong-rong']|0;m.tha();
  if(kieu==='khong-lam'){m.cho(han);return {thang:w.canh>c0,t:w.t-t0};}
  m.i.xuong=true;m.den(()=>w.nhip,30);if(kieu==='goc')m.tho(han);
  else while(w.nhip&&w.t-t0<han){m.i.xuong=kieu==='giu-luon'||kieu==='nhoi'&&w.t%.3<.15;m.buoc();}
  m.tha();return {thang:w.canh>c0,t:w.t-t0,nga:(w.ky['hong-thac']|0)>h0||(w.ky['hong-rong']|0)>r0};
}
const CHEM=['goc','khong-chem-sau-giao-chien','khong-chem','nhoi-chem'];
export const BAI={
  soi:{ten:'Thanh Lang Vương (Phàm nhân)',kieu:[...CHEM,'nhoi-thu'],lam:(o,k)=>{const m=dung(o.seed,{...o,x:2060+o.seed%5*20,y:95});return [m,dauSoi(m,{kieu:k,han:90})];}},
  'ong-cau':{ten:'Ông câu, từ đầu (Luyện Khí, Phong+Thủy)',kieu:CHEM,lam:(o,k)=>{const m=dung(o.seed,{...o,canh:1,huyet:HAI,ngo:['thuy','phong'],x:3180+o.seed%7*12,y:1555}),w=m.w,s=w.thach['ong-cau'],t0=w.t;
    if(k==='goc'){moiCau(m,{doi:BO});const r=dauCau(m);return [m,{...r,t:w.t-t0}];}
    if(k!=='khong-chem'){m.di(s.x+90);m.mat(s.x);m.buoc(2);m.tha();m.bam('nhe');}
    if(k==='nhoi-chem')while(w.t-t0<90&&!s.dau){m.tha();const dx=s.x-w.h.x;if(Math.abs(dx)>90)m.huong(dx);else m.mat(s.x);m.i.nhe=w.t%.13<.065;m.buoc();}else m.cho(90);
    return [m,{thang:s.xong,t:w.t-t0,conDich:9-s.nhich}];}},
  'ong-cau-dau':{ten:'Ông câu, từ lúc ông đứng dậy',kieu:['goc','khong-chem-sau-giao-chien','khong-chem','nhoi-chem'],lam:(o,k)=>{const m=dung(o.seed,{...o,canh:1,huyet:HAI,ngo:['thuy','phong'],x:3180+o.seed%7*12,y:1555});moiCau(m,{doi:BO});m.den(()=>m.w.thach['ong-cau'].dau,7);const r=dauCau(m,{kieu:k,han:90});return [m,r];}},
  'co-anh':{ten:'Cô Ảnh (Phàm nhân)',kieu:[...CHEM,'chi-nhin-hinh','chi-nhin-hinh-thu-san'],lam:(o,k)=>{const m=dung(o.seed,{...o,x:-2300+o.seed%5*20,y:-34});return [m,dauCoAnh(m,{kieu:k,han:90})];}},
  thac:{ten:'Dưới lòng thác (hai linh huyệt)',kieu:['goc','khong-lam','giu-luon','buong-luon','nhoi'],lam:(o,k)=>{const m=dung(o.seed,{...o,huyet:HAI,x:4850,y:24});return [m,tho(m,k)];}},
  rong:{ten:'Thở cùng gió rồng (Luyện Khí, hai ý)',kieu:['goc','khong-lam','giu-luon','buong-luon','nhoi'],lam:(o,k)=>{const m=dung(o.seed,{...o,canh:1,huyet:HAI,ngo:['thuy','phong'],x:3800+o.seed%5*30,y:1525,rong:.5});return [m,tho(m,k)];}},
  'lung-rong':{ten:'Lưng rồng tới Ngự Kiếm (Trúc Cơ)',kieu:['goc','khong-lam','nhoi'],lam:(o,k)=>{const m=dung(o.seed,{...o,canh:2,huyet:HAI,ngo:['thuy','phong'],x:480,y:3300,rong:.1}),w=m.w;m.tha();m.den(()=>w.thach.rong.gd==='qua'&&w.thach.rong.t>.5+m.rng()*3,14);m.i.phai=true;m.den(()=>w.noi==='lung-rong',9);return [m,cuoiRong(m,{kieu:k,han:120})];}}
};
export function doBai(id,kieu,{n=16,tre=.2,tay=.05}={}){
  let thang=0,nga=0,t=0,mat=0,con=0,dem=0;
  for(let j=1;j<=n;j++){const [m,r]=BAI[id].lam({seed:j*7+j%3,tre,tay},kieu);if(r.thang){thang++;t+=r.t;}if(r.nga)nga++;mat+=m.h.mauMax-m.h.mau;if(r.conDich!==undefined){con+=r.conDich;dem++;}}
  return {id,kieu,n,thang:thang/n,nga:nga/n,t:thang?t/thang:null,mat:mat/n,con:dem?con/dem:null};
}
if(globalThis.process?.argv?.[1]&&import.meta.url===new URL('file://'+process.argv[1]).href){
  const a=process.argv.slice(2),co=k=>a.find(x=>x.startsWith('--'+k+'='))?.split('=')[1],n=Number(a.find(x=>/^\d+$/.test(x))||16),o={n,tre:Number(co('tre')||.2),tay:Number(co('tay')||.05)},ds=co('thu')?.split(',')||Object.keys(BAI),ra=[];
  if(!a.includes('--json'))console.log(`${n} hạt giống mỗi dòng • trễ mắt ${o.tre}s • lệch tay ±${o.tay}s`);
  for(const id of ds){if(!a.includes('--json'))console.log('\n'+BAI[id].ten+'\n  '+'tác tử'.padEnd(28)+'thắng   ngã/hỏng  giây(lượt thắng)  máu mất  đích còn');
    for(const k of BAI[id].kieu){const r=doBai(id,k,o);ra.push(r);if(!a.includes('--json'))console.log('  '+k.padEnd(28)+(Math.round(r.thang*100)+'%').padEnd(8)+(Math.round(r.nga*100)+'%').padEnd(10)+(r.t===null?'—':r.t.toFixed(1)).padEnd(18)+r.mat.toFixed(1).padEnd(9)+(r.con===null?'':r.con.toFixed(1)));}}
  if(a.includes('--json'))console.log(JSON.stringify(ra));
}
