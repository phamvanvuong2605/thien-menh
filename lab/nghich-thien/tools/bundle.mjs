// Gói cả phòng thử thành một tệp HTML tự đủ, mở bằng cách nhấp đúp (không cần máy chủ, không cần mạng).
// node tools/bundle.mjs [tệp ra]
import {readFile,writeFile,mkdir} from 'node:fs/promises';import {resolve,dirname,relative} from 'node:path';import {fileURLToPath,pathToFileURL} from 'node:url';
const lab=fileURLToPath(new URL('../',import.meta.url)),repo=resolve(lab,'../..'),out=resolve(process.argv[2]??resolve(lab,'release/NghichThien.html'));
const mime={webp:'image/webp',woff2:'font/woff2'},b64=async f=>`data:${mime[f.split('.').pop()]};base64,${(await readFile(f)).toString('base64')}`;
// Bộ gom mô-đun tối giản: mỗi tệp thành một hàm trả về phần xuất. Chỉ nhận đúng những dạng import/export mà phòng thử dùng.
const order=[],seen=new Map();
async function visit(file){
  if(seen.has(file))return;seen.set(file,null);let src=await readFile(file,'utf8');const deps=[],names=[];
  for(const [,p] of src.matchAll(/from\s*'([^']+)'/g))deps.push(resolve(dirname(file),p));for(const d of deps)await visit(d);
  const id=f=>'m_'+relative(lab,f).replace(/\W/g,'_');
  src=src.replace(/^import\s*(\{[^}]+\})\s*from\s*'([^']+)';?/gm,(_,n,p)=>`const ${n.replace(/\s+as\s+/g,':')}=${id(resolve(dirname(file),p))};`);
  src=src.replace(/^export\s*\{([^}]+)\};?/gm,(_,n)=>{names.push(...n.split(',').map(x=>x.trim()));return '';});
  src=src.replace(/^export\s+((?:async\s+)?function|const|let)\s+(\w+)/gm,(_,k,n)=>{names.push(n);return `${k} ${n}`;});
  src=src.replace(/^export const (\w+)/gm,'const $1');
  const left=src.match(/^\s*(import|export)\b.*$/m);if(left)throw Error(`${file}: chưa xử lý được "${left[0]}"`);
  // const a=1,b=2 xuất cùng dòng không được dùng trong phòng thử; bài kiểm tra bên dưới bắt lỗi nếu có.
  order.push(`const ${id(file)}=(()=>{\n${src}\nreturn {${[...new Set(names)].join(',')}};\n})();`);
}
await visit(resolve(lab,'ui/app.js'));
const {heroUrls}=await import(pathToFileURL(resolve(lab,'ui/hero-art.js')));
const art={};for(const [k,f] of Object.entries({atlas:'atlas',sky:'nen-dem',pine:'pine-dem',rock:'rock-dem',stele:'stele-dem'}))art[k]=await b64(resolve(lab,`art/${f}.webp`));
for(const u of [...heroUrls,'/assets/cinematic/stone.webp','/assets/grove/arena-props.webp'])art[u]=await b64(resolve(repo,'.'+u));
let css=await readFile(resolve(lab,'ui/lab.css'),'utf8');for(const [m,u] of [...css.matchAll(/url\((\/assets\/[^)]+)\)/g)])css=css.replace(m,`url(${await b64(resolve(repo,'.'+u))})`);
let html=await readFile(resolve(lab,'index.html'),'utf8');const swap=(a,b)=>{if(!html.includes(a))throw Error('Thiếu '+a);html=html.replace(a,()=>b);};
swap('<link rel="stylesheet" href="ui/lab.css">',`<style>\n${css}</style>`);
swap('<script type="module" src="ui/app.js"></script>',`<script>window.__NGHICH_THIEN_ART__=${JSON.stringify(art)};</script>\n<script>\n(()=>{'use strict';\n${order.join('\n').replaceAll('</script','<\\/script')}\n})();\n</script>`);
if(/(?:src|href)=["'](?!data:)|url\((?!data:)/.test(html.replace(/__NGHICH_THIEN_ART__=.*?;<\/script>/s,'')))throw Error('Còn đường dẫn ra ngoài');
await mkdir(dirname(out),{recursive:true});await writeFile(out,html);console.log(relative(repo,out),(html.length/1048576).toFixed(2),'MB');
