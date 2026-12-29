import json,glob,os,re,statistics as st
src=open('/home/user/thien-menh/lab/the-co-iii/do-luong/tong-hop.py').read();exec(src[src.index('HO=['):src.index('def tv')])
R={}
for f in glob.glob('h2/dong-*.json'):
    t=open(f).read().strip()
    if t: R.setdefault(ho(os.path.basename(f)[5:-5]),[]).append(json.loads(t))
T=['sai1','sai3','sai10','sai30','nhin','thu','thuchon','bua']
for k in('ok','im','lai'):
    print(k,{T[i]:round(st.mean([st.mean(v) for xs in R.values() if (v:=[x[k][i] for x in xs if x['cap']>0])]),3) for i in range(8 if k=='ok' else 7)})
