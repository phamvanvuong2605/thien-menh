// Đóng trang thử Thanh Y thành một thư mục tự chạy, mọi đường dẫn đều tương đối: node dong-ban-choi.mjs <thư mục ra>. Dùng để đăng bản chơi thử riêng tư. Không sửa tệp nguồn.
import {cpSync,existsSync,mkdirSync,readFileSync,readdirSync,statSync,writeFileSync} from 'node:fs';import {dirname,join,relative,resolve} from 'node:path';import {fileURLToPath} from 'node:url';
const G=resolve(dirname(fileURLToPath(import.meta.url)),'../../..'),R=resolve(process.argv[2]??'');if(!process.argv[2]||existsSync(R)&&readdirSync(R).length)throw Error('Cần một thư mục ra còn trống');
const L='lab/nhan-tuong/',doc=f=>readFileSync(join(G,f),'utf8'),ghi=(f,s)=>{mkdirSync(dirname(join(R,f)),{recursive:true});writeFileSync(join(R,f),s);},cay=d=>readdirSync(join(G,d)).flatMap(f=>statSync(join(G,d,f)).isDirectory()?cay(d+'/'+f):[d+'/'+f]);
const thay=(s,a,b)=>{if(!s.includes(a))throw Error('Không thấy chỗ cần đổi: '+a);return s.replaceAll(a,b);};
// chỉ lấy tranh người chơi có thể gặp ở bản thử: nhân vật Thanh Vân, không có hai lữ khách kia
for(const f of cay('assets'))if(!/\/(ink|amber)(-(?!portrait)|\.)|arena-benchmark|portrait-(kim|mac)/.test(f)){mkdirSync(dirname(join(R,f)),{recursive:true});cpSync(join(G,f),join(R,f));}
const bieu=doc('assets/glyphs.svg').replace(/<\?xml[^>]*>/,'').replace('<svg','<svg aria-hidden="true" style="display:none"');
for(const f of [...cay('game'),...cay('ui')]){if(/grove-(benchmark|sandbox)\.js$|\/sandbox(-debug|-recording)?\.(js|css)$/.test(f))continue;let s=doc(f);
  if(f.endsWith('.css'))s=s.replace(/url\((['"]?)\/assets\//g,(_,n)=>`url(${n}${relative(dirname(f),'assets')}/`);
  else if(f.endsWith('.js')){if(f==='ui/art.js')s=thay(s,'/assets/glyphs.svg#','#');s=s.replace(/(['"`(])\/assets\//g,'$1assets/');}
  if(/['"`(=]\/(assets|ui|game)\//.test(s))throw Error('Còn đường dẫn tuyệt đối trong '+f);ghi(f,s);}
ghi('khung.html',doc('index.html').replace(/"\/(assets|ui)\//g,'"$1/').replace(/<script type="module"[^>]*><\/script>/,''));
const tep=['trang-thu','trong-game','dien-vien','tranh','khop2d','mau','ngoi','chay','the','nhan-vat','nguoi-dan','hinh'];
for(const t of tep){let s=doc(L+'web/'+t+'.js');
  if(t==='trang-thu')s=thay(thay(s,"fetch('../../index.html')","fetch('khung.html')"),"'../../..'+l.getAttribute('href')","'../../../'+l.getAttribute('href')");
  if(t==='hinh')s=thay(s,"fetch(url+'.bin').then(r=>r.arrayBuffer())","fetch(url+'-so.json').then(r=>r.json()).then(([b])=>Uint8Array.from(atob(b),c=>c.charCodeAt(0)).buffer)");
  ghi(L+'web/'+t+'.js',s);}
ghi(L+'web/trong-game.css',doc(L+'web/trong-game.css'));for(const f of ['thanh-y.webp','thanh-y.json','thanh-y-ngoi.webp','thanh-y-ngoi.json','thanh-y-chan-dung.webp'])cpSync(join(G,L,'tranh',f),(mkdirSync(join(R,L,'tranh'),{recursive:true}),join(R,L,'tranh',f)));
// tranh chỉ cần khung xương và động tác, bỏ hết khối 3D cũ
const j=JSON.parse(doc(L+'du-lieu/truc.json')),b=readFileSync(join(G,L,'du-lieu/truc.bin')),bo={},manh=[];let o=0;for(const [k,[d,n,t]] of Object.entries(j.bo)){if(!/^[RT]_/.test(k)){bo[k]=[0,0,t];continue;}const s=n*+/\d+/.exec(t)[0]/8;bo[k]=[o,n,t];manh.push(b.subarray(d,d+s),Buffer.alloc((4-s%4)%4));o+=s+(4-s%4)%4;}
delete j.coSo;Object.assign(j,{dinh:0,vai:0,soi:[],soiN:0,manh:[],bo});ghi(L+'du-lieu/truc.json',JSON.stringify(j));ghi(L+'du-lieu/truc-so.json',JSON.stringify([Buffer.concat(manh).toString('base64')]));
ghi('index.html',`<!DOCTYPE html>
<html lang="vi">
<head>
<meta charset="utf-8">
<title>Thanh Y · Bản chơi thử</title>
<meta name="claude:search" content="Bản chơi thử nhân vật Thanh Y trong Thôn Khởi Nguyên của game Thiên Mệnh. Điều khiển bằng WASD hoặc phím mũi tên, giữ Shift để chạy, chạm xuống đất để đi tới. Có nút đổi qua lại với nhân vật hiện tại, nút thi lễ và nút tĩnh tọa. Làng cổ phong vẽ tay, nhìn chếch từ trên.">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="theme-color" content="#111a17">
<link rel="stylesheet" href="${L}web/trong-game.css">
</head>
<body>
<div hidden>${bieu}</div>
<p id="ty-tai" role="status">Đang mời Thanh Y vào làng…</p>
<script type="module" src="${L}web/trang-thu.js"></script>
</body>
</html>
`);
const ds=[];(function di(d){for(const f of readdirSync(d)){const p=join(d,f);statSync(p).isDirectory()?di(p):ds.push(p);}})(R);console.log(ds.length+' tệp, '+(ds.reduce((a,f)=>a+statSync(f).size,0)/1048576).toFixed(1)+' MB');
