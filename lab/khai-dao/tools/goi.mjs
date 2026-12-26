// Gói Khai Đạo thành một tệp HTML tự đủ: nhấp đúp là chơi, không cần máy chủ, không cần mạng.
// node tools/goi.mjs [tệp ra]
import {readFile,writeFile,mkdir} from 'node:fs/promises';import {resolve,dirname,relative} from 'node:path';import {fileURLToPath,pathToFileURL} from 'node:url';
const lab=fileURLToPath(new URL('../',import.meta.url)),repo=resolve(lab,'../..'),ra=resolve(process.argv[2]??resolve(lab,'phat-hanh/KhaiDao.html'));
const mime={webp:'image/webp',woff2:'font/woff2'},b64=async f=>`data:${mime[f.split('.').pop()]};base64,${(await readFile(f)).toString('base64')}`;
const thuTu=[],trang=new Map(),id=f=>'m_'+relative(lab,f).replace(/\W/g,'_');
async function tham(f){
  if(trang.get(f)==='xong')return;if(trang.get(f)==='dang')throw Error('Vòng phụ thuộc tại '+relative(lab,f));trang.set(f,'dang');let s=await readFile(f,'utf8');
  for(const [,p] of s.matchAll(/^(?:import|export)[^\n]*?from\s*'([^']+)'/gm))await tham(resolve(dirname(f),p));
  const ten=f.endsWith('ui/app.js')?[]:Object.keys(await import(pathToFileURL(f)));
  s=s.replace(/^import\s*(\{[^}]+\})\s*from\s*'([^']+)';?/gm,(_,n,p)=>`const ${n.replace(/\s+as\s+/g,':')}=${id(resolve(dirname(f),p))};`).replace(/^export\s*\{[^}]*\};?/gm,'').replace(/^export\s+(?=async|function|const|let|class)/gm,'').replaceAll('import.meta.url','location.href');
  const con=s.match(/^\s*(import|export)\b.*$|import\.meta/m);if(con)throw Error(`${relative(lab,f)}: chưa gói được "${con[0].slice(0,120)}"`);
  thuTu.push(`const ${id(f)}=(()=>{\n${s}\nreturn {${ten.join(',')}};\n})();`);trang.set(f,'xong');
}
await tham(resolve(lab,'ui/app.js'));
const {TEP}=await import(pathToFileURL(resolve(lab,'ui/canh.js'))),tranh={};for(const k of TEP)tranh[k]=await b64(resolve(lab,`assets/${k}.webp`));
let css=await readFile(resolve(lab,'ui/khai-dao.css'),'utf8');for(const [m,u] of [...css.matchAll(/url\((\/assets\/[^)]+)\)/g)]){const d=await b64(resolve(repo,'.'+u));css=css.replace(m,()=>`url(${d})`);}
let html=await readFile(resolve(lab,'index.html'),'utf8');const doi=(a,b)=>{if(!html.includes(a))throw Error('Thiếu '+a);html=html.replace(a,()=>b);};
doi('<link rel="stylesheet" href="ui/khai-dao.css">',`<style>\n${css}</style>`);
doi('<script type="module" src="ui/app.js"></script>',`<script>window.__KHAI_DAO_TRANH__=${JSON.stringify(tranh)};</script>\n<script>\n(()=>{'use strict';\n${thuTu.join('\n').replaceAll('</script','<\\/script')}\n})();\n</script>`);
if(/(?:src|href)=["'](?!data:)|url\((?!data:)/.test(html.replace(/__KHAI_DAO_TRANH__=.*?;<\/script>/s,'')))throw Error('Còn đường dẫn ra ngoài');
await mkdir(dirname(ra),{recursive:true});await writeFile(ra,html);console.log(relative(repo,ra),(html.length/1048576).toFixed(2),'MB');
