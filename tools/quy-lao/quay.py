# ART LAB 3.2 · Quay Sinh Tức trong cảnh thật thành video MP4 (vùng Quy Lão, phóng 2x).
# Chạy: node tools/serve.js & python3 tools/quy-lao/quay.py <tên> "<tham số URL>" <giây> [thư-mục-ra]
#   vd: python3 tools/quy-lao/quay.py hoang-hon "gio=18.5&nhanh=10" 30
# Trình duyệt headless vẽ chậm, nên dùng đồng hồ ảo (page.clock): mỗi khung tiến đúng 1/30 giây thời gian cảnh,
# rồi chụp. Video ra 30 khung/giây, nhịp thở và chớp mắt đúng như trên máy thật.
import asyncio, os, subprocess, sys, tempfile
from playwright.async_api import async_playwright
BASE=os.environ.get('BASE','http://127.0.0.1:4173/')
name,query,secs=sys.argv[1],sys.argv[2],float(sys.argv[3])
OUT=sys.argv[4] if len(sys.argv)>4 else 'design/art-lab-3-2'
CLIP={'x':0,'y':610,'width':340,'height':230}
async def main():
    os.makedirs(OUT,exist_ok=True); tmp=tempfile.mkdtemp(prefix='quay-')
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path=os.environ.get('CHROME','/usr/bin/google-chrome'),args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader'])
        pg=await b.new_page(viewport={'width':1440,'height':900},device_scale_factor=float(os.environ.get('DPR','2')))
        errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
        await pg.clock.install()
        await pg.goto(BASE+'?khac=6&'+query)
        for _ in range(60):                       # nạp ảnh và khởi động với thời gian thật đang trôi
            await pg.wait_for_timeout(100)
            if await pg.evaluate('!!window.__quyLao?.last'):break
        await pg.wait_for_timeout(1500)
        await pg.clock.pause_at(await pg.evaluate('Date.now()+200'))   # từ đây chỉ run_for mới làm thời gian trôi
        await pg.clock.run_for(400)
        frames=[];track=[];n=int(secs*30)
        for i in range(n):
            await pg.clock.run_for(round((i+1)*1000/30)-round(i*1000/30))   # 33/34 ms xen kẽ, cộng dồn đúng 30 khung/giây
            f=f'{tmp}/{i:05d}.png'; await pg.screenshot(path=f,clip=CLIP); frames.append((f,i/30))
            track.append(await pg.evaluate('window.__quyLao.life'))
        log=await pg.evaluate('window.__quyLao.log.slice()'); await b.close()
    with open(f'{tmp}/list.txt','w') as L:
        for i,(f,t) in enumerate(frames):
            d=(frames[i+1][1]-t) if i+1<len(frames) else 0.1
            L.write(f"file '{f}'\nduration {max(0.02,d):.4f}\n")
        L.write(f"file '{frames[-1][0]}'\n")
    import json; json.dump(track,open(f'{OUT}/{name}.json','w'))
    out=f'{OUT}/{name}.mp4'
    subprocess.run(['ffmpeg','-y','-loglevel','error','-f','concat','-safe','0','-i',f'{tmp}/list.txt','-vf','fps=30,format=yuv420p',
                    '-c:v','libx264','-preset','veryfast','-crf','20','-movflags','+faststart',out],check=True)
    print(out,len(frames),'frames over',round(frames[-1][1],1),'s scene time; events',log,'errors',errs)
asyncio.run(main())
