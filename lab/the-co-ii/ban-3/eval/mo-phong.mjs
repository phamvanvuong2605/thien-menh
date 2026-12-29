// K4. Người giả lập, thế giới do tôi đặt ra. Một phần tư số việc phải đợi người khác làm phần của họ; người ta xếp sát hạn
// như 55% lượt nộp thật ở OULAD. `viet`: tỉ lệ dòng mà người ấy có tự ghi "mất N ngày". Cùng hạt giống cho mọi chính sách.
import {D,moSach} from '../tests/dung-cu.js';
const {quan}=await import('../engine/quan.js');
const {ghiNoi}=await import('../engine/so-rieng.js');
const {daysBetween,shiftDay}=await import('../../nen/game/tasks.js');
const VAT=['thiệp cưới','áo dài','tủ bếp','băng rôn','kệ sách','rèm cửa','bảng hiệu','đồng phục','khung tranh','cửa kính'],THUONG=['Rửa xe','Mua sữa','Gọi cho mẹ','Dọn bàn','Đọc tài liệu','Giặt rèm'];
function chay(hat,viet,cs,totSan=false,ngay=42){
  let g=hat*7919+13;const R=()=>(g=(g*48271)%2147483647)/2147483647;
  const k=moSach(D('2027-01-04')),doi=[];let noi=0,n=0;
  for(let i=0;i<ngay;i++){
    const day=shiftDay('2027-01-04',i);k.d=D(day,8);
    if(R()<.7){const [x]=k.ghi(THUONG[Math.floor(R()*6)]+' '+(++n));k.doi(x,shiftDay(day,Math.floor(R()*3)));}
    const co=R()<.22,han=shiftDay(day,6+Math.floor(R()*14)),S=Math.max(1,Math.min(16,Math.round(5*Math.exp(.6*Math.sqrt(-2*Math.log(R()+1e-9))*Math.cos(6.283*R()))))),v=R()<viet,sat=R(),nghe=R();
    if(co){
      const lam=totSan?day:shiftDay(han,-(sat<.3?0:sat<.55?1:Math.floor(2+(sat-.55)*12)));
      const [x]=k.ghi('Đặt '+VAT[n%10]+' '+(++n)+(v?', làm mất '+S+' ngày':'')+', hạn '+Number(han.slice(8))+'/'+Number(han.slice(5,7)));
      const to=lam<day?day:lam;if(to!==day)k.doi(x,to);
      doi.push({x,S,han,lam:to,nghe,gui:null});
    }
    let ai=null;
    if(cs==='thế cơ'){const c=quan(k.s,k.d,k.r);if(c){noi++;k.r=ghiNoi(k.r,c,day);ai=c.id;}}
    if(cs==='nhắc hạn'){const c=doi.find(y=>!y.gui&&!y.nhac&&daysBetween(day,y.han)<=2&&y.han>=day);if(c){noi++;c.nhac=true;ai=c.x;}}
    for(const y of doi)if(!y.gui){if(ai===y.x&&y.nghe<.6)y.lam=day;if(y.lam<=day){y.gui=day;k.xong(y.x);}}
  }
  const het=doi.filter(y=>y.gui);
  return {viec:het.length,hong:het.filter(y=>shiftDay(y.gui,y.S)>y.han).length,cuu:het.filter(y=>shiftDay(y.han,-y.S)>='2027-01-04').length,noi};
}
const N=Number(process.argv[2]??40);
for(const [viet,tot] of [[0,false],[.1,false],[.3,false],[.6,false],[.3,true]]){
  const o={};
  for(const cs of ['không','nhắc hạn','thế cơ']){const t={viec:0,hong:0,noi:0};for(let i=1;i<=N;i++){const x=chay(i,viet,cs,tot);t.viec+=x.viec;t.hong+=x.hong;t.noi+=x.noi;}o[cs]=t;}
  const nh=o['nhắc hạn'],tc=o['thế cơ'];
  console.log((tot?'người đã sắp tốt, ':'')+'tự ghi khoảng chờ '+viet*100+'%:',Object.entries(o).map(([c,t])=>c+' hỏng '+t.hong+'/'+t.viec+' nói '+(t.noi/N/6).toFixed(2)+'/tuần').join(' · '),'· giảm so với nhắc hạn',nh.hong?Math.round(100*(1-tc.hong/nh.hong))+'%':'-');
}
