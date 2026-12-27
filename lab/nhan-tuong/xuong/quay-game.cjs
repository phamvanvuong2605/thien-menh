// Quay phim ngay trên trang game thật (trong-game.html) bằng đồng hồ do ta giữ nhịp: mỗi khung đúng 1/30 giây dù máy chậm. Điều khiển bằng phím bấm.
// node quay-game.cjs "<tham số trang>" '[[giây,"phím+phím","mã chạy trước với p, TY"],…]' ra.mp4 [rộng] [cao] [an|hud] [dpr] [khung lấy phim theo điểm ảnh CSS: x,y,w,h]   (GAN=1: nút Quan sát gần của game; TRUOC: mã chạy trước khi giữ nhịp)
const {chromium}=require('playwright'),{spawn}=require('child_process');const [,,query,kich,ra,W='1280',H='720',hud='an',D='1',cat='']=process.argv,FPS=30;
(async()=>{const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']}),c=await b.newContext({viewport:{width:+W,height:+H},deviceScaleFactor:+D}),p=await c.newPage(),loi=[];p.on('pageerror',e=>loi.push(e.message));
  await p.goto(`http://127.0.0.1:${process.env.CONG??4312}/lab/nhan-tuong/trong-game.html?`+query);await p.waitForFunction(()=>window.TY&&document.querySelector('.village-canvas'),{timeout:60000});await p.waitForTimeout(1800);
  if(process.env.GAN)await p.click('[data-action="world-close"]',{timeout:1500}).catch(()=>{});
  if(process.env.TRUOC)await eval('(async()=>{'+process.env.TRUOC+'})()');
  if(hud==='an')await p.addStyleTag({content:'body *{visibility:hidden!important}.village-canvas{visibility:visible!important}'});
  // từ đây thời gian của trang chỉ chạy khi ta cho chạy
  await p.evaluate(()=>{let t=performance.now(),cho=new Map(),id=1;performance.now=()=>t;window.requestAnimationFrame=f=>{cho.set(id,f);return id++;};window.cancelAnimationFrame=i=>cho.delete(i);window.QUAY=(dt,n)=>{for(let i=0;i<n;i++){t+=dt/n;const a=[...cho.values()];cho.clear();for(const f of a)f(t);}};});await p.waitForTimeout(120);
  const ff=spawn('ffmpeg',['-y','-loglevel','error','-f','image2pipe','-c:v','mjpeg','-r',''+FPS,'-i','-','-vf','scale=trunc(iw/2)*2:trunc(ih/2)*2','-c:v','libx264','-crf','17','-preset','veryfast','-threads','1','-pix_fmt','yuv420p',ra],{stdio:['pipe','inherit','inherit']});
  const khung=cat?{clip:(([x,y,width,height])=>({x,y,width,height}))(cat.split(',').map(Number))}:{};let giu=[];for(const [s,phim,ma] of JSON.parse(kich)){const moi=phim?phim.split('+'):[];for(const k of giu)if(!moi.includes(k))await p.keyboard.up(k);for(const k of moi)if(!giu.includes(k))await p.keyboard.down(k);giu=moi;if(ma)await eval('(async()=>{'+ma+'})()');
    for(let i=0;i<Math.round(s*FPS);i++){await p.evaluate(dt=>QUAY(dt,2),1000/FPS);const a=await p.screenshot({type:'jpeg',quality:95,...khung});if(!ff.stdin.write(a))await new Promise(r=>ff.stdin.once('drain',r));}}
  ff.stdin.end();await new Promise(r=>ff.on('close',r));if(loi.length)console.log('LỖI',loi);await b.close();})().catch(e=>{console.error(e.message);process.exit(1);});
