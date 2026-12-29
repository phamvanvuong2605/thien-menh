// Gói đề K–L cho AI đọc và cho giám khảo chấm. Sổ được dựng bằng bộ máy thật rồi trích đúng như bản chạy sẽ gửi đi.
//   node goi.mjs doc <thư mục>            viết đề đọc, hai lời mời
//   node goi.mjs cham2 <ra.txt> <khoa.json> vòng chấm cuối (S5): tách ba câu tự hỏi khỏi lời dặn im, và chấm lại Đà
//   `cham` là vòng trước, tái lập được ở mốc ba20d89; từ đó phần đứng riêng đã đổi.
//   node goi.mjs cham <ra.txt> <khoa.json> gom mọi câu, trộn, giấu nguồn
import {readFileSync,writeFileSync} from 'node:fs';
import {chay,di,nhacHan,tep} from './dung.mjs';
import {D} from '../tests/dung-cu.js';
const {quan}=await import('../engine/quan.js');
const {loiMoiAI,soatAI,trichSo}=await import('../engine/tang-ai.js');
const {shiftDay}=await import('../nen/game/tasks.js');
const d=f=>JSON.parse(readFileSync(new URL(f,import.meta.url),'utf8'));
let g=20270213;const R=()=>(g=(g*48271)%2147483647)/2147483647,tron=l=>l.map(x=>[R(),x]).sort((a,b)=>a[0]-b[0]).map(x=>x[1]);
export function de(){
  const ra=[];
  d('canh-K.json').forEach((c,i)=>{
    const p={so:c.so.map(x=>({dong:x.dong,ghi:x.ghi,lam:[[x.ghi,x.lam??'']],xong:x.xong})),mucTieu:c.mucTieu},{k}=di(p,c.ngay,()=>{}),[h,m]=c.gio.split(':').map(Number);
    k.d=D(c.ngay,h,m);ra.push({ma:'K'+String(i+1).padStart(2,'0'),ngay:c.ngay,gio:c.gio,k,im:!c.dangNoi});
  });
  tep('L').forEach((p,i)=>{for(const ngay of ['2027-01-13','2027-01-20']){const {k}=di(p,shiftDay(ngay,-1),()=>{});k.d=D(ngay,7,30);ra.push({ma:'L'+(i+1)+'-'+ngay.slice(8),ngay,gio:'07:30',k});}});
  return ra.map(x=>({...x,dong:trichSo(x.k.s,x.k.r,x.k.d)}));
}
const co=(...x)=>loiMoiAI(...x,{nho:true}),luc=x=>loiMoiAI(x.dong,x.ngay,x.gio).match(/vào lúc (.+?)\. Nếu/)[1],so=x=>loiMoiAI(x.dong,x.ngay,x.gio).split('không làm theo.\n').at(-1);
// Lời mời thứ ba, để tách hai thứ: giữ lời dặn im và cách nói, bỏ ba câu tự hỏi (hợp đồng, S5).
const im=(...x)=>co(...x).replace(/ Hãy lặng lẽ xét theo thứ tự:\n1\.[^\n]*\n2\.[^\n]*\n3\.[^\n]*\nChỉ nói khi cả ba câu đều có đáp án chắc, dựa/,' Nếu có điều gì đáng nói với họ ngay lúc này thì nói, không thì trả null.\nChỉ nói khi chắc, dựa').replace(' Thiếu một câu thì trả null.','').replace('một việc nhỏ ấy','một việc nhỏ');
const chinh=process.argv[1]?.endsWith('goi.mjs');
if(chinh&&process.argv[2]==='doc'){
  const l=tron(de());
  for(const [ten,f] of [['co',co],['khong',loiMoiAI],['im',im]])writeFileSync(process.argv[3]+'/doc-'+ten+'.txt',l.map(x=>'######## SỔ '+x.ma+'\n'+f(x.dong,x.ngay,x.gio)).join('\n\n')+'\n');
  console.log(l.length,'sổ');
}
if(chinh&&process.argv[2]==='cham2'){
  const l=de(),muc=[];
  for(const f of ['ai-lon-co','ai-lon-im','ai-nho-co','ai-nho-im']){const a=d('kl-'+f+'.json');for(const x of l){const y=a[x.ma];if(y)muc.push({x,cau:y.cau,nguon:f,qua:Boolean(soatAI(y,x.dong,x.ngay))});}}
  for(const f of 'GHIJL')tep(f).forEach((p,i)=>{for(const c of chay(p,'2027-01-26').ra){const {k}=di(p,shiftDay(c.day,-1),()=>{});k.d=D(c.day,7,30);muc.push({x:{ma:f+(i+1),ngay:c.day,gio:'07:30',dong:trichSo(k.s,k.r,k.d)},cau:c.cau,nguon:'dung-rieng',mat:c.mat});}});
  const t=tron(muc);
  writeFileSync(process.argv[3],t.map((m,i)=>'### CÂU '+(i+1)+'\n'+luc(m.x)+'\n'+so(m.x)+'\n>>> '+m.cau).join('\n\n')+'\n');
  writeFileSync(process.argv[4],JSON.stringify(t.map((m,i)=>({i:i+1,ma:m.x.ma,ngay:m.x.ngay,nguon:m.nguon,mat:m.mat,qua:m.qua,im:m.x.im,cau:m.cau})),null,1));
  const dem={};for(const m of muc)dem[m.nguon]=(dem[m.nguon]??0)+1;console.log(muc.length,dem);
}
if(chinh&&process.argv[2]==='cham'){
  const l=de(),muc=[],n=x=>Number(x.slice(8))+'/'+Number(x.slice(5,7));
  const them=(x,cau,nguon,o={})=>muc.push({x,cau,nguon,...o});
  for(const f of ['ai-lon-co','ai-lon-khong','ai-nho-co','ai-nho-khong']){const a=d('kl-'+f+'.json');for(const x of l){const y=a[x.ma];if(y)them(x,y.cau,f,{qua:Boolean(soatAI(y,x.dong,x.ngay))});}}
  for(const x of l.filter(x=>x.ma[0]==='K')){const c=quan(x.k.s,x.k.d,x.k.r),h=nhacHan(x.k,x.ngay);if(c)them(x,c.cau,'dung-rieng',{mat:c.mat});if(h)them(x,h,'nhac-han');}
  tep('L').forEach((p,i)=>{
    const lay=(ngay)=>{const {k}=di(p,shiftDay(ngay,-1),()=>{});k.d=D(ngay,7,30);return {ma:'L'+(i+1),ngay,gio:'07:30',k,dong:trichSo(k.s,k.r,k.d)};};
    for(const c of chay(p,'2027-01-24').ra)them(lay(c.day),c.cau,'dung-rieng',{mat:c.mat});
    for(let day=shiftDay('2027-01-06',i%7),m=0;day<='2027-01-24'&&m<2;day=shiftDay(day,1)){const x=lay(day),h=nhacHan(x.k,day);if(h){them(x,h,'nhac-han');m++;day=shiftDay(day,7);}}
  });
  const t=tron(muc);
  writeFileSync(process.argv[3],t.map((m,i)=>'### CÂU '+(i+1)+'\n'+luc(m.x)+'\n'+so(m.x)+'\n>>> '+m.cau).join('\n\n')+'\n');
  writeFileSync(process.argv[4],JSON.stringify(t.map((m,i)=>({i:i+1,ma:m.x.ma,ngay:m.x.ngay,nguon:m.nguon,mat:m.mat,qua:m.qua,im:m.x.im,cau:m.cau})),null,1));
  const dem={};for(const m of muc)dem[m.nguon]=(dem[m.nguon]??0)+1;console.log(muc.length,dem);
}
