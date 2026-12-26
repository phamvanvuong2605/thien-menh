// Nhịp thở: ngồi yên và thở cùng một nơi. Giữ phím xuống là hít vào, thả ra là thở ra.
// Không có thanh chờ: chỉ có hợp nhịp hay lạc nhịp, và mỗi nơi có hơi thở riêng.
import {kep} from './toan.js';
export function taoNhip(ten,mau,{can=9,mat=1.1,lech=.24,truot=false}={}){return {ten,mau,can,mat,lech,truot,i:0,t:0,tong:0,hoa:truot?.35:0,hop:false,lien:0,xong:false,hong:false};}
export const dangHit=n=>n.i%2===0;
export const doDai=n=>n.mau[n.i%n.mau.length];
export function buocNhip(n,giu,dt){
  if(n.xong||n.hong)return n;
  n.t+=dt;n.tong+=dt;
  const d=doDai(n),gan=n.t<n.lech||d-n.t<n.lech*.6;
  if(n.t>=d){n.t-=d;n.i++;}
  n.hop=giu===dangHit(n)||gan;n.lien=n.hop?n.lien+dt:0;
  n.hoa=kep(n.hoa+dt/n.can*(n.hop?1+Math.min(.5,n.lien*.05):-n.mat),0,1);
  if(n.hoa>=1)n.xong=true;else if(n.truot&&n.hoa<=0)n.hong=true;
  return n;
}
