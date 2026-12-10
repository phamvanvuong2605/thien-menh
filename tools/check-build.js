import {readdir,readFile,stat} from 'node:fs/promises';
import {relative} from 'node:path';
import {fileURLToPath} from 'node:url';
import {parseHTML} from 'linkedom';

const source=new URL('../',import.meta.url);
const output=new URL('dist/',source);
const origin='https://thien-menh.invalid';
const required=new Map();

async function statSafe(target){
  try{return await stat(target);}
  catch(error){
    if(error.code==='ENOENT'||error.code==='ENOTDIR')return null;
    throw error;
  }
}

function requirePath(reference,from){
  if(!reference||reference.startsWith('#')||reference.startsWith('data:'))return;
  const url=new URL(reference,origin+'/'+from);
  if(url.origin!==origin)return;
  const path=decodeURIComponent(url.pathname.slice(1))||'index.html';
  if(!required.has(path))required.set(path,from);
}

async function scan(path){
  const code=await readFile(new URL(path,source),'utf8');
  requirePath('/'+path,path);
  if(path.endsWith('.html')){
    const {document}=parseHTML(code);
    for(const node of document.querySelectorAll('[src], [href]')){
      requirePath(node.getAttribute('src'),path);
      requirePath(node.getAttribute('href'),path);
    }
  }else if(path.endsWith('.css')){
    for(const [,reference] of code.matchAll(/url\(\s*['"]?([^'"\s)]+)['"]?\s*\)/gi)){
      requirePath(reference,path);
    }
  }else{
    for(const [,module] of code.matchAll(/^\s*(?:import|export)\s+(?:[\w$*,{}\s]+?\bfrom\s*)?['"]([^'"\n]+)['"]/gm)){
      if(/^(?:\.{1,2}\/|\/)/.test(module))requirePath(module,path);
    }
    for(const [,asset] of code.matchAll(/['"]((?:\.{1,2}\/|\/)assets\/[\w./-]+\.[a-z0-9]+)(?:#[^'"\n]*)?['"]/gi)){
      requirePath(asset,path);
    }
  }
}

async function walkFiles(baseUrl,entries){
  const list=[];
  for(const entry of entries){
    const target=new URL(entry,baseUrl);
    const info=await statSafe(target);
    if(!info)continue;
    if(info.isFile()){list.push(entry);continue;}
    const children=await readdir(target,{recursive:true});
    for(const child of children){
      const rel=entry.replace(/\/$/,'')+'/'+child.replaceAll('\\','/');
      const childInfo=await statSafe(new URL(rel,baseUrl));
      if(childInfo?.isFile())list.push(rel);
    }
  }
  return new Set(list);
}

async function walkAllDist(baseUrl){
  const list=[];
  const info=await statSafe(baseUrl);
  if(!info?.isDirectory())return new Set(list);
  const children=await readdir(baseUrl,{recursive:true});
  for(const child of children){
    const rel=child.replaceAll('\\','/');
    const childInfo=await statSafe(new URL(rel,baseUrl));
    if(childInfo?.isFile())list.push(rel);
  }
  return new Set(list);
}

for(const path of ['index.html','combat-sandbox.html'])await scan(path);
for(const dir of ['game','ui']){
  const files=await readdir(new URL(dir+'/',source),{recursive:true});
  for(const file of files.map(f=>f.replaceAll('\\','/')).filter(f=>/\.(?:js|css)$/.test(f)).sort()){
    await scan(dir+'/'+file);
  }
}

const missing=[];
for(const [path,from] of required){
  for(const base of [source,output]){
    const file=new URL(path,base);
    const info=await statSafe(file);
    if(!info?.isFile())missing.push(relative(fileURLToPath(source),fileURLToPath(file))+' ← '+from);
  }
}

const sourceEntries=await walkFiles(source,['index.html','combat-sandbox.html','assets/','game/','ui/']);
const distEntries=await walkAllDist(output);
const stale=[...distEntries].filter(entry=>!sourceEntries.has(entry));
const uncopied=[...sourceEntries].filter(entry=>!distEntries.has(entry));
const changed=[];
for(const entry of sourceEntries){
  if(!distEntries.has(entry))continue;
  const [srcBuf,distBuf]=await Promise.all([
    readFile(new URL(entry,source)),
    readFile(new URL(entry,output))
  ]);
  if(!srcBuf.equals(distBuf))changed.push(entry);
}

if(missing.length||stale.length||uncopied.length||changed.length){
  if(missing.length)console.error('Thiếu tệp bản dựng hoặc nguồn:\n'+missing.join('\n'));
  if(stale.length)console.error('Tệp cũ hoặc tệp lạ tồn đọng trong dist/:\n'+stale.join('\n'));
  if(uncopied.length)console.error('Tệp nguồn chưa đồng bộ vào dist/:\n'+uncopied.join('\n'));
  if(changed.length)console.error('Nội dung trong dist/ lệch với mã nguồn (hãy chạy npm run build):\n'+changed.join('\n'));
  process.exitCode=1;
}else{
  console.log('Đã kiểm tra %d đường dẫn tham chiếu và xác minh nội dung %d tệp khớp 100% nguồn ↔ dist.',required.size,distEntries.size);
}
