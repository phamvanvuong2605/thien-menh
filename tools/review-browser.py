"""Run with Python Playwright and Chromium against a local test server only."""
import os
import sys
from datetime import datetime, timezone
from tempfile import TemporaryDirectory


from playwright.sync_api import sync_playwright

URL = f"http://127.0.0.1:{int(sys.argv[1])}/"
# Keep working hours on real wall time, including across a browser restart.
offset = (9 - datetime.now(timezone.utc).hour + 12) % 24 - 12
zone = f"Etc/GMT{-offset:+d}" if offset else "UTC"
errors = []


def tab(context):
    page = context.new_page()
    page.on("pageerror", lambda error: errors.append(str(error)))
    page.goto(URL, wait_until="domcontentloaded")
    return page


def state(page):
    return page.evaluate("JSON.parse(localStorage['thien-menh.save'])")


def action(page, name):
    page.locator(f'[data-action="{name}"]').first.evaluate("el => el.click()")
    page.wait_for_timeout(500)


def book(page):
    page.wait_for_selector("#quick-title", state="attached")
    page.locator("#quick-title").evaluate('el => el.closest("details").open=true')


def launch():
    return pw.chromium.launch_persistent_context(
        profile, executable_path=os.getenv("CHROMIUM_PATH", "/usr/bin/chromium"),
        timezone_id=zone, headless=True,
    )


with TemporaryDirectory() as profile, sync_playwright() as pw:
    context = launch()
    a = tab(context)
    a.locator('[data-form=create] [name=name]').fill('Mây')
    a.locator('[data-form=create] button.primary').click()
    book(a)
    a.locator('#quick-title').fill('Đọc sách 20 phút')
    a.locator('#quick-title').press('Enter')
    a.wait_for_function("JSON.parse(localStorage['thien-menh.save']).tasks.some(t=>t.title==='Đọc sách')",polling=150)
    other = tab(context)
    book(other)
    # Simulate a second writer through the actual transaction and persistence APIs.
    other.evaluate("""async()=>{
      const {apply}=await import('/game/engine.js');
      const {read,write}=await import('/game/storage.js');
      const s=read(localStorage);
      write(localStorage,apply(s,{type:'dayEdit',id:s.tasks[0].id,text:'Đã sửa ở tab hai 35 phút'}).state);
    }""")
    a.locator(".hud-dock [data-target=tasks]").click()
    action(a, "day-undo")
    assert state(a)['tasks'][0]['title'] == 'Đã sửa ở tab hai'
    print("Concurrent edit survived undo")
    action(a, "close-world")
    other.close()
    book(a)
    for width, height in [(320,720), (390,844), (1366,768)]:
        a.set_viewport_size(dict(width=width, height=height))
        a.wait_for_timeout(400)
        assert a.evaluate("document.documentElement.scrollWidth") <= width
        print("No page overflow", width, height)
    action(a, "dayStart")
    a.wait_for_timeout(1400)
    action(a, "focusPause")
    assert state(a)['timer']['status'] == 'paused'
    action(a, "focusResume")
    assert state(a)['timer']['status'] == 'running'
    a.wait_for_timeout(1400)
    a.reload(wait_until="domcontentloaded")
    book(a)
    timer = state(a)['timer']
    context.close()
    context = launch()
    p = tab(context)
    book(p)
    assert state(p)['timer']['id'] == timer['id']
    if state(p)['timer']['status'] == 'running':
        assert 'tab khác' in p.locator('[data-day-now]').inner_text()
        # Phiên còn mới dưới 75 giây: nhận đồng hồ một chạm, không phải xác nhận lại rồi mới tiếp tục.
        action(p, "focusTake")
        assert state(p)['timer']['status'] == 'running'
        assert state(p)['timer']['uncertain'] == 0
        p.keyboard.press('Escape')
        p.locator('.hud-dock [data-target=focus]').click()
    else:
        p.locator('.hud-dock [data-target=focus]').click()
        action(p, "focusResume")
    print("Resumed", state(p)['timer']['status'], zone)
    assert state(p)['timer']['status'] == 'running', p.locator("body").inner_text()[-650:]
    p.wait_for_timeout(1500)
    action(p, "focusEnd")
    p.locator('[data-form=focus-confirm] button').click()
    p.wait_for_function("JSON.parse(localStorage['thien-menh.save']).timer===null",polling=150)
    saved = state(p)
    assert len([g for g in saved['grants'].values() if g['type']=='focus']) == 1
    print("Restart, recover, resume and confirm once", saved['seconds'])
    context.close()
    assert not errors, errors
