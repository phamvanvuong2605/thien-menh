// Cô Ảnh ở Kính Đầm: sinh linh đáng kính sợ. Bóng dưới nước đi trước hình trên cạn; ai chỉ nhìn hình thì luôn chậm.
import {giao,dau,toi,kep} from '../toan.js';
const MAU=12,BO={x0:-3090,x1:-1820},NEN=-34;
export const DON={mo:{mo:.16,ra:.10,hoi:.46,phi:1.5},quet:{mo:.18,ra:.16,hoi:.50,phi:2},bo:{mo:.62,ra:.12,hoi:.85,phi:2},luot:{mo:.10,ra:.36,hoi:.46,phi:2}};
const doi=(o,tt)=>{o.tt=tt;o.tg=0;};
export const lechCua=s=>[.62,.54,.60][s.pha];
export const coAnh={
  id:'co-anh',ten:'Cô Ảnh',loai:'linh',yen:s=>!s.dau,
  tao:()=>({x:-2560,y:NEN,mat:1,mau:MAU,tt:'dung',tg:0,pha:0,cho:1.6,dau:false,thang:false,ke:[],anh:{x:-2560,y:NEN,mat:1,tt:'dung',tg:0},chop:0,mo:0,lan:0,than:0}),
  trungDon(w,s,d){
    if(w.noi!=='nui'||s.tt==='cui'||!giao({x0:s.x-46,x1:s.x+46,y0:s.y,y1:s.y+150},d))return false;
    if(!s.dau){if(d.vat)return false;s.dau=true;s.mau=MAU;s.pha=0;s.cho=.9;s.ke=[];doi(s,'lui');s.dich=kep(s.x+dau(s.x-w.h.x)*330,BO.x0,BO.x1);s.lan++;if(w.dauTien('gap-anh'))w.kySu('gap-anh');w.bao('anh-vao',{});return true;}
    if(s.tt==='hoi'||s.tt==='gay'){
      s.mau-=d.dmg;s.chop=.12;w.bao('anh-dau',{con:s.mau,x:s.x,y:s.y+70});
      const p=s.mau<=4?2:s.mau<=8?1:0;if(p>s.pha){s.pha=p;s.ke=[];doi(s,'lui');s.dich=kep(-2450+dau(-2450-w.h.x)*350,BO.x0,BO.x1);s.cho=1.5;w.bao('anh-pha',{p});}
      if(s.mau<=0){s.mau=0;s.dau=false;s.ke=[];doi(s,'cui');w.ghi('thang-anh');if(!s.thang){s.thang=true;w.kySu('anh-cui');}w.bao('anh-cui',{});}
      return true;
    }
    if(s.tt==='dung'){doi(s,'lui');const x=s.x+dau(s.x-w.h.x)*260;s.dich=x<BO.x0||x>BO.x1?kep(w.h.x+dau(w.h.x-s.x)*240,BO.x0,BO.x1):x;w.bao('anh-truot',{x:s.x,y:s.y});return true;} // đánh vào hình khi nó còn yên: chỉ trúng nước
    return false;
  },
  buoc(w,s,dt){
    if(w.noi!=='nui')return;const h=w.h,m=w.mucTieu(),gan=h.x<-1560&&h.x>-3300&&h.y<420;
    s.tg+=dt;s.anh.tg+=dt;s.chop=Math.max(0,s.chop-dt);s.mo=toi(s.mo,s.dau&&s.pha===2&&['dung','lui'].includes(s.tt)?1:0,dt*2.6);
    if(s.thang&&w.canh>=1&&gan&&!w.y.includes('anh')&&s.tt!=='cui'&&Math.abs(h.x-s.x)<560)w.ngo('anh');
    if(!gan&&s.dau){s.dau=false;s.ke=[];s.pha=0;s.mau=MAU;doi(s,'dung');chep(s);return;}
    if(s.tt==='cui'){if(s.tg>5)doi(s,'dung');if(s.tg>.5&&w.canh>=1)w.ngo('anh');chep(s);return;}
    if(!s.dau){ // không ai động tới thì nó chỉ đi kiếm cá; ngồi yên bên bờ, nó tới gần
      const yen=gan&&h.tt==='toa',d=yen?h.x-dau(h.x-s.x)*150:-2560;if(Math.abs(d-s.x)>30){s.x+=dau(d-s.x)*46*dt;s.mat=dau(d-s.x);s.tt='di';}else{s.tt='dung';if(yen&&s.tg>2&&w.dauTien('anh-gan'))w.kySu('anh-gan');}chep(s);return;}
    // Bóng: diễn ra trước một nhịp
    s.cho-=dt;
    if(s.cho<=0&&!s.ke.length&&s.tt==='dung'){
      const chuoi=s.pha===0?1:2,x=Math.abs(m.x-s.x);
      for(let i=0;i<chuoi;i++){const l=i?w.rng.chon(['quet','luot','mo']):x<200?w.rng.chon(['mo','quet','quet']):x<330?w.rng.chon(['mo','luot','luot','bo']):w.rng.chon(['luot','bo','luot']);s.ke.push({loai:l,luc:w.t+i*(s.pha===2?1.5:1.25),x:null});}
    }
    const k=s.ke[0];
    if(k&&!k.bong&&w.t>=k.luc){k.bong=true;k.mat=dau(m.x-s.x)||1;k.x=kep(m.x+(m.vx||0)*.25,BO.x0,BO.x1);if(k.loai==='luot')k.x=kep(s.x+k.mat*Math.max(520,Math.abs(m.x-s.x)+260),BO.x0,BO.x1);s.anh={x:s.x,y:s.y,mat:k.mat,tt:k.loai,tg:0,dich:k.x,tu:s.x};w.bao('bong-dong',{loai:k.loai,x:k.loai==='bo'?k.x:s.x});}
    if(k&&k.bong&&w.t>=k.luc+lechCua(s)&&s.tt==='dung'){s.ke.shift();s.mat=k.mat;doi(s,k.loai);s.tu=s.x;s.dich=k.x;s.da=false;w.bao('hinh-dong',{loai:k.loai,x:s.x});}
    bayTheo(s,dt);bayTheo(s.anh,0);
    const D=DON[s.tt];
    if(D&&s.tg>=D.mo&&s.tg<D.mo+D.ra&&!s.da){
      const p=s.mat,b=s.tt==='mo'?{x0:p>0?s.x:s.x-265,x1:p>0?s.x+265:s.x,y0:s.y+4,y1:s.y+92}:s.tt==='quet'?{x0:s.x-205,x1:s.x+205,y0:s.y-6,y1:s.y+66}:s.tt==='bo'?{x0:s.x-88,x1:s.x+88,y0:s.y-10,y1:s.y+130}:{x0:s.x-60,x1:s.x+60,y0:s.y,y1:s.y+78};
      if(w.vaBong(b))s.da=true;else{const nang=s.tt==='bo'||s.tt==='quet',r=w.danh({...b,x:s.tt==='luot'?s.x-s.mat*40:s.x,dmg:s.tt==='bo'?2:1,nang,phi:D.phi,nguon:'co-anh',bat:()=>{doi(s,'gay');}});if(r)s.da=true;}
    }
    if(D&&s.tg>=D.mo+D.ra){const l=s.tt;doi(s,'hoi');s.nghi=s.ke.length?.38:D.hoi;w.bao('anh-cham-nuoc',{x:s.x,loai:l});}
    if(s.tt==='hoi'&&s.tg>s.nghi||s.tt==='gay'&&s.tg>1.2){doi(s,'dung');s.y=NEN;s.cho=s.ke.length?9:.75+w.rng()*.7-s.pha*.12;}
    if(s.tt==='lui'){s.x=toi(s.x,s.dich,900*dt);if(Math.abs(s.x-s.dich)<4||s.tg>.7){doi(s,'dung');s.mat=dau(h.x-s.x)||1;}}
    if(!s.ke.some(q=>q.bong)&&['dung','lui','hoi','gay'].includes(s.tt))chep(s);
  },
  khatVong:{ten:'Cô Ảnh',x:-2560,y:240,thay:w=>!!w.lanDau['vung-kinh-dam'],xong:w=>w.thach['co-anh'].thang,goi:()=>true,cau:'Bóng nó động trước khi nó động.',sau:'Nó đã cúi đầu, một lần, bên mặt nước.',
    chan:()=>({id:'co-anh',x:-1900,y:0,chu:'Đừng nhìn hình. Nhìn dưới nước.',viec:'Ra Kính Đầm, nhìn dưới nước.'})},
  chuyen:{'anh-cui':'Cô Ảnh cúi đầu.','anh-gan':'Ngồi yên bên đầm. Cô Ảnh lại gần.'},
  lamLai(w,s){s.dau=false;s.ke=[];s.pha=0;s.mau=MAU;s.x=-2560;s.y=NEN;doi(s,'dung');chep(s);},
  luu:s=>({thang:s.thang,lan:s.lan}),nap(s,o){s.thang=!!o.thang;s.lan=o.lan|0;}
};
const chep=s=>{s.anh={x:s.x,y:s.y,mat:s.mat,tt:s.tt,tg:s.tg,dich:s.dich,tu:s.tu};};
// Đường bay của đòn bổ và đòn lướt, dùng chung cho hình và bóng
function bayTheo(o){const D=DON[o.tt];if(!D)return;
  if(o.tt==='bo'){const a=kep(o.tg/D.mo,0,1);o.x=o.tu+(o.dich-o.tu)*Math.min(1,a*1.15);o.y=NEN+(o.tg<D.mo?430*Math.sin(Math.min(1,a*1.02)*Math.PI*.62)*(a<.8?1:1):0)*(a<.82?1:Math.max(0,(1-a)/.18));}
  else if(o.tt==='luot'){const a=kep((o.tg-D.mo)/D.ra,0,1);o.x=o.tu+(o.dich-o.tu)*a;}
}
