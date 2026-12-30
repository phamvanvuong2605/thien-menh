// Gom nguyên mẫu thành một thư mục đứng riêng, mở được ở bất kỳ máy chủ tĩnh nào.
//   node lab/kien-menh-ii/dong-goi.mjs <thư mục mới>
import fs from 'node:fs';import path from 'node:path';import {fileURLToPath} from 'node:url';
const G=path.dirname(fileURLToPath(import.meta.url)),R=path.resolve(G,'../..'),D=process.argv[2];if(!D||fs.existsSync(D)&&fs.readdirSync(D).length)throw Error('Cần một thư mục mới hoặc còn trống.');
const ghi=(f,x)=>{const t=path.join(D,f);fs.mkdirSync(path.dirname(t),{recursive:true});fs.writeFileSync(t,x);},doc=f=>fs.readFileSync(path.join(G,f));
for(const f of ['index.html','app.js','luu.js','canh.js','mau.js','tranh/tay-linh.webp',...fs.readdirSync(path.join(G,'engine')).filter(f=>f!=='chuyen.js').map(f=>'engine/'+f)])ghi(f,doc(f));
ghi('style.css',String(doc('style.css')).replace(/url\(\.\.\/\.\.\/assets\/fonts\/[^)]+\) format\("woff2"\),/g,''));
ghi('engine/chuyen.js',String(doc('engine/chuyen.js')).replace('../../kien-menh/engine/ban.js','./ban-truoc.js'));
ghi('engine/khung.js',fs.readFileSync(path.join(R,'lab/kien-menh/engine/khung.js')));
ghi('engine/ban-truoc.js',fs.readFileSync(path.join(R,'lab/kien-menh/engine/ban.js')));
for(const f of ['noto-serif-latin.woff2','noto-serif-vietnamese.woff2'])ghi('fonts/'+f,fs.readFileSync(path.join(R,'assets/fonts',f)));
const l=fs.readdirSync(path.join(R,'assets/fonts')).find(f=>/OFL.*Serif/i.test(f));if(l)ghi('fonts/'+l,fs.readFileSync(path.join(R,'assets/fonts',l)));
console.log('xong',D);
