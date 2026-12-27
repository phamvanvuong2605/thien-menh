// Đóng gói bản chạy độc lập trên Windows (không cần cài Node.js).
// Gồm Mo-Thien-Menh.cmd, may-chu.ps1 (cổng 4427), DOC-TRUOC.txt, MANIFEST.json và toàn bộ dist/.
import {execFileSync} from 'node:child_process';
import {createHash} from 'node:crypto';
import {cp,mkdir,readdir,readFile,rm,stat,writeFile} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {fileURLToPath} from 'node:url';

const root=fileURLToPath(new URL('../',import.meta.url));
const outDir=join(root,'releases');
const folderName='Thien-Menh-Hoi-Tham-03-Nhan-Tam';
const zipName=folderName+'-Windows.zip';
const zipPath=join(outDir,zipName);

const sha256=buf=>createHash('sha256').update(buf).digest('hex');
let head='unknown';
try{head=execFileSync('git',['rev-parse','HEAD'],{cwd:root,encoding:'utf8'}).trim();}catch{}

const readme=`THIÊN MỆNH · BẢN HỘI THẨM 03 · NHÂN TÂM (nhánh assessment/gemini-01)

1. Giải nén toàn bộ thư mục ra ổ đĩa (đừng chạy trực tiếp bên trong tệp nén).
2. Bấm đúp Mo-Thien-Menh.cmd. Trình duyệt sẽ mở http://localhost:4427
   Nếu Windows hỏi vì tệp tải từ mạng: chọn More info, rồi Run anyway.
   Không cần cài đặt Node.js hay gói phụ trợ nào.
3. Gợi ý trải nghiệm nhanh các tính năng mới của Hội Thẩm 03 · Nhân Tâm:
   - Tạo lữ khách mới, ghi thử 3 dòng vào ô "Hôm nay làm gì?":
       Viết báo cáo quý 1h
       Đọc sách 20p
       Chạy bộ sáng mai 6h30
   - Mở "Dòng ngày": thử "Khởi thế 2 phút" và "Đặt bước mở đầu" cho việc 1 giờ.
   - Chuyển sang "Tập trung" (Bế quan): có nút "Xong việc" trực tiếp ngay trong phiên.
   - Quay lại Thôn Khởi Nguyên: dải Ngọn đèn (Truyện, Tàng Kinh Các, Ngắm đèn,
     Đeo Mộc Kiếm) luôn nằm ngay đầu thẻ Hôm nay, không bị khuất khi cuộn.
   - Hoàn thành từ 5 việc trở lên có ghi giờ: mở "Nhịp ngày của bạn" ở cuối Dòng ngày
     hoặc trong Nhật ký hành trình.

Bản này dùng cổng 4427 (giống gói Windows Hội Thẩm 02) nên không đụng tới bản chính.
Dữ liệu chỉ lưu cục bộ trong trình duyệt trên máy này. Định kỳ vào Cài đặt → Xuất bản sao.
`;

const stage=join(tmpdir(),'tm-win-pkg-'+Date.now());
const target=join(stage,folderName);
await mkdir(target,{recursive:true});
await mkdir(outDir,{recursive:true});

try{
  await cp(join(root,'tools/windows/Mo-Thien-Menh.cmd'),join(target,'Mo-Thien-Menh.cmd'));
  await cp(join(root,'tools/windows/may-chu.ps1'),join(target,'may-chu.ps1'));
  await writeFile(join(target,'DOC-TRUOC.txt'),readme,'utf8');
  await cp(join(root,'dist'),join(target,'dist'),{recursive:true});

  const distFiles=[];
  for(const entry of await readdir(join(target,'dist'),{recursive:true})){
    const full=join(target,'dist',entry);
    if((await stat(full)).isFile())distFiles.push(entry.replaceAll('\\','/'));
  }
  distFiles.sort();

  const keyFiles=['Mo-Thien-Menh.cmd','may-chu.ps1','DOC-TRUOC.txt','dist/index.html','dist/game/nhan-tam.js','dist/game/dong-ngay.js','dist/game/focus.js','dist/ui/dong-ngay.js','dist/ui/app.js'];
  const checksums={};
  for(const rel of keyFiles)checksums[rel]=sha256(await readFile(join(target,rel)));

  const manifest={
    package:zipName,
    branch:'assessment/gemini-01',
    baseCommit:'49f1ba341e12015b842fb87bd41647ba752877b2',
    sourceCommit:head,
    port:4427,
    distFileCount:distFiles.length,
    checksums
  };
  await writeFile(join(target,'MANIFEST.json'),JSON.stringify(manifest,null,2)+'\n','utf8');

  await rm(zipPath,{force:true});
  execFileSync('zip',['-q','-r',zipPath,folderName],{cwd:stage});
  const zipHash=sha256(await readFile(zipPath));
  const zipSize=(await stat(zipPath)).size;
  console.log('Đã tạo %s (%s MB, SHA-256: %s, %d tệp dist/)',zipPath,(zipSize/1048576).toFixed(2),zipHash,distFiles.length);
}finally{
  await rm(stage,{recursive:true,force:true});
}
