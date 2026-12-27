// Khe Gió: hiểm địa. Không có ai để thắng; chỉ có một luồng gió thổi theo nhịp và những khoảng trống mà người yếu không qua được.
import {GIO} from '../the-gioi.js';
import {taoNhip} from '../tinh-tam.js';
const F=()=>GIO.find(g=>g.id==='khe-gio');
const trongKhe=h=>h.x>620&&h.x<2880&&h.y>1460&&h.y<2300;
export const kheGio={
  id:'khe-gio',chuyen:{'qua-khe':'Qua được Khe Gió.'},ten:'Khe Gió',loai:'hiem-dia',
  tao:()=>({qua:0,roi:0,tu:null}),
  buoc(w,s,dt){
    const h=w.h;if(w.noi!=='nui')return;
    if(h.dat){
      if(h.x>2900&&h.y>1500)s.tu='dong';
      else if(h.x<545&&h.y>1700){if(s.tu==='dong'){s.qua++;w.ghi('qua-khe');if(w.dauTien('qua-khe'))w.kySu('qua-khe');w.bao('qua-khe',{});}s.tu='tay';}
      else if(h.y<900){if(s.tu==='dong'&&h.x>400&&h.x<2950){s.roi++;w.ghi('roi-khe');w.bao('roi-khe',{lan:s.roi});}s.tu=null;}
    }
    if(trongKhe(h)){const p=w.t%F().chu;if(p<dt)w.bao('gio-len',{x:h.x,y:h.y});}
  },
  // Ngồi xuống giữa Khe Gió: hơi thở phải theo đúng nhịp cơn gió đang thổi
  nhip(w,s){
    const h=w.h;if(w.canh<1||w.y.includes('phong')||!trongKhe(h))return null;
    const f=F(),p=w.t%f.chu,n=taoNhip('phong',[f.thoi,f.chu-f.thoi],{can:10,mat:1.5});n.loai='khe-gio';if(p<f.thoi){n.i=0;n.t=p;}else{n.i=1;n.t=p-f.thoi;}return n;
  },
  xongNhip(w,s,n){if(n.loai==='khe-gio'){w.ngo('phong');w.h.tt='dung';}},
  luu:s=>({qua:s.qua,roi:s.roi}),nap(s,o){s.qua=o.qua|0;s.roi=o.roi|0;}
};
