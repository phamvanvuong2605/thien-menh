// node chup.cjs <url-query> <out.png> : chụp bàn xem mẫu
const {chromium}=require('playwright');(async()=>{const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});const p=await b.newPage({viewport:{width:1800,height:1200}});p.on('console',m=>{if(m.type()==='error'&&!/404/.test(m.text()))console.log(m.text())});
for(let i=2;i<process.argv.length;i+=2){await p.goto('http://127.0.0.1:4311/lab/nhan-tuong/web/xem-tranh.html?'+process.argv[i]);await p.waitForFunction(()=>document.title==='xong'||document.title.startsWith('loi'),{timeout:60000});const t=await p.title();if(t!=='xong')console.log(t);await p.locator('#c').screenshot({path:process.argv[i+1]});}
await b.close();})().catch(e=>{console.error(e.message);process.exit(1)});
