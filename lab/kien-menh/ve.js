// Vẽ Mệnh Đồ. Thuần: vào là trạng thái, ra là chuỗi SVG và vị trí nhãn. Sương che điều chưa biết,
// đèn chỉ sáng khi thực tại đáp lại; số đèn sáng quyết định ánh sáng trên đỉnh.
const W=360,H=600;
const nhieu=s=>()=>(s=(s*16807)%2147483647)/2147483647;
export function xepDen(l,chung){                                  // từ chân núi lên đỉnh
  const hang=d=>(chung.includes(d.id)?0:10)+(d.vai==='mui'?20:0)+(d.the==='muon'?-5:0);
  return [...l.dks].sort((a,b)=>hang(a)-hang(b));
}
const diem=(n,lech=0)=>Array.from({length:n},(_,i)=>{
  const k=n===1?.5:i/(n-1),y=540-k*(540-168);
  return [180+(i%2?-1:1)*(34-14*k)+lech*(1-k*.7),y];
});
const net=p=>{let d=`M ${p[0]}`;for(let i=1;i<p.length;i++){const [a,b]=[p[i-1],p[i]],m=(a[1]+b[1])/2;d+=` C ${a[0]} ${m} ${b[0]} ${m} ${b[0]} ${b[1]}`;}return d;};
function nui(seed,y,bien,mau){const r=nhieu(seed);let d=`M -5 ${H} L -5 ${y}`;
  for(let x=-5;x<=W+5;x+=12){const c=Math.abs(x-180)/180;d+=` L ${x} ${(y-bien*(1-c*c)+(r()-.5)*bien*.09).toFixed(1)}`;}return `<path d="${d} L ${W+5} ${H} Z" fill="${mau}"/>`;}
const den=([x,y],tt,ke)=>{
  const s={vung:['#f0cf8c','#f0cf8c',1],dau:['#8a7347','#dec087',1],thieu:['#0e1715','#d98b73',1],chan:['#0e1715','#d98b73',1],mo:['#26332e','#6d7a70',.8],thua:['none','#54615a',.6]}[tt];
  return `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)})" opacity="${s[2]}">${tt==='vung'?'<circle r="30" fill="url(#hao)"/>':tt==='dau'?'<circle r="16" fill="url(#hao)" opacity=".5"/>':''}
    ${ke?'<circle r="15" fill="none" stroke="#dec087" stroke-width="1" stroke-dasharray="2 4"/>':''}
    <path d="M-8 -5 L0 -11 L8 -5 Z" fill="${tt==='vung'?'#6d5a33':'#33433c'}"/><rect x="-5" y="-5" width="10" height="9" rx="1" fill="${s[0]}" stroke="${s[1]}" stroke-width="1.3"/><path d="M-7 4 H7 L5 8 H-5 Z" fill="${tt==='vung'?'#6d5a33':'#33433c'}"/>
    ${tt==='chan'?'<path d="M-9 -9 L9 9 M9 -9 L-9 9" stroke="#d98b73" stroke-width="1.6"/>':''}</g>`;};
export function veDo({lo,mo,chung,ke}){
  const ds=xepDen(lo,chung),p=diem(ds.length),vung=ds.filter(d=>d.tt==='vung').length,can=ds.filter(d=>d.tt!=='thua').length||1,sang=vung/can;
  const phu=mo.filter(l=>l.id!==lo.id).map((l,i)=>net([...diem(l.dks.length,[-105,105,-60,75,-130,130,-85][i%7]),[180,112]]));
  // Nét đường đậm tới ngọn đèn sáng liền nhau cuối cùng, phần còn lại là nét đứt.
  let toi=0;while(toi<ds.length&&['vung','thua'].includes(ds[toi].tt))toi++;
  const svg=`<svg viewBox="0 0 ${W} ${H}" aria-hidden="true"><defs>
    <linearGradient id="troi" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1a2a2a"/><stop offset=".3" stop-color="#24352f"/><stop offset="1" stop-color="#0d1715"/></linearGradient>
    <radialGradient id="hao"><stop offset="0" stop-color="#ffdf9c" stop-opacity=".75"/><stop offset="1" stop-color="#ffdf9c" stop-opacity="0"/></radialGradient>
    <radialGradient id="rang"><stop offset="0" stop-color="#f4d79a" stop-opacity="${(.16+.7*sang).toFixed(2)}"/><stop offset="1" stop-color="#f4d79a" stop-opacity="0"/></radialGradient>
    <filter id="nhoe" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="9"/></filter></defs>
    <rect width="${W}" height="${H}" fill="url(#troi)"/><circle cx="180" cy="118" r="${(70+110*sang).toFixed(0)}" fill="url(#rang)"/>
    ${nui(11,250,86,'#1d2e29')}${nui(29,270,150,'#182722')}${nui(47,430,150,'#13201c')}${nui(83,590,110,'#0f1a17')}
    ${phu.map(d=>`<path d="${d}" fill="none" stroke="#7f9186" stroke-width="1.2" opacity=".28"/>`).join('')}
    <path d="${net([...p,[180,112]])}" fill="none" stroke="#a9b8a9" stroke-width="2" stroke-dasharray="1 7" stroke-linecap="round" opacity=".75"/>
    ${toi>1?`<path d="${net(p.slice(0,toi))}" fill="none" stroke="#dec087" stroke-width="3" stroke-linecap="round" opacity=".85"/>`:''}
    ${ds.map((d,i)=>den(p[i],d.tt,d.id===ke)).join('')}
    <g class="suong" filter="url(#nhoe)">${ds.map((d,i)=>d.tt==='mo'?`<ellipse cx="${p[i][0]+(i%2?14:-14)}" cy="${p[i][1]+4}" rx="62" ry="13" fill="#b9c9c1" opacity=".34"/>`:'').join('')}</g></svg>`;
  // Nhãn đứng phía ngoài của khúc quanh để không đè lên đường.
  return {svg,nhan:ds.map((d,i)=>({d,phai:i%2===0,x:p[i][0]/W*100,y:p[i][1]/H*100}))};
}
