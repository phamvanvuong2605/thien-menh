// Lấy đúng bản Dòng ngày đang được phát triển ở nhánh khác làm nền, chỉ đọc, ghim theo một mốc.
// Không chép mã ấy vào nhánh này: `nen/` bị git bỏ qua. Nền đổi thì sửa SHA ở đây rồi chạy lại mọi kiểm thử.
import {execFileSync} from 'node:child_process';
import {existsSync,mkdirSync,readFileSync,writeFileSync} from 'node:fs';
import {dirname,join} from 'node:path';
import {fileURLToPath} from 'node:url';
export const SHA='3b68f03',NHANH='claude/pensive-brown-4mxjs7';
const here=dirname(fileURLToPath(import.meta.url)),out=join(here,'nen');
const git=(...a)=>execFileSync('git',a,{cwd:here,maxBuffer:1e8});
export function layNen(){
  if(['assets/glyphs.svg','game/storage.js'].every(f=>existsSync(join(out,f)))&&existsSync(join(out,'.sha'))&&readFileSync(join(out,'.sha'),'utf8')===SHA)return out;
  try{git('cat-file','-e',SHA+'^{commit}');}catch{git('fetch','-q','origin',NHANH);}
  const goc=['game/engine.js','game/storage.js','ui/dong-ngay.js'],xong=new Set();
  while(goc.length){
    const p=goc.pop();
    if(xong.has(p))continue;
    xong.add(p);
    const ma=git('show',SHA+':'+p);
    mkdirSync(dirname(join(out,p)),{recursive:true});writeFileSync(join(out,p),ma);
    if(p.endsWith('.js'))for(const m of ma.toString().matchAll(/(?:from|import)\s*['"](\.[^'"]+)['"]/g))goc.push(join(dirname(p),m[1]));
  }
  for(const p of ['ui/dong-ngay.css','ui/style.css','assets/glyphs.svg']){mkdirSync(dirname(join(out,p)),{recursive:true});writeFileSync(join(out,p),git('show',SHA+':'+p));}
  writeFileSync(join(out,'.sha'),SHA);
  return out;
}
if(process.argv[1]===fileURLToPath(import.meta.url))console.log(layNen());
