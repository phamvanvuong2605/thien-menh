# ART LAB 3.2 · Soi các cực trị của bộ khung Sinh Tức (đầu, mí, hơi thở) ở 2x trên cảnh thật.
# Chạy: node tools/serve.js & python3 tools/quy-lao/rig.py [thư-mục-ra]
# Cần Python Playwright + Chrome (CHROME=/usr/bin/google-chrome mặc định). Mỗi ảnh là vùng Quy Lão ở 1440×900, phóng 2x.
import asyncio, os, sys
from playwright.async_api import async_playwright
BASE=os.environ.get('BASE','http://127.0.0.1:4173/')
OUT=sys.argv[1] if len(sys.argv)>1 else 'design/art-lab-3-2/rig'
CASES=[('nghi',{'head':0,'lid':0,'breath':0}),('ngang-len',{'head':-2.6,'lid':0,'breath':0}),('cui-gat',{'head':4.8,'lid':0.92,'breath':0}),
       ('mi-ho',{'head':0,'lid':0.42,'breath':0}),('nham',{'head':0,'lid':1,'breath':0}),('hit-vao',{'head':0,'lid':0,'breath':1.8})]
async def main():
    os.makedirs(OUT,exist_ok=True)
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path=os.environ.get('CHROME','/usr/bin/google-chrome'),args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader'])
        pg=await b.new_page(viewport={'width':1440,'height':900},device_scale_factor=2)
        errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
        await pg.goto(BASE+'?khac=6&gio=9'); await pg.wait_for_timeout(4000)
        for name,st in CASES:
            await pg.evaluate('s=>{window.__quyLao.debug=s}',st); await pg.wait_for_timeout(400)
            await pg.screenshot(path=f'{OUT}/{name}.png',clip={'x':0,'y':630,'width':330,'height':210})
        print('errors',errs); await b.close()
asyncio.run(main())
