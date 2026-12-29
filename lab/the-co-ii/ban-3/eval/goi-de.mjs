// Gói 54 cuốn sổ cho các đối chứng đọc: 30 cảnh mù E, F và 24 lần chụp sổ thường ngày G, H. Không kèm đáp án.
import {readFileSync,writeFileSync} from 'node:fs';
import {docCanh} from './canh.mjs';
const THU=['Chủ nhật','thứ Hai','thứ Ba','thứ Tư','thứ Năm','thứ Sáu','thứ Bảy'],n=x=>x?Number(x.slice(8))+'/'+Number(x.slice(5,7)):'chưa định ngày';
export const viet=c=>c.ma+' · Bây giờ là '+c.gio+' '+THU[new Date(c.ngay+'T12:00Z').getUTCDay()]+' '+n(c.ngay)+'/2027\n'+
  c.so.map((x,i)=>'  '+i+'. '+x.dong+'  [ghi '+n(x.ghi)+(x.xong?'; ĐÃ XONG '+n(x.xong):'; định làm: '+n(x.lam))+']').join('\n')+
  (c.mucTieu??[]).map(m=>'\n  Mục tiêu: '+m.ten+' '+m.dich+' '+m.donVi+(m.han?', hạn '+n(m.han):'')+'; đã ghi: '+(m.ghi??[]).map(g=>n(g[0])+' '+g[1]).join(', ')).join('');
export function chup(){
  const ra=[];
  for(const f of 'GH')for(const [i,p] of JSON.parse(readFileSync(new URL('../../eval/so-'+f+'.json',import.meta.url))).entries())for(const ngay of ['2027-01-08','2027-01-15','2027-01-22']){
    const so=p.so.filter(x=>x.ghi<ngay).map(x=>({dong:x.dong,ghi:x.ghi,lam:(x.lam??[]).filter(l=>l[0]<ngay).at(-1)?.[1]??null,xong:x.xong&&x.xong<ngay?x.xong:null})).filter(x=>!x.xong||x.xong>=ngay.slice(0,8)+'01');
    ra.push({ma:f+(i+1)+'-'+ngay.slice(8),ngay,gio:'07:30',so,mucTieu:(p.mucTieu??[]).map(m=>({...m,ghi:(m.ghi??[]).filter(g=>g[0]<ngay)}))});
  }
  return ra;
}
export const tatCa=()=>[...docCanh('EF'),...chup()];
if(process.argv[2])writeFileSync(process.argv[2],tatCa().map(viet).join('\n\n')+'\n');
