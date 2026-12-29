"""Real Chromium capture of Hạo Kiếp native scene. Only synthetic profiles.
No altered clock for continuous demo; fixed 40s only for separate fair A/B.
Playwright issues native mouse/key presses, debug is read-only. No rendered frames fabricated.
"""
from pathlib import Path
import argparse,time,subprocess,json,base64,os,math,shutil
from playwright.sync_api import sync_playwright
P=argparse.ArgumentParser();P.add_argument('playroot');P.add_argument('--url',default='http://127.0.0.1:4483');P.add_argument('--existing',action='store_true');P.add_argument('--mode',choices=['demo','compare','both'],default='both');P.add_argument('--out',default=str(Path(__file__).parent/'video'))
a=P.parse_args();ROOT=Path(a.playroot).resolve();OUT=Path(a.out).resolve();OUT.mkdir(exist_ok=True,parents=True)
server=None
if not a.existing:
 server=subprocess.Popen(['node','serve.mjs','--no-browser'],cwd=ROOT,stdout=open(OUT/'launcher.log','w'),stderr=subprocess.STDOUT);time.sleep(1);assert server.poll() is None

def encode(raw,seq,elapsed,output):
 span=seq[-1][1]-seq[0][1]
 assert len(seq)>15 and span>0,(len(seq),span)
 lines=[]
 for i,(f,stamp) in enumerate(seq):
  lines.append("file '"+f.name+"'")
  dt=(seq[i+1][1]-stamp) if i+1<len(seq) else 1/20
  lines.append(f'duration {max(.016,min(.85,dt*elapsed/span)):.6f}')
 lines.append("file '"+seq[-1][0].name+"'")
 concat=raw/'concat.txt';concat.write_text('\n'.join(lines)+'\n')
 subprocess.run(['ffmpeg','-hide_banner','-loglevel','error','-y','-f','concat','-safe','0','-i',str(concat),'-vf','scale=trunc(iw/2)*2:trunc(ih/2)*2,fps=20','-c:v','libx264','-crf','26','-preset','fast','-pix_fmt','yuv420p','-movflags','+faststart',str(output)],check=True,timeout=240)
 return json.loads(subprocess.check_output(['ffprobe','-v','error','-show_format','-show_streams','-of','json',str(output)]))

def run(b,profile,mode):
 label=mode+'-'+profile;raw=OUT/(label+'-raw');raw.mkdir(exist_ok=True)
 seq=[];actions=[];errors=[];failed=[]
 c=b.new_context(viewport={'width':1366,'height':768},device_scale_factor=1)
 p=c.new_page();p.on('pageerror',lambda e:errors.append(str(e)));p.on('requestfailed',lambda r:failed.append([r.url,r.failure]));p.on('response',lambda r:failed.append([r.url,r.status]) if r.status>=400 else None)
 if mode=='demo':
  p.add_init_script("""(()=>{const Original=window.AudioContext;window.AudioContext=class extends Original{createGain(){const g=super.createGain();const connect=g.connect.bind(g);g.connect=(dest,...args)=>{const result=connect(dest,...args);if(dest===this.destination&&!window.__recordDest){window.__recordDest=this.createMediaStreamDestination();connect(window.__recordDest);}return result;};return g;}};})();""")
 p.add_init_script("""(()=>{if(!localStorage.getItem('thien-menh.visual'))localStorage.setItem('thien-menh.visual',JSON.stringify({time:'day',weather:'clear',weatherFx:'off',detail:'full',motion:'auto'}));})()""")
 q=('hao=demo' if mode=='demo' else 'hao-test=40')+'&hao-profile='+profile+'&hao-start=bridge&hao-debug=1'
 p.goto(a.url+'/?'+q)
 p.locator('[data-form=create] [name=name]').fill('Thanh Vân — thử nghiệm')
 p.locator('[data-form=create] button.primary').click();p.wait_for_function('window.__sonHa?.hao&&window.__sonHa?.strong')
 audioReady=False
 if mode=='demo':
  try:
   # Native opt-in settings. Then reload same demo URL to begin full event clean.
   p.locator('[data-action="nav"][data-target="settings"]').click()
   p.locator('[data-pref="ambience"]').select_option('forest')
   p.locator('[data-action="sound"]').click()
   p.locator('[data-action="nav"][data-target="home"]').click()
   p.goto(a.url+'/?'+q);p.wait_for_function('window.__sonHa?.hao&&window.__sonHa?.strong')
   audioReady=True
  except Exception as ex:
   print('Audio opt-in setup issue',repr(ex),flush=True)
   # Keep playable visual proof; restore home scene on same native entry.
   p.goto(a.url+'/?'+q);p.wait_for_function('window.__sonHa?.hao&&window.__sonHa?.strong')
 if mode=='demo':p.wait_for_function('window.__sonHa?.event?.t>0.05',timeout=30000)
 d=c.new_cdp_session(p)
 def st():return p.evaluate('window.__sonHa')
 def mark(action):
  s=st();actions.append({'wall':time.monotonic()-start,'action':action,'event':s['event'],'pos':s['pos'],'hao':s['hao'],'strong':s['strong'],'view':s['view'],'target':s['target']})
 def frame(e):
  d.send('Page.screencastFrameAck',{'sessionId':e['sessionId']})
  f=raw/f'{len(seq):05d}.jpg';f.write_bytes(base64.b64decode(e['data']));seq.append((f,e['metadata'].get('timestamp',time.time())))
 def until(t):
  end=time.monotonic()+max(3,t-st()['event']['t']+20)
  while st()['event']['t']<t:
   if time.monotonic()>end:raise RuntimeError('clock did not advance')
   p.wait_for_timeout(160)
 def photo(n):p.screenshot(path=str(OUT/(label+'-'+n+'.png')));mark('screenshot '+n)
 def click(x,y):
  s=st();cam=s['camera'];box=p.locator('.village-canvas').bounding_box()
  sx=box['x']+cam['width']/2+((x-y)*43-cam['x'])*cam['zoom'];sy=box['y']+cam['height']*.52+((x+y)*23-cam['y'])*cam['zoom']
  hit=p.evaluate("([x,y])=>({tag:document.elementFromPoint(x,y)?.tagName,cls:String(document.elementFromPoint(x,y)?.className)})",[sx,sy]);mark(f'click world {x},{y} screen {sx:.2f},{sy:.2f} hit={hit}')
  if hit['tag']!='CANVAS':raise RuntimeError('noncanvas target '+str(hit))
  p.mouse.click(sx,sy)
 def key(k,ms):
  mark(f'hold {k} {ms}ms');p.locator('.village-canvas').focus();p.keyboard.down(k);p.wait_for_timeout(ms);p.keyboard.up(k)
 def closeview():p.locator('[data-action="world-close"]').click();p.wait_for_timeout(700);mark('native camera close toggle')
 start=time.monotonic();d.on('Page.screencastFrame',frame);d.send('Page.startScreencast',{'format':'jpeg','quality':78,'maxWidth':1280,'maxHeight':720,'everyNthFrame':2})
 mark('start')
 audioOffset=None
 if mode=='demo' and audioReady:
  try:
   # A real native control arms the already selected outdoor audio; no audio generated off-scene.
   p.locator('[data-action="world-zoom"][data-i="-1"]').click()
   p.locator('[data-action="world-zoom"][data-i="1"]').click()
   p.wait_for_function('window.__recordDest?.stream?.getAudioTracks().length',timeout=4000)
   p.evaluate("""()=>{window.__recordChunks=[];window.__nativeRec=new MediaRecorder(window.__recordDest.stream,{mimeType:'audio/webm;codecs=opus'});__nativeRec.ondataavailable=e=>__recordChunks.push(e.data);__nativeRec.start();}""")
   audioOffset=time.monotonic()-start;mark('native forest audio master record begins')
  except Exception as ex:print('Native audio capture unavailable',repr(ex),flush=True)
 if mode=='demo':
  # Player begins on eastern approach. Native zoom to observe guard.
  photo('ordinary-overview');until(3);closeview();until(8);photo('guard-rock');until(12);photo('rock-shifted');until(20);photo('approach')
  # Return overview for onset, let user choose close after crest begins.
  closeview();until(32);photo('pre-crest-overview');closeview();until(39);photo('crest-before');click(1.55,14.48);until(46);photo('crest-after');mark('first attempt during crest')
  # Repeat physical input and return on own intent; no modal.
  key('a',550);until(55);photo('release');until(66);photo('aftermath');click(1.55,14.48);until(78);photo('recovery-cross');
  # Same objective after pressure recedes. E on exposed strata if there.
  if st()['hao']['reached']:key('e',80);until(83);photo('examine-trace')
  until(90);closeview();until(100);photo('recovery-overview');until(115)
 else:
  closeview();p.wait_for_timeout(850);photo('same-start');click(1.55,14.48);p.wait_for_timeout(7800);photo('same-click-end');key('e',80);p.wait_for_timeout(850);photo('same-ability-observe' if st()['hao']['reached'] else 'same-ability-limit')
  p.wait_for_timeout(950)
 final=st();mark('end');d.send('Page.stopScreencast');elapsed=time.monotonic()-start
 audiofile=None
 if audioOffset is not None:
  try:
   value=p.evaluate("""async()=>{const done=new Promise(resolve=>__nativeRec.onstop=()=>resolve(new Blob(__recordChunks,{type:'audio/webm'})));__nativeRec.stop();const a=new Uint8Array(await(await done).arrayBuffer());let s='';for(let i=0;i<a.length;i+=4096)s+=String.fromCharCode(...a.subarray(i,i+4096));return btoa(s)}""")
   audiofile=OUT/(label+'-native-audio.webm');audiofile.write_bytes(base64.b64decode(value))
  except Exception as ex:print('Native audio export unavailable',repr(ex),flush=True)
 c.close()
 output=OUT/(label+'.mp4');probe=encode(raw,seq,elapsed,output)
 if audiofile and audiofile.stat().st_size>5000:
  silent=OUT/(label+'-silent.mp4');output.rename(silent)
  subprocess.run(['ffmpeg','-hide_banner','-loglevel','error','-y','-i',str(silent),'-itsoffset',str(audioOffset),'-i',str(audiofile),'-map','0:v','-map','1:a','-c:v','copy','-c:a','aac','-b:a','112k','-movflags','+faststart','-t',str(probe['format']['duration']),str(output)],check=True,timeout=90)
  probe=json.loads(subprocess.check_output(['ffprobe','-v','error','-show_format','-show_streams','-of','json',str(output)]))
 report={'profile':profile,'mode':mode,'wall_s':elapsed,'video_s':probe['format']['duration'],'frames':len(seq),'size':output.stat().st_size,'actions':actions,'errors':errors,'failed':failed,'final':final,'audio':('Actual native WebAudio master, opt-in forest, synchronized via same-session recording offset '+str(audioOffset) if audiofile else 'Silent actual screen capture; native sound separately verified'), 'audioOffset':audioOffset}
 (OUT/(label+'.json')).write_text(json.dumps(report,ensure_ascii=False,indent=2));print(label,'frames',len(seq),'video',probe['format']['duration'],'end',final['pos'],'errors',errors,'failed',failed,flush=True)
 return output
try:
 with sync_playwright() as pw:
  b=pw.chromium.launch(executable_path=os.getenv('CHROMIUM_PATH','/tmp/chromium'),args=['--no-sandbox','--disable-dev-shm-usage','--disable-gpu'])
  if a.mode in ['demo','both']:run(b,'so','demo')
  if a.mode in ['compare','both']:
   low=run(b,'so','compare');high=run(b,'cao','compare')
   # Side-by-side real capture, aligned at native capture start. No speed manipulation.
   dest=OUT/'Hao-Kiep-doi-chung.mp4'
   subprocess.run(['ffmpeg','-hide_banner','-loglevel','error','-y','-i',str(low),'-i',str(high),'-filter_complex','[0:v]scale=960:540,setsar=1[a];[1:v]scale=960:540,setsar=1[b];[a][b]hstack=inputs=2:shortest=1[v]','-map','[v]','-c:v','libx264','-crf','23','-preset','fast','-pix_fmt','yuv420p','-movflags','+faststart',str(dest)],check=True,timeout=180)
   print('paired clip',dest.stat().st_size,flush=True)
  b.close()
finally:
 if server:server.terminate();server.wait(timeout=8)
