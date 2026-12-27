// Con rồng. Nó không phải kẻ địch: nó đi qua, và gió của nó đủ để ép một người quỳ xuống.
// Cùng một sự kiện, mỗi cảnh giới sống qua một cách khác: quỳ, đứng vững, ngồi thở cùng, rồi nhảy theo.
import {kep,muot} from '../toan.js';
import {taoNhip} from '../tinh-tam.js';
export const DAI={bao:6.5,qua:13,tan:6};
const CAO_GIO=1380;
const batDau=(w,s,kieu,bao=DAI.bao)=>{s.gd='bao';s.t=0;s.kieu=kieu;s.baoDai=bao;s.dung=0;s.giu=0;s.keoDai=0;s.lan++;w.bao('rong-bao',{kieu,lan:s.lan});};
export const manhRong=s=>s.gd==='bao'?.34*muot(0,s.baoDai,s.t):s.gd==='qua'?muot(-.4,1.6,s.t)*(1-muot(s.quaDai-2.2,s.quaDai,s.t)*.8):s.gd==='tan'?.2*(1-muot(0,2,s.t)):0;
export const rong={
  id:'rong',ten:'Kẻ đi trên trời',loai:'ton-tai',
  tao:()=>({gd:'xa',t:0,cho:62,kieu:'bong',lan:0,dung:0,giu:0,quaDai:DAI.qua,baoDai:DAI.bao,ngoiCho:0}),
  buoc(w,s,dt){
    const h=w.h;s.t+=dt;if(w.noi!=='nui'){return;}
    const cao=h.y>CAO_GIO&&h.dat;if(h.dat)s.tuDinh=h.y>3215;
    if(s.gd==='xa'){
      s.cho-=dt;
      const oMom=h.dat&&h.y>1500&&h.x>3380&&h.x<4345;
      if(oMom&&w.dauTien('rong-mom')){batDau(w,s,'mom',3.6);return;}
      // Lần đầu trở lại Mỏm Vọng ở một cảnh giới mới: nó tới ngay, để người chơi thấy mình đứng khác trước
      if(oMom&&w.canh>0&&w.dauTien('rong-mom-'+w.canh)){batDau(w,s,'mom',4.2);return;}
      // Ngồi đợi trên cao thì cơn gió kế tiếp tới sớm
      if(h.tt==='toa'&&!w.nhip&&h.y>1480){s.ngoiCho+=dt;if(s.ngoiCho>2.2&&s.cho>1){s.cho=.5;w.bao('ngoi-doi',{});}}else s.ngoiCho=0;
      if(s.cho<=0)batDau(w,s,h.y>3000?'dinh':h.y>CAO_GIO?'mom':'bong');
    }else if(s.gd==='bao'){
      if(s.t>=s.baoDai){s.gd='qua';s.t=0;s.quaDai=DAI.qua;w.bao('rong-qua',{kieu:s.kieu});}
      nhayTheo(w,s);
    }else if(s.gd==='qua'){
      if(cao&&manhRong(s)>.7){
        if(w.canh===0){if(h.tt==='quy'){if(h.non&&s.t>3){h.non=false;w.kySu('mat-non');w.bao('mat-non',{x:h.x,y:h.y});}if(!s.daQuy){s.daQuy=true;w.ghi('quy');if(w.dauTien('quy'))w.kySu('quy');}}}
        else if(h.tt!=='quy'){s.dung+=dt;if(s.dung>4&&!s.daDung){s.daDung=true;w.ghi('dung-vung');w.bao('dung-vung',{});if(w.dauTien('dung-vung'))w.kySu('dung-vung');}
          if(h.thuLa){s.giu+=dt;if(s.giu>4.2)w.ngo('son');}}
      }
      if(w.nhip?.loai==='rong'&&s.t>s.quaDai-2.6&&s.keoDai<9){s.quaDai+=dt;s.keoDai+=dt;}
      if(nhayTheo(w,s))return;
      if(s.t>=s.quaDai){s.gd='tan';s.t=0;s.daQuy=s.daDung=false;w.bao('rong-tan',{kieu:s.kieu,canh:w.canh});}
    }else if(s.t>=DAI.tan){s.gd='xa';s.t=0;s.cho=w.nang?420:w.canh?170:200;}
  },
  gio(w,s,x,y,g){
    if(w.noi!=='nui')return;const m=manhRong(s);if(m<=.01)return;
    const k=y>CAO_GIO?1:.42*kep((y+400)/900,.35,1);g.ap+=m*k;const song=.8+.2*Math.sin(s.t*2.3);
    g.x+=(y>CAO_GIO?300:130)*m*song;if(w.canh>=2&&y>CAO_GIO)g.y+=230*m*(1-kep((y-2500)/500,0,1)); // nó bay ngang tầm Mỏm Vọng: lên quá tầm ấy thì không còn gì nâng
  },
  nhip(w,s){
    if(w.canh!==1||w.h.y<CAO_GIO||s.gd!=='qua'&&!(s.gd==='bao'&&s.t>s.baoDai-1.5))return null;
    if(w.y.length<2){if(!s.daBao){s.daBao=true;w.bao('rong-som',{can:2-w.y.length});}return null;}
    const n=taoNhip('rong',[1.8,1.8,1.5,1.5,2.1,1.2],{can:8.5,mat:1.7,truot:true});n.loai='rong';return n;
  },
  xongNhip(w,s,n){if(n.loai!=='rong')return;w.lenCanh(2);const h=w.h;h.dat=false;h.vy=1180;h.tt='nhay';h.tg=0;w.kySu('cuoi-gio');},
  khatVong:{ten:'Kẻ đi trên trời',x:3300,y:2250,thay:w=>!!w.lanDau['rong-mom'],xong:w=>w.nang,cau:'Nó đi qua, và ta quỳ.',sau:'Nắng vẫn ở lại từ hôm ấy.',
    chan:(w,len)=>len()||(w.lanDau['vung-van-hai']?{id:'nhay',x:470,y:3296,chu:'Đợi nó trồi lên khỏi biển mây. Rồi bước khỏi mép đá.',viec:'Ra mép Vân Hải. Nhảy.'}:{id:'len-dinh',x:60,y:3300,chu:'Trên Đỉnh Vân Hải, nó bay ngay dưới chân.',viec:'Tìm đường lên Đỉnh Vân Hải.'})},
  chuyen:{quy:'Lần đầu thấy nó bay qua. Đã quỳ.','mat-non':'Gió lấy mất cái nón.','dung-vung':'Nó bay qua, và lần này không quỳ.'},
  lamLai(w,s){if(s.gd!=='xa'){s.gd='xa';s.t=0;s.cho=40;}s.daQuy=s.daDung=false;},
  luu:s=>({lan:s.lan}),nap(s,o){s.lan=o.lan|0;s.cho=s.lan?90:62;}
};
// "Mai ta nhảy": rời mép Vân Hải khi gió đang tới, không nhìn thấy gì bên dưới
function nhayTheo(w,s){
  const h=w.h;if(w.canh<2&&!h.dat&&h.y<3180&&h.y>3000&&(h.x>521||h.x<-641)&&h.x>-1100&&h.x<1000&&s.tuDinh&&s.gd!=='xa'){s.tuDinh=false;w.bao('nhay-som',{});}
  if(w.canh<2||h.dat||h.ngu||!s.tuDinh||h.y>3215||h.y<2350||!(h.x>521||h.x<-641)||!s.kieu||s.gd==='bao'&&s.t<1.2)return false;
  s.gd='tan';s.t=0;w.thach['lung-rong'].vao=true;return true;
}
