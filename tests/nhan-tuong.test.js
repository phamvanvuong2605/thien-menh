import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {Hinh} from '../lab/nhan-tuong/web/hinh.js';
import {NhanVat,TINH,raMet,raO} from '../lab/nhan-tuong/web/nhan-vat.js';

const goc=new URL('../lab/nhan-tuong/du-lieu/',import.meta.url),CAP=['pham','khi','truc','dan'],kho={};
const nap=k=>kho[k]??=(()=>{const b=readFileSync(new URL(k+'.bin',goc));return new Hinh(JSON.parse(readFileSync(new URL(k+'.json',goc),'utf8')),b.buffer.slice(b.byteOffset,b.byteOffset+b.byteLength));})();
const DONG_TAC=['dung','di','chay','thu','kiem','ne','trung','bai','cham','ngoi'];
const tao=k=>{const h=nap(k),n=new NhanVat(k,h.j.clip);n.gocZ=(c,t)=>h.gocZ(c,t);return {h,n};};
const dat=(h,n)=>{h.rut=n.rut;h.dat(n.tron(),n.yaw);};

for(const k of [...CAP,'mac-khi'])test('Nhân Tướng: gói dữ liệu '+k+' đủ động tác và hợp lệ',()=>{
  const h=nap(k);for(const c of DONG_TAC)assert.ok(h.j.clip[c]?.khung>8,c);assert.equal(h.nb,54);
  for(let i=0;i<h.I.length;i++)assert.ok(h.I[i]<h.j.dinh);
  h.dat([{clip:'chay',t:.2,w:1}],0);let cao=-9;for(let i=0;i<h.P.length;i++)assert.ok(Number.isFinite(h.P[i]));for(let i=0;i<h.soVai*3;i+=3)cao=Math.max(cao,h.P[i+1]);assert.ok(cao<1.75&&cao>1.2,'áo nằm trong khổ người');
  assert.ok(h.j.saiSo[0]<.004,'nén vải lệch trung bình dưới 4 mm: '+h.j.saiSo[0]);
});

test('Nhân Tướng: bàn chân trụ đứng yên trên đất khi đi và chạy',()=>{
  for(const k of CAP)for(const chay of [false,true]){
    const {h,n}=tao(k),dt=1/60;for(let i=0;i<120;i++)n.buoc(dt,{x:0,z:1,chay});
    // theo dõi ức bàn chân phải (khớp ball) trong lúc nó ở thấp nhất: quãng trượt giữa hai khung liên tiếp
    const vt=[];for(let i=0;i<120;i++){n.buoc(dt,{x:0,z:1,chay});dat(h,n);const p=h.diem(h.ten.ball_r,h.khop[h.ten.ball_r]);vt.push([p[2]+n.z,p[1]]);}
    const thap=Math.min(...vt.map(v=>v[1])),tru=[];for(let i=1;i<vt.length;i++)if(vt[i][1]<Math.max(thap+.006,.011)&&vt[i-1][1]<Math.max(thap+.006,.011))tru.push(Math.abs(vt[i][0]-vt[i-1][0])/dt);
    assert.ok(tru.length>10,k+' có pha trụ');tru.sort((a,b)=>a-b);const giua=tru[tru.length>>1];
    assert.ok(giua<n.v*.12,`${k} ${chay?'chạy':'đi'}: trượt ${giua.toFixed(2)} m/s trên tốc độ ${n.v.toFixed(2)} m/s`);
  }
});

test('Nhân Tướng: đầu càng lên cao cảnh giới càng ít nhấp nhô',()=>{
  const bien=CAP.map(k=>{const {h,n}=tao(k);for(let i=0;i<90;i++)n.buoc(1/60,{x:0,z:1});let a=9,b=-9;for(let i=0;i<80;i++){n.buoc(1/60,{x:0,z:1});dat(h,n);const y=h.khopTG('head')[1];a=Math.min(a,y);b=Math.max(b,y);}return b-a;});
  for(let i=1;i<4;i++)assert.ok(bien[i]<bien[i-1],'nhấp nhô '+bien.map(v=>(v*100).toFixed(1)+'cm').join(' > '));assert.ok(bien[0]>.045&&bien[3]<.015);
});

test('Nhân Tướng: chuỗi kiếm nối đoạn, dừng giữa chừng không làm thân nhảy chỗ',()=>{
  const {h,n}=tao('khi'),dt=1/60;let truoc=null,max=0;const hong=()=>{dat(h,n);const p=h.khopTG('pelvis');return [p[0]+n.x,p[2]+n.z];};
  let doan=0,trung=0;n.kiem();for(let i=0;i<260;i++){if(i===20||i===50)n.kiem();for(const e of n.buoc(dt,{x:0,z:0}))if(e.loai==='trung')trung++;doan=Math.max(doan,n.viec?.doan??0);const p=hong();if(truoc)max=Math.max(max,Math.hypot(p[0]-truoc[0],p[1]-truoc[1]));truoc=p;}
  assert.equal(doan,2);assert.equal(trung,3);assert.ok(max<.13,'bước nhảy lớn nhất '+max.toFixed(3)+' m mỗi khung');assert.ok(n.z>.5,'thân tiến theo bước chân');
  const m=tao('khi').n;m.kiem();for(let i=0;i<120;i++)m.buoc(dt);assert.equal(m.viec,null,'bấm một lần chỉ ra một chiêu');
});

test('Nhân Tướng: kiếm nằm trong vỏ khi nghỉ, nằm trong tay khi giao chiến',()=>{
  const {h,n}=tao('khi');for(let i=0;i<30;i++)n.buoc(1/60);dat(h,n);const cach=()=>{const a=h.diem(h.ten.kiem,h.j.vo.nam),b=h.khopTG('hand_r');return Math.hypot(a[0]-b[0],a[1]-b[1],a[2]-b[2]);};
  assert.ok(cach()>.25);n.kiem();for(let i=0;i<20;i++)n.buoc(1/60);dat(h,n);assert.ok(cach()<.14);
});

test('Nhân Tướng: vạt áo trái đè phải ở mọi hướng nhìn (không lật gương)',()=>{
  // dải cổ trên (co_t) chạy từ vai trái người mặc xuống sườn phải: đầu trên x>0, đầu dưới x<0
  const h=nap('khi'),[,o,n]=h.j.manh.find(m=>m[0]==='co_t');const x=i=>h.P0[(o+i)*3],y=i=>h.P0[(o+i)*3+1];assert.ok(y(n-3)<y(Math.floor(n*.35)));assert.ok(x(n-3)<-.03);assert.ok(x(Math.floor(n*.3))>.02);
});

test('Nhân Tướng: mỗi cảnh giới có tính nết vận động riêng và đổi trục bản đồ khớp game',()=>{
  assert.equal(new Set(CAP.map(k=>JSON.stringify(TINH[k]))).size,4);const p={x:8.3,y:11.2},m=raMet(p),q=raO(m.x,m.z);assert.ok(Math.hypot(p.x-q.x,p.y-q.y)<1e-9);
});

test('Nhân Tướng: tóc và chỉ đỏ không nổ khi quay gắt, dịch chuyển tức thời',()=>{
  const h=nap('dan');let yaw=0;for(let i=0;i<200;i++){yaw+=i%40<20?.35:-.35;h.dat([{clip:'chay',t:i/60,w:1}],yaw);h.dongSoi(1/60,[i>100?50:0,0],[1,0,0]);}
  for(const s of h.soi)for(let k=0;k<s.P.length*s.m;k++){const i=(s.o+k)*3;const d=Math.hypot(h.P[i],h.P[i+1]-1.5,h.P[i+2]);assert.ok(d<2.2,'sợi '+s.o+' xa '+d);}
});

// Tranh biết cử động: không cần trình duyệt, chỉ cần lưới và khớp.
import {NguoiTranh,CO,PX} from '../lab/nhan-tuong/web/tranh.js';
import {DOC} from '../lab/nhan-tuong/web/nhan-vat.js';
const tranh=k=>({j:JSON.parse(readFileSync(new URL('../lab/nhan-tuong/tranh/'+k+'.json',import.meta.url),'utf8'))});
const nguoiTranh=(k,yaw)=>{const h=(()=>{const b=readFileSync(new URL('truc.bin',goc));return new Hinh(JSON.parse(readFileSync(new URL('truc.json',goc),'utf8')),b.buffer.slice(b.byteOffset,b.byteOffset+b.byteLength));})();return {n:new NhanVat('truc',h.j.clip,{yaw,co:CO}),g:new NguoiTranh(tranh(k),h)};};
const man=n=>[n.x*64/PX,n.z*64*Math.sin(DOC)/PX];

for(const k of ['thanh','thanh-tu'])test('Tranh cử động: '+k+' đứng yên giữ đúng bức tranh gốc',()=>{
  for(const yaw of [50,130]){const {n,g}=nguoiTranh(k,yaw*Math.PI/180);for(let i=0;i<90;i++){n.buoc(1/60);g.buoc(n,1/60,{gio:0});}
    for(const l of g.lop[g.canh]){let s=0,m=0;for(let i=0;i<l.n*2;i++){const d=Math.abs(l.P[i]-l.V0[i]);s+=d;m=Math.max(m,d);}assert.ok(s/l.n/2<1.6&&m<7,`${l.ten} lệch trung bình ${(s/l.n/2).toFixed(2)}, lớn nhất ${m.toFixed(1)} px trên tranh cao 460 px`);}}
});

test('Tranh cử động: ủng trụ không trượt trên đất, đi và chạy, mọi hướng',()=>{
  for(const yd of [35,50,90,130,-50,-130])for(const chay of [false,true]){
    const y=yd*Math.PI/180,{n,g}=nguoiTranh('thanh',y),l0={x:Math.sin(y),z:Math.cos(y),chay},dt=1/120;for(let i=0;i<240;i++){n.buoc(dt,l0);g.buoc(n,dt);}
    const vt=[];for(let i=0;i<160;i++){n.buoc(dt,l0);g.buoc(n,dt);const l=g.lop[g.canh].find(q=>q.ten==='chan_p'),w=man(n),c=g.t.j.canh[g.canh],K=c.khop,m=K.mui_p;let x=0,yy=0,k=0;for(let q=0;q<l.n;q++)if(Math.hypot(l.V0[q*2]-(m[0]+K.cochan_p[0])/2,l.V0[q*2+1]-m[1])<12){x+=l.P[q*2];yy+=l.P[q*2+1];k++;}
      const G=g.x.G,ib=g.x.ten.ball_r*3;vt.push([w[0]+(x/k-c.goc[0])*g.guong,w[1]+yy/k,G[ib+1]]);}
    const v=Math.hypot(...man({x:Math.sin(y)*n.v,z:Math.cos(y)*n.v})),tr=[];for(let i=1;i<vt.length;i++)if(vt[i][2]<.011&&vt[i-1][2]<.011)tr.push(Math.hypot(vt[i][0]-vt[i-1][0],vt[i][1]-vt[i-1][1])/dt);
    tr.sort((a,b)=>a-b);assert.ok(tr.length>8,'có pha trụ '+yd+' '+chay+' '+tr.length);assert.ok(tr[tr.length>>1]<v*.12,`hướng ${yd} ${chay?'chạy':'đi'}: trượt ${(tr[tr.length>>1]/v*100).toFixed(0)}% tốc độ thân`);
  }
});

// Diễn viên đủ ba bộ tranh: đi đứng, chạy, vận kiếm.
import {DienVien,clipTranh} from '../lab/nhan-tuong/web/dien-vien.js';
import {TRU,banChan} from '../lab/nhan-tuong/web/chay.js';
const dienVien=(k,yaw)=>{const b=readFileSync(new URL('truc.bin',goc)),h=new Hinh(JSON.parse(readFileSync(new URL('truc.json',goc),'utf8')),b.buffer.slice(b.byteOffset,b.byteOffset+b.byteLength)),kho={di:tranh(k),chay:tranh(k+'-chay'),the:tranh(k+'-the')},n=new NhanVat('truc',clipTranh(h,kho),{yaw,co:CO}),d=new DienVien(kho,h,n.clip.chay.moc.v*CO*n.dai('chay'));
  return {n,d,buoc(l={x:0,z:0},dt=1/60){const a=man(n),e=n.buoc(dt,l),c=man(n);d.buoc(n,dt,{gio:.35,vt:[c[0]-a[0],c[1]-a[1]]});return e;}};};

test('Tranh cử động: chạy có lúc chân ghim đất, có lúc cả người rời đất',()=>{
  let bay=0;for(let i=0;i<100;i++)if(banChan(i/100,740,[60,70])[3]+banChan((i/100+.5)%1,740,[60,70])[3]===0)bay++;assert.ok(bay>25&&bay<60,'pha bay '+bay+'%');
  for(const yd of [40,90,140,-90]){const y=yd*Math.PI/180,{n,d,buoc}=dienVien('thanh',y),l={x:Math.sin(y),z:Math.cos(y),chay:true},dt=1/120;for(let i=0;i<300;i++)buoc(l,dt);assert.equal(d.nay,d.chay,'đang dùng tranh chạy');
    const vt=[];for(let i=0;i<160;i++){buoc(l,dt);const q=d.chay.lop[d.chay.canh].find(o=>o.ten==='cang_t'),m=q.khop.c,w=man(n);let x=0,yy=0,k=0;for(let j=0;j<q.n;j++)if(Math.hypot(q.V0[j*2]-m[0],q.V0[j*2+1]-m[1])<20){x+=q.P[j*2];yy+=q.P[j*2+1];k++;}assert.ok(k>0,'có điểm lưới ở mũi ủng');vt.push([w[0]+x/k*d.guong,w[1]+yy/k,n.pha]);}
    const v=Math.hypot(...man({x:Math.sin(y)*n.v,z:Math.cos(y)*n.v})),tr=[];for(let i=1;i<vt.length;i++)if(vt[i][2]<TRU*.9&&vt[i-1][2]<vt[i][2]&&vt[i-1][2]>TRU*.05)tr.push(Math.hypot(vt[i][0]-vt[i-1][0],vt[i][1]-vt[i-1][1])/dt);
    tr.sort((a,b)=>a-b);assert.ok(tr.length>8);assert.ok(tr[tr.length>>1]<v*.12,`hướng ${yd}: mũi ủng trượt ${(tr[tr.length>>1]/v*100).toFixed(0)}% tốc độ thân`);}
});

for(const k of ['thanh','thanh-tu'])test('Tranh cử động: '+k+' vận kiếm ba nhát, mũi kiếm tới nơi đúng lúc trúng',()=>{
  for(const yd of [80,-80]){const {n,d,buoc}=dienVien(k,yd*Math.PI/180);for(let i=0;i<30;i++)buoc();n.kiem();let trung=0;const the=new Set();let truoc=null;
    for(let i=0;i<150;i++){if(i===10||i===45)n.kiem();const e=buoc(),T=d.the;assert.ok(d.nay===T);the.add(T.nut.ten);
      if(e.some(q=>q.loai==='trung')){trung++;const x=T.xuong,toi=x.G[0]+Math.cos(x.phi)*x.L;assert.ok(toi>150,`nhát ${trung}: mũi kiếm mới vươn ${toi.toFixed(0)} px`);assert.ok(T.nut.t<T.nut.T+.09,'chạm đúng lúc vung, không phải lúc giữ thế');}
      for(const l of T.lop[T.canh])for(let j=0;j<l.n*2;j++)assert.ok(Number.isFinite(l.P[j])&&Math.abs(l.P[j])<900,'điểm lưới văng khỏi người');
      // thân không nhảy chỗ trên đất
      const w=man(n),g=[w[0]+T.xuong.H[0]*d.guong,w[1]+T.xuong.H[1]];if(truoc)assert.ok(Math.hypot(g[0]-truoc[0],g[1]-truoc[1])<62,'hông nhảy '+Math.hypot(g[0]-truoc[0],g[1]-truoc[1]).toFixed(0)+' px một khung');truoc=g;}
    assert.equal(trung,3);for(const t of ['giau','dam','ha','lieu','dan','tram'])assert.ok(the.has(t),t);assert.equal(d.guong,Math.sign(yd));}
});

test('Tranh cử động: bấm một lần ra một nhát, về thủ, thu kiếm rồi mới đứng yên',()=>{
  const {n,d,buoc}=dienVien('thanh',1.4),thu=[];n.kiem();for(let i=0;i<420;i++){buoc();const t=d.nay===d.the?d.the.nut.ten:'dung';if(thu.at(-1)!==t)thu.push(t);}
  assert.deepEqual(thu,['giau','dam','thu','tra','dung']);
});

test('Tranh cử động: đang ở thế thấp mà bước đi thì đứng dậy trước khi đổi tranh',()=>{
  const {n,d,buoc}=dienVien('thanh',1.5);n.ne();let cuoi=null;for(let i=0;i<90;i++){buoc(i>20?{x:1,z:0}:{x:0,z:0});if(d.nay===d.the)cuoi={ten:d.the.nut.ten,xong:d.the.nut.t>=d.the.nut.T*.7};}
  assert.equal(d.nay,d.di);assert.deepEqual(cuoi,{ten:'tra',xong:true});
});

test('Tranh cử động: chân trụ của thế kiếm không trượt khi thân đứng',()=>{
  const {n,d,buoc}=dienVien('thanh',1.4);n.kiem();for(let i=0;i<60;i++)buoc();let max=0,p=null;for(let i=0;i<30;i++){buoc();const w=man(n),f=[w[0]+d.the.F[0],w[1]+d.the.F[1]];if(p&&!d.the.buocF)max=Math.max(max,Math.hypot(f[0]-p[0],f[1]-p[1]));p=d.the.buocF?null:f;}assert.ok(max<1.5,'trượt '+max.toFixed(2)+' px mỗi khung');
});

test('Tranh cử động: suốt ba nhát kiếm chỉ có một người, không hình bóng chồng',()=>{
  for(const k of ['thanh','thanh-tu']){const {n,d,buoc}=dienVien(k,1.4);for(let i=0;i<30;i++)buoc();n.kiem();for(let i=0;i<100;i++){if(i===10||i===45)n.kiem();buoc();assert.equal(d.cu,null,'khung '+i+': còn tranh cũ mờ');if(!d.the.nut.nghi)assert.equal(d.the.xua,null,'khung '+i+': hai thế chồng nhau');}}
});

test('Tranh cử động: lấy đà vẫn kéo kiếm, đánh xong thân còn dồn tới, chân sau không bị kéo dãn',()=>{
  const {n,d,buoc}=dienVien('thanh',1.4),T=d.the;for(let i=0;i<30;i++)buoc();n.kiem();let lay=0,H=null,don=0,dan=0;
  for(let i=0;i<115;i++){if(i===10||i===45)n.kiem();const p=T.xuong&&{...T.xuong};buoc();const m=T.nut,x=T.xuong;if(['ha','dan'].includes(m.ten)&&m.t>m.T&&p){lay++;assert.ok(Math.abs(x.phi-p.phi)+Math.hypot(x.G[0]-p.G[0],x.G[1]-p.G[1])>.02,'thế '+m.ten+' đứng im lúc lấy đà');}
    if(m.danh&&m.t>=m.T){H??=x.H[0];don=Math.max(don,x.H[0]-H);}else H=null;for(const c of ['F','B'])if(!T['buoc'+c])dan=Math.max(dan,Math.abs(T[c][0]-m.b[c][0]));}
  assert.ok(lay>=3);assert.ok(don>8,'hông dồn thêm '+don.toFixed(1)+' px sau khi chạm');assert.ok(dan<47,'chân lệch thế '+dan.toFixed(0)+' px');
});

test('Trúc thử kiếm: đâm thì rung, chém thì đứt đúng chỗ, khúc trên nằm xuống đất rồi mọc lại',async()=>{
  const {TrucThu,NHAT,CAO}=await import('../lab/nhan-tuong/web/truc.js');
  for(const huong of [1,-1]){const t=new TrucThu(0,0,huong),chay=s=>{for(let i=0;i<Math.round(s*60);i++)t.buoc(1/60);};assert.equal(t.trung(1),false,'chưa mọc xong thì không chém được');chay(1);assert.ok(t.dung);
    assert.ok(t.trung(0));assert.equal(t.dinh,CAO);assert.ok(t.lac);assert.equal(t.khuc.length,0);chay(.45);assert.ok(t.trung(1));assert.equal(t.dinh,NHAT[1][0]);chay(.55);assert.ok(t.trung(2));assert.equal(t.dinh,NHAT[2][0]);assert.equal(t.khuc.length,2);assert.equal(t.trung(2),false,'gốc thấp hơn đường kiếm');chay(1.2);
    for(const k of t.khuc){assert.ok(Math.abs(Math.sin(k.q))>.95,'khúc trúc phải nằm xuống, đang nghiêng '+k.q.toFixed(2));assert.ok(k.cy>0&&k.cy<8,'nằm trên mặt đất: '+k.cy.toFixed(1));assert.equal(Math.sign(k.cx),huong,'đổ ra xa người chém');}
    chay(3);assert.equal(t.dinh,CAO);assert.ok(t.dung,'mọc lại để thử tiếp');}
});

// Thanh Y: bốn bức tranh cho bốn hướng, thi lễ, tĩnh tọa, và người dẫn trong game thật.
import {NguoiDan,YAW_NGOI} from '../lab/nhan-tuong/web/nguoi-dan.js';
import {project} from '../ui/world/layout.js';
const RAD=Math.PI/180,HUONG_Y={se:50,ne:130,sw:-50,nw:-130};
const nguonY=()=>{const b=readFileSync(new URL('truc.bin',goc)),h=new Hinh(JSON.parse(readFileSync(new URL('truc.json',goc),'utf8')),b.buffer.slice(b.byteOffset,b.byteOffset+b.byteLength));return {h,kho:{di:tranh('thanh-y'),ngoi:tranh('thanh-y-ngoi')}};};
const thanhY=yaw=>{const {h,kho}=nguonY(),n=new NhanVat('truc',h.j.clip,{yaw,co:CO}),d=new DienVien(kho,h,n.clip.chay.moc.v*CO*n.dai('chay'));
  return {n,d,buoc(l={x:0,z:0},dt=1/60){const a=man(n),e=n.buoc(dt,l),c=man(n);d.buoc(n,dt,{gio:.35,vt:[c[0]-a[0],c[1]-a[1]]});return e;}};};
const moiDiem=(g,f)=>{for(const l of g.lop[g.canh])if(!l.an)for(let i=0;i<l.n;i++)f(l.P[i*2],l.P[i*2+1],l,i);};
const tam=(l,dk)=>{let x=0,y=0,k=0;for(let i=0;i<l.n;i++)if(dk(l.V0[i*2],l.V0[i*2+1])){x+=l.P[i*2];y+=l.P[i*2+1];k++;}assert.ok(k>0,'có điểm lưới để đo');return [x/k,y/k];};

test('Thanh Y: đủ bốn bức cho bốn hướng, trọng số hợp lệ, ảnh vừa thẻ đồ họa',()=>{
  for(const k of ['thanh-y','thanh-y-ngoi']){const {j}=tranh(k);assert.equal(j.canh.length,k==='thanh-y'?4:1);assert.ok(Math.max(...j.anh)<=4096);
    for(const c of j.canh)for(const l of c.lop){const n=l.mem.length,nb=l.W.length/n;assert.equal(l.V.length,n*2);assert.ok(Number.isInteger(nb));assert.ok(n<65536);for(let i=0;i<n;i++){let t=0;for(let b=0;b<nb;b++)t+=l.W[i*nb+b];assert.ok(Math.abs(t-1)<.02,l.ten+' tổng trọng số '+t);}for(const f of l.F)assert.ok(f<n);}}
});

test('Thanh Y: mỗi hướng một bức riêng, không dùng tranh lật gương',()=>{
  const canh={};for(const [k,yd] of Object.entries(HUONG_Y)){const {d,buoc}=thanhY(yd*RAD);for(let i=0;i<30;i++)buoc();canh[k]=d.canh;}
  assert.equal(new Set(Object.values(canh)).size,4,JSON.stringify(canh));
});

// quãng trượt của mũi ủng phải trên mặt đất trong lúc xương bàn chân chạm đất
const truotChan=(n,g,dt,cho,so)=>{const vt=[];for(let i=0;i<so;i++){cho();const l=g.lop[g.canh].find(q=>q.ten==='chan_p'),w=man(n),c=g.t.j.canh[g.canh],K=c.khop,m=K.mui_p;let x=0,yy=0,k=0;for(let q=0;q<l.n;q++)if(Math.hypot(l.V0[q*2]-(m[0]+K.cochan_p[0])/2,l.V0[q*2+1]-m[1])<12){x+=l.P[q*2];yy+=l.P[q*2+1];k++;}vt.push([w[0]+(x/k-c.goc[0])*g.guong,w[1]+yy/k,g.x.G[g.x.ten.ball_r*3+1]]);}
  const thap=Math.min(...vt.map(v=>v[2])),tr=[];for(let i=1;i<vt.length;i++)if(vt[i][2]<thap+.011&&vt[i-1][2]<thap+.011)tr.push(Math.hypot(vt[i][0]-vt[i-1][0],vt[i][1]-vt[i-1][1])/dt);tr.sort((a,b)=>a-b);assert.ok(tr.length>8,'có pha trụ '+tr.length);return tr[tr.length>>1];};
const maiV=(y,v)=>Math.hypot(...man({x:Math.sin(y)*v,z:Math.cos(y)*v}));

test('Thanh Y: đi và chạy bốn hướng, lưới không văng, chân trụ bám đất',()=>{
  for(const chay of [false,true])for(const [k,yd] of Object.entries(HUONG_Y)){const y=yd*RAD,{n,d,buoc}=thanhY(y),l={x:Math.sin(y),z:Math.cos(y),chay},dt=1/120;for(let i=0;i<240;i++)buoc(l,dt);
    const tr=truotChan(n,d.di,dt,()=>{buoc(l,dt);moiDiem(d.di,(x,yy)=>assert.ok(Number.isFinite(x)&&x>-190&&x<720&&yy>-70&&yy<560,k+' lưới văng tới '+x.toFixed(0)+','+yy.toFixed(0)));},150)/maiV(y,n.v);assert.ok(tr<.14,`${k} ${chay?'chạy':'đi'}: lúc trụ trượt ${(tr*100).toFixed(0)}%`);}
});

test('Thanh Y: thi lễ cúi mình, tay rảnh tìm tới tay cầm kiếm, xong thì về đúng dáng đứng',()=>{
  for(const k of ['se','sw']){const {n,d,buoc}=thanhY(HUONG_Y[k]*RAD);for(let i=0;i<60;i++)buoc();const dau=()=>{const g=d.di,l=g.lop[g.canh].find(o=>o.ten==='than');return tam(l,(x,y)=>y>25&&y<60&&Math.abs(x-g.t.j.canh[g.canh].khop.co[0])<30);},h0=dau();n.lam('bai');let lon=0,h1=null,ban=null;
    for(let i=0;i<220;i++){buoc();if(d.le>lon){lon=d.le;h1=dau();const g=d.di,C=g.t.j.canh[g.canh],l=g.lop[g.canh].find(o=>!o.an&&(o.ten==='tay_tr'||o.ten==='tay_'+C.le.tay));const V=C.khop['ban_'+C.le.tay]??null;ban={dich:C.le.dich,ten:l.ten,V};}}
    assert.ok(lon>.95,'lễ tới '+lon);assert.ok(h1[1]>h0[1]&&Math.hypot(h1[0]-h0[0],h1[1]-h0[1])>25,'đầu cúi về trước '+Math.hypot(h1[0]-h0[0],h1[1]-h0[1]).toFixed(1));assert.ok(ban.ten.startsWith('tay'));assert.equal(d.le,0);const h2=dau();assert.ok(Math.hypot(h2[0]-h0[0],h2[1]-h0[1])<6,'về dáng đứng, lệch '+Math.hypot(h2[0]-h0[0],h2[1]-h0[1]).toFixed(1));}
});

test('Thanh Y: ngồi xuống liền mạch, đầu của hai bức tranh trùng chỗ lúc đổi, ngồi thì chỉ thở',()=>{
  const {n,d,buoc}=thanhY(YAW_NGOI);for(let i=0;i<30;i++)buoc();n.tinhToa();let doi=null;const dauDi=()=>{const g=d.di,l=g.lop[g.canh].find(o=>o.ten==='than'),C=g.t.j.canh[g.canh],m=tam(l,(x,y)=>y>30&&y<75&&x>240&&x<282);return [m[0]-C.goc[0],m[1]-C.goc[1]];},dauNgoi=()=>{const l=d.ngoi.lop[0][0],C=d.ngoi.t.j.canh[0],m=tam(l,(x,y)=>y>66&&y<114&&x>155&&x<196);return [m[0]-C.goc[0],m[1]-C.goc[1]];};
  for(let i=0;i<90;i++){buoc();if(d.nay===d.ngoi&&!doi){doi=i;const a=dauDi(),b=dauNgoi();assert.ok(Math.hypot(a[0]-b[0],a[1]-b[1])<26,'hai đầu lệch '+Math.hypot(a[0]-b[0],a[1]-b[1]).toFixed(0)+' px');}}
  assert.ok(doi>20&&doi<50,'đổi tranh ở khung '+doi);let min=1e9,max=-1e9,dat=0;const l=d.ngoi.lop[0][0];for(let i=0;i<340;i++){buoc();const y=dauNgoi()[1];min=Math.min(min,y);max=Math.max(max,y);for(let j=0;j<l.n;j++)if(l.V0[j*2+1]>280)dat=Math.max(dat,Math.abs(l.P[j*2+1]-l.V0[j*2+1]));}
  assert.ok(max-min>1&&max-min<7,'hơi thở nhấc đầu '+(max-min).toFixed(1)+' px');assert.ok(dat<.01,'nền ngồi phải nằm yên');for(let i=0;i<60;i++)buoc({x:1,z:0});assert.equal(d.nay,d.di);assert.equal(d.ha,0);
});

test('Thanh Y: trong game, nhịp chân theo đúng tốc độ mà game quyết định, chân trụ không trượt',()=>{
  const {h,kho}=nguonY();for(const [toc,dang] of [[3.15,'walk'],[4.5,'run']])for(const [dx,dy] of [[1,0],[0,1],[-1,0],[0,-1],[.7071,-.7071]]){const n=new NguoiDan(clipTranh(h,kho),{co:CO,yaw:.87}),d=new DienVien(kho,h,n.clip.chay.moc.v*CO*n.dai('chay')),dt=1/60;let c={x:40,y:40},p=project(c.x,c.y),pha=0,so=0;
    const cho=()=>{c={x:c.x+dx*toc*dt,y:c.y+dy*toc*dt};const q=project(c.x,c.y),t=n.pha;n.theo(dt,q,{x:1,y:1},dang);n.x=q.x/64;n.z=q.y/64/Math.sin(DOC);d.buoc(n,dt,{gio:.3,vt:[(q.x-p.x)/PX,(q.y-p.y)/PX]});pha+=(n.pha-t+1)%1;so++;p=q;};for(let i=0;i<60;i++)cho();pha=so=0;
    const tr=truotChan(n,d.di,dt,cho,120),a=project(dx,dy),that=toc*Math.hypot(a.x/64,a.y/64/Math.sin(DOC)),y=Math.atan2(a.x/64,a.y/64/Math.sin(DOC));assert.ok(Math.abs(n.v-that)<.08,`tốc độ đọc được ${n.v.toFixed(2)}, thật ${that.toFixed(2)}`);assert.ok(Math.abs(Math.sin(n.yaw-y))<.05&&Math.cos(n.yaw-y)>0,'nhìn theo hướng đi');
    const nhip=pha/so/dt;assert.ok(nhip>1.1&&nhip<2.4,dang+' '+nhip.toFixed(2)+' vòng chân mỗi giây');const ti=tr/maiV(y,that);assert.ok(ti<.20,`${dang} ${dx},${dy}: lúc trụ trượt ${(ti*100).toFixed(0)}%`);}
});

test('Thanh Y: trong game, đứng thì yên, gặp người thì thi lễ, tĩnh tọa thì quay về hướng có tranh',()=>{
  const {h,kho}=nguonY(),n=new NguoiDan(clipTranh(h,kho),{co:CO,yaw:.87}),at={x:100,y:200},b=(k,dang,f={x:1,y:1},s=k)=>{for(let i=0;i<s;i++)n.theo(1/60,at,f,dang);};b(30,'idle');assert.equal(n.v,0);assert.equal(n.pha,0);
  b(40,'talk',{x:-1,y:-1});assert.equal(n.viec?.ten,'bai');assert.ok(Math.abs(n.yaw+2.27)<.2,'quay về phía người đối diện');b(200,'idle',{x:-1,y:-1});assert.equal(n.viec,null);
  b(60,'meditate');assert.ok(n.ngoi&&n.quay===null&&Math.abs(n.yaw-YAW_NGOI)<.16);n.theo(1/60,{x:9000,y:200},{x:1,y:1},'idle');assert.ok(n.v<.2,'đổi chỗ đột ngột không thành bước chạy');assert.equal(n.ngoi,false);
});

test('Thanh Y: game mặc định vẽ như cũ, trang thử không chạm bản lưu thật',()=>{
  const doc=f=>readFileSync(new URL('../'+f,import.meta.url),'utf8');for(const f of ['ui/app.js','ui/world/scene.js','ui/grove/trail-paint.js','ui/grove/paint.js','index.html'])assert.ok(!/setHeroPainter|nhan-tuong/.test(doc(f)),f+' không được tự bật bản thử');assert.match(doc('ui/world/actors.js'),/let heroPainter=null;/);
  const t=doc('lab/nhan-tuong/web/trang-thu.js'),che=t.indexOf("Object.defineProperty(window,'localStorage'");assert.ok(che>0&&che<t.indexOf('import('),'bộ nhớ tạm phải thay trước khi nạp mã game');assert.ok(!/^import /m.test(t),'không nạp tĩnh mã game trước bộ nhớ tạm');
});
