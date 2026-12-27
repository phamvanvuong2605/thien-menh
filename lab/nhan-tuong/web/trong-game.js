// Đưa Thanh Y vào đúng làng của game: đăng ký làm người vẽ nhân vật chính, dùng lại nền đất, ánh sáng, che khuất, camera và điều khiển của game.
import {setHeroPainter} from '../../../ui/world/actors.js';
import {phases,skies} from '../../../ui/world/climate.js';
import {DienVien,THANH_Y,clipTranh,napDienVien} from './dien-vien.js';
import {NguoiDan} from './nguoi-dan.js';
import {TROI} from './mau.js';
import {CO,HoaSiTranh,PX,datVaoCanh} from './tranh.js';
export async function moThanhY(){
  const kho=await napDienVien(THANH_Y),hst=new HoaSiTranh(),clip=clipTranh(kho,kho.tranh);let n,nt,luc=0,cho=null;
  const moi=()=>{n=new NguoiDan(clip,{co:CO,yaw:.87});nt=new DienVien(kho.tranh,kho,clip.chay.moc.v*CO*n.dai('chay'));cho=null;};moi();
  function ve(ctx,huong,dang,{at,phase='day',weather='clear',localLight=0,inspection=false}){
    const bay=performance.now()/1000,that=bay-luc;luc=bay;if(that>.4)n.truoc=null;const dung=document.documentElement.dataset.moving==='false',dt=Math.min(.25,Math.max(.001,that)),p=n.truoc??at,vt=[(at.x-p.x)/PX,(at.y-p.y)/PX];
    n.theo(dung&&dang==='idle'?1e-4:dt,at,huong,dang);const troi=skies[weather]??skies.clear,ph=phases[phase];
    nt.buoc(n,Math.min(.05,dung&&dang==='idle'?1e-4:dt),{gio:dung?0:.25+troi.wind*.5,vt:Math.hypot(...vt)>380?[0,0]:vt});
    const T=ctx.getTransform().a||1,q=Math.ceil(T*(T>4?1:1.5)*4)/4,L=Math.max(localLight,inspection&&phase==='night'?.24:0),am=1-troi.cover*.13,mau=TROI[phase].map((v,i)=>v*am+L*[.42,.26,.08][i]);
    ctx.save();datVaoCanh(ctx,nt,hst,{q,ph,troi,mau});ctx.restore();return true;}
  return {ve,bat(b){setHeroPainter(b?ve:null);if(b)moi();},ngoi(){n.ep=!n.ep;return n.ep;},le(){n.ep=n.ngoi=false;return n.lam('bai');},get n(){return n;},get nt(){return nt;}};
}
