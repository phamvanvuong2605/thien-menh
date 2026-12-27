"""Pause JavaScript on a disposable Chromium tab across the real 75-second checkpoint gap."""
from playwright.sync_api import sync_playwright
from time import sleep
import os,sys
url='http://127.0.0.1:%d/'%int(sys.argv[1])
with sync_playwright() as pw:
    browser=pw.chromium.launch(executable_path=os.getenv('CHROMIUM_PATH','/usr/bin/chromium'))
    ctx=browser.new_context(timezone_id='Asia/Ho_Chi_Minh')
    a=ctx.new_page()
    a.goto(url,wait_until='domcontentloaded')
    a.locator('[data-form=create] [name=name]').fill('Mây')
    a.locator('[data-form=create] button.primary').click()
    a.locator('#quick-title').wait_for(state='attached')
    b=ctx.new_page()
    b.goto(url,wait_until='domcontentloaded')
    b.locator('#quick-title').wait_for(state='attached')
    a.evaluate("""async()=>{
      const {apply}=await import('/game/engine.js');
      const {read,write}=await import('/game/storage.js');
      write(localStorage,apply(read(localStorage),{type:'dayAdd',text:'Thử phiên 30p'}).state);
    }""")
    a.reload(wait_until='domcontentloaded')
    a.locator('[data-action=dayStart]').first.evaluate('el=>el.click()')
    timer="JSON.parse(localStorage['thien-menh.save']).timer"
    b.wait_for_function(timer+"?.elapsed>=5000",polling=250)
    session=ctx.new_cdp_session(a)
    session.send('Debugger.enable')
    session.send('Debugger.pause')
    last=b.evaluate(timer)
    print('checkpoint ms',last['elapsed'])
    sleep(8)
    check=b.evaluate(timer)
    print('paused checkpoint unchanged',check['at']==last['at'])
    assert check['at']==last['at']
    sleep(70)
    print('second tab status', b.evaluate(timer)['status'])
    b.wait_for_function(timer+".status==='review'",polling=250,timeout=15000)
    review=b.evaluate(timer)
    print('after freeze',review['status'],review['elapsed'],review['uncertain'])
    assert review['elapsed']==last['elapsed'] and review['uncertain']>=75000
    session.send('Debugger.resume')
    sleep(2)
    assert a.evaluate(timer)==review
    assert b.evaluate("JSON.parse(localStorage['thien-menh.save']).seconds")==0
    print('PASS no silent credit, review retained after thaw')
    browser.close()
