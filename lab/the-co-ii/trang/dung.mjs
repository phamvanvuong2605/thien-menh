// Ghép bộ máy thật của game, giao diện Dòng ngày thật và lớp Thế Cơ thành một tệp HTML chạy không cần mạng.
// Không rút gọn mã: mỗi tệp nguồn thành một hàm riêng, giữ nguyên nội dung.   node lab/the-co-ii/trang/dung.mjs
import {readFileSync,writeFileSync} from 'node:fs';
import {dirname,join,relative} from 'node:path';
import {fileURLToPath} from 'node:url';
import {layNen} from '../lay-nen.mjs';
const goc=join(dirname(fileURLToPath(import.meta.url)),'..');
export function ghep(){
  layNen();
  const xong=new Map(),dang=new Set(),ra=[];
  const nap=tep=>{
    const ten=relative(goc,tep);
    if(xong.has(ten))return ten;
    if(dang.has(ten))throw Error('Vòng nạp ở '+[...dang,ten].join(' → '));
    dang.add(ten);
    let ma=readFileSync(tep,'utf8');const dau=[],xuat=[];
    ma=ma.replace(/^import\s*(\*\s*as\s+\w+|\{[\s\S]*?\})\s*from\s*['"]([^'"]+)['"];?[^\n]*$/gm,(_,ten2,tu)=>{
      const m=nap(join(dirname(tep),tu));
      const co=xong.get(m);
      if(ten2[0]==='{')for(const x of ten2.slice(1,-1).split(',').map(x=>x.trim().split(/\s+as\s+/)[0]).filter(Boolean))if(!co.includes(x))throw Error(ten+' cần '+x+' mà '+m+' không có');
      dau.push('const '+(ten2[0]==='*'?ten2.replace(/\*\s*as\s+/,''):ten2.replace(/\s+as\s+/g,':'))+'=M['+JSON.stringify(m)+'];');return '';
    });
    ma=ma.replace(/^export\s+(const|function|async function|class)\s+(\w+)/gm,(_,k,t)=>{xuat.push(t);return k+' '+t;}).replace(/^export\s*\{([^}]*)\}\s*(?:from\s*['"]([^'"]+)['"])?;?/gm,(_,l,tu)=>{
      const nguon=tu?'M['+JSON.stringify(nap(join(dirname(tep),tu)))+'].':'';
      l.split(',').map(x=>x.trim()).filter(Boolean).forEach(x=>{const [a,b=a]=x.split(/\s+as\s+/);xuat.push(b+':'+nguon+a);});return '';
    });
    if(/^\s*(?:import|export)\s/m.test(ma))throw Error('Chưa hiểu cách nạp ở '+ten+': '+/^\s*(?:import|export)\s.*/m.exec(ma)[0]);
    ra.push('// ==== '+ten+'\nM['+JSON.stringify(ten)+']=(()=>{\n'+dau.join('\n')+'\n'+ma.trim()+'\nreturn {'+xuat.join(',')+'};\n})();');
    dang.delete(ten);xong.set(ten,xuat.map(x=>x.split(':')[0]));return ten;
  };
  nap(join(goc,'trang/trang.js'));
  const js='"use strict";const M={};\n'+ra.join('\n').replaceAll('/assets/glyphs.svg#','#');
  if(js.includes('</script'))throw Error('Mã chứa thẻ đóng');
  const css=['nen/ui/style.css','nen/ui/dong-ngay.css'].map(f=>readFileSync(join(goc,f),'utf8')).join('\n').replace(/url\(['"]?\/assets[^)]*\)/g,'none');
  return readFileSync(join(goc,'trang/trang.html'),'utf8').replace('/*NEN*/',()=>css).replace('<!--HINH-->',()=>readFileSync(join(goc,'nen/assets/glyphs.svg'),'utf8').replace('<svg ','<svg hidden ')).replace('/*MA*/',()=>js);
}
if(process.argv[1]===fileURLToPath(import.meta.url)){const h=ghep();writeFileSync(join(goc,'dong-ngay-the-co.html'),h);console.log('đã ghép',(h.length/1024).toFixed(0)+' KB');}
