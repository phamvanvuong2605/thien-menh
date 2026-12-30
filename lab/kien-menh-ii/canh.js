// Cảnh: chỗ đang đứng (thềm đá), những lối đi (thung lũng), điều muốn tới (đỉnh núi).
// Tranh nền là tranh có sẵn của dự án. Mọi chữ là chữ thật của trang, bấm được, đọc được bằng máy đọc.
import {tenMuc} from './engine/doc.js';
export const esc=x=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const gon=(t,n)=>{t=String(t??'');if(t.length<=n)return t;const c=t.slice(0,n);return c.slice(0,Math.max(c.lastIndexOf(' '),n*.6))+'…';};

const thuTu=c=>(c.tt==='theo'?0:c.co&&c.con!==null?1:c.di==='duoc'?2:c.di==='gan'?3:4);
export function chonHien(b,w){
  const cua=b.cua.filter(c=>!['gac'].includes(c.tt)&&(!b.chi||!c.chi||c.chi===b.chi.id||c.co)&&!c.quaHan).sort((x,y)=>(x.tt==='khep')-(y.tt==='khep')||thuTu(x)-thuTu(y)).slice(0,4).sort((x,y)=>x.ngay.localeCompare(y.ngay)||x.id.localeCompare(y.id)); // chỗ của mỗi lối đứng yên, chọn lối nào cũng vậy
  const can=new Set(cua.filter(c=>c.tt!=='khep').flatMap(c=>c.thieu.map(d=>d.id)));
  const het=[...b.dieu.values()].filter(d=>can.has(d.id)).sort((x,y)=>y.giu.length-x.giu.length),thieu=het.slice(0,w>640?3:2);
  return {cua,thieu,khuat:het.length-thieu.length,nen:b.nen.slice(0,w>640?6:4)};
}
const trangCua=c=>c.tt==='qua'?'đã qua':c.tt==='khep'?'đã khép':c.con!==null&&c.con>=0?(c.con===0?'khép hôm nay':`còn ${c.con} ngày`):c.tt==='theo'&&c.di==='duoc'?'':c.di==='duoc'?'đi được':c.di==='chua-ro'?'chưa rõ cần gì':`còn thiếu ${c.thieu.length} điều`;

export function canh(b,{w,chon=null}={}){
  const V=chonHien(b,w);
  const dinhDiem=b.chi??b.toi;
  if(!dinhDiem&&!V.cua.length&&!V.nen.length)return '<div class="canh trong-tron"></div>';
  const H=!V.cua.length?(w>640?460:500):w>640?660:800,X=p=>p*w/100,Y=p=>p*H/100;
  const cot=w>640?[[14,30],[38,22],[63,31],[84,40]]:[[26,24],[74,30],[27,39],[73,45]];
  const tcot=w>640?{1:[[50,57]],2:[[34,56],[66,59]],3:[[24,55],[51,60],[78,57]]}:{1:[[50,60]],2:[[28,59],[73,62]],3:[[25,57],[74,60],[36,66]]};
  const P=new Map(),T=new Map();
  V.cua.forEach((c,i)=>P.set(c.id,cot[i]));V.thieu.forEach((d,i)=>T.set(d.id,tcot[V.thieu.length][i]));
  const goc=[50,w>640?74:73],dinh=[w>640?50:50,w>640?12:14];
  const cong=(a,z,l=.5)=>`M${X(a[0])} ${Y(a[1])}C${X(a[0])} ${Y(a[1]-(a[1]-z[1])*l)} ${X(z[0])} ${Y(z[1]+(a[1]-z[1])*l)} ${X(z[0])} ${Y(z[1])}`;
  const net=[];
  for(const c of V.cua){
    const p=P.get(c.id),lop=[c.tt==='theo'?'theo':'',c.tt==='khep'?'khep':'',c.id===chon?'chon':''].join(' ');
    const qua=c.thieu.map(d=>T.get(d.id)).filter(Boolean);
    if(!qua.length)net.push(`<path class="net ${c.di==='duoc'||c.tt==='qua'?'lien':'dut'} ${lop}" d="${cong(goc,p)}"/>`);
    // Lối còn thiếu: liền tới chỗ thiếu, đứt từ đó trở đi.
    for(const q of qua)net.push(`<path class="net lien mo ${lop}" d="${cong(goc,q)}"/><path class="net dut ${lop}" d="${cong(q,p)}"/>`);
    net.push(`<path class="net ${c.tt==='qua'?'lien':'xa'} ${lop}" d="${cong(p,dinh)}"/>`);
  }
  const nut=(id,loai,p,html,lop='')=>`<button class="moc ${loai} ${lop} ${id===chon?'chon':''}" data-l="xem" data-id="${esc(id)}" style="left:${p[0]}%;top:${p[1]}%">${html}</button>`;
  return `<div class="canh" style="height:${H}px"><svg viewBox="0 0 ${w} ${H}" width="${w}" height="${H}" aria-hidden="true">${net.join('')}</svg>
  ${dinhDiem?`<button class="moc dinh ${b.toi?'toi':''}" data-l="xem-chi" style="left:50%;top:3%"><b>${esc(gon(dinhDiem.text,90))}</b><small>${b.toi?`Đã tới ngày ${b.toi.ls.at(-1).ngay.split('-').reverse().map(Number).join('/')}`:'Điều đang theo'}</small></button>`:''}
  ${V.cua.map(c=>nut(c.id,'cua',P.get(c.id),`<i class="cong ${c.di==='duoc'||c.tt==='qua'?'mo':''} ${c.tt==='khep'?'khep':''}"></i><b>${esc(gon(c.text,44))}</b><small>${[c.tt==='theo'?'đang đi':'',trangCua(c)].filter(Boolean).join(', ')}</small>`,c.tt==='khep'?'khep':c.co?'dip':'')).join('')}
  ${V.thieu.map(d=>nut(d.id,'thieu',T.get(d.id),`<i class="khe"></i><b>${esc(gon(d.text,48))}</b><small>${d.giu.length>1?`${d.giu.length} lối đi cần điều này`:tenMuc(d).toLowerCase()}</small>`)).join('')}
  <div class="them"><span class="dung">Chỗ đang đứng</span>${V.nen.length?`<ul>${V.nen.map(d=>`<li><button class="da ${d.tt}" data-l="xem" data-id="${esc(d.id)}">${esc(gon(d.text,46))}</button></li>`).join('')}</ul>`:'<p>Chưa kể mình đang có gì. Nghề, đồ dùng, người quen, giờ rảnh đều tính.</p>'}${V.khuat>0?`<button class="chu" data-l="mo-so">còn thiếu thêm ${V.khuat} điều chưa vẽ ở đây</button>`:''}${b.nen.length>V.nen.length?`<button class="chu" data-l="xem-nen">và ${b.nen.length-V.nen.length} điều nữa</button>`:''}</div></div>`;
}
