# ART LAB 3.x · Đóng gói nguyên mẫu ?khac=6 thành một thư mục tự chạy (bản mở trực tiếp trên claude.ai).
# Chạy: node tools/serve.js & python3 tools/quy-lao/dong-goi.py <thư-mục-ra>
# 1. Mở ?khac=6 ngày và đêm, bấm qua bàn thử và các bước, ghi mọi tệp trang nạp.
# 2. Chép đúng các tệp đó (bỏ CSS của làng, boot.js), đổi đường dẫn tuyệt đối /assets, /ui thành tương đối.
# 3. Viết index.html gọi thẳng startLinhCanh với đúng tùy chọn của ?khac=6 (khung artifact không truyền được ?khac=).
# Mã còn lại giữ nguyên byte; so bằng: diff -r <thư-mục-ra>/ui . (chỉ khác các dòng đường dẫn).
import asyncio, os, shutil, sys
from playwright.async_api import async_playwright
ROOT=os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))+'/'
BASE=os.environ.get('BASE','http://127.0.0.1:4173/'); OUT=os.path.abspath(sys.argv[1])+'/'
PATCH={
 'ui/cot-dai/linh-canh/giap-cot.js':[("'/assets/cot-dai/'","'assets/cot-dai/'")],
 'ui/cot-dai/linh-canh/scene-hoa-hinh.js':[("'/assets/cot-dai/linh-canh/'","'assets/cot-dai/linh-canh/'"),("'/assets/cot-dai/xuong-albedo.webp'","'assets/cot-dai/xuong-albedo.webp'"),
   ("'/assets/cot-dai/xuong-cao.webp'","'assets/cot-dai/xuong-cao.webp'"),("f.startsWith('/')?f:DIR+f","f.startsWith('assets/')?f:DIR+f")],
 'ui/cot-dai/linh-canh/linh-canh.css':[("url(/assets/fonts/","url(../../../assets/fonts/")],
 'ui/cot-dai/linh-canh/page.js':[("'/ui/cot-dai/linh-canh/linh-canh.css'","'ui/cot-dai/linh-canh/linh-canh.css'"),('"/assets/cot-dai/cot-van/','"assets/cot-dai/cot-van/'),('"/assets/ma-dao/cot-thu/lao.webp','"assets/ma-dao/cot-thu/lao.webp')],
 'ui/cot-dai/quy-lao/hien-hinh.js':[("'/assets/quy-lao/hien-hinh/'","'assets/quy-lao/hien-hinh/'"),("'/ui/cot-dai/quy-lao/hien-hinh.css'","'ui/cot-dai/quy-lao/hien-hinh.css'")],
}
INDEX='''<!DOCTYPE html>
<html lang="vi"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>Quy Lão Hiện Hình</title>
<style>body{margin:0;background:#07110f;color:#f3ead2;font:15px system-ui,sans-serif}.lc-top nav a{display:none}</style>
</head><body><p style="padding:24px">Linh Cảnh đang hiện hình…</p>
<script type="module">
// Bản mở trực tiếp của nhánh claude/art-lab01-hien-hinh (?khac=6): dữ liệu mẫu, không đọc Sổ thật. Đóng gói bằng tools/quy-lao/dong-goi.py.
import {startLinhCanh} from './ui/cot-dai/linh-canh/page.js';
import {extendQuyLao} from './ui/cot-dai/quy-lao/hien-hinh.js';
startLinhCanh({variant:'md3a2',label:'Quy Lão · ART LAB 3.2 Sinh Tức',extend:extendQuyLao,sampleOnly:true})
  .catch(e=>{document.body.textContent='Không mở được Quy Lão: '+e.message;});
</script></body></html>'''
async def deps():
    urls=set()
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path=os.environ.get('CHROME','/usr/bin/google-chrome'),args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader'])
        for u,vp in [('?khac=6&gio=12',(1440,900)),('?khac=6&gio=22',(390,844))]:
            pg=await b.new_page(viewport={'width':vp[0],'height':vp[1]}); pg.on('request',lambda r: urls.add(r.url))
            await pg.goto(BASE+u); await pg.wait_for_timeout(4000)
            for sel in ['[data-gio="12"]','[data-gio="18.5"]','[data-gio="22"]','[data-gio="that"]','[data-tab="khai"]','[data-tab="hoan"]','[data-act="immerse"]']:
                await pg.click(sel); await pg.wait_for_timeout(600)
            await pg.close()
        await b.close()
    return sorted({u.split('://',1)[1].split('/',1)[1].split('?')[0] for u in urls if u.startswith(BASE)} - {''})
files=[f for f in asyncio.run(deps()) if not (f.startswith('ui/') and f.endswith('.css') and not f.startswith('ui/cot-dai/')) and f not in ('ui/boot.js','assets/crest.svg')]
shutil.rmtree(OUT,ignore_errors=True)
for f in files:
    os.makedirs(os.path.dirname(OUT+f),exist_ok=True); shutil.copy(ROOT+f,OUT+f)
for f,pairs in PATCH.items():
    s=open(OUT+f,encoding='utf-8').read()
    for a,b in pairs:
        assert a in s,(f,a); s=s.replace(a,b)
    open(OUT+f,'w',encoding='utf-8').write(s)
open(OUT+'index.html','w',encoding='utf-8').write(INDEX)
print(len(files)+1,'tệp →',OUT)
