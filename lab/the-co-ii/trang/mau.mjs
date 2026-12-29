// Chép bốn cuốn sổ do người viết đề soạn thành sổ mẫu của trang.   node lab/the-co-ii/trang/mau.mjs
import {readFileSync,writeFileSync} from 'node:fs';
const d=f=>JSON.parse(readFileSync(new URL('../eval/'+f+'.json',import.meta.url))),so=(p,ten,toi,gio)=>({ten,toi,gio,
  so:p.so.filter(x=>x.ghi<toi).map(x=>[x.dong,x.ghi,(x.lam??[]).filter(l=>l[0]<toi),x.xong&&x.xong<toi?x.xong:null]),
  mucTieu:(p.mucTieu??[]).map(m=>[m.ten,m.donVi,m.dich,m.han,(m.ghi??[]).filter(x=>x[0]<toi)])}),
  canh=(c,ten)=>({ten,toi:c.ngay,gio:c.gio,so:c.so.map(x=>[x.dong,x.ghi,[[x.ghi,x.lam??'']],x.xong]),mucTieu:[]});
const l=[so(d('so-I')[2],'Cô giáo đang chấm bài thi, sáng Chủ nhật','2027-01-10','07:30'),so(d('so-G')[0],'Chị kế toán có hai con nhỏ, sáng thứ Ba','2027-01-19','07:30'),
  so(d('so-J')[2],'Ông chủ xưởng mộc, sáng thứ Hai','2027-01-11','07:30'),canh(d('canh-E')[9],'Bạn sinh viên sắp lên tàu về quê, trưa thứ Hai')];
writeFileSync(new URL('so-mau.js',import.meta.url),'// Sổ mẫu do người viết đề độc lập soạn, chép từ eval/ bằng mau.mjs. [dòng, ngày ghi, [[ngày quyết, ngày định làm]], ngày xong]\nexport const MAU=[\n'+l.map(x=>'  '+JSON.stringify(x)).join(',\n')+'\n];\n');
