// GP02 · Phép thử định lượng cho ba phương án và đối chứng GR02. Không cần trình duyệt.
// Dùng: node design/research/gp02-thien-dia-kha-ngo/tools/mo-phong.mjs  → evidence/mo-phong.json
// Mọi con số ở đây là MÔ PHỎNG với một mô hình người chơi giả định. Không thay cho người thật.
import {writeFileSync,mkdirSync} from 'node:fs';
import {dirname,join} from 'node:path';
import {fileURLToPath} from 'node:url';
import {createHash} from 'node:crypto';
import * as G from '../../gr02-vertical-slice/labs/shared/hophuong.js';
import {rng} from '../../gr02-vertical-slice/labs/shared/noise.js';
import {speak,move,hoaTieng,step} from '../lab/luat.js';
import {buildWorld,tick} from '../lab/the.js';

const OUT=join(dirname(fileURLToPath(import.meta.url)),'..','evidence','mo-phong.json');
const R=rng(20261213);
const gauss=()=>{let u=0,v=0;while(!u)u=R();while(!v)v=R();return Math.sqrt(-2*Math.log(u))*Math.cos(2*Math.PI*v);};
const W_LIST=[.03,.06,.10,.15], SIG_M=.04, N=1500;
const res={moHinh:{ghiChu:'Khoảng chờ người chơi tự đếm có sai số tỉ lệ w × độ dài khoảng (thuộc tính vô hướng của cảm nhận thời gian); thêm rung tay σ = 40 ms mỗi lần chạm. w thật của người chơi CHƯA đo.',w:W_LIST,sigmaMotor:SIG_M,lanThu:N}};

// ---------- M1. Phụ thuộc canh giờ: tác vụ "hợp ba tiếng do mình gửi" ----------
function gr02Attempt(w){
  const f=G.createField(G.VACH_THO_STONES,{maxK:3});let t=10;
  G.send(f,'VT1',t+gauss()*SIG_M);t+=3*(1+w*gauss());G.send(f,'VT2',t+gauss()*SIG_M);t+=2*(1+w*gauss());G.send(f,'VT3',t+gauss()*SIG_M);
  let best=0;for(let s=0;s<=t+9;s+=1/60)for(const e of G.update(f,s))if(e.type==='converge')best=Math.max(best,e.k);return best;
}
// Phương án trong thế giới mới: thực hiện cùng lời giải (GOC 8 → MAT 5 → LUNG 3) ở phương án `key`.
function newAttempt(key,w,{start=10,withHoa,prep}={}){
  const W=buildWorld(key);if(prep)prep(W);const plan=[['GOC',0],['MAT',3],['LUNG',5]];let tt=start,best=0;const sendAt=[];
  plan.forEach(([id,gap],i)=>{if(i)tt+=(plan[i][1]-plan[i-1][1])*(1+w*gauss());sendAt.push([id,tt+gauss()*SIG_M]);});
  const hoa=withHoa??W.cfg.hoa,end=sendAt[2][1]+9;
  for(let t=0;t<=end;t+=1/30){
    while(sendAt.length&&sendAt[0][1]<=t){const [id,ti]=sendAt.shift();speak(W,id,hoa?hoaTieng(W,ti):ti);}
    for(const e of tick(W,t).evs)if(e.type==='converge'&&e.pp)best=Math.max(best,e.k);}
  return best;
}
// Phương án A với giọt nhịp: người chơi bám theo tiếng giọt nên sai số KHÔNG cộng dồn theo khoảng.
// Ta vẫn chạy mô hình bi quan (cộng dồn như C) để không tô hồng.
const rate=(f,n=N)=>{let k2=0,k3=0;for(let i=0;i<n;i++){const k=f();if(k>=2)k2++;if(k>=3)k3++;}return {k2:+(k2/n).toFixed(3),k3:+(k3/n).toFixed(3),n};};
const NN=300; // thế giới mới có NPC: ít lượt hơn để chạy kịp
res.M1_canhGio={};
for(const w of W_LIST){
  res.M1_canhGio['w='+w]={
    gr02:rate(()=>gr02Attempt(w)),
    C_truongSong:rate(()=>newAttempt('C',w,{start:5+R()*55}),NN),
    A_hoaTieng:rate(()=>newAttempt('A',w,{start:10+R()*20}),NN),
    master_noi:rate(()=>newAttempt('master',w,{withHoa:true,start:10+R()*20,prep:W=>move(W,'MAT',3,0)}),NN)};
  console.log('M1 w='+w,JSON.stringify(res.M1_canhGio['w='+w]));
}
// Mô hình bám giọt cho A: người chơi chạm theo tiếng giọt (mỗi nhịp). Sai số mỗi lần chạm = w × 1 nhịp + rung tay, không cộng dồn.
function aSynced(w){const W=buildWorld('A');const t0=10.5+Math.floor(R()*20);const plan=[['GOC',0],['MAT',3],['LUNG',5]].map(([id,g])=>[id,t0+g+gauss()*(w*1+SIG_M)]);
  let best=0;const end=t0+14;for(let t=0;t<=end;t+=1/30){while(plan.length&&plan[0][1]<=t){const [id,ti]=plan.shift();speak(W,id,hoaTieng(W,ti));}
    for(const e of tick(W,t).evs)if(e.type==='converge'&&e.pp)best=Math.max(best,e.k);}return best;}
for(const w of W_LIST)res.M1_canhGio['w='+w].A_bamGiot=rate(()=>aSynced(w),NN);
res.M1_canhGio.B_xepDa='Không có thao tác theo thời gian: kết quả của một thế đặt là tất định (xem M2).';

// ---------- M2. Không gian lời giải ----------
// GR02: duyệt mọi bộ ba phiến khác nhau × khoảng gửi trên lưới nửa nhịp 0–10.
{
  const ids=G.VACH_THO_STONES.filter(s=>s.cluster!=='K').map(s=>s.id);const sets=new Map();
  for(const a of ids)for(const b of ids)for(const c of ids){if(new Set([a,b,c]).size<3)continue;
    for(let g1=0;g1<=10;g1+=.5)for(let g2=0;g2<=10;g2+=.5){
      const f=G.createField(G.VACH_THO_STONES,{maxK:3});G.send(f,a,0);G.send(f,b,g1);G.send(f,c,g1+g2);
      for(let s=0;s<=30;s+=.05)for(const e of G.update(f,s))if(e.type==='converge'&&e.k>=3){const key=[a,b,c].sort().join('+');sets.set(key,(sets.get(key)||0)+1);}}}
  res.M2_loiGiai={gr02:{boBaHop:Object.fromEntries(sets),ghiChu:'Số cách (thứ tự × khoảng) cho mỗi bộ ba. Một bộ ba = một trình tự duy nhất sai khác bởi phép dời thời gian.'}};
  console.log('M2 gr02',JSON.stringify(res.M2_loiGiai.gr02));
}
// B (và Master khi không nói): duyệt mọi cách đặt 5 phiến rời vào 9 hốc 2–10, chạy 60 nhịp có NPC.
function enumerate(key,{T=60,dt=.1}={}){
  const base=buildWorld(key),loose=Object.values(base.stones).filter(s=>s.loose).map(s=>s.id),slots=[2,3,4,5,6,7,8,9,10];
  const st={the:0,k2:0,k3:0,thinh3:0,k4:0,tachVan:0,lacNhiDoi:0,conHopSau40:0,nut:0};const sets3=new Map(),setsT=new Map(),sample={},sampleT={};
  const perm=(arr,k,pre=[])=>k===0?[pre]:arr.flatMap((x,i)=>perm(arr.filter((_,j)=>j!==i),k-1,[...pre,x]));
  for(const p of perm(slots,loose.length)){
    const W=buildWorld(key);loose.forEach(id=>{W.slotOf[W.stones[id].slot]=null;});
    loose.forEach((id,i)=>{W.stones[id].slot=p[i];W.slotOf[p[i]]=id;W.stones[id].touched=true;});
    let k=0,th=0,late=false,split=false,learned=false,crack=false;const m3=new Set(),mT=new Set();
    for(let t=0;t<=T;t+=dt){const {evs,acts}=tick(W,t);
      for(const e of evs){if(e.type==='converge'&&e.pp){k=Math.max(k,e.k);if(e.kind==='thinh'&&e.k>=3){th++;mT.add(e.stones.slice().sort().join('+')+'@'+e.t.toFixed(1));}if(e.k>=3)m3.add(e.stones.slice().sort().join('+'));if(t>40)late=true;}
        if(e.type==='tach'&&e.stone==='VAN')split=true;if(e.type==='nut'&&e.stone!=='KHOI')crack=true;}
      if(acts.some(a=>a.act==='quayNhin'))learned=true;}
    st.the++;if(k>=2)st.k2++;if(k>=3)st.k3++;if(th)st.thinh3++;if(k>=4)st.k4++;if(split)st.tachVan++;if(learned)st.lacNhiDoi++;if(late)st.conHopSau40++;if(crack)st.nut++;
    for(const x of mT){const s=x.split('@')[0];setsT.set(s,(setsT.get(s)||0)+1);if(!sampleT[s])sampleT[s]={dat:Object.fromEntries(loose.map((id,i)=>[id,p[i]])),luc:x.split('@')[1]};}
    for(const s of m3){sets3.set(s,(sets3.get(s)||0)+1);if(!sample[s])sample[s]=Object.fromEntries(loose.map((id,i)=>[id,p[i]]));}
  }
  return {...st,tiLe:{k2:+(st.k2/st.the).toFixed(3),k3:+(st.k3/st.the).toFixed(3),thinh3:+(st.thinh3/st.the).toFixed(3)},
    soBoHop3KhacNhau:sets3.size,soBoHop3TronKhacNhau:setsT.size,boHop3Tron:Object.fromEntries([...setsT].sort((a,b)=>b[1]-a[1])),viDuHop3Tron:sampleT,boHop3:Object.fromEntries([...sets3].sort((a,b)=>b[1]-a[1]).slice(0,12)),viDuTheDat:Object.fromEntries(Object.entries(sample).slice(0,6))};
}
const t0=Date.now();res.M2_loiGiai.B_xepDa=enumerate('B');console.log('M2 B',JSON.stringify(res.M2_loiGiai.B_xepDa).slice(0,400),((Date.now()-t0)/1000).toFixed(1)+'s');

// ---------- M3. Bấm bừa: một người chơi không hiểu luật có "trúng" hợp ba tiếng không? ----------
function mash(key,{rate=1,T=60,useG=false,hoa,relay,day,link}={}){
  let hit=0,th=0;const n=200;
  for(let i=0;i<n;i++){
    if(useG){const f=G.createField(G.VACH_THO_STONES,{maxK:3});const ids=['TS','VT1','VT2','VT3','VT4','VT5'];let best=0;
      for(let t=0;t<=T;t+=1/30){if(R()<rate/30)G.send(f,ids[Math.floor(R()*ids.length)],t);for(const e of G.update(f,t))if(e.type==='converge')best=Math.max(best,e.k);}
      if(best>=3)hit++;continue;}
    const W=buildWorld(key);if(relay!=null)W.relay=relay;if(day!=null)W.day=day;if(link)W.link=link;const H=hoa??W.cfg.hoa;
    const ids=Object.values(W.stones).filter(s=>!/^K\d|KHOI/.test(s.id)).map(s=>s.id);let best=0,bt=0;
    for(let t=0;t<=T;t+=1/30){if(R()<rate/30){const id=ids[Math.floor(R()*ids.length)];speak(W,id,H?hoaTieng(W,t):t);}
      for(const e of tick(W,t).evs)if(e.type==='converge'&&e.pp){best=Math.max(best,e.k);if(e.k>=3&&e.kind==='thinh')bt=1;}}
    if(best>=3)hit++;th+=bt;}
  return useG?{hop3:+(hit/n).toFixed(3)}:{hop3:+(hit/n).toFixed(3),hop3Tron:+(th/n).toFixed(3)};
}
res.M3_bamBua={ghiChu:'Tỉ lệ lượt 60 giây bấm ngẫu nhiên (mỗi giây trung bình `rate` lần, phiến ngẫu nhiên) tạo được hợp ≥ 3 tiếng; hop3Tron = hợp ≥ 3 mà mọi tiếng đều trọn (mở Đèn tai). GR02 không có khái niệm trọn/mờ khi lời khẽ.',
  gr02:{r1:mash(null,{useG:true}),r2:mash(null,{useG:true,rate:2})},
  A_hoaTieng:{r1:mash('A'),r2:mash('A',{rate:2})},
  C_truongSong:{r1:mash('C'),r2:mash('C',{rate:2})},
  master:{r1:mash('master'),r2:mash('master',{rate:2})},
  catBo_master_r1:{khongDay:mash('master',{day:false}),khongHoa:mash('master',{hoa:false}),khongChuyen:mash('master',{relay:false}),link1:mash('master',{link:1})},
  B_xepDa:'Xem M2.tiLe.k3: tỉ lệ thế đặt ngẫu nhiên cho hợp ≥ 3.'};
console.log('M3',JSON.stringify(res.M3_bamBua));

// ---------- M4. Tất định: cùng kịch bản, cùng nhật ký ----------
function script(){const W=buildWorld('master');const log=[];
  for(let t=0;t<=45;t+=1/60){if(Math.abs(t-6)<1e-6)move(W,'MAT',6,t);if(Math.abs(t-12)<1e-6)speak(W,'GOC',hoaTieng(W,t));
    for(const e of tick(W,t).evs)log.push(e.type+':'+(e.t??'').toString().slice(0,6)+':'+(e.stones||e.stone||''));}
  return createHash('sha1').update(log.join('|')).digest('hex');}
res.M4_tatDinh={lan1:script(),lan2:script()};res.M4_tatDinh.trung=res.M4_tatDinh.lan1===res.M4_tatDinh.lan2;

mkdirSync(dirname(OUT),{recursive:true});writeFileSync(OUT,JSON.stringify(res,null,1));console.log('→',OUT);
