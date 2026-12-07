# ART LAB 3.2 · Kiểm thử trình duyệt cho Quy Lão (?khac=6): khung hình, bàn thử, giảm chuyển động, các cỡ màn, bản lưu.
# Chạy: node tools/serve.js & python3 tools/quy-lao/kiem.py > kiem.json
# Cần Python Playwright + Chrome (CHROME=/usr/bin/google-chrome mặc định), WebGL qua SwiftShader.
import asyncio, json, os
from playwright.async_api import async_playwright
B=os.environ.get('BASE','http://127.0.0.1:4173/')
ARGS=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']
FT="""n=>new Promise(r=>{const ts=[];let last=performance.now();function f(t){ts.push(t-last);last=t;if(ts.length<n)requestAnimationFrame(f);
else{ts.shift();ts.sort((a,b)=>a-b);r({median:Math.round(ts[ts.length>>1]),p90:Math.round(ts[Math.floor(ts.length*.9)])});}}requestAnimationFrame(f);})"""
async def main():
    res={}
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path=os.environ.get('CHROME','/usr/bin/google-chrome'),args=ARGS)
        async def page(url,vp=(1440,900),reduced=False,mobile=False):
            c=await b.new_context(viewport={'width':vp[0],'height':vp[1]},reduced_motion='reduce' if reduced else 'no-preference',
                                  is_mobile=mobile,has_touch=mobile,device_scale_factor=2 if mobile else 1)
            pg=await c.new_page(); errs=[]
            pg.on('pageerror',lambda e:errs.append(str(e)))
            pg.on('console',lambda m: errs.append(m.text) if m.type=='error' else None)
            await pg.goto(B+url); await pg.wait_for_timeout(4000)
            return c,pg,errs
        # 1 · khung hình: MD3a.2, Quy Lão sống, Quy Lão bất động (3.1)
        for u in ['?khac=3&gio=9','?khac=6&gio=9','?khac=6&gio=9&tinh=1','?khac=6&gio=22']:
            c,pg,errs=await page(u); res['khung '+u]=await pg.evaluate(FT,40); res['lỗi '+u]=errs; await c.close()
        # 2 · bàn thử: Hoàng hôn → Bất động → Đêm → Giờ thật, tải lại giữ trạng thái
        c,pg,errs=await page('?khac=6&gio=12'); seq=[]
        snap="({life:__quyLao.life,url:location.search,title:document.querySelector('.ql-title').textContent})"
        seq.append(await pg.evaluate(snap))
        for sel in ['[data-gio="18.5"]','[data-tinh]','[data-gio="22"]','[data-tinh]','[data-gio="that"]']:
            await pg.click(sel); await pg.wait_for_timeout(2600); seq.append(await pg.evaluate(snap))
        await pg.reload(); await pg.wait_for_timeout(3000); seq.append(await pg.evaluate("__quyLao.state"))
        res['bàn thử']=seq; res['bàn thử lỗi']=errs
        res['khóa lưu']=await pg.evaluate("Object.keys(localStorage)"); await c.close()
        # 3 · giảm chuyển động: bất động, không khách
        c,pg,errs=await page('?khac=6&gio=9',reduced=True); await pg.wait_for_timeout(2000)
        res['giảm chuyển động']=await pg.evaluate("__quyLao.life"); res['giảm chuyển động lỗi']=errs; await c.close()
        # 4 · cỡ màn: hơi thở tối thiểu và vị trí giữ như 3.1
        geo={}
        for vp,mob in [((1440,900),False),((1920,1080),False),((390,844),True),((360,740),True)]:
            c,pg,errs=await page('?khac=6&gio=9',vp,mobile=mob)
            peak=await pg.evaluate("""()=>new Promise(r=>{let m=0;const t0=performance.now();(function f(){m=Math.max(m,__quyLao.life.lift);
              performance.now()-t0<9000?requestAnimationFrame(f):r(m)})()})""")
            q=await pg.evaluate("__quyLao.last")
            geo[f'{vp[0]}x{vp[1]}']={'w':round(q['w']),'shell':round(q['shellPx']),'x':round(q['x']),'y':round(q['y']),'thở_đỉnh_px':round(peak,2),'lỗi':errs}
            await c.close()
        res['cỡ màn']=geo
        await b.close()
    print(json.dumps(res,ensure_ascii=False,indent=1))
asyncio.run(main())
