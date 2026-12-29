"""Gộp hoc.cpp. python3 tong-hop-2.py <thư mục hoc> <tệp ra>"""
import json,glob,os,re,random,sys,statistics as st
sys.argv,av=[sys.argv[0]],sys.argv
src=open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'tong-hop.py')).read();exec(src[src.index('HO=['):src.index('def tv')])
random.seed(1);out={};TEN=['sai1','sai3','sai10','sai30','nhin','thu','thu_chon','cham_bua'];T5=['khong_don','luat_dung','sai10','nhin','thu','thu_chon']
for m in('dong','luot'):
    R={}
    for f in sorted(glob.glob(f'{av[1]}/{m}-*.json')):
        t=open(f).read().strip()
        if t:R.setdefault(ho(os.path.basename(f)[len(m)+1:-5]),[]).append(json.loads(t))
        else:print('trống',f)
    def do(g,dk):
        hs=[st.mean(v) for xs in R.values() if (v:=[g(x) for x in xs if dk(x)])]
        b=sorted(st.mean(random.choices(hs,k=len(hs))) for _ in range(2000));return dict(tb=round(st.mean(hs),3),ci=[round(b[50],3),round(b[1949],3)],ho=len(hs))
    co=lambda x:x['cap']>0;c5=lambda x:x['d5'][0]>=0;o={}
    for i,a in enumerate(TEN):o[a]=do(lambda x:x['ok'][i],co)
    o['thu-nhin']=do(lambda x:x['ok'][5]-x['ok'][4],co);o['chon-thu']=do(lambda x:x['ok'][6]-x['ok'][5],co)
    for i,a in enumerate(T5):o['d5_'+a]=do(lambda x:x['d5'][i],c5)
    for i,a in enumerate(T5[1:],1):o['d5_'+a+' - khong']=do(lambda x:x['d5'][i]-x['d5'][0],c5)
    out[m]=o
json.dump(out,open(av[2],'w'),ensure_ascii=False,indent=1)
for a in out['dong']:print(f"{a:24}",out['dong'][a],'|',out['luot'][a])
