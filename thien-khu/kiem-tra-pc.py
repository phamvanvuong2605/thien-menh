"""Optional integration checks. Python 3.10+, Git, Playwright and Chrome/Edge."""
from pathlib import Path
import os
import tempfile
import subprocess
import sys
from playwright.sync_api import sync_playwright

root = Path(__file__).resolve().parent
out = Path.home()/'ThienKhu01'/'kiem-thu'
out.mkdir(parents=True,exist_ok=True)


def git(*args):
    subprocess.run(['git','-C',str(repo),*args],check=True)


def start():
    global proc
    proc = subprocess.Popen([sys.executable,str(root/'server.py')],env=dict(os.environ,THIEN_KHU_HOME=tmp,TK_NO_BROWSER='1'),stdout=subprocess.PIPE)
    return proc.stdout.readline().decode().split('|')[1].strip()


def stop():
    proc.terminate()
    proc.wait(timeout=10)


def goto(route, arg=''):
    page.evaluate("a=>go(...a)",[route,arg])


def screenshot(name):
    page.screenshot(path=out/(name+'.png'))


def open_app():
    page.goto(start())
    page.locator('h1').wait_for()


with tempfile.TemporaryDirectory() as tmp, sync_playwright() as pw:
    repo = Path(tmp)/'repo'
    repo.mkdir()
    git('init','-b','main')
    git('config','user.email','test@example.invalid')
    git('config','user.name','Test')
    git('commit','--allow-empty','-m','init')
    git('switch','-c','test')
    git('commit','--allow-empty','-m','test')
    browser = pw.chromium.launch(channel=os.getenv('TK_BROWSER','msedge'))
    page = browser.new_page(viewport={'width':1366,'height':768})
    errors = []
    page.on('pageerror',lambda e:errors.append(str(e)))
    page.on('dialog',lambda d:d.accept())
    try:
        open_app()
        screenshot('01-BanLamViec')
        page.locator('.sel4').wait_for()
        page.locator('#widebtn').click()
        assert page.locator('.reading').count()==1
        page.keyboard.press('Escape')
        page.locator('.pin4').click()
        page.locator('.pin4').filter(has_text='Đã ghim').wait_for()
        page.locator('#jot4').fill('Ghi thử PC')
        page.locator('#jot4').press('Control+Enter')
        page.locator('.previous4').filter(has_text='Ghi thử PC').wait_for()
        page.locator('#q').fill('the co')
        assert 'Thế & Cơ' in page.locator('section').inner_text()
        goto('knowledge')
        screenshot('02-Kho')
        goto('detail','kho/README.md')
        assert 'Thiên Tàng' in page.locator('h1').inner_text()
        goto('filter','Chưa duyệt tại đây')
        assert page.locator('.row').count()==156
        ids=page.evaluate("kind('Nguyên mẫu').map(x=>x.id)")
        for i,ident in enumerate(ids):
            goto('detail',ident)
            frame=page.frame_locator('iframe')
            frame.locator('#run').click()
            assert frame.locator('#result').text_content().startswith('{')
            screenshot('03-Mau'+str(i))
        page.evaluate('ids=>ids.forEach(compare)',ids[:2])
        goto('compare')
        assert len(page.frames)>=3
        screenshot('04-SoSanh')
        for key in ['atlas','gap','mirror','lab','inbox']:
            goto(key)
            assert page.evaluate("document.documentElement.scrollWidth<=innerWidth")
            screenshot(key)
        goto('map')
        screenshot('05-QuanHe')
        goto('detail','HSCH-01')
        page.get_by_role('button',name='Quyết định',exact=True).click()
        page.locator('[name=state]').select_option('Bảo lưu')
        for field in ['reason','effect']:
            page.locator('[name='+field+']').fill('Chỉ trên sổ thử nghiệm')
        page.get_by_text('Lưu vào sổ').click()
        page.locator('dialog[open]').wait_for(state='hidden')
        stop()
        open_app()
        assert page.evaluate("state(get('HSCH-01'))")=='Bảo lưu'
        goto('settings')
        page.locator('#folder').fill(str(repo))
        for _ in range(2):
            page.evaluate("syncRepo('git')")
            assert page.evaluate("kind('Nhánh').filter(x=>x.id.startsWith('git:')).length")==2
            assert page.evaluate("state(get('HSCH-01'))")=='Bảo lưu'
        goto('filter','Chưa tích hợp')
        assert page.locator('.row').count()==page.evaluate("filters()['Chưa tích hợp'].length")
        assert page.evaluate("filters()['Chưa tích hợp'].filter(x=>x.id.startsWith('git:')).length")==1
        page.set_viewport_size({'width':390,'height':844})
        for section,ident in [('home',''),('projects',''),('detail','CT12')]:
            goto(section,ident)
            assert page.evaluate("document.documentElement.scrollWidth<=innerWidth")
            screenshot('mobile-'+section)
        assert page.locator('section img').first.evaluate('async i=>{await i.decode();return i.naturalWidth>0}')
        page.set_viewport_size({'width':1920,'height':1080})
        goto('home')
        screenshot('06-ToanCanh-HD')
        assert not errors, errors
        print('OK',out)
    finally:
        browser.close()
        stop()
