# ART LAB 3.x · Hồi quy MD3a.2: chụp ?khac=3 (giảm chuyển động) để so điểm ảnh trước/sau một thay đổi.
# Chạy: node tools/serve.js & python3 tools/quy-lao/hoi-quy.py <ảnh-ra.png> [url]
# So: python3 tools/quy-lao/hoi-quy.py so <a.png> <b.png>   → số điểm ảnh lệch quá 8/255
import asyncio, os, sys
if sys.argv[1]=='so':
    from PIL import Image; import numpy as np
    a=np.array(Image.open(sys.argv[2]).convert('RGB')).astype(int); b=np.array(Image.open(sys.argv[3]).convert('RGB')).astype(int)
    d=np.abs(a-b).max(axis=2); print('lệch >8:',int((d>8).sum()),'/',d.size,'· lớn nhất',int(d.max())); sys.exit(0)
from playwright.async_api import async_playwright
URL=sys.argv[2] if len(sys.argv)>2 else 'http://127.0.0.1:4173/?khac=3&gio=12'
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path=os.environ.get('CHROME','/usr/bin/google-chrome'),args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader'])
        c=await b.new_context(viewport={'width':1440,'height':900},reduced_motion='reduce')
        pg=await c.new_page(); await pg.goto(URL); await pg.wait_for_timeout(4000)
        await pg.screenshot(path=sys.argv[1]); await b.close()
asyncio.run(main())
