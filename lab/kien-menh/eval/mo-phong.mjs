// G4. Thế giới có sự thật ẩn. Kiểm LOGIC chọn bước, không phải bằng chứng về người thật.
// Mọi chiến lược gặp cùng một thế giới. Giờ thử cũng tính là công. Chạy vài giây.
import fs from 'node:fs';
import {trong,ghi,dung,themNgay} from '../engine/ban.js';
import {docBan} from '../engine/trang-thai.js';
import {buocKe} from '../engine/buoc.js';
import {phanDinh} from '../engine/phan-dinh.js';
const rng=s=>()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};
// can: điều kiện có thật cần; co: đã có sẵn; tu: tự xây được; muon: mượn được; cach: cách thứ mấy mới chạy
const THE={
  'bất định':{can:.75,co:.35,tu:.75,muon:.6,cach1:.5,nhieu:.12},
  'rất bất định':{can:.6,co:.35,tu:.6,muon:.6,cach1:.35,nhieu:.2},
  'đã biết đường':{can:1,co:.05,tu:1,muon:1,cach1:.95,nhieu:.12},
  'thử hay sai':{can:.75,co:.35,tu:.75,muon:.6,cach1:.5,nhieu:.4}
};
function theGioi(k,seed){
  const p=THE[k],r=rng(seed),dk={};
  const mk=id=>dk[id]={id,can:r()<p.can,co:r()<p.co,tu:r()<p.tu,muon:r()<p.muon,cach:r()<p.cach1?1:r()<.7?2:3,gio:Math.round(20+120*r()*r()+20*r())};
  const c=['c0','c1'];c.forEach(mk);
  const lo=[0,1,2].map(i=>({id:'l'+i,can:[...c,...[0,1,2,3].map(j=>{const id=`r${i}${j}`;mk(id);return id;})]}));
  return {dk,lo,p,r};
}
const HET=1500;
const xong=(w,l,da)=>l.can.every(id=>!w.dk[id].can||w.dk[id].co||da.has(id));
// Chia nhỏ mục tiêu: chọn một đường, xây lần lượt từng phần; đổi cách khi quá 1,5 lần giờ ước;
// bỏ đường sau ba cách. xepTheo: thứ tự danh sách hoặc dễ trước.
function chiaNho(w,de,muon=false){
  let g=0,uong=0;const da=new Set();
  for(const l of w.lo){
    const ds=de?[...l.can].sort((a,b)=>w.dk[a].gio-w.dk[b].gio):l.can;let gay=false;
    for(const id of ds){
      if(da.has(id))continue;const d=w.dk[id];
      for(let c=1;c<=3;c++){
        if(g>=HET)return {g:HET,uong,den:false};
        if(d.co||!d.can){const x=d.co?d.gio*.35:d.gio;g+=x;uong+=x;da.add(id);break;}  // có sẵn vẫn học lại một phần rồi mới nhận ra
        if(d.tu&&c>=d.cach){g+=d.gio;da.add(id);break;}
        g+=d.gio*.75*(c===1?1:.6);uong+=d.gio*.75*(c===1?1:.6);if(c===3){gay=true;if(muon){g+=3;if(d.muon){gay=false;da.add(id);}else uong+=3;}}
      }
      if(gay)break;
    }
    if(!gay&&xong(w,l,da))return {g,uong,den:g<HET};
  }
  return {g,uong,den:false};
}
// Hỏi có cấu trúc một lần rồi xây: đo hết trước, không có vòng thử cách, không đi vòng.
function hoiRoiXay(w){
  let g=0,uong=0;const da=new Set(),dung=()=>w.r()>=w.p.nhieu;
  for(const l of w.lo){let gay=false;
    const thieu=l.can.filter(id=>{if(da.has(id))return false;g+=2;const c=w.dk[id].co;const t=dung()?c:!c;if(t&&!c&&w.dk[id].can)gay=gay;return !t;});
    for(const id of thieu){const d=w.dk[id];
      for(let c=1;c<=3;c++){
        if(g>=HET)return {g:HET,uong,den:false};
        if(d.co||!d.can){const x=d.co?d.gio*.35:d.gio;g+=x;uong+=x;da.add(id);break;}
        if(d.tu&&c>=d.cach){g+=d.gio;da.add(id);break;}
        g+=d.gio*.75*(c===1?1:.6);uong+=d.gio*.75*(c===1?1:.6);if(c===3)gay=true;}
      if(gay)break;}
    if(!gay){ // phần tưởng có mà không có lộ ra ở cuối
      for(const id of l.can)if(!da.has(id)&&w.dk[id].can&&!w.dk[id].co){const d=w.dk[id];if(d.tu){g+=d.gio*1.2;uong+=d.gio*.2;da.add(id);}else gay=true;}
      if(!gay&&xong(w,l,da))return {g,uong,den:g<HET};}
  }
  return {g,uong,den:false};
}
function kienMenh(w,seed,muon=true){
  const N='2027-01-01',r=rng(seed^991);let g=0,uong=0,n=0,b=trong();
  const that=t=>r()>=w.p.nhieu?t:!t,cachDa={},thu={};
  b=ghi(b,{loai:'lap-chi',ngay:N,text:'x',phan:'tinh-huong'},...Object.keys(w.dk).map(id=>({loai:'them-dk',ngay:N,id,text:id,nguon:'ai',do:'đo mốc này',vai:'nen'})),
    ...w.lo.map(l=>({loai:'them-lo',ngay:N,id:l.id,ten:l.id,y:'y',can:l.can})),{loai:'chon-lo',ngay:N,id:'l0'});
  while(g<HET&&n<140){
    const s=dung(b),d=docBan(s);if(!d.theo)break;
    if(d.theo.dks.every(x=>['vung','thua'].includes(x.tt))){
      if(d.theo.can.every(id=>!w.dk[id].can||w.dk[id].co))return {g,uong,den:g<HET,n};
      // sáng nhầm: thực tại phát hiện ở lần dùng thật
      const sai=d.theo.can.filter(id=>w.dk[id].can&&!w.dk[id].co);g+=8;uong+=8;
      b=ghi(b,...sai.map(dk=>({loai:'ghi-chung',ngay:N,dk,muc:4,huong:-1})));n++;continue;}
    const u=buocKe(s,d);if(!u)break;
    const c=w.dk[u.dk],id='t'+n++;let gio=u.gio,kq,muc=2,cach=u.kieu+n;
    if(u.kieu==='hoi')kq=that(c.can);
    else if(u.kieu==='do'){kq=that(c.co);if(!c.can)uong+=gio;}
    else if(u.kieu==='trinh'){kq=that(c.co);muc=3;}
    else if(u.kieu==='thu'){const k=cachDa[u.dk]=(cachDa[u.dk]??0)+1;cach='cách '+k;kq=that(c.tu&&k>=c.cach);if(!kq||!c.can)uong+=gio;}
    else if(u.kieu==='luyen'){const du=c.tu&&(cachDa[u.dk]??1)>=c.cach;
      if(c.co){gio=2;kq=true;muc=3;}
      else if(du){gio=c.gio;c.co=true;kq=true;muc=3;if(!c.can)uong+=gio;}
      else{gio=c.gio*.5;uong+=gio;kq=false;cach='cách '+(cachDa[u.dk]??1);}}
    else if(u.kieu==='muon'){kq=muon&&c.muon;muc=3;cach='mượn '+n;if(kq)c.co=true;else uong+=gio;}
    g+=gio;
    b=ghi(b,{loai:'mo-thu',ngay:N,id,dk:u.dk,kieu:u.kieu,viec:id,cach,dat:'a',bac:'b',han:themNgay(N,14)},{loai:'dong-thu',ngay:N,id,lam:'du',kq:kq?'dat':'khong',muc,gio:0,loi:'x'});
    const s2=dung(b),d2=docBan(s2),p=phanDinh(s2,d2,u.dk);
    if(p?.tang==='con-duong'){
      const con=d2.mo.filter(l=>l.id!==d2.theo.id&&!l.can.includes(u.dk)).sort((x,y)=>y.vung-x.vung);
      if(!con.length)break;
      b=ghi(b,{loai:'gac-lo',ngay:N,id:d2.theo.id,vi:'x'},{loai:'chon-lo',ngay:N,id:con[0].id});}
  }
  return {g:Math.min(g,HET),uong,den:false,n};
}
const giua=x=>{const a=[...x].sort((p,q)=>p-q);return a[a.length>>1]??NaN;};
const N=300,ra={},HAT=+(process.argv.find(a=>/^\d+$/.test(a))??90001);
for(const k of Object.keys(THE)){ra[k]={};
  for(const [ten,f] of [['Chia nhỏ mục tiêu',w=>chiaNho(w,false)],['Dễ làm trước',w=>chiaNho(w,true)],['Chia nhỏ, kẹt thì mượn',w=>chiaNho(w,false,true)],['Hỏi một lần rồi xây',w=>hoiRoiXay(w)],['Kiến Mệnh, cấm mượn',(w,s)=>kienMenh(w,s,false)],['Kiến Mệnh',(w,s)=>kienMenh(w,s)]]){
    const r=[];for(let i=0;i<N;i++)r.push(f(theGioi(k,i*7919+HAT),i));
    ra[k][ten]={toiNoi:Math.round(100*r.filter(x=>x.den).length/N),gioGiua:Math.round(giua(r.filter(x=>x.den).map(x=>x.g))),congUong:Math.round(r.reduce((n,x)=>n+x.uong,0)/N),tongGio:Math.round(r.reduce((n,x)=>n+x.g,0)/N)};}}
for(const [k,v] of Object.entries(ra)){console.log('\n'+k);console.table(v);}
if(process.argv.includes('--ghi'))fs.writeFileSync(new URL('mo-phong.json',import.meta.url),JSON.stringify(ra,null,1));
