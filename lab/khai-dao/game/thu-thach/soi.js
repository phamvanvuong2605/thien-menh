// Thanh Lang Vương: hung thú. Nó rình trong sương, đợi người ta quay lưng; đánh thắng thì nó nhường đường, không chết.
import {kep,toi,dau,giao} from '../toan.js';
const MAU=22,BO={x0:1700,x1:3760},TREN=640;
const hop=(o,r,c)=>({x0:o.x-r,x1:o.x+r,y0:o.y,y1:o.y+c});
const doi=(o,tt)=>{o.tt=tt;o.tg=0;};
function dungDat(w,o,dt){
  o.x=kep(o.x+o.vx*dt,BO.x0,BO.x1);
  if(o.bay){o.vy-=1900*dt;o.y+=o.vy*dt;const s=w.nuiDat.san(o.x,o.y,60,30,true);if(s&&o.vy<=0&&o.y<=s.y+4){o.y=s.y;o.bay=false;o.vy=0;return true;}}
  else{const s=w.nuiDat.san(o.x,o.y,80,200,true);if(s)o.y=s.y;}
  return false;
}
const sang=(o,x)=>{o.mat=dau(x-o.x);};
const don=(w,s,o,b,them)=>{const h={x0:o.mat>0?o.x-20:o.x-b.x,x1:o.mat>0?o.x+b.x:o.x+20,y0:o.y+(b.y0||0),y1:o.y+b.y1};if(o.daDanh)return;if(w.vaBong(h)){o.daDanh=true;return;}
  const r=w.danh({...h,x:o.x,nguon:'soi',...them,bat:()=>{doi(o,'gay');o.bay=false;o.vx=-o.mat*160;o.gay=1.15;w.bao('soi-gay',{x:o.x,y:o.y});},vaVao:d=>{trung(w,s,o,{dmg:d,luc:260,gay:true,doGay:true,x:o.x-o.mat*60});}});if(r)o.daDanh=true;};
// Lúc nó còn vững chân thì lông dày đỡ gần hết; phải đợi nó hở (vồ hụt, bị đỡ gãy, đang gượng lại) hoặc đánh gãy đúng lúc nó lấy đà.
const HO=['gay','hoi'];
function trung(w,s,o,d){
  const m=dau(o.x-d.x)||1,ho=o!==s||HO.includes(o.tt)||d.gay&&!(o.vung>0),xaDanh=Math.abs(d.x-o.x)>230||d.xa;o.mau-=d.dmg*(ho?1:.5);o.chop=.12;if(!ho)w.bao('soi-chai',{x:o.x,y:o.y});
  if(o===s&&o.tt==='rinh'&&xaDanh)o.cho=Math.min(o.cho,.2);if(o===s&&!HO.includes(o.tt))o.nhan=Math.min(5,(o.nhan||0)+1);
  if(d.hut!==undefined)o.vx=toi(o.vx,(d.hut-o.x)*4,900);else o.vx=m*d.luc*1.4;
  // Bị đánh gãy một lần thì ba giây sau nó xuống tấn, không gãy thêm được bằng sức nữa; đỡ đúng lúc thì lúc nào cũng gãy
  const gay=t=>{doi(o,'gay');o.gay=t;if(!d.doGay)o.vung=t+3;};
  if(d.hat&&!(o.vung>0)){o.bay=true;o.vy=720;gay(.9);}
  else if(d.doGay||(d.gay||d.nang&&['thu-vo','thu-can','thu-len'].includes(o.tt))&&!(o.vung>0))gay(.95);
  if(o===s){o.dem=(o.dem||0)+1;if(o.tt==='rinh'&&o.dem>=3){o.dem=0;doi(o,'lui');o.vx=m*560;o.bay=true;o.vy=330;}
    if(o.mau<=0){nhuong(w,s);}
    else{const p=o.mau<=8?2:o.mau<=15?1:0;if(p>s.pha){s.pha=p;doi(o,'hu');o.vx=m*620;o.vy=360;o.bay=true;w.bao('soi-hu',{x:o.x,y:o.y});for(const k of [-1,1])s.dan.push({x:kep(o.x+k*330,BO.x0,BO.x1),y:o.y,vx:0,vy:0,mat:-k,tt:'toi',tg:0,mau:3,cho:.8+w.rng()*1.4,chop:0});}}}
  else if(o.mau<=0){doi(o,'chay');o.vx=m*620;w.bao('soi-con-lui',{x:o.x,y:o.y});}
}
function nhuong(w,s){s.mau=0;s.dau=false;doi(s,'nhuong');s.vx=0;s.bay=false;s.dan.forEach(o=>{if(o.tt!=='chay')doi(o,'chay');o.vx=dau(o.x-w.h.x)*600;});w.ghi('thang-soi');s.thang++;if(!s.quen){s.quen=true;w.kySu('soi-nhuong');}w.bao('soi-nhuong',{x:s.x,y:s.y});}
export const soi={
  id:'soi',ten:'Thanh Lang Vương',loai:'hung-thu',yen:s=>['an','ngoi','di','nhuong'].includes(s.tt),
  tao:()=>({x:2950,y:90,vx:0,vy:0,mat:-1,mau:MAU,tt:'an',tg:0,pha:0,quen:false,dau:false,thang:0,cho:2.4,dan:[],bay:false,chop:0,gap:false}),
  trungDon(w,s,d){
    if(w.noi!=='nui')return false;let r=false;
    if(!['an','nhuong'].includes(s.tt)&&giao(hop(s,66,92),d)){if(s.quen&&!s.dau){if(d.vat)return false;s.dau=true;s.mau=MAU;s.pha=0;s.cho=1.4;doi(s,'rinh');w.bao('soi-so-tai',{});return true;}trung(w,s,s,d);r=true;}
    for(const o of s.dan)if(o.tt!=='chay'&&giao(hop(o,46,62),d)){trung(w,s,o,d);r=true;}
    return r;
  },
  buoc(w,s,dt){
    if(w.noi!=='nui')return;const h=w.h,m=w.mucTieu(),trongRung=h.y<TREN&&h.x>1800&&h.x<3700&&h.tt!=='nga';
    s.tg+=dt;s.chop=Math.max(0,s.chop-dt);s.vung=Math.max(0,(s.vung||0)-dt);s.nhan=Math.max(0,(s.nhan||0)-dt*.22);s.daDanh=['vo','can','vuon'].includes(s.tt)&&s.daDanh;
    const xa=Math.abs(m.x-s.x),ngoai=w.rong?.gd==='qua';
    if(s.quen&&!s.dau){ // đã nhường đường: ngồi canh rừng, cúi đầu khi người quen đi ngang
      if(s.tt==='nhuong'&&s.tg<3.2){dungDat(w,s,dt);}
      else{const d=3270-s.x;if(Math.abs(d)>20){s.tt='di';s.vx=toi(s.vx,dau(d)*150,700*dt);s.mat=dau(d);}else{s.tt='ngoi';s.vx=0;if(Math.abs(h.x-s.x)<500)sang(s,h.x);}dungDat(w,s,dt);}
    }else if(!trongRung&&s.tt!=='nhuong'){
      s.mau=Math.min(MAU,s.mau+dt*2);if(s.mau>=MAU)s.pha=0;if(s.tt!=='an'){doi(s,'an');if(s.dau)s.dau=false;s.dan.forEach(o=>{doi(o,'chay');o.vx=dau(o.x-h.x)*500;});}
      s.vx=toi(s.vx,(2950-s.x)*.6,500*dt);dungDat(w,s,dt);
    }else switch(s.tt){
      case 'an':if(xa<760){doi(s,'rinh');s.cho=3;if(!s.gap){s.gap=true;w.kySu('gap-soi');}w.bao('soi-rinh',{x:s.x});}break;
      case 'rinh':{
        const lung=dau(s.x-h.x)!==h.mat;                                     // người chơi đang quay lưng lại nó
        const dich=m.x+(dau(s.x-m.x)||1)*(350+60*Math.sin(w.t*.9));s.vx=toi(s.vx,kep((dich-s.x)*2.2,-270,270),900*dt);sang(s,m.x);dungDat(w,s,dt);
        // Nó nhớ. Bị chém lúc còn vững chân vài lần thì lần sau thấy vung tay là nhảy lùi, rồi vồ ngay khi người ta còn chưa thu đòn
        if(s.nhan>=1.6&&h.don&&!h.don.xong&&xa<235){s.nhan=Math.max(1,s.nhan-.35);s.dem=0;doi(s,'lui');s.vx=-s.mat*470;s.vy=300;s.bay=true;s.phan=true;w.bao('soi-ne',{x:s.x,y:s.y});break;}
        s.cho-=dt*(m.moi?3:lung?2.3:h.thuLa?.7:1);
        // ai cứ lơ lửng trên đầu nó thì nó vươn lên đớp
        s.lo=!h.dat&&xa<170&&h.y-s.y>46?(s.lo||0)+dt:Math.max(0,(s.lo||0)-dt*.35);if(s.lo>.20){s.lo=0;doi(s,'thu-len');s.vx=0;w.bao('soi-thu-len',{x:s.x,y:s.y});break;}
        if(s.cho<=0&&xa<620){s.dem=0;const vo=xa>210||w.rng()<.45;doi(s,vo?'thu-vo':'ap');s.vx=0;w.bao(vo?'soi-thu-vo':'soi-ap',{x:s.x,y:s.y});}break;}
      case 'thu-vo':sang(s,m.x);s.vx=toi(s.vx,-s.mat*30,600*dt);dungDat(w,s,dt);if(s.tg>.56-s.pha*.05){doi(s,'vo');s.daDanh=false;s.vx=kep((m.x+(m.vx||0)*.22-s.x)/.56,-920,920);s.vy=530;s.bay=true;w.bao('soi-vo',{x:s.x,y:s.y});}break;
      case 'vo':{const cham=dungDat(w,s,dt);don(w,s,s,{x:92,y1:74},{dmg:2,nang:true});if(cham){doi(s,'hoi');s.nghi=.86-s.pha*.08;s.vx*=.25;w.bao('soi-dap',{x:s.x,y:s.y});}break;}
      case 'thu-len':sang(s,m.x);s.vx=toi(s.vx,0,1500*dt);dungDat(w,s,dt);if(s.tg>.24){doi(s,'vuon');s.daDanh=false;s.vx=kep((m.x-s.x)*2.4,-420,420);s.vy=610;s.bay=true;w.bao('soi-can',{x:s.x,y:s.y});}break;
      case 'vuon':{const cham=dungDat(w,s,dt);if(s.tg<.42)don(w,s,s,{x:84,y0:30,y1:138},{dmg:1});if(cham){doi(s,'hoi');s.nghi=.5;s.vx*=.3;}break;}
      case 'ap':sang(s,m.x);s.vx=toi(s.vx,s.mat*540,2600*dt);dungDat(w,s,dt);if(xa<132){doi(s,'thu-can');s.vx*=.2;s.lanCan=0;}else if(s.tg>1.6)doi(s,'rinh');break;
      case 'thu-can':s.vx=toi(s.vx,0,1800*dt);dungDat(w,s,dt);if(s.tg>(s.lanCan?.24:.40)){doi(s,'can');s.daDanh=false;s.vx=s.mat*300;w.bao('soi-can',{x:s.x,y:s.y});}break;
      case 'can':s.vx=toi(s.vx,0,1500*dt);dungDat(w,s,dt);if(s.tg<.13)don(w,s,s,{x:138,y0:4,y1:80},{dmg:1});if(s.tg>.24){if(s.lanCan<s.pha){s.lanCan++;sang(s,m.x);doi(s,'thu-can');}else{doi(s,'hoi');s.nghi=.62;}}break;
      case 'hoi':s.vx=toi(s.vx,0,1400*dt);dungDat(w,s,dt);if(s.tg>s.nghi){doi(s,'lui');s.vx=-s.mat*520;s.vy=300;s.bay=true;}break;
      case 'lui':if(dungDat(w,s,dt)||s.tg>.8){doi(s,'rinh');s.cho=s.phan?.05:1.3+w.rng()*1.5-s.pha*.3;s.phan=false;}break;
      case 'gay':s.vx=toi(s.vx,0,700*dt);dungDat(w,s,dt);if(s.tg>s.gay&&!s.bay){doi(s,'lui');s.vx=-s.mat*460;s.vy=290;s.bay=true;}break;
      case 'hu':s.vx=toi(s.vx,0,1100*dt);dungDat(w,s,dt);if(s.tg>1.25){doi(s,'rinh');s.cho=1.2;}break;
    }
    for(const o of s.dan){
      o.tg+=dt;o.chop=Math.max(0,o.chop-dt);const x=Math.abs(m.x-o.x);
      if(o.tt==='chay'){o.mat=dau(o.vx);o.x+=o.vx*dt;const g=w.nuiDat.san(o.x,o.y,80,200,true);if(g)o.y=g.y;if(o.tg>1.8)o.het=true;}
      else if(o.tt==='toi'){sang(o,m.x);const d=m.x+(dau(o.x-m.x)||1)*170;o.vx=toi(o.vx,kep((d-o.x)*3,-330,330),1200*dt);dungDat(w,o,dt);o.cho-=dt;if(o.cho<=0&&x<260&&!['thu-can','can','vo'].includes(s.tt)){doi(o,'thu-can');w.bao('soi-con-thu',{x:o.x,y:o.y});}}
      else if(o.tt==='thu-can'){o.vx=toi(o.vx,0,1500*dt);dungDat(w,o,dt);if(o.tg>.46){doi(o,'can');o.daDanh=false;o.vx=o.mat*430;o.vy=250;o.bay=true;}}
      else if(o.tt==='can'){dungDat(w,o,dt);if(o.tg<.3)don(w,s,o,{x:72,y1:56},{dmg:1});if(o.tg>.5&&!o.bay){doi(o,'toi');o.vx=-o.mat*300;o.cho=1.5+w.rng()*1.6;}}
      else if(o.tt==='gay'){o.vx=toi(o.vx,0,700*dt);dungDat(w,o,dt);if(o.tg>.8&&!o.bay){doi(o,'toi');o.cho=1;}}
    }
    s.dan=s.dan.filter(o=>!o.het);
  },
  khatVong:{ten:'Thanh Lang Vương',x:2950,y:260,thay:w=>w.thach.soi.gap,xong:w=>w.thach.soi.quen,goi:w=>w.thach.soi.gap,cau:'Hai đốm sáng trong sương. Rừng này có chủ.',sau:'Nó nhường đường. Không phải vì sợ.',
    chan:()=>({id:'soi',x:2950,y:90,chu:'Nó đợi ta quay lưng. Đừng quay lưng. Cú vồ nặng, nhưng vồ xong nó phải gượng lại.',viec:'Vào rừng, và không quay lưng.'})},
  chuyen:{'soi-nhuong':'Con sói đầu đàn nhường đường.'},
  lamLai(w,s){if(s.quen){s.dau=false;s.tt='ngoi';s.x=3270;}else doi(s,'an');s.mau=MAU;s.pha=0;s.dan=[];s.bay=false;s.vx=0;s.vung=s.lo=s.nhan=0;s.phan=false;},
  luu:s=>({quen:s.quen,thang:s.thang,gap:s.gap}),nap(s,o){s.quen=!!o.quen;s.gap=!!o.gap;s.thang=o.thang|0;if(s.quen){s.x=3270;s.y=100;s.tt='ngoi';}}
};
