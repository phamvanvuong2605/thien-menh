// Người dẫn: game giữ quyền đi đứng, va chạm, tốc độ; lớp này chỉ đọc chỗ đứng thật của nhân vật rồi suy ra nhịp chân, hướng nhìn, độ ngả. Không chạm DOM, chạy được trong node.
import {DOC,NhanVat,goc} from './nhan-vat.js';
export const YAW_NGOI=.87; // tranh ngồi chỉ có một hướng Đông Nam, không lật gương
const kep=(v,a,b)=>Math.max(a,Math.min(b,v)),HUONG={'1,1':.87,'-1,1':-.87,'1,-1':2.27,'-1,-1':-2.27};
export class NguoiDan extends NhanVat{
  constructor(clip,o){super('truc',clip,o);this.truoc=null;this.dang='idle';this.ep=false;this.vTai=0;}
  // at: chân trên mặt tranh thế giới của game (64 đơn vị = 1 mét). huong: {x:±1,y:±1}. dang: idle, walk, run, talk, meditate.
  theo(dt,at,huong,dang){
    const p=this.truoc??at;this.truoc={x:at.x,y:at.y};let mx=(at.x-p.x)/64,mz=(at.y-p.y)/64/Math.sin(DOC),d=Math.hypot(mx,mz);if(d>1.2)mx=mz=d=0; // đổi chỗ đột ngột: không phải bước chân
    const h=Math.max(dt,1e-3),f=(k,m,r)=>this[k]+=(m-this[k])*(1-Math.exp(-r*h)),di=dang==='walk'||dang==='run',v0=this.v;this.tg+=dt;
    f('v',d/h,d?26:20);if(!d&&this.v<.12)this.v=0;f('nga',kep((this.v-v0)/h*.006,-.07,.07),7);
    if(di){this.ep=false;if(this.viec)this.chotGoc();}
    if(dang==='talk'&&this.dang!=='talk'&&!this.viec){this.ngoi=this.ep=false;this.batDau('bai');}this.dang=dang;this.ngoi=(dang==='meditate'||this.ep)&&!di;
    // hướng: đi thì theo đúng đường đi, đứng thì chỉ xoay khi game đổi hướng nhìn
    let dich=null;if(d/h>.35)dich=Math.atan2(mx,mz);else if(this.ngoi)dich=YAW_NGOI;else if(!di){const s=Math.sin(this.yaw),c=Math.cos(this.yaw);if((s*huong.x<-.12)||(c*huong.y<-.12))dich=HUONG[huong.x+','+huong.y]??null;if(dich!==null)this.xoay=dich;else if(this.xoay!=null)dich=this.xoay;}
    if(dich!==null){const l=goc(dich-this.yaw);this.yaw=goc(this.yaw+l*(1-Math.exp(-(di?15:11)*h)));f('do',kep(l*this.v*.5,-1,1),8);this.quay=this.ngoi&&Math.abs(l)>.14?dich:null;if(Math.abs(l)<.03)this.xoay=null;}else{f('do',0,6);this.quay=null;}
    if(this.viec){this.viec.t+=dt;if(this.viec.t>=this.dai(this.viec.ten))this.chotGoc();}
    // quãng đường thật quyết định nhịp chân
    const C=this.clip,vd=C.di.moc.v,vc=C.chay.moc.v,u=kep((this.v-vd*1.18)/(vc*.93-vd*1.18),0,1),sd=vd*this.co*this.dai('di'),sc=vc*this.co*this.dai('chay'),sai=(sd+(sc-sd)*u)*kep(this.v/vd,.55,1);this.pha=(this.pha+d/Math.max(sai,.01))%1;
    f('wDi',kep(this.v/(vd*.75),0,1),16);f('wChay',u,12);this.wThu=this.wNgoi=0;f('nhinY',0,6);for(const l of this.lop){l.w-=dt/.20;l.t+=dt;}this.lop=this.lop.filter(l=>l.w>0);}
}
