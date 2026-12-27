// Máy quay: theo người, nhìn trước hướng đi, lùi ra khi có thứ lớn hơn người bước vào khung hình.
import {kep,muot} from '../game/toan.js';
import {manhRong} from '../game/thu-thach/rong.js';
import {song,KIEM} from '../game/thu-thach/lung-rong.js';
const KIEU={am:[1.24,0],'kinh-dam':[1.12,0],'rung-suong':[1.24,0],'chan-thac':[1.10,40],'mom-vong':[1.14,20],'khe-gio':[.98,20],'doan-kieu':[1.08,30],'vach-may':[.94,40],'van-hai':[1.06,10],'van-dai':[1.06,20]};
export function taoMayQuay(){
  const q={x:0,y:200,z:1.2,nhin:0,ngam:null,tuc:true};
  q.dat=()=>{q.tuc=true;};
  q.buoc=(S,w,dt,{vong=null,trang=false,toLe=16/9}={})=>{
    const h=w.h,cam=S.cam,hep=kep(1.45/toLe,1,1.7);let x,y,z,mem=1;
    if(w.noi==='lung-rong'){const s=w.thach['lung-rong'];x=h.x+210;const cao=h.y-song(Math.min(h.x,KIEM),s.t),l=muot(150,640,cao);z=1-.24*l;y=h.y+20-Math.min(210,cao*.42)*muot(60,260,cao);if(s.gd==='rut'||s.gd==='mat'){x=KIEM+130;y=song(KIEM,s.t)+120;z=1.12;}}
    else if(w.noi==='roi'){x=h.x*.6;y=h.y-40;z=1.0;mem=6;}
    else{
      const [z0,dy]=KIEU[w.vung]||KIEU.am,s=w.thach.soi,a=w.thach['co-anh'],c=w.thach['ong-cau'],r=w.thach.rong;
      q.nhin+=((Math.abs(h.vx)>60?Math.sign(h.vx)*Math.min(150,Math.abs(h.vx)*.38):h.mat*46)-q.nhin)*Math.min(1,dt*1.7);
      z=z0;x=h.x+q.nhin;y=h.y+(.165*720)/z+dy;
      if(h.tt==='toa'){z*=1.12;y=h.y+88;x=h.x;}
      if(w.vung==='kinh-dam'){y=Math.max(66,y-46);}
      if(h.tt==='ngu'){z=.80;x=h.x+h.vx*.35;y=h.y+60+h.vy*.18;}
      const doi=(o,zz,lech=0)=>{const d=Math.abs(o.x-h.x);if(d<900){x=(h.x*1.15+o.x*.85)/2;z=kep(Math.min(zz,860/(d+330)),.82,zz);y=(h.y+(.165*720)/z)+lech;}};
      if(!['an','ngoi','di','nhuong'].includes(s.tt)&&h.y<640&&h.x>1700&&h.x<3800)doi(s,1.24);
      if(a.dau||a.tt==='cui')doi(a,1.10,-40);
      if(c.dau||c.tt==='len'||c.tt==='cuoi')doi(c,1.30);
      const m=r.gd==='xa'?0:r.gd==='bao'?.75*muot(.5,2.6,r.t):r.gd==='qua'?1-.0*r.t:1-muot(0,3,r.t);
      if(m>0&&h.tt!=='toa'){const cao=h.y>1380,k=r.kieu==='mom'&&cao?[.72,250]:r.kieu==='dinh'&&h.y>3000?[.72,70]:cao?[.80,170]:[1.02,205];if(cao||r.kieu==='bong'){z+=(k[0]-z)*m;y+=(h.y+k[1]-y)*m;x+=(h.x-x)*m*.6;}}
    }
    if(trang){z=1.02;x=-330+40*Math.sin(S.t*.07);y=262;}
    if(vong){z=vong.z||.52;x=vong.x;y=vong.y;mem=.55;}
    z/=hep;if(w.canhPhim?.ten==='cau-dung')z*=1.1;
    const k=q.tuc?1:1-Math.exp(-dt*3.4*mem),kz=q.tuc?1:1-Math.exp(-dt*(vong?1.5:1.35)),ky=q.tuc?1:1-Math.exp(-dt*(Math.abs(h.vy)>700?7:4)*mem);q.tuc=false;
    q.x+=(x-q.x)*k;q.y+=(y-q.y)*ky;q.z+=(z-q.z)*kz;
    // người luôn ở trong khung: đầu cách mép trên, chân cách mép dưới, dù nhảy cao hay rơi nhanh tới đâu
    if(!vong&&!trang&&!w.canhPhim){const v=360/q.z;q.y=kep(q.y,h.y+104-v*.80,h.y+v*.78);const n=v*toLe;q.x=kep(q.x,h.x-n*.8,h.x+n*.8);}
    if(w.noi==='nui'&&!vong){const nua=cam.W/2/(q.z*cam.H/720||1);q.x=kep(q.x,-3560+nua*.72,5330-nua*.6);}
    if(w.noi==='nui'&&vong){const nua=cam.W/2/(q.z*cam.H/720||1);q.x=Math.max(q.x,-3690+nua);} // không nhìn quá mép đất phía tây
    cam.x=q.x;cam.y=q.y;cam.z=q.z;
    if(manhRong(w.thach.rong)>.6&&w.noi==='nui'&&h.y>1300)S.rung=Math.max(S.rung,.35);
  };
  return q;
}
