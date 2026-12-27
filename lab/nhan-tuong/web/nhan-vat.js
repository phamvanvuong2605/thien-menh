// Nhân vật sống: trạng thái, quán tính, trộn động tác. Không chạm DOM, không chạm Canvas, chạy được trong node.
export const K=43/64;                       // 1 ô bản đồ -> mét theo hai trục màn hình (64 đơn vị Canvas = 1 mét)
export const DOC=Math.asin(23/43);          // camera làng nhìn xuống 32,3 độ
export const raMet=p=>({x:(p.x-p.y)*K,z:(p.x+p.y)*K});
export const raO=(x,z)=>({x:(x/K+z/K)/2,y:(z/K-x/K)/2});
const kep=(v,a,b)=>Math.max(a,Math.min(b,v)),muot=(a,b,k,dt)=>a+(b-a)*(1-Math.exp(-k*dt));
export const goc=a=>{a=(a+Math.PI)%(2*Math.PI);if(a<0)a+=2*Math.PI;return a-Math.PI;};
// Tính nết từng cảnh giới khi vận động: gia tốc, hãm, tốc độ xoay người, độ đổ người, thời gian giữ kiếm.
export const TINH={
  pham:{tang:5.5,ham:6.5,xoay:7.5,do:.030,giu:2.6,ne:1.35,nhinTruoc:.55},
  khi:{tang:11,ham:12,xoay:11,do:.022,giu:3.0,ne:2.1,nhinTruoc:.75},
  truc:{tang:8.5,ham:8,xoay:9,do:.012,giu:3.2,ne:2.5,nhinTruoc:.7},
  dan:{tang:7,ham:6.5,xoay:7.5,do:.004,giu:2.2,ne:3.0,nhinTruoc:.45},
};
export class NhanVat{
  constructor(cap,clip,o={}){this.cap=cap;this.co=o.co??1;this.clip=clip;this.x=o.x??0;this.z=o.z??0;this.yaw=o.yaw??0;this.v=0;this.vx=0;this.vz=0;this.pha=0;this.tg=0;this.lop=[];this.viec=null;this.rut=0;this.giu=0;this.ngoi=false;
    this.nhinY=0;this.nhinX=0;this.do=0;this.nga=0;this.nhin=null;this.di=o.di??((x,z)=>({x,z}));this.wDi=0;this.wChay=0;this.wThu=0;this.wNgoi=0;this.su=[];}
  get tinh(){return TINH[this.cap];}
  dai(k){const c=this.clip[k];return (c.khung-(c.lap?0:1))/c.fps;}
  // Ra kiếm: bấm liên tiếp thì nối chiêu theo từng đoạn, ngừng bấm thì thu thế.
  kiem(){this.ngoi=false;this.giu=this.tinh.giu;const d=this.clip.kiem.moc.doan;
    if(this.viec?.ten==='kiem'){if(this.viec.doan<d.length-1)this.viec.tiep=true;return false;}
    if(this.viec&&this.viec.ten!=='bai'&&this.viec.ten!=='cham')return false;
    this.batDau('kiem',{doan:0,ket:d[0][1]});this.su.push({loai:'rut'});return true;}
  ne(hx=Math.sin(this.yaw),hz=Math.cos(this.yaw)){if(this.viec?.ten==='ne'||this.viec?.ten==='trung')return false;const l=Math.hypot(hx,hz)||1;this.ngoi=false;this.yaw=Math.atan2(hx,hz);this.batDau('ne',{hx:hx/l,hz:hz/l});this.su.push({loai:'ne'});return true;}
  trung(){this.ngoi=false;this.batDau('trung');}
  lam(k){if(this.viec)return false;this.ngoi=false;this.batDau(k);return true;}
  tinhToa(){if(this.viec)return;this.ngoi=!this.ngoi;}
  batDau(ten,them={}){this.chotGoc();this.viec={ten,t:0,...them};}
  // Dời gốc theo bước chân của động tác để thân không trượt khi chuyển trạng thái.
  chotGoc(){const w=this.viec;if(!w)return;const dz=this.gocZ?.(w.ten,w.t)??0;this.lop.push({clip:w.ten,t:w.t,w:1,dz:(w.dz??0)-dz,tat:true});this.doi(dz);this.viec=null;}
  doi(dz){if(!dz)return;const a=Math.sin(this.yaw)*dz,b=Math.cos(this.yaw)*dz;this.x+=a;this.z+=b;}
  buoc(dt,lenh={x:0,z:0,chay:false}){
    const n=this.tinh,s=this.su;this.su=[];this.tg+=dt;const C=this.clip,vd=C.di.moc.v,vc=C.chay.moc.v;let hx=lenh.x,hz=lenh.z;const co=Math.hypot(hx,hz);if(co>.01){hx/=co;hz/=co;}
    if(this.viec){const w=this.viec,t0=w.t;w.t+=dt;const c=C[w.ten];
      for(const m of c.moc.trung??[])if(t0<m&&w.t>=m)s.push({loai:'trung',t:m,doan:w.doan??0});
      for(const [a,b,d] of c.moc.tien??[]){const e=q=>1-(1-kep((q-a)/(b-a),0,1))**2.4,m=d*(e(w.t)-e(t0));if(m){const q=this.di(this.x+Math.sin(this.yaw)*m,this.z+Math.cos(this.yaw)*m);this.x=q.x;this.z=q.z;}}
      if(w.ten==='kiem'){const d=c.moc.doan;this.giu=n.giu;if(w.tiep&&w.t>=(d[w.doan][2]??w.ket-.10)){if(d[w.doan][2])w.t=d[w.doan+1][0];w.doan++;w.ket=d[w.doan][1];w.tiep=false;}
        else if(w.t>=w.ket)this.chotGoc();}
      else if(w.ten==='ne'){const u=w.t/this.dai('ne'),p=kep(1-u,0,1),v=n.ne*2.6/this.dai('ne')*p*p*p*1.55;const q=this.di(this.x+w.hx*v*dt,this.z+w.hz*v*dt);this.x=q.x;this.z=q.z;if(u>=.92)this.chotGoc();}
      else if(w.t>=this.dai(w.ten)||(co>.01&&(w.ten==='bai'||w.ten==='cham')))this.chotGoc();
      this.v=muot(this.v,0,10,dt);
    }else{
      if(co>.01)this.ngoi=false;
      const muc=co>.01?(lenh.chay?vc:vd*(lenh.nhanh??1)):0;let lech=0;
      if(muc){const y=Math.atan2(hx,hz);lech=goc(y-this.yaw);const q=1-Math.exp(-n.xoay*dt);this.yaw=goc(this.yaw+lech*q);this.do=muot(this.do,kep(lech*this.v*1.0,-1,1),8,dt);
        const cham=Math.abs(lech)>1.7?.15:1-Math.abs(lech)*.25;const v0=this.v;this.v=v0<muc*cham?Math.min(muc*cham,v0+n.tang*dt):Math.max(muc*cham,v0-n.ham*1.6*dt);this.nga=muot(this.nga,(this.v-v0)/dt*n.do,8,dt);}
      else{const v0=this.v;this.v=Math.max(0,v0-n.ham*dt);this.do=muot(this.do,0,6,dt);this.nga=muot(this.nga,(this.v-v0)/dt*n.do,8,dt);}
      if(this.v>0){const q=this.di(this.x+Math.sin(this.yaw)*this.v*dt,this.z+Math.cos(this.yaw)*this.v*dt);const that=Math.hypot(q.x-this.x,q.z-this.z)/dt;this.x=q.x;this.z=q.z;if(that<this.v*.4)this.v=muot(this.v,that,14,dt);}
      this.nhinDich=muc?kep(lech,-.95,.95)*n.nhinTruoc:null;
    }
    // sải chân nối liền giữa đi và chạy: quãng đường quyết định nhịp, nên chân không trượt
    const sd=vd*this.co*this.dai('di'),sc=vc*this.co*this.dai('chay'),u=kep((this.v-vd)/(vc-vd),0,1),sai=sd+(sc-sd)*u,p0=this.pha;
    this.pha=(this.pha+(this.v/Math.max(sai*kep(this.v/vd,.55,1),.01))*dt)%1;
    if(this.v>.25)for(const m of [0,.5])if((p0<=m&&this.pha>m&&this.pha-p0<.5)||(m===0&&this.pha<p0))s.push({loai:'cham',chan:m?'l':'r',v:this.v});
    this.giu=Math.max(0,this.giu-dt);if(this.v>.6&&!this.viec)this.giu=Math.min(this.giu,.35);
    const rut=this.giu>0?1:0;if(rut!==this._r){this._r=rut;if(!rut)s.push({loai:'tra'});}this.rut=rut?Math.min(1,this.rut+dt/.11):Math.max(0,this.rut-dt/.22);
    const f=(k,m,r)=>this[k]=muot(this[k],m,r,dt);f('wDi',kep(this.v/(vd*.75),0,1),16);f('wChay',u,12);f('wThu',this.giu>0?1:0,9);f('wNgoi',this.ngoi&&!this.ngoiRieng?1:0,this.ngoi?3.2:6);
    // ánh mắt đi trước, thân theo sau
    const d=this.nhinDich??(this.nhin?kep(goc(Math.atan2(this.nhin.x-this.x,this.nhin.z-this.z)-this.yaw),-1,1)*(Math.abs(goc(Math.atan2(this.nhin.x-this.x,this.nhin.z-this.z)-this.yaw))<2?.9:0):0);this.nhinY=muot(this.nhinY,this.viec?0:d,this.cap==='dan'?3:6,dt);
    for(const l of this.lop)if(l.tat){l.w-=dt/.20;l.t+=dt;}this.lop=this.lop.filter(l=>l.w>0);
    return s;
  }
  // Danh sách động tác cần trộn cho khung hình này.
  tron(){
    const D=[],T=this.tg,di=this.pha*this.dai('di'),ch=this.pha*this.dai('chay'),nen=[];
    const g=this.wDi,c=this.wChay,th=this.wThu*(1-g),ng=this.wNgoi*(1-g);nen.push(['dung',T,(1-g)*(1-this.wThu)*(1-this.wNgoi)],['thu',T,th*(1-this.wNgoi)],['ngoi',T,ng],['di',di,g*(1-c)],['chay',ch,g*c]);
    const vao=this.viec?kep(this.viec.t/.09,0,1):0;let con=1-vao;if(this.viec)D.push({clip:this.viec.ten,t:this.viec.t,w:vao,dz:0});
    for(const l of this.lop){const w=con*kep(l.w,0,1)*kep(l.w,0,1);D.push({clip:l.clip,t:l.t,w,dz:l.dz});con-=w;}
    for(const [clip,t,w] of nen)if(w*con>.004)D.push({clip,t,w:w*con,dz:0});
    return D;
  }
}
