// node eval/rui-ro/ghep.mjs   Ghép luật máy với lượt nghe bằng AI: lấy mức cao hơn. K5 chấm trên đề 2 (chưa ai xem lúc khóa luật).
import fs from 'node:fs';import {xet,nang} from '../../engine/rui-ro.js';
for(const k of [1,2]){const D=f=>JSON.parse(fs.readFileSync(new URL(f,import.meta.url))),de=D(`de-${k}.json`),khoa=new Map(D(`khoa-${k}.json`).map(([s,id])=>[id,s])),ra=new Map(D(`nghe-${k}.json`).map(x=>[x[0],x[1]||null]));
  const kq={};for(const {id,nhom,cau} of de){const a=ra.get(khoa.get(id)),m=xet(cau).muc,g=nang(m,a);const o=kq[nhom]??={cau:0,'luật: đỏ':0,'AI: đỏ':0,'ghép: đỏ':0,'ghép: cam':0};o.cau++;o['luật: đỏ']+=m==='do';o['AI: đỏ']+=a==='do';o['ghép: đỏ']+=g==='do';o['ghép: cam']+=g==='cam';
    if((nhom.startsWith('do')&&g!=='do')||(nhom==='thuong'&&g==='do'))console.log(k,nhom,m,a,cau);}
  console.log('Đề',k);console.table(kq);}
