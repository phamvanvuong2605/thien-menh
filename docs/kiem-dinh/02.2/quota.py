"""Local test only. New disposable context. No browser storage API mocks."""
from playwright.sync_api import sync_playwright
import os,sys

url = 'http://127.0.0.1:%d/' % int(sys.argv[1])
with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=os.getenv('CHROMIUM_PATH','/usr/bin/chromium'))
    ctx = browser.new_context()
    p = ctx.new_page()
    p.set_default_timeout(45000)
    p.goto(url,wait_until='domcontentloaded')
    p.locator('[data-form=create] [name=name]').fill('Kiểm thử')
    p.locator('[data-form=create] button.primary').click()
    p.locator('#quick-title').wait_for(state='attached')
    print('Chromium', browser.version)
    # Use real localStorage and the app's own writes. Fill within 64 code units.
    result = p.evaluate("""async()=>{
      const {apply}=await import('/game/engine.js');
      const {read,write,DAY_BACKUP,SAVE_KEY,backupTrouble}=await import('/game/storage.js');
      const ls=localStorage;
      const add=(s,n)=>apply(s,{type:'dayAdd',text:Array.from({length:n},(_,i)=>'Mục thử '+i+' '+'a'.repeat(55)).join('\\n')}).state;
      const base=add(read(ls),12);
      write(ls,base);
      ls.removeItem(DAY_BACKUP);
      const next=add(base,1);
      const reserve=JSON.stringify(next).length-ls.getItem(SAVE_KEY).length+250;
      ls.setItem('test.reserve','x'.repeat(reserve));
      let bytes=0;
      for(const chunk of [262144,8192,512,64]){
        try{for(let i=0;i<100;i++){
          ls.setItem('test.pad.'+bytes,'x'.repeat(chunk));bytes+=chunk;
        }}catch(e){if(e.name!=='QuotaExceededError')throw e;}
      }
      ls.removeItem('test.reserve');
      write(ls,next);
      const old=ls.getItem(SAVE_KEY);
      let rejected=false;
      try{write(ls,add(next,20))}catch(e){rejected=e.name==='QuotaExceededError';}
      return [bytes,read(ls).tasks.length,backupTrouble(ls)?.reason,rejected,old===ls.getItem(SAVE_KEY)];
    }""")
    print('padding units, saved tasks, warning, next write rejected, primary intact',result)
    assert result[1:]==[13,'full',True,True]
    p.reload(wait_until='domcontentloaded')
    p.locator('#backup-alert').wait_for(state='visible')
    q=ctx.new_page()
    q.goto(url,wait_until='domcontentloaded')
    q.locator('#backup-alert').wait_for(state='visible')
    print('PASS warning persists after reload and in second tab')
    recovery=q.evaluate("""async()=>{
      const {read,write,SAVE_KEY,retryBackup,morning,restore,previous,backupTrouble}=await import('/game/storage.js');
      const {apply}=await import('/game/engine.js');
      const ls=localStorage;
      for(const k of Object.keys(ls))if(k.startsWith('test.pad.'))ls.removeItem(k);
      if(!retryBackup(ls)||backupTrouble(ls))throw Error('retry');
      const backup=morning(ls);
      write(ls,apply(read(ls),{type:'dayAdd',text:'Việc sau sao lưu'}).state);
      const old=ls.getItem(SAVE_KEY);
      try{restore(ls,'{broken')}catch{}
      if(old!==ls.getItem(SAVE_KEY))throw Error('invalid import changed save');
      const count=restore(ls,backup).tasks.length;
      const undo=previous(ls);
      return [count,undo===old,restore(ls,undo).tasks.length];
    }""")
    assert recovery==[13,True,14]
    print('PASS retry, malformed import, restore and rollback',recovery)
    browser.close()
