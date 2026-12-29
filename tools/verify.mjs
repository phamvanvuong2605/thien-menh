// Một lệnh cho mọi phép kiểm. Chạy lần lượt để các bài không tranh máy của nhau, không tự chạy lại bài hỏng.
//   npm run verify                      vòng nhanh, dùng khi đang làm
//   npm run verify -- --day-du          trước khi giao một bản
//   npm run verify -- --chi=phuc-hoi    chỉ chạy các bài nêu tên, cách nhau bằng dấu phẩy
//   npm run verify -- --ds              liệt kê các bài
// Hồ sơ và nhật ký nằm trong work/kiem-tra. Mã thoát: 0 đạt, 1 có bài hỏng, 2 có bài không chạy được.
import {spawn,execFileSync} from 'node:child_process';
import {createWriteStream} from 'node:fs';
import {mkdir,readFile,writeFile} from 'node:fs/promises';
import {join} from 'node:path';
import {fileURLToPath} from 'node:url';
import {findBrowser} from './trinh-duyet.mjs';

const root=fileURLToPath(new URL('../',import.meta.url));
const suite=(id,name,tz)=>({id,name,args:['--test'],env:tz&&{TZ:tz}});
const steps=[
  {...suite('don-vi','Kiểm thử đơn vị, giờ Việt Nam','Asia/Ho_Chi_Minh'),quick:true},
  {id:'dist',name:'dist khớp nguồn',args:['tools/check-build.js'],quick:true,hint:'Chạy npm run build rồi commit dist cùng nguồn.'},
  {id:'phuc-hoi',name:'Phục hồi dữ liệu trong trình duyệt',args:['tools/review-recovery.mjs'],browser:true,quick:true},
  {id:'nhieu-tab',name:'Nhiều tab, qua ngày, giới hạn nhập',args:['tools/review-tabs.mjs'],browser:true,quick:true},
  {id:'kho',name:'Kho bản lưu: hủy giao dịch, nhiều cửa sổ, giết trình duyệt',args:['tools/review-kho.mjs'],browser:true,quick:true},
  {id:'mo-lai',name:'Đóng mở trình duyệt giữa phiên',args:['tools/review-restart.mjs'],browser:true},
  {id:'khoi',name:'Smoke các màn hình chính',args:['tools/browser-smoke.mjs'],browser:true},
  {id:'tuan',name:'Bảy ngày mô phỏng, máy tính',args:['tools/review-week.mjs','1366','768'],browser:true},
  {id:'tuan-nho',name:'Bảy ngày mô phỏng, điện thoại',args:['tools/review-week.mjs','390','844'],browser:true},
  {id:'ngay',name:'Một ngày trọn vẹn, máy tính',args:['tools/review-day.mjs','1280','800'],browser:true},
  {id:'ngay-nho',name:'Một ngày trọn vẹn, điện thoại',args:['tools/review-day.mjs','390','844'],browser:true},
  {id:'tuong-thich',name:'Bản lưu qua lại với các bản đã giao',args:['tools/review-compat.mjs'],history:['8b89d65','9f16040','49f1ba3']},
  suite('gio-utc','Kiểm thử đơn vị, UTC','UTC'),
  suite('gio-my','Kiểm thử đơn vị, New York','America/New_York'),
  suite('gio-kiritimati','Kiểm thử đơn vị, Kiritimati (UTC+14)','Pacific/Kiritimati'),
  {id:'toc-do',name:'Tốc độ với 20 và 100 việc (chỉ ghi số đo)',args:['tools/review-benchmark.mjs']}
];

const args=process.argv.slice(2),wanted=args.find(a=>a.startsWith('--chi='))?.slice(6).split(',').filter(Boolean);
const unknown=args.find(a=>!['--day-du','--ds'].includes(a)&&!a.startsWith('--chi='))??wanted?.find(id=>!steps.some(s=>s.id===id));
if(unknown||args.includes('--ds')){
  if(unknown)console.log('Không có lựa chọn hoặc bài kiểm: '+unknown+'\n');
  for(const s of steps)console.log((s.quick?'nhanh  ':'đầy đủ ')+s.id.padEnd(15)+s.name);
  process.exit(unknown?2:0);
}
const chosen=steps.filter(s=>wanted?wanted.includes(s.id):args.includes('--day-du')||s.quick);

const git=(...a)=>{try{return execFileSync('git',a,{cwd:root,encoding:'utf8',stdio:['ignore','pipe','ignore']}).trim();}catch{return null;}};
const sha=git('rev-parse','HEAD')??'không rõ',dirty=git('status','--porcelain')?.split('\n').filter(Boolean)??[];
let browser=null,browserError='';
if(chosen.some(s=>s.browser))try{browser=findBrowser();await import('playwright-core');}catch(error){browserError=error.code==='ERR_MODULE_NOT_FOUND'?'Chưa cài playwright-core. Chạy npm ci.':error.message;}
const started=new Date(),folder=join(root,'work','kiem-tra',started.toISOString().slice(0,19).replace(/\D/g,'')+'-'+sha.slice(0,7));
await mkdir(folder,{recursive:true});

const blocked=s=>s.browser&&browserError||(s.history??[]).filter(c=>git('cat-file','-e',c+'^{commit}')===null).map(c=>'Thiếu commit '+c+'. Chạy git fetch --unshallow.')[0]||'';
const run=s=>new Promise(done=>{
  const log=createWriteStream(join(folder,s.id+'.log')),t=Date.now();
  const child=spawn(process.execPath,s.args,{cwd:root,env:{...process.env,...(browser?{CHROMIUM_PATH:browser}:{}),...s.env}});
  let settled=false;
  const finish=(code,why='')=>{if(settled)return;settled=true;clearTimeout(stop);log.end(why,()=>done({code,why,seconds:Math.round((Date.now()-t)/1000)}));};
  const stop=setTimeout(()=>{child.kill('SIGKILL');finish(1,'Quá 10 phút, đã dừng.');},600000);
  for(const out of [child.stdout,child.stderr])out.on('data',chunk=>settled||log.write(chunk));
  child.on('error',error=>finish(1,error.message));
  child.on('close',code=>finish(code??1));
});
const results=[];
console.log('Kiểm '+sha.slice(0,7)+(dirty.length?' cùng '+dirty.length+' tệp chưa commit':'')+' · '+chosen.length+' bài');
for(const s of chosen){
  const reason=blocked(s);
  let r={state:'KHÔNG CHẠY ĐƯỢC',seconds:0,note:reason};
  if(!reason){
    const {code,why,seconds}=await run(s),text=await readFile(join(folder,s.id+'.log'),'utf8');
    const total=text.match(/^KẾT QUẢ (.+)$/m)?.[1]??text.match(/^(?:#|ℹ) pass (\d+)$/m)?.[0].replace(/^\S+ pass /,'')?.concat(' đạt');
    const lines=text.split('\n').filter(l=>/^(HỎNG|not ok|✖)/.test(l)).slice(0,12);
    // Bài dừng vì lỗi lạ thì đưa đoạn cuối nhật ký ra ngay, không bắt người đọc đi tìm.
    if(code&&!lines.length)lines.push(...text.trimEnd().split('\n').slice(-8));
    r={state:code?'HỎNG':'ĐẠT',seconds,note:code?why||s.hint||total||'':total??'',lines};
    // Bài kiểm không để lại kết luận thì không được tính là đạt.
    if(!code&&s.args[0]==='--test'&&!total)r={...r,state:'HỎNG',note:'Không đọc được số phép kiểm đã chạy.'};
  }
  results.push({id:s.id,name:s.name,...r});
  console.log(r.state.padEnd(16)+s.name+' · '+r.seconds+' giây'+(r.note?' · '+r.note:''));
  for(const line of r.lines??[])console.log('    '+line.slice(0,220));
}
const failed=results.filter(r=>r.state==='HỎNG').length,skipped=results.filter(r=>r.state==='KHÔNG CHẠY ĐƯỢC').length;
const verdict=failed?failed+' bài hỏng':skipped?skipped+' bài không chạy được, chưa đủ để kết luận':'Đạt cả '+results.length+' bài';
const cell=text=>String(text).replaceAll('|','\\|').replaceAll('\n',' ');
await writeFile(join(folder,'ket-qua.json'),JSON.stringify({sha,dirty:dirty.length,at:started.toISOString(),node:process.version,platform:process.platform,verdict,results},null,2)+'\n');
await writeFile(join(folder,'ket-qua.md'),'# Kết quả kiểm\n\n- Commit: `'+sha+'`'+(dirty.length?' **cộng '+dirty.length+' tệp chưa commit**':'')+'\n- Lúc: '+started.toISOString()+' · Node '+process.version+' · '+process.platform+
  '\n- Lệnh: `npm run verify'+(args.length?' -- '+args.join(' '):'')+'`\n- Kết luận: **'+verdict+'**\n\n| Bài | Kết quả | Giây | Ghi chú |\n|---|---|---|---|\n'+
  results.map(r=>'| '+[r.id+' · '+r.name,r.state,r.seconds,cell(r.note)].join(' | ')+' |').join('\n')+'\n'+
  results.filter(r=>r.lines?.length).map(r=>'\n## '+r.id+'\n\n```text\n'+r.lines.join('\n')+'\n```\n').join(''));
console.log('\n'+verdict+'. Hồ sơ: '+join('work','kiem-tra',folder.split(/[\\/]/).pop(),'ket-qua.md'));
process.exitCode=failed?1:skipped?2:0;
