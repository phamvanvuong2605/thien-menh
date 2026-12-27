// Người máy đi trọn hành trình từ ván mới tới Ngự Kiếm, chỉ bằng phím. Không gán trạng thái nào của thế giới.
// node tools/hanh-trinh-may.mjs [hạt giống…] [--het] [--im]     --het: đi cả bốn ý, sói, ông câu, Cô Ảnh trước khi lên đỉnh
import {NguoiMay,khoi,ke,noi,DT} from './nguoi-may.mjs';
import {dauSoi,dauCoAnh,moiCau,dauCau,cuoiRong,quaRung} from './tac-tu.mjs';
import {datY} from '../game/loi.js';
import {chan} from '../game/hanh-trinh.js';
const BAC=['bac-1','bac-2','bac-3','hang-thac','bac-5','bac-6'];
// bang:true thì trả thêm `phim` (băng phím từng bước, xem moPhim) để phát lại ở nơi khác, kể cả trong trình duyệt
export function diTron({seed=7,het=false,bang=false,ghi=()=>{}}={}){
  const m=new NguoiMay({seed,tre:.2,tay:.045}),w=m.w,h=m.h,chang=[],may0=performance.now();if(bang){m.phim=[];m.dat=[];}let gocT=0,gocNga=0;
  const xong=(ten,ok=true)=>{const c={ten,ok,t:w.t,dai:w.t-gocT,nga:m.nga-gocNga,mau:h.mau,canh:w.canh};gocT=w.t;gocNga=m.nga;chang.push(c);ghi(`${ok?'  ':'✗ '}${ten.padEnd(46)} ${phut(c.t)}  (+${c.dai.toFixed(0)}s)${c.nga?'  ngã '+c.nga:''}`);return ok;};
  const lap=(ten,dat,lam,lan=8)=>{while(!dat()&&lan--){tinh();lam();}tinh();return xong(ten,dat());};
  // Ngã rồi thì nằm đó tới khi được đưa về; ngồi nghỉ khi máu ít
  const tinh=()=>{if(w.cho||h.tt==='nga'){m.tha();m.den(()=>!w.cho&&h.tt!=='nga',6);m.cho(.4);}m.den(()=>!w.canhPhim,12);};
  const nghi=(muc=h.mauMax)=>{if(h.mau>=muc)return;m.tha();m.i.xuong=true;m.den(()=>h.mau>=h.mauMax-.05||h.tt==='nga',12);m.tha();m.cho(.3);};
  const duoiThap=()=>h.y<900;
  // Đi trong thung lũng tới x; ngang rừng thì phải để mắt tới con sói
  const toiThap=x=>{
    if(!duoiThap()){m.di(h.x>3500?4660:h.x,3);m.i.phai=true;m.den(duoiThap,6);m.tha();m.den(()=>h.dat,4);}
    const ra=x>h.x?3790:1640;
    if(!w.thach.soi.quen&&(h.x<1700&&x>1700||h.x>3700&&x<3700||h.x>1700&&h.x<3700)){m.di(ra===3790?1650:3780,40);if(!quaRung(m,ra))return false;}
    return m.di(x,60)&&!w.cho;};
  const len=(toi='mom-vong')=>{ // leo từ chân thác
    if(h.y>1500&&h.x>2880)return true;
    if(!(h.y>380&&h.x>4080)){if(!toiThap(4080))return false;}
    for(const k of BAC){const g=ke(k);if(h.y>g.y+20)continue;if(Math.abs(h.y-g.y)<8&&h.x>g.x0-20&&h.x<g.x1+20){if(k===toi)return true;continue;}if(!m.leo(g))return false;if(k===toi)return true;}
    return toi==='mom-vong'?m.leo(khoi('mom-vong')):true;};
  const thoO=id=>{const n=noi(id);if(id==='huyet-thac'?!len('hang-thac'):!toiThap(n.x))return;m.di(n.x,8);nghi();m.tho(60);};
  // Ngồi đợi trên cao cho tới khi gió của nó tới
  const goiRong=()=>{if(w.thach.rong.gd==='tan'||w.thach.rong.gd==='qua')m.den(()=>w.thach.rong.gd==='xa',40);if(w.thach.rong.gd==='xa'){m.tha();m.i.xuong=true;m.den(()=>w.thach.rong.gd!=='xa',12);m.tha();}};
  ghi(`hạt giống ${seed}${het?' • đi hết mọi ngả':''}`);
  m.cho(1);
  lap('Am → qua Rừng Sương tới Chân Thác',()=>w.lanDau['vung-chan-thac'],()=>toiThap(3960));
  lap('Leo bậc thác, ngồi thở ở hang sau màn nước',()=>w.huyet.includes('huyet-thac'),()=>thoO('huyet-thac'));
  lap('Lên Mỏm Vọng, rồng qua, bị ép quỳ',()=>w.lanDau.quy,()=>{if(len()){m.di(3900,12);m.den(()=>w.lanDau.quy,22);}});
  xong('  gió lấy mất nón',m.den(()=>!h.non,14));m.den(()=>w.thach.rong.gd==='xa'&&h.tt!=='quy',30);
  // Linh huyệt thứ hai: vào rừng đối mặt con sói; thua thì tỉnh lại ở Am, gốc mai già ngay bên cạnh
  let vao=0;lap('Linh huyệt thứ hai',()=>w.huyet.length>=2,()=>{
    if(h.x<900||vao++>1)return thoO('huyet-am');
    if(!w.thach.soi.quen){toiThap(3790);nghi();m.di(3500,4);if(!dauSoi(m,{han:120}).thang)return;xong('  con sói nhường đường');nghi();}
    thoO('huyet-suong');});
  lap('Ngồi dưới lòng thác → LUYỆN KHÍ',()=>w.canh>=1,()=>{if(toiThap(4850)){nghi();m.tho(60);}});
  // Ý
  const trenTru=()=>{if(len()&&(h.x<2860||m.leo(khoi('tru-1'),2))){m.di(2600,4);m.tho(60);}};
  lap('Ngồi giữa Khe Gió → ngộ Phong',()=>w.y.includes('phong'),trenTru);
  if(het){
    lap('Đỡ đúng ba cú vồ → ngộ Thủy',()=>w.y.includes('thuy'),()=>{toiThap(3790);nghi();m.di(3400,20);
      if(w.thach.soi.quen&&!w.thach.soi.dau){m.di(w.thach.soi.x+110,8);m.mat(w.thach.soi.x);m.buoc(3);m.tha();m.bam('nhe');m.cho(.6);}
      dauSoi(m,{kieu:'khong-chem',han:60,dung:()=>w.y.includes('thuy')});});
    lap('Con sói cúi đầu',()=>w.thach.soi.quen&&!w.thach.soi.dau,()=>{if(!w.thach.soi.dau){toiThap(3790);nghi();m.di(3400,20);}dauSoi(m,{han:120});});
    lap('Kính Đầm: thắng Cô Ảnh → ngộ Ảnh',()=>w.y.includes('anh'),()=>{toiThap(-1500);nghi();m.di(-2200,15);dauCoAnh(m,{han:120});m.cho(1.5);},6);
  }
  const doiGioThu=()=>{if(!len())return;m.di(3900,14);nghi();goiRong();m.den(()=>w.thach.rong.gd==='qua',12);m.tha();m.i.thu=true;m.den(()=>w.y.includes('son')||w.thach.rong.gd!=='qua',24);m.tha();m.cho(.2);};
  lap('Đứng thủ giữa gió rồng → ngộ Sơn',()=>w.y.includes('son'),doiGioThu);
  lap('Ngồi thở cùng gió rồng → TRÚC CƠ',()=>w.canh>=2,()=>{if(!len())return;m.di(3900,14);nghi();goiRong();m.tha();m.i.xuong=true;m.den(()=>w.nhip,30);m.tho(40);m.den(()=>h.dat,6);});
  if(het)lap('Người Ngồi Câu đứng dậy, rồi cười',()=>w.thach['ong-cau'].xong,()=>{if(!len())return;m.di(3200,14);nghi();
    const mac=(...l)=>()=>{for(const [t,y] of l){datY(w,t,y);m.dat?.push([m.phim.length,t,y]);}};
    moiCau(m,{doi:[mac(['nhe','thuy'],['trong','son'],['thu','phong'],['bo','anh']),mac(['nhe','anh'],['trong','phong'],['thu','thuy'],['bo','son']),mac(['nhe','son'],['trong','anh'])]});
    dauCau(m,{han:90});m.cho(1);},6);
  const quaKhe=()=>{if(h.y<1500||h.x>2880)if(!len())return;for(const t of ['tru-1','tru-2','tru-3','doan-kieu']){const k=khoi(t);if(h.x<k.top[k.top.length-1][0]+20)continue;if(!m.leo(k,2))return;}};
  lap('Qua Khe Gió tới Đoạn Kiều',()=>w.lanDau['qua-khe'],quaKhe);
  lap('Theo cột khí lên Vách Mây, tới Đỉnh Vân Hải',()=>h.y>3280&&h.dat,()=>{
    if(h.y<1700||h.y<3200&&h.x>620&&h.dat&&h.y<2000){quaKhe();if(!(h.x<560&&h.y>1700))return;}
    m.lenDinh();});
  lap('Rời mép đá theo rồng, đáp xuống lưng nó',()=>w.noi==='lung-rong',()=>{if(h.y<3200)return m.lenDinh?.();m.di(470,8);goiRong();m.den(()=>w.thach.rong.gd==='qua'&&w.thach.rong.t>1,14);m.tha();m.i.phai=true;m.den(()=>w.noi!=='nui'||h.dat&&h.y<3000,9);m.tha();});
  let len_=0;lap('Rút kiếm, rơi, bắt được nó → NGỰ KIẾM',()=>w.nang&&w.canh===3,()=>{if(w.noi==='nui'&&len_++){m.di(470,8);nghi();goiRong();m.den(()=>w.thach.rong.gd==='qua'&&w.thach.rong.t>1,14);m.tha();m.i.phai=true;m.den(()=>w.noi!=='nui',9);m.tha();}cuoiRong(m);});
  // Bay về Am và đáp xuống
  lap('Bay về Am, bước xuống kiếm',()=>!h.ngu&&h.dat&&Math.abs(h.x)<220&&h.y<120,()=>{if(!h.ngu)m.bam('bay',.03);const t=w.t;while(h.ngu&&w.t-t<60){m.tha();const dx=-60-h.x;if(h.x>-700&&h.y>3000&&Math.abs(dx)<900&&h.y<3700)m.huong(-1);else if(h.y>200&&h.x>-760&&h.x<620&&h.y>1400)m.huong(-1);else if(Math.abs(dx)>40)m.huong(dx);if(Math.abs(dx)<700||h.y>1400||h.y>300)m.i.xuong=true;m.buoc();}m.tha();m.cho(.3);});
  return {ok:chang.every(c=>c.ok),t:w.t,nga:m.nga,chang,may:(performance.now()-may0)/1000,phim:m.phim,dat:m.dat,m};
}
const phut=t=>`${Math.floor(t/60)}:${String(Math.floor(t%60)).padStart(2,'0')}`;
if(globalThis.process?.argv?.[1]&&import.meta.url===new URL('file://'+process.argv[1]).href){
  const a=process.argv.slice(2),het=a.includes('--het'),im=a.includes('--im'),hat=a.filter(x=>/^\d+$/.test(x)).map(Number);let hong=0;
  for(const seed of hat.length?hat:[7,11,23]){const r=diTron({seed,het,ghi:im?()=>{}:s=>console.log(s)});if(!r.ok)hong++;
    console.log(`→ hạt giống ${seed}: ${r.ok?'ĐI TRỌN':'DỞ DANG'} • trong game ${phut(r.t)} • ngã ${r.nga} lần • máy chạy ${r.may.toFixed(1)}s${r.ok?'':' • chắn: '+(chan(r.m.w)?.id||'—')+' • ở x '+(r.m.h.x|0)+' y '+(r.m.h.y|0)}\n`);}
  process.exit(hong?1:0);
}
